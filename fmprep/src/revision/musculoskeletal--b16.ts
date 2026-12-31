import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// begin musculoskeletal-rotator-cuff-disorders
  "musculoskeletal-rotator-cuff-disorders": {
    checked: "2026-12",
    updated: [
      "JOSPT 2025 guideline: clinical diagnosis, less early imaging, active loading over passive machines",
      "FIMPACT 10-year results (BMJ 2025): decompression no better than placebo surgery or exercise",
      "GRASP (Lancet 2021): injection helps at 8 weeks, not over 12 months"
    ],
    master: {
      heading: "Rotator cuff disorders on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Spectrum: tendinopathy, partial tear, full-thickness tear, cuff tear arthropathy"
        ],
        [
          "Muscles",
          "SITS; supraspinatus and infraspinatus by suprascapular nerve, teres minor by axillary, subscapularis by subscapular nerves"
        ],
        [
          "Risk factors",
          "Age, overhead load, smoking, diabetes, trauma, dislocation after 40"
        ],
        [
          "Mechanism",
          "Tendon degeneration near the insertion plus subacromial compression; fatty change is irreversible"
        ],
        [
          "History",
          "Deltoid pain, overhead and night pain; ask about trauma and weakness"
        ],
        [
          "Key signs",
          "Painful arc 60-120 degrees, full passive external rotation, Neer and Hawkins positive"
        ],
        [
          "Signs of a tear",
          "Drop-arm, lag sign, weak external rotation, wasting"
        ],
        [
          "Imaging",
          "None at first; X-ray for trauma or stiffness; ultrasound for tear; MRI before surgery"
        ],
        [
          "Treatment",
          "12-week progressive loading, topical or short oral NSAID, no sling"
        ],
        [
          "Injection",
          "Methylprednisolone 40 mg with lidocaine; short-term gain only"
        ],
        [
          "Surgery",
          "Early repair for acute traumatic tear; no decompression for pain alone"
        ],
        [
          "Refer",
          "Trauma with weakness, infection, tumour, or no progress at 12 weeks"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Painful shoulder: finding cuff disease",
        steps: [
          {
            label: "Red flags or trauma?",
            detail: "Fever, cancer, deformity, sudden loss of elevation: urgent path",
            tone: "warn"
          },
          {
            label: "Test passive external rotation",
            detail: "Lost: capsulitis or arthritis. Full: go on",
            tone: "decision"
          },
          {
            label: "Painful arc 60-120 degrees?",
            detail: "Yes: subacromial source. Pain 120-180: acromioclavicular joint",
            tone: "decision"
          },
          {
            label: "Test strength of each cuff muscle",
            detail: "Repeat after pain relief if doubtful",
            tone: "neutral"
          },
          {
            label: "Painful but strong",
            detail: "Tendinopathy: treat, no scan",
            tone: "good"
          },
          {
            label: "Weak or drop-arm positive",
            detail: "Suspected tear: X-ray and ultrasound",
            tone: "warn"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for cuff pain",
        steps: [
          {
            label: "Explain, modify load, home exercise",
            detail: "One good teaching session; no sling",
            tone: "good"
          },
          {
            label: "Short analgesia",
            detail: "Paracetamol, topical NSAID, or naproxen 250-500 mg twice daily for 1-2 weeks",
            tone: "neutral"
          },
          {
            label: "Progressive loading for 12 weeks",
            detail: "Review at 6 and 12 weeks",
            tone: "good"
          },
          {
            label: "One subacromial injection",
            detail: "Methylprednisolone 40 mg with lidocaine if pain blocks exercise",
            tone: "neutral"
          },
          {
            label: "Ultrasound and referral",
            detail: "No progress at 12 weeks or proven full tear with disability",
            tone: "decision"
          },
          {
            label: "Surgery in selected patients",
            detail: "Repair or reverse replacement, not decompression alone",
            tone: "warn"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Acute traumatic versus degenerative tear",
        columns: [
          "Feature",
          "Acute traumatic",
          "Chronic degenerative"
        ],
        rows: [
          [
            "Onset",
            "Sudden after fall or dislocation",
            "Slow, may be painless"
          ],
          [
            "Muscle on scan",
            "Healthy at first",
            "Wasted, fatty"
          ],
          [
            "Imaging speed",
            "Within days",
            "If exercise fails"
          ],
          [
            "First plan",
            "Early surgical opinion",
            "12 weeks of exercise"
          ],
          [
            "Harm of delay",
            "Retraction, irreparable tear",
            "Usually small"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Rotator cuff** is SITS: supraspinatus, infraspinatus, teres minor, subscapularis.",
            "Disease runs from **tendinopathy** to partial tear, full tear and arthropathy.",
            "It is the **commonest cause** of adult shoulder pain in primary care.",
            "Many tears after 60 are **painless**, so match the scan to the patient."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Age, overhead load, smoking and diabetes** are the main risks.",
            "**Dislocation after 40** often tears the cuff.",
            "The tendon fails near its insertion, where load is high and blood supply limited.",
            "**Fatty change** after a tear does not reverse, so trauma cannot wait."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Neer**: I oedema, II fibrosis, III spur and tear.",
            "**Tear size**: small under 1 cm, medium 1-3, large 3-5, massive over 5 cm.",
            "**Goutallier 3-4** fatty change predicts failed repair.",
            "Always state **acute traumatic or degenerative**."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Pain over the **outer upper arm**, worse overhead and lying on that side.",
            "**Painful but strong** suggests tendinopathy; weak suggests a tear.",
            "Pain on top of the shoulder suggests the **acromioclavicular joint**.",
            "Ask about neck pain, tingling, chest pain and weight loss."
          ]
        },
        {
          title: "Examination",
          points: [
            "**Painful arc 60-120 degrees** with full passive external rotation.",
            "**Jobe** tests supraspinatus; **resisted external rotation** tests infraspinatus.",
            "**Lift-off or belly-press** tests subscapularis; hornblower tests teres minor.",
            "**Drop-arm and lag signs** are specific for a large tear.",
            "If lidocaine restores strength, pain was the cause of weakness."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**No imaging at first** without trauma, weakness, stiffness or red flags.",
            "**X-ray** for trauma, stiffness or suspected calcium.",
            "**Ultrasound** is accurate for full tears, less so for partial tears.",
            "**MRI** is for surgical planning or an unclear ultrasound."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Progressive loading for 12 weeks**, with pain up to 3-4 out of 10 allowed.",
            "No sling, no therapeutic ultrasound machine.",
            "Paracetamol or topical NSAID; oral NSAID for only 1-2 weeks.",
            "**Steroid injection 40 mg** helps at 8 weeks, not over 12 months."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Acute traumatic tear**: urgent imaging and early repair.",
            "Degenerative tear: exercise first, repair if disability persists.",
            "**Decompression** for pain alone is no better than placebo.",
            "Massive tear with arthropathy in the elderly: **reverse shoulder replacement**."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "Fall followed by a **dead arm** with a normal X-ray means acute tear.",
            "Fever with a hot shoulder means **septic arthritis**.",
            "Tears can enlarge and end in cuff tear arthropathy.",
            "Refer routinely if there is no progress at 12 weeks."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**JOSPT 2025** guideline favours clinical diagnosis and active care.",
            "**FIMPACT** at 10 years showed no benefit from decompression.",
            "**GRASP** showed one advice session matches supervised exercise."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs in cuff pain",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Paracetamol",
              "500 mg-1 g oral, up to 4 times daily",
              "As needed",
              "Liver injury in overdose"
            ],
            [
              "Diclofenac 1% gel",
              "3-4 times daily on skin",
              "2-4 weeks",
              "Local rash"
            ],
            [
              "Naproxen",
              "250-500 mg oral twice daily",
              "1-2 weeks",
              "Ulcer, kidney injury, fluid retention"
            ],
            [
              "Methylprednisolone",
              "40 mg with lidocaine, subacromial",
              "Single dose, 2-3 a year at most",
              "Infection, high glucose, skin atrophy"
            ]
          ]
        },
        {
          heading: "Muscle, nerve and test",
          columns: [
            "Muscle",
            "Nerve",
            "Test"
          ],
          rows: [
            [
              "Supraspinatus",
              "Suprascapular",
              "Jobe, drop-arm"
            ],
            [
              "Infraspinatus",
              "Suprascapular",
              "Resisted external rotation, lag sign"
            ],
            [
              "Teres minor",
              "Axillary",
              "Hornblower"
            ],
            [
              "Subscapularis",
              "Subscapular",
              "Lift-off, belly-press"
            ]
          ]
        },
        {
          heading: "Differential diagnosis",
          columns: [
            "Condition",
            "Clue"
          ],
          rows: [
            [
              "Adhesive capsulitis",
              "Passive external rotation lost"
            ],
            [
              "Acromioclavicular arthritis",
              "Pain 120-180 degrees, cross-body test"
            ],
            [
              "C5-C6 radiculopathy",
              "Spurling positive, tingling"
            ],
            [
              "Calcific tendinopathy",
              "Sudden severe pain, calcium on X-ray"
            ],
            [
              "Polymyalgia rheumatica",
              "Over 50, both sides, high ESR"
            ]
          ]
        }
      ],
      remember: [
        "**SITS** muscles; only subscapularis goes to the lesser tuberosity.",
        "Active lost, passive full: **cuff**. Both lost: **capsule**.",
        "**60-120** subacromial, **120-180** acromioclavicular.",
        "Weak after a fall: **scan within days**, not after 12 weeks.",
        "Injection is a **window for exercise**.",
        "Do not shave bone for pain alone."
      ]
    }
  },
// end musculoskeletal-rotator-cuff-disorders
// begin musculoskeletal-nsaids-paracetamol-practice
  "musculoskeletal-nsaids-paracetamol-practice": {
    checked: "2026-12",
    updated: [
      "India, December 2025 (S.O. 6091E): oral immediate-release nimesulide above 100 mg prohibited",
      "India, August 2024: 156 fixed-dose combinations prohibited, including aceclofenac 50 mg with paracetamol 125 mg",
      "IPC, November 2023: mefenamic acid and DRESS alert",
      "NICE NG226 (2022): topical NSAID first for knee osteoarthritis"
    ],
    master: {
      heading: "NSAIDs and paracetamol on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Rule",
          "One NSAID, lowest dose, shortest time, stop date written"
        ],
        [
          "Before prescribing",
          "Stomach, heart, kidney, interactions, pregnancy; blood pressure and eGFR if at risk"
        ],
        [
          "Mechanism",
          "COX-1 loss: ulcer, bleeding; COX-2 loss: thrombosis; both: kidney injury"
        ],
        [
          "First choice",
          "Topical NSAID for knee, hand and sprain; paracetamol for fever and mild pain"
        ],
        [
          "Low risk",
          "Ibuprofen 400 mg three times daily or naproxen 250-500 mg twice daily"
        ],
        [
          "High ulcer risk",
          "Coxib with PPI"
        ],
        [
          "High heart risk",
          "Avoid; naproxen with PPI for days if essential"
        ],
        [
          "Both high, heart failure or eGFR below 30",
          "No oral NSAID"
        ],
        [
          "Paracetamol",
          "Maximum 4 g a day; 2-3 g if frail; 2 g in cirrhosis"
        ],
        [
          "Triple whammy",
          "NSAID, ACE inhibitor or ARB, diuretic: kidney injury in the first month"
        ],
        [
          "Pregnancy",
          "Avoid NSAIDs from 20 weeks"
        ],
        [
          "India law",
          "Nimesulide not under 12 and not above 100 mg oral immediate release; 156 combinations prohibited in 2024"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Before you write an NSAID",
        steps: [
          {
            label: "Can a gel or paracetamol do the job?",
            detail: "Superficial joint, sprain, fever",
            tone: "decision"
          },
          {
            label: "Absolute stops",
            detail: "Active ulcer, eGFR below 30, heart failure, 20 weeks pregnant, suspected dengue, NSAID asthma",
            tone: "warn"
          },
          {
            label: "Score ulcer risk",
            detail: "Over 65, past ulcer, aspirin, steroid, SSRI, anticoagulant",
            tone: "decision"
          },
          {
            label: "Score heart risk",
            detail: "Past infarct, stroke, arterial disease, high blood pressure",
            tone: "decision"
          },
          {
            label: "Look for triple whammy and hidden NSAID",
            detail: "See every strip",
            tone: "warn"
          },
          {
            label: "Prescribe one drug with a stop date",
            detail: "Ibuprofen 400 mg three times daily for 5 days",
            tone: "good"
          },
          {
            label: "Recheck at 1-2 weeks if at risk",
            detail: "Blood pressure, creatinine, potassium",
            tone: "neutral"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Which NSAID?",
        root: "Ulcer risk and heart risk",
        arms: [
          {
            label: "Both low",
            tone: "good",
            steps: [
              "Ibuprofen 400 mg three times daily",
              "or naproxen 250-500 mg twice daily",
              "short course"
            ]
          },
          {
            label: "Ulcer high, heart low",
            tone: "decision",
            steps: [
              "Celecoxib 100-200 mg twice daily",
              "add PPI"
            ]
          },
          {
            label: "Ulcer low, heart high",
            tone: "warn",
            steps: [
              "Avoid if possible",
              "naproxen with PPI for days only"
            ]
          },
          {
            label: "Both high",
            tone: "warn",
            steps: [
              "No oral NSAID",
              "topical, paracetamol, injection, splint"
            ]
          }
        ]
      },
      {
        kind: "compare",
        heading: "Paracetamol versus NSAID",
        columns: [
          "Feature",
          "Paracetamol",
          "NSAID"
        ],
        rows: [
          [
            "Anti-inflammatory",
            "Almost none",
            "Yes"
          ],
          [
            "Main danger",
            "Liver in overdose",
            "Stomach, heart, kidney"
          ],
          [
            "Dengue, pregnancy, ulcer",
            "Preferred",
            "Avoid"
          ],
          [
            "Osteoarthritis",
            "Small benefit",
            "Better; topical first"
          ],
          [
            "Asthma sensitivity",
            "Usually tolerated",
            "May cause bronchospasm"
          ],
          [
            "Daily ceiling",
            "4 g",
            "Ibuprofen 2.4 g, naproxen 1 g, diclofenac 150 mg"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**NSAIDs** block COX and treat pain, fever and inflammation.",
            "**Paracetamol** acts centrally and has little anti-inflammatory effect.",
            "NSAIDs relieve symptoms and **never replace a DMARD**.",
            "Write **one NSAID, lowest dose, stop date**."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**COX-1 loss** causes ulcers and platelet block.",
            "**COX-2 loss** lowers prostacyclin and favours thrombosis.",
            "Prostaglandins keep the **afferent arteriole** open when volume is low.",
            "Leukotriene shift causes **bronchospasm** in sensitive asthma.",
            "**NAPQI** from paracetamol harms the liver when glutathione runs out."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Non-selective**: ibuprofen, naproxen, indomethacin, ketorolac.",
            "**COX-2 preferring**: diclofenac, aceclofenac, nimesulide.",
            "**Coxibs**: celecoxib, etoricoxib; kinder to the stomach only.",
            "**Aspirin** blocks platelets irreversibly for 7-10 days."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**Blood pressure** before every course.",
            "**Creatinine, potassium, haemoglobin** if over 60, at risk, or beyond 2 weeks.",
            "Recheck kidney function **1-2 weeks** after starting in those at risk.",
            "See every strip to find a **hidden second NSAID**."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Topical NSAID** first for knee, hand and sprains.",
            "**Paracetamol 500 mg-1 g**, not above 4 g a day.",
            "Low risk: **ibuprofen 400 mg** three times daily or **naproxen 250-500 mg** twice daily.",
            "High ulcer risk: **coxib plus PPI**.",
            "High heart risk: avoid; naproxen for days if essential."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**eGFR below 30 or heart failure**: no oral NSAID.",
            "**Pregnancy**: avoid from 20 weeks; paracetamol preferred.",
            "**Dengue season fever**: paracetamol only.",
            "**Cirrhosis**: no NSAID; paracetamol up to 2 g a day.",
            "**Children**: no aspirin, no nimesulide."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Triple whammy**: NSAID, ACE inhibitor or ARB, and diuretic.",
            "**Black stools** may be the first sign of an ulcer.",
            "Fever, rash and facial swelling suggest **DRESS**.",
            "Paracetamol above **150 mg/kg** needs hospital and N-acetylcysteine.",
            "Ibuprofen can blunt **low-dose aspirin**; give aspirin 30 minutes earlier."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**Nimesulide** oral immediate release above 100 mg prohibited, December 2025.",
            "**156 combinations** prohibited in August 2024.",
            "**Mefenamic acid** and DRESS alert, November 2023.",
            "**PRECISION**: moderate-dose celecoxib non-inferior to naproxen and ibuprofen."
          ]
        }
      ],
      tables: [
        {
          heading: "Analgesic doses",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Paracetamol",
              "500 mg-1 g oral every 4-6 hours, maximum 4 g",
              "As needed",
              "Liver injury in overdose"
            ],
            [
              "Ibuprofen",
              "400 mg oral 3 times daily",
              "3-10 days",
              "Ulcer, kidney, aspirin interaction"
            ],
            [
              "Naproxen",
              "250-500 mg oral twice daily",
              "5-14 days",
              "Ulcer; add PPI if at risk"
            ],
            [
              "Celecoxib",
              "100-200 mg oral once or twice daily",
              "Short course",
              "Vascular events, kidney"
            ],
            [
              "Etoricoxib",
              "30-60 mg oral once daily",
              "Short course",
              "High blood pressure"
            ],
            [
              "Diclofenac 1% gel",
              "2-4 g per joint 3-4 times daily",
              "2-4 weeks",
              "Local rash"
            ]
          ]
        },
        {
          heading: "Choice by risk",
          columns: [
            "Ulcer risk",
            "Heart risk",
            "Choice"
          ],
          rows: [
            [
              "Low",
              "Low",
              "Ibuprofen or naproxen"
            ],
            [
              "High",
              "Low",
              "Coxib with PPI"
            ],
            [
              "Low",
              "High",
              "Avoid; naproxen with PPI for days"
            ],
            [
              "High",
              "High",
              "No oral NSAID"
            ]
          ]
        },
        {
          heading: "Interactions",
          columns: [
            "With",
            "Result",
            "Do"
          ],
          rows: [
            [
              "ACE inhibitor or ARB plus diuretic",
              "Kidney injury",
              "Avoid"
            ],
            [
              "Low-dose aspirin",
              "Ibuprofen blocks its effect",
              "Aspirin 30 minutes before"
            ],
            [
              "Anticoagulant or SSRI",
              "Bleeding",
              "Paracetamol"
            ],
            [
              "Lithium",
              "Toxic level",
              "Avoid or check level"
            ],
            [
              "Methotrexate",
              "Less clearance",
              "Monitor; avoid in CKD"
            ]
          ]
        }
      ],
      remember: [
        "**SHK-IP**: Stomach, Heart, Kidney, Interactions, Pregnancy.",
        "Coxibs are **not kidney-safe**.",
        "A PPI protects the **stomach only**.",
        "Injections cause ulcers too.",
        "**26A** is the section that prohibits drugs in the public interest.",
        "Two NSAIDs double the harm, not the relief."
      ]
    }
  },
// end musculoskeletal-nsaids-paracetamol-practice
// begin musculoskeletal-methotrexate-hydroxychloroquine
  "musculoskeletal-methotrexate-hydroxychloroquine": {
    checked: "2026-12",
    updated: [
      "AAO revision (November 2025): OCT and wide-field autofluorescence first, visual fields only to confirm",
      "BSR csDMARD guideline (2025): named weekly day, folic acid at least 5 mg weekly on another day, risk-based monitoring",
      "EULAR reproduction update (2024): methotrexate allowed for fathers, hydroxychloroquine continued in pregnancy"
    ],
    master: {
      heading: "Methotrexate and hydroxychloroquine on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Methotrexate dose",
          "10-15 mg once a week, raise to 20-25 mg; 5-7.5 mg if elderly or CKD"
        ],
        [
          "Prescription",
          "Full name, 2.5 mg tablets, number of tablets, named day, 4 weeks"
        ],
        [
          "Folic acid",
          "5 mg weekly or more, not on the methotrexate day"
        ],
        [
          "Do not start if",
          "Pregnancy, eGFR below 30, active liver disease, heavy alcohol, serious infection"
        ],
        [
          "Never combine with",
          "Trimethoprim or co-trimoxazole"
        ],
        [
          "Toxicity signs",
          "Mouth ulcers, fever, bruising, dry cough, jaundice"
        ],
        [
          "Overdose",
          "Stop, admit, folinic acid 15 mg every 6 hours, fluids, antibiotics if febrile"
        ],
        [
          "Lung",
          "New dry cough: stop, SpO2 and X-ray same day; never restart after pneumonitis"
        ],
        [
          "Pregnancy",
          "Methotrexate off at least 1 month before; hydroxychloroquine continues"
        ],
        [
          "Hydroxychloroquine dose",
          "5 mg/kg actual weight or less, maximum 400 mg"
        ],
        [
          "Eye screening",
          "Baseline, then yearly after 5 years; earlier with CKD, tamoxifen, older age, high dose"
        ],
        [
          "Eye tests",
          "OCT and autofluorescence; fields and ERG confirm"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Starting methotrexate safely",
        steps: [
          {
            label: "Can the patient manage a weekly drug?",
            detail: "If not, name a carer or choose another drug",
            tone: "decision"
          },
          {
            label: "Exclude contraindications",
            detail: "Pregnancy, eGFR below 30, liver disease, alcohol, active infection",
            tone: "warn"
          },
          {
            label: "Baseline tests",
            detail: "Count, creatinine, ALT, hepatitis B and C, chest X-ray",
            tone: "neutral"
          },
          {
            label: "Prescribe on a named day",
            detail: "10-15 mg weekly in 2.5 mg tablets",
            tone: "good"
          },
          {
            label: "Add folic acid on another day",
            detail: "5 mg weekly",
            tone: "good"
          },
          {
            label: "Teach-back and warning card",
            detail: "Ulcers, fever, bruising, cough: stop and call",
            tone: "decision"
          },
          {
            label: "Raise every 2-4 weeks",
            detail: "To 20-25 mg; injection if nausea",
            tone: "neutral"
          }
        ]
      },
      {
        kind: "flow",
        heading: "Suspected methotrexate toxicity",
        steps: [
          {
            label: "Ulcers, fever, bruising or daily dosing history",
            detail: "Count the tablets left",
            tone: "warn"
          },
          {
            label: "Stop methotrexate and interacting drugs",
            detail: "NSAID, co-trimoxazole, PPI",
            tone: "warn"
          },
          {
            label: "Admit and test",
            detail: "Count, creatinine, liver tests, cultures",
            tone: "neutral"
          },
          {
            label: "Folinic acid now",
            detail: "15 mg oral or IV every 6 hours; do not wait for a level",
            tone: "good"
          },
          {
            label: "Fluids and infection cover",
            detail: "IV antibiotics in the first hour if febrile and neutropenic",
            tone: "decision"
          },
          {
            label: "Daily counts until recovery",
            detail: "Lowest point may be day 7-14",
            tone: "neutral"
          },
          {
            label: "Find and fix the cause of the error",
            detail: "Report it",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Methotrexate versus hydroxychloroquine",
        columns: [
          "Feature",
          "Methotrexate",
          "Hydroxychloroquine"
        ],
        rows: [
          [
            "Frequency",
            "Once a week",
            "Daily"
          ],
          [
            "Dose basis",
            "Fixed, titrated, kidney function",
            "5 mg/kg actual weight"
          ],
          [
            "Main danger",
            "Marrow, liver, lung",
            "Retina, QT"
          ],
          [
            "Blood monitoring",
            "Regular",
            "Not routine"
          ],
          [
            "Pregnancy",
            "Contraindicated",
            "Continue"
          ],
          [
            "During infection",
            "Hold",
            "Continue"
          ],
          [
            "Key interaction",
            "Trimethoprim",
            "QT-prolonging drugs, tamoxifen"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Methotrexate** is the anchor drug in rheumatoid arthritis.",
            "**Hydroxychloroquine** is the base drug in lupus.",
            "Methotrexate is taken **once a week**; daily use can kill.",
            "Hydroxychloroquine harm is **silent and permanent** in the retina."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Methotrexate raises **adenosine** (benefit) and blocks folate enzymes (harm).",
            "It is stored in cells for weeks and cleared by the **kidney**.",
            "**Folic acid prevents** toxicity; **folinic acid treats** it.",
            "Hydroxychloroquine binds **melanin** in the retina.",
            "Its half-life is over a month, so effect takes 2-6 months."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Methotrexate **10-15 mg weekly**, raise to 20-25 mg.",
            "Write a **named day**, 2.5 mg tablets, 4 weeks' supply.",
            "**Folic acid 5 mg weekly**, not on the same day.",
            "Change to **subcutaneous** if nausea or poor effect above 15 mg.",
            "Hydroxychloroquine **5 mg/kg actual weight** or less, maximum 400 mg."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Before methotrexate: count, creatinine, ALT, **hepatitis B and C**, chest X-ray, pregnancy test.",
            "Before hydroxychloroquine: **weight**, eGFR, tamoxifen use, baseline eyes.",
            "Eye screening **yearly after 5 years**, earlier with risk factors.",
            "**OCT with autofluorescence** first; fields confirm."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Suspect toxicity with **mouth ulcers, fever or bruising**.",
            "Stop the drug, admit and count tablets.",
            "**Folinic acid 15 mg every 6 hours** at once.",
            "Neutropenic fever needs IV antibiotics **within the first hour**.",
            "Counts may keep falling for **7-14 days**."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: stop methotrexate at least 1 month before; continue hydroxychloroquine.",
            "**Fathers** may stay on methotrexate.",
            "**CKD**: halve methotrexate at eGFR 30-59, avoid below 30.",
            "**Elderly**: start 5-7.5 mg weekly with a carer checking.",
            "**Alcohol**: advise none, or rare and small."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Dry cough or breathlessness**: stop methotrexate, X-ray the same day.",
            "ALT above **3 times** the limit or 100 U/L: hold.",
            "**Co-trimoxazole** with methotrexate causes marrow failure.",
            "Late retinal damage shows as **bull's-eye maculopathy**.",
            "Hydroxychloroquine can cause **QT prolongation and low glucose**."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**AAO 2025**: OCT and autofluorescence replace fields as first tests.",
            "**BSR 2025**: risk-based monitoring and an agreed weekly day.",
            "**EULAR 2024**: methotrexate allowed for men planning a child."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs and doses",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Methotrexate",
              "10-15 mg oral once a week, up to 25 mg",
              "Long term",
              "Ulcers, cytopenia, liver, lung; teratogenic"
            ],
            [
              "Folic acid",
              "5 mg oral weekly, different day",
              "With methotrexate",
              "Not a rescue drug"
            ],
            [
              "Folinic acid",
              "15 mg oral or IV every 6 hours",
              "Until recovery",
              "Rescue in overdose"
            ],
            [
              "Hydroxychloroquine",
              "5 mg/kg actual weight daily, maximum 400 mg",
              "Long term",
              "Retina, QT, low glucose"
            ]
          ]
        },
        {
          heading: "When to hold methotrexate",
          columns: [
            "Finding",
            "Action"
          ],
          rows: [
            [
              "Mouth ulcers",
              "Hold, same-day count"
            ],
            [
              "Neutrophils under 1.6",
              "Hold, repeat"
            ],
            [
              "ALT over 3 times limit or 100 U/L",
              "Hold, find cause"
            ],
            [
              "Infection needing antibiotics",
              "Hold until recovered"
            ],
            [
              "Dry cough",
              "Stop, X-ray"
            ],
            [
              "Pregnancy",
              "Stop, urgent referral"
            ]
          ]
        },
        {
          heading: "Dangerous partners",
          columns: [
            "Drug",
            "Partner",
            "Result"
          ],
          rows: [
            [
              "Methotrexate",
              "Trimethoprim, co-trimoxazole",
              "Pancytopenia"
            ],
            [
              "Methotrexate",
              "NSAID in CKD",
              "High level"
            ],
            [
              "Methotrexate",
              "Leflunomide",
              "Liver and marrow harm"
            ],
            [
              "Hydroxychloroquine",
              "Macrolide, amiodarone",
              "QT prolongation"
            ],
            [
              "Hydroxychloroquine",
              "Tamoxifen",
              "Retinopathy"
            ]
          ]
        }
      ],
      remember: [
        "**Methotrexate Monday, Folic Friday.**",
        "**Folinic rescues, folic prevents.**",
        "**5 mg/kg and 5 years** for hydroxychloroquine.",
        "A 44 kg woman needs **200 mg**, not 400 mg.",
        "Ulcers in the mouth mean check the marrow.",
        "Ask about **contraception at every refill**."
      ]
    }
  },
// end musculoskeletal-methotrexate-hydroxychloroquine
// begin musculoskeletal-early-ra-treat-to-target
  "musculoskeletal-early-ra-treat-to-target": {
    checked: "2026-12",
    updated: [
      "EULAR 2025 update: methotrexate with a short steroid bridge, biologic added at 3-6 months without prognostic grading, caution against stopping treatment",
      "Boolean 2.0 remission (2022): patient global limit raised from 1 to 2",
      "BSR csDMARD guideline 2025: risk-based monitoring under shared care"
    ],
    master: {
      heading: "Early RA and treat-to-target on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Persistent small-joint synovitis in the first 6 months; best window is 12 weeks"
        ],
        [
          "Suspect",
          "Stiffness over 30 minutes, swelling, squeeze pain; DIP spared"
        ],
        [
          "Refer",
          "Within 3 working days, without waiting for serology"
        ],
        [
          "2010 criteria",
          "Joints 5, serology 3, acute phase 1, duration 1; 6 or more of 10"
        ],
        [
          "Tests",
          "ESR, CRP, rheumatoid factor, anti-CCP, X-ray hands and feet, hepatitis B and C, chest X-ray"
        ],
        [
          "Mimics",
          "Chikungunya, parvovirus, psoriasis, lupus, gout, osteoarthritis"
        ],
        [
          "First drugs",
          "Methotrexate 10-15 mg weekly to 20-25 mg with folic acid"
        ],
        [
          "Bridge",
          "Prednisolone 10-15 mg daily, stopped by about 3 months; or one IM dose"
        ],
        [
          "CDAI",
          "Tender + swollen + patient + physician; cut-offs 2.8, 10, 22"
        ],
        [
          "DAS28",
          "Cut-offs 2.6, 3.2, 5.1"
        ],
        [
          "Deadlines",
          "50% better at 3 months, target at 6 months"
        ],
        [
          "If missed",
          "Add a biologic; JAK inhibitor after risk check; triple therapy if cost prevents it"
        ],
        [
          "Remission",
          "Stop steroid first; reduce DMARD slowly; do not stop all"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Swollen small joints: first visit",
        steps: [
          {
            label: "Is there true swelling?",
            detail: "Boggy, not bony; squeeze MCP and MTP",
            tone: "decision"
          },
          {
            label: "Exclude infection",
            detail: "Single hot joint: aspirate the same day",
            tone: "warn"
          },
          {
            label: "Look for mimics",
            detail: "Viral fever, psoriasis, lupus, gout",
            tone: "neutral"
          },
          {
            label: "Send tests",
            detail: "CRP, ESR, anti-CCP, rheumatoid factor, X-ray hands and feet",
            tone: "neutral"
          },
          {
            label: "Score the 2010 criteria",
            detail: "6 or more of 10 is definite RA",
            tone: "decision"
          },
          {
            label: "Refer within 3 working days",
            detail: "Even if serology is negative",
            tone: "good"
          },
          {
            label: "DMARD within 3 months of onset",
            detail: "Methotrexate with steroid bridge",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Treat-to-target steps",
        steps: [
          {
            label: "Start methotrexate and bridge",
            detail: "10-15 mg weekly; prednisolone 10-15 mg daily",
            tone: "good"
          },
          {
            label: "Score every 1-3 months",
            detail: "CDAI or DAS28",
            tone: "neutral"
          },
          {
            label: "Raise the dose",
            detail: "20-25 mg weekly; subcutaneous if needed",
            tone: "neutral"
          },
          {
            label: "3 months: at least 50% better?",
            detail: "If not, check adherence and adjust",
            tone: "decision"
          },
          {
            label: "6 months: target reached?",
            detail: "CDAI 10 or less, ideally 2.8 or less",
            tone: "decision"
          },
          {
            label: "Add a biologic",
            detail: "TB, hepatitis B and C screen first; JAK inhibitor after risk check",
            tone: "warn"
          },
          {
            label: "Sustained remission",
            detail: "Off steroid, reduce slowly, never stop suddenly",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "DAS28 versus CDAI",
        columns: [
          "Feature",
          "DAS28",
          "CDAI"
        ],
        rows: [
          [
            "Blood test",
            "ESR or CRP needed",
            "None"
          ],
          [
            "Calculation",
            "Weighted formula",
            "Simple addition"
          ],
          [
            "Globals used",
            "Patient",
            "Patient and physician"
          ],
          [
            "Remission",
            "Under 2.6",
            "2.8 or less"
          ],
          [
            "High activity",
            "Over 5.1",
            "Over 22"
          ],
          [
            "Best use",
            "Trials, hospital clinic",
            "Any OPD"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Early RA** means symptoms for under 6 months.",
            "Best results come from a DMARD **within 12 weeks** of onset.",
            "Median delay to a DMARD in India was still **12 months** in 2021.",
            "**Undifferentiated arthritis** has true swelling but no diagnosis yet."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**Citrullination** in lung and gum tissue leads to anti-CCP, often years earlier.",
            "**TNF, IL-6 and IL-1** drive synovitis; pannus and osteoclasts erode bone.",
            "**Smoking with the shared epitope** raises risk most.",
            "Early inflammation is more reversible: the **window of opportunity**."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Stiffness over 30 minutes**, symmetrical swelling, weak grip.",
            "Wrists, **MCP, PIP and MTP** are involved; DIP is spared.",
            "**Squeeze test** across knuckles and toes.",
            "Swelling is **boggy** in RA, **bony** in osteoarthritis.",
            "Before 6 weeks consider **viral arthritis**, above all chikungunya."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "Needs at least **one swollen joint** with no better explanation.",
            "Joints 0-5, serology 0-3, acute phase 0-1, duration 0-1.",
            "**6 or more of 10** is definite RA.",
            "High positive serology is over **3 times** the limit.",
            "Criteria classify; they must not **delay treatment**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**ESR, CRP, rheumatoid factor, anti-CCP** and X-ray of hands and feet.",
            "**Anti-CCP** is about 95% specific.",
            "Negative serology **does not exclude** RA.",
            "Before a DMARD: count, creatinine, ALT, hepatitis B and C, chest X-ray.",
            "**CDAI** needs no blood test: add four numbers."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Methotrexate 10-15 mg weekly**, raised to 20-25 mg, with folic acid.",
            "**Prednisolone 10-15 mg daily** as a bridge, stopped by about 3 months.",
            "Or **methylprednisolone 80-120 mg IM** once.",
            "If unsuitable: leflunomide or sulfasalazine.",
            "**Never steroid alone.**"
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Score every **1-3 months** until target.",
            "**3 months**: at least 50% better. **6 months**: target reached.",
            "If missed, **add a biologic** after TB and hepatitis screening.",
            "**JAK inhibitor** only after weighing heart, clot and cancer risk.",
            "In remission stop **steroid first**; stopping everything causes flares."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy plan**: hydroxychloroquine or sulfasalazine, not methotrexate or leflunomide.",
            "**Elderly onset** may copy polymyalgia.",
            "**Latent TB** needs treatment before a TNF inhibitor.",
            "Heart risk is about **1.5 times** normal: treat all risk factors."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "One hot joint is **septic** until aspirated.",
            "Neck pain with limb signs suggests **atlantoaxial subluxation**.",
            "Red painful eye suggests **scleritis**.",
            "High anti-CCP, early erosions and smoking predict a **poor outcome**."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer within **3 working days**; specialist review within 3 weeks.",
            "Teleconsult and start under guidance if access is poor.",
            "**EULAR 2025**: no prognostic grading after methotrexate fails.",
            "Hand and foot X-rays **yearly** in the first years."
          ]
        }
      ],
      tables: [
        {
          heading: "First drugs in early RA",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Methotrexate",
              "10-15 mg oral weekly, to 20-25 mg",
              "Long term",
              "Cytopenia, liver, lung; teratogenic"
            ],
            [
              "Folic acid",
              "5 mg oral weekly, another day",
              "With methotrexate",
              "None important"
            ],
            [
              "Prednisolone",
              "10-15 mg oral daily",
              "Stop by about 3 months",
              "High glucose, infection, bone loss"
            ],
            [
              "Methylprednisolone",
              "80-120 mg IM",
              "Once",
              "High glucose"
            ],
            [
              "Sulfasalazine",
              "Up to 1 g oral twice daily",
              "Long term",
              "Rash, cytopenia"
            ],
            [
              "Leflunomide",
              "20 mg oral daily",
              "Long term",
              "Liver, blood pressure; teratogenic"
            ]
          ]
        },
        {
          heading: "Activity cut-offs",
          columns: [
            "Level",
            "CDAI",
            "DAS28"
          ],
          rows: [
            [
              "Remission",
              "2.8 or less",
              "Under 2.6"
            ],
            [
              "Low",
              "Up to 10",
              "2.6 to 3.2"
            ],
            [
              "Moderate",
              "Over 10 to 22",
              "Over 3.2 to 5.1"
            ],
            [
              "High",
              "Over 22",
              "Over 5.1"
            ]
          ]
        },
        {
          heading: "2010 criteria",
          columns: [
            "Domain",
            "Maximum",
            "Top score needs"
          ],
          rows: [
            [
              "Joints",
              "5",
              "Over 10 joints, at least 1 small"
            ],
            [
              "Serology",
              "3",
              "Over 3 times the upper limit"
            ],
            [
              "Acute phase",
              "1",
              "Raised ESR or CRP"
            ],
            [
              "Duration",
              "1",
              "6 weeks or more"
            ]
          ]
        }
      ],
      remember: [
        "**Three S**: Stiffness, Swelling, Squeeze.",
        "**3 days, 3 weeks, 3 months, 6 months.**",
        "CDAI **2.8, 10, 22**; DAS28 **2.6, 3.2, 5.1**.",
        "Refer on **swelling**, not serology.",
        "Steroid is a **bridge, not a road**.",
        "TB screen before every biologic.",
        "DIP out, MTP in."
      ]
    }
  },
// end musculoskeletal-early-ra-treat-to-target
};

export default revision;
