import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "cardiovascular-bp-measurement-home-ambulatory": {
    checked: "2026-12",
    updated: [
      "ESC 2024: out-of-office BP preferred for diagnosis; three BP categories with matching home and ambulatory cut-offs.",
      "AHA/ACC 2025: home BP recommended to confirm and follow hypertension; cuffless devices and smartwatches not to be relied on.",
      "ICMR STW May 2026: BP at every visit and orthostatic BP at every visit from age 65.",
    ],
    master: {
      heading: "Master revision table - BP measurement",
      columns: ["Heading", "What to write"],
      rows: [
        ["Preparation", "30 min no tobacco, caffeine, exercise; bladder empty; **5 min** seated rest; no talking"],
        ["Position", "Back and arm supported, feet flat, cuff at **heart level**, bare arm"],
        ["Cuff", "Bladder **75-100%** of arm circumference; small cuff reads high"],
        ["Readings", "**3 readings**, 1-2 min apart, average last two; both arms at first visit"],
        ["Auscultation", "Palpate first; deflate 2-3 mmHg/s; Korotkoff **I and V**"],
        ["Cut-offs", "Office **140/90**, home/day **135/85**, 24-h **130/80**, night **120/70**"],
        ["HBPM", "7 days, morning and evening, 2 readings, discard day 1"],
        ["ABPM quality", "**70%** valid; about 20 day and 7 night readings"],
        ["Dipping", "Normal over 10%; reduced 0-10%; riser below 0; extreme over 20%"],
        ["White-coat", "Office high, home normal: lifestyle, yearly check"],
        ["Masked", "Office normal, home high: confirm and treat"],
        ["Device", "Validated upper-arm automatic; not cuffless; yearly check"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Raised office BP to a confirmed label",
        steps: [
          { label: "Office BP 140/90 or more", detail: "Correct cuff, 3 readings, both arms" },
          { label: "180/110 or more, or organ damage?", detail: "Yes: assess and treat the same day", tone: "warn" },
          { label: "Arrange HBPM for 7 days or 24-hour ABPM", detail: "No device: repeat office visits", tone: "decision" },
          { label: "Home 135/85+ or 24-hour 130/80+", detail: "Sustained hypertension: work up and treat", tone: "warn" },
          { label: "Out-of-office BP normal", detail: "White-coat hypertension: lifestyle, repeat yearly", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Reading an ABPM report in six steps",
        steps: [
          { label: "Check quality", detail: "70% valid, about 20 day and 7 night", tone: "decision" },
          { label: "Read the averages", detail: "24 h 130/80, day 135/85, night 120/70" },
          { label: "Compare with office BP", detail: "White-coat, masked or sustained" },
          { label: "Calculate dipping", detail: "(Day - night) / day x 100; normal over 10%" },
          { label: "Match graph with diary", detail: "Drug troughs, siesta, dizziness, morning surge" },
          { label: "Decide on mean values", detail: "Never on one peak", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "White-coat versus masked hypertension",
        columns: ["Feature", "White-coat", "Masked"],
        rows: [
          ["Office BP", "High", "Normal"],
          ["Home or ABPM", "Normal", "High"],
          ["Typical patient", "Anxious, no organ damage", "Smoker, stress, diabetes, CKD, OSA"],
          ["Risk", "Slightly raised", "Close to sustained hypertension"],
          ["Error to avoid", "Over-treatment", "Missing it"],
          ["Action", "Lifestyle, yearly review", "Confirm and treat"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**HBPM** is home monitoring; **ABPM** is a 24-hour worn monitor that includes sleep.",
          "Out-of-office BP is **preferred for diagnosis** when available (ESC 2024).",
          "Indian primary care: white-coat **12%** and masked **19%** (India ABPM study).",
          "Only about **15%** of device models sold in India were validated in one survey.",
          "A single raised reading is **not a diagnosis**, unless BP is severe or organs are damaged.",
        ] },
        { title: "Classification that matters", points: [
          "Hypertension: office **140/90**, home or daytime **135/85**.",
          "Also 24-hour **130/80** and night **120/70** or more.",
          "**White-coat**: office high, home normal, on no drugs.",
          "**Masked**: office normal, home high; risk is close to sustained hypertension.",
          "In treated patients call them **white-coat effect** and **masked uncontrolled** hypertension.",
        ] },
        { title: "Examination", points: [
          "No tobacco, caffeine or exercise for **30 minutes**; empty the bladder.",
          "**Five minutes** seated rest, back supported, feet flat, no talking.",
          "Support the arm at **heart level**; a hanging arm adds about 6.5 mmHg.",
          "Palpate first, inflate 20-30 mmHg higher, then deflate at **2-3 mmHg per second**.",
          "Take **three readings** and average the last two.",
          "Measure both arms once and **use the higher arm**.",
          "Standing BP at **1 and 3 minutes**: a fall of 20/10 is orthostatic hypotension.",
        ] },
        { title: "Investigations", points: [
          "Home record: **7 days**, morning and evening, two readings each, before tablets.",
          "**Discard day 1** and average the rest.",
          "ABPM is valid with **70%** usable readings, about 20 by day and 7 by night.",
          "Night fall over **10%** is normal dipping.",
          "**Reduced dipping** suggests sleep apnoea, CKD, diabetes or a disturbed night.",
          "Confirmed hypertension needs an **organ damage** check: ECG, urine ACR, creatinine, fundus.",
        ] },
        { title: "Differential diagnosis", points: [
          "**Falsely high**: small cuff, talking, full bladder, crossed legs, unsupported arm.",
          "**Falsely low**: large cuff, arm above heart, fast deflation, missed auscultatory gap.",
          "**Pseudohypertension**: stiff calcified arteries, high readings, no organ damage, dizzy on drugs.",
          "Large arm difference: subclavian stenosis, **Takayasu**, coarctation or dissection.",
        ] },
        { title: "Treatment - first line", points: [
          "White-coat hypertension: **lifestyle** advice, risk assessment and yearly out-of-office BP.",
          "Masked hypertension: confirm, then **treat as hypertension**.",
          "Apparent resistance: check cuff, adherence and **home BP** before adding a drug.",
          "Do not raise long-term drugs for **isolated ward readings** without organ damage.",
        ] },
        { title: "Special groups", points: [
          "**AF**: average at least three readings, auscultatory if possible.",
          "**Pregnancy**: use a pregnancy-validated device; 160/110 needs same-day care.",
          "**Children**: right cuff, right arm, centile tables; confirm high automatic readings by auscultation.",
          "**Dialysis**: never use the fistula arm.",
          "**Very large arm**: conical cuff, or validated wrist device at heart level.",
        ] },
        { title: "Complications and red flags", points: [
          "**180/110** with chest pain, deficit, vision loss or confusion is an emergency.",
          "Unequal arm BP with chest or back pain means **dissection** until excluded.",
          "Papilloedema or flame haemorrhages mean **malignant hypertension**.",
        ] },
        { title: "Referral and follow-up", points: [
          "Do **teach-back** and compare the home device with the clinic device yearly.",
          "Buy an **upper-arm, automatic, validated** model with memory and the right cuff.",
          "Review monthly until controlled, then every **3 months**.",
          "Refer for ABPM if office and home readings **disagree** or night hypertension is likely.",
        ] },
        { title: "Latest updates", points: [
          "**ESC 2024**: non-elevated, elevated and hypertension, each with home and ABPM values.",
          "**AHA/ACC 2025**: do not rely on cuffless devices or smartwatches.",
          "**ICMR 2026**: standing BP at every visit from age 65.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs and substances that change the reading",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pseudoephedrine", "60 mg oral", "Effect lasts hours", "Raises BP and pulse; stop and remeasure"],
            ["Ibuprofen", "200-400 mg oral three times daily", "Recheck 1-2 weeks after stopping", "Fluid retention; blunts BP drugs"],
            ["Caffeine or nicotine", "Oral, smoked or chewed", "Avoid 30 minutes before", "Short pressor effect"],
            ["Prazosin", "First dose 0.5-1 mg oral at bedtime", "Titrate slowly", "First-dose syncope; check standing BP"],
            ["Clonidine", "0.1 mg oral twice daily", "Taper when stopping", "Rebound hypertension with missed doses"],
          ],
        },
        {
          heading: "Cut-offs by method (ESC 2024)",
          columns: ["Method", "Elevated", "Hypertension"],
          rows: [
            ["Office", "120/70 to under 140/90", "140/90 or more"],
            ["Home or daytime", "120/70 to under 135/85", "135/85 or more"],
            ["24-hour", "115/65 to under 130/80", "130/80 or more"],
            ["Night", "110/60 to under 120/70", "120/70 or more"],
          ],
        },
        {
          heading: "Dipping patterns",
          columns: ["Pattern", "Night fall in systolic", "Think of"],
          rows: [
            ["Normal dipper", "Over 10% to 20%", "Normal"],
            ["Reduced dipper", "0-10%", "OSA, CKD, diabetes, bad sleep"],
            ["Riser", "Night above day", "Autonomic failure, CKD, heart failure; worst risk"],
            ["Extreme dipper", "Over 20%", "Over-treatment at night, volume depletion"],
          ],
        },
      ],
      remember: [
        "Small cuff, high BP; big cuff, low BP.",
        "Home rule 7-2-2-1: 7 days, 2 sessions, 2 readings, drop day 1.",
        "ABPM rule 70-20-7: 70% valid, 20 day, 7 night.",
        "Home 135/85; 24-hour 130/80; night 120/70.",
        "Masked is missed; white-coat is over-treated.",
        "Palpate first to catch the auscultatory gap.",
        "Resistant hypertension is proved outside the clinic.",
      ],
    },
  },
};

export default revision;
