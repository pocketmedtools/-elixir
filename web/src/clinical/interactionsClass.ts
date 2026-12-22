/**
 * Class-level drug interactions, expanded into explicit pairs.
 *
 * The curated pair list covers 58 interactions; these rules add the
 * well-established class effects (Stockley / BNF Appendix 1 / Lexicomp
 * "major" or "avoid" level) for every member drug present in the app.
 * A curated pair always wins — rules never duplicate or override it.
 */
import type { PracticalInteraction } from "./types";

type Rule = {
  a: string[];
  b: string[];
  severity: PracticalInteraction["severity"];
  effect: string;
  action: string;
};

const NSAIDS = ["ibuprofen", "diclofenac", "naproxen", "indomethacin", "mefenamic-acid", "piroxicam", "ketorolac", "etoricoxib", "celecoxib"];
const ANTIPLATELETS = ["aspirin", "clopidogrel", "ticagrelor", "cilostazol"];
const DOACS = ["apixaban", "rivaroxaban", "edoxaban", "dabigatran"];
const STRONG_INDUCERS = ["rifampicin", "carbamazepine", "phenytoin", "phenobarbital"];
const STRONG_3A4_INHIBITORS = ["clarithromycin", "erythromycin", "itraconazole-adult", "posaconazole", "voriconazole", "nirmatrelvir-ritonavir", "lopinavir-ritonavir"];
const SSRI_SNRI = ["sertraline", "escitalopram", "fluoxetine", "paroxetine", "fluvoxamine", "duloxetine", "venlafaxine"];
const TCAS = ["imipramine", "nortriptyline"];
const SEROTONERGIC_OPIOIDS = ["tramadol", "tapentadol", "methadone"];
const TRIPTANS = ["sumatriptan", "rizatriptan"];
const ACEI = ["enalapril", "ramipril", "perindopril", "lisinopril", "captopril"];
const ARB = ["telmisartan", "losartan", "olmesartan", "valsartan", "irbesartan", "azilsartan"];
const THIAZIDES = ["hydrochlorothiazide", "chlorthalidone", "indapamide"];
const BETA_BLOCKERS = ["atenolol", "metoprolol", "bisoprolol", "propranolol", "carvedilol", "nebivolol", "labetalol", "sotalol"];
const SULFONYLUREAS = ["glimepiride", "gliclazide", "glipizide", "glibenclamide"];
const BENZODIAZEPINES = ["diazepam", "diazepam-adult", "lorazepam", "clonazepam", "alprazolam", "clobazam"];
const OPIOIDS = ["morphine", "oxycodone", "tapentadol", "tramadol", "codeine", "methadone", "buprenorphine", "fentanyl-patch"];
const STATINS_3A4 = ["atorvastatin"];
const STATINS = ["atorvastatin", "rosuvastatin", "pravastatin", "pitavastatin"];
/** Nicorandil carries a nitrate group and behaves like one here. */
const NITRATES = ["isosorbide-mononitrate", "glyceryl-trinitrate", "nicorandil"];
const MRAS = ["spironolactone", "eplerenone"];
const ARNI = ["sacubitril-valsartan"];
const PARENTERAL_ANTICOAG = ["heparin", "enoxaparin", "dalteparin", "fondaparinux"];
const DIURETICS = ["furosemide", "torsemide", ...THIAZIDES];
const GABAPENTINOIDS = ["gabapentin", "pregabalin"];
const BASAL_BOLUS = ["insulin-regular", "insulin-glargine", "insulin-aspart", "insulin-lispro", "insulin-degludec", "insulin-nph"];
const STEROIDS = ["prednisolone", "dexamethasone", "hydrocortisone"];
const MAOB = ["rasagiline", "selegiline", "safinamide"];
const PDE5 = ["sildenafil", "tadalafil"];
const CALCINEURIN = ["cyclosporine", "tacrolimus"];
/** Known-risk QT prolongers (CredibleMeds "known risk of TdP"). */
const QT_HIGH = ["amiodarone", "dronedarone", "sotalol"];
const QT_OTHER = ["haloperidol", "chlorpromazine", "ziprasidone", "methadone", "domperidone", "ondansetron", "clarithromycin", "erythromycin", "azithromycin", "levofloxacin", "ciprofloxacin", "fluconazole", "voriconazole", "escitalopram", "hydroxychloroquine", "chloroquine", "quinine", "ofloxacin", "norfloxacin", "nilotinib", "ribociclib", "arsenic-trioxide", "bedaquiline", "delamanid", "mosapride", "quetiapine", "amitriptyline"];

