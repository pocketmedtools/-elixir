import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"endocrine-metformin-practice": {
    checked: "2026-12",
    updated: [
      "ADA Standards of Care 2026: B12 monitoring or supplementation with metformin; preventive metformin considered with PI3K-alpha inhibitors or high-dose steroids",
      "MHRA 2022: B12 reduction is a common effect; test symptomatic patients and consider monitoring those at risk",
      "FDA 2016 (still the US label rule): eGFR-based limits and 48-hour contrast hold",
    ],
    master: {
      heading: "Metformin in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Biguanide; lowers hepatic glucose output; HbA1c fall 1-1.5%"],
        ["Start", "500 mg once daily with the main meal"],
        ["Titrate", "Add 500 mg every 1-2 weeks to 1 g twice daily"],
        ["XR", "Evening meal, swallow whole, maximum 2 g; for tolerance"],
        ["eGFR", "45 or more full; 30-44 maximum 1 g, do not start; below 30 stop"],
        ["GI upset", "Food, step back, slow rise, XR, lower dose plus second drug"],
        ["B12", "Check with neuropathy, anaemia, long use, high dose, vegetarian diet"],
        ["Contrast", "US: hold at eGFR 30-60 or intra-arterial. ESUR: continue IV if above 30, no AKI"],
        ["Lactic acidosis", "Lactate above 5, pH below 7.35; stop, resuscitate, dialyse if severe"],
        ["Sick day", "Stop with vomiting, diarrhoea or fever; restart after 24-48 hours of eating"],
        ["Other uses", "Prediabetes, PCOS, antipsychotic weight gain, steroid or alpelisib risk"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Before and during metformin",
        steps: [
          { label: "Check eGFR, ALT, alcohol, B12 risk" },
          { label: "Is eGFR below 30 or patient acutely ill?", detail: "Yes: do not give", tone: "decision" },
          { label: "Is eGFR 30-44?", detail: "Do not start; established user maximum 1 g a day", tone: "warn" },
          { label: "Start 500 mg with main meal", detail: "Add 500 mg every 1-2 weeks" },
          { label: "Reach 1 g twice daily", detail: "HbA1c at 3 months; add second drug if above target", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Steps for gastrointestinal intolerance",
        steps: [
          { label: "Check food timing and duplicate brands" },
          { label: "Return to last tolerated dose", detail: "Hold 2-4 weeks, then rise slowly" },
          { label: "Switch to XR", detail: "Same daily dose with evening meal" },
          { label: "Accept a lower dose and add another class", tone: "good" },
          { label: "Weight loss, blood or late onset", detail: "Drug holiday and look for another cause", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Sick patient on metformin with acidosis",
        root: "High anion gap: check lactate and ketones",
        arms: [
          { label: "Lactate high, ketones low", tone: "warn", steps: ["Stop metformin", "Treat shock and sepsis", "Dialysis if pH 7.0-7.1 or less or lactate 15-20 or more"] },
          { label: "Ketones high", tone: "decision", steps: ["DKA or euglycaemic DKA", "Insulin, fluid, potassium", "Dextrose early if glucose is low"] },
          { label: "Both normal", steps: ["Think uraemia or toxins", "Check creatinine and exposure history"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Metformin is a **biguanide** and the usual first tablet in type 2 diabetes.", "It lowers HbA1c by about **1-1.5%**.", "It does not cause **hypoglycaemia** alone and is weight neutral.", "Heart failure, CKD or ASCVD needs an organ-protective drug as well."] },
        { title: "Pathophysiology", points: ["It inhibits **mitochondrial complex I** and activates AMPK, so the liver makes less glucose.", "It is **not metabolised**; the kidney removes it unchanged.", "It blocks **ileal B12 uptake**.", "Lactate builds up when AKI, shock or hypoxia is added."] },
        { title: "Investigations", points: ["Check **eGFR**, HbA1c and ALT before starting.", "Repeat eGFR yearly, or **3-6 monthly** if below 60 or elderly.", "B12 under **200 pg/mL** is deficient; 200-300 is borderline.", "A normal MCV does **not** exclude B12 deficiency."] },
        { title: "Treatment - first line", points: ["Start **500 mg once daily** with the main meal.", "Add 500 mg every 1-2 weeks to **1 g twice daily**.", "Most benefit is reached by 1.5-2 g a day.", "**XR** goes with the evening meal and is swallowed whole.", "A ghost tablet in stool is harmless."] },
        { title: "Treatment - next steps", points: ["For GI upset: food, lower dose, slow rise, then **XR**.", "Late diarrhoea: try a **2-week drug holiday** and look for other causes.", "If HbA1c is high at 3 months, **add a second drug**.", "Neurological B12 deficiency: **1000 mcg IM on alternate days** for about 2 weeks, then space out."] },
        { title: "Inpatient / emergency care", points: ["Suspect lactic acidosis with **vomiting, drowsiness and deep breathing**.", "Definition: lactate **above 5 mmol/L** and pH **below 7.35**.", "Stop the drug, resuscitate and treat the cause.", "**Haemodialysis** for severe acidosis, shock or renal failure.", "Bicarbonate is only a bridge."] },
        { title: "Special groups", points: ["eGFR 30-44: maximum **1 g a day**; below 30 **stop**.", "Contrast: US label holds at eGFR **30-60** or with intra-arterial contrast.", "Pregnancy: insulin is standard; **46.3%** on metformin in MiG needed added insulin.", "Dolutegravir: limit metformin to about **1 g a day**.", "Ramadan: larger dose at **iftar**."] },
        { title: "Referral and follow-up", points: ["Teach the **sick-day rule**: stop when vomiting, restart after 24-48 hours of eating.", "Tell patients that metformin **does not damage kidneys**.", "Refer for eGFR below 30, ketosis, pregnancy or worsening neuropathy."] },
        { title: "Latest updates", points: ["ADA 2026: **monitor or supplement B12** with metformin.", "ADA 2026: consider metformin before **PI3K-alpha inhibitors** or high-dose steroids in high-risk people.", "MHRA 2022: low B12 is a **common** side effect."] },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Metformin IR", "500 mg once daily to 1 g twice daily, oral with food", "Long term", "GI upset, low B12; stop at eGFR below 30"],
            ["Metformin XR", "500 mg to 2 g with evening meal, oral", "Long term", "Swallow whole; same renal limits"],
            ["Vitamin B12", "1000 mcg IM on alternate days", "About 2 weeks, then weekly, then 1-3 monthly", "Do not give folate alone"],
          ],
        },
        {
          heading: "eGFR and dose",
          columns: ["eGFR", "Action"],
          rows: [["45 or more", "Full dose; closer checks at 45-59"], ["30-44", "Do not start; maximum 1 g"], ["Below 30 or AKI", "Stop"]],
        },
        {
          heading: "Three acidoses",
          columns: ["Feature", "Metformin lactic acidosis", "DKA", "Euglycaemic DKA"],
          rows: [["Glucose", "Any", "Usually above 200", "Below 200"], ["Ketones", "Low", "High", "High"], ["Lactate", "Above 5", "Mild or normal", "Near normal"], ["Trigger", "AKI, shock", "Missed insulin", "SGLT2 inhibitor, fasting"]],
        },
      ],
      remember: [
        "**45 look, 30 stop.**",
        "**Start low, go slow, give with food.**",
        "**Sick day = skip day.**",
        "XR improves **tolerance, not potency**.",
        "Numb feet on metformin: **check B12**.",
        "Calculate **eGFR**, not creatinine alone.",
        "Lactic acidosis needs a **second hit**.",
      ],
    },
  },
};

export default revision;
