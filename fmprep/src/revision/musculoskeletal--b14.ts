import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-paget-osteomalacia": {
    checked: "2026-12",
    updated: [
      "Paget's Association guideline 2019 (still current reference): zoledronic acid preferred for bone pain",
      "Global guidance on tumour-induced osteomalacia, 2022: functional imaging, resection, burosumab if unresectable",
      "Endocrine Society 2024: no routine vitamin D testing in healthy adults; test when osteomalacia is suspected",
    ],
    master: {
      heading: "Master revision table - Osteomalacia and Paget's disease",
      columns: ["Heading", "What to write"],
      rows: [
        ["Osteomalacia", "**Poor mineralisation of adult osteoid**, mostly from vitamin D deficiency."],
        ["Paget's disease", "**Focal, disordered remodelling** in older people; uncommon in India."],
        ["Causes", "Low sun and diet, malabsorption, anticonvulsants, rifampicin, CKD; phosphate loss from **tenofovir or tumour**."],
        ["Mechanism", "Low calcium absorption - high PTH - phosphate loss - soft osteoid - high ALP."],
        ["Osteomalacia picture", "**Diffuse bone pain, proximal weakness, waddling gait**, tender ribs and shins."],
        ["Paget's picture", "Often silent; local rest pain, warm bowed bone, large skull, **deafness**."],
        ["Bloods", "Osteomalacia: **high ALP and PTH, low or low-normal calcium and phosphate**. Paget's: **isolated high ALP**."],
        ["X-ray", "**Looser zones** versus cotton-wool skull, picture-frame vertebra, thick coarse bone."],
        ["Osteomalacia treatment", "**Cholecalciferol 60,000 IU weekly for 8 weeks + calcium 1000 mg/day**, then maintenance."],
        ["Paget's treatment", "**Zoledronic acid 5 mg IV once** for pain, after correcting vitamin D."],
        ["Danger", "No bisphosphonate or denosumab in untreated osteomalacia - **hypocalcaemia**."],
        ["Emergency", "Tetany: **10% calcium gluconate 10-20 mL IV over 10 minutes**, ECG, correct magnesium."],
        ["Follow-up", "Calcium, phosphate and ALP at 8-12 weeks; no response - look for malabsorption or phosphate loss."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Unexplained bone pain: work-up",
        steps: [
          { label: "Diffuse or local bone pain", detail: "Test strength; press ribs, shins, pelvis" },
          { label: "Calcium, phosphate, ALP, creatinine, 25(OH)D, CBC, ESR", detail: "Add PTH" },
          { label: "Anaemia, high calcium, high ESR or weight loss?", detail: "Exclude myeloma and metastases", tone: "warn" },
          { label: "High ALP: check calcium and phosphate", detail: "Confirm bone source with normal GGT", tone: "decision" },
          { label: "Low or low-normal, vitamin D low", detail: "Osteomalacia: treat and find cause", tone: "good" },
          { label: "Phosphate low, vitamin D normal", detail: "Tubule, tenofovir, tumour: refer", tone: "warn" },
          { label: "Both normal", detail: "X-ray the painful site for Paget's disease", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treating osteomalacia",
        steps: [
          { label: "Vitamin D load", detail: "Cholecalciferol 60,000 IU weekly for 8 weeks" },
          { label: "Calcium with it", detail: "Elemental calcium 500 mg twice daily" },
          { label: "Remove the cause", detail: "Coeliac diet, change tenofovir, review drugs" },
          { label: "Recheck at 8-12 weeks", detail: "Calcium, phosphate, ALP; then 1000-2000 IU daily", tone: "decision" },
          { label: "No response", detail: "Refer: malabsorption, phosphate loss, CKD", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Three bone diseases compared",
        columns: ["Feature", "Osteomalacia", "Osteoporosis", "Paget's disease"],
        rows: [
          ["Pain", "Diffuse", "Only with fracture", "Local"],
          ["Calcium and phosphate", "Low or low-normal", "Normal", "Normal"],
          ["ALP", "High", "Normal", "High"],
          ["X-ray", "Looser zones", "Wedge fracture", "Large, coarse bone"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Osteomalacia** is poor mineralisation of adult bone.",
            "**Osteoporosis** is too little bone, normally mineralised.",
            "**Paget's disease** is focal, disordered bone remodelling.",
            "Paget's disease is mostly after 55 and **uncommon in India**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Commonest cause of osteomalacia: **vitamin D and calcium deficiency**.",
            "Others: **coeliac disease, bariatric surgery, CKD, anticonvulsants, rifampicin**.",
            "Phosphate loss: **tenofovir, FGF23-making tumour, ferric carboxymaltose**.",
            "Paget's disease often runs in families (**SQSTM1** gene).",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Low vitamin D raises **PTH**, which wastes phosphate.",
            "Osteoid stays soft and **ALP rises**.",
            "In Paget's disease, overactive osteoclasts trigger weak **woven bone**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Osteomalacia: **diffuse bone pain and proximal weakness**.",
            "Ask about stairs, squatting, cramps, diet, sun and drugs.",
            "It is often mislabelled as **fibromyalgia**.",
            "Paget's disease is **often silent**; pain is local and at rest.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Press **ribs, sternum and shins**; watch for a waddling gait.",
            "Look for **Trousseau sign** of low calcium.",
            "Paget's: **warm, bowed bone, large skull, deafness**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Ask for **calcium, phosphate, ALP, creatinine, vitamin D and PTH**.",
            "Osteomalacia: **high ALP and PTH**; low or low-normal calcium and phosphate.",
            "Paget's disease: **isolated high ALP**.",
            "**Looser zones**: femoral neck, pubic rami, ribs, scapula.",
            "Paget's X-ray: **cotton-wool skull, picture-frame vertebra**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Cholecalciferol 60,000 IU weekly for 8 weeks**, then maintenance.",
            "Always add **calcium 1000 mg/day**.",
            "Paget's pain: **zoledronic acid 5 mg IV once**.",
            "Correct **vitamin D before** any bisphosphonate.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Tetany or seizure: **IV calcium gluconate with ECG**.",
            "Correct **low magnesium** as well.",
            "Hip pain on standing: **image for femoral neck fracture**.",
            "Bed rest in Paget's disease can cause **high calcium**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Osteomalacia: fractures, deformity and **obstructed labour**.",
            "Paget's: osteoarthritis, fracture, deafness, **cord compression**.",
            "New severe pain in pagetic bone may be **osteosarcoma**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Recheck calcium, phosphate and ALP at **8-12 weeks**.",
            "ALP may **rise first**, then fall slowly.",
            "Refer for **low phosphate**, CKD, fracture or no response.",
            "Paget's: symptoms and ALP at 3-6 months, then yearly.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cholecalciferol", "60,000 IU oral weekly", "8 weeks, then maintenance", "High calcium if overused"],
            ["Calcium (elemental)", "500 mg oral twice daily", "Through healing", "Constipation; separate from levothyroxine"],
            ["Zoledronic acid", "5 mg IV over at least 15 minutes", "Once", "Flu-like illness; avoid if CrCl under 35"],
            ["Risedronate", "30 mg oral daily", "2 months", "Oesophagitis"],
            ["Alendronate", "40 mg oral daily", "6 months", "Oesophagitis"],
          ],
        },
        {
          heading: "Blood pattern",
          columns: ["Disease", "Calcium", "Phosphate", "ALP", "PTH"],
          rows: [
            ["Osteoporosis", "Normal", "Normal", "Normal", "Normal"],
            ["Osteomalacia", "Low or normal", "Low or normal", "High", "High"],
            ["Paget's disease", "Normal", "Normal", "High", "Normal"],
            ["Primary hyperparathyroidism", "High", "Low or normal", "Normal or high", "High"],
            ["Myeloma", "Often high", "Variable", "Usually normal", "Low"],
          ],
        },
        {
          heading: "Cause of osteomalacia by clue",
          columns: ["Clue", "Cause", "Test"],
          rows: [
            ["Indoor, covered, poor diet", "Vitamin D deficiency", "25(OH)D"],
            ["Diarrhoea, anaemia", "Coeliac disease", "tTG-IgA"],
            ["Tenofovir", "Fanconi syndrome", "Urine glucose and phosphate"],
            ["Normal vitamin D, low phosphate", "FGF23 excess", "FGF23, PET-CT"],
          ],
        },
      ],
      remember: [
        "All normal: **osteoporosis**. ALP alone: **Paget's**. ALP plus low minerals: **osteomalacia**.",
        "**Vitamin D before bisphosphonate**.",
        "Low phosphate: **tenofovir, tumour, tubule**.",
        "Looser zones lie **at right angles** to the cortex.",
        "Paget's: **bigger, warmer, bowed, deaf**.",
        "**5 mg once** is the Paget's dose.",
      ],
    },
  },
};

export default revision;
