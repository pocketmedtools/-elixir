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
};

export default revision;
