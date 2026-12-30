import type { RevisionSet } from "./index";

const revision: RevisionSet = {};

revision["endocrine-injectables-glp1-tirzepatide"] = {
  checked: "2026-10",
  updated: [
    "ADA Standards of Care 2026: GLP-1 RA or tirzepatide for glycaemia and weight; CV and kidney benefit as independent indications.",
    "ADA 2025: GLP-1 RA in CKD with T2D (FLOW 2024) and in MASLD/MASH; continue after weight goals; avoid compounded products.",
    "SOUL 2025 (oral semaglutide MACE benefit) and SURPASS-CVOT 2025 (tirzepatide non-inferior to dulaglutide) added.",
    "Multisociety perioperative guidance 2024: continue GLP-1 RA in most; 24-hour liquid diet in high-risk (replaces ASA 2023 1-week hold).",
    "EMA PRAC 2025: NAION listed as a very rare adverse effect of semaglutide.",
    "India: tirzepatide launched March 2025; semaglutide generics after patent expiry in March 2026.",
  ],
  master: {
    heading: "Master revision table - GLP-1 receptor agonists and tirzepatide",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "DPP-4 resistant **GLP-1 analogues** (semaglutide, liraglutide, dulaglutide) and the **dual GIP/GLP-1 agonist tirzepatide**; HbA1c fall **1-2.3%**, weight loss **5-15%**."],
      ["Mechanism", "**Glucose-dependent insulin release**, glucagon suppression, slow gastric emptying, **arcuate nucleus satiety**; GIP adds weight effect and blunts nausea."],
      ["Classification", "Short-acting (exenatide BD, lixisenatide); daily (**liraglutide**); weekly (**semaglutide, dulaglutide**); oral (**semaglutide**); dual agonist (**tirzepatide**)."],
      ["Indications", "**ASCVD or high CV risk, CKD, obesity, MASLD, HFpEF with obesity**, first injectable before basal insulin - independent of HbA1c and metformin."],
      ["Doses", "Semaglutide **0.25-0.5-1-2 mg weekly**; oral **3-7-14 mg**; liraglutide **0.6-1.2-1.8 mg daily**; dulaglutide **0.75-4.5 mg weekly**; tirzepatide **2.5 mg, +2.5 mg every 4 weeks to 15 mg**."],
      ["Oral semaglutide rule", "On waking, **120 mL water or less**, wait **30 minutes** before food or other drugs (SNAC absorption, 1% bioavailability)."],
      ["Evidence", "**LEADER** MACE -13%, **SUSTAIN-6** -26%, **REWIND** -12%, **SOUL** -14%, **FLOW** kidney events -24%, **SELECT** -20% without diabetes; SURPASS-2 tirzepatide beats semaglutide 1 mg."],
      ["Adverse effects", "Nausea/vomiting, **AKI from dehydration**, gallstones, **pancreatitis**, retinopathy early worsening, rare **NAION**, perioperative aspiration, hypoglycaemia only with SU/insulin."],
      ["Contraindications", "**MTC or MEN2** (self or family), past **pancreatitis**, pregnancy (stop semaglutide 2 months before), type 1 diabetes, severe gastroparesis; **exenatide** below eGFR 30."],
      ["Special groups", "No renal dose change (except exenatide); elderly - watch sarcopenia; children from age 10 (liraglutide, dulaglutide); **tirzepatide - barrier contraception 4 weeks** after each step."],
      ["Monitoring", "Review 4 weeks after each step; **HbA1c, weight, BP every 3 months**; reduce SU and insulin; yearly fundus, eGFR, ACR; calcitonin and lipase not routine."],
      ["India 2026", "Tirzepatide since **March 2025**, semaglutide generics since **March 2026**; not on NLEM or NP-NCD list; warn against unregulated online products."],
      ["Exam pitfalls", "Never combine with **DPP-4 inhibitor**; titrate **4-weekly**; organ-based choice - SGLT2i for HF/CKD, GLP-1 RA for ASCVD/obesity."],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Is this patient right for a GLP-1 RA?",
      caption: "Selection before the first prescription.",
      steps: [
        { label: "T2D with residual beta-cell function?", detail: "No rapid weight loss, ketosis or DKA history", tone: "decision" },
        { label: "Contraindication check", detail: "MTC/MEN2, pancreatitis, pregnancy, gastroparesis", tone: "warn" },
        { label: "Indication present?", detail: "ASCVD, high CV risk, CKD, obesity, MASLD", tone: "decision" },
        { label: "Fundus if long duration or known retinopathy", detail: "Treat PDR before rapid HbA1c fall" },
        { label: "Reduce SU and insulin if near target", detail: "Halve SU; basal insulin down 10-20%" },
        { label: "Start lowest dose, titrate 4-weekly", detail: "Semaglutide 0.25 mg; tirzepatide 2.5 mg weekly", tone: "good" },
      ],
    },
    {
      kind: "ladder",
      heading: "Titration ladders for weekly agents",
      caption: "Move up only if tolerated and more effect is needed.",
      steps: [
        { label: "Semaglutide 0.25 mg weekly x 4 weeks", detail: "Initiation dose only" },
        { label: "Semaglutide 0.5 mg weekly", detail: "First maintenance dose" },
        { label: "Semaglutide 1 mg, then 2 mg weekly", detail: "4-week steps" },
        { label: "Or tirzepatide 2.5 mg weekly x 4 weeks", detail: "Initiation dose only", tone: "decision" },
        { label: "Tirzepatide 5 mg, then +2.5 mg every 4 weeks", detail: "7.5, 10, 12.5, max 15 mg", tone: "good" },
      ],
    },
    {
      kind: "compare",
      heading: "GLP-1 RA vs DPP-4 inhibitor vs SGLT2 inhibitor",
      columns: ["Feature", "GLP-1 RA", "DPP-4 inhibitor", "SGLT2 inhibitor"],
      rows: [
        ["HbA1c fall", "1-2.3%", "0.5-0.8%", "0.5-0.8%"],
        ["Weight", "Loss 5-15%", "Neutral", "Loss 2-3 kg"],
        ["Best for", "ASCVD, obesity, CKD", "Cost-sensitive, elderly", "Heart failure, CKD"],
        ["Key harm", "Nausea, gallstones", "Rare pancreatitis", "Genital mycosis, euglycaemic DKA"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**GLP-1 RAs** are DPP-4 resistant analogues of the gut hormone GLP-1.",
          "**Tirzepatide** is a weekly dual GIP and GLP-1 receptor agonist.",
          "They lower **HbA1c by 1-2.3%** and weight by 5-15%.",
          "India has about **101 million** adults with diabetes (ICMR-INDIAB 2023).",
          "Not a substitute for insulin in **insulin-deficient** diabetes.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "Native GLP-1 lasts **2 minutes**; DPP-4 destroys it.",
          "Insulin release is **glucose-dependent**, so hypoglycaemia is rare alone.",
          "Glucagon falls, stomach empties slowly, and **satiety** rises in the hypothalamus.",
          "Semaglutide lasts a week through **albumin binding**; oral form needs SNAC.",
        ],
      },
      {
        title: "Classification that matters",
        points: [
          "Short-acting: **exenatide** twice daily, lixisenatide.",
          "Daily: **liraglutide**. Weekly: **semaglutide, dulaglutide**.",
          "Oral: **semaglutide** 3, 7, 14 mg daily.",
          "Dual agonist: **tirzepatide** 2.5-15 mg weekly.",
          "Proven MACE benefit: semaglutide, liraglutide, dulaglutide; neutral: lixisenatide, exenatide.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Use for **ASCVD, high CV risk, CKD, obesity** whatever the HbA1c.",
          "Preferred **first injectable** before basal insulin.",
          "Start lowest dose; step up every **4 weeks**.",
          "Halve the **sulfonylurea** and cut basal insulin 10-20% if near target.",
          "Oral semaglutide: on waking, **120 mL water**, wait 30 minutes.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "Judge response at **3-6 months** on maintenance dose.",
          "Not enough: check adherence and technique, then raise dose.",
          "Add basal insulin, or use a **fixed-ratio combination** if still off target.",
          "Combine with an **SGLT2 inhibitor** for HF or CKD; effects add up.",
          "Never combine with a **DPP-4 inhibitor**.",
        ],
      },
      {
        title: "Complications and red flags",
        points: [
          "Nausea and vomiting are common; **slow the titration**.",
          "Severe epigastric pain to the back means **pancreatitis**; stop for good.",
          "Vomiting with low urine output means **AKI**; pause the drug.",
          "Semaglutide may worsen **retinopathy** early if HbA1c falls fast.",
          "Sudden painless visual loss may be **NAION**; refer the same day.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Pregnancy**: stop; stop semaglutide 2 months before conception.",
          "**CKD**: no dose change, except avoid exenatide below eGFR 30.",
          "**Tirzepatide**: add barrier contraception for 4 weeks after each dose step.",
          "**Elderly**: protect muscle with protein and resistance exercise.",
          "**Children**: liraglutide and dulaglutide approved from age 10.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "Review **4 weeks** after each step, then HbA1c, weight and BP 3-monthly.",
          "Yearly **fundus**, eGFR, urine ACR, lipids and liver tests.",
          "Calcitonin and lipase are **not routine** tests.",
          "Refer pancreatitis, AKI, visual loss, thyroid nodule or pregnancy.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**ADA 2025-2026**: use in CKD (FLOW) and MASLD; continue after weight goals.",
          "**SOUL 2025**: oral semaglutide cuts MACE by 14%.",
          "**SURPASS-CVOT 2025**: tirzepatide non-inferior to dulaglutide for MACE.",
          "**Perioperative 2024**: continue in most; liquid diet 24 hours before for high risk.",
          "India: **tirzepatide 2025**, generic semaglutide from March 2026.",
        ],
      },
    ],
    tables: [
      {
        heading: "GLP-1 RAs and tirzepatide",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Semaglutide SC", "0.25 mg weekly, then 0.5, 1, max 2 mg", "4-week steps; long-term", "Nausea, gallstones, retinopathy worsening; MTC/MEN2"],
          ["Oral semaglutide", "3 mg daily, then 7, then 14 mg", "30-day steps; long-term", "Must be taken fasting with little water"],
          ["Liraglutide", "0.6 mg SC daily, then 1.2, max 1.8 mg", "Weekly steps; long-term", "Nausea, pancreatitis; generics available"],
          ["Dulaglutide", "0.75-1.5 mg SC weekly, up to 4.5 mg", "4-week steps; long-term", "Nausea, injection-site reaction"],
          ["Tirzepatide", "2.5 mg SC weekly, then 5 mg, up to 15 mg", "+2.5 mg every 4 weeks; long-term", "Nausea, gallstones, oral contraceptive failure"],
          ["Exenatide", "5-10 mcg SC twice daily", "Step up after 1 month", "Avoid eGFR under 30; antibodies"],
        ],
      },
      {
        heading: "GLP-1 RA outcome trials",
        columns: ["Trial", "Drug", "Result"],
        rows: [
          ["LEADER 2016", "Liraglutide", "MACE down 13%"],
          ["SUSTAIN-6 2016", "Semaglutide SC", "MACE down 26%; more retinopathy complications"],
          ["REWIND 2019", "Dulaglutide", "MACE down 12%"],
          ["FLOW 2024", "Semaglutide 1 mg", "Kidney events down 24%"],
          ["SOUL 2025", "Oral semaglutide", "MACE down 14%"],
          ["SURPASS-CVOT 2025", "Tirzepatide", "Non-inferior to dulaglutide"],
        ],
      },
      {
        heading: "GI symptoms on therapy - what is it?",
        columns: ["Condition", "Clue", "Action"],
        rows: [
          ["Expected nausea", "Mild, after a dose step", "Small meals, delay next step"],
          ["Pancreatitis", "Severe pain to back, lipase over 3 times ULN", "Stop permanently, admit"],
          ["Cholecystitis", "RUQ pain, fever", "Ultrasound, hold drug"],
          ["AKI", "Vomiting, low urine output", "Pause drug, fluids, sick-day rules"],
        ],
      },
    ],
    remember: [
      "**Glucose-dependent** action - little hypoglycaemia on its own.",
      "**Organ first**: ASCVD and obesity - GLP-1 RA; HF and CKD - SGLT2 inhibitor.",
      "**Start low, go slow** - 4-weekly steps.",
      "**MTC/MEN2 and pancreatitis** - the two contraindications to name.",
      "**30-120 rule** for oral semaglutide: 30 minutes, 120 mL water.",
      "**Exenatide** is the renal exception - avoid below eGFR 30.",
      "**Never pair** a GLP-1 RA with a DPP-4 inhibitor.",
    ],
  },
};