const RULES: Rule[] = [
  { a: ["warfarin"], b: [...NSAIDS, ...ANTIPLATELETS], severity: "Major",
    effect: "Additive bleeding risk (antiplatelet effect and gastric mucosal injury) on top of anticoagulation; NSAIDs may also raise the INR.",
    action: "Avoid unless clearly indicated (e.g. specialist-directed antiplatelet therapy). If unavoidable: gastroprotection with a PPI, close INR and bleeding monitoring; prefer paracetamol for pain." },
  { a: ["warfarin"], b: ["cotrimoxazole", "amiodarone", "voriconazole", "itraconazole-adult", "clarithromycin", "erythromycin", "ciprofloxacin", "levofloxacin", "tinidazole", "ornidazole", "secnidazole", "posaconazole", "fluconazole", "metronidazole"], severity: "Major",
    effect: "Raises the INR (CYP2C9/3A4 inhibition or reduced vitamin K flora) — risk of serious bleeding.",
    action: "Check INR within 3–5 days of starting and after stopping; reduce warfarin as needed (amiodarone usually needs a 30–50% dose reduction)." },
  { a: ["warfarin"], b: STRONG_INDUCERS, severity: "Major",
    effect: "Enzyme induction lowers warfarin levels — INR falls and clots may recur; INR rises when the inducer is stopped.",
    action: "Monitor INR closely when starting or stopping the inducer; large warfarin dose changes are often needed." },
  { a: DOACS, b: STRONG_INDUCERS, severity: "Major",
    effect: "Strong CYP3A4/P-gp induction markedly lowers DOAC levels — loss of anticoagulant effect (stroke / VTE risk).",
    action: "Avoid the combination; use an alternative anticoagulant (e.g. warfarin with INR monitoring or LMWH)." },
  { a: DOACS, b: [...NSAIDS, ...ANTIPLATELETS], severity: "Major",
    effect: "Additive bleeding risk.",
    action: "Combine only with a clear indication (e.g. recent ACS/stent, specialist plan) for the shortest time; add a PPI; avoid NSAIDs." },
  { a: ["apixaban", "rivaroxaban", "edoxaban"], b: STRONG_3A4_INHIBITORS, severity: "Major",
    effect: "Strong CYP3A4/P-gp inhibition raises DOAC levels — bleeding risk.",
    action: "Avoid strong azoles/clarithromycin with rivaroxaban/apixaban; choose a non-interacting antimicrobial or monitor closely for bleeding." },
  { a: ["dabigatran", "edoxaban"], b: ["clarithromycin", "verapamil", "amiodarone", "dronedarone"], severity: "Major",
    effect: "P-gp inhibition raises dabigatran/edoxaban levels — bleeding risk (dronedarone + dabigatran is contraindicated).",
    action: "Avoid dronedarone; otherwise reduce the DOAC dose per label (e.g. dabigatran 110 mg BD with verapamil) and monitor renal function and bleeding." },
  { a: ["linezolid"], b: [...SSRI_SNRI, ...TCAS, ...SEROTONERGIC_OPIOIDS, ...TRIPTANS], severity: "Major",
    effect: "Linezolid is a reversible MAO inhibitor — serotonin syndrome (agitation, hyperthermia, clonus, autonomic instability).",
    action: "Avoid; if linezolid is essential, stop the serotonergic drug (washout) or monitor closely for serotonin toxicity for 2 weeks." },
  { a: ["tramadol", "tapentadol"], b: [...SSRI_SNRI, ...TCAS], severity: "Major",
    effect: "Serotonin syndrome and lowered seizure threshold; CYP2D6 inhibitors (fluoxetine, paroxetine) also reduce tramadol analgesia.",
    action: "Prefer a non-serotonergic analgesic; if combined, use the lowest dose and counsel on serotonin toxicity and seizures." },
  { a: TRIPTANS, b: SSRI_SNRI, severity: "Moderate",
    effect: "Rare serotonin syndrome.",
    action: "Usually acceptable; counsel the patient and stop if agitation, tremor or hyperthermia occur." },
  { a: ["lithium"], b: [...NSAIDS, ...ACEI, ...ARB, ...THIAZIDES], severity: "Major",
    effect: "Reduced renal lithium clearance — lithium toxicity (tremor, confusion, ataxia, arrhythmia).",
    action: "Avoid if possible; otherwise reduce the lithium dose and check levels within 5–7 days and after any dose change, with renal function." },
  { a: ACEI, b: ARB, severity: "Major",
    effect: "Dual RAAS blockade — hyperkalaemia, hypotension and acute kidney injury without outcome benefit (ONTARGET).",
    action: "Do not combine; use one agent at full dose." },
  { a: MRAS, b: ["potassium-chloride", "cotrimoxazole"], severity: "Major",
    effect: "Hyperkalaemia (potassium load or trimethoprim's amiloride-like effect).",
    action: "Avoid potassium supplements with spironolactone/eplerenone; if cotrimoxazole is needed, check K⁺ and creatinine within 3–5 days." },
  { a: [...ACEI, ...ARB, ...ARNI], b: [...MRAS, "cotrimoxazole"], severity: "Major",
    effect: "Hyperkalaemia, especially in the elderly, CKD and diabetes.",
    action: "Check K⁺ and creatinine before and 1 week after starting; stop if K⁺ > 5.5." },
  { a: [...ACEI, ...ARB], b: ["potassium-chloride"], severity: "Moderate",
    effect: "Hyperkalaemia risk.",
    action: "Use potassium supplements only with a documented low K⁺; recheck K⁺ within 1 week." },
  { a: STRONG_3A4_INHIBITORS, b: [...STATINS_3A4, "colchicine", "carbamazepine", "digoxin", ...CALCINEURIN], severity: "Major",
    effect: "CYP3A4/P-gp inhibition raises levels of the second drug — myopathy/rhabdomyolysis (statin), fatal colchicine toxicity, carbamazepine or digoxin toxicity, calcineurin-inhibitor nephrotoxicity.",
    action: "Avoid or withhold the second drug during the course (e.g. pause atorvastatin); choose azithromycin or a non-interacting antifungal where possible; monitor levels for carbamazepine, digoxin, tacrolimus/ciclosporin." },
  { a: ["colchicine"], b: ["verapamil", "diltiazem", "cyclosporine"], severity: "Major",
    effect: "P-gp/CYP3A4 inhibition raises colchicine levels — fatal toxicity (marrow failure, multi-organ failure) reported.",
    action: "Avoid in renal or hepatic impairment; otherwise cut the colchicine dose (single low dose, no repeat within 3 days) or use a steroid / NSAID instead." },
  { a: ["colchicine"], b: STATINS, severity: "Moderate",
    effect: "Additive myopathy risk.",
    action: "Counsel to report muscle pain/weakness; check CK if symptomatic, particularly in CKD." },
  { a: CALCINEURIN, b: STRONG_INDUCERS, severity: "Major",
    effect: "Induction lowers tacrolimus/ciclosporin levels — graft rejection risk.",
    action: "Avoid; if unavoidable, increase the dose with frequent trough-level monitoring." },
  { a: ["verapamil", "diltiazem"], b: BETA_BLOCKERS, severity: "Major",
    effect: "Additive negative chronotropy and inotropy — bradycardia, AV block, heart failure.",
    action: "Avoid, especially IV verapamil with a β-blocker; if combined orally, monitor heart rate, ECG and BP." },
  { a: ["verapamil", "diltiazem", "clarithromycin", "erythromycin"], b: ["digoxin"], severity: "Major",
    effect: "Raised digoxin levels (P-gp inhibition) — digoxin toxicity; additive AV block with CCBs.",
    action: "Halve the digoxin dose or check levels within a week; monitor heart rate and ECG." },
  { a: ["ciprofloxacin", "fluvoxamine"], b: ["tizanidine"], severity: "Contraindicated",
    effect: "CYP1A2 inhibition raises tizanidine levels about 10-fold — profound hypotension and sedation.",
    action: "Contraindicated — use an alternative antibiotic/antidepressant or muscle relaxant." },
  { a: ["ciprofloxacin", "fluvoxamine"], b: ["theophylline", "clozapine"], severity: "Major",
    effect: "CYP1A2 inhibition raises theophylline/clozapine levels — seizures, arrhythmia, clozapine toxicity.",
    action: "Avoid or reduce the dose and monitor levels; prefer a non-interacting alternative." },
  { a: ["clarithromycin", "erythromycin"], b: ["theophylline"], severity: "Moderate",
    effect: "Raised theophylline levels (nausea, tachyarrhythmia, seizures).",
    action: "Prefer azithromycin; otherwise monitor theophylline levels." },
  { a: ["clozapine"], b: ["carbamazepine"], severity: "Major",
    effect: "Additive bone-marrow suppression (agranulocytosis) and lower clozapine levels.",
    action: "Avoid the combination." },
  { a: OPIOIDS, b: BENZODIAZEPINES, severity: "Major",
    effect: "Additive CNS and respiratory depression — sedation, respiratory arrest, death (FDA boxed warning).",
    action: "Avoid; if essential, use the lowest doses for the shortest time with monitoring; naloxone available." },
  { a: PDE5, b: NITRATES, severity: "Contraindicated",
    effect: "Severe, refractory hypotension and myocardial ischaemia.",
    action: "Contraindicated — no nitrate within 24 h of sildenafil or 48 h of tadalafil." },
  { a: SULFONYLUREAS, b: ["fluconazole", "cotrimoxazole", "clarithromycin"], severity: "Moderate",
    effect: "Raised sulfonylurea levels — hypoglycaemia.",
    action: "Monitor glucose closely during the course; consider reducing the sulfonylurea dose, especially in the elderly or in CKD." },
  { a: ["phenytoin"], b: ["fluconazole", "voriconazole", "cotrimoxazole"], severity: "Moderate",
    effect: "Inhibited phenytoin metabolism — toxicity (nystagmus, ataxia, confusion).",
    action: "Monitor phenytoin levels and clinical signs; reduce dose as needed." },
  { a: ["methotrexate"], b: NSAIDS, severity: "Major",
    effect: "Reduced methotrexate clearance — marrow and renal toxicity (especially with higher doses).",
    action: "Avoid with anticancer-dose methotrexate; with weekly low-dose RA therapy use caution and monitor FBC and creatinine." },
  { a: ["febuxostat", "allopurinol"], b: ["azathioprine", "mercaptopurine"], severity: "Contraindicated",
    effect: "Xanthine-oxidase inhibition — azathioprine/mercaptopurine toxicity (severe myelosuppression).",
    action: "Do not combine. If allopurinol is unavoidable (specialist only), cut the thiopurine to about 25% and check FBC weekly." },
  { a: ["clopidogrel"], b: ["esomeprazole"], severity: "Major",
    effect: "CYP2C19 inhibition reduces clopidogrel activation.",
    action: "Prefer pantoprazole if a PPI is needed." },
  { a: QT_HIGH, b: [...QT_HIGH, ...QT_OTHER], severity: "Major",
    effect: "Additive QT prolongation with a known-risk antiarrhythmic — torsades de pointes.",
    action: "Avoid; if unavoidable, baseline and follow-up ECG (stop if QTc > 500 ms or rises > 60 ms) and keep K⁺ ≥ 4 and Mg²⁺ normal." },
  { a: QT_OTHER, b: QT_OTHER, severity: "Moderate",
    effect: "Additive QT prolongation — torsades risk, higher with low K⁺/Mg²⁺, bradycardia, structural heart disease or high doses.",
    action: "Check baseline QTc and electrolytes; avoid in congenital long QT or QTc > 470–500 ms; use the lowest effective doses." },
  { a: ["warfarin", ...DOACS], b: PARENTERAL_ANTICOAG, severity: "Major",
    effect: "Two anticoagulants together — major bleeding. Right only for a planned, short overlap (starting warfarin, switching).",
    action: "Confirm this is a planned bridge with a stop date; otherwise stop one today. DOACs need no overlap with heparin/LMWH." },
  { a: ["warfarin"], b: DOACS, severity: "Contraindicated",
    effect: "Two oral anticoagulants — major bleeding; usually a switching or transcription error.",
    action: "Use one only. Follow the label for switching (start the DOAC once INR has fallen, usually < 2–3)." },
  { a: DOACS, b: DOACS, severity: "Contraindicated",
    effect: "Two oral anticoagulants — major bleeding; almost always an error.", action: "Use one only." },
  { a: PARENTERAL_ANTICOAG, b: PARENTERAL_ANTICOAG, severity: "Contraindicated",
    effect: "Two injectable anticoagulants — major bleeding; almost always an error.", action: "Use one only." },
  { a: PARENTERAL_ANTICOAG, b: [...NSAIDS, ...ANTIPLATELETS], severity: "Moderate",
    effect: "Additive bleeding risk (routine in acute coronary syndrome, otherwise often unintended).",
    action: "Combine only for a clear indication; avoid NSAIDs; consider a PPI." },
  { a: MRAS, b: MRAS, severity: "Contraindicated",
    effect: "Two aldosterone antagonists — life-threatening hyperkalaemia.", action: "Use one only." },
  { a: ARNI, b: ARB, severity: "Contraindicated",
    effect: "Sacubitril-valsartan already contains an ARB — hypotension, hyperkalaemia and kidney injury.", action: "Stop the separate ARB." },
  { a: ARNI, b: ACEI, severity: "Contraindicated",
    effect: "Neprilysin inhibitor with an ACE inhibitor — angioedema.", action: "Never together; leave 36 hours between them when switching." },
  { a: [...ACEI, ...ARB, ...ARNI], b: NSAIDS, severity: "Moderate",
    effect: "NSAIDs blunt the BP effect and can cause acute kidney injury and hyperkalaemia, especially with a diuretic, dehydration, age or CKD.",
    action: "Prefer paracetamol or a topical NSAID. If unavoidable: shortest course, keep hydrated, check creatinine and K⁺ within 1–2 weeks." },
  { a: DIURETICS, b: NSAIDS, severity: "Moderate",
    effect: "NSAIDs reduce the diuretic effect (fluid retention, heart failure) and raise the risk of acute kidney injury.",
    action: "Prefer paracetamol; if unavoidable, short course with weight, BP and creatinine checks." },
  { a: MRAS, b: NSAIDS, severity: "Moderate",
    effect: "Hyperkalaemia and acute kidney injury.", action: "Avoid; if used, check K⁺ and creatinine within a week." },
  { a: NSAIDS, b: NSAIDS, severity: "Major",
    effect: "Two NSAIDs — more ulcers, bleeding and kidney injury with no extra pain relief.", action: "Use one only." },
  { a: ["aspirin"], b: NSAIDS, severity: "Major",
    effect: "Higher GI-bleed risk; ibuprofen and naproxen can also block the heart-protective effect of low-dose aspirin.",
    action: "Prefer paracetamol. If an NSAID is essential, add a PPI, and take ibuprofen at least 30 min after or 8 h before aspirin." },
  { a: STEROIDS, b: [...NSAIDS, "aspirin"], severity: "Moderate",
    effect: "Additive peptic ulcer and GI-bleed risk.", action: "Avoid the combination or add a PPI." },
  { a: SSRI_SNRI, b: [...NSAIDS, ...ANTIPLATELETS, "warfarin", ...DOACS], severity: "Moderate",
    effect: "SSRIs/SNRIs impair platelet function — additive bleeding, mainly GI (fluoxetine/fluvoxamine also raise INR).",
    action: "Add a PPI in older or high-risk patients; monitor bleeding (and INR with warfarin)." },
  { a: SSRI_SNRI, b: SSRI_SNRI, severity: "Major",
    effect: "Two serotonergic antidepressants — serotonin syndrome, bleeding, hyponatraemia.", action: "Use one; cross-taper only under a plan." },
  { a: MAOB, b: [...SSRI_SNRI, ...TCAS, "amitriptyline", ...SEROTONERGIC_OPIOIDS, "dextromethorphan"], severity: "Major",
    effect: "MAO inhibition plus a serotonergic drug — serotonin syndrome / hypertensive crisis (rare with SSRIs at usual doses, but label warning).",
    action: "Avoid tramadol, methadone and dextromethorphan altogether; an SSRI only with neurology/psychiatry agreement and counselling." },
  { a: OPIOIDS, b: GABAPENTINOIDS, severity: "Major",
    effect: "Additive sedation and respiratory depression (FDA 2019 warning), worst in the elderly, COPD and CKD.",
    action: "Start low, dose the gabapentinoid by CrCl, counsel on drowsiness; avoid adding other sedatives." },
  { a: STATINS, b: ["cyclosporine"], severity: "Major",
    effect: "Ciclosporin raises statin levels several-fold — myopathy/rhabdomyolysis.",
    action: "Avoid atorvastatin and pitavastatin; rosuvastatin max 5 mg, pravastatin max 20 mg." },
  { a: STATINS_3A4, b: ["diltiazem", "verapamil", "amiodarone", "dronedarone", "fluconazole"], severity: "Moderate",
    effect: "Raised atorvastatin levels — muscle toxicity.", action: "Use the lower dose range or switch to rosuvastatin/pravastatin; report muscle pain." },
  { a: STATINS_3A4, b: STRONG_INDUCERS, severity: "Moderate",
    effect: "Induction lowers atorvastatin levels — loss of effect.", action: "Take together in the evening with rifampicin or use rosuvastatin; recheck lipids." },
  { a: STATINS, b: ["fenofibrate"], severity: "Moderate",
    effect: "Additive myopathy risk, higher in CKD.", action: "Combine only for clear need; check CK if muscle symptoms." },
  { a: ["digoxin"], b: ["dronedarone", "amiodarone", "quinine"], severity: "Major",
    effect: "Raised digoxin levels — toxicity.", action: "Halve the digoxin dose and check the level and ECG." },
  { a: ["digoxin"], b: DIURETICS, severity: "Moderate",
    effect: "Diuretic-induced low K⁺/Mg²⁺ provokes digoxin arrhythmias at normal levels.", action: "Keep K⁺ 4–5; check K⁺, Mg²⁺ and creatinine regularly." },
  { a: ["digoxin"], b: ["spironolactone"], severity: "Moderate",
    effect: "Spironolactone raises digoxin levels and can interfere with some assays.", action: "Monitor digoxin level, K⁺ and heart rate." },
  { a: BASAL_BOLUS, b: SULFONYLUREAS, severity: "Moderate",
    effect: "Additive hypoglycaemia.", action: "Usually stop the sulfonylurea when mealtime insulin starts; halve it with basal insulin; teach hypo care." },
  { a: ["warfarin"], b: ["thyroxine"], severity: "Moderate",
    effect: "Correcting hypothyroidism raises warfarin sensitivity — INR rises.", action: "Check INR more often for 6–8 weeks after any thyroxine change." },
  { a: ["azathioprine", "mercaptopurine"], b: ["cotrimoxazole"], severity: "Major",
    effect: "Additive bone-marrow suppression.", action: "Avoid if possible; otherwise FBC weekly." },
  { a: ["methotrexate"], b: ["leflunomide"], severity: "Major",
    effect: "Additive liver and bone-marrow toxicity.", action: "Specialist only, with monthly FBC and LFT." },
  { a: ["vancomycin"], b: ["piperacillin-tazobactam", "gentamicin", "amikacin", "amphotericin-b", "colistin", "polymyxin-b"], severity: "Major",
    effect: "Additive nephrotoxicity.", action: "Prefer an alternative; otherwise creatinine daily and drug levels." },
  { a: ["gentamicin", "amikacin"], b: ["furosemide", "torsemide", "amphotericin-b", "colistin", "polymyxin-b"], severity: "Major",
    effect: "Additive kidney damage and hearing loss.", action: "Avoid; if unavoidable, keep hydrated, levels and creatinine every 1–2 days." },
  { a: ["levodopa-carbidopa", "pramipexole", "ropinirole"], b: ["metoclopramide", "haloperidol", "risperidone", "olanzapine", "chlorpromazine", "levosulpiride"], severity: "Major",
    effect: "Dopamine blockade cancels the treatment and worsens parkinsonism.", action: "Domperidone for nausea; quetiapine or clozapine if an antipsychotic is needed." },
  { a: ["donepezil", "rivastigmine", "galantamine"], b: ["trihexyphenidyl", "amitriptyline", "chlorpheniramine", "pheniramine"], severity: "Moderate",
    effect: "Opposite actions — the anticholinergic cancels the dementia drug and worsens confusion.", action: "Stop the anticholinergic where possible." },
  { a: ["dolutegravir"], b: ["calcium-carbonate", "calcium-citrate", "calcium-vitamin-d", "iron-sulfate", "iron-folic", "zinc-sulfate", "magnesium"], severity: "Moderate",
    effect: "Mineral binding lowers dolutegravir absorption — HIV treatment failure.", action: "Dolutegravir 2 h before or 6 h after, or take together with food." },
];

const pairKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);

/** Expand the rules into explicit pairs, skipping any pair already curated. */
export function classInteractions(curated: PracticalInteraction[], drugIds: Set<string>): PracticalInteraction[] {
  const seen = new Set(curated.map((x) => pairKey(x.drugAId, x.drugBId)));
  const out: PracticalInteraction[] = [];
  for (const r of RULES) {
    for (const a of r.a) {
      for (const b of r.b) {
        if (a === b || !drugIds.has(a) || !drugIds.has(b)) continue;
        const k = pairKey(a, b);
        if (seen.has(k)) continue;
        seen.add(k);
        out.push({ drugAId: a, drugBId: b, severity: r.severity, clinicalEffect: r.effect, managementAction: r.action, isPracticallyDocumented: true });
      }
    }
  }
  return out;
}
