import { useState, useSyncExternalStore } from "react";
import {
  getCurrentProfile,
  getVersion,
  recoveryStatus,
  resetPassword,
  setRecoveryPin,
  signIn,
  signOut,
  signUp,
  startAfresh,
  subscribe,
  verifyRecoveryPin,
} from "../lib/accounts";
import { APK_URL, isWebsite } from "../lib/platform";
import ToolIcon, { TOOL_TEXT } from "./ToolIcon";

export type MenuTarget =
  | "home" | "pedDose" | "growth" | "bp" | "nbWeight" | "hol" | "bili" | "bmi" | "crCl" | "egfr" | "ascvd" | "regimen" | "insulin" | "ob" | "ancScan" | "bishop" | "calc" | "calendar" | "notes" | "timer" | "saved" | "report";

const LINK_GROUPS: {
  heading: string | null;
  links: { id: MenuTarget; label: string }[];
}[] = [
  { heading: null, links: [{ id: "home", label: "Home" }] },
  {
    heading: "Pediatrics",
    links: [
      { id: "pedDose", label: "Ped Dose Calculator" },
      { id: "growth", label: "Growth Charts" },
      { id: "bp", label: "Ped-BP" },
      { id: "hol", label: "Hours of Life" },
      { id: "nbWeight", label: "Newborn Weight Loss" },
      { id: "bili", label: "Neonatal Jaundice (Bili)" },
    ],
  },
  { heading: "OBG", links: [{ id: "ob", label: "OB / EDD" }, { id: "ancScan", label: "ANC Scan (Growth & Doppler)" }, { id: "bishop", label: "Modified Bishop Score" }] },
  {
    heading: "Medicine",
    links: [
      { id: "crCl", label: "Creatinine Clearance" },
      { id: "egfr", label: "eGFR (Adult)" },
      { id: "insulin", label: "Insulin" },
      { id: "regimen", label: "Polypharm" },
      { id: "bmi", label: "BMI" },
      { id: "ascvd", label: "ASCVD Risk" },
    ],
  },
  { heading: "General", links: [{ id: "timer", label: "Timer / Stopwatch" }, { id: "calc", label: "Calculator" }, { id: "calendar", label: "Calendar" }, { id: "notes", label: "Notes" }] },
  {
    heading: null,
    links: [
      { id: "saved", label: "Saved Calculations" },
      { id: "report", label: "Report an Issue" },
    ],
  },
];

const inputCls =
  "mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500";

