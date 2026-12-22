/**
 * Adult eGFR and CKD staging.
 *
 * - CKD-EPI 2021 creatinine (race-free) — Inker LA et al., NEJM 2021;385:1737.
 * - CKD-EPI 2021 creatinine–cystatin C (race-free) — same paper; more accurate
 *   when muscle mass is unusual (very thin, amputee, bodybuilder, cirrhosis).
 * - Staging and risk: KDIGO 2024 CKD guideline (G and A categories, heat map).
 */
import { egfrCkdEpi2021, gfrCategory } from "./creatinineClearanceMath";

export type Sex = "Male" | "Female";

export const UMOL_PER_MGDL = 88.42;
/**
 * KDIGO stages ACR at 3 and 30 mg/mmol = 30 and 300 mg/g, i.e. ×10. The exact
 * chemical factor (8.84) would put 30–34 mg/mmol in the wrong category.
 */
export const MGG_PER_MGMMOL = 10;

/** Physically possible values — wider than any real patient, to catch typing errors. */
export const LIMITS = {
  age: [18, 120] as const,
  scrMgDl: [0.1, 25] as const,
  cysMgL: [0.2, 10] as const,
  acrMgG: [0, 50000] as const,
};

const within = (v: number, [lo, hi]: readonly [number, number]) => Number.isFinite(v) && v >= lo && v <= hi;
const round1 = (n: number) => Math.round(n * 10) / 10;

export type EgfrResult = { ok: true; egfr: number } | { ok: false; error: string };

/** CKD-EPI 2021 creatinine equation (mL/min/1.73 m², one decimal). */
export function egfrCreatinine(sex: Sex, age: number, scrMgDl: number): EgfrResult {
  if (!within(age, LIMITS.age)) return { ok: false, error: "Age must be 18–120 years (adults only)." };
  if (!within(scrMgDl, LIMITS.scrMgDl)) return { ok: false, error: "Creatinine must be 0.1–25 mg/dL (9–2210 µmol/L) — check the value and unit." };
  const v = egfrCkdEpi2021(sex, age, scrMgDl);
  return v == null || !Number.isFinite(v) ? { ok: false, error: "Could not calculate." } : { ok: true, egfr: v };
}

/** CKD-EPI 2021 creatinine–cystatin C equation (mL/min/1.73 m², one decimal). */
export function egfrCreatinineCystatin(sex: Sex, age: number, scrMgDl: number, cysMgL: number): EgfrResult {
  const base = egfrCreatinine(sex, age, scrMgDl);
  if (!base.ok) return base;
  if (!within(cysMgL, LIMITS.cysMgL)) return { ok: false, error: "Cystatin C must be 0.2–10 mg/L — check the value." };
  const female = sex === "Female";
  const k = female ? 0.7 : 0.9;
  const a = female ? -0.219 : -0.144;
  const r = scrMgDl / k;
  const c = cysMgL / 0.8;
  const v =
    135 *
    Math.min(r, 1) ** a *
    Math.max(r, 1) ** -0.544 *
    Math.min(c, 1) ** -0.323 *
    Math.max(c, 1) ** -0.778 *
    0.9961 ** age *
    (female ? 0.963 : 1);
  return Number.isFinite(v) ? { ok: true, egfr: round1(v) } : { ok: false, error: "Could not calculate." };
}

export type GStage = "G1" | "G2" | "G3a" | "G3b" | "G4" | "G5";
export type AStage = "A1" | "A2" | "A3";

export function gStage(egfr: number): { stage: GStage; label: string } {
  const c = gfrCategory(egfr);
  return { stage: c.stage as GStage, label: c.label };
}

/** Albuminuria category from urine ACR in mg/g: A1 <30, A2 30–300, A3 >300. */
export function aStage(acrMgG: number): { stage: AStage; label: string } {
  if (acrMgG < 30) return { stage: "A1", label: "normal to mildly increased" };
  if (acrMgG <= 300) return { stage: "A2", label: "moderately increased" };
  return { stage: "A3", label: "severely increased" };
}

