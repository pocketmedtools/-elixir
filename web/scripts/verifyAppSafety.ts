/**
 * App safety checks that are not clinical maths: on-device accounts
 * (phone formats, password storage, reset) and live-update validation.
 */
import { createHash } from "node:crypto";

const mem = new Map<string, string>();
let full = false;
(globalThis as unknown as { localStorage: unknown }).localStorage = {
  getItem: (k: string) => mem.get(k) ?? null,
  setItem: (k: string, v: string) => { if (full) throw new Error("QuotaExceededError"); mem.set(k, v); },
  removeItem: (k: string) => { mem.delete(k); },
};
// The sign-up notice must not leave this test.
(globalThis as unknown as { fetch: unknown }).fetch = async () => { throw new Error("offline"); };
Object.assign(globalThis, { __BUILD_ID__: "test", __NATIVE_VERSION__: 7 });

let n = 0, bad = 0;
const check = (ok: boolean, msg: string) => { n++; if (!ok) { bad++; console.log("  ✗", msg); } };

const A = await import("../src/lib/accounts");
const L = await import("../src/lib/liveUpdate");

// ---- phone numbers: every way of writing one number is one account ----
const FORMS = ["9876543210", "98765 43210", "98765-43210", "+919876543210", "+91 98765 43210", "09876543210", "919876543210", " 9876543210 "];
for (const f of FORMS) check(A.normalizePhone(f) === "9876543210", `normalizePhone(${f}) = ${A.normalizePhone(f)}`);
check(A.normalizePhone("+1 202 555 0143") === "+12025550143", "foreign number keeps its country code");
for (const b of ["", "123", "98765abcde", "phone", "12345678901234567"]) check(!(await A.signUp("", b, "secret1", "2580")).ok, `sign-up refuses "${b}"`);
check(!(await A.signUp("", "9876543210", "12345", "2580")).ok, "short password refused");
for (const b of ["", "123", "12345", "abcd", "1111", "1234"]) check(!(await A.signUp("", "9876543210", "secret1", b)).ok, `PIN refused: "${b}"`);
check((await A.signUp("", "+91 98765 43210", "secret1", "2580")).ok, "sign-up");
for (const f of FORMS) {
  check(!(await A.signUp("", f, "secret1", "2580")).ok, `duplicate refused for ${f}`);
  check((await A.signIn(f, "secret1")).ok, `sign-in as ${f}`);
  check(!(await A.signIn(f, "wrong12")).ok, `wrong password as ${f}`);
}
check(!(await A.signIn("9876543210", "")).ok, "blank password refused");

// ---- stored hash: salted, slow, no trace of the password ----
const raw = mem.get("POCKETMED_PROFILES")!;
check(/pbkdf2\$210000\$[0-9a-f]{32}\$[0-9a-f]{64}/.test(raw) && !raw.includes("secret1"), "password stored as salted PBKDF2");

// ---- older accounts keep working and are upgraded ----
const legacy = createHash("sha256").update("98111 22233:oldpass").digest("hex");
mem.set("POCKETMED_PROFILES", JSON.stringify([...JSON.parse(raw), { id: "old", name: "x", phone: "98111 22233", passHash: legacy, createdAt: 1 }]));
check(!(await A.signIn("9811122233", "nope123")).ok, "older account: wrong password refused");
check((await A.signIn("9811122233", "oldpass")).ok, "older account signs in");
check(JSON.parse(mem.get("POCKETMED_PROFILES")!).find((p: { id: string }) => p.id === "old").passHash.startsWith("pbkdf2$"), "older account upgraded");
check((await A.signIn("+919811122233", "oldpass")).ok, "upgraded account signs in again");

