import { usePersist } from "../lib/lastState";
import {
  MGG_PER_MGMMOL,
  RISK_LABEL,
  UMOL_PER_MGDL,
  aStage,
  egfrCreatinine,
  egfrCreatinineCystatin,
  gStage,
  kdigoRisk,
  kidneyPlan,
  type Risk,
  type Sex,
} from "../lib/egfrMath";
import SaveButton from "./SaveButton";

const input =
  "mt-1 w-full rounded-lg border-2 border-slate-300 px-3 py-2.5 text-base font-semibold text-slate-900 outline-none focus:border-slate-900";
const label = "text-xs font-bold text-slate-700";

function num(v: string): number | "" {
  if (v.trim() === "") return "";
  const n = Number(v);
  return Number.isFinite(n) ? n : "";
}

function Choice<T extends string>({ value, onChange, options, ariaLabel }: {
  value: T | null; onChange: (v: T) => void; options: { v: T; label: string }[]; ariaLabel: string;
}) {
  return (
    <div className="mt-1 flex gap-1.5" role="group" aria-label={ariaLabel}>
      {options.map((o) => {
        const on = value === o.v;
        return (
          <button key={o.v} type="button" aria-pressed={on} onClick={() => onChange(o.v)}
            className={`flex-1 rounded-lg border-2 px-2 py-2 text-sm font-extrabold ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-800"}`}>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** Header colour by eGFR (G stage) or, with ACR, by KDIGO risk. */
const RISK_STYLE: Record<Risk, string> = {
  low: "bg-emerald-800",
  moderate: "bg-amber-600",
  high: "bg-orange-700",
  veryHigh: "bg-red-700",
};

const G_ROWS = [
  ["G1", "≥90", "Normal or high"],
  ["G2", "60–89", "Mildly decreased"],
  ["G3a", "45–59", "Mildly to moderately decreased"],
  ["G3b", "30–44", "Moderately to severely decreased"],
  ["G4", "15–29", "Severely decreased"],
  ["G5", "<15", "Kidney failure"],
];

export default function EgfrTool() {
  const [age, setAge] = usePersist<number | "">("egfr", "age", "");
  const [sex, setSex] = usePersist<Sex | "">("egfr", "sex", "");
  const [crUnit, setCrUnit] = usePersist<"mg" | "umol">("egfr", "crUnit", "mg");
  const [cr, setCr] = usePersist<number | "">("egfr", "cr", "");
  const [cys, setCys] = usePersist<number | "">("egfr", "cys", "");
  const [acrUnit, setAcrUnit] = usePersist<"mgg" | "mgmmol">("egfr", "acrUnit", "mgg");
  const [acr, setAcr] = usePersist<number | "">("egfr", "acr", "");

  const scrMgDl = cr === "" ? null : crUnit === "umol" ? cr / UMOL_PER_MGDL : cr;
  const acrMgG = acr === "" ? null : acrUnit === "mgmmol" ? acr * MGG_PER_MGMMOL : acr;
  const acrBad = acrMgG != null && !(acrMgG >= 0 && acrMgG <= 50000);

  const ready = age !== "" && sex !== "" && scrMgDl != null;
  const res = ready
    ? cys !== ""
      ? egfrCreatinineCystatin(sex, age, scrMgDl, cys)
      : egfrCreatinine(sex, age, scrMgDl)
    : null;
  const crOnly = ready && cys !== "" ? egfrCreatinine(sex, age, scrMgDl) : null;
  const egfr = res?.ok ? res.egfr : null;
  const g = egfr != null ? gStage(egfr) : null;
  const a = acrMgG != null && !acrBad ? aStage(acrMgG) : null;
  const risk = g && a ? kdigoRisk(g.stage, a.stage) : null;
  const plan = egfr != null ? kidneyPlan(egfr, a ? acrMgG : null) : null;
  const headStyle = risk ? RISK_STYLE[risk]
    : egfr == null ? "" : egfr >= 60 ? RISK_STYLE.low : egfr >= 45 ? RISK_STYLE.moderate : egfr >= 30 ? RISK_STYLE.high : RISK_STYLE.veryHigh;

  return (
    <div className="mx-auto max-w-xl px-3 py-5">
      <h2 className="text-xl font-extrabold tracking-tight text-slate-900">eGFR (Adult)</h2>
      <p className="mt-0.5 text-xs font-semibold text-slate-600">CKD-EPI 2021 (race-free) · KDIGO 2024 staging. Age 18 and over.</p>

      <section className="mt-3 rounded-xl border-2 border-slate-300 bg-white p-3">
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className={label}>Age (years)</span>
            <input type="number" inputMode="numeric" data-adv="2" value={age} onChange={(e) => setAge(num(e.target.value))} className={input} />
          </label>
          <div>
            <span className={label}>Sex</span>
            <Choice value={sex || null} onChange={setSex} ariaLabel="Sex"
              options={[{ v: "Female" as Sex, label: "Female" }, { v: "Male" as Sex, label: "Male" }]} />
          </div>
        </div>

        <div className="mt-3 flex items-end justify-between gap-2">
          <label className="block flex-1">
            <span className={label}>Serum creatinine</span>
            <input type="number" inputMode="decimal" value={cr} onChange={(e) => setCr(num(e.target.value))} className={input} aria-label="Serum creatinine" />
          </label>
          <div className="w-40">
            <Choice value={crUnit} onChange={setCrUnit} ariaLabel="Creatinine unit"
              options={[{ v: "mg" as const, label: "mg/dL" }, { v: "umol" as const, label: "µmol/L" }]} />
          </div>
        </div>

        <label className="mt-3 block">
          <span className={label}>Cystatin C (mg/L) — optional, makes eGFR more accurate</span>
          <input type="number" inputMode="decimal" value={cys} onChange={(e) => setCys(num(e.target.value))} className={input} aria-label="Cystatin C" />
        </label>

        <div className="mt-3 flex items-end justify-between gap-2">
          <label className="block flex-1">
            <span className={label}>Urine ACR — optional</span>
            <input type="number" inputMode="decimal" value={acr} onChange={(e) => setAcr(num(e.target.value))} className={input} aria-label="Urine albumin creatinine ratio" />
          </label>
          <div className="w-44">
            <Choice value={acrUnit} onChange={setAcrUnit} ariaLabel="ACR unit"
              options={[{ v: "mgg" as const, label: "mg/g" }, { v: "mgmmol" as const, label: "mg/mmol" }]} />
          </div>
        </div>
        {acrBad && <p className="mt-1 text-xs font-bold text-red-700">Check the ACR value — not used.</p>}
      </section>

      {!ready && (
        <p className="mt-4 text-sm font-semibold text-slate-600">Enter age, sex and creatinine to see the eGFR.</p>
      )}
      {res && !res.ok && (
        <p className="mt-4 rounded-xl border-2 border-red-300 bg-red-50 p-3 text-sm font-bold text-red-900">{res.error}</p>
      )}

      {egfr != null && g && plan && (
        <section className="mt-4 overflow-hidden rounded-xl border-2 border-slate-900 bg-white" data-testid="egfr-answer">
          <div className={`flex items-center justify-between gap-3 px-4 py-3 text-white ${headStyle}`}>
            <div>
              <p className="text-xs font-bold text-white/85">eGFR · {cys !== "" ? "creatinine + cystatin C" : "creatinine"}</p>
              <p className="text-lg font-black">{g.stage} — {g.label}</p>
            </div>
            <p className="text-right leading-none">
              <span className="text-4xl font-black" data-testid="egfr-value">{Math.round(egfr)}</span>
              <span className="block text-[11px] font-bold text-white/85">mL/min/1.73 m²</span>
            </p>
          </div>
          <div className="px-4 py-3">
            <p className="text-base font-black text-slate-900" data-testid="egfr-headline">{plan.headline}</p>
            {a && risk && (
              <p className="mt-0.5 text-xs font-bold text-slate-600">Albuminuria {a.stage} ({a.label}) · {RISK_LABEL[risk]}</p>
            )}
            {plan.refer && (
              <p className="mt-2 inline-block rounded-lg bg-red-700 px-3 py-1.5 text-sm font-black text-white" data-testid="egfr-refer">REFER to nephrology</p>
            )}
            <p className="mt-2 text-sm font-bold text-slate-800">{plan.monitor}</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm font-semibold text-slate-700">
              {plan.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </section>
      )}

      {egfr != null && (
        <details className="mt-4 rounded-xl border-2 border-slate-300 bg-white p-3">
          <summary className="cursor-pointer text-sm font-black text-slate-800">More detail (stages, equations)</summary>
          {crOnly?.ok && (
            <p className="mt-2 text-sm font-semibold text-slate-800">
              Creatinine-only eGFR: <b>{Math.round(crOnly.egfr)}</b> mL/min/1.73 m². With cystatin C: <b>{Math.round(egfr)}</b> — use the cystatin C result when they differ.
            </p>
          )}
          <table className="mt-2 w-full text-sm">
            <tbody>
              {G_ROWS.map(([st, range, text]) => (
                <tr key={st} className={`border-t border-slate-200 ${g?.stage === st ? "bg-slate-100 font-black" : "font-semibold"}`}>
                  <td className="py-1 pr-2">{st}</td><td className="py-1 pr-2">{range}</td><td className="py-1">{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs font-semibold text-slate-700">
            Albuminuria (ACR): A1 &lt;30 mg/g (&lt;3 mg/mmol) · A2 30–300 mg/g (3–30 mg/mmol) · A3 &gt;300 mg/g (&gt;30 mg/mmol).
          </p>
          <p className="mt-2 text-xs font-semibold text-slate-700">
            Not reliable when creatinine is changing (acute kidney injury), in pregnancy, or with very low or high muscle mass — use cystatin C or a measured GFR. For drug dosing see the Creatinine Clearance tool.
          </p>
          <p className="mt-2 text-[11px] leading-snug text-slate-500">
            Inker LA et al. New creatinine- and cystatin C–based equations to estimate GFR without race. NEJM 2021;385:1737-49. KDIGO 2024 Clinical Practice Guideline for CKD.
          </p>
        </details>
      )}

      <SaveButton
        tool="eGFR"
        build={() =>
          egfr != null && g && plan
            ? {
                title: `eGFR ${Math.round(egfr)} — ${g.stage}${a ? a.stage : ""}${plan.refer ? " · refer" : ""}`,
                detail: `${age} y ${sex} · creatinine ${cr} ${crUnit === "mg" ? "mg/dL" : "µmol/L"}${cys !== "" ? ` · cystatin C ${cys} mg/L` : ""}${acrMgG != null ? ` · ACR ${acr} ${acrUnit === "mgg" ? "mg/g" : "mg/mmol"}` : ""} · ${plan.headline} · ${plan.monitor}`,
              }
            : null
        }
      />
    </div>
  );
}
