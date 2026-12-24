/**
 * ASCVD risk.
 *
 * 1. Pooled Cohort Equations (PCE) — kept only for comparison; 2013 ACC/AHA (Goff DC et al., Circulation
 *    2014;129:S49-73), the calculator on MDCalc and the AHA "ASCVD Risk
 *    Estimator Plus". 10-year risk of first hard ASCVD event (CHD death,
 *    non-fatal MI, fatal/non-fatal stroke). Ages 40–79.
 * 2. PREVENT — AHA 2023 (Khan SS et al., Circulation 2024;149:430-449), base
 *    model: race-free, adds eGFR, BMI and statin use; 10-year (ages 30–79) and
 *    30-year (ages 30–59) risk of total CVD, ASCVD and heart failure.
 *
 * Cholesterol is handled in mg/dL inside; 1 mmol/L = 1 / 0.02586 mg/dL.
 */
import { PREVENT_10YR, PREVENT_30YR, type PreventOutcome, type PreventTerm } from "./preventCoefficients";

export type Sex = "female" | "male";
export type Race = "white" | "black" | "other";

export const MMOL_TO_MGDL = 1 / 0.02586;

export interface PceInput {
  age: number;
  sex: Sex;
  race: Race;
  /** Total cholesterol, mg/dL */
  tc: number;
  /** HDL cholesterol, mg/dL */
  hdl: number;
  sbp: number;
  bpTx: boolean;
  dm: boolean;
  smoker: boolean;
}

export interface PreventInput {
  age: number;
  sex: Sex;
  tc: number;
  hdl: number;
  sbp: number;
  bpTx: boolean;
  dm: boolean;
  smoker: boolean;
  statin: boolean;
  /** mL/min/1.73 m² */
  egfr: number;
  /** kg/m² */
  bmi: number;
}

type Range = readonly [number, number];
/** Validated input ranges (AHA ASCVD Risk Estimator Plus / MDCalc). */
export const PCE_LIMITS: Record<"age" | "tc" | "hdl" | "sbp", Range> = {
  age: [40, 79],
  tc: [130, 320],
  hdl: [20, 100],
  sbp: [90, 200],
};
/** Validated input ranges of the PREVENT equations. */
export const PREVENT_LIMITS: Record<"age" | "tc" | "hdl" | "sbp" | "egfr" | "bmi", Range> = {
  age: [30, 79],
  tc: [130, 320],
  hdl: [20, 100],
  sbp: [90, 180],
  egfr: [15, 140],
  bmi: [18.5, 39.9],
};

const NAMES = {
  age: "Age (years)",
  tc: "Total cholesterol (mg/dL)",
  hdl: "HDL cholesterol (mg/dL)",
  sbp: "Systolic BP (mmHg)",
  egfr: "eGFR (mL/min/1.73 m²)",
  bmi: "BMI (kg/m²)",
} as const;

function rangeErrors<K extends keyof typeof NAMES>(
  values: Record<K, number>,
  limits: Record<K, Range>,
): string[] {
  const out: string[] = [];
  for (const k of Object.keys(limits) as K[]) {
    const v = values[k];
    const [lo, hi] = limits[k];
    if (!Number.isFinite(v) || v < lo || v > hi) out.push(`${NAMES[k]} must be ${lo}–${hi}`);
  }
  return out;
}

export type RiskResult = { ok: true; risk: number } | { ok: false; errors: string[] };

// ---------- Pooled Cohort Equations ----------
const PCE = {
  // [S10 baseline survival, mean of (coefficient × value)]
  whiteFemale: { s10: 0.9665, mean: -29.18 },
  blackFemale: { s10: 0.9533, mean: 86.61 },
  whiteMale: { s10: 0.9144, mean: 61.18 },
  blackMale: { s10: 0.8954, mean: 19.54 },
} as const;

