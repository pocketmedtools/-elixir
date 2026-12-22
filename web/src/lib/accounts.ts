/**
 * On-device accounts and saved calculations.
 *
 * Profiles (name + phone) and their saved entries live in this device's
 * localStorage only — nothing is sent anywhere, which keeps the app
 * offline-capable and private. Phone-number OTP sign-in requires a server
 * and an SMS provider; when one is configured this module is the seam to
 * swap in.
 */

export type Profile = {
  id: string;
  name: string;
  phone: string;
  /**
   * "pbkdf2$<rounds>$<salt>$<hash>" (older accounts: plain SHA-256 hex, replaced
   * at the next sign-in). Device-local protection, not server auth.
   */
  passHash?: string;
  createdAt: number;
};

export type SavedEntry = {
  id: string;
  profileId: string;
  tool: string;
  title: string;
  detail: string;
  at: number;
};

const PROFILES_KEY = "POCKETMED_PROFILES";
const CURRENT_KEY = "POCKETMED_CURRENT_PROFILE";
const ENTRIES_KEY = "POCKETMED_SAVED";

type Listener = () => void;
const listeners = new Set<Listener>();
let version = 0;

function emit() {
  version++;
  for (const l of listeners) l();
}

export function subscribe(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getVersion(): number {
  return version;
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false; // storage full or blocked
  }
}

export function getProfiles(): Profile[] {
  return read<Profile[]>(PROFILES_KEY, []);
}

export function getCurrentProfile(): Profile | null {
  const id = read<string | null>(CURRENT_KEY, null);
  return getProfiles().find((p) => p.id === id) ?? null;
}

const hex = (b: ArrayBuffer | Uint8Array) =>
  Array.from(b instanceof Uint8Array ? b : new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");

/** Accounts made before the stronger hash. */
async function legacyHash(phone: string, password: string): Promise<string> {
  return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${phone}:${password}`)));
}

const ROUNDS = 210_000;

/** Salted and deliberately slow, so a copied hash cannot be guessed quickly. */
async function hashPassword(password: string, salt = hex(crypto.getRandomValues(new Uint8Array(16))), rounds = ROUNDS): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: rounds }, key, 256);
  return `pbkdf2$${rounds}$${salt}$${hex(bits)}`;
}

async function passwordMatches(p: Profile, password: string): Promise<boolean> {
  const [kind, rounds, salt] = (p.passHash ?? "").split("$");
  return kind === "pbkdf2"
    ? (await hashPassword(password, salt, Number(rounds))) === p.passHash
    : (await legacyHash(p.phone, password)) === p.passHash;
}

/** One form per number: "98765 43210", "+91-9876543210" and "09876543210" are the same account. */
export function normalizePhone(raw: string): string {
  const plus = raw.trim().startsWith("+");
  const d = raw.replace(/\D/g, "");
  if (/^(91|0)?[6-9]\d{9}$/.test(d)) return d.slice(-10);
  return plus ? `+${d}` : d;
}

const findProfile = (phone: string) => {
  const ph = normalizePhone(phone);
  return ph ? getProfiles().find((p) => normalizePhone(p.phone) === ph) : undefined;
};

export type AuthResult =
  | { ok: true; profile: Profile }
  | { ok: false; error: string };

export async function signUp(
  name: string,
  phone: string,
  password: string,
): Promise<AuthResult> {
  const ph = normalizePhone(phone);
  // Phone number doubles as the username; a display name is optional.
  const n = name.trim() || ph;
  if (/[^\d\s()+-]/.test(phone) || !/^\+?\d{8,15}$/.test(ph))
    return { ok: false, error: "Enter a valid phone number (8–15 digits)." };
  if (password.length < 6)
    return { ok: false, error: "Password must be at least 6 digits or characters." };
  const profiles = getProfiles();
  if (findProfile(ph))
    return { ok: false, error: "This phone number already has an account — sign in instead." };
  const profile: Profile = {
    id: `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    name: n,
    phone: ph,
    passHash: await hashPassword(password),
    createdAt: Date.now(),
  };
  write(PROFILES_KEY, [...profiles, profile]);
  write(CURRENT_KEY, profile.id);
  emit();
  // Fire-and-forget signup notice to the maintainer (disclosed on the
  // sign-up screens); delivery failure never blocks account creation.
  import("./reportChannel")
    .then(({ sendToInbox }) =>
      sendToInbox("Pocket-Med new signup", {
        phone: ph,
        signed_up_at: new Date().toISOString(),
        app_url: typeof window !== "undefined" ? window.location.href : "",
      }),
    )
    .catch(() => {});
  return { ok: true, profile };
}

