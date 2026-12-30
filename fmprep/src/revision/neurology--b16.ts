import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// <neurology-migraine-women>
"neurology-migraine-women": {
  checked: "2026-12",
  updated: [
    "WHO Medical Eligibility Criteria sixth edition published 3 November 2025; confirm category wording",
    "IHS 2024 acute treatment recommendations include menstrual attacks",
    "2026 cohort: low and similar stroke rates with combined and progestogen-only pills in aura; rules unchanged"
  ],
  master: {
    heading: "Migraine in women in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Pattern",
        "Day -2 to +3 in at least 2 of 3 cycles"
      ],
      [
        "Mechanism",
        "Oestrogen fall triggers pain; high oestrogen promotes aura"
      ],
      [
        "Key history",
        "Aura, drug days, contraception, pregnancy plan"
      ],
      [
        "Examination",
        "BP and fundus every time there is doubt"
      ],
      [
        "Menstrual attack",
        "NSAID early, then triptan"
      ],
      [
        "Mini-prevention",
        "Naproxen 500 mg twice daily for 5-7 days or long-acting triptan"
      ],
      [
        "Aura and contraception",
        "No combined pill; IUD, DMPA, POP or centchroman"
      ],
      [
        "Preconception",
        "Stop topiramate, candesartan, CGRP drugs; no valproate"
      ],
      [
        "Pregnancy attack",
        "Paracetamol, metoclopramide, sumatriptan"
      ],
      [
        "Pregnancy prevention",
        "Propranolol or low-dose amitriptyline if disabling"
      ],
      [
        "Postpartum",
        "Exclude pre-eclampsia, CVT, infection, dural puncture"
      ],
      [
        "Breastfeeding",
        "Paracetamol, ibuprofen, sumatriptan"
      ],
      [
        "Menopause",
        "Venlafaxine or low-dose transdermal oestradiol"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Woman with migraine asks for contraception",
      steps: [
        {
          label: "Ask for a clear aura history",
          detail: "Spreads over 5 minutes, lasts 5-60 minutes",
          tone: "decision"
        },
        {
          label: "Check BP, smoking, age and clot history",
          detail: "Record every risk"
        },
        {
          label: "Aura: no combined pill, patch or ring",
          detail: "Any age",
          tone: "warn"
        },
        {
          label: "Offer an oestrogen-free method",
          detail: "Cu-IUCD, LNG-IUD, DMPA, POP, centchroman",
          tone: "good"
        },
        {
          label: "No aura: assess age and vascular risk",
          detail: "Combined method possible under 35"
        },
        {
          label: "New aura on the pill",
          detail: "Stop today and assess",
          tone: "warn"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Migraine attack in pregnancy",
      steps: [
        {
          label: "Check for a secondary cause",
          detail: "BP, urine protein, neurology",
          tone: "decision"
        },
        {
          label: "Rest, fluids, meal, dark room",
          detail: "Limit caffeine"
        },
        {
          label: "Paracetamol 1 g",
          detail: "Maximum 4 g a day",
          tone: "good"
        },
        {
          label: "Metoclopramide 10 mg",
          detail: "Up to 5 days"
        },
        {
          label: "Sumatriptan 50 mg",
          detail: "If no vascular disease or pre-eclampsia"
        },
        {
          label: "Hospital care",
          detail: "IV fluids, antiemetic, nerve block",
          tone: "warn"
        }
      ]
    },
    {
      kind: "branch",
      heading: "Menstrual migraine choices",
      root: "Attacks around menses",
      arms: [
        {
          label: "Regular cycle, few other attacks",
          tone: "good",
          steps: [
            "Diary",
            "Early NSAID plus triptan",
            "5-7 day mini-prevention"
          ]
        },
        {
          label: "Attacks at other times too",
          tone: "neutral",
          steps: [
            "Daily prevention",
            "Limit painkiller days"
          ]
        },
        {
          label: "Needs contraception, no aura",
          tone: "neutral",
          steps: [
            "Extended pill if low risk",
            "Or desogestrel"
          ]
        },
        {
          label: "Aura present",
          tone: "warn",
          steps: [
            "No oestrogen contraception",
            "Standard prevention",
            "IUD or DMPA"
          ]
        }
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Menstrual window** is day -2 to +3 in at least 2 of 3 cycles.",
          "Women have migraine about **3 times as often** as men.",
          "**Menstrual attacks** last longer and return more often."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "**Falling oestrogen** triggers migraine without aura.",
          "**High oestrogen** makes aura more likely.",
          "**Prostaglandins** explain why NSAIDs help menstrual attacks."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Aura spreads over **5 minutes** and lasts **5-60 minutes**.",
          "Blurred vision during pain is **not enough** to call aura.",
          "Ask about **pill use, pregnancy plan, tobacco and painkiller days**."
        ]
      },
      {
        title: "Investigations",
        points: [
          "A typical history with normal examination needs **no scan**.",
          "Check **BP and fundus**; check urine protein after 20 weeks.",
          "Use **MR venography** when venous thrombosis is possible."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Take **naproxen 500 mg or ibuprofen** early.",
          "Add **sumatriptan 50-100 mg** if there is no vascular disease.",
          "Limit triptan to **under 10 days** a month."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Naproxen twice daily for 5-7 days** can prevent predictable attacks.",
          "Frovatriptan or naratriptan is an alternative **mini-prevention**.",
          "With aura use **IUD, DMPA, POP or centchroman**.",
          "**Stop the combined pill** the day new aura appears."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**Before pregnancy** stop topiramate, candesartan and CGRP drugs.",
          "**Pregnancy**: paracetamol, metoclopramide, then sumatriptan.",
          "**Breastfeeding**: paracetamol, ibuprofen and sumatriptan are suitable.",
          "**Menopause**: low-dose transdermal oestradiol may be used."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "**Thunderclap headache, seizure or weakness** is an emergency.",
          "**BP 140/90 or more** in pregnancy suggests pre-eclampsia.",
          "**Progressive postpartum headache** suggests venous thrombosis."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Review the **diary and BP** at 4-8 weeks.",
          "Refer when **two preventives fail** or aura changes."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "WHO's **sixth eligibility edition** came out in November 2025.",
          "One 2026 cohort was reassuring, but **does not cancel eligibility rules**."
        ]
      }
    ],
    tables: [
      {
        heading: "Drugs by stage",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Naproxen",
            "500 mg oral twice daily",
            "5-7 days around menses",
            "Gastritis; not after 20 weeks"
          ],
          [
            "Sumatriptan",
            "50-100 mg oral",
            "Acute; max 200 mg/day",
            "Not in vascular disease"
          ],
          [
            "Naratriptan",
            "1 mg oral twice daily",
            "5-6 days around menses",
            "Count toward triptan limit"
          ],
          [
            "Paracetamol",
            "1 g oral, max 4 g/day",
            "Acute",
            "Liver disease"
          ],
          [
            "Metoclopramide",
            "10 mg oral",
            "Up to 5 days",
            "Dystonia"
          ],
          [
            "Propranolol",
            "10-20 mg oral twice daily, raise slowly",
            "Prevention",
            "Asthma; watch the newborn"
          ]
        ]
      },
      {
        heading: "Contraception",
        columns: [
          "Situation",
          "Prefer",
          "Avoid"
        ],
        rows: [
          [
            "Aura",
            "Cu-IUCD, LNG-IUD, DMPA, POP, centchroman",
            "Combined pill, patch, ring"
          ],
          [
            "No aura, low risk, under 35",
            "Any suitable method",
            "Smoking with oestrogen"
          ],
          [
            "On topiramate",
            "IUD or DMPA",
            "Pill or implant alone"
          ]
        ]
      },
      {
        heading: "Safe or avoid",
        columns: [
          "Stage",
          "Use",
          "Avoid"
        ],
        rows: [
          [
            "Conception planned",
            "Propranolol, amitriptyline if needed",
            "Valproate, topiramate, candesartan"
          ],
          [
            "Pregnancy",
            "Paracetamol, metoclopramide, sumatriptan",
            "NSAID after 20 weeks, ergot"
          ],
          [
            "Breastfeeding",
            "Paracetamol, ibuprofen, sumatriptan",
            "Ergot, codeine, high-dose aspirin"
          ]
        ]
      }
    ],
    remember: [
      "**Falling oestrogen brings pain; high oestrogen brings aura**",
      "**Day -2 to +3, in 2 of 3 cycles**",
      "**Aura plus combined pill = no**",
      "**P-M-S in pregnancy**: Paracetamol, Metoclopramide, Sumatriptan",
      "**No NSAID after 20 weeks**",
      "**Postpartum headache**: BP, brain veins, back, bugs",
      "**Valproate never** for migraine in fertile women"
    ]
  }
},
// </neurology-migraine-women>
// <neurology-first-seizure-adult>
"neurology-first-seizure-adult": {
  checked: "2026-12",
  updated: [
    "ILAE 2025: four main seizure classes and 21 seizure types",
    "AAN/AES 2015 remains the main first-seizure guideline found; two-year recurrence 21-45%",
    "Indian Form 1A proposal of 3 seizure-free years: no notification confirmed; check transport rules"
  ],
  master: {
    heading: "First adult seizure in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "Seizure without an immediate metabolic, toxic or acute brain cause"
      ],
      [
        "Epilepsy after one",
        "Ten-year recurrence risk 60% or more, or a syndrome"
      ],
      [
        "Mimics",
        "Syncope, arrhythmia, functional seizure, TIA, low glucose"
      ],
      [
        "Provoked causes",
        "Glucose, sodium, calcium, alcohol, drugs, infection, eclampsia"
      ],
      [
        "Indian causes",
        "NCC, tuberculoma, stroke, trauma, CVT"
      ],
      [
        "First tests",
        "Glucose, electrolytes, creatinine, ECG, pregnancy test"
      ],
      [
        "Brain tests",
        "CT if urgent; epilepsy MRI; EEG with sleep if needed"
      ],
      [
        "Two-year recurrence",
        "21-45%, mostly early"
      ],
      [
        "High-risk clues",
        "Old insult, epileptiform EEG, MRI lesion, night seizure"
      ],
      [
        "Treat now",
        "High risk, dangerous consequences or patient preference"
      ],
      [
        "Wait",
        "Normal tests, safe follow-up, informed choice"
      ],
      [
        "Emergency",
        "5 minutes: lorazepam 4 mg IV or midazolam 10 mg IM"
      ],
      [
        "Advice",
        "No driving, heights, open fire or swimming alone"
      ],
      [
        "Follow-up",
        "Neurology in about 2 weeks; review early"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "First seizure: from event to plan",
      steps: [
        {
          label: "Check breathing and glucose",
          detail: "Treat a continuing seizure at 5 minutes",
          tone: "warn"
        },
        {
          label: "Was it a seizure?",
          detail: "Witness, video, ECG",
          tone: "decision"
        },
        {
          label: "Was it provoked?",
          detail: "Glucose, sodium, alcohol, drugs, infection",
          tone: "decision"
        },
        {
          label: "Look for a brain cause",
          detail: "CT if urgent; EEG and MRI"
        },
        {
          label: "Estimate recurrence risk",
          detail: "21-45% overall in 2 years"
        },
        {
          label: "Treat now or wait with the patient",
          detail: "Use risk, work and preference",
          tone: "decision"
        },
        {
          label: "Give written safety advice",
          detail: "Neurology in about 2 weeks",
          tone: "good"
        }
      ]
    },
    {
      kind: "branch",
      heading: "Treat now or wait?",
      root: "One unprovoked seizure",
      arms: [
        {
          label: "Epileptiform EEG or relevant MRI lesion",
          tone: "warn",
          steps: [
            "Higher recurrence",
            "Offer medicine",
            "Early specialist review"
          ]
        },
        {
          label: "Old stroke, infection or trauma",
          tone: "warn",
          steps: [
            "May already meet epilepsy definition",
            "Offer medicine"
          ]
        },
        {
          label: "Normal tests",
          tone: "good",
          steps: [
            "Lower risk",
            "Waiting is reasonable",
            "Safety plan"
          ]
        },
        {
          label: "Clear acute trigger",
          tone: "neutral",
          steps: [
            "Provoked seizure",
            "Treat trigger",
            "No epilepsy label"
          ]
        }
      ]
    },
    {
      kind: "compare",
      heading: "Seizure, syncope and functional seizure",
      columns: [
        "Feature",
        "Seizure",
        "Syncope",
        "Functional seizure"
      ],
      rows: [
        [
          "Eyes",
          "Open",
          "Usually open",
          "Often closed"
        ],
        [
          "Colour",
          "Blue or flushed",
          "Pale",
          "Often normal"
        ],
        [
          "Duration",
          "1-3 minutes",
          "Seconds",
          "Often longer"
        ],
        [
          "Recovery",
          "Confused",
          "Rapid",
          "Variable"
        ],
        [
          "Key test",
          "EEG and MRI",
          "ECG and BP",
          "Video-EEG"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Unprovoked** means no acute metabolic, toxic or brain insult.",
          "Seizures within **24 hours** count as one event.",
          "Epilepsy can follow **one seizure** if ten-year risk is at least 60%."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "Correct **glucose, sodium, calcium and oxygen** problems.",
          "Ask about **alcohol, tramadol and isoniazid**.",
          "Indian causes include **neurocysticercosis, tuberculoma and CVT**."
        ]
      },
      {
        title: "Classification that matters",
        points: [
          "ILAE 2025 has **focal, generalised, unknown and unclassified** groups.",
          "Record the **first symptom**, not just the final convulsion."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Seizure often brings **confusion for minutes**.",
          "Syncope brings **pallor and quick recovery**.",
          "Functional seizures often have **closed eyes** and variable movement."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Everyone needs **glucose, electrolytes, creatinine and ECG**.",
          "**EEG** can be normal in epilepsy.",
          "Use **MRI** for unprovoked seizure and CT for urgent signs."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Treat a convulsion at **5 minutes** as status epilepticus.",
          "Give **lorazepam 4 mg IV** or midazolam 10 mg IM if over 40 kg.",
          "Do **not load routinely** after a stopped single seizure."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "Two-year recurrence is **21-45%**.",
          "Offer medicine with **EEG, MRI or old-injury risk**.",
          "Waiting is fair when **tests are normal** and the patient agrees.",
          "**Levetiracetam** may affect mood; **lamotrigine** may cause rash."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**After 20 weeks or postpartum**, think eclampsia and CVT.",
          "**Alcohol withdrawal** needs benzodiazepine and thiamine.",
          "Avoid **valproate** in women who could become pregnant."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Stop **driving, heights and swimming alone**.",
          "Neurology review is due in **about 2 weeks**.",
          "Teach recovery position and the **5-minute ambulance rule**."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "ILAE 2025 lists **21 seizure types**.",
          "Indian driving changes were **proposed**; confirm the rule in force."
        ]
      }
    ],
    tables: [
      {
        heading: "Drugs",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Lorazepam",
            "4 mg IV slowly",
            "May repeat once after 5 minutes",
            "Breathing depression"
          ],
          [
            "Midazolam",
            "10 mg IM if over 40 kg",
            "Once",
            "Breathing depression"
          ],
          [
            "Levetiracetam",
            "250 mg oral twice daily, then 500 mg twice daily",
            "If treatment is chosen",
            "Mood change; reduce in CKD"
          ],
          [
            "Lamotrigine",
            "25 mg oral daily for 2 weeks, then 50 mg",
            "Slow increase",
            "Rash; valproate interaction"
          ],
          [
            "Thiamine",
            "100 mg or more IV",
            "With glucose if at risk",
            "Rare allergy"
          ]
        ]
      },
      {
        heading: "Mimic comparison",
        columns: [
          "Feature",
          "Seizure",
          "Syncope",
          "Functional seizure"
        ],
        rows: [
          [
            "Start",
            "Sudden or focal warning",
            "Light-headed",
            "Often gradual"
          ],
          [
            "Movement",
            "Rhythmic",
            "Brief jerks",
            "Variable"
          ],
          [
            "Recovery",
            "Minutes of confusion",
            "Rapid",
            "Variable"
          ]
        ]
      },
      {
        heading: "Risk decision",
        columns: [
          "Finding",
          "Action"
        ],
        rows: [
          [
            "Normal EEG and MRI",
            "Waiting is reasonable"
          ],
          [
            "Epileptiform EEG",
            "Offer treatment"
          ],
          [
            "Old brain insult",
            "High risk; offer treatment"
          ],
          [
            "Acute reversible trigger",
            "Treat trigger only"
          ]
        ]
      }
    ],
    remember: [
      "**Seizure? Provoked? Recur?** Ask in that order",
      "**ECG for everyone**",
      "**Normal EEG does not exclude epilepsy**",
      "**Old injury, EEG, MRI, night** - four recurrence clues",
      "**Treatment changes 2-year risk, not lifelong remission**",
      "**Five minutes means status**",
      "**No discharge without driving and water-safety advice**"
    ]
  }
},
// </neurology-first-seizure-adult>
};

export default revision;
