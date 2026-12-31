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
};

export default revision;
