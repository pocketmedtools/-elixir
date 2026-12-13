import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "endocrine-diabetes-education": {
    checked: "2026-10",
    updated: [
      "ADA Standards of Care 2026 (Section 5): DSMES at four critical times; telehealth and digital DSMES accepted; screen food insecurity and financial barriers.",
      "ADA 2026: CGM recommended from diagnosis for anyone on insulin or a hypoglycaemia-causing drug, so device training is part of DSMES.",
      "ADA 2026: glucagon prescribed for all on insulin or at high hypoglycaemia risk; routine screening for diabetes distress, depression and disordered eating.",
      "National Standards for DSMES 2022 (ADA/ADCES): six streamlined standards, person-centred and virtual delivery.",
      "ADCES7 self-care behaviours (2020) replace AADE7 wording; FITTER 2016 and FIT India injection recommendations (4 mm needle for all) remain current.",
    ],
    master: {
      heading: "Master revision table - diabetes self-management education",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**DSMES**: ongoing, person-centred process giving **knowledge, skills and confidence** for self-care plus **support** to sustain it; lowers **HbA1c about 0.5-0.6%** (more with over 10 h contact)."],
        ["Burden", "IDF 2025: **589 million** adults worldwide, India about **90 million**; ICMR-INDIAB 2023: **101 million** diabetes, 136 million prediabetes; few reach HbA1c under 7%."],
        ["Framework", "**ADCES7**: healthy coping, healthy eating, being active, taking medication, monitoring, reducing risks, problem solving."],
        ["When", "**Four critical times**: diagnosis; yearly or off target; new complicating factor; life or care transition (including hospital discharge)."],
        ["How", "Needs assessment, **teach-back**, ask-tell-ask, SMART goals, motivational interviewing, groups, family, local language, pictures, telehealth; DAFNE, DESMOND."],
        ["Injection technique", "**4 mm pen needle, 90 degrees, no pinch** for most; pinch in child 6 or under, very thin adult, and syringes (shortest 6 mm); **prime 2 units, hold 10 s, new needle every time**."],
        ["Sites and rotation", "Abdomen (fastest), thigh, buttock, back of arm; **quadrants weekly, 1 cm apart**; palpate for **lipohypertrophy** yearly and with variability."],
        ["Insulin handling", "Cloudy insulin **roll 10, tip 10**; **clear before cloudy**; never mix glargine; **U-40 syringe for U-40 vial, U-100 for U-100**; pens always U-100."],
        ["Storage and sharps", "Unopened **2-8 degrees C**; in use at room temperature **4 weeks** (degludec 8); **matka** if no fridge; discard frozen or heated insulin; sharps in hard lidded container."],
        ["SMBG", "Wash and dry hands, **side of fingertip**, no squeezing; **seven-point profile** or paired testing; targets pre-meal **80-130**, post-meal **under 180 mg/dL**; ISO 15197:2013 accuracy."],
        ["Hypoglycaemia", "Level 1 under 70, level 2 under 54, level 3 needs help; **rule of 15**; **glucagon 1 mg** SC/IM or nasal 3 mg for family use."],
        ["Special groups", "Children (ISPAD), pregnancy (fasting under 95, 1 h under 140, 2 h under 120), elderly (simplify, carers), low literacy, Ramadan, CKD."],
        ["Follow-up and referral", "Check sites yearly, meter data each visit, **meter vs lab yearly**; refer recurrent severe hypos, repeated DKA, pregnancy, new type 1, distress."],
        ["Latest updates", "**ADA 2026**: CGM from diagnosis on insulin or SU; glucagon for all on insulin; distress screening; telehealth DSMES; **National Standards for DSMES 2022**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Erratic glucose in an insulin user: work-up",
        caption: "Look at the patient and the pen before you change the dose.",
        steps: [
          { label: "Unexplained highs, lows or rising insulin dose", tone: "decision" },
          { label: "Watch the patient inject", detail: "Needle length, priming 2 units, 10 s hold, mixing cloudy insulin" },
          { label: "Palpate every injection site", detail: "Rubbery swelling = lipohypertrophy", tone: "warn" },
          { label: "Check syringe strength, storage and expiry", detail: "U-40 vs U-100; heat or freeze damage" },
          { label: "Check meter against lab and SMBG technique", detail: "Difference over 15% = meter or technique error" },
          { label: "Exclude medical causes", detail: "eGFR, TSH, cortisol, coeliac serology, gastroparesis" },
          { label: "Correct technique, rotate, single-use needles", detail: "Cut dose 10-20% when moving to healthy tissue", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Education ladder from diagnosis to ongoing support",
        caption: "Survival skills first, comprehensive education next, then support for life.",
        steps: [
          { label: "Needs assessment", detail: "Beliefs, literacy, vision, dexterity, routine, carer, distress" },
          { label: "Survival skills (day one of insulin)", detail: "Inject, rule of 15, storage, sharps, whom to call", tone: "warn" },
          { label: "Comprehensive DSMES - ADCES7", detail: "Eating, activity, monitoring, risks, problem solving, coping" },
          { label: "Structured programme or group", detail: "DAFNE (type 1), DESMOND (type 2), peer groups, telehealth" },
          { label: "Ongoing support at four critical times", detail: "Yearly review, complications, transitions", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Lipohypertrophy vs lipoatrophy vs insulin allergy",
        columns: ["Feature", "Lipohypertrophy", "Lipoatrophy", "Local insulin allergy"],
        rows: [
          ["Look", "Raised, soft-rubbery swelling", "Depressed, dimpled area", "Red, itchy wheal or plaque"],
          ["Cause", "Same-site injection, needle reuse", "Immune-mediated fat loss", "Hypersensitivity to insulin or excipient"],
          ["Frequency now", "Common", "Rare with analogues", "Rare"],
          ["Effect", "Erratic absorption, lows and highs", "Cosmetic, some variability", "Local discomfort"],
          ["Fix", "Rotate, new needles, cut dose 10-20%", "Change insulin type, rotate", "Antihistamine, change formulation, refer"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**DSMES** builds knowledge, skills and confidence for diabetes self-care, with ongoing support to keep it going.",
            "It lowers **HbA1c by about 0.5-0.6%**; benefit is larger with over 10 hours of contact.",
            "India: about **101 million** with diabetes and 136 million with prediabetes (ICMR-INDIAB 2023).",
            "Fewer than half of people with diabetes ever receive structured education.",
            "Benefit fades in 1-3 years without **ongoing support**, so review education yearly.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**ADCES7**: healthy coping, healthy eating, being active, taking medication, monitoring, reducing risks, problem solving.",
            "**Four critical times**: diagnosis, yearly or off target, new complicating factor, life or care transition.",
            "Levels: **survival skills**, then comprehensive education, then ongoing support.",
            "Models: individual, group, structured programmes (**DAFNE, DESMOND**), peer support, telehealth.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Regular insulin is a **hexamer**, so inject it 30 minutes before meals; rapid analogues 0-15 minutes before.",
            "Absorption is fastest from the **abdomen**; heat, exercise and massage speed it up.",
            "Skin is about **2 mm thick** at all sites whatever the BMI, so 4 mm needles reach fat.",
            "**Lipohypertrophy**: insulin is a local fat growth factor; injecting there gives slow, erratic absorption.",
            "Insulin is a protein that **denatures above about 30 degrees C** or when frozen.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Assess beliefs, **literacy, vision, dexterity and memory** before teaching.",
            "Ask the patient to **show** an injection and a finger-prick test.",
            "Ask about hypoglycaemia, storage, sharps disposal and what they do with readings.",
            "Screen **diabetes distress** (PAID-5, DDS-2), depression (PHQ-9) and insulin omission.",
            "**Palpate all injection sites**; lipohypertrophy is often felt but not seen.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Teach with **teach-back**, ask-tell-ask, pictures and local language; 3-5 messages per visit.",
            "Set one or two **SMART goals** using motivational interviewing.",
            "**4 mm pen needle at 90 degrees**, no pinch in most adults; prime 2 units; hold 10 seconds.",
            "Rotate by **quadrants weekly, 1 cm apart**; use a new needle every time.",
            "Cloudy insulin: **roll 10, tip 10**; mix **clear before cloudy**; never mix glargine.",
            "Match **U-40 syringe to U-40 vial**, U-100 to U-100; never draw from a pen.",
            "Store unopened insulin at **2-8 degrees C**; in use 4 weeks at room temperature; matka without a fridge.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "SMBG: wash and dry hands, **side of fingertip**, new lancet, do not squeeze.",
            "Use **seven-point profiles** or paired testing before visits, not random checks.",
            "Targets: pre-meal **80-130 mg/dL**, post-meal under 180 mg/dL.",
            "**ISO 15197:2013**: 95% of readings within 15 mg/dL below 100, or 15% above.",
            "Meters mislead in shock, dehydration, extreme haematocrit and with sugary fingers.",
            "**Never diagnose diabetes on a glucometer**; compare the meter with the lab yearly.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Rule of 15** for glucose under 70: 15-20 g glucose, recheck in 15 minutes.",
            "Train family in **glucagon 1 mg** SC or IM, or nasal 3 mg where available.",
            "Basal self-titration: **plus 2 units every 3 days** to fasting 80-130; cut 4 units or 10-20% for lows.",
            "Sick days: **never stop basal insulin**; test every 2-4 hours; ketones in type 1.",
            "Before discharge: supervised self-injection, written plan, meter, follow-up in 1-2 weeks.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: age-graded education with parents and school (ISPAD 2022).",
            "**Pregnancy**: fasting under 95, 1 hour under 140, 2 hours under 120 mg/dL.",
            "**Elderly**: simplify regimen, large-window pens, involve carers, relax targets.",
            "Very thin adults and children 6 or under: **lift a skin fold** even with 4 mm.",
            "**Ramadan**: break the fast if glucose under 70 or over 300 mg/dL.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Lipohypertrophy** causes variability and lows; cut dose 10-20% when moving sites.",
            "**U-100 in a U-40 syringe** gives 2.5 times the dose and severe hypoglycaemia.",
            "Insulin omission from cost or distress leads to **DKA**.",
            "Refer for recurrent severe lows, repeated DKA, insulin omission, pregnancy or new type 1.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ADA 2026**: CGM from diagnosis for insulin or sulfonylurea users.",
            "**ADA 2026**: glucagon for all on insulin; screen distress and food insecurity.",
            "**Telehealth DSMES** is now an accepted delivery mode.",
            "**National Standards for DSMES 2022**: six standards, person-centred delivery.",
            "**NP-NCD** screens adults over 30 at Ayushman Arogya Mandir; insulin is on NLEM.",
          ],
        },
      ],
      tables: [
        {
          heading: "Insulins and rescue agents for patient teaching",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Regular human insulin", "SC 30 min before meals", "Lasts 6-8 h", "Hypo if meal delayed; match syringe to vial"],
            ["NPH human insulin", "SC once or twice daily; roll 10, tip 10", "Lasts 12-16 h", "Nocturnal hypos; erratic if unmixed"],
            ["Premix 30/70", "SC twice daily before breakfast and dinner", "Lasts 12-16 h", "Must be resuspended; fixed ratio"],
            ["Aspart / lispro / glulisine", "SC 0-15 min before meals", "Lasts 3-5 h", "Hypo if meal skipped after injection"],
            ["Glargine / degludec", "SC once daily; plus 2 units every 3 days", "Lasts 24 h or more", "Never mix; degludec in use 8 weeks"],
            ["Glucose (rule of 15)", "15-20 g orally", "Recheck after 15 min", "Not if unconscious; pure glucose with acarbose"],
            ["Glucagon", "1 mg SC/IM (0.5 mg under 25 kg); nasal 3 mg", "Single dose; feed once awake", "Nausea; fails in alcohol excess or starvation"],
          ],
        },
        {
          heading: "Needle and technique by patient",
          columns: ["Patient", "Needle", "Angle", "Skin fold"],
          rows: [
            ["Adult, any BMI", "Pen 4 mm", "90 degrees", "No"],
            ["Very thin adult", "Pen 4 mm", "90 degrees", "Yes"],
            ["Child 6 or under", "Pen 4 mm", "90 degrees", "Yes"],
            ["Syringe user", "6 mm (shortest)", "90 degrees", "Yes"],
          ],
        },
        {
          heading: "SMBG frequency by treatment",
          columns: ["Treatment", "Testing", "Why"],
          rows: [
            ["Basal-bolus or pump", "Before meals, bedtime, exercise, driving; or CGM", "Bolus doses, hypo detection"],
            ["Basal insulin alone", "Fasting daily while titrating", "Self-titration"],
            ["Premixed insulin", "Pre-breakfast and pre-dinner", "Adjust each dose"],
            ["Sulfonylurea", "When hypo suspected", "Detect lows"],
            ["Metformin, SGLT2i, DPP-4i, GLP-1 RA", "Not routine", "Educational profiles only"],
            ["Pregnancy", "Fasting and post-meal daily", "Tight targets"],
          ],
        },
      ],
      remember: [
        "**ADCES7 - Cope, Eat, Move, Take, Watch, Protect, Solve.**",
        "**Prime 2, hold 10, rotate 1 cm, new needle every time.**",
        "**4 mm, 90 degrees, no pinch** for nearly every adult.",
        "**Feel before you titrate**: palpate sites before raising insulin.",
        "**U-100 in a U-40 syringe = 2.5 times the dose.**",
        "**Clear before cloudy**; glargine is never mixed.",
        "**Rule of 15**: 15 g, 15 minutes, recheck.",
        "**SMBG only helps if a reading changes an action.**",
      ],
    },
  },
};

export default revision;
