import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "respiratory-tb-nutrition": {
    checked: "2026-10",
    updated: [
      "WHO Module 6, 2nd edition (October 2025): nutritional support for all undernourished TB patients; food assistance for contacts in food-insecure settings.",
      "Ni-kshay Poshan Yojana raised to Rs 1,000 a month from 1 November 2024.",
      "Energy-dense supplement for BMI under 18.5 in the first 2 months (MoHFW 2024).",
      "National Guidance on Differentiated TB Care (March 2025): triage by BMI and vital signs.",
    ],
    master: {
      heading: "Nutrition in TB on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Why it matters", "Largest TB risk factor in India (about **35%**); 48% of patients worldwide are undernourished."],
        ["Two-way link", "Hunger weakens Th1 immunity; TB causes cachexia through TNF, IL-1, IL-6."],
        ["Classify", "BMI 17-18.4 mild, 16-16.9 moderate, **under 16 severe, under 14 very severe**; MUAC if unable to stand."],
        ["Assess", "Weight, height, oedema, 24-hour recall, food security, glucose, HIV, Hb, LFT."],
        ["Needs", "**40 kcal/kg and 1.2-1.5 g protein/kg** of desirable weight."],
        ["Diet", "Cereal with pulse, egg, milk, groundnut, sattu, oil; 5-6 small meals; no food banned."],
        ["NPY", "**Rs 1,000 a month**, all notified patients, full course, bank transfer."],
        ["EDNS and Mitra", "EDNS if BMI under 18.5 for 2 months; food basket for patients and contacts."],
        ["RATIONS", "Contacts: TB **down 39%** (all), **48%** (confirmed pulmonary). 30 households fed prevents 1 case."],
        ["Severe cases", "Admit under 14, or under 16 with oedema. Thiamine first; 10 kcal/kg/day and rise slowly."],
        ["Drugs", "Pyridoxine 10 mg (25-50 mg high risk); change FDC tablets as weight rises."],
        ["Follow-up", "**5% gain by 2 months**; no gain means look for food, adherence, resistance, diabetes, HIV, hepatitis."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Nutritional care at TB diagnosis",
        steps: [
          { label: "Weigh, measure height, BMI", detail: "MUAC if unable to stand; look for leg oedema" },
          { label: "Danger sign?", detail: "BMI under 14, under 16 with oedema, RR over 24, SpO2 under 94%, cannot stand: admit", tone: "warn" },
          { label: "BMI under 18.5?", detail: "Energy-dense supplement for first 2 months", tone: "decision" },
          { label: "All patients", detail: "Counsel; NPY Rs 1,000 a month; consent for Ni-kshay Mitra" },
          { label: "Household", detail: "Screen, preventive treatment, food support" },
          { label: "Monthly weight", detail: "Aim 5% gain by 2 months; adjust tablets", tone: "good" },
        ],
      },
      {
        kind: "cycle",
        heading: "Vicious cycle of hunger and TB",
        steps: [
          { label: "Poverty and poor diet", detail: "Low BMI" },
          { label: "Weak cell-mediated immunity", detail: "Less interferon-gamma and TNF" },
          { label: "Active TB", tone: "warn", detail: "Fever, poor appetite, muscle loss" },
          { label: "Lost wages, less food", detail: "Break here with treatment, cash and food", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Safe feeding when BMI is under 16",
        steps: [
          { label: "Before feeding", detail: "Thiamine 200-300 mg/day; check K, Mg, phosphate, glucose", tone: "warn" },
          { label: "Day 1", detail: "10 kcal/kg/day; 5 kcal/kg/day in extreme cases" },
          { label: "Days 2-7", detail: "Raise slowly; replace electrolytes daily; watch pulse and oedema" },
          { label: "Full needs", detail: "40 kcal/kg and 1.2-1.5 g protein/kg of desirable weight", tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Undernutrition in adults is **BMI under 18.5**.",
            "It is the **largest TB risk factor in India** (about 35% of the burden).",
            "About **48%** of TB patients worldwide are undernourished.",
            "One unit more BMI means about **14% less TB**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Hunger lowers **CD4 cells, interferon-gamma and TNF**.",
            "TB causes **cachexia** through TNF, IL-1 and IL-6.",
            "Weight returns only when **treatment and food** go together.",
            "Early gain is mostly fat; muscle recovers later.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Mild 17-18.4, moderate 16-16.9, **severe under 16**, very severe under 14.",
            "MUAC **under 19 cm** is severe if the patient cannot stand.",
            "Pregnancy: MUAC **under 23 cm**.",
            "Oedema falsely raises BMI.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Ask usual weight, 24-hour diet, food security and banned foods.",
            "Look for temporal wasting, pallor, stomatitis, leg oedema and jaundice.",
            "**Weigh at every visit** and enter it on Ni-kshay.",
            "Test whether the patient can stand without help.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Hb, **glucose and HIV** for all.",
            "LFT and creatinine if malnourished.",
            "**Potassium, magnesium and phosphate** if BMI is under 16.",
            "Albumin shows inflammation, not diet.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**40 kcal/kg and 1.2-1.5 g protein/kg** of desirable weight.",
            "Groundnut, egg, milk, sattu, dal and oil; 5-6 small meals.",
            "**NPY: Rs 1,000 a month** for every notified patient, full course.",
            "**EDNS** for the first 2 months if BMI is under 18.5.",
            "Ni-kshay Mitra food basket for patients and contacts.",
            "Pyridoxine; **change tablets when the weight band changes**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit: BMI **under 14**, or under 16 with oedema, or any danger sign.",
            "**Refeeding syndrome**: low phosphate, potassium and magnesium in the first week.",
            "Give **thiamine first**; start at 10 kcal/kg/day.",
            "Start TB drugs without waiting for weight gain.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Diabetes: control sugar with drugs, **not by starving**.",
            "Pregnancy: iron-folic acid, pyridoxine, anganwadi food.",
            "Child with SAM: F-75, then F-100 or therapeutic food.",
            "Bedaquiline and pretomanid **with food**; quinolone 2 hours from milk or iron.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Aim for **5% weight gain by 2 months**.",
            "No gain: check food, adherence, resistance, diabetes, HIV and hepatitis.",
            "Screen contacts; give preventive treatment and food support.",
            "Follow for 2 years; low weight raises relapse risk.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**RATIONS 2023**: contacts' TB down 39% (all) and 48% (confirmed pulmonary).",
            "**WHO 2025**: food assistance for contacts in food-insecure settings.",
            "**India 2024**: NPY doubled, EDNS started, contacts included.",
            "**India 2025**: triage at diagnosis (Differentiated TB Care).",
          ],
        },
      ],
      tables: [
        {
          heading: "Medicines and supplements",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["HRZE FDC", "2-6 tablets oral daily by weight band", "2 months, then HRE 4 months", "Hepatitis; re-dose as weight rises"],
            ["Pyridoxine", "10 mg oral daily; 25-50 mg high risk", "With isoniazid", "Safe at these doses"],
            ["Thiamine", "200-300 mg oral daily", "First 10 days of refeeding", "Give before glucose"],
            ["Multivitamin", "1 RDA oral daily", "If diet is poor", "No megadoses"],
            ["Iron-folic acid", "60 mg iron oral daily", "Pregnancy or persistent anaemia", "Constipation; away from quinolones"],
            ["Energy-dense supplement", "Oral, between meals", "First 2 months, BMI under 18.5", "Not a meal replacement"],
          ],
        },
        {
          heading: "BMI and action",
          columns: ["Status", "BMI", "Action"],
          rows: [
            ["Normal", "18.5-22.9", "Counsel, NPY"],
            ["Mild", "17-18.4", "Add EDNS, food basket"],
            ["Moderate", "16-16.9", "Review in 2 weeks, find causes"],
            ["Severe", "Under 16", "Higher centre; admit if oedema or danger sign"],
            ["Very severe", "Under 14", "Admit; refeeding care"],
          ],
        },
        {
          heading: "RATIONS in two columns",
          columns: ["Feature", "Contacts", "Patients"],
          rows: [
            ["Number", "10,345", "2,800"],
            ["Food", "750 kcal, 23 g protein", "1,200 kcal, 52 g protein"],
            ["Result", "TB down 39% and 48%", "Success 94%, deaths 3.9%"],
            ["Evidence", "Randomised", "Cohort, all fed"],
          ],
        },
      ],
      remember: [
        "**WEIGH**: Weight, Eligibility, Intake, Give supplements, Household.",
        "**Rs 1,000, everyone notified, whole course.**",
        "**39 and 48**: the RATIONS numbers.",
        "**5% in 2 months**: the gain that goes with survival.",
        "**Thiamine first, food slowly** when BMI is under 16.",
        "Prevention needs **pill and plate**.",
        "TB with diabetes: raise the insulin, not the hunger.",
      ],
    },
  },
};

export default revision;