revision["endocrine-insulin-intensification"] = {
  checked: "2026-10",
  updated: [
    "ADA Standards of Care 2026 Section 9: GLP-1 RA or FRC before prandial insulin; overbasalisation signs defined.",
    "ADA 2026 Section 7: CGM for all on insulin; AID to be considered in type 2 diabetes on multiple daily injections.",
    "FITTER Forward 2024: 4 mm needle at 90 degrees, no reuse, structured rotation, routine site checks.",
    "Once-weekly insulin icodec approved in EU 2024; efsitora phase 3 (QWINT) completed.",
    "NLEM 2022: insulin glargine added to India's essential medicines list.",
  ],
  master: {
    heading: "Master revision table - intensifying insulin",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Adding **prandial cover** when **fasting is at target on basal but HbA1c is not**, or basal exceeds **0.5 U/kg/day**."],
      ["Overbasalisation", "Basal over **0.5 U/kg**, **bedtime-morning fall 50 mg/dL or more**, hypoglycaemia, high variability - stop raising basal."],
      ["Exclude first", "Missed doses, **lipohypertrophy**, poor technique, heat-damaged insulin, U-40/U-100 mix-up, steroids."],
      ["Option 1", "**GLP-1 RA** or **FRC** - iGlarLixi start 15-30 U (max 60); IDegLira start 16 steps (max 50)."],
      ["Option 2", "**Basal-plus**: **4 U or 10% of basal** before the largest meal; then basal-plus-two, then **basal-bolus**."],
      ["Option 3", "**Premix BD**: basal split **2/3 morning, 1/3 evening**; or **IDegAsp** once daily with main meal, unit-for-unit."],
      ["Basal-bolus de novo", "**0.4-0.5 U/kg/day**, half basal, half split over three meals."],
      ["Titration", "Prandial **+1-2 U or 10-15% twice weekly**; hypoglycaemia - cut **10-20%**; premix - morning by pre-dinner, evening by fasting."],
      ["Other drugs", "Keep **metformin**, SGLT2i/GLP-1 RA; **stop sulfonylurea** once prandial insulin starts."],
      ["Technique (FITTER)", "**4 mm, 90 degrees, no fold, hold 10 s**, prime 2 U, roll and invert cloudy insulin 10 times, rotate 1 cm apart, never reuse."],
      ["Storage", "Unopened **2-8 degrees C**; in-use **28 days** (glargine/human), 42 (detemir), 56 (degludec); matka cooling in heat."],
      ["Pumps / AID", "CSII basal 40-50% of TDD; **AID for type 1 and considered for MDI type 2**; pump failure means DKA in hours."],
      ["Complications", "Hypoglycaemia, weight gain 2-4 kg, **lipohypertrophy** (cut dose 10-20% when moving), insulin oedema, early retinopathy worsening."],
      ["India", "Human insulin and glargine on **NLEM 2022**; free human insulin under **NP-NCD**; premix BD commonest regimen."],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "HbA1c above target on basal insulin - work-up",
      caption: "Find the reason before adding insulin.",
      steps: [
        { label: "Check technique, sites, adherence, storage", detail: "Lipohypertrophy, needle reuse, heat", tone: "warn" },
        { label: "Fasting glucose above 130 mg/dL?", detail: "Yes: titrate basal 2 U every 3 days", tone: "decision" },
        { label: "Overbasalisation signs?", detail: "Over 0.5 U/kg, night lows, 50 mg/dL fall", tone: "warn" },
        { label: "Find the meal with highest post-meal value", detail: "SMBG 7-point profile or CGM" },
        { label: "Add GLP-1 RA, FRC or prandial insulin", detail: "Choose by weight, cost, meals", tone: "good" },
      ],
    },
    {
      kind: "ladder",
      heading: "Stepwise intensification ladder",
      caption: "Climb one step at a time, reviewing every 3 months.",
      steps: [
        { label: "Optimised basal plus metformin", detail: "Fasting 80-130 mg/dL" },
        { label: "Add GLP-1 RA or switch to FRC", detail: "iGlarLixi 15-30 U; IDegLira 16 steps" },
        { label: "Basal-plus", detail: "4 U or 10% of basal before largest meal" },
        { label: "Basal-plus-two", detail: "Add next largest meal" },
        { label: "Basal-bolus", detail: "Prandial with all meals; stop sulfonylurea" },
        { label: "Pump or AID", detail: "Selected motivated patients", tone: "good" },
      ],
    },
    {
      kind: "branch",
      heading: "Which intensified regimen?",
      root: "Basal insulin optimised, HbA1c still high",
      arms: [
        { label: "Obese, hypoglycaemia-prone", tone: "good", steps: ["Add GLP-1 RA", "Or switch to FRC"] },
        { label: "Regular meals, cost-sensitive", steps: ["Premix 30/70 BD", "Split basal 2/3 and 1/3"] },
        { label: "Fewer injections, can afford", steps: ["IDegAsp once daily", "With the largest meal"] },
        { label: "Irregular meals or insulin-deficient", tone: "decision", steps: ["Basal-bolus", "No meal, no bolus"] },
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Intensify when **fasting is at target but HbA1c is not**.",
          "Basal insulin controls fasting glucose; meals need **prandial cover**.",
          "Most people on basal insulin need **more** within a few years.",
          "**Premix BD** is the commonest intensified regimen in India.",
        ],
      },
      {
        title: "Causes and risk factors",
        points: [
          "**Post-meal hyperglycaemia** with a normal fasting value.",
          "**Overbasalisation**: over 0.5 U/kg, night lows, 50 mg/dL overnight fall.",
          "Correctable causes: **lipohypertrophy**, missed doses, heat-damaged insulin.",
          "Steroids, infection and weight gain raise insulin needs.",
        ],
      },
      {
        title: "Classification that matters",
        points: [
          "Rapid analogues act in **10-15 minutes**; regular insulin in 30 minutes.",
          "Premix human **30/70**; analogue premix aspart 30/70, lispro 25/75.",
          "**IDegAsp** is a clear co-formulation; no mixing needed.",
          "**FRCs**: iGlarLixi and IDegLira combine basal insulin with a GLP-1 RA.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "**7-point SMBG profile** or CGM shows which meal drives the excess.",
          "CGM target: **time in range over 70%**, below 70 under 4%.",
          "HbA1c every **3 months**; check haemoglobin if readings disagree.",
          "C-peptide and GAD antibody if LADA is suspected.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "First choice: add a **GLP-1 RA** or switch to an FRC.",
          "**Basal-plus**: 4 U or 10% of basal before the largest meal.",
          "Reduce basal by the same amount if HbA1c is under 8%.",
          "**Stop the sulfonylurea** once prandial insulin starts; keep metformin.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "Add prandial insulin to more meals, then **basal-bolus**.",
          "Or **premix BD**: two-thirds before breakfast, one-third before dinner.",
          "Premix: **morning dose** by pre-dinner sugar; **evening dose** by fasting sugar.",
          "Prandial titration: **+1-2 U or 10-15%** twice weekly.",
          "**Pump or AID** for selected patients on multiple injections.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Elderly**: keep it simple; target HbA1c under 7.5-8%.",
          "**CKD**: lower doses; insulin is cleared less.",
          "**Ramadan**: morning premix dose at Iftar; cut Suhoor dose 25-50%.",
          "**Low-resource**: human premix 30/70 BD with syringes works well.",
        ],
      },
      {
        title: "Complications and red flags",
        points: [
          "**Hypoglycaemia**: treat with 15 g glucose, recheck at 15 minutes.",
          "Weight gain of **2-4 kg**; add a GLP-1 RA to limit it.",
          "**Lipohypertrophy**: move to healthy skin and cut dose 10-20%.",
          "Pump failure can cause **DKA within hours**.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "**FITTER**: 4 mm needle, 90 degrees, hold 10 seconds, never reuse.",
          "Store unopened at **2-8 degrees C**; in-use pens 28 days at room temperature.",
          "Check **injection sites at every visit**.",
          "Refer severe hypoglycaemia, unawareness or need over **1.5-2 U/kg/day**.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**ADA 2026**: GLP-1 RA or FRC before prandial insulin.",
          "**ADA 2026**: consider AID in type 2 diabetes on multiple injections.",
          "**FITTER Forward 2024** reaffirms 4 mm needles and no reuse.",
          "Weekly insulin **icodec** approved in EU 2024.",
        ],
      },
    ],
    tables: [
      {
        heading: "Insulins for intensification",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Rapid analogue (aspart, lispro)", "4 U or 10% of basal SC 0-15 min before largest meal", "Acts 3-5 h; titrate twice weekly", "Hypoglycaemia if meal skipped"],
          ["Regular human insulin", "SC 30 min before meals", "Acts 6-8 h", "Late hypoglycaemia"],
          ["Premix 30/70", "SC BD before breakfast and dinner; 2/3 and 1/3 split", "Adjust every 3-4 days", "Hypoglycaemia, needs regular meals"],
          ["IDegAsp 70/30", "SC once daily with largest meal, or BD", "Adjust weekly", "Hypoglycaemia; costlier"],
          ["iGlarLixi", "SC 15-30 U once daily before first meal", "Max 60 U", "Nausea; MTC/MEN2, pancreatitis"],
          ["IDegLira", "SC 16 dose steps once daily", "Max 50 steps", "Nausea; MTC/MEN2, pancreatitis"],
        ],
      },
      {
        heading: "Regimens compared",
        columns: ["Regimen", "Injections", "Best for", "Drawback"],
        rows: [
          ["Basal + GLP-1 RA/FRC", "1", "Obese, hypoglycaemia-prone", "Nausea, cost"],
          ["Basal-plus", "2", "One big meal", "Other meals uncovered"],
          ["Premix BD", "2", "Regular meals, low cost", "Rigid meals, post-lunch high"],
          ["Basal-bolus", "4", "Insulin-deficient, irregular meals", "Complex"],
          ["Pump / AID", "Continuous", "Type 1, selected type 2", "Cost, DKA on failure"],
        ],
      },
      {
        heading: "High HbA1c on basal - what is it?",
        columns: ["Cause", "Clue", "Action"],
        rows: [
          ["Under-titrated basal", "Fasting above 130", "Titrate basal"],
          ["Post-meal excess", "Fasting normal, post-meal over 180", "Add prandial or GLP-1 RA"],
          ["Overbasalisation", "Over 0.5 U/kg, night lows", "Cut basal, add prandial"],
          ["Lipohypertrophy", "Rubbery lump, erratic sugars", "Rotate, cut dose 10-20%"],
        ],
      },
    ],
    remember: [
      "**Fasting right, HbA1c wrong - fix the meals.**",
      "**4 U or 10%** before the biggest meal = basal-plus.",
      "Premix: **morning by evening, evening by morning** sugar.",
      "**No meal, no bolus.**",
      "**FITTER five**: 4 mm, 90 degrees, 10 seconds, rotate, never reuse.",
      "**U-100 vial, U-40 syringe** = 2.5 times the dose; the reverse gives only 40%.",
      "Prandial insulin in, **sulfonylurea out**.",
    ],
  },
};