export default function SideMenu({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (t: MenuTarget) => void;
}) {
  useSyncExternalStore(subscribe, getVersion);
  const profile = getCurrentProfile();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [pin, setPin] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const submit = async () => {
    setBusy(true);
    setErr(null);
    const result =
      mode === "signup"
        ? await signUp("", phone, password, pin)
        : await signIn(phone, password);
    setBusy(false);
    if (!result.ok) {
      setErr(result.error);
      return;
    }
    setPhone("");
    setPassword("");
    setPin("");
    setMode("signin");
  };

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-label="Menu">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-slate-900/40"
      />
      <div className="absolute left-0 top-0 flex h-full w-72 max-w-[85vw] flex-col overflow-y-auto bg-white shadow-2xl">
        <div className="border-b border-slate-200 p-3">
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Pocket-Med" className="h-10 w-auto" />
        </div>
        <nav className="flex-1 p-2">
          {LINK_GROUPS.map((group, gi) => (
            <div key={group.heading ?? `group-${gi}`} className="mb-1 last:mb-0">
              {group.heading && (
                <p className="section-label px-3 pb-1 pt-2 text-[12px]">
                  {group.heading}
                </p>
              )}
              {group.links.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    onNavigate(l.id);
                    onClose();
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  <ToolIcon id={l.id} className={`h-4.5 w-4.5 ${TOOL_TEXT[l.id]}`} /> {l.label}
                </button>
              ))}
            </div>
          ))}
          {/* Direct APK download — only meaningful when browsing the website */}
          {isWebsite() && (
            <div className="mt-1">
              <a
                href={APK_URL}
                download="Pocket-Med.apk"
                className="flex w-full items-center gap-3 rounded-lg bg-emerald-50 px-3 py-2.5 text-left text-sm font-bold text-emerald-900 hover:bg-emerald-100"
              >
                ⬇ Download Android app (APK)
              </a>
              <p className="px-3 pt-1 text-[10px] leading-snug text-slate-500">
                Chrome asks "File might be harmful" for EVERY app installed
                outside the Play Store — tap "Download anyway", then open the
                file from the notification shade to install.
              </p>
            </div>
          )}
        </nav>
        <div id="pm-account" className="border-t border-slate-200 p-4">
          {!profile && (
            <p className="mb-2 text-[11px] font-semibold text-slate-600">
              Optional — only needed to save calculations to an account.
            </p>
          )}
          {profile ? (
            <>
              <p className="text-sm font-bold text-slate-900">{profile.phone}</p>
              {profile.name !== profile.phone && (
                <p className="text-xs text-slate-600">{profile.name}</p>
              )}
              <RecoveryPin key={profile.id} hasPin={!!profile.pinHash} />
              <button
                type="button"
                onClick={signOut}
                className="mt-2 text-xs font-semibold text-rose-700 underline"
              >
                Sign out
              </button>
            </>
          ) : mode === "forgot" ? (
            <ForgotPassword
              initialPhone={phone}
              onDone={() => { setPhone(""); setPassword(""); setErr(null); setMode("signin"); }}
            />
          ) : (
            <>
              <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => { setMode("signin"); setErr(null); }}
                  className={`flex-1 rounded-md px-2 py-1.5 ${mode === "signin" ? "bg-white text-slate-900 shadow" : "text-slate-600"}`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => { setMode("signup"); setErr(null); }}
                  className={`flex-1 rounded-md px-2 py-1.5 ${mode === "signup" ? "bg-white text-slate-900 shadow" : "text-slate-600"}`}
                >
                  Sign up
                </button>
              </div>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone number"
                inputMode="tel"
                className={inputCls}
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "signup" ? "Password (min 6 digits)" : "Password"}
                type="password"
                inputMode="numeric"
                className={inputCls}
              />
              {mode === "signup" && (
                <>
                  <PinInput value={pin} onChange={setPin} label="Recovery PIN (4 digits)" />
                  <p className="mt-1 text-[11px] font-semibold leading-snug text-slate-600">Remember this PIN: it is the only way to reset a forgotten password.</p>
                </>
              )}
              {err && <p className="mt-1 text-xs text-red-700">{err}</p>}
              {mode === "signin" && (
                <button
                  type="button"
                  onClick={() => { setErr(null); setMode("forgot"); }}
                  className="mt-1.5 text-xs font-bold text-sky-800 underline"
                >
                  Forgot password?
                </button>
              )}
              <button
                type="button"
                onClick={submit}
                disabled={busy}
                className="mt-2 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
              >
                {mode === "signup" ? "Create account" : "Sign in"}
              </button>
              <p className="mt-2 text-[11px] leading-snug text-slate-600">
                Saved calculations stay on this device. At sign-up your phone number is shared once with the app maintainer for records.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PinInput({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <input value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 4))}
      placeholder={label} aria-label={label} type="password" inputMode="numeric" autoComplete="off" maxLength={4} className={inputCls} />
  );
}

/** Signed in: set or change the recovery PIN. Older accounts have none yet. */
function RecoveryPin({ hasPin }: { hasPin: boolean }) {
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState("");
  const [pin, setPin] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    const r = await setRecoveryPin(pw, pin);
    setBusy(false);
    if (!r.ok) { setErr(r.error); return; }
    setOpen(false); setPw(""); setPin(""); setErr(null);
  };
  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)}
        className={hasPin ? "mt-2 block text-xs font-semibold text-sky-800 underline" : "mt-2 block w-full rounded-lg border-2 border-amber-500 bg-amber-50 px-3 py-2 text-left text-xs font-bold text-amber-950"}>
        {hasPin ? "Change recovery PIN" : "Set a recovery PIN now — without it a forgotten password cannot be reset"}
      </button>
    );
  return (
    <div className="mt-2">
      <input value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Your password" aria-label="Your password" type="password" className={inputCls} />
      <PinInput value={pin} onChange={setPin} label="New recovery PIN (4 digits)" />
      {err && <p className="mt-1 text-xs text-red-700">{err}</p>}
      <button type="button" onClick={save} disabled={busy} className={primaryCls}>Save PIN</button>
    </div>
  );
}