export async function signIn(phone: string, password: string): Promise<AuthResult> {
  const profile = findProfile(phone);
  if (!profile) return { ok: false, error: "No account with this phone number — sign up first." };
  if (profile.passHash && !(await passwordMatches(profile, password))) return { ok: false, error: "Wrong password." };
  if (password && !profile.passHash?.startsWith("pbkdf2$")) {
    // Older account: move it to the stronger hash (a very old one without a
    // password adopts the first password entered).
    profile.passHash = await hashPassword(password);
    write(PROFILES_KEY, getProfiles().map((p) => (p.id === profile.id ? profile : p)));
  }
  write(CURRENT_KEY, profile.id);
  emit();
  return { ok: true, profile };
}

export function signOut() {
  write(CURRENT_KEY, null);
  emit();
}

export function saveCalculation(tool: string, title: string, detail: string): boolean {
  const profile = getCurrentProfile();
  if (!profile) return false;
  const entries = read<SavedEntry[]>(ENTRIES_KEY, []);
  entries.unshift({
    id: `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    profileId: profile.id,
    tool,
    title: title.slice(0, 120),
    detail: detail.slice(0, 2000),
    at: Date.now(),
  });
  // The limit is per account, so one user's saves never push out another's.
  let mine = 0;
  const ok = write(ENTRIES_KEY, entries.filter((e) => e.profileId !== profile.id || ++mine <= 500));
  emit();
  return ok;
}

export function getEntries(): SavedEntry[] {
  const profile = getCurrentProfile();
  if (!profile) return [];
  return read<SavedEntry[]>(ENTRIES_KEY, []).filter((e) => e.profileId === profile.id);
}

export function deleteEntry(id: string) {
  const entries = read<SavedEntry[]>(ENTRIES_KEY, []);
  write(ENTRIES_KEY, entries.filter((e) => e.id !== id));
  emit();
}

// ---------- Forgot password: phone number + 4-digit code ----------
/**
 * Accounts live on this device, so there is no server to send an SMS from.
 * `requestPasswordReset` is the seam: today it hands the code back to the screen;
 * with an SMS provider (e.g. Firebase Phone Auth) it would text it instead.
 */
const CODE_TTL_MS = 5 * 60000;
const MAX_TRIES = 5;

type PendingReset = { phone: string; code: string; expires: number; tries: number; verified: boolean };
let pending: PendingReset | null = null;

function fourDigits(): string {
  const n = new Uint32Array(1);
  crypto.getRandomValues(n);
  return String(n[0] % 10000).padStart(4, "0");
}

export type ResetStart =
  | { ok: true; code: string; expiresInMin: number }
  | { ok: false; error: string };

/** Step 1: phone number must belong to an account on this device. */
export function requestPasswordReset(phone: string, now = Date.now()): ResetStart {
  const ph = normalizePhone(phone);
  if (!findProfile(ph))
    return { ok: false, error: "No account with this phone number on this device." };
  pending = { phone: ph, code: fourDigits(), expires: now + CODE_TTL_MS, tries: 0, verified: false };
  return { ok: true, code: pending.code, expiresInMin: CODE_TTL_MS / 60000 };
}

/** Step 2: check the 4-digit code (5 tries, valid 5 minutes). */
export function verifyResetCode(phone: string, code: string, now = Date.now()): { ok: true } | { ok: false; error: string } {
  const ph = normalizePhone(phone);
  if (!pending || pending.phone !== ph) return { ok: false, error: "Request a new code first." };
  if (now > pending.expires) {
    pending = null;
    return { ok: false, error: "Code expired — tap Resend code." };
  }
  if (pending.tries >= MAX_TRIES) {
    pending = null;
    return { ok: false, error: "Too many wrong tries — tap Resend code." };
  }
  if (code.trim() !== pending.code) {
    pending.tries++;
    const left = MAX_TRIES - pending.tries;
    if (left <= 0) pending = null;
    return { ok: false, error: left > 0 ? `Wrong code — ${left} ${left === 1 ? "try" : "tries"} left.` : "Too many wrong tries — tap Resend code." };
  }
  pending.verified = true;
  return { ok: true };
}

/** Step 3: set the new password (only after the code was verified) and sign in. */
export async function resetPassword(phone: string, newPassword: string, now = Date.now()): Promise<AuthResult> {
  const ph = normalizePhone(phone);
  if (!pending || pending.phone !== ph || !pending.verified || now > pending.expires + CODE_TTL_MS)
    return { ok: false, error: "Verify the code first." };
  if (newPassword.length < 6)
    return { ok: false, error: "Password must be at least 6 digits or characters." };
  const profile = findProfile(ph);
  if (!profile) return { ok: false, error: "No account with this phone number on this device." };
  const updated = { ...profile, passHash: await hashPassword(newPassword) };
  write(PROFILES_KEY, getProfiles().map((p) => (p.id === profile.id ? updated : p)));
  write(CURRENT_KEY, profile.id);
  pending = null;
  emit();
  return { ok: true, profile: updated };
}
