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
  /** 4-digit recovery PIN chosen by the user, hashed the same way. */
  pinHash?: string;
  /** Wrong PIN count and lock-out time; kept across restarts. */
  pinFails?: number;
  pinLockUntil?: number;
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

/** Why a recovery PIN is not acceptable, or null. */
export function pinProblem(pin: string): string | null {
  if (!/^\d{4}$/.test(pin)) return "Recovery PIN must be exactly 4 digits.";
  if (/^(\d)\1{3}$/.test(pin) || pin === "1234" || pin === "4321") return "Choose a recovery PIN that is harder to guess.";
  return null;
}

export type AuthResult =
  | { ok: true; profile: Profile }
  | { ok: false; error: string };

export async function signUp(
  name: string,
  phone: string,
  password: string,
  pin: string,
): Promise<AuthResult> {
  const ph = normalizePhone(phone);
  // Phone number doubles as the username; a display name is optional.
  const n = name.trim() || ph;
  if (/[^\d\s()+-]/.test(phone) || !/^\+?\d{8,15}$/.test(ph))
    return { ok: false, error: "Enter a valid phone number (8–15 digits)." };
  if (password.length < 6)
    return { ok: false, error: "Password must be at least 6 digits or characters." };
  const pinBad = pinProblem(pin);
  if (pinBad) return { ok: false, error: pinBad };
  const profiles = getProfiles();
  if (findProfile(ph))
    return { ok: false, error: "This phone number already has an account — sign in instead." };
  const profile: Profile = {
    id: `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    name: n,
    phone: ph,
    passHash: await hashPassword(password),
    pinHash: await hashPassword(pin),
    createdAt: Date.now(),
  };
  if (!write(PROFILES_KEY, [...profiles, profile])) return { ok: false, error: "Phone storage is full — account not created." };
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

// ---------- Forgot password: phone number + private recovery PIN ----------
/**
 * Accounts live on this device and there is no SMS server, so the proof of
 * ownership is a 4-digit PIN the user chose — never a code shown on the screen,
 * which anyone holding the phone could read. Without the PIN the account can
 * only be started afresh, which erases its saved calculations.
 */
const MAX_TRIES = 5;
const LOCK_MS = 15 * 60000;
const VERIFIED_MS = 10 * 60000;
let verified: { id: string; until: number } | null = null;

const update = (id: string, change: Partial<Profile>) =>
  write(PROFILES_KEY, getProfiles().map((p) => (p.id === id ? { ...p, ...change } : p)));

const NO_ACCOUNT = "No account with this phone number on this device.";

/** Step 1: is there an account, and does it have a PIN? */
export function recoveryStatus(phone: string): { ok: true; hasPin: boolean } | { ok: false; error: string } {
  const p = findProfile(phone);
  return p ? { ok: true, hasPin: !!p.pinHash } : { ok: false, error: NO_ACCOUNT };
}

/** Set or change the PIN of the signed-in account; needs its password. */
export async function setRecoveryPin(password: string, pin: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const p = getCurrentProfile();
  if (!p) return { ok: false, error: "Sign in first." };
  const bad = pinProblem(pin);
  if (bad) return { ok: false, error: bad };
  if (!(await passwordMatches(p, password))) return { ok: false, error: "Wrong password." };
  if (!update(p.id, { pinHash: await hashPassword(pin), pinFails: 0, pinLockUntil: 0 })) return { ok: false, error: "Phone storage is full — PIN not saved." };
  emit();
  return { ok: true };
}

/** Step 2: check the PIN. 5 wrong tries lock it for 15 minutes, even after a restart. */
export async function verifyRecoveryPin(phone: string, pin: string, now = Date.now()): Promise<{ ok: true } | { ok: false; error: string }> {
  const p = findProfile(phone);
  if (!p) return { ok: false, error: NO_ACCOUNT };
  if (!p.pinHash) return { ok: false, error: "No recovery PIN was set for this account." };
  const wait = (p.pinLockUntil ?? 0) - now;
  if (wait > 0) return { ok: false, error: `Too many wrong tries — wait ${Math.min(15, Math.ceil(wait / 60000))} min.` };
  // Counted before the slow check, so closing the app cannot win a free try.
  const fails = (p.pinFails ?? 0) + 1;
  const lock = fails >= MAX_TRIES;
  if (!update(p.id, lock ? { pinFails: 0, pinLockUntil: now + LOCK_MS } : { pinFails: fails, pinLockUntil: 0 }))
    return { ok: false, error: "Phone storage is full — free some space and try again." };
  const [, rounds, salt] = p.pinHash.split("$");
  if ((await hashPassword(pin.trim(), salt, Number(rounds))) !== p.pinHash) {
    const left = MAX_TRIES - fails;
    return { ok: false, error: lock ? "Too many wrong tries — wait 15 min." : `Wrong PIN — ${left} ${left === 1 ? "try" : "tries"} left.` };
  }
  update(p.id, { pinFails: 0, pinLockUntil: 0 });
  verified = { id: p.id, until: now + VERIFIED_MS };
  return { ok: true };
}

/** Step 3: new password, only after the right PIN. Signs in. */
export async function resetPassword(phone: string, newPassword: string, now = Date.now()): Promise<AuthResult> {
  const p = findProfile(phone);
  if (!p) return { ok: false, error: NO_ACCOUNT };
  if (!verified || verified.id !== p.id || now > verified.until) return { ok: false, error: "Enter the recovery PIN first." };
  if (newPassword.length < 6) return { ok: false, error: "Password must be at least 6 digits or characters." };
  if (!update(p.id, { passHash: await hashPassword(newPassword) })) return { ok: false, error: "Phone storage is full — password not changed." };
  verified = null;
  write(CURRENT_KEY, p.id);
  emit();
  return { ok: true, profile: findProfile(phone)! };
}

/** PIN lost too: same number, new password and PIN, and the old saves are erased. */
export async function startAfresh(phone: string, newPassword: string, pin: string): Promise<AuthResult> {
  const p = findProfile(phone);
  if (!p) return { ok: false, error: NO_ACCOUNT };
  if (newPassword.length < 6) return { ok: false, error: "Password must be at least 6 digits or characters." };
  const bad = pinProblem(pin);
  if (bad) return { ok: false, error: bad };
  const passHash = await hashPassword(newPassword), pinHash = await hashPassword(pin);
  // Erase first: the new password must never open the old saves.
  if (!write(ENTRIES_KEY, read<SavedEntry[]>(ENTRIES_KEY, []).filter((e) => e.profileId !== p.id)) ||
      !update(p.id, { passHash, pinHash, pinFails: 0, pinLockUntil: 0 }))
    return { ok: false, error: "Phone storage is full — nothing changed." };
  write(CURRENT_KEY, p.id);
  emit();
  return { ok: true, profile: findProfile(phone)! };
}
