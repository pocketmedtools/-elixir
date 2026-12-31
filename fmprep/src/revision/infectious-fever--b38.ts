import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// <infectious-fever-art-toxicity-interactions>
"infectious-fever-art-toxicity-interactions": {
  checked: "2026-12",
  updated: [
    "WHO January 2026: dolutegravir stays preferred; darunavir/ritonavir is the preferred protease inhibitor; tenofovir can be reused; 3HP preferred for TB prevention.",
    "DHHS 2024: statin for primary prevention in people with HIV aged 40-75.",
    "WHO Medical Eligibility Criteria, 6th edition (November 2025) covers contraceptives with HIV drugs."
  ],
  master: {
    heading: "ART toxicity and interactions on one page",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Regimen",
        "TLD: tenofovir 300 mg + lamivudine 300 mg + dolutegravir 50 mg once daily"
      ],
      [
        "Tenofovir kidney",
        "Fanconi: glycosuria with normal glucose, low phosphate, protein; avoid TDF if clearance under 50 mL/min"
      ],
      [
        "Tenofovir bone",
        "Density falls in first 1-2 years; vitamin D, activity, stop tobacco"
      ],
      [
        "Dolutegravir",
        "Insomnia, weight gain, high glucose, small harmless creatinine rise (OCT2)"
      ],
      [
        "Rifampicin",
        "Extra dolutegravir 50 mg at 12 hours, until 2 weeks after rifampicin; not with protease inhibitors"
      ],
      [
        "Metals",
        "Dolutegravir 2 h before or 6 h after; calcium or iron together only with food"
      ],
      [
        "Metformin",
        "AUC up 79%; limit to 1,000 mg a day"
      ],
      [
        "Statins",
        "Any with dolutegravir; no simvastatin or lovastatin with ritonavir; pitavastatin 4 mg simplest"
      ],
      [
        "Contraception",
        "Dolutegravir: any method. Rifampicin: DMPA or IUD. Efavirenz: implant fails more"
      ],
      [
        "Older drugs",
        "Zidovudine anaemia; abacavir hypersensitivity; nevirapine rash and liver; atazanavir jaundice"
      ],
      [
        "Hepatitis B",
        "Never stop tenofovir-lamivudine without cover; use TAF or entecavir"
      ],
      [
        "Emergency",
        "SJS, abacavir reaction, lactic acidosis, ketoacidosis, ergotism: stop and admit"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Creatinine rises on TLD",
      steps: [
        {
          label: "Repeat creatinine in 1-2 weeks",
          detail: "Correct dehydration; stop NSAIDs"
        },
        {
          label: "Dip the urine; check phosphate and potassium",
          detail: "Look for protein and glucose"
        },
        {
          label: "Is the rise small, early and flat, with clean urine?",
          detail: "First 4 weeks of dolutegravir",
          tone: "decision"
        },
        {
          label: "Yes: dolutegravir effect",
          detail: "Continue TLD; routine checks",
          tone: "good"
        },
        {
          label: "No: tenofovir tubulopathy likely",
          detail: "Glycosuria with normal blood glucose, low phosphate",
          tone: "warn"
        },
        {
          label: "ART centre replaces only tenofovir disoproxil",
          detail: "If HBsAg positive keep TAF or entecavir",
          tone: "warn"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Side effect on ART: what to do",
      steps: [
        {
          label: "Mild (grade 1-2)",
          detail: "Continue ART, treat symptom, review in 2 weeks",
          tone: "good"
        },
        {
          label: "Insomnia or nausea",
          detail: "Morning dose, with food"
        },
        {
          label: "Weight or glucose rising",
          detail: "Diet, activity, fasting glucose; do not stop dolutegravir"
        },
        {
          label: "Severe (grade 3)",
          detail: "ART centre switches the one guilty drug",
          tone: "decision"
        },
        {
          label: "Life-threatening (grade 4)",
          detail: "Stop all ART and admit; watch for hepatitis B flare",
          tone: "warn"
        }
      ]
    },
    {
      kind: "branch",
      heading: "Interaction rules for TLD",
      root: "Patient on TLD needs another drug",
      arms: [
        {
          label: "Lowers dolutegravir",
          tone: "warn",
          steps: [
            "Rifampicin or carbamazepine: dolutegravir 50 mg twice daily",
            "Antacid, iron, calcium: 2 hours before or 6 hours after",
            "Phenytoin: avoid, use levetiracetam"
          ]
        },
        {
          label: "Raised by dolutegravir",
          tone: "decision",
          steps: [
            "Metformin: maximum 1,000 mg a day",
            "Dofetilide: contraindicated"
          ]
        },
        {
          label: "Safe",
          tone: "good",
          steps: [
            "Statins, hormonal contraceptives, omeprazole",
            "SGLT2 inhibitors and GLP-1 agonists"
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
          "**TLD** is tenofovir 300 mg, lamivudine 300 mg and dolutegravir 50 mg once daily.",
          "**Tenofovir** harms kidney and bone.",
          "**Dolutegravir** causes insomnia, weight gain and high glucose.",
          "**Stopping ART** without advice is more dangerous than most side effects."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "Tenofovir builds up in the proximal tubule and damages **mitochondria**, causing Fanconi syndrome.",
          "Dolutegravir blocks **OCT2**: creatinine and metformin both rise.",
          "Dolutegravir binds **metal ions** in the gut and is not absorbed.",
          "Rifampicin induces **UGT1A1 and CYP3A4**; induction fades in 2 weeks.",
          "Ritonavir blocks **CYP3A4** and raises many drugs to toxic levels."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "Kidney risk: age above 50, low weight, diabetes, hypertension, **NSAIDs**, boosted protease inhibitor.",
          "Weight gain risk: women, **low starting CD4**, use with TAF.",
          "Glucose risk: obesity, prediabetes, family history, steroids.",
          "**HLA-B*5701** predicts abacavir hypersensitivity."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Ask about sleep, mood, thirst, weight change and **missed tablets**.",
          "Ask about antacid, iron, calcium, inhalers, injections and **herbal products**.",
          "Tubulopathy is silent, or gives **weakness, polyuria and bone pain**.",
          "Symptoms worse after each **abacavir** dose mean hypersensitivity.",
          "Cushing face on ritonavir points to a **steroid interaction**."
        ]
      },
      {
        title: "Differential diagnosis",
        points: [
          "Small, early, flat creatinine rise with clean urine is a **dolutegravir effect**.",
          "**Glycosuria with normal blood glucose** and low phosphate means tenofovir injury.",
          "Jaundice with normal ALT is **atazanavir**; with raised ALT it is hepatitis.",
          "Rash in early ART may be **cotrimoxazole**, nevirapine, syphilis or IRIS."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Baseline: **creatinine clearance**, urine dipstick, HBsAg, glucose, haemoglobin and ALT.",
          "Avoid TDF if clearance is **below 50 mL/min**.",
          "Repeat creatinine and urine at 6 months, then **yearly**; sooner if high risk.",
          "Check **fasting glucose** at 3 months in people at risk.",
          "On zidovudine check haemoglobin at **4, 8 and 12 weeks**."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Rifampicin**: add dolutegravir 50 mg at 12 hours, until 2 weeks after rifampicin ends.",
          "**Antacid, iron, calcium**: dolutegravir 2 hours before or 6 hours after.",
          "Calcium or iron can go with dolutegravir **if taken with food**.",
          "**Metformin**: limit to 1,000 mg a day.",
          "Insomnia: give the tablet in the **morning**.",
          "Weight gain: diet and activity; **do not stop** dolutegravir."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "Proven tubulopathy: the ART centre replaces **only tenofovir disoproxil**.",
          "Hepatitis B carrier: keep **TAF or entecavir**.",
          "Never give **simvastatin**, ergotamine or fluticasone with ritonavir.",
          "**Pitavastatin 4 mg** is the easiest statin with any ART.",
          "**Abacavir reaction**: stop and never give it again."
        ]
      },
      {
        title: "Special groups",
        points: [
          "Dolutegravir is **safe in pregnancy**; space iron and calcium or take with food.",
          "Rifampicin makes **pills and implants** unreliable; use DMPA or an IUD.",
          "Efavirenz raises **implant failure**.",
          "Epilepsy: prefer **levetiracetam**.",
          "CKD: lamivudine needs a **lower dose**, so fixed TLD may not fit."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "Admit for **mucosal rash**, jaundice with high ALT, acidosis or acute kidney injury.",
          "Cold blue limb after an ergot tablet is **ergotism**.",
          "Lactate **above 5 mmol/L with acidosis** needs ART stopped and admission.",
          "Stopping tenofovir-lamivudine can cause a fatal **hepatitis B flare**."
        ]
      }
    ],
    tables: [
      {
        heading: "Drug table",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Tenofovir disoproxil",
            "300 mg oral once daily",
            "Lifelong",
            "Kidney, bone; avoid clearance under 50"
          ],
          [
            "Dolutegravir",
            "50 mg oral once daily; twice daily with rifampicin",
            "Lifelong; extra dose until 2 weeks after rifampicin",
            "Insomnia, weight, glucose, metals"
          ],
          [
            "Abacavir",
            "600 mg oral once daily",
            "Lifelong",
            "Hypersensitivity; never re-challenge"
          ],
          [
            "Zidovudine",
            "300 mg oral twice daily",
            "Check Hb first 3 months",
            "Anaemia, fat loss, lactic acidosis"
          ],
          [
            "Efavirenz",
            "400-600 mg oral at night",
            "Alternative",
            "Dreams, mood, implant failure"
          ],
          [
            "Atazanavir/ritonavir",
            "300/100 mg oral once daily",
            "Second line",
            "Jaundice, stones; no rifampicin or PPI"
          ],
          [
            "Pitavastatin",
            "4 mg oral once daily",
            "Long term",
            "Muscle pain, small diabetes risk"
          ]
        ]
      },
      {
        heading: "Creatinine up on TLD",
        columns: [
          "Feature",
          "Dolutegravir effect",
          "Tenofovir injury"
        ],
        rows: [
          [
            "Timing",
            "First 4 weeks",
            "Months to years"
          ],
          [
            "Course",
            "Small and flat",
            "Progressive"
          ],
          [
            "Urine glucose and protein",
            "Absent",
            "Present"
          ],
          [
            "Phosphate",
            "Normal",
            "Low"
          ],
          [
            "Action",
            "Continue",
            "Switch tenofovir disoproxil"
          ]
        ]
      },
      {
        heading: "Contraception choice",
        columns: [
          "Drug taken",
          "Reliable methods",
          "Avoid relying on"
        ],
        rows: [
          [
            "Dolutegravir",
            "All methods",
            "None"
          ],
          [
            "Efavirenz",
            "DMPA, IUD",
            "Implant alone"
          ],
          [
            "Rifampicin",
            "DMPA, copper IUD, LNG-IUS",
            "Pills, implant"
          ]
        ]
      }
    ],
    remember: [
      "**2 before, 6 after**: dolutegravir and metals.",
      "**1 gram** metformin with dolutegravir.",
      "**12 hours and 2 weeks**: the rifampicin rule.",
      "**SEFTy with ritonavir**: no Simvastatin, Ergot, Fluticasone or Triamcinolone.",
      "Sugar in urine, normal sugar in blood: **Fanconi**.",
      "**TAF**: light on kidney, heavy on weight.",
      "**Abacavir**: one reaction, never again."
    ]
  }
},
// </infectious-fever-art-toxicity-interactions>
// <infectious-fever-hiv-iris-advanced-disease>
"infectious-fever-hiv-iris-advanced-disease": {
  checked: "2026-12",
  updated: [
    "WHO 2025 advanced HIV disease guideline: CD4 testing preferred; molecular TB test plus LF-LAM together; discharge package.",
    "WHO 2025: paclitaxel or pegylated liposomal doxorubicin suggested for Kaposi sarcoma.",
    "WHO January 2026: 3HP preferred for TB prevention in adults and adolescents with HIV."
  ],
  master: {
    heading: "Advanced HIV and IRIS on one page",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "CD4 below 200 or WHO stage 3-4; most children under 5"
      ],
      [
        "Danger signs",
        "RR 30 or more, pulse 120 or more, 39 C or more, cannot walk unaided"
      ],
      [
        "TB tests",
        "Molecular test on sputum plus urine LF-LAM together"
      ],
      [
        "CrAg",
        "CD4 below 200 before ART; positive means lumbar puncture"
      ],
      [
        "Pre-emptive fluconazole",
        "800 mg x 2 weeks, 400 mg x 8 weeks, then 200 mg"
      ],
      [
        "Cotrimoxazole",
        "960 mg daily if CD4 below 350, stage 3-4 or TB; stop above 350 twice, 6 months apart"
      ],
      [
        "TB prevention",
        "3HP weekly for 12 weeks after excluding TB"
      ],
      [
        "ART timing",
        "Same day to 7 days; TB within 2 weeks; TB meningitis 4-8 weeks; cryptococcal 4-6 weeks"
      ],
      [
        "IRIS types",
        "Paradoxical (known infection worsens), unmasking (hidden infection appears)"
      ],
      [
        "Exclude",
        "Missed tablets, drug resistance, new infection, drug toxicity"
      ],
      [
        "IRIS treatment",
        "Continue ART and OI drugs; prednisolone 1.5 then 0.75 mg/kg, 2 weeks each"
      ],
      [
        "Prevention of TB-IRIS",
        "Prednisone 40 then 20 mg, 2 weeks each, if CD4 100 or less"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "CD4 below 200: the same-day plan",
      steps: [
        {
          label: "Check danger signs and SpO2",
          detail: "RR 30, pulse 120, 39 C, cannot walk"
        },
        {
          label: "Any danger sign?",
          detail: "Yes: admit today",
          tone: "decision"
        },
        {
          label: "Molecular TB test plus urine LF-LAM; chest X-ray",
          detail: "Positive: start ATT today"
        },
        {
          label: "Serum CrAg",
          detail: "Positive: lumbar puncture even if well",
          tone: "warn"
        },
        {
          label: "Start cotrimoxazole 960 mg daily",
          detail: "Dapsone if severe sulfa allergy"
        },
        {
          label: "No TB: give 3HP; no meningitis: start TLD within 7 days",
          detail: "Phone call in week 1",
          tone: "good"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Worse after ART: managing IRIS",
      steps: [
        {
          label: "Exclude other causes first",
          detail: "Missed doses, resistant TB, new infection, drug reaction",
          tone: "decision"
        },
        {
          label: "Continue ART and infection treatment",
          detail: "Explain what is happening",
          tone: "good"
        },
        {
          label: "Mild: paracetamol or short NSAID",
          detail: "Aspirate large nodes or abscess"
        },
        {
          label: "Severe: prednisolone 1.5 mg/kg for 2 weeks",
          detail: "Then 0.75 mg/kg for 2 weeks; not in Kaposi sarcoma"
        },
        {
          label: "Brain, airway or heart involved",
          detail: "Admit; IV steroid, drainage; stopping ART is the last resort",
          tone: "warn"
        }
      ]
    },
    {
      kind: "compare",
      heading: "When to start ART",
      columns: [
        "Infection",
        "Start ART"
      ],
      rows: [
        [
          "None found",
          "Same day to 7 days"
        ],
        [
          "TB outside the brain",
          "Within 2 weeks of ATT"
        ],
        [
          "TB meningitis",
          "4 to 8 weeks"
        ],
        [
          "Cryptococcal meningitis",
          "4 to 6 weeks"
        ],
        [
          "Pneumocystis or toxoplasma",
          "Within 2 weeks"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**AHD** is CD4 below 200 cells/mm3 or WHO stage 3 or 4.",
          "Most **children under 5** with HIV are treated as AHD.",
          "Many people with AHD have **already been on ART**; check adherence.",
          "**TB, cryptococcus, bacteria and Pneumocystis** cause most deaths, mainly in 3 months.",
          "**IRIS** is inflammation from immune recovery after ART."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "Late testing, poor linkage, **stopped ART** or failing ART lead to AHD.",
          "IRIS risk is highest with **CD4 below 50**.",
          "Widespread infection and a **short gap before ART** raise IRIS risk."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "Low CD4 gives **many organisms but few signs**.",
          "So **antigen tests** in blood and urine work well.",
          "ART releases memory T cells, which attack left-over **antigen**.",
          "Swelling in the **brain, airway or pericardium** can kill."
        ]
      },
      {
        title: "Classification that matters",
        points: [
          "**Paradoxical IRIS**: a known, improving infection gets worse.",
          "**Unmasking IRIS**: a hidden infection appears.",
          "**Danger signs**: RR 30, pulse 120, fever 39 C, cannot walk unaided."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Ask cough, fever, weight loss, night sweats, **headache** and visual change.",
          "Neck stiffness is often **absent** in cryptococcal meningitis.",
          "TB-IRIS starts **1 to 4 weeks** after ART with fever and larger nodes.",
          "Record four dates: OI treatment, improvement, **ART start**, worsening."
        ]
      },
      {
        title: "Differential diagnosis",
        points: [
          "IRIS is a diagnosis of **exclusion**.",
          "Rule out **missed tablets**, resistant TB, second infection and drug toxicity.",
          "A **falling viral load** supports IRIS.",
          "Failure to improve before ART is **against** paradoxical IRIS."
        ]
      },
      {
        title: "Investigations",
        points: [
          "**CD4** is the preferred test to find AHD (WHO 2025).",
          "Do the **molecular TB test and urine LF-LAM together**.",
          "A **negative LF-LAM** does not exclude TB.",
          "Test **serum CrAg** below CD4 200 before ART.",
          "CrAg positive means **lumbar puncture**, even if well."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Cotrimoxazole 960 mg daily** if CD4 is below 350, stage 3-4 or TB.",
          "**3HP** weekly for 12 weeks once TB is excluded.",
          "**TLD** the same day to 7 days if no meningitis signs.",
          "TB: ART within **2 weeks** of ATT.",
          "TB meningitis: ART at **4 to 8 weeks**.",
          "Cryptococcal meningitis: ART at **4 to 6 weeks**.",
          "CrAg positive, CSF clear: **fluconazole 800, 400, then 200 mg**."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "In IRIS, **continue ART** and infection treatment.",
          "**Aspirate** large nodes and abscesses.",
          "Severe TB-IRIS: **prednisolone 1.5 mg/kg** for 2 weeks, then 0.75 mg/kg for 2 weeks.",
          "**Avoid steroids** in Kaposi sarcoma.",
          "Prevention at CD4 100 or less: **prednisone 40 then 20 mg**, 2 weeks each.",
          "Cryptococcal IRIS: repeat lumbar puncture and **drain CSF** if pressure is 25 or more."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Admit any **danger sign**, severe headache, seizure or stridor.",
          "Phone in **week 1**; visit at weeks 2 and 4, then monthly.",
          "Warn the patient about IRIS so they **do not stop ART**.",
          "Stop cotrimoxazole when CD4 is **above 350 twice**, 6 months apart.",
          "WHO 2025 advises a **discharge package** with phone follow-up and home visits."
        ]
      }
    ],
    tables: [
      {
        heading: "Drug table",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Cotrimoxazole",
            "960 mg oral daily",
            "Until CD4 above 350 twice",
            "Rash, high potassium, cytopenia"
          ],
          [
            "Dapsone",
            "100 mg oral daily",
            "If sulfa allergy",
            "Check G6PD"
          ],
          [
            "Fluconazole (CrAg positive)",
            "800, 400, then 200 mg oral daily",
            "2 weeks, 8 weeks, maintenance",
            "Liver, QT, first trimester"
          ],
          [
            "3HP",
            "Isoniazid 900 mg + rifapentine 900 mg weekly",
            "12 weeks",
            "Hepatitis, flu-like illness"
          ],
          [
            "Prednisolone (TB-IRIS)",
            "1.5 then 0.75 mg/kg oral daily",
            "2 weeks each",
            "Glucose, infection; not in Kaposi"
          ]
        ]
      },
      {
        heading: "Paradoxical and unmasking IRIS",
        columns: [
          "Feature",
          "Paradoxical",
          "Unmasking"
        ],
        rows: [
          [
            "Infection before ART",
            "Known and improving",
            "Not known"
          ],
          [
            "Culture",
            "Often negative",
            "Positive"
          ],
          [
            "Main driver",
            "Left-over antigen",
            "Live organisms"
          ],
          [
            "Treatment",
            "Continue drugs, steroids if severe",
            "Start antimicrobials"
          ]
        ]
      },
      {
        heading: "Key cut-offs",
        columns: [
          "Item",
          "Cut-off"
        ],
        rows: [
          [
            "AHD",
            "CD4 below 200"
          ],
          [
            "Cotrimoxazole start",
            "CD4 below 350 or stage 3-4"
          ],
          [
            "Highest IRIS risk",
            "CD4 below 50"
          ],
          [
            "Raised CSF pressure",
            "25 cm H2O or more"
          ],
          [
            "PredART group",
            "CD4 100 or less"
          ]
        ]
      }
    ],
    remember: [
      "**CLAP-ART**: CrAg, LAM, Antibiotic, Preventive TB therapy, ART.",
      "**Brain infection waits; other infections do not.**",
      "**LAM positive**: treat today. LAM negative: keep looking.",
      "**Never stop ART** for ordinary IRIS.",
      "**No steroids in Kaposi sarcoma.**",
      "**800-400-200**: fluconazole for a positive CrAg.",
      "**40-20**: PredART prednisone, 2 weeks each."
    ]
  }
},
// </infectious-fever-hiv-iris-advanced-disease>
};

export default revision;
