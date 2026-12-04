/**
 * Kidney function equations, as published. Pure functions, no rounding:
 * the screen rounds for display.
 *
 * Sources (coefficients copied from the original papers):
 * - CKD-EPI 2021 creatinine and creatinine-cystatin C, race-free:
 *   Inker LA et al. N Engl J Med 2021;385:1737-49. Recommended by KDIGO 2024
 *   (CKD guideline) and NKF-ASN 2021.
 * - CKD-EPI 2012 cystatin C: Inker LA et al. N Engl J Med 2012;367:20-9.
 * - Cockcroft-Gault (creatinine clearance, mL/min, not indexed):
 *   Cockcroft DW, Gault MH. Nephron 1976;16:31-41.
 * - Bedside Schwartz (children 1-17 y): Schwartz GJ et al. J Am Soc Nephrol
 *   2009;20:629-37.
 * - BSA (DuBois): DuBois D, DuBois EF. Arch Intern Med 1916;17:863-71.
 *
 * Creatinine is in mg/dL inside these functions (µmol/L ÷ 88.4); cystatin C
 * in mg/L.
 */

export type Sex = "female" | "male";

export const UMOL_PER_MGDL = 88.4;

export const toMgDl = (value: number, unit: "mg/dL" | "µmol/L") => (unit === "mg/dL" ? value : value / UMOL_PER_MGDL);

/** CKD-EPI 2021 creatinine (race-free), mL/min/1.73 m². Adults ≥ 18 y. */
export function ckdEpi2021Cr(scr: number, age: number, sex: Sex): number {
  const female = sex === "female";
  const k = female ? 0.7 : 0.9;
  const a = female ? -0.241 : -0.302;
  const r = scr / k;
  return 142 * Math.min(r, 1) ** a * Math.max(r, 1) ** -1.2 * 0.9938 ** age * (female ? 1.012 : 1);
}

/** CKD-EPI 2021 creatinine-cystatin C (race-free), mL/min/1.73 m². Adults ≥ 18 y. */
export function ckdEpi2021CrCys(scr: number, scys: number, age: number, sex: Sex): number {
  const female = sex === "female";
  const k = female ? 0.7 : 0.9;
  const a = female ? -0.219 : -0.144;
  const r = scr / k;
  const c = scys / 0.8;
  return (
    135 *
    Math.min(r, 1) ** a *
    Math.max(r, 1) ** -0.544 *
    Math.min(c, 1) ** -0.323 *
    Math.max(c, 1) ** -0.778 *
    0.9961 ** age *
    (female ? 0.963 : 1)
  );
}

/** CKD-EPI 2012 cystatin C, mL/min/1.73 m². Adults ≥ 18 y. */
export function ckdEpi2012Cys(scys: number, age: number, sex: Sex): number {
  const c = scys / 0.8;
  return 133 * Math.min(c, 1) ** -0.499 * Math.max(c, 1) ** -1.328 * 0.996 ** age * (sex === "female" ? 0.932 : 1);
}

/** Cockcroft-Gault creatinine clearance, mL/min (not indexed to BSA). */
export function cockcroftGault(scr: number, age: number, weightKg: number, sex: Sex): number {
  return ((140 - age) * weightKg) / (72 * scr) * (sex === "female" ? 0.85 : 1);
}

/** Bedside Schwartz, mL/min/1.73 m². Children 1-17 y; height in cm. */
export function bedsideSchwartz(scr: number, heightCm: number): number {
  return (0.413 * heightCm) / scr;
}

/** DuBois body surface area, m². */
export function bsaDuBois(weightKg: number, heightCm: number): number {
  return 0.007184 * weightKg ** 0.425 * heightCm ** 0.725;
}

/** eGFR in mL/min/1.73 m² turned into the patient's own mL/min (for drug dosing). */
export const deIndex = (egfr: number, bsa: number) => (egfr * bsa) / 1.73;

/** KDIGO GFR category from the rounded eGFR. */
export function gfrCategory(egfr: number): { code: string; label: string } {
  const g = Math.round(egfr);
  if (g >= 90) return { code: "G1", label: "Normal or high" };
  if (g >= 60) return { code: "G2", label: "Mildly decreased" };
  if (g >= 45) return { code: "G3a", label: "Mildly to moderately decreased" };
  if (g >= 30) return { code: "G3b", label: "Moderately to severely decreased" };
  if (g >= 15) return { code: "G4", label: "Severely decreased" };
  return { code: "G5", label: "Kidney failure" };
}

/** KDIGO albuminuria category from urine albumin-creatinine ratio in mg/g. */
export function albCategory(acrMgG: number): { code: "A1" | "A2" | "A3"; label: string } {
  if (acrMgG < 30) return { code: "A1", label: "Normal to mildly increased" };
  if (acrMgG <= 300) return { code: "A2", label: "Moderately increased" };
  return { code: "A3", label: "Severely increased" };
}

/** mg/mmol → mg/g (1 mg/mmol = 8.84 mg/g). */
export const acrToMgG = (value: number, unit: "mg/g" | "mg/mmol") => (unit === "mg/g" ? value : value * 8.84);

export type Risk = "low" | "moderate" | "high" | "very high";

/** KDIGO 2024 heat map: prognosis by GFR and albuminuria category. */
export function kdigoRisk(g: string, a: "A1" | "A2" | "A3"): Risk {
  const table: Record<string, [Risk, Risk, Risk]> = {
    G1: ["low", "moderate", "high"],
    G2: ["low", "moderate", "high"],
    G3a: ["moderate", "high", "very high"],
    G3b: ["high", "very high", "very high"],
    G4: ["very high", "very high", "very high"],
    G5: ["very high", "very high", "very high"],
  };
  return table[g][a === "A1" ? 0 : a === "A2" ? 1 : 2];
}

/** KDIGO 2024 suggested monitoring visits per year (heat map numbers). */
export function kdigoVisits(g: string, a: "A1" | "A2" | "A3"): string {
  const table: Record<string, [string, string, string]> = {
    G1: ["1 (if CKD)", "1", "3"],
    G2: ["1 (if CKD)", "1", "3"],
    G3a: ["1", "2", "3"],
    G3b: ["2", "3", "3"],
    G4: ["3", "3", "4+"],
    G5: ["4+", "4+", "4+"],
  };
  return table[g][a === "A1" ? 0 : a === "A2" ? 1 : 2];
}
