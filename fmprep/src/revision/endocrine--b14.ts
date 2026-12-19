import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "endocrine-vitamin-deficiencies-adult": {
    checked: "2026-10",
    updated: [
      "ICMR-NIN Dietary Guidelines for Indians 2024 and ICMR-NIN 2020 RDA (zinc 17 mg men, 13.2 mg women).",
      "ESPEN micronutrient guideline 2022: whole-blood thiamine, zinc read with CRP and albumin, empirical IV thiamine 100-300 mg/day.",
      "Fortified rice through PDS, PM-POSHAN and ICDS nationwide from 2024 (FSSAI +F; zinc and B-vitamins optional fortificants).",
      "Cochrane 2024: zinc for the common cold - low-certainty evidence, not routinely recommended.",
      "Surviving Sepsis Campaign 2021: no routine vitamin C or thiamine cocktail in septic shock.",
      "EFNS 2010 Wernicke regimen still current; UK (BNF 2025) higher 500 mg regimen noted as alternative.",
    ],
    master: {
      heading: "Thiamine, niacin and zinc deficiency - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "B1 deficiency: beriberi and Wernicke-Korsakoff; B3 deficiency: pellagra (4 Ds); zinc deficiency: periorificial-acral dermatitis, alopecia, diarrhoea"],
        ["Epidemiology", "Wernicke in 12.5% of alcohol misusers at autopsy, 80% missed in life; CNNS zinc deficiency 19% (1-4 y), 32% adolescents; ICMR-NIN zinc RDA 17/13.2 mg"],
        ["Causes", "B1: alcohol, vomiting, hyperemesis, bariatric surgery, refeeding, diuretics, polished rice; B3: maize, jowar, alcohol, isoniazid, carcinoid, Hartnup; zinc: phytate, alcohol, malabsorption, diabetes, CKD, burns, thiazides"],
        ["Mechanism", "TPP cofactor for PDH, alpha-KGDH, transketolase - ATP falls, lactate rises; NAD/NADP for redox; zinc for 300+ enzymes incl. ALP"],
        ["Classification", "Dry, wet, Shoshin, infantile beriberi; Wernicke and Korsakoff; primary vs secondary pellagra; inherited vs acquired zinc deficiency"],
        ["Clinical", "Wernicke: confusion, ophthalmoplegia, ataxia (triad 16%); Caine 2 of 4; pellagra: Casal necklace, gauntlet, glossitis, diarrhoea, dementia; zinc: acral-periorificial rash, alopecia, dysgeusia"],
        ["Investigations", "Clinical diagnosis; whole-blood TDP, transketolase TPP effect over 25%, MRI (sens 53%); urinary NMN; fasting zinc under 70/74 with CRP and albumin, low ALP; copper if on zinc"],
        ["OPD treatment", "Oral thiamine 100 mg 2-3 times daily; nicotinamide 100 mg 6-hourly 3-4 weeks plus B-complex; zinc sulphate 110-220 mg (25-50 mg elemental) daily for about 3 months"],
        ["Emergency", "Thiamine 200 mg IV three times daily before glucose (UK 500 mg); prophylaxis 250 mg daily 3-5 days; correct magnesium; refeeding protocol"],
        ["Special groups", "Hyperemesis, bariatric (thiamine 12 mg+/day), elderly, CKD and dialysis, diabetes, isoniazid with pyridoxine, child diarrhoea zinc 20 mg x 14 days"],
        ["Complications", "Wernicke mortality 17-20%, Korsakoff in 80%; untreated pellagra fatal; excess zinc gives copper deficiency (anaemia, neutropenia, myelopathy)"],
        ["Follow-up", "Long-term oral thiamine; pellagra review at 1 and 4 weeks; zinc and copper at 3 months; bariatric labs 3, 6, 12 months then yearly"],
        ["Prevention", "ICMR-NIN DGI 2024 diverse diet, parboiled rice, soaking and sprouting; fortified rice; de-addiction; NP-NCD at Ayushman Arogya Mandir"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected Wernicke encephalopathy",
        caption: "EFNS 2010 - treat on suspicion, never wait for the triad.",
        steps: [
          { label: "At-risk patient with any 2 Caine criteria", detail: "Diet poor, eye signs, ataxia, confusion or memory change", tone: "decision" },
          { label: "Draw blood for thiamine, glucose, Mg, lactate", detail: "Do not delay treatment for the result" },
          { label: "Thiamine IV before any glucose", detail: "200 mg in 100 mL saline over 30 min three times daily (UK 500 mg)", tone: "warn" },
          { label: "Correct magnesium, potassium, phosphate", detail: "Low Mg makes Wernicke thiamine-refractory" },
          { label: "Review daily; continue until no further gain", detail: "Eyes improve in hours-days, gait in weeks" },
          { label: "Oral thiamine 100 mg 2-3 times daily long-term", detail: "Plus de-addiction and nutrition", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Thiamine dosing ladder by risk",
        caption: "From OPD prevention to emergency treatment.",
        steps: [
          { label: "Healthy diet, parboiled or unpolished rice", detail: "RDA about 1.2 mg/day", tone: "good" },
          { label: "At-risk outpatient (alcohol, poor diet)", detail: "Oral 100 mg two to three times daily" },
          { label: "Refeeding risk", detail: "Oral 200-300 mg daily before feeding and for 10 days (NICE CG32)" },
          { label: "At-risk inpatient, vomiting or withdrawal", detail: "250 mg IV or IM once daily for 3-5 days", tone: "decision" },
          { label: "Wet or Shoshin beriberi", detail: "100-200 mg IV, repeated; response in hours", tone: "warn" },
          { label: "Suspected Wernicke", detail: "200 mg IV three times daily (UK 500 mg) until no further gain", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Thiamine vs niacin vs zinc deficiency",
        columns: ["Feature", "Thiamine (B1)", "Niacin (B3)", "Zinc"],
        rows: [
          ["Key role", "TPP for PDH and transketolase", "NAD and NADP", "Cofactor for 300+ enzymes"],
          ["Main causes", "Alcohol, vomiting, refeeding, bariatric", "Maize, jowar, alcohol, isoniazid, carcinoid", "Phytate diet, malabsorption, diabetes, CKD"],
          ["Skin", "None specific", "Photosensitive, Casal necklace", "Periorificial and acral, alopecia"],
          ["Nervous system", "Wernicke, neuropathy", "Dementia, delirium", "Low mood, poor taste and smell"],
          ["Heart or gut", "High-output failure", "Diarrhoea, glossitis", "Diarrhoea"],
          ["Key test", "Whole-blood TDP", "Clinical, urinary NMN", "Fasting zinc with CRP, low ALP"],
          ["Treatment", "IV thiamine before glucose", "Nicotinamide 100 mg 6-hourly", "Elemental zinc 25-50 mg daily"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Thiamine** deficiency causes beriberi and **Wernicke-Korsakoff syndrome**.",
            "**Niacin** deficiency causes **pellagra**: dermatitis, diarrhoea, dementia, death.",
            "**Zinc** deficiency causes periorificial and acral dermatitis, alopecia and diarrhoea.",
            "Thiamine stores last only **2-3 weeks**, so deficiency appears quickly with vomiting or fasting.",
            "About **80%** of Wernicke cases are missed in life.",
            "Indian zinc RDA is **17 mg men, 13.2 mg women** because of phytate-rich diets (ICMR-NIN 2020).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Thiamine: **alcohol**, hyperemesis, bariatric surgery, refeeding, dialysis, loop diuretics, polished rice.",
            "Niacin: **maize or jowar** diets, alcohol, **isoniazid**, carcinoid syndrome, Hartnup disease.",
            "Zinc: phytate diet, alcohol, cirrhosis, **diabetes**, CKD, malabsorption, burns, thiazides, ACE inhibitors.",
            "Inherited **acrodermatitis enteropathica** is an SLC39A4 zinc transporter defect.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**TPP** is the cofactor for pyruvate dehydrogenase and transketolase.",
            "Without it, pyruvate becomes **lactate** and brain cells run out of ATP.",
            "**Glucose** uses up the last thiamine, so give thiamine first.",
            "Wet beriberi is **vasodilatation** with high-output heart failure.",
            "Jowar has excess **leucine**, which blocks tryptophan-to-niacin conversion.",
            "Excess zinc induces **metallothionein**, which traps copper and causes copper deficiency.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Wernicke: **confusion, ophthalmoplegia, ataxia**; full triad in only 16%.",
            "**Caine criteria**: any 2 of diet, eye signs, cerebellar signs, mental change.",
            "Korsakoff: **anterograde amnesia** with confabulation.",
            "Dry beriberi: distal neuropathy, calf tenderness, absent ankle jerks.",
            "Pellagra: **Casal necklace** at C3-C4, gauntlet rash, red smooth tongue, diarrhoea.",
            "Zinc: rash around mouth, nose and anus and on hands and feet, **hair loss**, poor taste.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Wernicke is **clinical**; never wait for tests.",
            "**Whole-blood thiamine diphosphate**; transketolase TPP effect over 25% means deficiency.",
            "MRI shows medial thalamus and mammillary body change, but sensitivity is only **53%**.",
            "Pellagra is diagnosed by the picture and **response to nicotinamide**.",
            "Fasting morning zinc under **70 (women) or 74 (men)** microgram/dL; always check CRP and albumin.",
            "A **low ALP** supports zinc deficiency.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "OPD thiamine: **100 mg orally two to three times daily**.",
            "Pellagra: **nicotinamide 100 mg 6-hourly** for 3-4 weeks plus B-complex.",
            "Nicotinamide is preferred because it does **not cause flushing**.",
            "Zinc: **zinc sulphate 110-220 mg** (25-50 mg elemental) daily for about 3 months.",
            "Separate zinc from iron, calcium and quinolones by **2 hours**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Wernicke: **thiamine 200 mg IV three times daily**, diluted, over 30 minutes.",
            "UK regimen: **500 mg IV three times daily** for 3 days, then 250 mg daily.",
            "Always give thiamine **before glucose**.",
            "Correct **magnesium**; low magnesium makes Wernicke resistant to thiamine.",
            "Wet or Shoshin beriberi: IV thiamine works in **hours**; inotropes fail without it.",
            "Refeeding: thiamine 200-300 mg daily for **10 days**, slow calories, daily electrolytes.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Hyperemesis gravidarum**: give thiamine before dextrose drips.",
            "**Bariatric surgery**: routine thiamine and zinc; any vomiting gets empirical thiamine.",
            "**Isoniazid**: give pyridoxine to prevent neuropathy and pellagra.",
            "**Dialysis**: renal multivitamins replace lost water-soluble vitamins.",
            "Child diarrhoea: **zinc 20 mg daily for 14 days** with ORS.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Untreated Wernicke: **17-20% mortality**; 80% of survivors develop Korsakoff.",
            "Untreated pellagra is **fatal**; mental symptoms improve within 48 hours of treatment.",
            "Long-term zinc above **40-50 mg/day** causes copper deficiency: anaemia, neutropenia, myelopathy.",
            "Admit: confusion with eye signs, lactic acidosis, high-output failure, delirious pellagra.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Continue **oral thiamine** long-term while risk persists.",
            "Pellagra review at **1 and 4 weeks**; persisting disease means test urinary 5-HIAA.",
            "On zinc beyond 3 months: check **copper and CBC** every 3-6 months.",
            "Prevention: diverse diet, **parboiled rice**, fortified rice, de-addiction (ICMR-NIN 2024).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and doses",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Thiamine (Wernicke)", "200 mg IV three times daily (UK 500 mg)", "Until no further gain", "Very rare anaphylaxis; give before glucose"],
            ["Thiamine (prophylaxis)", "250 mg IV or IM once daily", "3-5 days", "Pain at IM site"],
            ["Thiamine (oral)", "100 mg two to three times daily", "Long-term while at risk", "Poor absorption; not for acute Wernicke"],
            ["Nicotinamide", "100 mg orally 6-hourly", "3-4 weeks, then B-complex", "No flushing at this dose"],
            ["Zinc sulphate", "110-220 mg orally daily (25-50 mg elemental)", "About 3 months", "Nausea, metallic taste, copper deficiency"],
            ["Zinc (acrodermatitis enteropathica)", "3 mg/kg/day elemental", "Lifelong", "Monitor copper and CBC"],
          ],
        },
        {
          heading: "Thiamine deficiency syndromes",
          columns: ["Syndrome", "Key features", "Response to thiamine"],
          rows: [
            ["Dry beriberi", "Distal neuropathy, calf tenderness", "Slow, weeks to months"],
            ["Wet beriberi", "High-output failure, warm peripheries", "Dramatic, hours to days"],
            ["Shoshin beriberi", "Shock and lactic acidosis", "Life-saving if early"],
            ["Wernicke", "Confusion, eye signs, ataxia", "Eyes in hours, gait in weeks"],
            ["Korsakoff", "Amnesia, confabulation", "Poor; 20% recover"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Look-alike", "Clue that separates"],
          rows: [
            ["Wernicke", "Alcohol intoxication", "Eye signs persist after alcohol clears"],
            ["Wernicke", "Hepatic encephalopathy", "Asterixis, jaundice, no ophthalmoplegia"],
            ["Wet beriberi", "Alcoholic cardiomyopathy", "Beriberi is high output, responds to thiamine"],
            ["Pellagra", "Drug photosensitivity or lupus", "Necklace rash plus glossitis, diarrhoea, dementia"],
            ["Zinc deficiency", "Eczema or psoriasis", "Periorificial-acral, alopecia, low zinc and ALP"],
          ],
        },
      ],
      remember: [
        "**Thiamine before glucose** - always.",
        "**COAT**: Confusion, Ophthalmoplegia, Ataxia - Thiamine.",
        "Caine criteria: **2 of 4** - diet, eyes, cerebellum, mind.",
        "Pellagra **4 Ds**; necklace is **Casal**, at C3-C4.",
        "Secondary pellagra **CHIP**: Carcinoid, Hartnup, Isoniazid, Poor diet.",
        "Jowar means **leucine**; maize means **niacytin**.",
        "Zinc triad: **dermatitis, alopecia, diarrhoea**, with low ALP.",
        "Too much zinc, too little **copper**.",
      ],
    },
  },
};

export default revision;
