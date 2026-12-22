import {
  dosesPerDayFromFrequency,
  mgToMl,
  volumeMode,
  type DrugFormulation,
  type PediatricDrug,
} from "../data/pediatricDrugs";

export type PedDoseInput = {
  weightKg: number;
  doseMgPerKgDay: number;
  frequency: string;
  drug: PediatricDrug;
  formulation: DrugFormulation | null;
  /** Needed for drugs dosed by age, and for minimum-age and newborn checks. */
  ageMonths?: number | null;
  /** Strength typed from the pack, for products where it is not certain. */
  packStrength?: { mg: number; ml: number } | null;
};

export type PedDoseResult = {
  dailyMg: number;
  perDoseMg: number;
  volumeMl: number | null;
  capped: boolean;
  /** The single-dose maximum (not the daily one) set the dose. */
  perDoseCapped: boolean;
  /** Set when no dose may be shown (contraindicated age, newborn, age needed). */
  blocked: string | null;
  /** Set when the dose came from a fixed weight band, not mg/kg. */
  bandNote: string | null;
  valid: boolean;
  errors: string[];
};

/** Shared pediatric daily / per-dose math used by UI + stress tests. */
export function calculatePediatricDose(input: PedDoseInput): PedDoseResult {
  const errors: string[] = [];
  const weight = Number(input.weightKg);
  const dose = Number(input.doseMgPerKgDay);
  const divisions = dosesPerDayFromFrequency(input.frequency) || 1;

  if ((!Number.isFinite(weight) || weight <= 0) && !input.drug?.ageBands) errors.push("Weight must be > 0");
  if (!Number.isFinite(dose) || dose < 0) errors.push("Dose mg/kg/day invalid");
  if (weight > 200) errors.push("Weight unrealistically high for pediatric calculator");
  if (!input.drug) errors.push("No drug selected");

  const drug = input.drug;
  const age = input.ageMonths ?? null;
  const ageDays = age == null ? null : age * 30.4375;
  let blocked: string | null = null;
  let rawDaily = weight > 0 && dose > 0 ? weight * dose : 0;
  let bandNote: string | null = null;
  if (drug?.minAgeDays && ageDays != null && ageDays < drug.minAgeDays - 0.5) {
    blocked = drug.minAgeReason ?? "Not for this age.";
  } else if (ageDays != null && ageDays < 28 && (dose === drug?.defaultDoseMgPerKg || drug?.weightBands || drug?.ageBands)) {
    // Child doses can be several times too high in a newborn. A dose typed in
    // from the unit protocol is still calculated.
    blocked = drug?.ageBands || drug?.weightBands
      ? "Newborn: the doses here are for older children — follow the neonatal protocol."
      : "Newborn: the child dose is not shown. Type the mg/kg/day from your neonatal protocol in the box above to calculate.";
  }
  if (drug?.lowWeight && weight > 0 && weight <= drug.lowWeight.maxKg && dose > drug.lowWeight.mgPerKgDay) {
    rawDaily = weight * drug.lowWeight.mgPerKgDay;
    bandNote = drug.lowWeight.note;
  }
  if (drug?.ageBands && !blocked) {
    const band = age == null ? null : drug.ageBands.find((b) => age < b.maxMonths) ?? null;
    if (age == null) blocked = "Enter the age — this medicine is dosed by age, not weight.";
    else if (!band || band.perDoseMg == null) blocked = `Not used ${band?.label ?? "at this age"}.`;
    else {
      rawDaily = band.perDoseMg * divisions;
      bandNote = `Dosed by age (${band.label}): ${band.perDoseMg} mg per dose.`;
    }
  }
  const bands = input.drug?.weightBands;
  if (bands && weight > 0) {
    // Bands apply from 1 year. Without an age, a child under 10 kg is treated
    // as an infant (the conservative mg/kg dose) rather than given 30 mg.
    const ageUnknownSmall = input.ageMonths == null && weight < 10;
    const infant = (ageUnknownSmall || (input.ageMonths != null && input.ageMonths < 12)) && input.drug.infantMgPerKgDose;
    if (infant) {
      rawDaily = input.drug.infantMgPerKgDose! * weight * divisions;
      bandNote = ageUnknownSmall
        ? `Under 10 kg with no age entered: infant dose ${input.drug.infantMgPerKgDose} mg/kg/dose. Enter age — from 1 year the dose is 30 mg.`
        : `Infant < 1 year: ${input.drug.infantMgPerKgDose} mg/kg/dose.`;
    } else {
      const band = bands.find((b) => weight <= b.maxKg)!;
      rawDaily = band.perDoseMg * divisions;
      const lower = bands[bands.indexOf(band) - 1]?.maxKg;
      bandNote = `Fixed weight-band dose: ${lower == null ? `≤ ${band.maxKg}` : band.maxKg === Infinity ? `> ${lower}` : `${lower}–${band.maxKg}`} kg → ${band.perDoseMg} mg per dose${input.ageMonths == null && input.drug.infantMgPerKgDose ? " (from 1 year; enter age for infants)" : ""}.`;
    }
  }
  const max = drug?.maxDosePerDayMg ?? 0;
  const dayCapped = max > 0 ? Math.min(rawDaily, max) : rawDaily;
  const maxOne = drug?.maxPerDoseMg ?? Infinity;
  const perDoseCapped = dayCapped / divisions > maxOne;
  let perDose = Math.min(dayCapped / divisions, maxOne);
  let cappedDaily = perDose * divisions;
  const capped = max > 0 && rawDaily > max;
  if (blocked || errors.length) perDose = cappedDaily = 0; // nothing that could be read as a dose

  let volumeMl: number | null = null;
  if (input.formulation && perDose > 0) {
    const pack = input.packStrength;
    volumeMl = volumeMode(input.formulation) === "ask"
      ? pack && pack.mg > 0 && pack.ml > 0 ? (perDose * pack.ml) / pack.mg : null
      : mgToMl(perDose, input.formulation);
    if (volumeMl != null && (!Number.isFinite(volumeMl) || volumeMl < 0)) {
      errors.push("Volume calculation failed");
      volumeMl = null;
    }
    if (volumeMl != null && volumeMl > 500) {
      errors.push("Volume > 500 ml/dose — check strength or dose");
    }
  }

  return {
    dailyMg: Math.round(cappedDaily * 100) / 100,
    perDoseMg: Math.round(perDose * 100) / 100,
    volumeMl:
      volumeMl == null ? null : Math.round(volumeMl * 1000) / 1000,
    capped,
    perDoseCapped: perDoseCapped && !blocked,
    blocked,
    bandNote,
    valid: errors.length === 0,
    errors,
  };
}
