import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-ckd-diet": {
    checked: "2026-12",
    updated: [
      "KDIGO CKD 2024: protein about 0.8 g/kg/day in G3-G5, avoid over 1.3 g/kg/day; less processed, more plant-based food",
      "WHO 2025: potassium-enriched salt is not advised for people with kidney impairment",
      "KDOQI Nutrition 2020: protein 1.0-1.2 g/kg/day on dialysis",
    ],
    master: {
      heading: "Diet in CKD on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Aim", "Control salt, potassium, phosphate and acid while preventing malnutrition"],
        ["Assess", "24-hour recall, monthly salt purchase, weight trend, SGA, oedema, BP"],
        ["Salt", "Under 5 g/day (2 g sodium); no pickle, papad, table salt"],
        ["Protein before dialysis", "About 0.8 g/kg/day; avoid over 1.3 g/kg/day"],
        ["Protein on dialysis", "1.0-1.2 g/kg/day"],
        ["Energy", "25-35 kcal/kg/day"],
        ["Potassium", "Restrict only if high; stop salt substitute, juice, coconut water; leach vegetables"],
        ["Phosphate", "Stop colas and processed food; keep dal; binder with meals"],
        ["Before blaming food", "Haemolysis, RAAS blocker, NSAID, acidosis, constipation, high glucose"],
        ["Forbidden", "Star fruit, potassium chloride salt, herbal kidney tonics"],
        ["Special groups", "Elderly and children: do not underfeed; PD: more potassium allowed"],
        ["Follow-up", "Potassium 2-4 weeks after a change; weight and appetite every visit"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "High potassium in CKD: what to do about food",
        steps: [
          { label: "Repeat the sample; do an ECG", detail: "6.5 mmol/L or more, or ECG change: emergency", tone: "warn" },
          { label: "Look for non-food causes", detail: "RAAS blocker, NSAID, trimethoprim, acidosis, constipation, high glucose", tone: "decision" },
          { label: "Remove concentrated sources", detail: "Salt substitute, coconut water, juice, dry fruits, processed food" },
          { label: "Leach high-potassium vegetables and soak dal", detail: "Cut small, boil, discard water, cook again" },
          { label: "Still high: correct acidosis, add diuretic or binder", detail: "Keep the ACE inhibitor or ARB if possible" },
          { label: "Recheck potassium, then relax the diet when normal", detail: "1-2 weeks after a change", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Building the CKD plate step by step",
        steps: [
          { label: "Step 1: salt", detail: "One level teaspoon per person per day from all sources" },
          { label: "Step 2: remove processed food and colas", detail: "Cuts sodium, phosphate additives and potassium salts" },
          { label: "Step 3: set protein", detail: "0.8 g/kg/day before dialysis; count dal, milk, egg, cereal" },
          { label: "Step 4: check calories", detail: "25-35 kcal/kg/day; add cereal and fats if short" },
          { label: "Step 5: potassium or phosphate limits", detail: "Only if blood levels are high", tone: "decision" },
          { label: "Step 6: dietitian, supplements, tube feeding", detail: "If weight or muscle is falling", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Before dialysis versus on haemodialysis",
        columns: ["Item", "G4-G5 before dialysis", "On haemodialysis"],
        rows: [
          ["Protein", "About 0.8 g/kg/day", "1.0-1.2 g/kg/day"],
          ["For 60 kg", "48 g", "60-72 g"],
          ["Fluid", "To thirst unless overloaded", "500 mL plus urine output"],
          ["Potassium", "Only if high", "Usually restricted"],
          ["Main danger", "Overload and slow wasting", "Long-gap hyperkalaemia and wasting"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "CKD diet means matching **salt, protein, calories, potassium and phosphate** to the stage and the blood results.",
            "CKD affects about **13%** of Indian adults in pooled community studies.",
            "About **57%** of Indian CKD patients are malnourished, so over-restriction is dangerous.",
            "Diet adds to ACE inhibitor or ARB and SGLT2 inhibitor treatment; it does not replace them.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Extra **salt** raises volume and BP and weakens the effect of ACE inhibitors and ARBs.",
            "Extra **protein** dilates the afferent arteriole and adds urea, acid and phosphate.",
            "**Additive phosphate** is absorbed almost fully; plant phytate phosphate is absorbed poorly.",
            "**Acidosis** breaks down muscle and moves potassium out of cells.",
            "**Constipation** raises potassium because the colon excretes it in CKD.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**G1-G2**: healthy eating, salt under 5 g/day, no high-protein diet.",
            "**G3-G5 before dialysis**: protein about **0.8 g/kg/day**.",
            "**Dialysis**: protein **1.0-1.2 g/kg/day**.",
            "KDOQI advises 0.55-0.60 g/kg/day without diabetes and 0.6-0.8 with diabetes.",
            "Very low protein diet (0.3-0.4 g/kg/day) needs **ketoanalogues** and specialist follow-up.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Track **weight**: 5% loss in 3 months or 10% in 6 months is significant.",
            "Look for temporal hollowing, prominent clavicles and thin thighs.",
            "Grade nutrition with **SGA**: A well, B moderate, C severe.",
            "Oedema, raised JVP and high BP mean salt and water excess.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Check potassium, bicarbonate, phosphate, calcium, albumin, urea, eGFR and ACR.",
            "Repeat a high potassium and do an ECG before changing food.",
            "**24-hour urine sodium** checks salt: 100 mmol is about 6 g salt.",
            "Low urea or a falling creatinine with weight loss suggests **muscle loss**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Salt **under 5 g/day**: measure it, remove pickle, papad and table salt.",
            "**Do not ban dal**: one katori has about 7 g protein.",
            "Seven-gram exchanges: 30 g raw dal, 1 egg, 200-250 mL milk or curd, 35-40 g paneer.",
            "Give **25-35 kcal/kg/day** so protein is not burnt as fuel.",
            "Stop colas, processed cheese and instant noodles to cut phosphate.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Restrict potassium **only if the blood level is high**.",
            "Stop salt substitutes, coconut water, juices and dry fruits first.",
            "**Leach**: peel, cut small, boil, throw the water, cook again.",
            "Boiling removes about 50% from potato cubes and 75% from shreds.",
            "Soak dal and discard the water before cooking.",
            "Use bicarbonate, diuretic or a binder if food changes are not enough.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Haemodialysis**: fluid 500 mL plus urine output; potassium is highest after the long gap.",
            "**Peritoneal dialysis**: more potassium is allowed, but protein loss is greater.",
            "**Elderly and frail**: do not restrict protein.",
            "**Diabetes with high potassium**: treat low sugar with glucose, not juice.",
            "**Fasting**: rock salt is still salt; potato, banana and dry fruits carry potassium.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Potassium **6.5 mmol/L or more** or ECG change is an emergency.",
            "**Star fruit** causes hiccups, confusion and seizures in CKD.",
            "Vomiting, drowsiness or poor intake in advanced CKD suggests uraemia.",
            "Refeeding after 5 days of starvation needs thiamine and daily electrolytes.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**KDIGO 2024** favours a plant-dominant, less processed diet over lists of banned foods.",
            "**WHO 2025** excludes kidney impairment from its advice to use potassium salt.",
            "Recheck potassium 2-4 weeks after any diet or drug change.",
          ],
        },
      ],
      tables: [
        {
          heading: "Supporting drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sodium bicarbonate", "500 mg-1 g orally 2-3 times daily", "While bicarbonate is low", "Bloating, sodium load, oedema"],
            ["Calcium polystyrene sulfonate", "15 g orally 3-4 times daily", "Short course; not for emergencies", "Constipation; avoid in bowel obstruction"],
            ["Sodium zirconium cyclosilicate", "10 g orally three times daily, then 5 g daily", "Loading up to 48-72 hours", "Oedema, low potassium"],
            ["Calcium acetate", "667 mg, 1-2 tablets with meals", "Long term", "High calcium, constipation"],
            ["Sevelamer carbonate", "800 mg, 1-2 tablets with each meal", "Long term", "Bloating, constipation"],
            ["Ketoanalogues", "About 1 tablet per 5 kg daily, with meals", "Only with very low protein diet", "High calcium, cost, pill burden"],
          ],
        },
        {
          heading: "Food choices when potassium is high",
          columns: ["Group", "Prefer", "Avoid or leach"],
          rows: [
            ["Vegetables", "Lauki, turai, cabbage, cucumber", "Leach potato, yam, spinach; avoid tomato soup"],
            ["Fruit", "Small apple, pear or pineapple portion", "Banana, dry fruits, juices, star fruit"],
            ["Drinks", "Water, weak tea", "Coconut water, juices, colas"],
            ["Salt", "Measured iodised salt", "Potassium chloride salt"],
          ],
        },
        {
          heading: "Targets by stage",
          columns: ["Nutrient", "Before dialysis (G3-G5)", "On dialysis"],
          rows: [
            ["Protein", "About 0.8 g/kg/day", "1.0-1.2 g/kg/day"],
            ["Energy", "25-35 kcal/kg/day", "25-35 kcal/kg/day"],
            ["Salt", "Under 5 g/day", "Under 5 g/day"],
            ["Phosphate", "Avoid additives", "Avoid additives plus binders"],
          ],
        },
      ],
      remember: [
        "2 g sodium equals 5 g salt.",
        "0.8 before dialysis, 1.0-1.2 after.",
        "Count the dal, do not ban the dal.",
        "No high potassium, no potassium restriction.",
        "Cut, boil, throw, cook: the four steps of leaching.",
        "Low-sodium salt is potassium salt.",
        "Creatinine falling with weight means muscle loss.",
      ],
    },
  },
  "renal-urology-ckd-drug-protection": {
    checked: "2026-12",
    updated: [
      "ADA Standards 2026: SGLT2 inhibitor and nonsteroidal MRA may be started together in type 2 diabetes with ACR 100 mg/g or more and eGFR 30-90",
      "FIND-CKD 2026: finerenone slowed eGFR loss in CKD without diabetes",
      "SMART-C 2025: SGLT2 inhibitor benefit extends to eGFR under 30 and to minimal albuminuria",
      "KDIGO diabetes-CKD 2026 and CKD 2027 updates are still drafts at the time of checking",
    ],
    master: {
      heading: "Slowing CKD with drugs on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Pillars", "RAAS blocker, SGLT2 inhibitor, finerenone, GLP-1 agonist; plus statin and BP control"],
        ["RAAS blocker", "ACR 30 or more in diabetes, over 300 without; highest tolerated dose"],
        ["SGLT2 inhibitor", "eGFR 20 or more with type 2 diabetes, ACR 200 or more, or heart failure; 10 mg daily"],
        ["Finerenone", "Type 2 diabetes, eGFR 25 or more, ACR 30 or more, potassium 4.8 or less; 10 or 20 mg"],
        ["Mechanism", "Efferent dilatation; afferent constriction; less inflammation and fibrosis"],
        ["Key trials", "CREDENCE 30%, DAPA-CKD 39%, EMPA-KIDNEY HR 0.72, FIDELIO 18%"],
        ["Monitoring", "Creatinine and potassium 2-4 weeks after RAAS change; 4 weeks for finerenone"],
        ["Creatinine rise", "Up to 30%: continue; over 30%: find the cause"],
        ["Potassium", "Over 5.5: hold finerenone; 6.0 or more: stop and ECG"],
        ["Sick days", "Pause SGLT2 inhibitor, RAAS blocker, diuretic, metformin, finerenone"],
        ["Never", "ACE inhibitor plus ARB; any of these in pregnancy"],
        ["Refer", "eGFR under 30, rise over 30%, repeated high potassium, active sediment"],
      ],
    },
    flows: [
      {
        kind: "ladder",
        heading: "Layering kidney protection",
        steps: [
          { label: "Prepare", detail: "Stop NSAIDs, salt under 5 g/day, statin, baseline potassium and ACR" },
          { label: "Week 0: ACE inhibitor or ARB", detail: "Raise every 2-4 weeks to the highest tolerated dose" },
          { label: "Week 0-4: SGLT2 inhibitor 10 mg daily", detail: "eGFR 20 or more" },
          { label: "Week 4-8: finerenone 10 or 20 mg", detail: "Type 2 diabetes, ACR 30 or more, potassium 4.8 or less", tone: "decision" },
          { label: "GLP-1 agonist", detail: "Type 2 diabetes with obesity, heart disease or high HbA1c" },
          { label: "Review ACR at 3-6 months", detail: "Aim for a fall of 30% or more", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Creatinine rises after a new drug",
        root: "Calculate the percentage rise",
        arms: [
          { label: "30% or less", tone: "good", steps: ["Patient well, potassium 5.5 or less", "Continue the drug", "Repeat in 2-4 weeks"] },
          { label: "Over 30%", tone: "warn", steps: ["Check volume, diuretic dose and NSAIDs", "Ultrasound and renal Doppler", "Reduce or pause, then rechallenge", "Refer if it does not settle"] },
        ],
      },
      {
        kind: "compare",
        heading: "Three drugs compared",
        columns: ["Feature", "ACE inhibitor or ARB", "SGLT2 inhibitor", "Finerenone"],
        rows: [
          ["Acts on", "Efferent arteriole", "Afferent arteriole by feedback", "Inflammation and fibrosis"],
          ["Start eGFR", "Any, with care when low", "20 or more", "25 or more"],
          ["Potassium", "Raises", "Neutral or lowers risk", "Raises"],
          ["Without diabetes", "Yes, if albuminuria", "Yes", "Trial evidence in 2026"],
          ["Main harm", "Cough, angioedema", "Thrush, ketoacidosis", "Hyperkalaemia"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Kidney protection means slowing eGFR loss **beyond BP or glucose control**.",
            "Four pillars: **RAAS blocker, SGLT2 inhibitor, finerenone, GLP-1 agonist**.",
            "Without diabetes: RAAS blocker plus SGLT2 inhibitor.",
            "**ACR** predicts speed of loss and size of benefit.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Surviving nephrons **hyperfilter**, and high pressure damages podocytes.",
            "ACE inhibitor or ARB **dilates the efferent** arteriole.",
            "SGLT2 inhibitor **constricts the afferent** arteriole through the macula densa.",
            "Finerenone blocks the mineralocorticoid receptor and reduces **fibrosis**.",
            "Lower pressure means a small early creatinine rise, called the **dip**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**RAAS blocker**: ACR 30 or more in diabetes, over 300 mg/g without diabetes.",
            "**SGLT2 inhibitor**: eGFR 20 or more with type 2 diabetes, ACR 200 or more, or heart failure.",
            "**Finerenone**: type 2 diabetes, eGFR 25 or more, ACR 30 or more, potassium 4.8 or less.",
            "Never combine an ACE inhibitor with an ARB.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Baseline eGFR, potassium, bicarbonate, ACR, HbA1c and lipids.",
            "Repeat creatinine and potassium **2-4 weeks** after a RAAS blocker change.",
            "Check potassium **4 weeks** after starting finerenone.",
            "Repeat ACR at 3-6 months; aim for a **30% fall**.",
            "On an SGLT2 inhibitor with vomiting, check **ketones** even if glucose is normal.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Start an ACE inhibitor or ARB and raise to the **highest tolerated dose**.",
            "Add dapagliflozin or empagliflozin **10 mg daily** within 4 weeks.",
            "If BP is low, start the SGLT2 inhibitor first and reduce the diuretic.",
            "If money is short, use generic RAAS blocker plus dapagliflozin.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Finerenone **10 mg** for eGFR 25-59, **20 mg** for eGFR 60 or more.",
            "Hold finerenone if potassium is **over 5.5**; restart 10 mg at 5.0 or less.",
            "Keep the RAAS blocker by adding a diuretic, bicarbonate or potassium binder.",
            "Add semaglutide in type 2 diabetes with obesity or high HbA1c.",
            "Continue the SGLT2 inhibitor below eGFR 20 until dialysis.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Sick days**: pause SGLT2 inhibitor, RAAS blocker, diuretic, metformin and finerenone.",
            "Restart after 24-48 hours of normal eating and drinking.",
            "Stop the SGLT2 inhibitor at least **3 days** before major surgery.",
            "Potassium 6.0 or more: stop both drugs, ECG, same-day review.",
            "Ketoacidosis: fluids, insulin and early dextrose.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: all of these drugs are contraindicated.",
            "**Type 1 diabetes**: avoid SGLT2 inhibitors.",
            "**Elderly**: one drug at a time; check standing BP.",
            "**TB treatment**: rifampicin makes finerenone ineffective.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Creatinine rise **over 30%**: dehydration, NSAID, renal artery stenosis or obstruction.",
            "Potassium 6.5 or more or ECG change is an emergency.",
            "Perineal pain and fever suggests **Fournier gangrene**.",
            "Lip or tongue swelling means stop the ACE inhibitor for life.",
            "Refer for eGFR under 30 or repeated high potassium.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ADA 2026** allows SGLT2 inhibitor and finerenone to start together in selected patients.",
            "**FIND-CKD 2026**: finerenone helped CKD without diabetes, by 0.7 mL/min/1.73 m2 a year.",
            "**SMART-C 2025**: SGLT2 benefit also at eGFR under 30 and low ACR.",
            "KDIGO 2026 and 2027 updates are drafts; quote KDIGO 2024 for now.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs that slow CKD",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ramipril", "2.5 mg orally daily, up to 10 mg", "Long term", "Cough, angioedema, high potassium"],
            ["Telmisartan", "40 mg orally daily, up to 80 mg", "Long term", "High potassium; not in pregnancy"],
            ["Dapagliflozin or empagliflozin", "10 mg orally daily", "Until dialysis or transplant", "Thrush, dehydration, ketoacidosis"],
            ["Finerenone", "10 mg (eGFR 25-59) or 20 mg (60 or more) orally daily", "Long term with potassium checks", "High potassium; strong CYP3A4 inhibitors"],
            ["Semaglutide", "0.25 mg SC weekly, then 0.5 mg, then 1 mg", "Long term", "Vomiting, gallstones"],
          ],
        },
        {
          heading: "Trials to quote",
          columns: ["Trial", "Drug", "Result"],
          rows: [
            ["CREDENCE", "Canagliflozin, type 2 diabetes", "Down 30%"],
            ["DAPA-CKD", "Dapagliflozin, with or without diabetes", "Down 39%"],
            ["EMPA-KIDNEY", "Empagliflozin, wide eGFR and ACR range", "HR 0.72"],
            ["FIDELIO-DKD", "Finerenone, type 2 diabetes", "Down 18%"],
            ["STOP-ACEi", "Stopping RAAS blocker, eGFR under 30", "No benefit"],
          ],
        },
        {
          heading: "Potassium actions",
          columns: ["Potassium (mmol/L)", "Finerenone", "RAAS blocker"],
          rows: [
            ["4.8 or less", "Start or raise", "Start or raise"],
            ["4.9-5.5", "Continue, do not raise", "Continue"],
            ["5.6-5.9", "Hold", "Continue or reduce"],
            ["6.0 or more", "Stop", "Stop for now; ECG"],
          ],
        },
      ],
      remember: [
        "20-25-30: SGLT2 start eGFR, finerenone start eGFR, accepted creatinine rise in percent.",
        "ACE inhibitor opens the exit; SGLT2 inhibitor narrows the entrance.",
        "One RAAS blocker, never two.",
        "DAPA-CKD brought in patients without diabetes.",
        "Finerenone: start 4.8, hold above 5.5, restart 5.0.",
        "Every paused drug needs a restart date.",
      ],
    },
  },
  "renal-urology-egfr-acr-interpretation": {
    checked: "2026-12",
    updated: [
      "KDIGO CKD 2024: use creatinine plus cystatin C (eGFRcr-cys) when cystatin C is available and accuracy matters",
      "KDIGO CKD 2024: evaluate eGFR change over 20%, fall over 30% on haemodynamic drugs, and ACR doubling",
      "South Asian systematic review 2026: creatinine equations overestimate measured GFR",
    ],
    master: {
      heading: "eGFR and ACR on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Core idea", "eGFR shows filtration left; ACR shows albumin leak; order both"],
        ["Creatinine", "From muscle; blind range; altered by meat, muscle, trimethoprim"],
        ["Equation", "CKD-EPI 2021 in adults; Schwartz in children; Cockcroft-Gault for drug labels"],
        ["Cystatin C", "Use for odd muscle mass; altered by steroids, thyroid, inflammation, obesity, smoking"],
        ["ACR", "First-morning; A1 under 30, A2 30-300, A3 over 300 mg/g"],
        ["G categories", "G1 90 or more, G2 60-89, G3a 45-59, G3b 30-44, G4 15-29, G5 under 15"],
        ["Dipstick", "Misses A2 and light chains; confirm with ACR or PCR"],
        ["Transient causes", "Exercise, fever, UTI, menses, high glucose, high BP, heart failure"],
        ["Chronicity", "More than 3 months; not from one test"],
        ["Trend", "eGFR change over 20%, over 30% on drugs, ACR doubling"],
        ["Not valid", "Acute kidney injury, pregnancy; adult equations in children"],
        ["Refer", "eGFR under 30, ACR over 300 persistent, active sediment, rapid fall"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Reading an abnormal eGFR or ACR",
        steps: [
          { label: "Compare with old reports", detail: "Up 0.3 mg/dL in 48 h or 1.5 times in 7 days: acute kidney injury", tone: "warn" },
          { label: "Is the creatinine believable?", detail: "Muscle, meat, trimethoprim, assay; send cystatin C if in doubt", tone: "decision" },
          { label: "Send first-morning ACR", detail: "Exclude exercise, fever, UTI, menses, very high glucose" },
          { label: "Repeat to prove more than 3 months" },
          { label: "Place on the KDIGO grid", detail: "Write cause, G and A" },
          { label: "Treat, set review interval, or refer", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Confirming albuminuria",
        steps: [
          { label: "Screen with random ACR or dipstick", detail: "ACR preferred" },
          { label: "Positive: remove transient causes" },
          { label: "First-morning ACR", detail: "30 mg/g or more is abnormal", tone: "decision" },
          { label: "Repeat over 3-6 months", detail: "Two of three abnormal confirms" },
          { label: "Classify A2 or A3 and treat", detail: "A2 30-300, A3 over 300 mg/g", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Creatinine versus cystatin C",
        columns: ["Feature", "Creatinine", "Cystatin C"],
        rows: [
          ["Source", "Muscle", "All nucleated cells"],
          ["Muscle effect", "Large", "Very small"],
          ["Diet effect", "Raised by cooked meat", "Little"],
          ["Misleading in", "Sarcopenia, bodybuilders, trimethoprim", "Steroids, thyroid disease, inflammation, obesity, smoking"],
          ["Cost in India", "Low, everywhere", "Higher, larger laboratories"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**eGFR** shows how much filtration is left; **ACR** shows how much albumin leaks.",
            "Order both, because early diabetic kidney disease has a normal creatinine.",
            "CKD needs an abnormality for **more than 3 months**.",
            "ACR in mg/g is roughly albumin loss in mg per day.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Creatinine comes from **muscle**, is filtered, and is partly secreted.",
            "GFR can fall by nearly half before creatinine looks abnormal: the **blind range**.",
            "**Cystatin C** comes from all cells and depends little on muscle.",
            "Albumin leaks when the glomerular barrier is damaged or its pressure is high.",
            "eGFR is wrong while creatinine is still changing.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Falsely high creatinine**: big muscles, cooked meat, creatine, trimethoprim, dolutegravir.",
            "**Falsely low creatinine**: old age, wasting, amputation, cirrhosis, vegetarian diet.",
            "**Cystatin C** rises with steroids, hyperthyroidism, inflammation, obesity and smoking.",
            "**Transient albuminuria**: exercise, fever, UTI, menses, high glucose, heart failure.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**G1** 90 or more, **G2** 60-89, **G3a** 45-59, **G3b** 30-44, **G4** 15-29, **G5** under 15.",
            "**A1** under 30, **A2** 30-300, **A3** over 300 mg/g.",
            "In mg/mmol: under 3, 3-30, over 30. Multiply by **8.84** to get mg/g.",
            "G1-G2 with A1 is not CKD unless another damage marker is present.",
            "**G3a A3** is very high risk; **G3b A1** is high risk.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Look at **muscle bulk** before you trust the eGFR.",
            "Check standing BP, oedema, palpable bladder and fundus.",
            "Rash or purpura with raised ACR suggests glomerular disease.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Creatinine rising over days means **acute kidney injury**.",
            "Creatinine high with normal cystatin C suggests muscle, meat or a drug effect.",
            "PCR high with low ACR suggests **light chains** from myeloma.",
            "Normal first-morning ACR in a teenager suggests **orthostatic proteinuria**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Use **CKD-EPI 2021** for adults and bedside **Schwartz** for ages 1-17.",
            "Use **Cockcroft-Gault** only for drug labels that quote creatinine clearance.",
            "Send a **first-morning ACR**; a random sample is fine for screening.",
            "Dipstick 1+ is about 30 mg/dL; it misses most A2.",
            "Send cystatin C for eGFR 45-59 with normal ACR or unusual muscle mass.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: eGFR is not valid; creatinine above about 0.85-0.9 mg/dL needs review.",
            "**Indians**: creatinine equations read too high, especially in small vegetarians.",
            "**Elderly**: stable eGFR 45-59 with normal ACR has low kidney-failure risk.",
            "**Small adults**: de-index eGFR before dosing risky drugs.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Test eGFR and ACR yearly in diabetes, hypertension and heart disease.",
            "Evaluate an eGFR change **over 20%**, or a fall **over 30%** on haemodynamic drugs.",
            "**Doubling of ACR** needs a search for a cause.",
            "Refer for eGFR under 30, persistent A3, casts or rapid fall.",
            "A KFRE 5-year risk of 3-5% supports referral.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**KDIGO 2024** prefers creatinine plus cystatin C when accuracy matters.",
            "Race was removed from CKD-EPI in **2021**; add no factor for Indians.",
            "A **2026 review** found creatinine equations overestimate GFR in South Asians.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs that change the results",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Co-trimoxazole", "960 mg orally twice daily", "Effect lasts while taken", "Creatinine up without GFR loss; potassium rises"],
            ["Dolutegravir", "50 mg orally daily", "Small stable rise", "Blocks creatinine secretion"],
            ["Prednisolone", "Any systemic dose", "During treatment", "Cystatin C reads high"],
            ["ACE inhibitor or ARB", "For example ramipril 2.5-10 mg orally daily", "Dip in 2-4 weeks", "Accept creatinine rise up to 30%"],
            ["Dapagliflozin", "10 mg orally daily", "Early dip, then slower loss", "Lowers ACR; sick-day rules"],
          ],
        },
        {
          heading: "KDIGO grid",
          columns: ["GFR", "A1", "A2", "A3"],
          rows: [
            ["G1-G2", "Low", "Moderate", "High"],
            ["G3a", "Moderate", "High", "Very high"],
            ["G3b", "High", "Very high", "Very high"],
            ["G4-G5", "Very high", "Very high", "Very high"],
          ],
        },
        {
          heading: "Dipstick versus ACR",
          columns: ["Feature", "Dipstick", "ACR"],
          rows: [
            ["Type", "Semi-quantitative", "Quantitative"],
            ["Dilute urine", "False negative", "Corrected"],
            ["A2 range", "Mostly missed", "Detected"],
            ["Light chains", "Missed", "Missed; use PCR"],
          ],
        },
      ],
      remember: [
        "eGFR is what is left; ACR is what leaks.",
        "Look at the thighs before you read the eGFR.",
        "FEVER-UP: Fever, Exercise, Very high glucose, Elevated BP, Red days, UTI, Pump failure.",
        "mg/mmol times 8.84 gives mg/g.",
        "One abnormal test is not CKD.",
        "20-30-double: the three triggers to investigate.",
        "Creatinine 1.0 mg/dL is eGFR 107 at 25 (man) but 57 at 80 (woman).",
      ],
    },
  },
};

export default revision;
