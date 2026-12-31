import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// <respiratory-tb-treatment-interruption>
"respiratory-tb-treatment-interruption": {
  checked: "2026-12",
  updated: [
    "WHO Global TB Report 2026: India treatment success 94% in drug-susceptible TB",
    "NTEP learning module: one month is the line for loss to follow-up in drug-sensitive TB",
    "Category II retreatment with streptomycin withdrawn: regimen now follows DST",
    "Ni-kshay Poshan Yojana Rs 1,000 a month since November 2024"
  ],
  master: {
    heading: "TB treatment gaps in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "NTEP: gap of one month or more is loss to follow-up; WHO: two months"
      ],
      [
        "Relapse",
        "Same strain returns, mostly in the first year"
      ],
      [
        "Causes",
        "Feels well, side effects, wages, migration, alcohol, stigma, no stock"
      ],
      [
        "Mechanism",
        "Persisters regrow; single-drug cover selects resistance"
      ],
      [
        "Ask",
        "Doses taken, longest gap, which tablets, why"
      ],
      [
        "Test",
        "NAAT with rifampicin, isoniazid DST, culture, X-ray, HIV, glucose"
      ],
      [
        "Gap under one month",
        "Same regimen, add missed doses"
      ],
      [
        "Gap one month or more",
        "Record LTFU, re-test, full regimen if sensitive"
      ],
      [
        "Resistant",
        "DR-TB centre; never add one drug"
      ],
      [
        "Support",
        "Supporter, 99DOTS, MERM, video, Rs 1,000 a month"
      ],
      [
        "Tracing",
        "Within 24 hours; protect confidentiality"
      ],
      [
        "Follow-up",
        "6, 12, 18 and 24 months after completion"
      ],
      [
        "Admit",
        "Haemoptysis, hypoxia, confusion, jaundice"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Patient returns after stopping anti-TB drugs",
      steps: [
        {
          label: "Ask dose count, gap and reason",
          detail: "No blame; check Ni-kshay and strips"
        },
        {
          label: "Very ill?",
          detail: "Haemoptysis, hypoxia, confusion, jaundice: admit",
          tone: "warn"
        },
        {
          label: "Gap under one month and well",
          detail: "Same regimen, add missed doses",
          tone: "good"
        },
        {
          label: "Gap one month or more, or symptoms",
          detail: "Record LTFU if one month or more; NAAT and DST",
          tone: "decision"
        },
        {
          label: "Rifampicin and isoniazid sensitive",
          detail: "Full 2HRZE + 4HRE by new weight",
          tone: "good"
        },
        {
          label: "Any resistance",
          detail: "DR-TB centre the same day",
          tone: "warn"
        },
        {
          label: "Fix the cause and follow up",
          detail: "Supporter, digital tool, money, travel plan"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Tracing ladder after a missed dose",
      steps: [
        {
          label: "Same day",
          detail: "Phone the patient on the agreed number"
        },
        {
          label: "Within 24 hours",
          detail: "Supporter, ASHA or ANM makes contact"
        },
        {
          label: "Within a week",
          detail: "Home visit; ask about side effects, wages and alcohol"
        },
        {
          label: "After a week",
          detail: "Medical officer visit and family meeting with consent",
          tone: "decision"
        },
        {
          label: "One month",
          detail: "Record loss to follow-up; keep searching; re-test on return",
          tone: "warn"
        }
      ]
    },
    {
      kind: "compare",
      heading: "Relapse, reinfection or old scar?",
      columns: [
        "Feature",
        "Relapse",
        "Reinfection",
        "Old scar with dead bacilli"
      ],
      rows: [
        [
          "Usual time",
          "First year",
          "Any time, later",
          "Any time"
        ],
        [
          "Symptoms",
          "Yes",
          "Yes",
          "None or stable"
        ],
        [
          "Culture",
          "Positive, same strain",
          "Positive, new strain",
          "Negative"
        ],
        [
          "Commoner in",
          "Missed doses, cavity",
          "HIV, new exposure",
          "Recent cure"
        ],
        [
          "Action",
          "DST, then treat",
          "DST, then treat",
          "Observe"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Loss to follow-up (NTEP)**: treatment gap of one month or more in drug-sensitive TB.",
          "**WHO definition**: two consecutive months or more, or treatment never started.",
          "**Recurrent TB** is relapse (same strain) or reinfection (new strain).",
          "Full course is **168 daily doses**: 56 intensive and 112 continuation.",
          "India reports **94% treatment success** in drug-susceptible TB."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "**Feeling well** early is the commonest reason to stop.",
          "Others: side effects, wages, migration, alcohol, depression, stigma and stock-outs.",
          "**Relapse risk**: cavity with positive 2-month culture, missed doses, undernutrition, HIV, diabetes."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "**Persisters** survive a short or patchy course and regrow later.",
          "**Single-drug cover** during gaps selects resistant mutants.",
          "Gaps in the **intensive phase** are the most harmful.",
          "On-off rifampicin can cause **purpura, haemolysis and kidney injury**."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Ask without blame: doses missed in 7 days and in a month.",
          "Find the **longest gap**, the date, and which tablets were taken.",
          "Check weight, SpO2, jaundice, neuropathy and vision.",
          "Returning cough after cure is not always relapse."
        ]
      },
      {
        title: "Investigations",
        points: [
          "**Sputum NAAT with rifampicin result** before restarting after one month.",
          "Send a second sample for **isoniazid DST and liquid culture**.",
          "Compare the X-ray with old films.",
          "Test **HIV and glucose** in everyone.",
          "NAAT may detect **dead bacilli**; culture decides."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Missed one day**: next usual dose, never double.",
          "**Gap under one month**: same regimen, add missed doses at the end.",
          "**One month or more, sensitive**: full 2HRZE + 4HRE as a new episode.",
          "Re-weigh and use the correct dose band.",
          "Give **pyridoxine 10 mg daily**."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Rifampicin or isoniazid resistance**: refer to the DR-TB centre.",
          "**Never add one drug** to an interrupted or failing regimen.",
          "**Category II** with streptomycin has been withdrawn.",
          "After hepatitis, re-introduce drugs one by one.",
          "After rifampicin purpura, **never give it again**."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**HIV**: recurrence is often reinfection; start evaluation fast.",
          "**Pregnancy**: first-line drugs are safe; stopping is the danger.",
          "**Migrants**: carry supply, Ni-kshay transfer, named receiving centre.",
          "**Older people**: pill box and a named carer."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Trace within **24 hours** of a stopped dose.",
          "Use a supporter, **99DOTS, MERM** or video-observed therapy.",
          "Protect confidentiality when visiting or phoning.",
          "Review at **6, 12, 18 and 24 months** after completion.",
          "Admit for haemoptysis, hypoxia, confusion or jaundice."
        ]
      }
    ],
    tables: [
      {
        heading: "Drugs on return (sensitive TB)",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "HRZE fixed-dose tablet",
            "Oral daily by weight band, 2-6 tablets",
            "56 doses",
            "Hepatitis, joint pain, optic neuritis"
          ],
          [
            "HRE fixed-dose tablet",
            "Oral daily, same number of tablets",
            "112 doses",
            "Check vision and liver symptoms"
          ],
          [
            "Pyridoxine",
            "10 mg oral daily; 25-50 mg if high risk",
            "With isoniazid",
            "Neuropathy at very high doses"
          ]
        ]
      },
      {
        heading: "Gap and action",
        columns: [
          "Gap",
          "Action"
        ],
        rows: [
          [
            "One or two days",
            "Next usual dose"
          ],
          [
            "Under one month",
            "Same regimen, complete all doses"
          ],
          [
            "One month or more",
            "LTFU, NAAT, DST, then full regimen"
          ],
          [
            "Resistant",
            "DR-TB centre"
          ]
        ]
      },
      {
        heading: "Cough after cure",
        columns: [
          "Cause",
          "Clue",
          "Test"
        ],
        rows: [
          [
            "Relapse",
            "Fever, weight loss",
            "Culture and DST"
          ],
          [
            "Bronchiectasis",
            "Daily sputum, stable weight",
            "CT"
          ],
          [
            "Aspergillosis",
            "Haemoptysis, thick cavity",
            "Aspergillus IgG"
          ],
          [
            "NTM",
            "Smear positive, NAAT negative",
            "Culture"
          ],
          [
            "Cancer",
            "Smoker, mass",
            "CT, biopsy"
          ]
        ]
      }
    ],
    remember: [
      "**One month** is the Indian line for loss to follow-up.",
      "**Test before you restart.**",
      "**Never add a single drug.**",
      "**56 + 112 = 168** doses.",
      "**Cavity plus positive 2-month culture** predicts relapse.",
      "**WHY**: Work, Health effects, Your family and stigma.",
      "Say **lost to follow-up**, not defaulter."
    ]
  }
},
// </respiratory-tb-treatment-interruption>
// <respiratory-montelukast-theophylline-oral>
"respiratory-montelukast-theophylline-oral": {
  checked: "2026-12",
  updated: [
    "FDA 2020 boxed warning and MHRA 2024 stronger patient warnings for montelukast",
    "GINA 2026: never SABA alone; ICS-formoterol reliever preferred",
    "GOLD 2026-2027: LAMA favoured to start in group A; biologics for eosinophilic COPD",
    "TWICS trial: low-dose theophylline does not reduce COPD exacerbations"
  ],
  master: {
    heading: "Oral airway drugs in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Principle",
        "Inhaler first; tablets are add-ons with a stop date"
      ],
      [
        "Montelukast",
        "CysLT1 blocker, 10 mg at night; weaker than ICS"
      ],
      [
        "Montelukast warning",
        "Nightmares, aggression, depression, suicidal thoughts: stop same day"
      ],
      [
        "Not for",
        "Cold, cough without asthma, COPD, acute attack"
      ],
      [
        "Theophylline",
        "Weak, narrow range; target 5-15 mg/L"
      ],
      [
        "Level rises",
        "Ciprofloxacin, macrolides, fluvoxamine, heart failure, liver disease, stopping smoking"
      ],
      [
        "Level falls",
        "Rifampicin, phenytoin, carbamazepine, smoking"
      ],
      [
        "Toxicity",
        "Vomiting, arrhythmia, seizure, low potassium"
      ],
      [
        "Treat toxicity",
        "ECG, repeated charcoal, benzodiazepine, dialysis; no phenytoin"
      ],
      [
        "Oral salbutamol",
        "Slow, tremor, low potassium; hides need for ICS"
      ],
      [
        "Roflumilast",
        "FEV1 below 50%, bronchitis, exacerbations; weight and mood"
      ],
      [
        "Azithromycin",
        "Ex-smoker with exacerbations; QTc, hearing, TB and NTM"
      ],
      [
        "Follow-up",
        "Mood at 2-4 weeks; stop montelukast at 4-8 weeks if no benefit"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Patient asks for a tablet instead of an inhaler",
      steps: [
        {
          label: "Prove the diagnosis",
          detail: "Spirometry or peak-flow variability"
        },
        {
          label: "Ask why",
          detail: "Fear, cost, technique, stigma"
        },
        {
          label: "Teach inhaler with spacer",
          detail: "Show the effect in the clinic",
          tone: "good"
        },
        {
          label: "Still refuses ICS in mild asthma?",
          detail: "Montelukast after the mood warning",
          tone: "decision"
        },
        {
          label: "Review at 2-4 weeks",
          detail: "Mood, sleep, control"
        },
        {
          label: "No benefit by 4-8 weeks",
          detail: "Stop montelukast, offer ICS again",
          tone: "warn"
        }
      ]
    },
    {
      kind: "flow",
      heading: "Suspected theophylline toxicity",
      steps: [
        {
          label: "Vomiting, fast pulse, tremor or seizure",
          detail: "Stop the drug",
          tone: "warn"
        },
        {
          label: "ECG, level, potassium, glucose, blood gas",
          detail: "Repeat level every 2-4 hours"
        },
        {
          label: "Activated charcoal 50 g, then 25-50 g every 4 hours",
          detail: "Only if the airway is safe"
        },
        {
          label: "Seizure",
          detail: "Lorazepam 4 mg IV, then phenobarbital; no phenytoin",
          tone: "warn"
        },
        {
          label: "Severe signs or very high level?",
          detail: "Above 100 mg/L acute; about 60 mg/L chronic",
          tone: "decision"
        },
        {
          label: "Haemodialysis in ICU",
          detail: "Continue until level and signs improve",
          tone: "good"
        }
      ]
    },
    {
      kind: "branch",
      heading: "COPD still flaring on triple therapy",
      root: "Check diagnosis, technique, smoking, TB, eosinophils",
      arms: [
        {
          label: "Eosinophils high",
          tone: "decision",
          steps: [
            "Discuss dupilumab or mepolizumab",
            "Specialist decision"
          ]
        },
        {
          label: "FEV1 below 50% with chronic bronchitis",
          tone: "neutral",
          steps: [
            "Roflumilast 250 mcg, then 500 mcg daily",
            "Watch weight, stool and mood"
          ]
        },
        {
          label: "Ex-smoker, normal QTc, TB and NTM excluded",
          tone: "neutral",
          steps: [
            "Azithromycin 250 mg daily or 500 mg three times a week",
            "Check hearing and ECG"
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
          "Oral airway drugs are **add-ons**, not substitutes for inhalers.",
          "Asthma always needs an **ICS-containing inhaler**.",
          "COPD needs **long-acting inhaled bronchodilators** first.",
          "Give each tablet an indication and a **stop date**."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "**Montelukast** blocks the CysLT1 receptor, only one mediator.",
          "**Theophylline** weakly blocks phosphodiesterase and blocks adenosine receptors.",
          "Adenosine blockade causes **arrhythmia and seizures**.",
          "**Roflumilast** blocks PDE4 and is not a bronchodilator.",
          "Oral beta2-agonists act on the whole body."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Montelukast**: alternative when ICS is refused, or an add-on.",
          "Adult dose **10 mg at night**; 5 mg at 6-14 years.",
          "It may help **aspirin-exacerbated disease**, but NSAIDs stay unsafe.",
          "Do not use it for colds, COPD or an acute attack.",
          "Stop if there is no benefit by **4-8 weeks**."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "**Montelukast boxed warning**: nightmares, aggression, depression, suicidal thoughts.",
          "**Stop the same day** and assess safety.",
          "**Theophylline**: vomiting, tremor, arrhythmia, seizures and low potassium.",
          "A seizure may be the **first sign** in chronic toxicity.",
          "New neuropathy with eosinophilia suggests **EGPA**."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Theophylline target is **5-15 mg/L**; toxicity is common above 20.",
          "Repeat levels, because sustained-release tablets peak late.",
          "Check **ECG, potassium and glucose** in suspected toxicity.",
          "Before azithromycin: **QTc, hearing, and sputum for TB and NTM**."
        ]
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Stop theophylline and monitor the ECG.",
          "Give **activated charcoal**, repeated every 4 hours if the airway is safe.",
          "Treat seizures with **lorazepam**, then phenobarbital; never phenytoin.",
          "**Haemodialysis** for seizures, bad arrhythmia, shock or very high level.",
          "Do not give routine **aminophylline** in asthma or COPD attacks."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Roflumilast**: FEV1 below 50%, chronic bronchitis, exacerbations on inhalers.",
          "Start 250 mcg for 4 weeks, then **500 mcg daily**.",
          "Watch **weight, diarrhoea and mood**.",
          "**Azithromycin** 250 mg daily or 500 mg three times weekly suits ex-smokers.",
          "Eosinophilic COPD: discuss **biologics** with a specialist."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**Elderly, heart failure, liver disease**: theophylline accumulates.",
          "**Epilepsy**: avoid theophylline.",
          "**Smoking stopped**: cut theophylline by one quarter to one third.",
          "**Pregnancy**: keep inhaled drugs; avoid roflumilast.",
          "**Children**: no oral salbutamol syrup for simple cough."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Review montelukast at **2-4 weeks** for mood and sleep.",
          "Stop oral salbutamol, then theophylline, once inhalers work.",
          "Refer for two or more steroid courses a year.",
          "Refer at once for seizure, arrhythmia or suicidal thoughts."
        ]
      }
    ],
    tables: [
      {
        heading: "Oral airway drugs",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Montelukast",
            "10 mg oral at night (5 mg at 6-14 y; 4 mg at 6 mo-5 y)",
            "Trial 4-8 weeks",
            "Mood, sleep, suicidal thoughts"
          ],
          [
            "Theophylline SR",
            "200-300 mg oral twice daily",
            "Only if no inhaled option",
            "Arrhythmia, seizure, many interactions"
          ],
          [
            "Doxofylline",
            "400 mg oral twice daily",
            "Review at 4 weeks",
            "Nausea, palpitation"
          ],
          [
            "Roflumilast",
            "250 mcg oral daily, then 500 mcg",
            "4 weeks, then long-term",
            "Diarrhoea, weight loss, depression"
          ],
          [
            "Azithromycin",
            "250 mg daily or 500 mg three times weekly",
            "Up to 1 year",
            "Hearing, QTc, resistance"
          ],
          [
            "Oral salbutamol",
            "2-4 mg three times daily",
            "Best avoided",
            "Tremor, low potassium"
          ]
        ]
      },
      {
        heading: "Theophylline interactions",
        columns: [
          "Raises level",
          "Lowers level"
        ],
        rows: [
          [
            "Ciprofloxacin",
            "Rifampicin"
          ],
          [
            "Erythromycin, clarithromycin",
            "Phenytoin, carbamazepine"
          ],
          [
            "Fluvoxamine, cimetidine",
            "Smoking"
          ],
          [
            "Heart failure, cirrhosis",
            "Hyperthyroidism"
          ]
        ]
      },
      {
        heading: "Pick the drug",
        columns: [
          "Patient",
          "Choice"
        ],
        rows: [
          [
            "Mild asthma refusing ICS",
            "Montelukast with warning"
          ],
          [
            "Aspirin-exacerbated asthma",
            "Add montelukast to ICS-LABA"
          ],
          [
            "COPD, FEV1 below 50%, bronchitis",
            "Roflumilast"
          ],
          [
            "COPD ex-smoker, repeated attacks",
            "Azithromycin"
          ],
          [
            "Child with simple cough",
            "No airway drug"
          ]
        ]
      }
    ],
    remember: [
      "**One mediator versus many**: montelukast versus ICS.",
      "**Nightmares: stop montelukast.**",
      "**Cipro plus theophylline** means vomiting, then seizure.",
      "**No phenytoin** in theophylline seizures.",
      "**Quit smoking, cut theophylline.**",
      "**EARS** for azithromycin: ECG, AFB and NTM, Review, Sound.",
      "**Oral salbutamol is SABA-only in a bottle.**"
    ]
  }
},
// </respiratory-montelukast-theophylline-oral>
};

export default revision;