// ---- password reset: private PIN, never shown ----
check(!mem.get("POCKETMED_PROFILES")!.includes("2580"), "PIN stored only as a hash");
check(!A.recoveryStatus("9000000000").ok, "reset: unknown number");
check(JSON.stringify(A.recoveryStatus("+91 9876543210")) === '{"ok":true,"hasPin":true}', "reset: PIN known, nothing leaked");
check(!(await A.resetPassword("9876543210", "newpass1", 0)).ok, "reset: not without the PIN");
for (let i = 0; i < 5; i++) check(!(await A.verifyRecoveryPin("9876543210", "9999", 1)).ok, "reset: wrong PIN");
check(!(await A.verifyRecoveryPin("9876543210", "2580", 1)).ok, "reset: locked after 5 wrong tries");
check(!(await A.verifyRecoveryPin("9876543210", "2580", 15 * 60000)).ok, "reset: still locked at 15 min");
check((await A.verifyRecoveryPin("98765 43210", "2580", 15 * 60000 + 2)).ok, "reset: right PIN after the lock");
check(!(await A.resetPassword("9811122233", "newpass1", 15 * 60000 + 3)).ok, "reset: PIN of one account does not open another");
check(!(await A.resetPassword("9876543210", "newpass1", 26 * 60000)).ok, "reset: PIN check expires");
check((await A.verifyRecoveryPin("9876543210", "2580", 0)).ok && (await A.resetPassword("+919876543210", "newpass1", 0)).ok, "reset: new password set");
check(!(await A.resetPassword("9876543210", "again123", 0)).ok, "reset: works once");
// Older account without a PIN
const st = A.recoveryStatus("9811122233");
check(st.ok && !st.hasPin && !(await A.verifyRecoveryPin("9811122233", "2580")).ok, "older account: no PIN yet");
await A.signIn("9811122233", "oldpass");
check(!(await A.setRecoveryPin("wrongpw", "2468")).ok && (await A.setRecoveryPin("oldpass", "2468")).ok, "PIN set only with the password");
// Starting afresh erases that account's saves, nobody else's
A.saveCalculation("t", "old-user", "x");
await A.signIn("9876543210", "newpass1"); A.saveCalculation("t", "other-user", "x");
check((await A.startAfresh("9811122233", "brandnew", "1357")).ok && A.getEntries().length === 0, "afresh: old saves erased");
check(!(await A.signIn("9811122233", "oldpass")).ok, "afresh: old password gone");
await A.signIn("9876543210", "newpass1");
check(A.getEntries().some((e) => e.title === "other-user"), "afresh: other account untouched");
check(!(await A.signIn("9876543210", "secret1")).ok && (await A.signIn("9876543210", "newpass1")).ok, "reset: only the new password works");

// ---- a full phone is reported, never shown as saved ----
check(A.saveCalculation("t", "a", "b"), "saves");
full = true;
check(!A.saveCalculation("t", "a", "b"), "storage full is reported as not saved");
full = false;

// ---- live update manifest ----
const good = { build: "348fa73", native: 7, minNative: 4, files: [{ p: "index.html", s: 1, h: "a" }, { p: "assets/index-Be_o0PCq.js", s: 2 }] };
check(L.isNewer(good, "old", 7), "good manifest accepted");
check(!L.isNewer(good, "348fa73", 7) && !L.isNewer(good, "old", 3), "same build / too old app refused");
for (const p of ["../x", "a/../../x", "/etc/x", "..", "a//b", "a\\b", "", ".hidden", "a/.."])
  check(!L.isNewer({ ...good, files: [...good.files, { p, s: 1 }] }, "old", 7), `path "${p}" refused`);
for (const build of ["../x", "a/b", "", "a b"]) check(!L.isNewer({ ...good, build }, "old", 7), `build "${build}" refused`);

const bytes = Buffer.from(Array.from({ length: 300000 }, (_, i) => (i * 7919) % 256));
const h = createHash("sha256").update(bytes).digest("hex");
check((await L.sha256Hex(bytes.toString("base64"))) === h, "download hash = published hash");
check((await L.sha256Hex(bytes.toString("base64").replace(/.{76}/g, "$&\n"))) === h, "hash with line-wrapped base64 from the phone");
bytes[1234] ^= 1;
check((await L.sha256Hex(bytes.toString("base64"))) !== h, "same size, one changed byte is caught");

console.log(`App safety: ${n} checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
