/**
 * eGFR calculator, KDIGO 2024 standard.
 *
 * Main result: CKD-EPI 2021 creatinine equation (race-free). With cystatin C:
 * the 2021 creatinine-cystatin C equation (the most accurate, KDIGO's choice
 * to confirm CKD) and the 2012 cystatin C equation. Under 18: bedside
 * Schwartz. With weight: Cockcroft-Gault creatinine clearance and the
 * patient's own (non-indexed) eGFR, for drug dosing. With urine ACR: the
 * KDIGO G/A category, risk colour and visits per year.
 */
import { useMemo, useState } from "react";
import {
  acrToMgG,
  albCategory,
  bedsideSchwartz,
  bsaDuBois,
  ckdEpi2012Cys,
  ckdEpi2021Cr,
  ckdEpi2021CrCys,
  cockcroftGault,
  deIndex,
  gfrCategory,
  kdigoRisk,
  kdigoVisits,
  toMgDl,
  type Risk,
  type Sex,
} from "../lib/egfr";
import { BackBar } from "./ui";

const RISK_COLOUR: Record<Risk, { bg: string; fg: string }> = {
  low: { bg: "#16a34a", fg: "#ffffff" },
  moderate: { bg: "#facc15", fg: "#1f2937" },
  high: { bg: "#f97316", fg: "#ffffff" },
  "very high": { bg: "#dc2626", fg: "#ffffff" },
};

/** A number typed by the reader, or null if empty / not a number. */
function num(s: string): number | null {
  const t = s.replace(",", ".").trim();
  if (!t) return null;
  const v = Number(t);
  return Number.isFinite(v) ? v : null;
}