revision["endocrine-inpatient-hyperglycaemia"] = {
  checked: "2026-10",
  updated: [
    "ADA Standards of Care 2026 Section 16: target 140-180 mg/dL; CGM in hospital in selected patients with point-of-care confirmation.",
    "ADA 2025-2026: SGLT2 inhibitors stopped 3 days before surgery (ertugliflozin 4 days).",
    "JBDS-IP perioperative guideline 2023: SGLT2 inhibitor omitted day before and day of surgery; VRIII substrate 0.45% saline with 5% glucose.",
    "Multisociety 2024: weekly GLP-1 RAs continued perioperatively in most, with 24-hour liquid diet if high risk.",
    "Hyperglycaemic crises consensus 2024 (ADA/EASD/JBDS/AACE/DTS): new DKA definition used for inpatient ketone checks.",
  ],
  master: {
    heading: "Master revision table - hospital and perioperative hyperglycaemia",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Hospital glucose **above 140 mg/dL**; treat when **persistently 180 or more**; hypoglycaemia **under 70**, level 2 **under 54**."],
      ["Categories", "Known diabetes; new diabetes (**HbA1c 6.5% or more**); **stress hyperglycaemia** (HbA1c under 6.5%)."],
      ["Targets", "**140-180 mg/dL** ICU and ward; perioperative **100-180**; JBDS 108-180; **NICE-SUGAR** - avoid 81-108."],
      ["Pathophysiology", "Stress hormones and cytokines - **gluconeogenesis + insulin resistance**; neutrophil dysfunction; SGLT2i plus fasting - **euglycaemic DKA**."],
      ["Monitoring", "POC glucose **before meals and bedtime**; **4-6 hourly** if NPO; **1-2 hourly** on IV insulin; HbA1c on admission."],
      ["Ward regimen", "**Basal-bolus 0.3-0.5 U/kg/day** (0.2-0.3 elderly/CKD), 50:50; **basal + correction** if poor intake; no sliding scale alone (**RABBIT 2**)."],
      ["ICU regimen", "**VRIII 50 U in 49.5 mL saline = 1 U/mL**; substrate 0.45% saline + 5% glucose + KCl; **keep basal running**; overlap SC basal 2 h."],
      ["Perioperative drugs", "**SGLT2i stop 3 days** (ertugliflozin 4); metformin, SU, DPP-4i hold on day; **basal 75-80%**, NPH 50%; GLP-1 RA continue, liquid diet 24 h if high risk."],
      ["Surgery logistics", "Postpone elective if **HbA1c above 8.5%**; **first on list**; minor - SC adjustment; major or 2+ missed meals - **VRIII**."],
      ["Feeding", "Continuous enteral: **basal 30-50% of TDD + regular 6-hourly**; feed stops - **10% dextrose at feed rate**; TPN: **1 U per 10 g dextrose** in bag."],
      ["Hypoglycaemia", "**15-20 g glucose** or **25 mL 50% dextrose IV** or glucagon 1 mg IM; recheck 15 min; review regimen after any value under 70."],
      ["Discharge", "HbA1c **under 7% - home regimen**; **7-9% - add basal 50%**; **over 9% - basal-bolus 80%**; follow-up 1-4 weeks."],
      ["Exam pitfalls", "Sliding scale alone; **stopping basal in type 1**; forgetting SGLT2i hold; writing 'U' for units."],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Admitted patient with high glucose",
      caption: "From the first high reading to a scheduled regimen.",
      steps: [
        { label: "Glucose above 140 mg/dL", detail: "Send HbA1c if none in 3 months" },
        { label: "Ketones, acidosis or osmolality high?", detail: "DKA, euglycaemic DKA or HHS protocol", tone: "warn" },
        { label: "Persistently 180 or more?", detail: "Start insulin; stop most oral agents", tone: "decision" },
        { label: "Critically ill?", detail: "IV insulin infusion, hourly checks", tone: "decision" },
        { label: "Eating: basal-bolus 0.3-0.5 U/kg/day", detail: "NPO or poor intake: basal + correction" },
        { label: "Target 140-180 mg/dL", detail: "Adjust daily by 10-20%", tone: "good" },
      ],
    },
    {
      kind: "flow",
      heading: "Perioperative pathway",
      caption: "Elective surgery in a person with diabetes.",
      steps: [
        { label: "Pre-assessment: HbA1c, heart, kidney, feet", detail: "Postpone if HbA1c above 8.5% and safe", tone: "decision" },
        { label: "Stop SGLT2 inhibitor 3 days before", detail: "Ertugliflozin 4 days", tone: "warn" },
        { label: "Day before: basal 75-80%", detail: "NPH 50% on the morning" },
        { label: "Day of surgery: hold orals; first on list", detail: "Glucose 1-2 hourly" },
        { label: "Minor surgery: SC adjustment; major: VRIII", detail: "Keep basal insulin running", tone: "decision" },
        { label: "Eating again: SC regimen, restart drugs", detail: "HbA1c-guided discharge", tone: "good" },
      ],
    },
    {
      kind: "compare",
      heading: "Sliding scale vs basal-bolus",
      columns: ["Feature", "Sliding scale alone", "Basal-bolus + correction"],
      rows: [
        ["Approach", "Reactive", "Scheduled and physiological"],
        ["Basal cover", "None", "50% of daily dose"],
        ["Glucose control", "Roller-coaster", "Better (RABBIT 2)"],
        ["Type 1 risk", "DKA", "Safe"],
        ["Guideline status", "Discouraged", "Recommended"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Hospital hyperglycaemia is glucose **above 140 mg/dL**.",
          "Treat when glucose is **persistently 180 mg/dL or more**.",
          "Target **140-180 mg/dL** for most ward and ICU patients.",
          "Check **HbA1c on admission**: 6.5% or more means diabetes was already there.",
          "**Hypoglycaemia** is under 70; under 54 is clinically significant.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "**Stress hormones** raise liver glucose output and cause insulin resistance.",
          "High glucose weakens **neutrophils**, raising infection risk.",
          "SGLT2 inhibitor plus fasting can cause **euglycaemic DKA**.",
          "**Sliding scale** ignores basal needs, so glucose swings up and down.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "Capillary glucose **before meals and bedtime** if eating.",
          "Every **4-6 hours** if NPO; every **1-2 hours** on IV insulin.",
          "Check **ketones** if over 250, type 1, vomiting, or on an SGLT2 inhibitor.",
          "Meters mislead in **shock, hypoxia and severe anaemia**; confirm with lab glucose.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Eating: **basal-bolus 0.3-0.5 U/kg/day**, half basal, half before meals.",
          "Elderly or CKD: use **0.2-0.3 U/kg/day**.",
          "Poor intake or NPO: **basal plus correction** insulin.",
          "**Never sliding scale alone** for persistent hyperglycaemia.",
          "Hypoglycaemia: **15-20 g glucose** or 25 mL of 50% dextrose IV.",
        ],
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "**IV insulin** for critical illness, DKA, HHS and major surgery.",
          "**VRIII**: 50 units in 49.5 mL saline, giving **1 unit per mL**.",
          "Run **0.45% saline with 5% glucose** and potassium alongside.",
          "**Keep basal insulin** going during the infusion.",
          "Give SC basal **2 hours before** stopping the infusion.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "**SGLT2 inhibitor**: stop 3 days before surgery; ertugliflozin 4 days.",
          "Hold metformin, sulfonylurea and DPP-4 inhibitor **on the day** of surgery.",
          "Give **75-80% of basal** insulin; 50% of morning NPH.",
          "Postpone elective surgery if **HbA1c above 8.5%** and delay is safe.",
          "Major surgery or two missed meals: use **VRIII**.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Continuous feeds**: basal 30-50% of daily dose plus regular insulin 6-hourly.",
          "Feeds stopped: start **10% dextrose** at the feed rate.",
          "**TPN**: regular insulin in the bag, about 1 unit per 10 g dextrose.",
          "**Type 1**: never omit basal insulin, even when NPO.",
          "**Labour**: target 72-126 mg/dL; halve insulin after delivery.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "HbA1c **under 7%**: go home on the old regimen.",
          "HbA1c **7-9%**: add basal insulin at about half the hospital dose.",
          "HbA1c **over 9%**: basal-bolus at about 80% of hospital dose.",
          "Review in **1-2 weeks** if insulin changed; link to NP-NCD clinic.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**ADA 2026**: CGM allowed in hospital with fingerstick confirmation.",
          "**JBDS 2023**: omit SGLT2 inhibitor the day before and day of surgery.",
          "**Multisociety 2024**: continue GLP-1 RA; liquid diet 24 hours if high risk.",
          "**2024 crisis consensus** updated the DKA definition.",
        ],
      },
    ],
    tables: [
      {
        heading: "Insulin and drug handling in hospital",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Basal-bolus SC", "0.3-0.5 U/kg/day; 50% basal, 50% with meals", "Daily adjustment", "Hypoglycaemia if meals missed"],
          ["Basal + correction SC", "Basal 0.1-0.25 U/kg/day + correction", "While intake is poor", "Under-treatment if eating fully"],
          ["VRIII IV", "1 U/mL; rate by hourly glucose", "Until eating; overlap 2 h", "Hypokalaemia, hypoglycaemia"],
          ["SGLT2 inhibitor", "Stop before surgery", "3 days (ertugliflozin 4)", "Euglycaemic DKA"],
          ["Metformin", "Hold on day of surgery", "Restart when eGFR stable", "Lactic acidosis in AKI or sepsis"],
          ["50% dextrose IV", "25 mL for hypoglycaemia", "Recheck at 15 minutes", "Phlebitis; review insulin"],
        ],
      },
      {
        heading: "Targets and checks",
        columns: ["Setting", "Target (mg/dL)", "Check"],
        rows: [
          ["Ward, eating", "140-180", "Before meals and bedtime"],
          ["NPO or feeds", "140-180", "4-6 hourly"],
          ["IV insulin", "140-180", "1-2 hourly"],
          ["Surgery", "100-180", "1-2 hourly"],
          ["Labour", "72-126", "Hourly"],
        ],
      },
      {
        heading: "High glucose on admission - what is it?",
        columns: ["Condition", "Clue", "Test"],
        rows: [
          ["Stress hyperglycaemia", "Acute illness, HbA1c under 6.5%", "Repeat after recovery"],
          ["Undiagnosed diabetes", "HbA1c 6.5% or more", "HbA1c"],
          ["DKA", "Ketones, acidosis", "Ketones 3 or more, pH under 7.3"],
          ["Euglycaemic DKA", "SGLT2 inhibitor, glucose under 250", "Ketones, gas"],
          ["HHS", "Glucose 600 or more, dehydration", "Osmolality over 300"],
        ],
      },
    ],
    remember: [
      "**140-180** - not 80-110 (NICE-SUGAR).",
      "**No sliding scale alone** (RABBIT 2).",
      "**0.3-0.5 U/kg/day, half and half**.",
      "**SGLT2 inhibitor off 3 days** before surgery.",
      "**Type 1 never without basal**.",
      "**VRIII: 50 in 50, basal stays on**.",
      "Discharge by **admission HbA1c**: under 7, 7-9, over 9.",
      "Write **'units'** in full.",
    ],
  },
};

