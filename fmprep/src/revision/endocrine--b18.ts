import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "endocrine-hba1c-interpretation": {
    checked: "2026-12",
    updated: [
      "ADA Standards of Care 2027: GMI from CGM accepted as an alternative when HbA1c is unavailable or unreliable",
      "ADA Standards of Care 2027: goals below 7% for most adults, 7.0-7.5% healthy older, 8.0% complex, none in very poor health",
      "Lancet Regional Health - Southeast Asia 2026 viewpoint: HbA1c should not be used alone in Indian populations",
    ],
    master: {
      heading: "HbA1c on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Glucose bound irreversibly to the N-terminal valine of the beta chain of HbA"],
        ["Window", "8-12 weeks; half from the last month"],
        ["Conversion", "eAG = 28.7 x HbA1c - 46.7; 7% = 154 mg/dL; 1% = 29 mg/dL"],
        ["Standard", "NGSP-certified method; IFCC 48 mmol/mol = 6.5%"],
        ["Falsely high", "Iron, B12, folate deficiency; splenectomy"],
        ["Falsely low", "Haemolysis, G6PD deficiency, bleeding, transfusion, dialysis, erythropoietin, pregnancy"],
        ["Unusable", "HbSS, HbSC, HbEE, thalassaemia major"],
        ["Discordance work-up", "Repeat, FPG and 2-hour glucose, CBC, creatinine, ferritin, reticulocytes, Hb HPLC, G6PD"],
        ["Alternatives", "SMBG, CGM/GMI, fructosamine or glycated albumin (2-3 weeks, need normal albumin)"],
        ["Goals", "Below 7% usual; 7.0-7.5% healthy old; 8.0% complex; none in very poor health"],
        ["Frequency", "3-monthly if changing or above goal; 6-monthly if stable"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "HbA1c does not fit the glucose",
        steps: [
          { label: "Convert HbA1c to eAG and compare", detail: "Mismatch of about 28 mg/dL (1%) or more", tone: "decision" },
          { label: "Repeat both tests properly", detail: "NGSP laboratory, fluoride or citrate tube, prompt separation" },
          { label: "CBC, creatinine and drug history", detail: "Bleeding, transfusion, iron, erythropoietin, dapsone" },
          { label: "Look for the red cell cause", detail: "Ferritin, B12, reticulocytes, LDH, Hb HPLC, G6PD" },
          { label: "Diagnose on plasma glucose only", detail: "FPG 126 or 2-hour 200 mg/dL or more", tone: "good" },
          { label: "Record 'HbA1c unreliable' and choose another monitor", detail: "SMBG, CGM or fructosamine", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Setting the HbA1c goal",
        steps: [
          { label: "Early, healthy, low-risk drugs", detail: "Below 6.5%", tone: "good" },
          { label: "Most adults", detail: "Below 7%" },
          { label: "Healthy older adult", detail: "Below 7.0-7.5%" },
          { label: "Complex health or cognitive impairment", detail: "Below 8.0%", tone: "decision" },
          { label: "Very poor health", detail: "No number; avoid lows and symptoms", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Which way is the HbA1c wrong?",
        root: "Abnormal red cells or haemoglobin",
        arms: [
          { label: "Reads high", tone: "warn", steps: ["Iron deficiency", "B12 or folate deficiency", "Splenectomy"] },
          { label: "Reads low", tone: "decision", steps: ["Haemolysis or G6PD deficiency", "Bleeding or transfusion", "Dialysis, erythropoietin, pregnancy"] },
          { label: "Cannot be used", tone: "neutral", steps: ["HbSS, HbSC, HbEE", "Thalassaemia major"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["HbA1c is glucose fixed to the **N-terminal valine of the beta chain** of HbA.", "It reflects **8-12 weeks**; half comes from the last month.", "**7% equals 154 mg/dL**; each 1% is about 29 mg/dL.", "Use only an **NGSP-certified** method; 6.5% equals 48 mmol/mol.", "In India it should **not be the only test** for diagnosis."] },
        { title: "Pathophysiology", points: ["Glycation is non-enzymatic and depends on **glucose and red cell age**.", "**Old red cells read high; young red cells read low.**", "It is an average, so it **hides hypoglycaemia** and glucose swings."] },
        { title: "Classification that matters", points: ["**Falsely high**: iron, B12 or folate deficiency, splenectomy.", "**Falsely low**: haemolysis, G6PD deficiency, bleeding, transfusion, dialysis, erythropoietin, pregnancy.", "**Not usable**: HbSS, HbSC, HbEE, thalassaemia major.", "Carriers can usually use it if the assay is free of interference."] },
        { title: "Clinical features", points: ["Suspect error when **symptoms, meter and HbA1c disagree**.", "Ask about heavy periods, piles, transfusion, blood donation, iron, erythropoietin and dapsone.", "Look for **pallor, jaundice, splenomegaly** and signs of CKD."] },
        { title: "Investigations", points: ["Repeat with same-day **FPG and 2-hour glucose, CBC and creatinine**.", "Then ferritin, B12, reticulocytes, LDH, **Hb HPLC and G6PD**.", "Values **below 4% or above 15%** suggest a haemoglobin variant.", "If HbA1c is unreliable, diagnose by **plasma glucose only**.", "**Fructosamine** covers 2-3 weeks but fails with low albumin."] },
        { title: "Treatment - first line", points: ["Goal **below 7%** for most adults; below 6.5% if early and safe.", "Repeat **3-monthly** when changing treatment, **6-monthly** when stable.", "Before adding a drug, check adherence, cost, diet and injection sites.", "Treat iron deficiency, then repeat about **3 months after haemoglobin is stable**."] },
        { title: "Special groups", points: ["**Healthy older adult** below 7.0-7.5%; complex health below 8.0%.", "**Very poor health**: no HbA1c goal.", "**CKD with eGFR below 30**: rely on SMBG or CGM.", "**Pregnancy**: OGTT for diagnosis and SMBG for control.", "**Transfusion**: avoid HbA1c for about 3 months."] },
        { title: "Complications and red flags", points: ["Thirst and weight loss with a normal HbA1c may be **new type 1 diabetes**.", "A low HbA1c in an older person on a sulfonylurea means **reduce the dose**.", "Iron deficiency in a man or postmenopausal woman needs a **search for bowel bleeding**."] },
        { title: "Latest updates", points: ["**ADA 2027** accepts GMI from CGM when HbA1c is unreliable.", "**2026 Indian viewpoint**: G6PD deficiency can delay diagnosis up to 4 years."] },
      ],
      tables: [
        {
          heading: "Drugs that disturb HbA1c",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Elemental iron", "60-100 mg oral daily or alternate days", "Until 3 months after Hb normal", "HbA1c falls; gastritis"],
            ["Vitamin B12", "1000 micrograms IM or 1000-2000 oral daily", "Loading, then monthly IM or daily oral", "HbA1c falls; low potassium if severe"],
            ["Erythropoietin alfa", "50-100 units/kg SC or IV thrice weekly", "By haemoglobin", "Falsely low HbA1c; hypertension"],
            ["Dapsone", "100 mg oral daily", "By indication", "Haemolysis, falsely low HbA1c"],
          ],
        },
        {
          heading: "HbA1c versus fructosamine",
          columns: ["Point", "HbA1c", "Fructosamine"],
          rows: [["Carrier", "Haemoglobin", "Serum proteins"], ["Window", "8-12 weeks", "2-3 weeks"], ["Fails in", "Anaemia, variants, CKD", "Low albumin, nephrotic syndrome"], ["Diagnosis", "Yes, if valid", "No"]],
        },
        {
          heading: "Quick conversion",
          columns: ["HbA1c", "eAG mg/dL", "mmol/mol"],
          rows: [["6.5%", "140", "48"], ["7%", "154", "53"], ["8%", "183", "64"], ["9%", "212", "75"], ["10%", "240", "86"]],
        },
      ],
      remember: ["**Old high, young low.**", "**Deficiency raises, destruction lowers.**", "**No HbA, no HbA1c.**", "**7 is 154, plus or minus 29.**", "**HbA1c needs good cells; fructosamine needs good protein.**", "**Hb beside every HbA1c.**", "**Three months** after transfusion."],
    },
  },
  "endocrine-newly-diagnosed-diabetes-visit": {
    checked: "2026-12",
    updated: [
      "ADA Standards of Care 2027: start two blood pressure drugs at 140/90 mmHg or more",
      "ADA Standards of Care 2027: lipids every 6-12 months, lipoprotein(a) at least once, PREVENT risk equations",
      "ADA Standards of Care 2027: FIB-4 of 1.3 or more needs elastography or ELF",
    ],
    master: {
      heading: "First visit and annual review on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Aim", "Confirm, classify, exclude danger, find damage, educate, start treatment, set recall"],
        ["Classify", "Lean, ketones or fast weight loss: type 1 or LADA; over 50 with weight loss: pancreatic cancer"],
        ["History", "Osmotic, heart, eye, foot, kidney, TB, mood, sleep, diet, tobacco, pregnancy plans"],
        ["Examination", "BMI, waist, BP, skin, fundus, teeth, pulses, 10 g monofilament"],
        ["Baseline tests", "FPG, HbA1c, CBC, eGFR, urine ACR, lipids, AST and ALT (FIB-4), urine, ECG"],
        ["Education order", "Survival skills, then food and meter, then ABCs and complications"],
        ["Drugs", "Metformin; SGLT2 inhibitor for heart or kidney; statin from 40; ARB if albuminuria"],
        ["ABCs", "HbA1c below 7%; BP below 130/80; LDL below 70 (55 with ASCVD)"],
        ["Yearly", "Eyes, ACR, eGFR, feet, nerves, lipids, mood, teeth"],
        ["Vaccines", "Influenza yearly, PCV20, hepatitis B, Td, zoster from 50"],
        ["Follow-up", "2 weeks, 6 weeks, 3 months, 3-6 monthly, yearly full review"],
        ["Refer", "Ulcer, sight-threatening eye disease, eGFR below 30, pregnancy, type 1"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "The first visit",
        steps: [
          { label: "Confirm on venous plasma", detail: "Two abnormal results if no symptoms" },
          { label: "Unwell, vomiting or ketones?", detail: "If yes, admit as DKA or HHS", tone: "warn" },
          { label: "Classify the type", detail: "Lean or ketotic: C-peptide and GAD", tone: "decision" },
          { label: "Look for damage today", detail: "Fundus, ACR, eGFR, feet, pulses, ECG" },
          { label: "Teach survival skills", detail: "Three messages with teach-back" },
          { label: "Start treatment", detail: "Metformin 500 mg, statin, BP drug; SGLT2 inhibitor if heart or kidney disease" },
          { label: "Give a date", detail: "Review in 1-2 weeks; NP-NCD registration", tone: "good" },
        ],
      },
      {
        kind: "cycle",
        heading: "The diabetes year",
        steps: [
          { label: "Weeks 1-6", detail: "Safety, tolerance, titration" },
          { label: "Month 3", detail: "HbA1c; intensify if above goal", tone: "decision" },
          { label: "Months 6 and 9", detail: "HbA1c, BP, weight, at-risk feet" },
          { label: "Month 12", detail: "Full annual review and vaccines", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "First visit versus annual review",
        columns: ["Point", "First visit", "Annual review"],
        rows: [
          ["Main question", "What type, how urgent?", "What has changed?"],
          ["Tests", "Full baseline", "HbA1c, eGFR, ACR, lipids, FIB-4"],
          ["Education", "Survival skills", "Problem solving, new goals"],
          ["Drugs", "Start safely", "Step up, step down, reconcile"],
          ["End point", "Date in 1-2 weeks", "Written yearly plan"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["First visit: **confirm, classify, exclude danger, find damage, educate, treat**.", "Annual review: a **planned yearly audit** ending in a written plan.", "India has about **101 million** people with diabetes (ICMR-INDIAB).", "**Steno-2**: treating all risk factors together about halved cardiovascular events."] },
        { title: "Classification that matters", points: ["Lean, ketotic or rapid weight loss: **type 1 or LADA**.", "Pain, steatorrhoea and calculi: **pancreatic diabetes**.", "Over 50 with weight loss: exclude **pancreatic cancer**.", "Acute illness or steroid: treat, then **re-test after recovery**."] },
        { title: "Clinical features", points: ["Ask about vision, chest pain, claudication, burning feet, frothy urine and erections.", "Screen every patient for **TB symptoms**.", "Ask about tobacco, alcohol, diet, sleep, mood, cost and **pregnancy plans**."] },
        { title: "Examination", points: ["BMI, waist and **BP at every visit**; add standing BP if dizzy or older.", "Dilated fundus **at diagnosis**, even with normal vision.", "**Shoes and socks off**: skin, deformity, both pulses, 10 g monofilament.", "Check teeth, skin folds, liver and signs of Cushing syndrome or acromegaly."] },
        { title: "Investigations", points: ["FPG, HbA1c, CBC, eGFR, **urine ACR**, lipids, AST, ALT and urine routine.", "ECG over 40, or with hypertension or symptoms.", "ACR 30 mg/g or more: confirm in **2 of 3 samples** over 3-6 months.", "**FIB-4 1.3 or more** needs elastography or ELF.", "TSH, C-peptide and antibodies only when indicated."] },
        { title: "Treatment - first line", points: ["**Survival skills first**, three messages, teach-back.", "150 minutes of exercise a week and 5-7% weight loss.", "**Metformin 500 mg** with food, raised weekly to 1 g twice daily.", "Heart failure, ASCVD or CKD: early **SGLT2 inhibitor or GLP-1 agonist**.", "Atorvastatin 10-20 mg from age 40; **40-80 mg with ASCVD**.", "**Two BP drugs** at 140/90 mmHg or more."] },
        { title: "Treatment - next steps", points: ["HbA1c **below 7%**, BP **below 130/80**, LDL **below 70**, or 55 with ASCVD.", "Two glucose drugs if HbA1c is 1.5% or more above goal.", "**Insulin** if catabolic, HbA1c over 10% or glucose 300 or more.", "Aspirin only for established **ASCVD**."] },
        { title: "Special groups", points: ["**Pregnancy**: insulin; stop statin, ARB and SGLT2 inhibitor.", "**Older adults**: check function and memory; avoid glibenclamide.", "**CKD**: metformin 1 g a day at eGFR 30-44, stop below 30.", "**Vaccines**: influenza yearly, PCV20, hepatitis B, Td, zoster from 50."] },
        { title: "Complications and red flags", points: ["Admit for **ketones, vomiting, drowsiness, sepsis or an infected foot**.", "Sudden visual loss needs a **same-day eye referral**.", "Refer eGFR below 30, ACR over 300, or goals missed on 3 drugs."] },
        { title: "Referral and follow-up", points: ["Review at **2 weeks, 6 weeks and 3 months**, then every 3-6 months.", "Yearly: eyes, ACR, eGFR, feet, nerves, lipids, mood and teeth.", "Eyes every **2 years** if no retinopathy and glucose is in range.", "Register on the **NP-NCD portal** for recall and free drugs."] },
      ],
      tables: [
        {
          heading: "Drugs at the first visit",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Metformin", "500 mg oral daily, up to 1 g BD", "Long term", "Diarrhoea, low B12; stop eGFR below 30"],
            ["Dapagliflozin / empagliflozin", "10 mg oral daily", "Long term", "Thrush, ketoacidosis; stop when unwell"],
            ["Glimepiride", "1 mg oral before breakfast", "Long term", "Hypoglycaemia"],
            ["Basal insulin", "10 units SC at night", "Up 2 units every 3 days", "Hypoglycaemia"],
            ["Atorvastatin", "10-20 mg oral; 40-80 mg in ASCVD", "Long term", "Myalgia; not in pregnancy"],
            ["Telmisartan", "40 mg oral daily", "Long term", "Potassium; not in pregnancy"],
          ],
        },
        {
          heading: "Screening calendar",
          columns: ["Organ", "Test", "How often"],
          rows: [["Eye", "Dilated fundus", "Diagnosis, then 1-2 yearly"], ["Kidney", "ACR and eGFR", "Yearly; 1-4 times in CKD"], ["Foot", "Monofilament and pulses", "Yearly; more often if at risk"], ["Lipids", "Lipid profile", "6-12 monthly"], ["Liver", "FIB-4", "1-2 yearly"], ["Mind", "PHQ-2, distress", "Yearly"]],
        },
        {
          heading: "Which type?",
          columns: ["Type", "Clue", "Test"],
          rows: [["Type 2", "Overweight, slow onset", "HbA1c"], ["Type 1", "Lean, ketones", "C-peptide, GAD"], ["Pancreatic", "Pain, steatorrhoea", "Ultrasound or CT"], ["Steroid or stress", "Drug or illness", "Re-test later"]],
        },
      ],
      remember: ["**Seven Cs**: Confirm, Classify, Complications, Comorbidity, Counsel, Commence, Calendar.", "**ABCSS**: HbA1c, BP, Cholesterol, Smoking, Salt and steps.", "**Type 2 now, type 1 at five** for screening.", "**ACR, not dipstick.**", "**Shoes off, every year.**", "**Three messages, teach-back.**", "**No date, no care.**"],
    },
  },
  "endocrine-levothyroxine-practice": {
    checked: "2026-12",
    updated: [
      "ETA 2025: levothyroxine alone preferred; 60 minutes before breakfast or bedtime 3 hours after food; keep the same preparation",
      "ETA 2025: need above 1.5-1.7 mcg/kg/day (1.8-2.0 after thyroidectomy) should prompt an adherence and absorption work-up",
      "BTA/SfE 2023: optimise levothyroxine for 3-6 months before a specialist trial of liothyronine",
    ],
    master: {
      heading: "Levothyroxine on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Drug", "Synthetic T4; half-life 7 days; converted to T3"],
        ["Healthy adult", "1.6 mcg/kg/day at once; 60 kg = about 100 mcg"],
        ["Elderly / heart disease", "25 mcg / 12.5-25 mcg; up 12.5-25 mcg every 4-8 weeks"],
        ["Timing", "Fasting with water, 60 minutes before breakfast or bedtime 3 hours after food"],
        ["4-hour gap", "Calcium, iron, antacids, sucralfate, resins"],
        ["Raise need", "PPI, rifampicin, anticonvulsants, oral oestrogen, pregnancy, malabsorption"],
        ["Monitoring", "TSH 6-8 weeks after change, then yearly; free T4 in central disease"],
        ["High TSH", "Adherence, timing, drugs, gut disease, need, assay; then absorption test"],
        ["Normal TSH, symptoms", "Anaemia, B12, sleep apnoea, depression, coeliac, Addison"],
        ["T3", "Specialist trial only; no consistent benefit; not in pregnancy or heart disease"],
        ["Pregnancy", "Raise 25-30% at first positive test"],
        ["Excess", "AF, angina, bone loss"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "High TSH on levothyroxine",
        steps: [
          { label: "Repeat TSH with free T4", detail: "High TSH with high free T4 suggests catch-up tablets", tone: "decision" },
          { label: "Ask about missed tablets and timing", detail: "Demonstration, tablet count" },
          { label: "Check other drugs", detail: "Calcium, iron, PPI, rifampicin, anticonvulsants, oestrogen" },
          { label: "Correct intake for 6-8 weeks", detail: "Same dose; supervise if needed" },
          { label: "Still high: look at the gut and kidney", detail: "tTG-IgA, H. pylori, CBC, urine protein" },
          { label: "Absorption test, 1000 mcg supervised", detail: "Not in heart disease; free T4 rise means intake problem", tone: "warn" },
          { label: "Adjust dose or refer", detail: "TSH again in 6-8 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Starting in an older patient with heart disease",
        steps: [
          { label: "ECG, confirm diagnosis, exclude low cortisol", detail: "Optimise cardiac drugs" },
          { label: "Levothyroxine 12.5-25 mcg daily", detail: "Fasting" },
          { label: "Raise 12.5-25 mcg every 6-8 weeks", detail: "Ask about angina and palpitations", tone: "decision" },
          { label: "Angina or AF", detail: "Go back a step, ECG, cardiology", tone: "warn" },
          { label: "Stable in upper part of TSH range", detail: "Yearly TSH", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Still unwell on levothyroxine",
        root: "Check TSH",
        arms: [
          { label: "TSH high", tone: "decision", steps: ["Missed or wrongly taken", "Drug interaction", "Malabsorption or greater need"] },
          { label: "TSH normal", tone: "neutral", steps: ["Anaemia, B12, sleep apnoea", "Depression, menopause", "Specialist T3 trial last"] },
          { label: "TSH low", tone: "warn", steps: ["Lower by 12.5-25 mcg", "ECG if older", "Low free T4: pituitary disease"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Levothyroxine is **synthetic T4**, converted to T3 in the tissues.", "**Half-life 7 days**, so steady state takes 5-6 weeks.", "About **70-80%** is absorbed when fasting, mainly in the small bowel.", "Tablets need **stomach acid** to dissolve."] },
        { title: "Classification that matters", points: ["Healthy adult: **1.6 mcg/kg/day**, full dose at once.", "Elderly: **25 mcg**; heart disease: **12.5-25 mcg**.", "Treated subclinical disease: 25-50 mcg.", "After total thyroidectomy: **1.6-1.8 mcg/kg/day**.", "Obese: dose on **lean weight**."] },
        { title: "Causes and risk factors", points: ["Commonest cause of high TSH on treatment: **missed tablets**.", "**Bind it**: calcium, iron, antacids, sucralfate, cholestyramine.", "**Less acid**: PPI, atrophic gastritis, H. pylori.", "**Faster clearance**: rifampicin, phenytoin, carbamazepine.", "**More need**: pregnancy, oral oestrogen, nephrotic syndrome.", "**Gut**: coeliac disease and bariatric surgery."] },
        { title: "Clinical features", points: ["Too little: slow pulse, dry skin, **delayed ankle relaxation**.", "Too much: palpitations, tremor, insomnia, weight loss and **AF**.", "Normal TSH with symptoms: ask about sleep, mood, periods and pain."] },
        { title: "Investigations", points: ["**TSH 6-8 weeks** after any change, then yearly.", "Draw blood **before the tablet**; stop biotin for 2 days.", "High TSH with normal or high free T4: **tablets taken just before the test**.", "Need above 1.7 mcg/kg: check adherence, then tTG-IgA and H. pylori.", "Last step: **1000 mcg absorption test**, not in heart disease."] },
        { title: "Treatment - first line", points: ["Fasting with water, **60 minutes before breakfast** or at bedtime 3 hours after food.", "Calcium and iron **4 hours apart**.", "Spacing does not fix a **PPI**; recheck TSH and adjust the dose.", "Keep the **same preparation**; recheck TSH if it changes.", "Change dose by **12.5-25 mcg** steps."] },
        { title: "Treatment - next steps", points: ["Correct intake for 6-8 weeks **before raising the dose**.", "Non-adherent, no heart disease: **supervised weekly dose**, about 7 times daily.", "Normal TSH with symptoms: treat anaemia, sleep apnoea or depression.", "**T3 add-on**: specialist trial only; stop at 3-6 months without benefit."] },
        { title: "Special groups", points: ["**Pregnancy**: raise 25-30% at once; TSH every 4 weeks.", "**Central disease**: cortisol first; follow free T4, not TSH.", "**Older adults**: accept TSH in the upper part of the range.", "**Nil by mouth**: can miss 5-7 days; then IV at 75% of oral dose."] },
        { title: "Complications and red flags", points: ["Chest pain or new AF: lower the dose and do an **ECG today**.", "Collapse after starting: **adrenal crisis**, hydrocortisone 100 mg IV.", "Suppressed TSH causes **AF, bone loss and fracture**.", "Never use it for **weight loss** in euthyroid people."] },
        { title: "Latest updates", points: ["**ETA 2025** prefers levothyroxine alone and TSH within the reference range.", "**ETA 2025**: raloxifene 12 hours apart.", "**BTA/SfE 2023**: optimise for 3-6 months before any T3 trial."] },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Levothyroxine, adult", "1.6 mcg/kg oral daily, fasting", "Usually lifelong", "AF, bone loss if excessive"],
            ["Levothyroxine, heart disease", "12.5-25 mcg oral daily", "Up every 6-8 weeks", "Angina"],
            ["Levothyroxine, weekly", "About 7 daily doses once a week", "Supervised", "Not in heart disease"],
            ["Levothyroxine IV", "75% of oral dose", "Until oral route returns", "ECG monitoring"],
            ["Liothyronine", "2.5-5 mcg oral OD-BD with less LT4", "Trial 3-6 months", "Tachycardia; not in pregnancy"],
          ],
        },
        {
          heading: "Reading results on treatment",
          columns: ["TSH", "Free T4", "Meaning"],
          rows: [["High", "Low", "Too little taken or absorbed"], ["High", "Normal or high", "Recent catch-up tablets"], ["Low", "High", "Too much"], ["Low or normal", "Low", "Pituitary disease"]],
        },
        {
          heading: "Interactions",
          columns: ["Agent", "Problem", "Action"],
          rows: [["Calcium, iron", "Binding", "4 hours apart"], ["Raloxifene", "Less absorption", "12 hours apart or avoid"], ["PPI", "Less acid", "Recheck and adjust"], ["Rifampicin", "Faster clearance", "Raise by TSH"], ["Warfarin", "INR rises", "INR every 1-2 weeks"]],
        },
      ],
      remember: ["**60 kg takes 100 mcg.**", "**Ask before you add.**", "**Four hours for calcium and iron.**", "**Six weeks, not two.**", "**Cortisol before thyroxine.**", "**Two extra tablets a week** in pregnancy.", "**Old heart: start low, go slow.**"],
    },
  },
};

export default revision;