/** Individual sum of coefficient × value (Goff 2013, Table A). */
export function pceSum(i: PceInput): number {
  const a = Math.log(i.age);
  const t = Math.log(i.tc);
  const h = Math.log(i.hdl);
  const s = Math.log(i.sbp);
  const smk = i.smoker ? 1 : 0;
  const dm = i.dm ? 1 : 0;
  const black = i.race === "black"; // "other" uses the white equations
  if (i.sex === "female" && !black)
    return -29.799 * a + 4.884 * a * a + 13.54 * t - 3.114 * a * t - 13.578 * h + 3.149 * a * h +
      (i.bpTx ? 2.019 * s : 1.957 * s) + 7.574 * smk - 1.665 * a * smk + 0.661 * dm;
  if (i.sex === "female")
    return 17.114 * a + 0.94 * t - 18.92 * h + 4.475 * a * h +
      (i.bpTx ? 29.291 * s - 6.432 * a * s : 27.82 * s - 6.087 * a * s) + 0.691 * smk + 0.874 * dm;
  if (!black)
    return 12.344 * a + 11.853 * t - 2.664 * a * t - 7.99 * h + 1.769 * a * h +
      (i.bpTx ? 1.797 * s : 1.764 * s) + 7.837 * smk - 1.795 * a * smk + 0.658 * dm;
  return 2.469 * a + 0.302 * t - 0.307 * h + (i.bpTx ? 1.916 * s : 1.809 * s) + 0.549 * smk + 0.645 * dm;
}

function pceGroup(i: Pick<PceInput, "sex" | "race">) {
  const black = i.race === "black";
  return i.sex === "female" ? (black ? PCE.blackFemale : PCE.whiteFemale) : black ? PCE.blackMale : PCE.whiteMale;
}

/** 10-year ASCVD risk (0–1) by the 2013 Pooled Cohort Equations. */
export function pceRisk(i: PceInput): RiskResult {
  const errors = rangeErrors({ age: i.age, tc: i.tc, hdl: i.hdl, sbp: i.sbp }, PCE_LIMITS);
  if (errors.length) return { ok: false, errors };
  const g = pceGroup(i);
  return { ok: true, risk: 1 - Math.pow(g.s10, Math.exp(pceSum(i) - g.mean)) };
}

/**
 * Risk of a person of the same age, sex and race with optimal risk factors:
 * TC 170, HDL 50, SBP 110 untreated, non-smoker, no diabetes.
 */
export function pceOptimalRisk(age: number, sex: Sex, race: Race): RiskResult {
  return pceRisk({ age, sex, race, tc: 170, hdl: 50, sbp: 110, bpTx: false, dm: false, smoker: false });
}

// ---------- PREVENT ----------
export type PreventResult =
  | { ok: true; risks: Record<PreventOutcome, number> }
  | { ok: false; errors: string[] };

/** PREVENT (base model) risks (0–1) over 10 or 30 years. */
export function preventRisk(i: PreventInput, years: 10 | 30): PreventResult {
  const errors = rangeErrors(
    { age: i.age, tc: i.tc, hdl: i.hdl, sbp: i.sbp, egfr: i.egfr, bmi: i.bmi },
    PREVENT_LIMITS,
  );
  if (years === 30 && Number.isFinite(i.age) && i.age > 59)
    errors.push("30-year risk is only estimated for ages 30–59");
  if (errors.length) return { ok: false, errors };

  const a = (i.age - 55) / 10;
  const nonHdl = (i.tc - i.hdl) * 0.02586 - 3.5;
  const hdl = (i.hdl * 0.02586 - 1.3) / 0.3;
  const sbpLow = (Math.min(i.sbp, 110) - 110) / 20;
  const sbpHigh = (Math.max(i.sbp, 110) - 130) / 20;
  const bmiLow = (Math.min(i.bmi, 30) - 25) / 5;
  const bmiHigh = (Math.max(i.bmi, 30) - 30) / 5;
  const egfrLow = (Math.min(i.egfr, 60) - 60) / -15;
  const egfrHigh = (Math.max(i.egfr, 60) - 90) / -15;
  const dm = i.dm ? 1 : 0;
  const smk = i.smoker ? 1 : 0;
  const tx = i.bpTx ? 1 : 0;
  const st = i.statin ? 1 : 0;
  const x: Record<PreventTerm, number> = {
    age: a,
    age2: years === 30 ? a * a : 0,
    nonHdl,
    hdl,
    sbpLow,
    sbpHigh,
    dm,
    smoker: smk,
    bmiLow,
    bmiHigh,
    egfrLow,
    egfrHigh,
    bpTx: tx,
    statin: st,
    bpTxSbp: tx * sbpHigh,
    statinNonHdl: st * nonHdl,
    ageNonHdl: a * nonHdl,
    ageHdl: a * hdl,
    ageSbp: a * sbpHigh,
    ageDm: a * dm,
    ageSmoker: a * smk,
    ageBmi: a * bmiHigh,
    ageEgfr: a * egfrLow,
    constant: 1,
  };
  const table = (years === 10 ? PREVENT_10YR : PREVENT_30YR)[i.sex];
  const risks = {} as Record<PreventOutcome, number>;
  for (const outcome of Object.keys(table) as PreventOutcome[]) {
    const coef = table[outcome];
    let logit = 0;
    for (const term of Object.keys(coef) as PreventTerm[]) logit += (coef[term] ?? 0) * x[term];
    risks[outcome] = Math.exp(logit) / (1 + Math.exp(logit));
  }
  return { ok: true, risks };
}

