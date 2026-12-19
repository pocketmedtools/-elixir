import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-substance-use-opioids": {
    checked: "2026-10",
    updated: [
      "ASAM Clinical Considerations (2023): low-dose (micro) and high-dose ED buprenorphine induction for fentanyl and other high-potency synthetic opioids.",
      "ASAM National Practice Guideline for OUD, 2020 Focused Update: buprenorphine induction at COWS 8-12 or more, OST in the ED, OST not conditional on counselling.",
      "SAMHSA 42 CFR Part 8 final rule (2024): earlier methadone take-home doses, telehealth buprenorphine starts; MAT Act (2023) removed the US X-waiver.",
      "FDA (2023): over-the-counter 4 mg naloxone nasal spray, nalmefene nasal spray, weekly or monthly injectable buprenorphine; FDA (2025) rapid initiation of monthly injectable buprenorphine.",
      "AHA focused update on toxicology (2023): in opioid-associated arrest, CPR and ventilation first; naloxone must not delay CPR.",
      "ICD-11 CDDR (WHO, 2024): disorders due to use of opioids 6C43 - harmful pattern 6C43.1, dependence 6C43.2, withdrawal 6C43.4.",
      "India: MANAS narcotics helpline 1933 (2024), Nasha Mukt Bharat Abhiyaan extended to all districts, NACP-V (2021-2026) OST and NSEP.",
    ],
    master: {
      heading: "Master revision table - opioid use disorder",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**OUD** = impaired control over opioid use with tolerance, withdrawal and harm; DSM-5-TR **2 of 11 criteria in 12 months** (mild 2-3, moderate 4-5, severe 6+); ICD-11 **6C43.2 dependence**."],
        ["Epidemiology", "World about **60 million** opioid users (UNODC 2024); India **2.1%** aged 10-75 use opioids, heroin commonest, **about 60 lakh need help**, **8.5 lakh PWID** (2019 national survey)."],
        ["Pathophysiology", "Mu receptor is **Gi-coupled** (cAMP down); VTA dopamine gives reward; chronic use up-regulates cAMP in **locus coeruleus**, so stopping gives the **noradrenergic storm**."],
        ["Intoxication / overdose", "**Coma, pinpoint pupils, RR under 12** - the triad; pethidine and tramadol may not give miosis; non-cardiogenic pulmonary oedema, rhabdomyolysis."],
        ["Withdrawal", "Flu-like, **alert, no seizures**: yawning, lacrimation, rhinorrhoea, **dilated pupils, piloerection**, myalgia, cramps, diarrhoea; heroin onset **6-12 h**, peak 36-72 h; methadone onset 24-48 h, lasts 10-20 days."],
        ["COWS", "11 items, max 48: **5-12 mild, 13-24 moderate, 25-36 moderately severe, over 36 severe**; start buprenorphine at **8-12 or more**."],
        ["Investigations", "Urine opiate immunoassay detects heroin, morphine, codeine **1-3 days**; **misses methadone, buprenorphine, fentanyl, tramadol**; 6-MAM = heroin; LFT, HIV, HBV, HCV, pregnancy, **ECG before methadone**."],
        ["Overdose care", "Ventilate first; **naloxone 0.04-0.1 mg IV titrated** if dependent, **0.4-2 mg** in apnoea, 4 mg nasal; repeat every 2-3 min; observe **4-6 h** (24 h methadone); infusion two-thirds of reversal dose per hour."],
        ["Buprenorphine", "**2-4 mg SL**, day 1 total 8-12 mg (up to 16 mg); maintenance **12-16 mg** (8-24 mg) once daily; **buprenorphine-naloxone 4:1** deters injection; ceiling on respiratory depression."],
        ["Methadone", "Start **10-30 mg**, max **40 mg day 1**, increase 5-10 mg every 3-5 days to **60-120 mg**; QTc over 500 ms reduce or switch; **rifampicin lowers levels**."],
        ["Detox and naltrexone", "Buprenorphine taper over 1-3 weeks or **clonidine 0.1-0.2 mg every 6-8 h** for 7-10 days; **naltrexone 50 mg** only after 7-14 days opioid-free; detox alone relapses in over 80-90%."],
        ["Special groups", "**Pregnancy: OST, never detox**, buprenorphine milder NOWS; pain on OST - continue it and add analgesia; HIV and TB drugs induce methadone metabolism."],
        ["Indian programmes", "**NACO OST centres and NSEP** (NACP-V), **MoHFW Drug Treatment Clinics** (NDDTC AIIMS), NAPDDR, **Nasha Mukt Bharat Abhiyaan**, MANAS 1933, Tele-MANAS 14416, **NDPS Section 64A**."],
        ["Exam one-liners", "OST **halves mortality**; overdose risk peaks after detox or prison release; never stop OST for a positive urine test; titrate naloxone to breathing, not waking."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Opioid use - assess, diagnose and decide the plan",
        steps: [
          { label: "Suspected opioid use in OPD or ward", detail: "Body ache, diarrhoea, requests for syrups or tablets, track marks" },
          { label: "Intoxicated or overdosed?", detail: "Pinpoint pupils, RR under 12: airway, ventilation, naloxone first", tone: "warn" },
          { label: "Take substance history and examine", detail: "Route, last dose, overdose history, alcohol and benzodiazepine co-use, suicidality", tone: "decision" },
          { label: "Apply DSM-5-TR or ICD-11 criteria", detail: "2 or more of 11 criteria; grade mild, moderate or severe" },
          { label: "Score COWS and run baseline tests", detail: "Urine drug screen, LFT, HIV, HBV, HCV, pregnancy test, ECG if methadone" },
          { label: "Offer OST as first choice", detail: "Buprenorphine or methadone maintenance with psychosocial care", tone: "good" },
          { label: "Link to DTC or OST centre and give naloxone", detail: "Follow up every 1-3 days during induction", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Buprenorphine induction guided by COWS",
        steps: [
          { label: "Wait for withdrawal", detail: "12-24 h after heroin, 36-72 h after methadone", tone: "decision" },
          { label: "COWS 8-12 or more?", detail: "If lower, wait and re-score in 1-2 h; fentanyl users consider low-dose induction", tone: "decision" },
          { label: "Give buprenorphine 2-4 mg SL", detail: "Re-score after 1-2 h" },
          { label: "Repeat 2-4 mg if still in withdrawal", detail: "Day 1 total 8-12 mg, up to 16 mg" },
          { label: "Day 2 onwards: total day 1 dose once daily", detail: "Adjust by 2-4 mg to 12-16 mg (8-24 mg)" },
          { label: "Precipitated withdrawal?", detail: "Give more buprenorphine 4-8 mg and symptomatic drugs", tone: "warn" },
          { label: "Stable maintenance", detail: "Supervised dosing, urine tests, counselling, take-home naloxone", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Buprenorphine vs methadone vs naltrexone",
        columns: ["Feature", "Buprenorphine", "Methadone", "Naltrexone"],
        rows: [
          ["Action", "Partial mu agonist, high affinity", "Full mu agonist", "Mu antagonist"],
          ["When to start", "In withdrawal, COWS 8-12 or more", "Any time, start low", "After 7-14 days opioid-free"],
          ["Usual dose", "12-16 mg SL daily", "60-120 mg oral daily", "50 mg oral daily"],
          ["Safety", "Ceiling on respiratory depression", "Induction deaths, QT prolongation", "Overdose if relapse after stopping"],
          ["Retention", "Good", "Best", "Poor"],
          ["Pregnancy", "First line, milder NOWS", "First line", "Not started"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Opioid use disorder** needs 2 or more of 11 DSM-5-TR criteria within 12 months.",
            "Severity: **mild 2-3, moderate 4-5, severe 6 or more** criteria.",
            "ICD-11 codes opioid **dependence as 6C43.2** and withdrawal as 6C43.4.",
            "India 2019: **2.1%** use opioids, heroin commonest, about **60 lakh** need treatment.",
            "Tolerance and withdrawal on prescribed opioids alone do **not** make OUD.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Mu receptor is **Gi-coupled**: lowers cAMP and slows neuron firing.",
            "Reward comes from **dopamine release in the nucleus accumbens**.",
            "Chronic use up-regulates **locus coeruleus** cAMP; stopping causes noradrenaline surge.",
            "**Buprenorphine** is a high-affinity partial agonist: ceiling effect, can precipitate withdrawal.",
            "**Naloxone** lasts 30-90 minutes, shorter than most opioids.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Overdose triad**: coma, pinpoint pupils, respiratory rate under 12 per minute.",
            "**Withdrawal**: yawning, tears, runny nose, dilated pupils, gooseflesh, cramps, diarrhoea.",
            "Withdrawal keeps a **clear sensorium and no seizures**, unlike alcohol.",
            "Heroin withdrawal starts **6-12 hours**, peaks 1-3 days, ends in a week.",
            "Injecting signs: **track marks**, abscesses, tricuspid endocarditis, groin DVT.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Small pupils and coma: **organophosphate**, pontine bleed, clonidine overdose.",
            "Sedative overdose has mid-sized pupils and **no naloxone response**.",
            "Always check **capillary glucose** first in a drowsy patient.",
            "Gastroenteritis mimics withdrawal; **dilated pupils and yawning** favour withdrawal.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; urine tests support and monitor.",
            "Opiate immunoassay **misses methadone, buprenorphine, fentanyl and tramadol**.",
            "**6-MAM** in urine is specific for recent heroin use.",
            "Baseline: **LFT, HIV, HBsAg, anti-HCV**, pregnancy test, ECG before methadone.",
            "Score **COWS**: 11 items, maximum 48; mild 5-12, severe over 36.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Opioid substitution therapy** is first choice; detox alone mostly relapses.",
            "**Buprenorphine** 2-4 mg SL at COWS 8-12, day 1 up to 8-16 mg.",
            "Buprenorphine maintenance **12-16 mg once daily**, range 8-24 mg.",
            "**Methadone** 10-30 mg start, maximum 40 mg day 1, maintenance 60-120 mg.",
            "Add **psychosocial care**, but never make medication wait for it.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Detox option: **buprenorphine taper** over 1-3 weeks, or clonidine 0.1-0.2 mg 6-8 hourly.",
            "Hold clonidine if **systolic BP under 90** or pulse under 60.",
            "**Naltrexone 50 mg** daily only after 7-14 opioid-free days and naloxone challenge.",
            "Symptom relief: **loperamide, ondansetron, dicyclomine**, paracetamol or NSAIDs.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Overdose: **ventilate first**, then naloxone; CPR if pulseless.",
            "Naloxone **0.04-0.1 mg IV** titrated in dependence; 0.4-2 mg in apnoea.",
            "Observe **4-6 hours**, 24 hours after methadone; infusion if recurrent.",
            "Start **buprenorphine in the ED** and give take-home naloxone before discharge.",
            "Admit for alcohol or benzodiazepine **co-dependence**, pregnancy or suicide risk.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: start OST, never detox; buprenorphine gives milder neonatal withdrawal.",
            "Pain on buprenorphine: **continue it, split 8-hourly**, add non-opioid analgesia.",
            "**Rifampicin**, efavirenz and nevirapine lower methadone levels; raise the dose.",
            "Avoid naltrexone in **acute hepatitis or liver failure**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer to **MoHFW Drug Treatment Clinic** or NACO OST centre for OST.",
            "Review every **1-3 days in induction**, weekly until stable, then monthly.",
            "Monitor **LFT** on buprenorphine, **ECG** on methadone, yearly HIV and HCV tests.",
            "Programmes: **NAPDDR, Nasha Mukt Bharat Abhiyaan**, MANAS 1933, NDPS Section 64A.",
            "2023 ASAM: **low-dose or high-dose induction** for fentanyl users.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in opioid use disorder",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Buprenorphine (with or without naloxone)", "2-4 mg SL; day 1 8-12 mg (up to 16); maintenance 12-16 mg daily", "Long term; detox taper 1-3 weeks", "Precipitated withdrawal if early; raised LFT; risky with benzodiazepines"],
            ["Methadone", "10-30 mg oral; maximum 40 mg day 1; maintenance 60-120 mg", "Long term, supervised", "Induction deaths, QT prolongation, rifampicin interaction"],
            ["Naltrexone", "50 mg oral daily", "6 months or longer", "Needs 7-14 days opioid-free; overdose if stopped; avoid in liver failure"],
            ["Naloxone", "0.04-0.1 mg IV titrated; 0.4-2 mg IV/IM in apnoea; 4 mg nasal", "Repeat every 2-3 min; observe 4-6 h", "Short-acting, re-narcotisation; precipitated withdrawal"],
            ["Clonidine", "0.1-0.2 mg oral every 6-8 h", "7-10 days taper", "Hypotension, bradycardia, sedation"],
          ],
        },
        {
          heading: "Opioid intoxication versus withdrawal",
          columns: ["Feature", "Intoxication", "Withdrawal"],
          rows: [
            ["Pupils", "Pinpoint", "Dilated"],
            ["Sensorium", "Drowsy to coma", "Alert, restless"],
            ["Breathing", "Slow, apnoea", "Normal, yawning"],
            ["Secretions", "Dry", "Tears, runny nose, sweating"],
            ["Gut", "Constipation", "Cramps, diarrhoea"],
            ["Danger", "Respiratory arrest", "Rarely dangerous; later overdose"],
          ],
        },
        {
          heading: "DSM-5-TR and COWS grading",
          columns: ["Scale", "Band", "Meaning"],
          rows: [
            ["DSM-5-TR OUD", "2-3 criteria", "Mild"],
            ["DSM-5-TR OUD", "4-5 criteria", "Moderate"],
            ["DSM-5-TR OUD", "6 or more criteria", "Severe"],
            ["COWS", "5-12", "Mild withdrawal"],
            ["COWS", "13-24", "Moderate withdrawal"],
            ["COWS", "25-36", "Moderately severe withdrawal"],
            ["COWS", "Over 36", "Severe withdrawal"],
          ],
        },
      ],
      remember: [
        "Withdrawal: **'everything runs'** - eyes, nose, skin, gut - plus dilated pupils and gooseflesh.",
        "Alcohol withdrawal kills; **opioid overdose kills** - opioid withdrawal rarely does.",
        "No tolerance to **miosis and constipation**.",
        "Start buprenorphine only when **COWS is 8-12 or more**.",
        "Titrate naloxone to **breathing, not waking**; observe 4-6 hours.",
        "Methadone: **start low, go slow**; check QTc.",
        "Pregnant with OUD: **OST, never detox**.",
        "OST **halves mortality**; overdose risk peaks after detox and prison release.",
      ],
    },
  },
};

export default revision;
