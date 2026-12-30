import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "endocrine-osteoporosis-men": {
    checked: "2026-12",
    updated: [
      "ESCEO 2024 - female reference database, age-dependent FRAX thresholds, treat all men with a fragility fracture.",
      "ACP 2023 - bisphosphonate first, denosumab second in men (low-certainty evidence).",
      "TRAVERSE 2024 - testosterone did not reduce fractures (hazard ratio 1.43).",
      "ASBMR/BHOF 2024 - goal-directed treatment, target T-score above -2.5.",
      "USPSTF 2025 - insufficient evidence for screening men.",
    ],
    master: {
      heading: "Osteoporosis in men in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Age 50 or over: **T-score -2.5 or below** or low-trauma **hip or vertebral fracture**; under 50: **Z-score -2.0 or below** plus cause search."],
        ["Burden", "Men have about **30% of hip fractures**; higher one-year mortality than women. Vellore men over 50: **20%** osteoporosis."],
        ["Causes", "**Secondary in 30-60%**: steroids, alcohol, hypogonadism; thyroid, parathyroid, Cushing, coeliac, myeloma, CKD, drugs."],
        ["Pathophysiology", "**Oestradiol from testosterone** restrains osteoclasts; steroids kill osteoblasts; trabeculae thin rather than perforate."],
        ["History", "Steroids, alcohol, libido, falls, prostate cancer treatment, weight loss, diet."],
        ["Examination", "**Height loss 4 cm or more**, kyphosis, testes, Cushing signs, falls tests, neurology."],
        ["Investigations", "CBC, ESR, creatinine, calcium, phosphate, ALP, TSH, vitamin D, **morning testosterone, protein electrophoresis**; DXA, spine X-ray, FRAX."],
        ["General care", "Calcium **1000-1200 mg** total, vitamin D, exercise, no tobacco or alcohol, falls plan."],
        ["First-line drug", "**Alendronate 70 mg weekly**, risedronate 35 mg weekly or **zoledronic acid 5 mg IV yearly**."],
        ["Next drug", "**Denosumab 60 mg every 6 months**; **teriparatide 20 mcg daily** for very high risk, then antiresorptive."],
        ["Steroid users", "Assess at **2.5 mg or more for over 3 months**; at **7.5 mg or more** and age 50 or over, start protection with the steroid."],
        ["Hypogonadism", "Testosterone for symptoms only; add a **proven bone drug** if risk is high."],
        ["Follow-up", "3 months for adherence; DXA **1-2 yearly**; review at 5 years oral, 3 years IV."],
        ["Refer", "Under 50, eGFR under 35, very high risk, myeloma, fracture on treatment."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Man with a fragility fracture",
        caption: "Find the cause and treat the bone together.",
        steps: [
          { label: "Low-trauma fracture, age 50 or over" },
          { label: "Cord signs, cancer or infection?", detail: "Urgent MRI and referral", tone: "warn" },
          { label: "Cause screen", detail: "CBC, ESR, calcium, ALP, creatinine, TSH, vitamin D, testosterone, electrophoresis" },
          { label: "DXA, spine X-ray and FRAX", detail: "Do not delay treatment of hip or vertebral fracture" },
          { label: "Correct vitamin D, calcium and the cause" },
          { label: "Very high risk or eGFR under 35?", detail: "Refer; consider teriparatide", tone: "decision" },
          { label: "Otherwise start a bisphosphonate", detail: "Alendronate 70 mg weekly or zoledronic acid 5 mg yearly", tone: "good" },
          { label: "Falls plan and 3-month review", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder in men",
        steps: [
          { label: "Diet, exercise, falls, tobacco and alcohol" },
          { label: "Calcium and vitamin D; treat the cause", detail: "60,000 IU weekly for 8 weeks if deficient" },
          { label: "Oral bisphosphonate", detail: "Alendronate 70 mg or risedronate 35 mg weekly" },
          { label: "Zoledronic acid 5 mg IV yearly", detail: "Intolerance, poor adherence, after hip fracture" },
          { label: "Denosumab 60 mg every 6 months", detail: "Never stop without a follow-on drug", tone: "warn" },
          { label: "Teriparatide 20 mcg daily, up to 24 months", detail: "Very high risk; then antiresorptive" },
        ],
      },
      {
        kind: "branch",
        heading: "Secondary causes to look for",
        root: "Low bone density or fracture in a man",
        arms: [
          { label: "Drugs and habits", steps: ["Glucocorticoids", "Androgen deprivation", "Antiepileptics", "Alcohol and tobacco"] },
          { label: "Endocrine", steps: ["Hypogonadism", "Thyroid or parathyroid excess", "Cushing syndrome", "Diabetes"] },
          { label: "Gut and kidney", steps: ["Coeliac or Crohn disease", "Gastrectomy", "CKD", "Hypercalciuria"] },
          { label: "Marrow and inflammation", tone: "warn", steps: ["Myeloma", "Mastocytosis", "Rheumatoid arthritis", "HIV"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Age 50 or over: **T-score of -2.5 or below** at spine, total hip or femoral neck.",
            "A low-trauma **hip or vertebral fracture** is osteoporosis whatever the T-score.",
            "Use a **female reference database** for men.",
            "Under 50, use the **Z-score**; -2.0 or below needs a cause search.",
            "Men have about **30% of hip fractures** and die more often after them.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "About **30-60%** of affected men have a secondary cause.",
            "**Big three**: glucocorticoids, alcohol and hypogonadism.",
            "Endocrine: thyroid excess, hyperparathyroidism, Cushing syndrome and diabetes.",
            "Other: coeliac disease, gastrectomy, CKD, **myeloma**, rheumatoid arthritis and HIV.",
            "Drugs: androgen deprivation, antiepileptics and excess levothyroxine.",
            "Ask about **unlabelled powders**, which may contain steroids.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Oestradiol made from testosterone** protects bone in men.",
            "Men lose trabeculae by **thinning**, so fractures come later.",
            "**Steroids** kill osteoblasts and osteocytes and reduce calcium absorption.",
            "Steroid bone loss is fastest in the **first 3-6 months**.",
            "**Androgen deprivation** removes both testosterone and oestradiol.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Silent until a fracture of **vertebra, hip, wrist, humerus or rib**.",
            "**Height loss of 4 cm or more** suggests vertebral fracture.",
            "Ask about steroids, alcohol, libido, falls and prostate cancer treatment.",
            "Look for small testes, Cushing signs, goitre, pallor and joint disease.",
            "Leg weakness or saddle numbness needs **urgent MRI**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Every man: CBC, ESR, creatinine, **calcium, phosphate, ALP**, TSH, HbA1c and vitamin D.",
            "Add **8-10 am testosterone**, repeated if low, with LH and FSH.",
            "Vertebral fracture over 50: **protein electrophoresis and light chains**.",
            "Calcium, phosphate and ALP are **normal** in primary osteoporosis.",
            "DXA of spine and hip; older spines read **falsely high**.",
            "Directed tests: PTH, tTG-IgA, dexamethasone suppression and urine calcium.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Treat the cause** and prevent falls.",
            "Calcium **1000-1200 mg daily in total**, mostly from food.",
            "Vitamin D deficiency: **60,000 IU weekly for 8 weeks**.",
            "**Alendronate 70 mg weekly** or risedronate 35 mg weekly is the usual first drug.",
            "**Zoledronic acid 5 mg IV yearly** if tablets are unsuitable or after hip fracture.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Denosumab 60 mg SC every 6 months** if bisphosphonates are unsuitable.",
            "Never stop denosumab without a **follow-on bisphosphonate**.",
            "**Teriparatide 20 mcg SC daily** for very high risk, up to 24 months.",
            "Always follow an anabolic drug with an antiresorptive.",
            "**Testosterone** treats symptoms, not fracture risk.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Assess anyone on prednisolone **2.5 mg or more daily for over 3 months**.",
            "Men of 50 or over on **7.5 mg or more**: start bone protection with the steroid.",
            "Androgen deprivation: baseline DXA; **denosumab 60 mg** or a bisphosphonate if risk is high.",
            "CKD: avoid alendronate and zoledronic acid when **eGFR is under 35**.",
            "Denosumab in dialysis can cause **severe hypocalcaemia**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Check adherence at **3 months** and repeat DXA in 1-2 years.",
            "Review oral bisphosphonate at **5 years** and zoledronic acid at **3 years**.",
            "New **thigh or groin pain** needs X-rays of both femurs.",
            "Refer men under 50, eGFR under 35, very high risk or fracture on treatment.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESCEO 2024**: treat all men with a fragility fracture and match drug to risk.",
            "**ACP 2023**: bisphosphonate first, denosumab second.",
            "**TRAVERSE 2024**: fractures 3.50% with testosterone and 2.46% with placebo.",
            "**USPSTF 2025**: insufficient evidence for screening men; ISCD tests from **70 years**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Alendronate", "70 mg oral weekly", "Review at 5 years", "Oesophagitis; not if eGFR under 35"],
            ["Risedronate", "35 mg oral weekly", "Review at 5 years", "Not if eGFR under 30"],
            ["Zoledronic acid", "5 mg IV yearly", "Review at 3 years", "Flu-like reaction; not if eGFR under 35"],
            ["Denosumab", "60 mg SC six-monthly", "No holiday", "Hypocalcaemia, rebound fractures"],
            ["Teriparatide", "20 mcg SC daily", "Up to 24 months", "Hypercalcaemia; avoid in bone cancer, radiation"],
            ["Cholecalciferol", "60,000 IU oral weekly", "8 weeks", "Hypercalcaemia in overdose"],
          ],
        },
        {
          heading: "Blood tests in bone disease",
          columns: ["Condition", "Calcium", "ALP", "Clue"],
          rows: [
            ["Osteoporosis", "Normal", "Normal", "Fragility fracture"],
            ["Osteomalacia", "Low or normal", "High", "Low phosphate, weakness"],
            ["Hyperparathyroidism", "High", "Normal or high", "Stones, high PTH"],
            ["Myeloma", "High or normal", "Normal", "Anaemia, high ESR"],
            ["Metastases", "High or normal", "High", "Night pain"],
          ],
        },
        {
          heading: "Diagnosis by age",
          columns: ["Age", "Score", "Cut-off", "Action"],
          rows: [
            ["50 or over", "T-score", "-2.5 or below", "Treat and find the cause"],
            ["50 or over", "T-score", "-1.0 to -2.5", "Use FRAX"],
            ["Under 50", "Z-score", "-2.0 or below", "Cause search, refer"],
          ],
        },
      ],
      remember: [
        "**3 S in men**: steroids, spirits, sex-hormone lack.",
        "T from 50, Z below 50.",
        "Vertebral fracture + anaemia = electrophoresis.",
        "Believe the hip, not the old spine.",
        "Testosterone is for symptoms, bisphosphonate is for bone.",
        "Start bone protection with the steroid.",
        "Denosumab: no holiday, no delay.",
      ],
    },
  },
};

export default revision;