function Field({
  label,
  value,
  onChange,
  unit,
  hint,
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  unit?: React.ReactNode;
  hint?: string;
  error?: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="text-[14px] font-semibold text-slate-800">{label}</span>
      <span className="mt-1 flex items-stretch gap-2">
        <input
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-0 min-w-0 flex-1 rounded-lg border bg-white px-3 py-2.5 text-[17px] text-slate-900 outline-none focus:ring-2 focus:ring-emerald-700 ${error ? "border-red-500" : "border-slate-300"}`}
        />
        {unit}
      </span>
      {error ? (
        <span className="mt-1 block text-[13px] font-semibold text-red-700">{error}</span>
      ) : hint ? (
        <span className="mt-1 block text-[12.5px] text-slate-500">{hint}</span>
      ) : null}
    </label>
  );
}

function Toggle<T extends string>({ options, value, onChange }: { options: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <span className="flex shrink-0 overflow-hidden rounded-lg border border-slate-300">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={`px-3 py-2 text-[14px] font-semibold ${o === value ? "bg-emerald-800 text-white" : "bg-white text-slate-700"}`}
        >
          {o}
        </button>
      ))}
    </span>
  );
}

const r0 = (v: number) => Math.round(v);

export default function EgfrTool({ onBack }: { onBack: () => void }) {
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState("");
  const [scr, setScr] = useState("");
  const [scrUnit, setScrUnit] = useState<"mg/dL" | "µmol/L">("mg/dL");
  const [cys, setCys] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [acr, setAcr] = useState("");
  const [acrUnit, setAcrUnit] = useState<"mg/g" | "mg/mmol">("mg/g");

  const v = useMemo(() => {
    const a = num(age);
    const s = num(scr);
    const c = num(cys);
    const w = num(weight);
    const h = num(height);
    const u = num(acr);
    const err: Record<string, string> = {};
    if (a !== null && (a < 1 || a > 120)) err.age = "Age must be 1-120 years.";
    const sMg = s === null ? null : toMgDl(s, scrUnit);
    if (sMg !== null && (sMg < 0.1 || sMg > 25))
      err.scr = scrUnit === "mg/dL" ? "Creatinine must be 0.1-25 mg/dL." : "Creatinine must be 9-2210 µmol/L.";
    if (s !== null && scrUnit === "mg/dL" && s > 30) err.scr = "This looks like µmol/L - switch the unit.";
    if (s !== null && scrUnit === "µmol/L" && s < 10) err.scr = "This looks like mg/dL - switch the unit.";
    if (c !== null && (c < 0.2 || c > 10)) err.cys = "Cystatin C must be 0.2-10 mg/L.";
    if (w !== null && (w < 2 || w > 350)) err.weight = "Weight must be 2-350 kg.";
    if (h !== null && (h < 40 || h > 250)) err.height = "Height must be 40-250 cm.";
    if (u !== null && (u < 0 || u > 100000)) err.acr = "Enter a urine ACR of 0 or more.";
    const ok = (k: string, x: number | null) => !err[k] && x !== null;
    return { a, sMg, c, w, h, u, err, ok };
  }, [age, scr, scrUnit, cys, weight, height, acr]);

  const { a, sMg, c, w, h, u, err, ok } = v;
  const haveCore = ok("age", a) && ok("scr", sMg);
  const adult = haveCore && a! >= 18;
  const child = haveCore && a! < 18;
  const haveCys = ok("cys", c);
  const haveW = ok("weight", w);
  const haveH = ok("height", h);

  const cr2021 = adult ? ckdEpi2021Cr(sMg!, a!, sex) : null;
  const crCys = adult && haveCys ? ckdEpi2021CrCys(sMg!, c!, a!, sex) : null;
  const cys2012 = haveCys && ok("age", a) && a! >= 18 ? ckdEpi2012Cys(c!, a!, sex) : null;
  const schwartz = child && haveH ? bedsideSchwartz(sMg!, h!) : null;
  const cg = adult && haveW ? cockcroftGault(sMg!, a!, w!, sex) : null;
  const bsa = haveW && haveH ? bsaDuBois(w!, h!) : null;

  // The figure to stage by: creatinine-cystatin C when given (most accurate), else creatinine.
  const main = crCys ?? cr2021 ?? schwartz;
  const mainName = crCys ? "CKD-EPI 2021 creatinine-cystatin C" : cr2021 ? "CKD-EPI 2021 creatinine" : "Bedside Schwartz";
  const g = main !== null ? gfrCategory(main) : null;
  const al = ok("acr", u) ? albCategory(acrToMgG(u!, acrUnit)) : null;
  const risk = g && al ? kdigoRisk(g.code, al.code) : null;

  const reset = () => {
    setAge("");
    setScr("");
    setCys("");
    setWeight("");
    setHeight("");
    setAcr("");
  };

  return (
    <div className="mx-auto max-w-2xl px-3 py-6 md:px-6">
      <BackBar
        onBack={onBack}
        label="Library"
        right={
          <button type="button" onClick={reset} className="rounded-lg px-2.5 py-1.5 text-[14px] font-semibold text-slate-600 hover:bg-slate-100">
            Clear
          </button>
        }
      />
      <h1 className="mt-6 text-[26px] font-bold leading-[1.25] tracking-tight text-slate-900">eGFR calculator</h1>
      <p className="mt-1 text-[14px] leading-[1.55] text-slate-600">
        CKD-EPI 2021 (race-free), the equation KDIGO 2024 recommends. Add cystatin C, weight or urine ACR for more.
      </p>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[14px] font-semibold text-slate-800">Sex</span>
          <Toggle<Sex> options={["male", "female"]} value={sex} onChange={setSex} />
        </div>
        <Field label="Age" value={age} onChange={setAge} unit={<span className="self-center text-[14px] text-slate-500">years</span>} error={err.age} />
        <Field
          label="Serum creatinine"
          value={scr}
          onChange={setScr}
          unit={<Toggle options={["mg/dL", "µmol/L"] as ("mg/dL" | "µmol/L")[]} value={scrUnit} onChange={setScrUnit} />}
          hint="IDMS-traceable (enzymatic) creatinine, in a steady state."
          error={err.scr}
        />
        <Field
          label="Cystatin C (optional)"
          value={cys}
          onChange={setCys}
          unit={<span className="self-center text-[14px] text-slate-500">mg/L</span>}
          hint="Confirms CKD when creatinine is unreliable (muscle mass, diet)."
          error={err.cys}
        />
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3">
          <Field
            label="Weight (optional)"
            value={weight}
            onChange={setWeight}
            unit={<span className="self-center text-[14px] text-slate-500">kg</span>}
            error={err.weight}
          />
          <Field
            label={child ? "Height (needed)" : "Height (optional)"}
            value={height}
            onChange={setHeight}
            unit={<span className="self-center text-[14px] text-slate-500">cm</span>}
            error={err.height}
          />
        </div>
        <Field
          label="Urine albumin-creatinine ratio (optional)"
          value={acr}
          onChange={setAcr}
          unit={<Toggle options={["mg/g", "mg/mmol"] as ("mg/g" | "mg/mmol")[]} value={acrUnit} onChange={setAcrUnit} />}
          error={err.acr}
        />
      </div>

      {main === null ? (
        <p className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white p-4 text-center text-[14.5px] text-slate-600">
          {child && !haveH
            ? "Under 18: enter height for the bedside Schwartz eGFR."
            : "Enter age and serum creatinine to see the eGFR."}
        </p>
      ) : (
        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm" data-testid="egfr-result">
          <p className="text-[13px] font-bold uppercase tracking-widest text-slate-500">{mainName}</p>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-[44px] font-bold leading-none text-slate-900" data-testid="egfr-main">
              {r0(main)}
            </span>
            <span className="text-[15px] text-slate-600">mL/min/1.73 m²</span>
          </p>
          {g && (
            <p className="mt-2 text-[16px] font-semibold text-slate-800">
              {g.code}: {g.label}
              {al && (
                <>
                  {" "}
                  · {al.code}: {al.label}
                </>
              )}
            </p>
          )}
          {risk && g && al && (
            <p className="mt-3 rounded-lg px-3 py-2 text-[15px] font-bold" style={{ background: RISK_COLOUR[risk].bg, color: RISK_COLOUR[risk].fg }}>
              KDIGO risk: {risk} · check eGFR and ACR {kdigoVisits(g.code, al.code)} × a year
            </p>
          )}

          <table className="mt-4 w-full border-collapse text-[14.5px]">
            <tbody>
              {cr2021 !== null && (
                <Row name="CKD-EPI 2021 creatinine" value={`${r0(cr2021)} mL/min/1.73 m²`} />
              )}
              {crCys !== null && <Row name="CKD-EPI 2021 creatinine-cystatin C" value={`${r0(crCys)} mL/min/1.73 m²`} />}
              {cys2012 !== null && <Row name="CKD-EPI 2012 cystatin C" value={`${r0(cys2012)} mL/min/1.73 m²`} />}
              {schwartz !== null && <Row name="Bedside Schwartz (child)" value={`${r0(schwartz)} mL/min/1.73 m²`} />}
              {bsa !== null && main !== null && (
                <Row name={`Patient's own eGFR (BSA ${bsa.toFixed(2)} m²)`} value={`${r0(deIndex(main, bsa))} mL/min`} />
              )}
              {cg !== null && <Row name="Cockcroft-Gault creatinine clearance" value={`${r0(cg)} mL/min`} />}
            </tbody>
          </table>

          {adult && a! > 90 && (
            <p className="mt-3 text-[13px] text-amber-800">Over 90: the equations were validated on few patients this old; interpret with care.</p>
          )}
        </div>
      )}

      <details className="mt-5 rounded-xl border border-slate-200 bg-white p-4 text-[14px] leading-[1.6] text-slate-700">
        <summary className="cursor-pointer font-semibold text-slate-900">How to use it, and the equations</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Use only in a steady state; not in acute kidney injury, pregnancy, extremes of muscle mass, amputation or a vegetarian/high-meat diet without cystatin C.</li>
          <li>CKD needs eGFR below 60 or kidney damage (e.g. ACR 30 mg/g or more) for over 3 months.</li>
          <li>KDIGO 2024: use creatinine-cystatin C to confirm CKD when the creatinine eGFR may be wrong.</li>
          <li>Drug dosing: use the patient's own eGFR (mL/min, needs weight and height) or Cockcroft-Gault where the drug label asks for it.</li>
          <li>Creatinine 1 mg/dL = 88.4 µmol/L. ACR 1 mg/mmol = 8.84 mg/g.</li>
        </ul>
        <p className="mt-3 font-semibold text-slate-900">Equations</p>
        <p className="mt-1">
          CKD-EPI 2021 creatinine: 142 × min(Scr/κ,1)^α × max(Scr/κ,1)^−1.200 × 0.9938^age × 1.012 [female]; κ 0.7 F / 0.9 M, α −0.241 F / −0.302 M.
        </p>
        <p className="mt-1">
          CKD-EPI 2021 creatinine-cystatin C: 135 × min(Scr/κ,1)^α × max(Scr/κ,1)^−0.544 × min(Scys/0.8,1)^−0.323 × max(Scys/0.8,1)^−0.778 × 0.9961^age × 0.963 [female]; α −0.219 F / −0.144 M.
        </p>
        <p className="mt-1">CKD-EPI 2012 cystatin C: 133 × min(Scys/0.8,1)^−0.499 × max(Scys/0.8,1)^−1.328 × 0.996^age × 0.932 [female].</p>
        <p className="mt-1">Cockcroft-Gault: (140 − age) × weight / (72 × Scr) × 0.85 [female], mL/min.</p>
        <p className="mt-1">Bedside Schwartz (1-17 y): 0.413 × height (cm) / Scr (mg/dL).</p>
        <p className="mt-3 text-[12.5px] text-slate-500">
          Inker LA et al. NEJM 2021;385:1737 and NEJM 2012;367:20. KDIGO 2024 CKD guideline. Cockcroft-Gault, Nephron 1976. Schwartz GJ et al. JASN 2009.
        </p>
      </details>
    </div>
  );
}

function Row({ name, value }: { name: string; value: string }) {
  return (
    <tr className="border-t border-slate-100">
      <td className="py-2 pr-3 text-slate-700">{name}</td>
      <td className="py-2 text-right font-bold text-slate-900">{value}</td>
    </tr>
  );
}