/** Forgot password: phone number → recovery PIN → new password. */
function ForgotPassword({ initialPhone, onDone }: { initialPhone: string; onDone: () => void }) {
  const [step, setStep] = useState<"phone" | "pin" | "newpass" | "afresh">("phone");
  const [phone, setPhone] = useState(initialPhone);
  const [hasPin, setHasPin] = useState(true);
  const [pin, setPin] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const go = (to: typeof step) => { setErr(null); setPin(""); setStep(to); };
  const next = () => {
    const r = recoveryStatus(phone);
    if (!r.ok) { setErr(r.error); return; }
    setHasPin(r.hasPin);
    go(r.hasPin ? "pin" : "afresh");
  };
  const check = async () => {
    setBusy(true);
    const r = await verifyRecoveryPin(phone, pin);
    setBusy(false);
    if (!r.ok) { setErr(r.error); return; }
    go("newpass");
  };
  const save = async () => {
    if (pw !== pw2) { setErr("The two passwords don't match."); return; }
    setBusy(true);
    const r = step === "afresh" ? await startAfresh(phone, pw, pin) : await resetPassword(phone, pw);
    setBusy(false);
    if (!r.ok) { setErr(r.error); return; }
    onDone();
  };
  const passwords = (
    <>
      <input value={pw} onChange={(e) => setPw(e.target.value)} placeholder="New password (min 6)" type="password" inputMode="numeric" className={inputCls} />
      <input value={pw2} onChange={(e) => setPw2(e.target.value)} placeholder="Repeat new password" type="password" inputMode="numeric" className={inputCls} />
    </>
  );

  return (
    <div>
      <p className="text-sm font-black text-slate-900">Reset password</p>

      {step === "phone" && (
        <>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Registered phone number" inputMode="tel" className={inputCls} />
          {err && <p className="mt-1 text-xs text-red-700">{err}</p>}
          <button type="button" onClick={next} className={primaryCls}>Next</button>
        </>
      )}

      {step === "pin" && (
        <>
          <PinInput value={pin} onChange={setPin} label="Your 4-digit recovery PIN" />
          {err && <p className="mt-1 text-xs text-red-700">{err}</p>}
          <button type="button" onClick={check} disabled={busy || pin.length !== 4} className={primaryCls}>Check PIN</button>
          <button type="button" onClick={() => go("afresh")} className="mt-1.5 block text-xs font-bold text-sky-800 underline">Forgot the PIN too?</button>
        </>
      )}

      {step === "newpass" && (
        <>
          {passwords}
          {err && <p className="mt-1 text-xs text-red-700">{err}</p>}
          <button type="button" onClick={save} disabled={busy} className={primaryCls}>Save & sign in</button>
        </>
      )}

      {step === "afresh" && (
        <>
          <p className="mt-2 rounded-lg border-2 border-red-600 bg-red-50 p-2 text-xs font-bold text-red-800">
            {hasPin ? "" : "This account has no recovery PIN. "}You can start afresh with this number, but its saved calculations will be ERASED. Notes are not affected.
          </p>
          {passwords}
          <PinInput value={pin} onChange={setPin} label="New recovery PIN (4 digits)" />
          <label className="mt-2 flex items-start gap-2 text-xs font-bold text-slate-900">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0" />
            Erase this account's saved calculations
          </label>
          {err && <p className="mt-1 text-xs text-red-700">{err}</p>}
          <button type="button" onClick={save} disabled={busy || !agree} className={primaryCls}>Erase and start afresh</button>
        </>
      )}

      <button type="button" onClick={onDone} className="mt-2 block text-xs font-semibold text-slate-600 underline">
        ← Back to sign in
      </button>
    </div>
  );
}

const primaryCls =
  "mt-2 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50";