export type Risk = "low" | "moderate" | "high" | "veryHigh";

/** KDIGO heat map: risk of CKD progression and complications. */
export function kdigoRisk(g: GStage, a: AStage): Risk {
  const row: Record<GStage, [Risk, Risk, Risk]> = {
    G1: ["low", "moderate", "high"],
    G2: ["low", "moderate", "high"],
    G3a: ["moderate", "high", "veryHigh"],
    G3b: ["high", "veryHigh", "veryHigh"],
    G4: ["veryHigh", "veryHigh", "veryHigh"],
    G5: ["veryHigh", "veryHigh", "veryHigh"],
  };
  return row[g][a === "A1" ? 0 : a === "A2" ? 1 : 2];
}

export const RISK_LABEL: Record<Risk, string> = {
  low: "Low risk",
  moderate: "Moderately increased risk",
  high: "High risk",
  veryHigh: "Very high risk",
};

export interface KidneyPlan {
  /** One-line answer shown big. */
  headline: string;
  /** Tests per year (KDIGO heat map), when CKD is present. */
  monitor: string;
  refer: boolean;
  points: string[];
}

/**
 * What to do, per KDIGO 2024. `acrMgG` null = urine ACR not done.
 * CKD needs abnormality for >3 months; a single value cannot confirm it.
 */
export function kidneyPlan(egfr: number, acrMgG: number | null): KidneyPlan {
  const g = gStage(egfr).stage;
  const a = acrMgG == null ? null : aStage(acrMgG).stage;
  const refer = egfr < 30 || (acrMgG != null && acrMgG >= 300);
  const points: string[] = [];

  if (a == null) points.push("Do a urine albumin–creatinine ratio (ACR): CKD staging and risk need both eGFR and ACR.");
  if (g === "G1" || g === "G2") {
    if (a == null || a === "A1")
      return {
        headline: g === "G1" ? "Normal kidney function" : "Mildly reduced — not CKD by eGFR alone",
        monitor: a == null ? "Check ACR" : "No CKD on these results",
        refer: false,
        points: [...points, "CKD only if another kidney marker is present for >3 months (albuminuria, haematuria, structural or imaging abnormality)."],
      };
  }

  const risk = a == null ? null : kdigoRisk(g, a);
  const monitor =
    risk === "veryHigh" ? "Check eGFR and ACR 3–4 times a year"
      : risk === "high" ? "Check eGFR and ACR twice a year"
        : risk === "moderate" ? "Check eGFR and ACR once a year"
          : g === "G3a" || g === "G3b" ? "Check eGFR and ACR at least twice a year"
            : "Check eGFR and ACR at least 3 times a year";

  if (refer) points.push(egfr < 30 ? "Refer to nephrology: eGFR below 30." : "Refer to nephrology: ACR ≥300 mg/g (≥30 mg/mmol).");
  if (egfr < 15) points.push("eGFR below 15 (kidney failure range): plan for kidney replacement therapy or conservative care.");
  points.push("Confirm with a repeat test: CKD needs the abnormality to persist for more than 3 months.");
  points.push("Control BP (systolic <120 if tolerated); ACE inhibitor or ARB if albuminuria (A2–A3) — never in pregnancy or when planning one.");
  points.push("SGLT2 inhibitor if eGFR ≥20 with type 2 diabetes, ACR ≥200 mg/g or heart failure (not in type 1 — ketoacidosis). Statin if age ≥50 (do not newly start on dialysis).");
  points.push("Review every drug dose for this eGFR; avoid NSAIDs.");

  return {
    headline: a == null ? `CKD ${g} if this persists for >3 months` : `CKD ${g}${a} — ${RISK_LABEL[kdigoRisk(g, a)]}`,
    monitor,
    refer,
    points,
  };
}