/**
 * PREVENT-ASCVD, the number the 2026 guideline acts on. BMI has no weight in the
 * ASCVD equations (only in heart failure), so it is not asked for.
 */
export function preventAscvd(i: Omit<PreventInput, "bmi">, years: 10 | 30): RiskResult {
  const r = preventRisk({ ...i, bmi: 25 }, years);
  return r.ok ? { ok: true, risk: r.risks.ascvd } : r;
}

// ---------- Interpretation (2026 ACC/AHA multisociety dyslipidemia guideline) ----------
export type RiskBand = "low" | "borderline" | "intermediate" | "high";

/** 10-year PREVENT-ASCVD bands: <3 %, 3 to <5 %, 5 to <10 %, ≥10 %. */
export function riskBand(risk: number): RiskBand {
  if (risk < 0.03) return "low";
  if (risk < 0.05) return "borderline";
  if (risk < 0.1) return "intermediate";
  return "high";
}

export const BAND_LABEL: Record<RiskBand, string> = {
  low: "Low risk (<3%)",
  borderline: "Borderline risk (3 to <5%)",
  intermediate: "Intermediate risk (5 to <10%)",
  high: "High risk (≥10%)",
};

/** Percent with one decimal, as MDCalc and the AHA estimator display it. */
export function formatPct(risk: number): string {
  const p = risk * 100;
  if (p < 0.1) return "<0.1%";
  // Never round up across a treatment threshold (2.97% must not read "3.0%, low").
  for (const t of [3, 5, 10]) if (p < t && p.toFixed(1) === t.toFixed(1)) return `${(t - 0.1).toFixed(1)}%`;
  return `${p.toFixed(1)}%`;
}

export interface PlanInput {
  age: number;
  dm: boolean;
  /** LDL-C mg/dL, if known. */
  ldl: number | null;
  /** 10-year PREVENT-ASCVD risk (0–1), if it could be calculated. */
  risk: number | null;
  /** 30-year PREVENT-ASCVD risk (0–1), ages 30–59. */
  risk30?: number | null;
  /** Number of risk-enhancing factors ticked. */
  enhancers: number;
  /** Known clinical ASCVD (secondary prevention). */
  ascvd: boolean;
  /** Already taking a statin. */
  onStatin?: boolean;
  /** mL/min/1.73 m², if known. */
  egfr?: number | null;
  hiv?: boolean;
}

export interface Plan {
  title: string;
  statin: "none" | "consider-moderate" | "moderate" | "moderate-or-high" | "high";
  points: string[];
  /** LDL-C target, when a statin is advised. */
  goal?: string;
  /** Condition that must be read together with the answer. */
  note?: string;
  /** The advice holds without a calculated 10-year risk (known ASCVD, LDL ≥190, diabetes, CKD, HIV, age >75). */
  withoutRisk?: boolean;
}

/** LDL typed in the wrong unit, or larger than the total cholesterol. */
export function ldlProblem(ldl: number | null, tc: number | null): string | null {
  if (ldl == null) return null;
  if (!(ldl >= 20 && ldl <= 600)) return "LDL looks wrong — check the value and the unit.";
  if (tc != null && ldl >= tc) return "LDL cannot be higher than total cholesterol — check both.";
  return null;
}

const GOAL = {
  g100: "LDL below 100 mg/dL (2.6 mmol/L), a fall of 30–49%",
  g70: "LDL below 70 mg/dL (1.8 mmol/L), a fall of at least 50%",
};
const ADD_ON = "Goal not reached on the highest tolerated statin: add ezetimibe, then a PCSK9 antibody or bempedoic acid.";
const LDL_MISSING = "LDL not entered: enter it. At 160 or more a statin is reasonable even at low risk; at 190 or more it is always needed.";

