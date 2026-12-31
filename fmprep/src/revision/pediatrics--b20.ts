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
  "pediatrics-type1-diabetes-child": {
    checked: "2026-12",
    updated: [
      "ISPAD 2024: HbA1c target 6.5% or less with technology, otherwise 7% or less; 6-10 finger-prick tests a day without CGM",
      "ISPAD 2022: DKA bicarbonate cut-off 18 mmol/L; first bolus over 20-30 minutes",
      "NCPCR 2023: schools must allow testing, insulin and snacks",
      "MHRA August 2025: teplizumab for stage 2 disease from 8 years",
    ],
    master: {
      heading: "Type 1 diabetes in a child in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Autoimmune beta-cell loss, absolute insulin deficiency"],
        ["Present", "4 Ts: Toilet, Thirsty, Tired, Thinner; new bedwetting; DKA"],
        ["Diagnose", "Symptoms + random glucose 200 mg/dL or more; no OGTT"],
        ["DKA", "Glucose over 200, ketone 3 or more, pH under 7.3 or bicarbonate under 18"],
        ["DKA first hour", "Saline 10 mL/kg (20 if shock); insulin 0.05-0.1 units/kg/h after 1 hour; no bolus"],
        ["Start insulin", "0.7-1.0 units/kg/day before puberty; basal 40-50%, rest with meals"],
        ["Low, awake", "Glucose 0.3 g/kg, retest at 15 minutes"],
        ["Low, unconscious", "Glucagon 0.5 mg under 25 kg, 1 mg over; IV 10% dextrose 2 mL/kg"],
        ["Sick day", "Never stop insulin; test glucose and ketones; extra 5-20%; fluids"],
        ["School", "Test, inject, eat, treat a low, phone; NCPCR 2023, CBSE exam rules"],
        ["Teens", "Missed doses, distress, eating disorder, transition"],
        ["Targets", "HbA1c 6.5% or less with technology, else 7% or less (ISPAD 2024)"],
        ["Screening", "TSH, tTG-IgA at diagnosis; ACR and eyes from 11 years or puberty with 2-5 years' disease"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with thirst, polyuria or weight loss",
        steps: [
          { label: "Finger-prick glucose now", detail: "Never postpone to a fasting sample", tone: "warn" },
          { label: "Glucose 200 mg/dL or more with symptoms", detail: "Diabetes confirmed", tone: "decision" },
          { label: "Check ketones, breathing, consciousness", detail: "Ketone 3 or more, vomiting or acidosis: DKA" },
          { label: "DKA: saline and urgent transfer", detail: "10 mL/kg; 20 mL/kg if shock", tone: "warn" },
          { label: "No DKA: start SC insulin the same day", detail: "Day care or short admission" },
          { label: "Teach, write a school plan, phone daily", detail: "Daily for 1 week", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Glucose under 70 mg/dL",
        root: "Is the child awake and able to swallow?",
        arms: [
          { label: "Awake", tone: "good", steps: ["Glucose 0.3 g/kg by mouth", "Retest at 15 minutes and repeat if low", "Snack if meal is over 1 hour away"] },
          { label: "Awake but vomiting", tone: "decision", steps: ["Mini-dose glucagon SC", "2-15 years: 1 unit per year of age", "Retest at 30 minutes; phone the team"] },
          { label: "Unconscious or fitting", tone: "warn", steps: ["Nothing by mouth; recovery position", "Glucagon 0.5 mg under 25 kg, 1 mg over", "10% dextrose 2 mL/kg if IV access", "Hospital"] },
        ],
      },
      {
        kind: "ladder",
        heading: "Sick-day ladder by blood ketone",
        steps: [
          { label: "Under 0.6 mmol/L", detail: "Usual insulin, fluids, keep testing", tone: "good" },
          { label: "0.6-1.4 with high glucose", detail: "Extra 5-10% of daily total" },
          { label: "1.5-2.9 with high glucose", detail: "Extra 10-20%; phone the team", tone: "decision" },
          { label: "3.0 or more, or vomiting on", detail: "Hospital now", tone: "warn" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Type 1 diabetes** is autoimmune beta-cell loss; the child needs insulin for life.",
            "Symptoms plus random glucose **200 mg/dL or more** confirm it.",
            "Onset peaks at **5-7 years and at puberty**.",
            "Diabetes **under 6 months** of age needs a genetic test.",
            "It is not caused by sweets, and **nobody is to blame**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Remember the **4 Ts**: Toilet, Thirsty, Tired, Thinner.",
            "**New bedwetting** in a dry child needs a glucose test today.",
            "DKA is mistaken for pneumonia, gastroenteritis or appendicitis.",
            "A dehydrated child who still **passes plenty of urine** has DKA.",
            "Deep fast breathing with a **clear chest** means acidosis.",
            "Acanthosis and obesity suggest **type 2** instead.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Do **glucose and ketones** in the clinic at once.",
            "DKA: ketone 3 or more, with **pH under 7.3 or bicarbonate under 18**.",
            "Do not use HbA1c to rule out diabetes.",
            "Check **TSH and tTG-IgA** at diagnosis.",
            "Send antibodies only when the type is uncertain.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Start **insulin the same day**; never trial tablets.",
            "Give about **0.7-1.0 units/kg/day** before puberty, less in toddlers.",
            "Give 40-50% as long-acting insulin and the rest with meals.",
            "Needs fall in the **honeymoon**, but insulin is not stopped.",
            "Teach injection, testing, lows and sick days before going home.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Give 0.9% saline **10 mL/kg**, or 20 mL/kg if shocked.",
            "Start insulin **0.05-0.1 units/kg/hour** at least 1 hour after fluids.",
            "**Never give an IV insulin bolus** to a child.",
            "Add potassium when it is not high and urine is passed.",
            "Avoid bicarbonate except in life-threatening cases.",
            "Headache, drowsiness or slow pulse: give **mannitol 0.5-1 g/kg** at once.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Low and awake: **glucose 0.3 g/kg**, then retest in 15 minutes.",
            "Unconscious: **glucagon 0.5 mg under 25 kg, 1 mg over 25 kg**.",
            "Sick day: **never stop insulin**.",
            "Test glucose every 1-2 hours and ketones every 2-4 hours.",
            "Ketones 1.5 or more with high glucose: extra **10-20%** of the daily total.",
            "Go to hospital for ketones **3.0 or more**, or continued vomiting.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**School**: write a one-page plan with five parts: test, inject, eat, treat a low, phone.",
            "NCPCR 2023 and CBSE support a meter, insulin and snacks in exams.",
            "A child who is low is **never sent anywhere alone**.",
            "Allow all sport; test first and carry glucose.",
            "**Teenagers**: ask about missed doses, mood and weight worries.",
            "Repeated DKA suggests **insulin omission**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review every **3 months** with HbA1c, growth, injection sites and mood.",
            "Repeat TSH every 1-2 years; repeat coeliac screen at 2 and 5 years.",
            "Check eyes and urine albumin from **11 years or puberty with 2-5 years of disease**.",
            "Prepare for adult care from about 14 years.",
            "Refer DKA, severe lows, poor growth or eating disorder at once.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ISPAD 2024**: HbA1c 6.5% or less with technology, otherwise 7% or less.",
            "**ISPAD 2022**: bicarbonate under 18 mmol/L defines DKA.",
            "**Teplizumab** delays stage 3 from 8 years of age; licensed in the UK in 2025.",
            "Check Indian availability before mentioning it to a family.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to know",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Long-acting insulin", "40-50% of daily total SC once daily", "Lifelong", "Hypoglycaemia"],
            ["Rapid-acting insulin", "50-60% of daily total, split before meals SC", "Lifelong", "Hypoglycaemia; after food in toddlers"],
            ["Glucose", "0.3 g/kg oral", "Repeat at 15 minutes", "Not if unconscious"],
            ["Glucagon", "0.5 mg under 25 kg, 1 mg over, IM or SC", "Single dose", "Vomiting"],
            ["10% dextrose", "2 mL/kg slow IV", "Repeat by glucose", "Extravasation"],
            ["Mannitol", "0.5-1 g/kg IV over 10-15 min", "Repeat once if needed", "For cerebral oedema"],
          ],
        },
        {
          heading: "Mimics of DKA",
          columns: ["Mistaken for", "Shared feature", "What separates DKA"],
          rows: [
            ["Pneumonia", "Fast breathing", "Clear chest, deep breaths, high glucose"],
            ["Gastroenteritis", "Vomiting, dehydration", "Plenty of urine, little or no diarrhoea"],
            ["Appendicitis", "Abdominal pain", "Ketones and polyuria; pain settles with treatment"],
            ["Encephalitis", "Drowsiness", "Glucose and acidosis"],
          ],
        },
        {
          heading: "Severity of DKA",
          columns: ["Grade", "pH", "Bicarbonate"],
          rows: [
            ["Mild", "7.2 to under 7.3", "10 to under 18"],
            ["Moderate", "7.1 to under 7.2", "5 to under 10"],
            ["Severe", "Under 7.1", "Under 5"],
          ],
        },
      ],
      remember: [
        "**4 Ts: Toilet, Thirsty, Tired, Thinner.**",
        "Fast breathing with a clear chest: check glucose.",
        "Fluids first, insulin after an hour, never a bolus.",
        "Glucagon cut-off is **25 kg**.",
        "Mini-glucagon: one unit per year of age, 2-15 years.",
        "Never stop insulin on a sick day.",
        "Ketones 0.6, 1.5, 3.0: watch, act, hospital.",
        "School plan: test, inject, eat, treat a low, phone.",
      ],
    },
  },
  "pediatrics-antibiotics-children-common": {
    checked: "2026-12",
    updated: [
      "WHO 2024: oral amoxicillin 40 mg/kg/dose twice daily for 5 days for chest indrawing; 3 or 5 days for fast breathing",
      "IDSA 2025: use a scoring system to decide whom to test for strep throat",
      "ISPN 2023: cystitis 3-7 days, febrile urinary infection 7-10 days",
      "MoHFW June 2026: 16 fixed-dose combinations prohibited, including amoxicillin with serratiopeptidase",
    ],
    master: {
      heading: "Rational antibiotics in children in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Principle", "Only if bacterial; Access drug; weight-based; shortest course"],
        ["None needed", "Cold, bronchiolitis, croup, viral sore throat, watery diarrhoea, ear fluid without pain"],
        ["Otitis media", "Amoxicillin 80-90 mg/kg/day in 2 doses; 10, 7 or 5-7 days by age"],
        ["Strep throat", "Amoxicillin 50 mg/kg/day (max 1 g) for 10 days, or benzathine penicillin once"],
        ["Pneumonia", "Amoxicillin 40 mg/kg/dose twice daily, 3-5 days"],
        ["Urinary infection", "Cefixime 8 mg/kg/day; cystitis 3-7 days, febrile 7-10 days"],
        ["Dysentery", "Ciprofloxacin 15 mg/kg twice daily for 3 days, or azithromycin by local pattern"],
        ["Impetigo", "Mupirocin; cephalexin 25-50 mg/kg/day if widespread"],
        ["Prescription", "Weight, mg/kg/day, mg per dose, strength, mL, days, review"],
        ["Formulation", "Dispersible tablet, oral syringe, boiled cooled water, discard date"],
        ["Teeth", "No tetracycline under 8 years; short doxycycline is safe"],
        ["Combinations", "Avoid two antibiotics, enzymes, lactobacillus; bans in 2024 and 2026"],
        ["Failure", "Review at 48-72 hours: diagnosis, dose, missed doses, complication, resistance"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Does this child need an antibiotic?",
        steps: [
          { label: "Under 3 months with fever, or a danger sign?", detail: "First dose if indicated, and refer", tone: "warn" },
          { label: "Is there a bacterial focus?", detail: "Bulging eardrum, strep test, fast breathing, urine, blood in stool, skin", tone: "decision" },
          { label: "No focus and well", detail: "No antibiotic; explain and give return advice", tone: "good" },
          { label: "Mild otitis media, 2 years and over", detail: "Pain relief; delayed prescription for 48-72 hours" },
          { label: "Clear focus", detail: "Access drug by weight, short course" },
          { label: "Review at 48-72 hours", detail: "Stop, continue or rethink", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Otitis media: stepping up",
        steps: [
          { label: "Pain relief for every child", detail: "Paracetamol 15 mg/kg/dose" },
          { label: "Amoxicillin high dose", detail: "80-90 mg/kg/day in 2 doses" },
          { label: "Failure at 48-72 hours: check dose and measuring", tone: "decision" },
          { label: "Amoxicillin-clavulanate 14:1", detail: "90 mg/kg/day of amoxicillin" },
          { label: "Ceftriaxone and ENT opinion", detail: "50 mg/kg daily for 3 days", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Viral or strep sore throat?",
        columns: ["Point", "Viral", "Streptococcal"],
        rows: [
          ["Age", "Any, usual under 3 years", "Mostly 5-15 years"],
          ["Cough and runny nose", "Present", "Absent"],
          ["Tonsils", "Red, sometimes ulcers", "Exudate, palatal spots"],
          ["Nodes", "Small or widespread", "Tender, front of neck"],
          ["Action", "No test, no antibiotic", "Test; amoxicillin for 10 days"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Rational use**: right drug, only when needed, right dose by weight, short course.",
            "Most OPD fever, cough and loose stool is **viral**.",
            "Antibiotics do not prevent a cold from becoming pneumonia.",
            "Use **Access** drugs first: amoxicillin, cephalexin, co-trimoxazole.",
            "**Cefixime and azithromycin are Watch drugs**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Overuse comes from doubt, perceived parent pressure and fear of blame.",
            "**Green nasal discharge** is normal recovery, not bacterial proof.",
            "A raised white count alone does not prove bacterial infection.",
            "Leftover syrup and chemist advice add to misuse.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**No antibiotic**: cold, bronchiolitis, croup, viral sore throat, watery diarrhoea.",
            "**Wait and see**: mild otitis media at 2 years and over.",
            "**Treat now**: ear infection under 6 months or with discharge, pneumonia, proven strep throat, urinary infection, dysentery.",
            "**Refer**: fever under 3 months or any danger sign.",
          ],
        },
        {
          title: "Examination",
          points: [
            "A **bulging eardrum** means otitis media; redness alone does not.",
            "Count breathing for a full minute: **50 or more** at 2-11 months, 40 or more at 1-5 years.",
            "Exudate, tender front nodes and no cough suggest strep throat.",
            "Playing and drinking between fever spikes is reassuring.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Test only if the result will **change treatment**.",
            "Use a score to choose whom to test for strep (**IDSA 2025**).",
            "Send **urine culture before the first dose**.",
            "Take blood culture if fever passes 5 days; do not rely on one Widal test.",
            "Non-severe pneumonia needs no X-ray.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Otitis media: **amoxicillin 80-90 mg/kg/day** in 2 doses.",
            "Strep throat: amoxicillin **50 mg/kg/day for 10 days**.",
            "Pneumonia: amoxicillin **40 mg/kg/dose twice daily** for 3-5 days.",
            "Cystitis 3-7 days; febrile urinary infection **7-10 days**.",
            "Widespread impetigo: cephalexin 25-50 mg/kg/day for 7 days.",
            "Write weight, mg, syrup strength, **mL and days**.",
            "250 mg/5 mL amoxicillin: **mL per dose = weight x 0.8**, twice daily.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Review at **48-72 hours**.",
            "If not better, check the **dose and spoon** before changing the drug.",
            "Failed amoxicillin in otitis media: use **14:1 amoxicillin-clavulanate**.",
            "Dispersible tablets suit most homes; no refrigerator is needed.",
            "Give bitter syrup into the cheek after a cold drink.",
            "Repeat a dose vomited **within 30 minutes**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Avoid **tetracycline under 8 years**; stains are permanent.",
            "A short **doxycycline** course is safe for teeth; use it in scrub typhus.",
            "**G6PD deficiency**: avoid nitrofurantoin; co-trimoxazole with caution.",
            "Avoid co-trimoxazole under 6 weeks and ceftriaxone in jaundiced newborns.",
            "After penicillin **anaphylaxis**, avoid beta-lactams until assessed.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Loose stools and rash are common; most are mild.",
            "**Blistering rash or mouth ulcers**: stop the drug and admit.",
            "Swelling behind the ear means **mastoiditis**.",
            "Drooling or muffled voice means a deep neck infection.",
            "Non-blanching rash or stiff neck: give ceftriaxone and transfer.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**June 2026**: India prohibited 16 combinations, including amoxicillin with serratiopeptidase.",
            "**August 2024**: 156 combinations prohibited, 14 with antibiotics.",
            "**WHO 2024**: chest indrawing without danger signs is treated at home with oral amoxicillin.",
            "**IDSA 2025** changed testing advice only; treatment is unchanged.",
          ],
        },
      ],
      tables: [
        {
          heading: "Common oral antibiotics by weight",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amoxicillin (ear, chest)", "80-90 mg/kg/day oral in 2 doses", "3-10 days by site and age", "Loose stools, rash"],
            ["Amoxicillin (throat)", "50 mg/kg/day oral, max 1 g", "10 days", "Rash in EBV"],
            ["Amoxicillin-clavulanate", "40-45 mg/kg/day; 90 mg/kg/day with 14:1", "5-10 days", "Diarrhoea"],
            ["Cephalexin", "25-50 mg/kg/day oral in 3-4 doses", "7 days (skin)", "Penicillin anaphylaxis"],
            ["Cefixime", "8 mg/kg/day oral; enteric 20 mg/kg/day", "3-10 days; enteric 14 days", "Watch drug"],
            ["Azithromycin", "10 mg/kg/day oral; enteric 20 mg/kg/day", "3-5 days; enteric 7 days", "QT prolongation; Watch drug"],
            ["Doxycycline", "2.2 mg/kg twice daily oral", "7 days in scrub typhus", "No long courses under 8 years"],
          ],
        },
        {
          heading: "Antibiotic or not?",
          columns: ["Illness", "Antibiotic?", "Key point"],
          rows: [
            ["Cold with green nose", "No", "Lasts 7-10 days"],
            ["Bronchiolitis or croup", "No", "Support breathing"],
            ["Mild otitis media, 2 years and over", "Wait 48-72 hours", "Pain relief"],
            ["Proven strep throat", "Yes", "10 days"],
            ["Watery diarrhoea", "No", "ORS and zinc"],
            ["Dysentery", "Yes", "3 days"],
          ],
        },
        {
          heading: "Tooth stains",
          columns: ["Cause", "Look", "Permanent?"],
          rows: [
            ["Tetracycline", "Yellow-grey bands", "Yes"],
            ["Short doxycycline course", "None", "No"],
            ["Iron syrup", "Black film", "No"],
            ["Amoxicillin-clavulanate", "Brown surface stain", "No"],
          ],
        },
      ],
      remember: [
        "**Green nose is not a green light.**",
        "**DOSE**: Diagnosis, One narrow drug, Strength and mL, End date.",
        "Bulging counts; redness does not.",
        "Resistant pneumococcus needs more amoxicillin, not clavulanate.",
        "Streptococcus is always sensitive to penicillin.",
        "Check the spoon before you change the drug.",
        "Doxycycline for scrub typhus at any age.",
      ],
    },
  },
};

export default revision;
