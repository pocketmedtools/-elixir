import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "endocrine-diabetes-remission": {
    checked: "2026-12",
    updated: [
      "ADA Standards of Care 2027: initial weight loss goal of 5-7%, more benefit at 10% or more, and no supplements for weight loss (from press summaries).",
      "DiRECT 5-year results (2024): remission 13% against 5%; only 26% of 2-year remitters stayed in remission.",
      "ARMMS-T2D (2024): remission after surgery 18.2% at 7 years and 12.7% at 12 years.",
      "ADA/EASD consensus (2021): one definition, HbA1c below 6.5% at least 3 months after stopping drugs.",
    ],
    master: {
      heading: "Diabetes remission on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "HbA1c below 6.5% at least 3 months after stopping all glucose-lowering drugs; not a cure"],
        ["Mechanism", "Twin cycle: fat leaves liver (about 1 week), then beta-cell response returns (about 8 weeks)"],
        ["Best candidate", "Under 6 years of diabetes, BMI 25 or more, no insulin, motivated"],
        ["Exclude", "Type 1, LADA, pancreatic diabetes, pregnancy, eating disorder, recent heart attack, advanced CKD, frailty"],
        ["DiRECT", "46% at 1 year, 36% at 2 years, 13% at 5 years; 86% if 15 kg or more lost"],
        ["DIADEM-I", "Age 18-50, 3 years or less of diabetes: 61% against 12%"],
        ["Surgery", "18.2% against 6.2% at 7 years; anaemia and fractures more common"],
        ["Diet plan", "About 850 kcal formula for 12 weeks (up to 20), food return 2-8 weeks, lifelong maintenance"],
        ["Indian option", "Supervised 1,000-1,200 kcal: dal, paneer or egg, vegetables, 1 phulka a meal"],
        ["Drugs on day 1", "Stop sulfonylurea and SGLT2 inhibitor; cut BP drugs; continue statin"],
        ["Follow-up", "HbA1c at least yearly with eye, kidney and foot checks for life"],
        ["Relapse", "HbA1c 6.5% or more: restart metformin and offer another attempt"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Can this patient try for remission?",
        steps: [
          { label: "Is it truly type 2?", detail: "Lean, young or past ketosis: GAD antibody and C-peptide first", tone: "decision" },
          { label: "Any reason not to diet hard?", detail: "Pregnancy, eating disorder, recent heart attack or stroke, eGFR under 30, frailty", tone: "warn" },
          { label: "Estimate the chance", detail: "Best if under 6 years, no insulin, BMI 25 or more", tone: "decision" },
          { label: "Baseline tests and drug changes", detail: "HbA1c, creatinine, ALT, urine albumin, eye check, standing BP" },
          { label: "Lose 10-15 kg over 12-20 weeks", detail: "Weekly weight, BP and home glucose" },
          { label: "HbA1c 3 months after the last drug", detail: "Below 6.5%: record remission with the date", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "The remission plan, phase by phase",
        steps: [
          { label: "Day 1: change drugs", detail: "Stop sulfonylurea and SGLT2 inhibitor; reduce BP drugs; keep statin", tone: "warn" },
          { label: "Weeks 1-12 (up to 20): low calorie", detail: "About 850 kcal formula, or supervised 1,000-1,200 kcal Indian food" },
          { label: "Next 2-8 weeks: food returns", detail: "One measured meal at a time" },
          { label: "Maintenance for life", detail: "Weekly weight, 150 minutes of activity, strength work", tone: "good" },
          { label: "Rescue at 2-3 kg regain", detail: "2-4 weeks of partial meal replacement", tone: "decision" },
          { label: "Relapse: HbA1c 6.5% or more", detail: "Restart metformin 500 mg, offer another attempt", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Remission, control or look-alike",
        columns: ["Point", "True remission", "Control on drugs", "Type 1 honeymoon"],
        rows: [
          ["Drugs", "None for 3 months", "Metformin or others", "Small insulin dose"],
          ["Body type", "Has lost 10-15 kg", "Any", "Young or lean"],
          ["HbA1c", "Below 6.5%", "May be below 6.5%", "Near normal for months"],
          ["Key test", "HbA1c off drugs", "Drug history", "GAD antibody, C-peptide"],
          ["Action", "Yearly review", "Continue, or trial of stopping", "Never stop insulin"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Remission**: HbA1c below 6.5% at least **3 months after stopping all** glucose-lowering drugs.",
            "It is **not a cure**; the tendency to diabetes stays.",
            "HbA1c 6% on metformin is **good control**, not remission.",
            "Use fasting glucose **below 126 mg/dL** if HbA1c is unreliable.",
            "**South Asians can remit too**: 43% in the small STANDby trial.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Twin cycle**: extra calories put fat in the liver, then in the pancreas.",
            "Liver fat and fasting glucose fall within about **7 days** of strict dieting.",
            "First-phase insulin returns over about **8 weeks**.",
            "**Personal fat threshold** explains diabetes at a normal BMI.",
            "After about 10 years many beta cells are lost, so success is less likely.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Good chance**: under 6 years, no insulin, BMI 25 or more, motivated.",
            "**Lower chance**: over 10 years, on insulin, low C-peptide.",
            "**Wrong patient**: type 1, LADA, pancreatic diabetes, MODY.",
            "**No strict diet** in pregnancy, eating disorder, recent heart attack, advanced CKD or frailty.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Before**: HbA1c, creatinine, electrolytes, ALT, lipids, haemoglobin, urine albumin and eye check.",
            "**GAD antibody and C-peptide** if lean, young or past ketosis.",
            "**During**: home glucose, weekly weight and BP.",
            "**To confirm**: HbA1c no sooner than 3 months after the last drug.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Target **10-15 kg**, or about 15% of body weight.",
            "**Phase 1**: about 850 kcal/day formula for 12 weeks, up to 20.",
            "**Indian home option**: supervised 1,000-1,200 kcal with dal, paneer or egg, and vegetables.",
            "**Phase 2**: bring food back over 2-8 weeks.",
            "**Phase 3**: weekly weight, 150 minutes of activity and strength training.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Stop **sulfonylurea** (hypoglycaemia) and **SGLT2 inhibitor** (ketoacidosis) on day 1.",
            "Reduce BP drugs; DiRECT restarted them above **165 systolic early, 140 later**.",
            "**Continue the statin**, and drugs for heart failure, angina or albuminuria.",
            "**Surgery**: remission 18.2% at 7 years, against 6.2% with medical care.",
            "Normal HbA1c on tirzepatide or semaglutide is **control**, not remission.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Lean Indian**: exclude LADA first, then aim for 5-10% loss.",
            "**Over 65**: slow loss, enough protein and strength work.",
            "**Pregnancy**: no strict diet; test early if in past remission.",
            "**Under 40**: most to gain, so offer it early.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Vomiting or drowsiness**: check ketones even if glucose is near normal.",
            "**Fainting**: check standing BP and stop the diuretic.",
            "**Right upper abdominal pain**: gallstones from rapid loss.",
            "**Unplanned weight loss with falling glucose**: look for cancer, TB or CKD.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "HbA1c every 3-6 months in year 1, then **at least yearly**.",
            "**Eye, kidney and foot checks every year** for life.",
            "Only **26%** of people in remission at 2 years were still so at 5 years.",
            "Regain of **2-3 kg** needs a rescue diet at once.",
            "HbA1c **6.5% or more** is relapse: restart metformin.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ADA 2027**: first aim for 5-7% loss; 10% or more brings greater benefit.",
            "**ADA 2027**: supplements are not recommended for weight loss.",
            "**DiRECT 5-year (2024)**: 13% against 5% in remission.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs when a low-calorie plan starts",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Metformin", "500-1000 mg twice daily, oral", "Stop day 1 of formula diet, or when HbA1c is below 6.5%", "Nausea, low B12; not below eGFR 30"],
            ["Glimepiride", "1-4 mg once daily, oral", "Stop on day 1", "Hypoglycaemia"],
            ["Dapagliflozin", "10 mg once daily, oral", "Stop before very-low-calorie diet", "Ketoacidosis with near-normal glucose"],
            ["Basal insulin", "SC, individual dose", "Specialist cuts by about half", "Never stop in type 1 or LADA"],
            ["BP drugs", "Usual oral dose", "Reduce or stop, thiazide first", "Falls; keep if for heart or kidney"],
            ["Atorvastatin", "10-40 mg once daily, oral", "Continue in remission", "Muscle pain; stop before pregnancy"],
          ],
        },
        {
          heading: "Weight lost and remission at 1 year (DiRECT)",
          columns: ["Weight lost", "In remission"],
          rows: [
            ["None or gained", "0%"],
            ["0-5 kg", "7%"],
            ["5-10 kg", "34%"],
            ["10-15 kg", "57%"],
            ["15 kg or more", "86%"],
          ],
        },
        {
          heading: "Trials to quote",
          columns: ["Trial", "Patients", "Remission"],
          rows: [
            ["DiRECT", "20-65 years, under 6 years of diabetes, BMI 27-45", "46%, 36% and 13% at 1, 2 and 5 years"],
            ["DIADEM-I", "18-50 years, 3 years or less", "61% against 12% at 1 year"],
            ["STANDby", "South Asians in the UK", "43% after the diet"],
            ["ARMMS-T2D", "Surgery against medical care", "18.2% against 6.2% at 7 years"],
          ],
        },
      ],
      remember: [
        "**6.5 and 3**: HbA1c below 6.5%, 3 months off drugs.",
        "**Three Es**: Early disease, Enough weight, Enduring loss.",
        "**46, 36, 13**: DiRECT remission at 1, 2 and 5 years.",
        "**15 kg gives 86%**.",
        "**Stop the two S drugs**: sulfonylurea and SGLT2 inhibitor.",
        "**Remission is not cure**: yearly eye, kidney and foot checks.",
        "**Lean patient**: antibodies before diet sheet.",
      ],
    },
  },
  "endocrine-dexa-interpretation": {
    checked: "2026-12",
    updated: [
      "ISCD 2023: required minimum report items; individual follow-up interval; TBS used with FRAX.",
      "USPSTF 2025: screen women of 65 or over and at-risk younger postmenopausal women; evidence in men insufficient.",
      "ASBMR/BHOF 2024: treatment goal of a T-score above -2.5 if the starting value is below it.",
      "NICE NG259 (July 2026): some people go straight to DXA; most need no repeat within 2 years (from a charity summary).",
    ],
    master: {
      heading: "Reading a DEXA report on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["What it measures", "Areal BMD in g/cm² at spine and hip; not bone quality or cause"],
        ["T-score", "Against young adults; postmenopausal women and men of 50 or over"],
        ["Z-score", "Against same age and sex; premenopausal women, men under 50, children"],
        ["Cut-offs", "T -1.0 or above normal; between -1.0 and -2.5 low; -2.5 or below osteoporosis; Z -2.0 or below is below expected"],
        ["Sites", "L1-L4, total hip, femoral neck: lowest one; 33% radius if needed; never Ward's area"],
        ["Falsely high", "Osteophytes, crushed vertebra, aortic calcium, metal, contrast, sclerotic metastasis"],
        ["Falsely low", "Laminectomy, lytic lesion"],
        ["Indian issue", "White reference labels more osteoporosis; Indian data label less and may miss fracture patients"],
        ["Action", "Fracture: treat now. T -2.5 or below: causes, vitamin D, drug. Low bone mass: FRAX"],
        ["Repeat", "1-2 years after starting a drug, then 2-3 years; same machine"],
        ["Real change", "More than the LSC, which is 2.77 x precision error"],
        ["Heel ultrasound", "Pre-screen only; not for diagnosis or follow-up"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Seven steps to read the report",
        steps: [
          { label: "Right person", detail: "Age, sex, menopausal status, height and weight" },
          { label: "Which machine and database?", detail: "NHANES III, maker's own or ICMR" },
          { label: "Look at the spine picture", detail: "Osteophytes, crushed vertebra, metal, contrast", tone: "warn" },
          { label: "Look at the hip picture", detail: "Straight shaft, lesser trochanter barely seen" },
          { label: "T or Z?", detail: "T after menopause or in men of 50 or over; Z before", tone: "decision" },
          { label: "Take the lowest valid site", detail: "L1-L4, total hip or femoral neck" },
          { label: "Add risk, then compare", detail: "Fractures, steroids, FRAX; change against LSC", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "What to do with the result",
        root: "DEXA result in a woman after menopause or man of 50 or over",
        arms: [
          { label: "Hip or vertebral fragility fracture", tone: "warn", steps: ["Treat at any T-score", "Exclude cancer and myeloma", "Scan is only a baseline"] },
          { label: "T -2.5 or below", tone: "warn", steps: ["Look for secondary causes", "Correct vitamin D and calcium", "Start a bone drug"] },
          { label: "T between -1.0 and -2.5", tone: "decision", steps: ["FRAX with femoral neck BMD", "Look for silent vertebral fracture", "Treat if risk is high"] },
          { label: "T -1.0 or above", tone: "good", steps: ["Bone-health advice", "Long interval before repeat"] },
        ],
      },
      {
        kind: "compare",
        heading: "Central DXA or heel ultrasound",
        columns: ["Point", "Central DXA", "Heel ultrasound"],
        rows: [
          ["Measures", "BMD in g/cm²", "Sound speed and weakening"],
          ["Site", "Spine and hip", "Calcaneus"],
          ["WHO cut-off -2.5", "Applies", "Does not apply"],
          ["Follow treatment", "Yes", "No"],
          ["Best role", "Diagnosis and monitoring", "Choosing who needs DXA"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**DXA** uses two X-ray energies to give BMD in **g/cm²**.",
            "It diagnoses osteoporosis, estimates fracture risk and follows change.",
            "It **cannot** name the cause or separate osteoporosis from osteomalacia.",
            "**T-score** compares with young adults; **Z-score** with the same age.",
            "**Low bone mass** is the preferred term for osteopenia.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Use **T** after menopause and in men of 50 or over.",
            "**-1.0 or above** normal; **between -1.0 and -2.5** low; **-2.5 or below** osteoporosis.",
            "Use **Z** in premenopausal women, men under 50 and children.",
            "**Z -2.0 or below** is below the expected range; find the cause.",
            "A hip or vertebral **fragility fracture** is osteoporosis at any T-score.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Scan** women of 65 or over, and younger postmenopausal women at raised risk.",
            "Scan after a **fragility fracture**, with long steroid use, or in bone-losing disease.",
            "Evidence for routine screening of **men** is insufficient; use judgement.",
            "**Indian issue**: white reference values label more Indians as osteoporotic.",
            "**Indian data** give fewer labels but may miss people who fracture.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Scan **both spine and hip**; use the lowest of L1-L4, total hip and femoral neck.",
            "**Never use** Ward's area, the trochanter or one vertebra.",
            "**33% radius**: hyperparathyroidism, very high weight, or unusable hip and spine.",
            "**VFA or lateral X-ray**: height loss of 4 cm or more, kyphosis or steroids.",
            "**Blood tests**: calcium, phosphate, ALP, creatinine, vitamin D, TSH, haemoglobin and ESR.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Falsely high**: osteophytes, crushed vertebra, aortic calcium, metal, contrast, calcium tablet.",
            "**Falsely low**: laminectomy or lytic lesion.",
            "**Drop a vertebra** if it differs by more than 1.0 T-score from its neighbours.",
            "**Only one vertebra left**: use the hip or forearm.",
            "Low BMD may be **osteomalacia, myeloma or hyperparathyroidism**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Fragility fracture of hip or spine**: treat now.",
            "**T -2.5 or below**: check causes, correct vitamin D, then **alendronate 70 mg weekly**.",
            "**Low bone mass**: use FRAX and treat if risk is high.",
            "**All**: calcium 1,000-1,200 mg/day in total, exercise, no tobacco, prevent falls.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Type 2 diabetes and steroids**: fractures occur at better scores than expected.",
            "**CKD**: check PTH, calcium and phosphate before any bone drug.",
            "**Hyperparathyroidism**: scan three sites.",
            "**Pregnancy**: avoid DXA.",
            "**Heel ultrasound**: pre-screen only, never diagnose or follow up with it.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Repeat **1-2 years** after starting a drug, then every 2-3 years.",
            "Use the **same machine** and compare **g/cm²**, not T-scores.",
            "**LSC = 2.77 x precision error**; a smaller change is not real.",
            "**Stable BMD on treatment is success**.",
            "**Refer**: T -3.5 or below, many vertebral fractures, unexplained low Z, eGFR under 30.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ISCD 2023**: standard minimum report, and repeat only if it changes care.",
            "**USPSTF 2025**: screen women of 65 or over; men unclear.",
            "**ASBMR/BHOF 2024**: aim for T above -2.5 if it started below.",
            "**NICE NG259 (2026)**: most need no repeat scan within 2 years.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs that follow a DEXA report",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cholecalciferol", "60,000 IU once weekly, oral", "8 weeks, then maintenance", "High calcium if overdosed"],
            ["Alendronate", "70 mg once weekly, oral, upright 30 minutes", "Review at 5 years", "Oesophagitis; avoid below eGFR 35"],
            ["Zoledronate", "5 mg IV once a year", "Review at 3 years", "Fever, low calcium; avoid below eGFR 35"],
            ["Denosumab", "60 mg SC every 6 months", "Never stop without a follow-on drug", "Low calcium, rebound fractures"],
            ["Teriparatide", "20 micrograms SC once daily", "Up to 24 months", "High calcium; avoid with bone cancer"],
          ],
        },
        {
          heading: "T-score against Z-score",
          columns: ["Point", "T-score", "Z-score"],
          rows: [
            ["Compared with", "Healthy young adults", "Same age and sex"],
            ["Used in", "After menopause, men of 50 or over", "Premenopausal women, men under 50, children"],
            ["Cut-off", "-2.5 or below", "-2.0 or below"],
            ["Meaning", "Osteoporosis", "Below expected range for age"],
            ["Next step", "Secondary causes and treatment", "Search hard for a cause"],
          ],
        },
        {
          heading: "Artefacts",
          columns: ["Finding", "BMD reads", "Do this"],
          rows: [
            ["Osteophytes", "High", "Use the hip"],
            ["Crushed vertebra", "High", "Exclude it, get a lateral view"],
            ["Aortic calcium", "High", "Use the hip"],
            ["Contrast or calcium tablet", "High", "Repeat later"],
            ["Laminectomy", "Low", "Exclude the level"],
            ["Poor hip rotation", "Unreliable", "Repeat the scan"],
          ],
        },
      ],
      remember: [
        "**T after menopause or 50, Z before**.",
        "**-2.5 for T, -2.0 for Z**.",
        "**Lowest of three**: L1-L4, total hip, femoral neck.",
        "**Too good a spine in an old person is arthritis**.",
        "**Crushed reads high, cut reads low** (laminectomy).",
        "**2.77 x precision error** is the least significant change.",
        "**Heel suggests, DXA decides, fracture overrules**.",
      ],
    },
  },
};

export default revision;