revision["endocrine-steroid-induced-hyperglycaemia"] = {
  checked: "2026-10",
  updated: [
    "JBDS-IP steroid (glucocorticoid) hyperglycaemia guideline 2023 update: gliclazide or morning NPH; treat above 12 mmol/L twice.",
    "ADA Standards of Care 2026 Section 16: weight-based NPH 0.1 U/kg per 10 mg prednisolone, max 0.4 U/kg.",
    "ADA 2026 Section 2: HIV screening with fasting glucose before ART, at switch and 3-6 months after.",
    "International PTDM consensus 2024 update: OGTT after stabilisation; newer agents in stable recipients.",
    "NACO 2021: dolutegravir-based first-line ART; limit metformin to 1 g/day.",
  ],
  master: {
    heading: "Master revision table - steroid-induced and drug-induced hyperglycaemia",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "New or worsened hyperglycaemia on **glucocorticoids**; hyperglycaemia in about **32%**, diabetes in **19%** of non-diabetics on steroids."],
      ["Risk factors", "Prednisolone **over 20 mg/day**, pulses, dexamethasone, **HbA1c 6% or more**, age, obesity, family history, past GDM."],
      ["Pathophysiology", "**PEPCK - gluconeogenesis**, reduced **GLUT4** (insulin resistance), beta-cell suppression, raised glucagon."],
      ["Pattern", "Morning prednisolone - **normal fasting, afternoon-evening peak (4-8 h)**; dexamethasone - all-day hyperglycaemia."],
      ["Monitoring", "Baseline HbA1c; **pre-lunch or pre-dinner** capillary glucose daily; ketones if above **360 mg/dL**."],
      ["Thresholds", "Treat if **above 216 mg/dL twice** (JBDS) or **persistently 180+** in hospital (ADA); target **108-180**."],
      ["OPD treatment", "**Gliclazide 40 mg morning**, up to 240-320 mg; or **NPH morning 0.1 U/kg per 10 mg prednisolone** (max 0.4 U/kg); titrate 10-20% daily."],
      ["Dexamethasone / pulses", "**Basal glargine plus prandial**; pulses - correction plus NPH or IV insulin if over 300."],
      ["Taper", "**Reduce insulin/SU with each steroid step**; recheck **HbA1c at 3 months** after stopping."],
      ["Post-transplant (PTDM)", "**10-40%** after kidney transplant; **tacrolimus** (calcineurin-NFAT); **OGTT**, HbA1c unreliable year 1; early insulin, then DPP-4i, metformin."],
      ["HIV", "Old PIs, stavudine, **dolutegravir**; FPG before and 3-6 months after ART change; **metformin max 1 g with dolutegravir**."],
      ["Antipsychotics", "**Clozapine, olanzapine** highest, aripiprazole lowest; weight at 4, 8, 12 weeks, glucose and lipids at 12 weeks; metformin."],
      ["Checkpoint inhibitors", "Anti-PD-1: abrupt **autoimmune diabetes with DKA**, low C-peptide, **lifelong insulin**."],
      ["Exam pitfalls", "Testing only fasting glucose; **bedtime insulin for morning steroid**; forgetting to taper insulin."],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Patient starting prednisolone",
      caption: "Detect and treat afternoon hyperglycaemia.",
      steps: [
        { label: "Baseline HbA1c and fasting glucose", detail: "6.5% or more = unmasked diabetes" },
        { label: "Daily pre-lunch or pre-dinner glucose", detail: "Fasting values may be normal", tone: "decision" },
        { label: "Above 216 mg/dL twice in 24 h?", detail: "Above 360: check ketones", tone: "warn" },
        { label: "Gliclazide 40 mg or morning NPH", detail: "NPH 0.1 U/kg per 10 mg prednisolone" },
        { label: "Titrate 10-20% daily to 108-180 mg/dL", detail: "Max NPH 0.4 U/kg" },
        { label: "Taper with steroid; HbA1c at 3 months", detail: "Avoid hypoglycaemia on taper", tone: "good" },
      ],
    },
    {
      kind: "branch",
      heading: "Which regimen for which steroid?",
      root: "Steroid-induced hyperglycaemia",
      arms: [
        { label: "Morning prednisolone", tone: "good", steps: ["Morning NPH or gliclazide", "Test before dinner"] },
        { label: "Dexamethasone or BD steroid", tone: "decision", steps: ["Basal glargine plus prandial", "Test fasting and pre-meal"] },
        { label: "Methylprednisolone pulse", tone: "warn", steps: ["NPH plus correction", "IV insulin if over 300"] },
        { label: "Already on insulin", steps: ["Raise afternoon-covering dose 10-20% daily", "Cut back on taper"] },
      ],
    },
    {
      kind: "compare",
      heading: "Drug-induced diabetes in special settings",
      columns: ["Setting", "Culprit", "Key test", "Key treatment point"],
      rows: [
        ["Steroids", "Prednisolone, dexamethasone", "Pre-dinner glucose", "Morning NPH"],
        ["Transplant", "Tacrolimus, steroids", "OGTT", "Early insulin; DPP-4 inhibitor"],
        ["HIV", "Dolutegravir, old PIs, stavudine", "FPG around ART change", "Metformin max 1 g/day"],
        ["Antipsychotic", "Clozapine, olanzapine", "Weight 4-8-12 weeks", "Metformin; switch with psychiatrist"],
        ["Checkpoint inhibitor", "Anti-PD-1", "C-peptide, ketones", "Lifelong insulin"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Steroids cause **hyperglycaemia in about a third** of non-diabetics.",
          "About **one in five** reach diabetic levels.",
          "Most resolve within **24-48 hours** of stopping a short course.",
          "PTDM affects **10-40%** of kidney transplant recipients.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "Steroids raise **gluconeogenesis** in the liver.",
          "They cause **muscle insulin resistance** by reducing GLUT4.",
          "They **suppress insulin secretion** and raise glucagon.",
          "Morning prednisolone peaks at **4-8 hours**; fasting glucose is often normal.",
          "**Tacrolimus** damages beta cells through calcineurin-NFAT blockade.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "Baseline **HbA1c** before steroids.",
          "Test **before lunch or dinner**, not just fasting.",
          "Treat if **above 216 mg/dL twice** in a day (JBDS).",
          "Above **360 mg/dL**: check ketones and osmolality.",
          "**PTDM**: use OGTT; HbA1c is unreliable in the first year.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "**Gliclazide 40 mg** each morning, up to 240-320 mg/day.",
          "Or **NPH in the morning** with the steroid.",
          "NPH dose: **0.1 U/kg per 10 mg** prednisolone, maximum 0.4 U/kg.",
          "Titrate by **10-20% daily** to 108-180 mg/dL.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Dexamethasone**: basal glargine plus mealtime insulin.",
          "**Pulses**: NPH plus correction; IV insulin if over 300.",
          "Already on insulin: raise the **afternoon-covering** dose.",
          "**Taper insulin** with every steroid reduction.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Transplant**: early basal insulin, then DPP-4 inhibitor or metformin.",
          "**HIV on dolutegravir**: keep metformin at **1 g/day** or less.",
          "**Antipsychotics**: clozapine and olanzapine are worst; aripiprazole safest.",
          "Antipsychotic monitoring: weight at **4, 8, 12 weeks**, glucose at 12 weeks.",
          "**Checkpoint inhibitors**: sudden DKA, lifelong insulin.",
        ],
      },
      {
        title: "Complications and red flags",
        points: [
          "**HHS** in elderly on high-dose steroids.",
          "**Mucormycosis**: facial pain, black nasal eschar, proptosis.",
          "**Hypoglycaemia** if insulin is not cut during taper.",
          "**DKA** early with clozapine or olanzapine.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "Recheck **HbA1c 3 months** after steroids stop.",
          "Use the **lowest steroid dose** for the shortest time.",
          "Shared care with **transplant team or ART centre**.",
          "Refer ketones, HHS, type 1, PTDM or pregnancy.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**JBDS 2023**: gliclazide or morning NPH; threshold 12 mmol/L.",
          "**ADA 2026**: weight-based NPH for steroid hyperglycaemia.",
          "**ADA 2026**: fasting glucose screening around ART changes.",
          "**PTDM consensus 2024**: OGTT after stabilisation.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drugs for steroid and drug-induced hyperglycaemia",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Gliclazide", "40 mg oral each morning, up to 240-320 mg/day", "While on steroid; taper with it", "Hypoglycaemia on taper"],
          ["NPH insulin", "0.1 U/kg per 10 mg prednisolone SC in the morning", "Titrate daily; taper with steroid", "Hypoglycaemia if steroid cut"],
          ["Glargine", "0.1-0.2 U/kg/day SC for dexamethasone", "While on steroid", "Night hypoglycaemia after stopping"],
          ["Metformin with dolutegravir", "500 mg BD, maximum 1 g/day", "Long term", "GI upset, B12 deficiency"],
          ["Metformin for antipsychotic weight", "500 mg BD to 1 g BD", "Long term", "GI upset; hold in AKI"],
        ],
      },
      {
        heading: "Steroid and glucose pattern",
        columns: ["Steroid", "Pattern", "Treatment"],
        rows: [
          ["Morning prednisolone", "Afternoon-evening peak", "Morning NPH or gliclazide"],
          ["Dexamethasone", "All day", "Basal plus prandial"],
          ["Pulse methylprednisolone", "24-48 hour spike", "NPH plus correction or IV"],
          ["Joint injection", "2-3 day rise", "Temporary dose increase"],
        ],
      },
      {
        heading: "Special settings compared",
        columns: ["Setting", "Culprit", "Diagnosis tip"],
        rows: [
          ["Transplant", "Tacrolimus", "OGTT after stabilisation"],
          ["HIV", "Dolutegravir, old PIs", "FPG before and after ART change"],
          ["Antipsychotics", "Clozapine, olanzapine", "Weight and glucose at 12 weeks"],
          ["Checkpoint inhibitors", "Anti-PD-1", "DKA with low C-peptide"],
        ],
      },
    ],
    remember: [
      "**Morning steroid, afternoon sugar.**",
      "**NPH with the prednisolone** - 0.1 U/kg per 10 mg.",
      "**Taper insulin with the steroid.**",
      "**Dexamethasone = all-day sugar.**",
      "**PTDM: OGTT, not HbA1c.**",
      "**Dolutegravir caps metformin at 1 g.**",
      "**Clozapine and olanzapine** worst; aripiprazole best.",
    ],
  },
};

export default revision;
