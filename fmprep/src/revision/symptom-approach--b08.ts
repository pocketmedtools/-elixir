import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"symptom-approach-abnormal-lab-results": {
    checked: "2026-10",
    updated: [
      "ACC scientific statement 2025: broad hs-CRP testing advised; 2 mg/L or more marks higher cardiovascular risk",
      "EAN 2024: investigate persistent CK above 1.5 times the upper limit",
      "UKKA hyperkalaemia guideline updated July 2026: urgent action at potassium 6.5 mmol/L or more, or ECG change",
      "KDIGO 2024: confirm surprising eGFR with cystatin C where available",
    ],
    master: {
      heading: "Abnormal lab result on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Principle", "Danger first, then error, then repeat, then investigate selectively"],
        ["Statistics", "95% range: 1 in 20 healthy people abnormal; 20 tests give 64% chance of one abnormal"],
        ["Five S", "Sample, Setting, Substance, Statistics, Sickness"],
        ["ESR", "Fibrinogen and globulins; rises in 1-2 days, falls in weeks; men age/2, women (age+10)/2"],
        ["CRP", "IL-6 driven; rises 4-6 h, peaks 36-50 h, half-life 19 h; over 100 mg/L favours bacteria"],
        ["Yield", "15% of raised markers have relevant disease; normal markers miss over half of cancers"],
        ["ESR over 100", "TB, myeloma, sepsis, vasculitis, renal disease, cancer"],
        ["Tier 1 tests", "CBC with smear, creatinine, LFT, protein, calcium, HbA1c, urine, chest X-ray"],
        ["Tier 2 tests", "Electrophoresis and light chains, NAAT, HIV, anti-CCP, ultrasound - by clue"],
        ["Critical values", "K 6.5+, Na under 120, Ca over 14, glucose under 54, Hb under 7, platelets under 20,000"],
        ["Do not", "Give antibiotics, steroids or anti-TB drugs for a number; order tumour markers for reassurance"],
        ["Follow-up", "CRP 2-4 weeks, ESR 4-6 weeks, TSH 2-3 months, new creatinine within 2 weeks"],
      ],
    },
    flows: [
      { kind: "flow", heading: "Any unexpected lab result", steps: [
        { label: "Is it a critical value?", detail: "K 6.5+, Na under 120, Ca over 14 mg/dL, blasts: call and admit today", tone: "warn" },
        { label: "Is the sample reliable?", detail: "Haemolysis, clumping, wrong tube, wrong unit", tone: "decision" },
        { label: "Is there a simple reason?", detail: "Drugs, exercise, pregnancy, age, recent infection" },
        { label: "Symptoms, signs or two related tests abnormal?", detail: "Investigate now, by clue", tone: "decision" },
        { label: "Well, mild and isolated", detail: "Repeat on a fixed date; no treatment" },
        { label: "Normal on repeat", detail: "Stop testing and record the advice", tone: "good" },
      ] },
      { kind: "ladder", heading: "Raised ESR or CRP: how far to go", steps: [
        { label: "Mild and well", detail: "Examine; repeat in 4-6 weeks" },
        { label: "Persistent, or ESR over 50 / CRP over 20", detail: "CBC, creatinine, LFT, protein, calcium, HbA1c, urine, chest X-ray" },
        { label: "Clue present", detail: "NAAT, HIV, electrophoresis, anti-CCP, ultrasound", tone: "decision" },
        { label: "ESR over 100 or red flag", detail: "Complete work-up within days; refer", tone: "warn" },
        { label: "Over 50 with headache, jaw pain or visual loss", detail: "Prednisolone 40-60 mg today; same-day referral", tone: "warn" },
      ] },
      { kind: "compare", heading: "ESR and CRP mismatch", columns: ["Pattern", "Think of"], rows: [
        ["Both high", "Infection, vasculitis, polymyalgia, cancer, RA, IBD"],
        ["CRP high, ESR normal", "Very early infection, recent MI or surgery, polycythaemia"],
        ["ESR high, CRP normal", "Anaemia, age, pregnancy, CKD, SLE, myeloma"],
        ["Both normal", "Does not exclude cancer, TB or giant cell arteritis"],
      ] },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "A **reference range** covers 95% of healthy people, so 1 in 20 is outside it.",
          "**Twenty tests** give a 64% chance of at least one abnormal result.",
          "**85% of raised CRP or ESR** in general practice are false alarms.",
          "A normal marker **misses more than half of cancers**.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Five S**: Sample, Setting, Substance, Statistics, Sickness.",
          "**Haemolysis** falsely raises potassium, AST, LDH and phosphate.",
          "**ESR rises** with age, anaemia, pregnancy, CKD, obesity and paraprotein.",
          "**ESR falls** with polycythaemia, sickle cells and low fibrinogen.",
          "**CRP rises** mildly with obesity and smoking.",
        ] },
        { title: "Pathophysiology", points: [
          "**IL-6** makes the liver produce CRP, fibrinogen and ferritin.",
          "**CRP** rises in 4-6 hours, peaks at 36-50 hours and halves in 19 hours.",
          "**ESR** rises over 1-2 days and takes weeks to fall.",
          "**SLE**: ESR high, CRP near normal; high CRP suggests infection.",
        ] },
        { title: "Classification that matters", points: [
          "ESR upper limit: men **age/2**; women **(age + 10)/2**.",
          "CRP **10-40** mild, **40-100** moderate, **over 100 mg/L** probably bacterial.",
          "Check the unit: **1 mg/dL is 10 mg/L**.",
          "**hs-CRP** 2 mg/L or more marks higher heart risk.",
          "**ESR over 100** nearly always has a cause.",
        ] },
        { title: "Clinical features", points: [
          "Ask **why the test was done**, then fever, sweats and weight loss.",
          "Ask **TB contact**, drugs, alcohol, exercise and herbal remedies.",
          "Examine nodes, liver, spleen, spine, joints, chest and mouth.",
          "Over 50 years, feel the **temporal arteries**.",
        ] },
        { title: "Investigations", points: [
          "**Tier 1**: CBC, creatinine, LFT, protein, calcium, HbA1c, urine, chest X-ray.",
          "**Myeloma clue**: bone pain, anaemia, high protein. Do electrophoresis with light chains.",
          "**ESR never diagnoses TB**; send a NAAT.",
          "**No tumour markers or ANA** without a clinical reason.",
          "**Raised ALT**: hepatitis B and C, ultrasound, FIB-4.",
        ] },
        { title: "Treatment - first line", points: [
          "**No drug for a number**: no antibiotic, steroid or anti-TB trial.",
          "**Repeat** ESR in 4-6 weeks if the patient is well.",
          "**Polymyalgia**: prednisolone 12.5-25 mg daily.",
          "**Giant cell arteritis**: prednisolone 40-60 mg today.",
          "**Explain, record and give a date** for review.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "**Potassium 6.5 or more**: ECG, calcium gluconate 10% 30 mL IV, insulin 10 units with glucose 25 g.",
          "**Severe symptomatic low sodium**: 3% saline 150 mL over 20 minutes.",
          "**Calcium over 14 mg/dL**: IV saline, then zoledronic acid 4 mg.",
          "**CRP not halved by day 3-4**: wrong drug, wrong diagnosis or pus.",
        ] },
        { title: "Special groups", points: [
          "**Pregnancy**: ESR 40-70 can be normal; CRP remains useful.",
          "**Children**: high ALP and lymphocytes are normal.",
          "**CKD**: ESR is often high without infection.",
          "**Diabetic foot**: ESR over 70 suggests osteomyelitis.",
          "**Tocilizumab** hides the CRP rise.",
        ] },
        { title: "Referral and follow-up", points: [
          "Refer for **weight loss, blasts, two low cell lines, myeloma or organ damage**.",
          "**Platelets over 450,000**: exclude iron deficiency, then think of cancer.",
          "**MGUS** progresses at about 1% a year; follow for life.",
          "**Two normal repeats**: stop.",
        ] },
      ],
      tables: [
        { heading: "Drugs", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
          ["Prednisolone (polymyalgia)", "12.5-25 mg oral daily", "Taper over about 12 months", "Glucose, bone loss, infection"],
          ["Prednisolone (GCA)", "40-60 mg oral daily", "Slow taper after control", "Bone protection needed"],
          ["Ferrous sulfate", "200 mg oral daily or alternate days", "3 months after Hb corrects", "Constipation"],
          ["Calcium gluconate 10%", "30 mL IV over about 10 minutes", "Repeat by ECG", "Extravasation"],
          ["Zoledronic acid", "4 mg IV over 15 minutes", "Single dose", "Kidney injury, low calcium"],
        ] },
        { heading: "Result and next step", columns: ["Result", "Think", "Do"], rows: [
          ["High platelets", "Iron deficiency, cancer", "Ferritin, examine, repeat"],
          ["Low platelets, well", "Clumping", "Smear, citrate sample"],
          ["High ALP", "Liver or bone", "GGT"],
          ["High calcium", "Parathyroid or cancer", "Albumin, PTH"],
          ["High CK", "Exercise, statin, thyroid", "Rest 7 days, repeat, TSH"],
          ["High bilirubin alone", "Gilbert syndrome", "Direct fraction, reticulocytes"],
        ] },
        { heading: "ESR or CRP?", columns: ["Point", "ESR", "CRP"], rows: [
          ["Speed", "Days to weeks", "Hours"],
          ["Affected by anaemia and age", "Yes", "Little"],
          ["Best for", "GCA, polymyalgia, myeloma clue", "Acute infection, response"],
        ] },
      ],
      remember: [
        "**Five S**: Sample, Setting, Substance, Statistics, Sickness.",
        "**CRP runs in hours, ESR walks in weeks**.",
        "**Men age/2, women (age + 10)/2**.",
        "**ESR over 100**: TB, tumour (myeloma), temporal arteritis, toxic kidney.",
        "**High ESR, normal CRP**: anaemia, SLE, CKD, myeloma, pregnancy.",
        "**Treat the patient, not the paper**, but phone for the potassium.",
        "**Never order a test** you will not act on.",
      ],
    },
  },
};

export default revision;
