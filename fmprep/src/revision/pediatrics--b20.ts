import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-moderate-acute-malnutrition": {
    checked: "2026-12",
    updated: [
      "WHO 2023: home food for all, specially formulated food targeted by risk; energy target 100-130 kcal/kg/day",
      "MWCD-MoHFW protocol October 2023: MAM managed at the Anganwadi with fortnightly visits",
      "NFHS-6 (2023-24): wasting 19.0%, severe wasting 5.2%",
      "Schedule II supplementary nutrition norms revised January 2023",
    ],
    master: {
      heading: "Moderate acute malnutrition in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "6-59 months: MUAC 11.5 to under 12.5 cm and/or WHZ -3 to below -2 SD, no bilateral oedema"],
        ["Burden", "NFHS-6: wasting 19.0%, severe wasting 5.2%, so about 14% moderate"],
        ["Causes", "Thin food, few meals, late weaning, infection, poverty; exclude TB, HIV, coeliac, heart disease"],
        ["Mechanism", "Small stomach (30 mL/kg) and thin gruel; infection-malnutrition cycle"],
        ["Assess", "Diet recall, MUAC, WHZ, oedema, danger signs, appetite, Hb"],
        ["Energy", "100-130 kcal/kg/day in total"],
        ["Diet", "Thick food, 1 teaspoon oil per katori, 3 meals + 2 snacks, breastfeed, own bowl"],
        ["Programme", "Anganwadi enrolment, THR (6-36 months), hot meal (3-6 years), Poshan Tracker"],
        ["Special food", "Only high priority: MUAC 11.5-11.9, WAZ below -3, under 24 months, relapse, past SAM, no recovery"],
        ["Drugs", "Albendazole, IFA, vitamin A, zinc in diarrhoea; no routine antibiotic"],
        ["Follow-up", "Every 2 weeks; static on 2 visits means search for a cause"],
        ["Exit", "MUAC 12.5 cm or more and WHZ -2 SD or better on 2 visits, then monthly for 6 months"],
        ["Refer", "MUAC under 11.5, WHZ below -3, oedema, danger sign, poor appetite"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Thin child in the OPD",
        steps: [
          { label: "Measure MUAC, weight and length", detail: "Left mid-arm; 6-59 months" },
          { label: "Press both feet for 3 seconds", detail: "Bilateral pitting means severe", tone: "warn" },
          { label: "Danger sign or poor appetite?", detail: "Yes: refer the same day", tone: "decision" },
          { label: "MUAC 11.5 to under 12.5 or WHZ -3 to below -2", detail: "Moderate acute malnutrition" },
          { label: "Look for a cause", detail: "Diet recall, TB contact, HIV, diarrhoea, heart disease" },
          { label: "Home diet plan and Anganwadi link", detail: "Review in 2 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Steps of home rehabilitation",
        steps: [
          { label: "Thicken and enrich family food", detail: "1 teaspoon oil per katori; 3 meals and 2 snacks" },
          { label: "Add take-home ration and health package", detail: "IFA, albendazole, vitamin A, vaccines" },
          { label: "Add specially formulated food if high priority", detail: "40-60% of daily energy needs" },
          { label: "No gain on 2 visits: investigate", detail: "TB, HIV, urine, coeliac, food sharing", tone: "decision" },
          { label: "Refer to NRC or hospital", detail: "MUAC under 11.5 with complication, oedema or failed appetite", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "MAM or SAM?",
        columns: ["Point", "MAM", "SAM"],
        rows: [
          ["MUAC", "11.5 to under 12.5 cm", "Under 11.5 cm"],
          ["WHZ", "-3 to below -2 SD", "Below -3 SD"],
          ["Oedema", "Never", "Any bilateral oedema"],
          ["Food", "Home food and THR", "RUTF or therapeutic diet"],
          ["Antibiotic", "Only if infected", "Routine"],
          ["Visits", "Every 2 weeks", "Weekly"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**MAM** at 6-59 months: MUAC 11.5 to under 12.5 cm, or WHZ between -3 and -2 SD.",
            "There must be **no bilateral oedema**; oedema makes it severe.",
            "NFHS-6: wasting **19.0%**, severe wasting **5.2%**.",
            "Most wasted Indian children are therefore moderately wasted.",
            "MAM is treated **at home**, not in a ward.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Thin, low-energy food** and too few meals are the usual cause.",
            "Late complementary feeding opens the gap at **6-23 months**.",
            "Repeated diarrhoea, pneumonia or measles takes weight off.",
            "Look for **TB, HIV, coeliac disease and heart disease**.",
            "Ask about poverty, migration, maternal illness and food sharing.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The stomach holds only about **30 mL/kg**, so volume limits intake.",
            "Watery gruel fills it with few calories.",
            "The child burns fat, then muscle, so **MUAC falls**.",
            "Immunity weakens and infection follows, which worsens wasting.",
            "**Oil** adds energy without adding volume.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Measure **MUAC on the left arm** at the midpoint, with the arm relaxed.",
            "Measure length lying under 2 years and height standing after that.",
            "Press **both feet for 3 seconds** for oedema.",
            "Look for danger signs, pallor, Bitot spots, nodes and a murmur.",
            "Watch one feed and check how thick the food is.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis needs only a **tape, scale and length board**.",
            "Check **haemoglobin** in every child.",
            "Test for **TB** if there is contact, long cough or no weight gain.",
            "Do HIV, urine culture or tTG-IgA only when the history suggests them.",
            "Do not use **serum albumin** to diagnose or grade it.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Aim for **100-130 kcal/kg/day** in total (WHO 2023).",
            "Give **3 thick meals and 2 snacks**, and continue breastfeeding.",
            "Add **1 teaspoon of oil or ghee** to each katori, about 45 kcal.",
            "Use khichdi, suji kheer, sattu, egg mash or Hyderabad mix.",
            "Feed from the child's **own bowl** with an adult helping.",
            "Give albendazole, IFA and vitamin A when due.",
            "Give **no routine antibiotic** and no tonic.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Enrol the child at the **Anganwadi** for take-home ration.",
            "The ration is **extra food**, not a replacement for home meals.",
            "Special food is for high-priority children: **MUAC 11.5-11.9 cm, under 24 months, or relapse**.",
            "Weight-for-age below -3 SD and past severe wasting also give priority.",
            "Special food should supply **40-60%** of daily energy needs.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review **every 2 weeks** with weight, MUAC and oedema.",
            "Static weight on **2 visits** means look for a cause.",
            "Refer for danger signs, poor appetite, oedema or **MUAC under 11.5 cm**.",
            "Exit at MUAC **12.5 cm or more** and WHZ -2 SD or better on 2 visits.",
            "Then weigh monthly for **6 months**, because relapse is common.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2023** targets special food by risk and gives home food to all.",
            "**India's October 2023 protocol** has 10 steps, based at the Anganwadi.",
            "Supplementary nutrition norms were **revised in January 2023** for quality as well as calories.",
            "The older exam figure is **500 kcal and 12-15 g protein** a day.",
          ],
        },
      ],
      tables: [
        {
          heading: "Medicines and supplements",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Albendazole", "200 mg at 12-23 months; 400 mg from 2 years, oral", "Once every 6 months", "Not under 1 year"],
            ["IFA syrup", "20 mg iron + 100 mcg folic acid oral", "Twice weekly", "Black stool; lock away"],
            ["Iron for anaemia", "3 mg/kg/day oral", "2-3 months after Hb normal", "Constipation"],
            ["Vitamin A", "1 lakh IU at 9 months, then 2 lakh IU oral", "Every 6 months to 5 years", "Avoid repeat within a month"],
            ["Zinc", "20 mg/day oral from 6 months", "14 days in diarrhoea", "Vomiting"],
          ],
        },
        {
          heading: "Quick recipes",
          columns: ["Recipe", "Main ingredients", "Energy", "Protein"],
          rows: [
            ["Khichdi", "Rice 30 g, dal 15 g, ghee 10 g", "245 kcal", "6 g"],
            ["Suji kheer", "Milk 150 mL, suji 20 g, sugar 10 g, ghee 5 g", "260 kcal", "7 g"],
            ["Sattu paste", "Sattu 30 g, jaggery 10 g, ghee 5 g", "195 kcal", "6 g"],
            ["Hyderabad mix", "Wheat, gram, groundnut, jaggery (86 g)", "330 kcal", "11 g"],
          ],
        },
        {
          heading: "Why is the child thin?",
          columns: ["Condition", "Clue", "Next step"],
          rows: [
            ["Dietary MAM", "Thin gruel, eats well when offered", "Diet plan"],
            ["Constitutional", "Normal WHZ, small parents", "Reassure"],
            ["Tuberculosis", "Contact, long cough, no gain", "X-ray, NAAT"],
            ["Coeliac disease", "Bulky stools after wheat", "tTG-IgA"],
            ["Heart disease", "Sweats at feeds, murmur", "Echo"],
            ["Type 1 diabetes", "Polyuria, rapid weight loss", "Glucose now"],
          ],
        },
      ],
      remember: [
        "**11.5 red, 12.5 green, yellow between.**",
        "**THICK**: Thick food, Healthy fats, Increase frequency, Clean hands, Keep breastfeeding.",
        "Oedema on both feet outranks every number.",
        "One teaspoon of oil is about 45 kcal.",
        "THR is extra food, not replacement food.",
        "No gain despite good food: think tuberculosis.",
        "No gain has four causes: not eating it, not getting it, losing it, or ill.",
      ],
    },
  },
};

export default revision;
