import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-dialysis-primary-care": {
    checked: "2026-10",
    updated: [
      "KDOQI Vascular Access 2019: individual ESKD Life-Plan replaces 'Fistula First'.",
      "ISPD 2022 peritonitis: IP antibiotics preferred, 3 weeks for most organisms, unit rate under 0.4 per patient-year.",
      "ISPD 2023 catheter-related infection: daily exit-site mupirocin or gentamicin.",
      "CONVINCE trial 2023: high-dose haemodiafiltration lowers all-cause mortality versus high-flux HD.",
      "KDIGO 2024 CKD: KRT planning by KFRE 2-year risk over 40%; conservative kidney management as a full option.",
      "KDIGO Hepatitis C 2022: treat all HCV-positive dialysis patients with DAAs.",
    ],
    master: {
      heading: "Dialysis patients in primary care - the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "KRT for kidney failure (G5D); HD 3 x 4 h/week via AVF, or PD (CAPD 4 x 2 L/day)"],
        ["India", "Kidney failure about 150-230 pmp/year; diabetes commonest cause; high first-year drop-out for cost"],
        ["When to start", "AEIOU symptoms, usually eGFR 5-10; IDEAL trial - no benefit of early start"],
        ["Planning", "KFRE 2-year risk over 40%: educate, preserve veins, AVF 6 months ahead, HBV vaccine, transplant work-up"],
        ["Access", "AVF best (rule of 6s); AVG 2-3 weeks; tunnelled catheter highest infection risk"],
        ["Access care", "Look, feel, listen; no BP or bloods in fistula arm; lost thrill = same-day referral"],
        ["Adequacy", "spKt/V at least 1.2 (target 1.4), URR at least 65%; weight gain under 2-2.5 kg"],
        ["Diet", "Salt under 5 g, fluid 500 mL + urine output, low K and phosphate, protein 1.0-1.2 g/kg/day"],
        ["Drugs", "Avoid NSAIDs, morphine, codeine, nitrofurantoin, metformin, Mg antacids; paracetamol, fentanyl, linagliptin safe"],
        ["Vaccines", "HBV 40 microgram at 0, 1, 2, 6 months, anti-HBs check; influenza, pneumococcal, zoster"],
        ["Emergencies", "Hyperkalaemia and pulmonary oedema after missed HD - urgent dialysis; CRBSI - vancomycin plus gram-negative cover"],
        ["PD peritonitis", "Cloudy bag, WBC over 100 with over 50% neutrophils; IP vancomycin/cefazolin + ceftazidime; 2-3 weeks"],
        ["PMNDP", "2016, NHM, free HD for BPL at district hospitals (PPP); PD added 2019; plus PM-JAY packages"],
        ["Prognosis", "CVD causes half of deaths; 5-year survival 40-50%; transplant doubles life expectancy"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Unwell HD patient in the OPD",
        caption: "Ask the last session first; potassium and volume before everything else.",
        steps: [
          { label: "When was the last session? Any missed?", detail: "Weekend gap of 68-72 h is the danger period", tone: "decision" },
          { label: "Check K and ECG now", detail: "K over 6.0 or ECG change: calcium gluconate 10% 30 mL IV, insulin 10 U + glucose 25 g", tone: "warn" },
          { label: "Weigh and examine volume", detail: "Weight vs dry weight, JVP, crackles, SpO2" },
          { label: "Overloaded with hypoxia?", detail: "Sit up, O2, nitrate, CPAP; urgent ultrafiltration", tone: "warn" },
          { label: "Fever with a catheter?", detail: "Blood cultures, vancomycin 20-25 mg/kg + gram-negative cover", tone: "decision" },
          { label: "Check the access", detail: "No thrill: same-day thrombectomy referral" },
          { label: "Stable: dose-check drugs, inform unit", detail: "Share every new prescription with the nephrologist", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "PD peritonitis - ISPD 2022 pathway",
        caption: "Cloudy bag is peritonitis until proved otherwise.",
        steps: [
          { label: "Cloudy effluent or abdominal pain", detail: "Drain bag after a dwell of at least 2 h" },
          { label: "Effluent WBC over 100, over 50% neutrophils?", detail: "Gram stain; culture in blood-culture bottles", tone: "decision" },
          { label: "Start IP antibiotics within hours", detail: "Vancomycin or cefazolin plus ceftazidime or aminoglycoside" },
          { label: "Tailor to culture", detail: "2 weeks CoNS/strep/culture-negative; 3 weeks S. aureus, gram-negative, enterococcus" },
          { label: "Not clearing by day 5 or fungal?", detail: "Remove the PD catheter; temporary HD", tone: "warn" },
          { label: "Retrain exchange technique", detail: "Exit-site mupirocin or gentamicin; antifungal prophylaxis with antibiotics", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Haemodialysis vs peritoneal dialysis",
        columns: ["Feature", "Haemodialysis", "Peritoneal dialysis"],
        rows: [
          ["Access", "AVF, AVG or catheter", "Tenckhoff catheter"],
          ["Where and when", "Centre, 3 x 4 h a week", "Home, 4 exchanges daily or overnight cycler"],
          ["Haemodynamics", "Intermittent, hypotension", "Continuous, gentle"],
          ["Residual function", "Falls faster", "Better preserved"],
          ["Main infection", "Catheter bloodstream infection", "Peritonitis, exit-site infection"],
          ["Diet", "Strict fluid and K", "More liberal; protein loss"],
          ["Suits", "No home support, abdominal surgery", "Remote, independent, children"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Dialysis** is kidney replacement therapy for kidney failure, staged **CKD G5D**.",
            "**HD** is usually 3 sessions of 4 hours a week; **CAPD** is 4 exchanges of 2 L a day.",
            "Dialysis replaces only **10-15%** of kidney clearance and no endocrine function.",
            "**Cardiovascular disease** causes about half of deaths on dialysis.",
            "**PMNDP** (2016, NHM) gives free HD to BPL patients at district hospitals; PD added 2019.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**AV fistula** is the best access: fewest infections, longest patency.",
            "**Rule of 6s**: flow over 600 mL/min, diameter over 6 mm, depth under 6 mm, at 6 weeks.",
            "**AV graft** can be needled in 2-3 weeks but clots and infects more.",
            "**Tunnelled catheter** works at once but has the highest infection risk.",
            "HD adequacy: **spKt/V at least 1.2** or URR at least 65%.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Always ask about the **last session** and any missed or shortened one.",
            "Weight gain over **2-2.5 kg** between sessions means fluid or salt excess.",
            "**Cloudy PD bag** with pain means peritonitis until proved otherwise.",
            "Chronic complaints: **pruritus**, restless legs, cramps, fatigue and depression.",
            "Intradialytic hypotension suggests an over-ambitious **dry weight**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Fistula: **look, feel, listen** - soft thrill and continuous bruit are normal.",
            "**No thrill or bruit** means thrombosis: refer the same day.",
            "Cold painful hand on the access side is **steal syndrome**.",
            "Shiny, ulcerated skin over an aneurysm risks **fatal bleeding**.",
            "Assess volume by weight against dry weight, JVP, crackles and oedema.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Monthly pre-dialysis **Hb, urea, K, bicarbonate, calcium, phosphate, albumin**.",
            "**PTH** 3-6 monthly, ferritin and TSAT 3-monthly.",
            "**HBsAg and anti-HCV** every 6 months in the unit.",
            "**ECG may be normal** even with K over 7 - always measure potassium.",
            "PD effluent: **WBC over 100, over 50% neutrophils** means peritonitis.",
            "**HbA1c is unreliable**; icodextrin falsely raises glucose on some meters.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Protect the fistula arm**: no BP cuff, cannula or blood tests.",
            "Fluid **500 mL plus urine output**; salt under 5 g; low potassium and phosphate.",
            "Protein **1.0-1.2 g/kg/day**, higher than before dialysis.",
            "Avoid **NSAIDs, morphine, codeine, nitrofurantoin, metformin** and magnesium antacids.",
            "Use **paracetamol, fentanyl or buprenorphine**, linagliptin and reduced-dose insulin.",
            "Hepatitis B vaccine **40 microgram at 0, 1, 2, 6 months**, then check anti-HBs.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Hyperkalaemia**: calcium gluconate, insulin-glucose, salbutamol, then urgent dialysis.",
            "**Pulmonary oedema**: sit up, oxygen, nitrate, CPAP and urgent ultrafiltration.",
            "**Catheter fever**: blood cultures, vancomycin plus gram-negative cover dosed after HD.",
            "**PD peritonitis**: intraperitoneal vancomycin or cefazolin plus ceftazidime, 2-3 weeks.",
            "Remove PD catheter for **refractory** (day 5) or **fungal** peritonitis.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Diabetes**: insulin needs fall on HD; PD dextrose adds glucose load.",
            "**Frail elderly over 80**: conservative kidney management may equal dialysis survival.",
            "**Pregnancy**: intensified HD over 36 hours a week improves outcomes.",
            "**TB** risk is 10-25 times higher; give ethambutol and pyrazinamide after HD.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Same day: lost thrill, bleeding aneurysm, cloudy bag, catheter fever, K over 6.",
            "Refer every suitable patient for **transplant** work-up early.",
            "Yearly **depression, frailty and anti-HBs** checks; advance care planning.",
            "Enrol the family in **PMNDP or PM-JAY**; drop-out is often social.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**KDOQI 2019**: ESKD Life-Plan replaces Fistula First.",
            "**ISPD 2022**: IP antibiotics preferred; peritonitis rate target under 0.4 per patient-year.",
            "**CONVINCE 2023**: high-dose haemodiafiltration lowers death by about 23%.",
            "**KDIGO 2024**: plan KRT when KFRE 2-year risk exceeds 40%.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in dialysis patients",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "0.5-1 g oral 6-8 hourly, max 3 g/day", "As needed", "Safest analgesic"],
            ["Fentanyl / buprenorphine patch", "12 microgram/h / 5 microgram/h", "Titrate slowly", "Preferred opioids; avoid morphine and codeine"],
            ["Gabapentin", "100 mg after each HD, max 300 mg", "Ongoing", "Drowsiness, falls if overdosed"],
            ["Linagliptin", "5 mg oral OD", "Ongoing", "No renal adjustment; metformin contraindicated"],
            ["Vancomycin", "20-25 mg/kg IV load after HD; IP 15-30 mg/kg every 5-7 days in PD", "2-3 weeks or by organism", "Ototoxicity; guide by levels"],
            ["Hepatitis B vaccine", "40 microgram IM at 0, 1, 2, 6 months", "Booster if anti-HBs under 10", "Poor response in dialysis"],
            ["Calcium gluconate 10%", "30 mL IV over 5-10 min", "Repeat if ECG unchanged", "Only stabilises the heart; dialyse"],
          ],
        },
        {
          heading: "Unwell dialysis patient - differential",
          columns: ["Presentation", "Cause", "Clue", "Action"],
          rows: [
            ["Breathless after missed HD", "Fluid overload", "Weight above dry weight", "Urgent ultrafiltration"],
            ["Weak, slow pulse", "Hyperkalaemia", "K over 6.0", "Calcium, insulin-glucose, dialysis"],
            ["Rigors with session", "Catheter infection", "Tunnelled catheter", "Cultures, vancomycin + gram-negative cover"],
            ["Cloudy PD bag", "PD peritonitis", "WBC over 100, over 50% neutrophils", "IP antibiotics"],
            ["Muffled heart, low BP", "Pericardial tamponade", "Pulsus paradoxus", "Echo, drain"],
          ],
        },
        {
          heading: "Vascular access types",
          columns: ["Access", "Ready in", "Advantage", "Problem"],
          rows: [
            ["Radiocephalic AVF", "6-8 weeks", "Best patency", "Fails to mature in 20-40%"],
            ["Brachiocephalic AVF", "6-8 weeks", "Higher flow", "Steal, high-output failure"],
            ["AV graft", "2-3 weeks", "Poor veins", "Stenosis, thrombosis, infection"],
            ["Tunnelled catheter", "Immediately", "No needles", "Bloodstream infection, central stenosis"],
          ],
        },
      ],
      remember: [
        "**AEIOU**: Acidosis, Electrolytes, Intoxication, Overload, Uraemia - indications for dialysis.",
        "**Rule of 6s** for fistula maturity.",
        "**Fistula arm is sacred**: no BP, no needles except for dialysis.",
        "**Cloudy bag = peritonitis**; IP antibiotics, catheter out if fungal.",
        "**Fluid = 500 mL + urine output**.",
        "**HBV vaccine double dose**: 40 microgram at 0, 1, 2, 6 months.",
        "**PMNDP 2016**, PD added 2019, free for BPL.",
      ],
    },
  },
  "renal-urology-metabolic-acidosis": {
    checked: "2026-10",
    updated: [
      "ADA/EASD/JBDS hyperglycaemic crises consensus 2024: DKA needs BHB 3.0 mmol/L or more; bicarbonate only if pH under 7.0.",
      "KDIGO 2024 CKD: treat to prevent persistent serum bicarbonate under 18 mmol/L.",
      "VALOR-CKD 2022: veverimer failed; oral sodium bicarbonate stays standard.",
      "Surviving Sepsis Campaign 2021: bicarbonate only for pH 7.2 or less with AKI.",
      "PLUS 2022 and BaSICS 2021: no mortality difference between balanced fluids and saline.",
      "ADA Standards 2025: stop SGLT2 inhibitors 3 days before surgery to avoid euglycaemic DKA.",
    ],
    master: {
      heading: "Acid-base disorders - the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Normal values", "pH 7.35-7.45, PaCO2 35-45, HCO3 22-26, anion gap 8-12"],
        ["Equation", "H+ = 24 x PaCO2 / HCO3; pH = 6.1 + log (HCO3 / 0.03 PaCO2)"],
        ["Six steps", "pH, primary change, compensation, corrected AG, delta ratio, osmolar or urine anion gap"],
        ["Compensation", "Met acidosis PaCO2 = 1.5 HCO3 + 8; met alkalosis +0.7 per 1 HCO3; resp acute 1 or 2, chronic 3.5-4 or 4-5 per 10"],
        ["Anion gap", "Na - (Cl + HCO3); add 2.5 per 1 g/dL albumin below 4"],
        ["HAGMA", "GOLDMARK: glycols, oxoproline, L- and D-lactate, methanol, aspirin, renal failure, ketoacidosis"],
        ["NAGMA", "Diarrhoea, RTA, saline, ureteric diversion, acetazolamide; urine AG negative in diarrhoea"],
        ["RTA", "Type 1 urine pH over 5.5, low K, stones; type 2 Fanconi; type 4 high K, diabetes"],
        ["Metabolic alkalosis", "Urine Cl under 20 saline-responsive (vomiting); over 20 resistant (aldosteronism, Bartter, Gitelman)"],
        ["DKA", "Fluids, insulin 0.1 U/kg/h, K; bicarbonate only if pH under 7.0 (ADA/EASD 2024)"],
        ["Toxic alcohol", "HAGMA + osmolar gap over 10; fomepizole 15 then 10 mg/kg, folinic acid, dialysis"],
        ["IV bicarbonate", "pH 7.2 or less with AKI (BICAR-ICU, SSC 2021); deficit 0.5 x wt x (target - HCO3), give half"],
        ["CKD", "Oral sodium bicarbonate when HCO3 under 18 (KDIGO 2024)"],
        ["Pitfalls", "Uncorrected AG; 'fully compensated' normal pH is mixed; euglycaemic DKA on SGLT2i"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Reading an ABG in six steps",
        caption: "Write the numbers at each step - examiners mark the working.",
        steps: [
          { label: "1. pH: acidaemia or alkalaemia?", detail: "Under 7.35 or over 7.45; normal pH with abnormal values = mixed", tone: "decision" },
          { label: "2. Primary change: HCO3 or PaCO2?", detail: "The one moving in the direction of the pH change" },
          { label: "3. Is compensation appropriate?", detail: "Winter's: PaCO2 = 1.5 x HCO3 + 8 (plus or minus 2)", tone: "decision" },
          { label: "4. Anion gap, corrected for albumin", detail: "Na - (Cl + HCO3); + 2.5 per 1 g/dL albumin below 4" },
          { label: "5. Delta ratio in HAGMA", detail: "Under 1 + NAGMA; 1-2 pure; over 2 + metabolic alkalosis" },
          { label: "6. Osmolar gap or urine anion gap", detail: "Osm gap over 10 = toxic alcohol; urine AG positive = distal RTA", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Metabolic acidosis - anion gap splits the causes",
        root: "Metabolic acidosis (HCO3 under 22, pH under 7.35)",
        arms: [
          { label: "High anion gap", tone: "warn", steps: ["Ketoacidosis - DKA, alcohol, starvation", "Lactic acidosis - shock, metformin", "Renal failure", "Methanol, ethylene glycol - osmolar gap", "Salicylate, 5-oxoproline"] },
          { label: "Normal anion gap", tone: "decision", steps: ["Urine AG negative - diarrhoea, fistula", "Urine AG positive - distal RTA", "Type 4 RTA - high K", "Saline, ureteric diversion, acetazolamide"] },
        ],
      },
      {
        kind: "compare",
        heading: "Metabolic alkalosis - chloride-responsive vs resistant",
        columns: ["Feature", "Chloride-responsive", "Chloride-resistant"],
        rows: [
          ["Urine chloride", "Under 20 mmol/L", "Over 20 mmol/L"],
          ["Volume", "Depleted", "Normal or expanded"],
          ["BP", "Normal or low", "Often high"],
          ["Causes", "Vomiting, NG suction, remote diuretics", "Aldosteronism, Cushing, Bartter, Gitelman"],
          ["Treatment", "Saline and KCl", "Treat cause; spironolactone or amiloride, K, Mg"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Acidaemia** is pH under 7.35; **alkalaemia** is pH over 7.45.",
            "Normal: **PaCO2 35-45**, **HCO3 22-26**, **anion gap 8-12**.",
            "A **metabolic** disorder starts with HCO3; a **respiratory** one with PaCO2.",
            "**Compensation never overshoots**; normal pH with abnormal values means a mixed disorder.",
            "In India, **diarrhoea, DKA, sepsis, CKD and methanol** are the big causes.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**HAGMA - GOLDMARK**: glycols, oxoproline, lactate, D-lactate, methanol, aspirin, renal failure, ketones.",
            "**NAGMA**: diarrhoea, RTA, saline, ureteric diversion, acetazolamide.",
            "**Lactic type A** is hypoxia; **type B** is metformin, liver failure, thiamine deficiency.",
            "**Euglycaemic DKA** occurs on SGLT2 inhibitors with near-normal glucose.",
            "**Alkalosis**: vomiting, diuretics, aldosteronism, Bartter, Gitelman, milk-alkali.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**H+ = 24 x PaCO2 / HCO3**; H+ is 40 nmol/L at pH 7.40.",
            "Anion gap is mostly **albumin**; low albumin hides a high gap.",
            "Respiratory compensation takes **12-24 hours**; renal compensation **3-5 days**.",
            "Alkalosis is **maintained** by volume, chloride and potassium depletion.",
            "Vomiting causes **paradoxical aciduria** until saline and KCl are given.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Winter's formula**: expected PaCO2 = 1.5 x HCO3 + 8, plus or minus 2.",
            "Metabolic alkalosis: PaCO2 rises **0.7 per 1 mmol/L** rise in HCO3.",
            "Respiratory acidosis: HCO3 up **1 (acute) or 3.5-4 (chronic)** per 10 mmHg.",
            "Respiratory alkalosis: HCO3 down **2 (acute) or 4-5 (chronic)** per 10 mmHg.",
            "**Delta ratio**: under 1 added NAGMA, 1-2 pure HAGMA, over 2 added alkalosis.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Acidosis: **Kussmaul breathing**, vomiting, confusion, hypotension.",
            "Methanol: latent 12-24 hours, then **blurred 'snowfield' vision**.",
            "Salicylate: tinnitus with **respiratory alkalosis plus HAGMA**.",
            "Alkalosis: **tetany**, paraesthesia, weakness, arrhythmia; Chvostek and Trousseau signs.",
            "Alkalosis with **hypertension** suggests mineralocorticoid excess.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "ABG from radial artery after **Allen test**, no air bubbles, analyse within 30 minutes.",
            "**VBG** is fine for pH and HCO3; venous PCO2 is about 4-5 higher.",
            "Correct AG: **add 2.5 per 1 g/dL** albumin below 4.",
            "**Osmolar gap over 10** with HAGMA suggests methanol or ethylene glycol.",
            "**Urine anion gap** negative in diarrhoea, positive in distal RTA.",
            "**Urine chloride under 20** means saline-responsive alkalosis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Treat the cause** first; bicarbonate is rarely the answer.",
            "CKD: oral **sodium bicarbonate** when HCO3 stays under 18 mmol/L.",
            "Distal RTA: **potassium citrate** 1-2 mmol/kg/day.",
            "Vomiting alkalosis: **0.9% saline and KCl**.",
            "Stop **metformin** below eGFR 30; sick-day rules for SGLT2 inhibitors.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**DKA**: fluids, insulin 0.1 U/kg/h, potassium; bicarbonate only if **pH under 7.0**.",
            "**Sepsis**: bicarbonate only for pH 7.2 or less with **AKI**.",
            "**Methanol**: fomepizole 15 mg/kg then 10 mg/kg 12-hourly, folinic acid, dialysis.",
            "**Salicylate**: alkalinise urine to pH 7.5-8.5; dialyse if level over 100 mg/dL.",
            "Bicarbonate deficit = **0.5 x weight x (target - HCO3)**; give half and recheck.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: normal PaCO2 about 30; a PaCO2 of 40 means retention.",
            "**Children**: diarrhoea causes NAGMA; pyloric stenosis causes hypochloraemic alkalosis.",
            "**Elderly**: diuretic alkalosis; chronic paracetamol causes **5-oxoproline** acidosis.",
            "**CKD**: NAGMA early, HAGMA in G5; acidosis speeds bone loss and progression.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**pH under 7.2**: weak heart, catecholamine resistance, arrhythmias.",
            "**Overcorrection**: low K, low calcium, sodium overload, overshoot alkalosis.",
            "Admit for pH under 7.25, HCO3 under 15, lactate over 4, or toxic alcohol.",
            "**pH over 7.55** with arrhythmia or seizure is dangerous alkalosis.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in acid-base disorders",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sodium bicarbonate oral", "500 mg-1 g 2-3 times daily", "Long term in CKD", "Sodium load, oedema, BP rise"],
            ["Sodium bicarbonate 8.4% IV", "50-100 mmol slowly, or half the deficit", "Recheck gas in 30-60 min", "Low K, low calcium, CO2 rise"],
            ["Potassium citrate", "1-2 mmol/kg/day oral, divided", "Long term in distal RTA", "Hyperkalaemia in CKD"],
            ["Potassium chloride", "40-100 mmol/day oral; 10-20 mmol/h IV", "Until K and alkalosis correct", "Hyperkalaemia, phlebitis"],
            ["Fomepizole", "15 mg/kg IV, then 10 mg/kg 12-hourly", "Until toxic alcohol cleared", "Headache; redose during dialysis"],
            ["Acetazolamide", "250-500 mg IV or oral, 1-2 times daily", "1-3 days", "Low K, NAGMA"],
          ],
        },
        {
          heading: "HAGMA versus NAGMA",
          columns: ["Feature", "High anion gap", "Normal anion gap"],
          rows: [
            ["Mechanism", "Acid added with its anion", "Bicarbonate lost, chloride kept"],
            ["Examples", "DKA, lactate, uraemia, methanol, salicylate", "Diarrhoea, RTA, saline"],
            ["Chloride", "Normal", "High"],
            ["Next test", "Ketones, lactate, creatinine, osmolar gap", "Urine anion gap, urine pH, K"],
          ],
        },
        {
          heading: "Renal tubular acidosis",
          columns: ["Type", "Urine pH", "Serum K", "Clue"],
          rows: [
            ["Type 1 distal", "Over 5.5", "Low", "Stones, Sjogren"],
            ["Type 2 proximal", "Under 5.5 once HCO3 low", "Low", "Fanconi, myeloma, tenofovir"],
            ["Type 4", "Under 5.5", "High", "Diabetes, ACEi, spironolactone"],
          ],
        },
      ],
      remember: [
        "**GOLDMARK** for high gap; **HARDASS** for normal gap.",
        "**Winter's formula**: 1.5 x HCO3 + 8, plus or minus 2.",
        "Quick check: PaCO2 roughly equals the **last two digits of pH** in metabolic acidosis.",
        "**neGUTive** urine anion gap means diarrhoea.",
        "**Urine Cl under 20** means give saline.",
        "**Correct the gap** for albumin: add 2.5 per gram below 4.",
        "**DKA bicarbonate only if pH under 7.0**.",
      ],
    },
  },
};

export default revision;