/** Statin decision per the 2026 ACC/AHA multisociety dyslipidemia guideline. */
export function statinPlan(p: PlanInput): Plan {
  if (p.ascvd)
    return {
      title: "Clinical ASCVD — secondary prevention (risk calculators do not apply)",
      statin: p.age <= 75 ? "high" : "moderate-or-high",
      withoutRisk: true,
      goal: "LDL below 55 mg/dL (1.4 mmol/L) if very high risk — most patients with a past event; otherwise below 70",
      points: [
        p.age <= 75
          ? "High-intensity statin, aiming for at least a 50% fall in LDL-C."
          : "Age >75: moderate- or high-intensity statin after weighing benefit, frailty, interactions and preference.",
        ADD_ON,
      ],
    };
  if (p.ldl != null && p.ldl >= 190 && p.age >= 20)
    return {
      title: "Severe hypercholesterolaemia (LDL-C ≥190 mg/dL)",
      statin: p.age <= 75 ? "high" : "moderate-or-high",
      withoutRisk: true,
      goal: "LDL below 100 mg/dL (2.6 mmol/L); below 70 if familial, other risk factors or coronary calcium",
      points: [
        "Highest tolerated statin whatever the calculated risk.",
        "First exclude secondary causes (hypothyroidism, nephrotic syndrome, cholestasis, drugs). None found: suspect familial hypercholesterolaemia — test and screen the family.",
        ADD_ON,
      ],
    };
  const high = p.risk != null && p.risk >= 0.1;
  if (p.dm && p.age >= 40 && p.age <= 75)
    return {
      title: "Diabetes, age 40–75",
      statin: high ? "high" : "moderate-or-high",
      withoutRisk: true,
      goal: high ? GOAL.g70 : "LDL below 100 mg/dL (2.6 mmol/L); below 70 with several risk factors",
      points: [
        "At least a moderate-intensity statin whatever the 10-year risk.",
        high
          ? "10-year risk ≥10%: high-intensity statin."
          : "High-intensity statin is reasonable with several ASCVD risk factors.",
        ADD_ON,
      ],
    };
  if (p.age > 75)
    return {
      title: "Age over 75 — individual decision",
      statin: "consider-moderate",
      withoutRisk: true,
      note: "Over 75: only if life expectancy is at least 2½ years, after weighing frailty and other medicines.",
      points: [
        "Starting a moderate-intensity statin may be reasonable after a risk discussion.",
        "Unsure: a coronary calcium (CAC) score of 0–10 supports not starting one.",
      ],
    };
  if (p.egfr != null && p.egfr < 15)
    return {
      title: "Kidney failure (eGFR below 15)",
      statin: "consider-moderate",
      withoutRisk: true,
      note: "On dialysis: do not newly start a statin; continue one already taken. Decide with the nephrologist.",
      points: ["Trials of starting a statin on dialysis showed no clear benefit."],
    };
  const ckd = p.egfr != null && p.egfr < 60;
  if ((ckd || p.hiv) && p.age >= 40 && p.age <= 75 && !(p.ldl != null && p.ldl < 70 && !p.onStatin))
    return {
      title: ckd ? "Chronic kidney disease (eGFR below 60), age 40–75" : "HIV, age 40–75",
      statin: high ? "high" : "moderate",
      withoutRisk: true,
      goal: high ? GOAL.g70 : GOAL.g100,
      note: ckd ? "Counts as CKD only if eGFR has been below 60 for 3 months or more." : "Check the antiretrovirals: ritonavir/cobicistat raise atorvastatin and rosuvastatin levels — pitavastatin is preferred.",
      points: ["At least a moderate-intensity statin whatever the 10-year risk.", ADD_ON],
    };
  if (p.dm && p.age >= 20 && p.age < 40 && !(p.risk != null && p.risk >= 0.03))
    return {
      title: "Diabetes, age 20–39",
      statin: "consider-moderate",
      withoutRisk: true,
      goal: GOAL.g100,
      note: "Only if diabetes has lasted ≥10 years (type 2) or ≥20 years (type 1), or there is albuminuria, eGFR <60, retinopathy, neuropathy or ABI <0.9. Otherwise lifestyle.",
      points: ["A moderate-intensity statin can be considered when one of the features above is present."],
    };
  if (p.ldl != null && p.ldl < 70 && !p.onStatin)
    return {
      title: "LDL-C below 70 mg/dL",
      statin: "none",
      points: ["The risk thresholds apply to LDL-C 70–189 mg/dL. Continue a heart-healthy lifestyle and reassess every 4–6 years."],
    };
  if (p.risk == null)
    return { title: "Enter age 30–79 and the values above for a 10-year risk", statin: "none", points: [] };

  const note = p.ldl == null ? LDL_MISSING : undefined;
  const enh = p.enhancers > 0 ? ` (${p.enhancers} risk enhancer${p.enhancers === 1 ? "" : "s"} ticked)` : "";
  const CAC = "Decision uncertain: coronary calcium (CAC) score. 0: usually defer the statin (not with diabetes, smoking or strong family history). 1–99: LDL goal <100. 100–999: goal <70. ≥1000: goal <55.";
  switch (riskBand(p.risk)) {
    case "low": {
      const long = p.age <= 59 && p.risk30 != null && p.risk30 >= 0.1;
      const ldl160 = p.age <= 59 && p.ldl != null && p.ldl >= 160;
      if (long || ldl160)
        return {
          title: `Low 10-year risk, but ${ldl160 ? "LDL-C is 160–189 mg/dL" : `30-year risk is ${formatPct(p.risk30!)}`}${enh}`,
          statin: "consider-moderate",
          goal: "LDL fall of 30–49%",
          note: ldl160 ? "Reason: LDL is 160 or more." : `Reason: 30-year risk is ${formatPct(p.risk30!)} (10% or more).`,
          points: ["Ages 30–59: a moderate-intensity statin is reasonable to cut long-term cholesterol exposure (Class 2a)."],
        };
      return {
        title: `Low risk${enh}`,
        statin: "none",
        note,
        points: ["Lifestyle to reduce risk factors. Reassess every 4–6 years."],
      };
    }
    case "borderline":
      return {
        title: `Borderline risk${enh}`,
        statin: "consider-moderate",
        goal: GOAL.g100,
        note,
        points: [
          p.enhancers > 0 ? "Risk enhancers present: these favour starting." : "Look for risk enhancers (list below): they favour starting.",
          CAC,
        ],
      };
    case "intermediate":
      return {
        title: `Intermediate risk${enh}`,
        statin: "moderate",
        goal: GOAL.g100,
        note,
        points: ["Start at least a moderate-intensity statin. Towards 10% risk, high intensity (≥50% fall) brings more benefit.", CAC],
      };
    case "high":
      return { title: `High risk${enh}`, statin: "high", goal: GOAL.g70, note, points: ["High-intensity statin.", ADD_ON] };
  }
}

