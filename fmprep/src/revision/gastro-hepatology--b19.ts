import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// <gastro-hepatology-cirrhosis-outpatient-checklist>
"gastro-hepatology-cirrhosis-outpatient-checklist": {
  checked: "2026-12",
  updated: [
    "Baveno VIII, 2026: recompensation criteria refined; advanced chronic liver disease is the preferred term",
    "EASL 2025: guideline on abdominal surgery in cirrhosis",
    "MELD 3.0 adds female sex and albumin"
  ],
  master: {
    heading: "Cirrhosis clinic in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "Compensated: no event; decompensated: ascites, variceal bleed or encephalopathy"
      ],
      [
        "Cause",
        "Alcohol, MASLD, hepatitis B and C; remove or treat"
      ],
      [
        "Child-Pugh",
        "ABCDE; A 5-6, B 7-9, C 10-15"
      ],
      [
        "MELD",
        "Bilirubin, INR, creatinine, sodium; refer at 15 or first event"
      ],
      [
        "Liver cancer",
        "Ultrasound with or without AFP every 6 months"
      ],
      [
        "Varices",
        "Skip endoscopy if under 20 kPa and platelets over 150,000"
      ],
      [
        "Carvedilol",
        "6.25 to 12.5 mg daily; hold if systolic BP below 90"
      ],
      [
        "Nutrition",
        "35 kcal/kg, protein 1.2-1.5 g/kg, bedtime snack"
      ],
      [
        "Vaccines",
        "Hepatitis A and B, influenza, pneumococcal, Tdap, zoster"
      ],
      [
        "Pain",
        "Paracetamol up to 2 g a day; no NSAIDs"
      ],
      [
        "Driving",
        "Stop after overt encephalopathy until reassessed"
      ],
      [
        "Discharge",
        "Contact 48-72 hours, visit in 7 days, bloods, dates"
      ],
      [
        "Red flags",
        "Bleeding, confusion, fever, low urine, new jaundice"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Every cirrhosis visit",
      steps: [
        {
          label: "Any bleeding, confusion, fever or low urine?",
          detail: "Yes: admit today",
          tone: "warn"
        },
        {
          label: "Weight, BP, asterixis, ascites",
          detail: "Ask alcohol, stools, drugs, falls"
        },
        {
          label: "Bloods and scores",
          detail: "Child-Pugh and MELD-Na"
        },
        {
          label: "MELD 15 or more, or any decompensation?",
          detail: "Yes: transplant assessment",
          tone: "decision"
        },
        {
          label: "Check dates",
          detail: "Ultrasound 6-monthly, endoscopy, vaccines"
        },
        {
          label: "Food and medicines",
          detail: "Bedtime snack; no NSAIDs or sedatives"
        },
        {
          label: "Write the next date and warning signs",
          detail: "3-6 months compensated; 1-3 months decompensated",
          tone: "good"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Pain ladder in cirrhosis",
      steps: [
        {
          label: "Heat, exercise, physiotherapy",
          tone: "good"
        },
        {
          label: "Paracetamol 500 mg every 6 hours",
          detail: "Maximum 2 g a day",
          tone: "good"
        },
        {
          label: "Local options",
          detail: "Joint injection; brief topical NSAID in compensated disease"
        },
        {
          label: "Neuropathic pain: low-dose gabapentin",
          detail: "100-300 mg at night, adjust for kidney function",
          tone: "decision"
        },
        {
          label: "Opioid as last resort",
          detail: "Small dose, long interval, with lactulose",
          tone: "warn"
        }
      ]
    },
    {
      kind: "compare",
      heading: "Compensated or decompensated",
      columns: [
        "Point",
        "Compensated",
        "Decompensated"
      ],
      rows: [
        [
          "Events",
          "None",
          "Ascites, bleed or encephalopathy"
        ],
        [
          "Median survival",
          "More than 12 years",
          "About 2 years"
        ],
        [
          "Main aim",
          "Prevent first event",
          "Prevent next event, transplant"
        ],
        [
          "Visits",
          "3-6 monthly",
          "1-3 monthly"
        ],
        [
          "Metformin",
          "May continue if eGFR allows",
          "Stop"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Decompensation** means ascites, variceal bleeding or overt encephalopathy, now or before.",
          "Median survival falls from **over 12 years to about 2 years** after it.",
          "Main causes in India: **alcohol, MASLD, hepatitis B and C**.",
          "**Remove the cause** first; liver function can recover."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "Kidneys depend on **prostaglandins**, so NSAIDs cause kidney failure.",
          "An overnight fast acts like **2-3 days of starvation**.",
          "**Muscle clears ammonia**, so never restrict protein."
        ]
      },
      {
        title: "Classification that matters",
        points: [
          "**Child-Pugh**: albumin, bilirubin, clotting, distension, encephalopathy.",
          "Class **A 5-6, B 7-9, C 10-15**.",
          "**MELD** uses bilirubin, INR and creatinine; MELD-Na adds sodium.",
          "**MELD 3.0** adds albumin and female sex.",
          "Refer for transplant at **MELD 15** or first decompensation."
        ]
      },
      {
        title: "Examination",
        points: [
          "Record **weight, BP, asterixis, ascites and oedema** every time.",
          "**Fewer than 10 animals in 60 seconds** suggests covert encephalopathy.",
          "Five chair stands over **15 seconds** suggests frailty.",
          "Use **dry weight**, because ascites hides wasting."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Bloods every **3-6 months**, or 1-3 months if decompensated.",
          "**Ultrasound every 6 months** with or without AFP.",
          "Nodule of **1 cm or more**: multiphase CT or MRI.",
          "Skip endoscopy if **stiffness below 20 kPa and platelets above 150,000**.",
          "**New ascites is always tapped.**"
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Carvedilol** 6.25 mg, then 12.5 mg daily, for significant portal hypertension.",
          "**Spironolactone 100 mg with furosemide 40 mg**; check electrolytes in 1-2 weeks.",
          "**Lactulose** to 2-3 soft stools a day.",
          "**Energy 35 kcal/kg and protein 1.2-1.5 g/kg**.",
          "Add a **late-evening snack** with about 50 g carbohydrate."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Paracetamol up to 2 g a day** is the safest painkiller.",
          "Avoid **NSAIDs, COX-2 inhibitors, codeine and benzodiazepines**.",
          "**Vaccines**: hepatitis A and B, influenza, pneumococcal.",
          "Check **anti-HBs** 1-2 months after the hepatitis B course.",
          "Use a **PPI only for a clear reason**."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**Driving** stops after overt encephalopathy until formal reassessment.",
          "**Elective surgery** needs Child-Pugh, MELD and specialist advice.",
          "Avoid **oestrogen** in decompensated disease.",
          "**Metformin** stops in decompensation or heavy drinking."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "About **26%** are readmitted within 30 days.",
          "Contact in **48-72 hours** and see within **7 days** after discharge.",
          "Call for gain over **2 kg in a week**, or fewer than 2 stools on lactulose.",
          "Give **albumin 8 g per litre** after removing over 5 L of ascites.",
          "Admit for bleeding, confusion, fever or low urine."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**Baveno VIII 2026** refined the criteria for recompensation.",
          "**Advanced chronic liver disease** is now the preferred term.",
          "**EASL 2025** covers abdominal surgery in cirrhosis."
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
            "Carvedilol",
            "6.25-12.5 mg oral daily",
            "Long term",
            "Asthma, systolic BP below 90"
          ],
          [
            "Spironolactone",
            "100-400 mg oral daily",
            "Long term, titrate",
            "High potassium"
          ],
          [
            "Lactulose",
            "15-30 mL oral 2-3 times daily",
            "Long term after encephalopathy",
            "Dehydration"
          ],
          [
            "Rifaximin",
            "550 mg oral twice daily",
            "After recurrence",
            "Cost"
          ],
          [
            "Paracetamol",
            "500 mg oral 6-hourly",
            "Short course; maximum 2 g a day",
            "Hidden in combinations"
          ]
        ]
      },
      {
        heading: "Child-Pugh",
        columns: [
          "Item",
          "1",
          "2",
          "3"
        ],
        rows: [
          [
            "Bilirubin",
            "Below 2",
            "2-3",
            "Above 3"
          ],
          [
            "Albumin",
            "Above 3.5",
            "2.8-3.5",
            "Below 2.8"
          ],
          [
            "INR",
            "Below 1.7",
            "1.7-2.3",
            "Above 2.3"
          ],
          [
            "Ascites",
            "None",
            "Mild",
            "Moderate or severe"
          ],
          [
            "Encephalopathy",
            "None",
            "1-2",
            "3-4"
          ]
        ]
      },
      {
        heading: "Calendar",
        columns: [
          "Task",
          "When"
        ],
        rows: [
          [
            "Ultrasound",
            "Every 6 months"
          ],
          [
            "Endoscopy, no varices",
            "2-3 years"
          ],
          [
            "Bloods",
            "3-6 months; 1-3 if decompensated"
          ],
          [
            "Influenza vaccine",
            "Yearly"
          ],
          [
            "After discharge",
            "Within 7 days"
          ]
        ]
      }
    ],
    remember: [
      "**ABCDE** is Child-Pugh.",
      "**5-6, 7-9, 10-15** are A, B, C.",
      "**MELD 15: make the call.**",
      "**Six-monthly scan, for life.**",
      "**Snack at night, no salt in sight, protein is right.**",
      "**2 g paracetamol, 0 NSAID.**",
      "**2-3 stools** on lactulose.",
      "**Confused last week: no driving this week.**"
    ]
  }
},
// </gastro-hepatology-cirrhosis-outpatient-checklist>
// <gastro-hepatology-nsaid-aspirin-gi-protection>
"gastro-hepatology-nsaid-aspirin-gi-protection": {
  checked: "2026-12",
  updated: [
    "Cochrane 2025: PPI reduces NSAID ulcers, relative risk 0.29",
    "ACC/AHA 2025: PPI with dual antiplatelet therapy when GI bleeding risk is present",
    "ACG 2024: test for H. pylori in long-term NSAID users and before daily aspirin",
    "India, 29 December 2025: oral nimesulide above 100 mg prohibited"
  ],
  master: {
    heading: "Gut protection in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "Steps that prevent ulcers and bleeding from NSAIDs and antithrombotics"
      ],
      [
        "Mechanism",
        "COX-1 block, platelet effect, acid; small bowel by bile and bacteria"
      ],
      [
        "GI risk",
        "Complicated ulcer or more than 2 factors high; 1-2 moderate"
      ],
      [
        "CV risk",
        "Heart disease, stroke or need for aspirin"
      ],
      [
        "Low, low",
        "Ibuprofen or naproxen, short course"
      ],
      [
        "High GI, low CV",
        "Avoid, or celecoxib plus PPI"
      ],
      [
        "High CV",
        "Avoid, or naproxen plus PPI"
      ],
      [
        "Both high",
        "No NSAID"
      ],
      [
        "PPI",
        "Pantoprazole 40 mg daily; stop with the NSAID"
      ],
      [
        "H. pylori",
        "Breath or stool test; treat 14 days; confirm cure"
      ],
      [
        "Small bowel",
        "Stop NSAID; PPI does not help"
      ],
      [
        "After bleed",
        "Aspirin same day; anticoagulant about 7 days; NSAID never"
      ],
      [
        "Avoid in",
        "CKD, heart failure, cirrhosis, late pregnancy, dengue"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Before prescribing an NSAID",
      steps: [
        {
          label: "Is an NSAID really needed?",
          detail: "Try exercise, topical gel, paracetamol",
          tone: "decision"
        },
        {
          label: "Kidney, heart failure, cirrhosis or anticoagulant?",
          detail: "Yes: avoid",
          tone: "warn"
        },
        {
          label: "Count GI risk factors",
          detail: "Age, ulcer, high dose, aspirin, steroid, anticoagulant"
        },
        {
          label: "Check cardiovascular risk",
          detail: "Heart attack, stroke, peripheral arterial disease",
          tone: "decision"
        },
        {
          label: "Choose drug and PPI from the grid",
          detail: "Both risks high: no NSAID"
        },
        {
          label: "Test H. pylori if long term",
          detail: "Breath or stool antigen"
        },
        {
          label: "Review at 2-4 weeks and stop early",
          detail: "BP, creatinine, haemoglobin",
          tone: "good"
        }
      ]
    },
    {
      kind: "branch",
      heading: "Restart after an ulcer bleed",
      root: "Haemostasis confirmed at endoscopy",
      arms: [
        {
          label: "Aspirin",
          tone: "good",
          steps: [
            "Secondary prevention: same day with PPI",
            "Primary prevention: stop"
          ]
        },
        {
          label: "P2Y12 inhibitor",
          tone: "decision",
          steps: [
            "Call cardiology",
            "Usually within 5 days"
          ]
        },
        {
          label: "Anticoagulant",
          tone: "decision",
          steps: [
            "About 7 days",
            "Earlier for mechanical valve or recent clot"
          ]
        },
        {
          label: "NSAID",
          tone: "warn",
          steps: [
            "Do not restart",
            "If essential: celecoxib plus PPI"
          ]
        }
      ]
    },
    {
      kind: "compare",
      heading: "Non-selective NSAID or COX-2 inhibitor",
      columns: [
        "Point",
        "Non-selective",
        "COX-2 inhibitor"
      ],
      rows: [
        [
          "Gastric ulcer risk",
          "Higher",
          "About half"
        ],
        [
          "Platelet effect",
          "Yes",
          "No"
        ],
        [
          "Heart risk",
          "Present; naproxen may be lowest",
          "Present"
        ],
        [
          "Kidney risk",
          "Yes",
          "Yes, the same"
        ],
        [
          "With aspirin",
          "More bleeding",
          "Gastric benefit partly lost"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Serious events** occur in about 1-2% of regular NSAID users a year.",
          "**Half of serious bleeds** have no warning pain.",
          "**Enteric coating** does not reduce bleeding risk.",
          "The best protection is **not using the NSAID**."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "**Previous complicated ulcer** is the strongest risk factor.",
          "Others: **age above 65**, high dose, aspirin, steroid, anticoagulant, SSRI and H. pylori.",
          "**Ketorolac and piroxicam** are the worst; low-dose ibuprofen is among the safest."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "NSAIDs block **COX-1 prostaglandins** that protect the mucosa.",
          "Aspirin disables platelets for **7-10 days**.",
          "**Anticoagulants** make existing lesions bleed.",
          "Small-bowel injury comes from **bile and bacteria, not acid**."
        ]
      },
      {
        title: "Classification that matters",
        points: [
          "**High GI risk**: complicated ulcer or more than 2 factors.",
          "**Moderate**: 1-2 factors. **Low**: none.",
          "**Both GI and CV risk high**: use no NSAID.",
          "**HAS-BLED 3 or more**: correct what you can, keep the anticoagulant."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Check **BP, haemoglobin, creatinine and potassium** before long-term use.",
          "Test H. pylori by **breath test or stool antigen**.",
          "Stop **PPI for 2 weeks** and antibiotics for 4 weeks before testing.",
          "Unexplained iron deficiency on NSAIDs: think **small bowel**."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Start with **topical NSAID, exercise and paracetamol**.",
          "**Moderate GI risk**: NSAID plus PPI.",
          "**High GI risk**: avoid, or celecoxib plus PPI if essential.",
          "**High CV risk**: avoid, or naproxen plus PPI for a short time.",
          "**PPI once daily** before breakfast; pantoprazole with clopidogrel."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "Treat H. pylori for **14 days** and confirm cure.",
          "**Eradication does not replace a PPI** in high-risk patients.",
          "**Misoprostol** works but causes diarrhoea and is banned in pregnancy.",
          "Stop the PPI **when the NSAID stops**, unless another reason remains."
        ]
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Resuscitate, IV PPI, **endoscopy within 24 hours**.",
          "**Secondary-prevention aspirin** restarts the day bleeding is controlled.",
          "**Anticoagulant** usually restarts at about 7 days.",
          "**NSAID** does not restart.",
          "With a recent stent, **call cardiology** before stopping any drug."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**CKD, heart failure, cirrhosis**: no NSAID or COX-2 inhibitor.",
          "**Pregnancy**: avoid NSAIDs from 20 weeks.",
          "**Triple whammy**: NSAID, ACE inhibitor or ARB, and diuretic.",
          "**Dengue or unknown fever**: no NSAID or aspirin."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**Cochrane 2025**: PPI cuts NSAID ulcers; one prevented for about 12 treated.",
          "**HEAT 2022**: eradication protected aspirin users for about 2.5 years.",
          "**India 2025**: oral nimesulide above 100 mg is prohibited."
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
            "Pantoprazole",
            "40 mg oral daily",
            "While risk drug continues",
            "Low magnesium"
          ],
          [
            "Omeprazole",
            "20 mg oral daily",
            "While risk drug continues",
            "Not with clopidogrel"
          ],
          [
            "Misoprostol",
            "200 mcg oral 2-4 times daily",
            "While NSAID continues",
            "Diarrhoea; not in pregnancy"
          ],
          [
            "Celecoxib",
            "100-200 mg oral daily",
            "Shortest time",
            "Heart disease, CKD"
          ],
          [
            "Naproxen",
            "250-500 mg oral twice daily",
            "Shortest time",
            "Ulcer, CKD"
          ]
        ]
      },
      {
        heading: "Risk grid",
        columns: [
          "GI risk",
          "Low CV risk",
          "High CV risk"
        ],
        rows: [
          [
            "Low",
            "NSAID alone",
            "Naproxen plus PPI if essential"
          ],
          [
            "Moderate",
            "NSAID plus PPI",
            "Naproxen plus PPI if essential"
          ],
          [
            "High",
            "Celecoxib plus PPI if essential",
            "No NSAID"
          ]
        ]
      },
      {
        heading: "Restart after bleed",
        columns: [
          "Drug",
          "When"
        ],
        rows: [
          [
            "Aspirin, secondary",
            "Same day"
          ],
          [
            "Aspirin, primary",
            "Do not restart"
          ],
          [
            "Clopidogrel or ticagrelor",
            "Within about 5 days, cardiology"
          ],
          [
            "Warfarin or DOAC",
            "About 7 days"
          ],
          [
            "NSAID",
            "Never, as a rule"
          ]
        ]
      }
    ],
    remember: [
      "**Gut and heart first, tablet second.**",
      "**PPI stops at the duodenum.**",
      "**Panto for clopi.**",
      "**Aspirin today, anticoagulant in a week, NSAID never.**",
      "**Two highs, no NSAID.**",
      "**5.6 against 12.3**: CONCERN favours celecoxib plus PPI.",
      "**Kill the bug, keep the PPI.**"
    ]
  }
},
// </gastro-hepatology-nsaid-aspirin-gi-protection>
};

export default revision;