export interface StatinAdvice {
  decision: "start" | "consider" | "no" | "continue";
  /** Short answer, e.g. "YES — start high-intensity statin". */
  answer: string;
  /** Starting dose, once daily. */
  dose: string | null;
  /** LDL-C target, if a statin is advised. */
  goal: string | null;
  followUp: string;
  /** Safety lines that must be seen before prescribing. */
  warnings: string[];
}

export interface StatinContext {
  onStatin?: boolean;
  age?: number;
  sex?: Sex;
  /** mL/min/1.73 m², if known. */
  egfr?: number | null;
  /** South / East Asian patient: higher rosuvastatin levels. */
  asian?: boolean;
}

/** Rosuvastatin wording: Asian patients start at 5 mg (US label), severe CKD max 10 mg. */
function rosuva(ctx: StatinContext, usual: string, max: string): string {
  if (ctx.egfr != null && ctx.egfr < 30) return "rosuvastatin only 5 mg, max 10 mg (eGFR < 30)";
  if (ctx.asian) return `rosuvastatin: start 5 mg in Asian patients, max 20 mg — not ${max === "40 mg" ? "40 mg" : "more"}`;
  return usual;
}

/**
 * One clear answer from the plan: start or not, and the starting dose
 * (AHA/ACC statin-intensity table; usual starting doses within it).
 */
export function statinAdvice(plan: Plan, ctx: StatinContext = {}): StatinAdvice {
  const recheck = "Recheck fasting lipids in 4–12 weeks, then every 3–12 months; check adherence and side effects.";
  const goal = plan.statin === "none" ? null : plan.goal ?? null;
  const warnings: string[] = plan.note ? [plan.note] : [];
  if ((plan.statin !== "none" || ctx.onStatin) && ctx.sex === "female" && ctx.age != null && ctx.age < 55)
    warnings.push("Could she become pregnant? Statins are stopped before conception, in pregnancy and while breastfeeding — check before prescribing.");
  const highDose = `Atorvastatin 40 mg once daily (or ${rosuva(ctx, "rosuvastatin 20 mg", "40 mg")}). Increase to atorvastatin 80 mg if LDL-C has not fallen by ≥50%.`;
  const modDose = `Atorvastatin 20 mg once daily (or ${rosuva(ctx, "rosuvastatin 10 mg", "20 mg")}).`;

  if (ctx.onStatin)
    return {
      decision: "continue",
      answer: "ALREADY ON A STATIN — continue, do not stop on this result",
      dose: plan.statin === "high" ? `Aim for high intensity: ${highDose}`
        : plan.statin === "moderate" || plan.statin === "moderate-or-high" ? `At least moderate intensity: ${modDose}` : null,
      followUp: "The LDL and the risk shown are already lowered by treatment. " + recheck,
      warnings, goal,
    };

  switch (plan.statin) {
    case "high":
      return { decision: "start", answer: "YES — start a HIGH-intensity statin", dose: highDose, followUp: recheck, warnings, goal };
    case "moderate-or-high":
      return {
        decision: "start",
        answer: "YES — start a statin (moderate intensity at least)",
        dose: `${modDose} Use atorvastatin 40 mg if there are several risk factors.`,
        followUp: recheck,
        warnings, goal,
      };
    case "moderate":
      return { decision: "start", answer: "YES — start a MODERATE-intensity statin", dose: modDose, followUp: recheck, warnings, goal };
    case "consider-moderate":
      return {
        decision: "consider",
        answer: "CONSIDER — discuss with the patient; statin is reasonable",
        dose: `If started: atorvastatin 10–20 mg once daily (or ${rosuva(ctx, "rosuvastatin 5–10 mg", "20 mg")}).`,
        followUp: "A CAC score can settle the decision if unsure. " + recheck,
        warnings, goal,
      };
    case "none":
      return {
        decision: "no",
        answer: "NO statin needed now",
        dose: null,
        followUp: "Lifestyle: diet, exercise, weight, BP, stop smoking. Reassess risk every 4–6 years.",
        warnings, goal,
      };
  }
}

export const RISK_ENHANCERS: { id: string; label: string }[] = [
  { id: "hiv", label: "HIV (age 40–75: a statin is advised whatever the risk)" },
  { id: "fhx", label: "Family history of premature ASCVD (male <55 y, female <65 y)" },
  { id: "ldl160", label: "LDL-C persistently 160–189 mg/dL (or non-HDL-C 190–219)" },
  { id: "metsyn", label: "Metabolic syndrome" },
  { id: "ckd", label: "Chronic kidney disease (eGFR 15–59, not on dialysis)" },
  { id: "obstetric", label: "History of pre-eclampsia or premature menopause (<40 y)" },
  { id: "inflam", label: "Chronic inflammatory disease (RA, psoriasis, lupus)" },
  { id: "southAsian", label: "South Asian ancestry (Indian subcontinent)" },
  { id: "tg", label: "Triglycerides persistently ≥175 mg/dL" },
  { id: "crp", label: "hs-CRP ≥2.0 mg/L" },
  { id: "lpa", label: "Lp(a) ≥50 mg/dL or ≥125 nmol/L" },
  { id: "apob", label: "apoB ≥130 mg/dL" },
  { id: "abi", label: "Ankle–brachial index <0.9" },
];

export const STATIN_DOSES = {
  high: "High intensity (LDL-C ↓ ≥50%): atorvastatin 40–80 mg, rosuvastatin 20–40 mg.",
  moderate:
    "Moderate intensity (LDL-C ↓ 30–49%): atorvastatin 10–20 mg, rosuvastatin 5–10 mg, simvastatin 20–40 mg, pravastatin 40–80 mg, pitavastatin 1–4 mg.",
};
