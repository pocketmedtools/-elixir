import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// <respiratory-tb-diagnostic-tests>
"respiratory-tb-diagnostic-tests": {
  checked: "2026-12",
  updated: [
    "WHO Module 3 Diagnosis combined and updated in April 2025; operational handbook updated August 2025",
    "WHO has announced near-point-of-care NAAT, tongue swab and sputum pooling recommendations; check final text",
    "India incidence 187 per lakh in 2024 (WHO Global TB Report 2025)",
    "Upfront NAAT for all presumptive TB is national policy; smear mainly for follow-up"
  ],
  master: {
    heading: "TB diagnostics in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Whom to test",
        "2 weeks of cough or fever, weight loss, haemoptysis, abnormal X-ray; any cough if high risk"
      ],
      [
        "Sample",
        "Two, 2-5 mL each, open air, one early morning"
      ],
      [
        "Smear",
        "5,000-10,000 bacilli/mL; 50-60% sensitive; follow-up"
      ],
      [
        "CBNAAT",
        "TB and rifampicin in about 2 hours; Ultra under 80 minutes"
      ],
      [
        "Truenat",
        "Battery-run chip; second chip for rifampicin"
      ],
      [
        "Trace",
        "TB detected, rifampicin unknown; culture if TB within 5 years"
      ],
      [
        "LPA",
        "katG and inhA for isoniazid; gyr for fluoroquinolone"
      ],
      [
        "Culture",
        "Reference standard; 1-3 weeks; negative at 42 days"
      ],
      [
        "Algorithm",
        "X-ray plus NAAT; sensitive to ATT, resistant to DR-TB centre"
      ],
      [
        "Negative NAAT",
        "Repeat, culture, clinical diagnosis if strong suspicion"
      ],
      [
        "Tissue",
        "Saline for NAAT and culture; formalin for histology"
      ],
      [
        "Do not use",
        "IGRA, Mantoux or serology for active TB; NAAT for follow-up"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "From cough to TB result",
      steps: [
        {
          label: "Presumptive TB",
          detail: "Cough 2 weeks or more; any cough if high risk"
        },
        {
          label: "Two good sputum samples",
          detail: "2-5 mL, open air, before ATT"
        },
        {
          label: "Chest X-ray plus upfront NAAT",
          detail: "CBNAAT or Truenat",
          tone: "decision"
        },
        {
          label: "Read both lines of the report",
          detail: "TB result and rifampicin result"
        },
        {
          label: "Sensitive: start ATT, send first-line LPA",
          detail: "Notify on Ni-kshay",
          tone: "good"
        },
        {
          label: "Resistant: DR-TB centre",
          detail: "First- and second-line LPA, culture DST",
          tone: "warn"
        },
        {
          label: "Not detected but suspicious",
          detail: "Repeat NAAT, culture, clinical decision",
          tone: "decision"
        }
      ]
    },
    {
      kind: "branch",
      heading: "What to do with a trace result",
      root: "Ultra: MTB trace detected",
      arms: [
        {
          label: "HIV, child or extrapulmonary sample",
          tone: "good",
          steps: [
            "Accept as TB",
            "Start treatment",
            "Fresh sample for resistance"
          ]
        },
        {
          label: "Adult, no TB in last 5 years",
          tone: "neutral",
          steps: [
            "Accept as TB if it fits clinically",
            "Send LPA or culture sample"
          ]
        },
        {
          label: "Adult treated within 5 years",
          tone: "warn",
          steps: [
            "May be old DNA",
            "Compare X-rays",
            "Send culture",
            "Specialist decision"
          ]
        }
      ]
    },
    {
      kind: "compare",
      heading: "NAAT, culture and IGRA",
      columns: [
        "Feature",
        "NAAT",
        "Liquid culture",
        "IGRA"
      ],
      rows: [
        [
          "Looks for",
          "DNA",
          "Live bacilli",
          "T-cell memory"
        ],
        [
          "Sample",
          "Sputum or site",
          "Sputum or site",
          "Blood"
        ],
        [
          "Time",
          "Hours",
          "Weeks",
          "1-2 days"
        ],
        [
          "Active TB?",
          "Best first test",
          "Reference standard",
          "No"
        ],
        [
          "Follow-up?",
          "No",
          "Yes",
          "No"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Confirmed TB** needs a positive smear, culture or rapid molecular test.",
          "**Upfront NAAT** is the first test for every presumptive case.",
          "India's incidence was **187 per lakh in 2024**.",
          "**Clinically diagnosed TB** is still notified and treated."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "Smear needs **5,000-10,000 bacilli per mL**; Ultra needs about 16 CFU.",
          "Rifampicin resistance sits in the **81-base-pair region of rpoB**.",
          "**Culture proves live bacilli**; NAAT and smear cannot."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Test **cough or fever of 2 weeks**, weight loss, haemoptysis or night sweats.",
          "In HIV, diabetes and contacts, test **cough of any duration**.",
          "Suspect resistance with **past treatment, resistant contact or poor response**."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Collect **two samples of 2-5 mL**, one in the early morning.",
          "**CBNAAT** takes about 2 hours; Ultra takes under 80 minutes.",
          "**Truenat** runs on battery and needs a second chip for rifampicin.",
          "**First-line LPA** finds isoniazid resistance through katG and inhA.",
          "**Liquid culture** is positive in 1-3 weeks and negative at 42 days.",
          "**Error or invalid** means repeat, not negative."
        ]
      },
      {
        title: "Classification that matters",
        points: [
          "**Trace** means TB DNA is present but rifampicin status is unknown.",
          "Accept trace in **HIV, children and extrapulmonary samples**.",
          "With TB treated in the last **5 years**, send culture before deciding."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Sensitive**: start first-line ATT and send first-line LPA.",
          "**Resistant**: DR-TB centre, both LPAs and culture DST.",
          "**Negative but suspicious**: repeat NAAT, culture and clinical review.",
          "Avoid a **fluoroquinolone trial**, which hides TB."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**CSF**: send at least 6 mL if safe; never wait to treat meningitis.",
          "**Children**: gastric aspirate, induced sputum or stool.",
          "**Advanced HIV**: add urine LF-LAM to Ultra.",
          "**Tissue** goes in saline for microbiology."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "**Rifampicin resistance** needs same-week referral.",
          "**Headache with altered sensorium** suggests TB meningitis; admit.",
          "**Positive smear at 2 months** needs resistance testing."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Follow treatment with **smear or culture**, not NAAT.",
          "**IGRA** is only for infection, after active TB is excluded.",
          "Fix a **2-3 day review** to act on NAAT."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "WHO combined its TB diagnosis guidance in **April 2025**.",
          "**Tongue swabs and sputum pooling** are new WHO directions; check final wording."
        ]
      }
    ],
    tables: [
      {
        heading: "Drugs around testing",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "3% saline",
            "3-5 mL nebulised",
            "Once, about 15 minutes",
            "Bronchospasm; airborne precautions"
          ],
          [
            "Salbutamol",
            "200-400 micrograms inhaled",
            "Once before induction",
            "Tremor, tachycardia"
          ],
          [
            "Amoxicillin",
            "500 mg to 1 g oral three times daily",
            "5-7 days, then review",
            "Allergy; does not treat TB"
          ],
          [
            "Fluoroquinolone",
            "Avoid as trial antibiotic",
            "None",
            "Masks TB, breeds resistance"
          ]
        ]
      },
      {
        heading: "Tests compared",
        columns: [
          "Test",
          "Shows",
          "Time",
          "Role"
        ],
        rows: [
          [
            "Smear",
            "Acid-fast bacilli",
            "Same day",
            "Follow-up"
          ],
          [
            "CBNAAT or Truenat",
            "TB and rifampicin",
            "About 2 hours",
            "First test"
          ],
          [
            "First-line LPA",
            "Isoniazid and rifampicin",
            "1-3 lab days",
            "After TB is confirmed"
          ],
          [
            "Second-line LPA",
            "Fluoroquinolone, injectable",
            "1-3 lab days",
            "Rifampicin-resistant TB"
          ],
          [
            "Culture and DST",
            "Live bacilli, many drugs",
            "Weeks",
            "Reference standard"
          ]
        ]
      },
      {
        heading: "Report and action",
        columns: [
          "Report",
          "Action"
        ],
        rows: [
          [
            "Detected, rifampicin sensitive",
            "ATT and first-line LPA"
          ],
          [
            "Detected, rifampicin resistant",
            "DR-TB centre; repeat if low risk"
          ],
          [
            "Rifampicin indeterminate",
            "Fresh sample"
          ],
          [
            "Trace",
            "Check past TB; culture if recent"
          ],
          [
            "Error or invalid",
            "Repeat test"
          ]
        ]
      }
    ],
    remember: [
      "**NAAT to diagnose, smear to follow, culture to settle**",
      "**Trace = TB yes, rifampicin unknown**",
      "**katG high, inhA low** isoniazid resistance",
      "**IGRA = memory, not disease**",
      "**Error is not negative**",
      "**Saline for the TB lab, formalin for the pathologist**",
      "**Two machines, one gap**: neither CBNAAT nor Truenat shows isoniazid resistance"
    ]
  }
},
// </respiratory-tb-diagnostic-tests>
// <respiratory-first-line-att-drugs>
"respiratory-first-line-att-drugs": {
  checked: "2026-12",
  updated: [
    "ATS/CDC/ERS/IDSA 2025: conditional support for 4-month 2HPZM/2HPM in pulmonary TB at 12 years or older",
    "India: daily weight-band FDC 2HRZE/4HRE; move up a band when weight rises over 5 kg and crosses it (ICMR STW 2022)",
    "WHO Global TB Report 2025: India's incidence 187 per lakh in 2024"
  ],
  master: {
    heading: "First-line ATT in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Regimen",
        "2HRZE then 4HRE daily by weight band"
      ],
      [
        "Tablets",
        "25-34 kg 2; 35-49 kg 3; 50-64 kg 4; 65-75 kg 5; over 75 kg 6"
      ],
      [
        "Isoniazid",
        "Mycolic acid; 5 mg/kg; neuropathy, hepatitis, seizures"
      ],
      [
        "Rifampicin",
        "RNA polymerase; 10 mg/kg; interactions, immune reactions"
      ],
      [
        "Pyrazinamide",
        "Acid sites; 25 mg/kg; hepatitis, joint pain, uric acid"
      ],
      [
        "Ethambutol",
        "Arabinosyl transferase; 15 mg/kg; optic neuritis"
      ],
      [
        "Streptomycin",
        "Ribosome; 15 mg/kg IM; ear and kidney; not in pregnancy"
      ],
      [
        "Pyridoxine",
        "10 mg daily; 25-50 mg high risk; 50-100 mg to treat"
      ],
      [
        "Baseline",
        "Weight, liver tests, creatinine, vision, feet, all medicines"
      ],
      [
        "Interactions",
        "Pill, warfarin, DOAC, dolutegravir, steroid, sulfonylurea"
      ],
      [
        "Stop H, R, Z",
        "ALT over 3 times with symptoms or over 5 times without"
      ],
      [
        "CKD",
        "H and R daily; Z and E thrice weekly after dialysis"
      ],
      [
        "Follow-up",
        "2 weeks, then monthly; weight, eyes, nerves, liver, skin"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Starting ATT safely",
      steps: [
        {
          label: "Confirm TB and rifampicin status",
          detail: "NAAT; send first-line LPA"
        },
        {
          label: "Weigh and choose the band",
          detail: "2, 3, 4, 5 or 6 tablets daily"
        },
        {
          label: "Check liver, kidney, HIV and glucose",
          detail: "Do not delay ATT in a well patient"
        },
        {
          label: "Check each eye and both feet",
          detail: "Snellen, Ishihara, ankle jerks"
        },
        {
          label: "Review every medicine",
          detail: "Pill, warfarin, ART, antiepileptic",
          tone: "decision"
        },
        {
          label: "Start HRZE plus pyridoxine",
          detail: "Explain warning signs and phone number",
          tone: "good"
        },
        {
          label: "Review at 2 weeks, then monthly",
          detail: "Weight, eyes, nerves, skin, liver"
        }
      ]
    },
    {
      kind: "branch",
      heading: "New symptom on ATT",
      root: "What is the complaint?",
      arms: [
        {
          label: "Vision falls",
          tone: "warn",
          steps: [
            "Stop ethambutol",
            "Same-day eye review",
            "Do not restart"
          ]
        },
        {
          label: "Jaundice or vomiting",
          tone: "warn",
          steps: [
            "Check ALT now",
            "Stop H, R, Z if threshold met",
            "Restart stepwise"
          ]
        },
        {
          label: "Rash with fever or ulcers",
          tone: "warn",
          steps: [
            "Stop all drugs",
            "Admit",
            "One-by-one reintroduction if safe"
          ]
        },
        {
          label: "Tingling or joint pain",
          tone: "good",
          steps: [
            "Pyridoxine or paracetamol",
            "Continue ATT"
          ]
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Reintroduction after hepatitis - overview",
      steps: [
        {
          label: "Stop H, R and Z",
          detail: "ALT over 3 times with symptoms or 5 times without",
          tone: "warn"
        },
        {
          label: "Wait for recovery",
          detail: "ALT under 2 times upper limit and patient well"
        },
        {
          label: "Restart rifampicin with ethambutol",
          detail: "Repeat ALT in 3-7 days",
          tone: "decision"
        },
        {
          label: "Add isoniazid",
          detail: "Repeat ALT again"
        },
        {
          label: "Pyrazinamide last or never",
          detail: "Leave out after severe hepatitis; plan 9 months",
          tone: "warn"
        }
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**First-line ATT** is isoniazid, rifampicin, pyrazinamide and ethambutol.",
          "India gives **2HRZE then 4HRE daily** as fixed-dose tablets.",
          "**Combination** prevents growth of naturally resistant bacilli."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "**Isoniazid** blocks mycolic acid and kills dividing bacilli.",
          "**Rifampicin** blocks RNA polymerase and is the main sterilising drug.",
          "**Pyrazinamide** works in acid sites and shortened treatment to 6 months.",
          "**Ethambutol** blocks arabinogalactan and protects the other drugs."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Baseline: **weight, liver tests, creatinine, HIV and glucose**.",
          "Record **Snellen and Ishihara** for each eye.",
          "Check **ankle jerks and vibration** before isoniazid.",
          "Do **audiometry** before any aminoglycoside."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Tablets by weight band: **2, 3, 4, 5 and 6**.",
          "A **52 kg** adult takes 4 tablets daily.",
          "Give **pyridoxine 10 mg**, or 25-50 mg when nerve risk is high.",
          "Take on an **empty stomach**; a light meal is better than missing doses."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "**Ethambutol**: blurred vision and red-green loss.",
          "**Isoniazid**: burning feet, hepatitis or seizures.",
          "**Pyrazinamide**: joint pain and high uric acid; usually continue.",
          "**Rifampicin**: orange urine is harmless; purpura is dangerous.",
          "**Streptomycin**: imbalance and permanent deafness."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "Stop H, R and Z if ALT is **over 3 times with symptoms or 5 times without**.",
          "Restart when ALT is **under 2 times normal**, rifampicin first.",
          "Generalised rash: **stop all drugs**, then reintroduce one by one.",
          "**Never restart** rifampicin after thrombocytopenia, haemolysis or kidney injury."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**Pregnancy**: HRZE is used; avoid streptomycin.",
          "**Dialysis**: Z and E three times weekly after dialysis.",
          "**HIV**: dolutegravir 50 mg twice daily with rifampicin.",
          "**Contraception**: copper IUD, LNG-IUD or DMPA, not the pill or implant."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "**Visual loss, jaundice, mucosal rash or bleeding** needs same-day care.",
          "**Isoniazid overdose** needs IV pyridoxine gram for gram.",
          "Do not stop ATT for **raised uric acid alone**."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Review at **2 weeks, then monthly**.",
          "**Recheck the band** whenever weight changes by 5 kg.",
          "Reduce warfarin again when **rifampicin stops**."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "A **4-month rifapentine-moxifloxacin** regimen has conditional support abroad (2025).",
          "India's standard remains the **6-month programme regimen**."
        ]
      }
    ],
    tables: [
      {
        heading: "First-line drugs",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Isoniazid",
            "5 mg/kg oral daily, max 300 mg",
            "6 months",
            "Neuropathy, hepatitis"
          ],
          [
            "Rifampicin",
            "10 mg/kg oral daily, max 600 mg",
            "6 months",
            "Interactions, hepatitis, low platelets"
          ],
          [
            "Pyrazinamide",
            "25 mg/kg oral daily",
            "2 months",
            "Hepatitis, joint pain"
          ],
          [
            "Ethambutol",
            "15 mg/kg oral daily",
            "6 months in India",
            "Optic neuritis"
          ],
          [
            "Pyridoxine",
            "10 mg oral daily; 25-50 mg if high risk",
            "With isoniazid",
            "Avoid prolonged very high doses"
          ],
          [
            "Streptomycin",
            "15 mg/kg IM daily, max 1 g",
            "Reserve only",
            "Deafness, kidney injury, pregnancy"
          ]
        ]
      },
      {
        heading: "Tablets by weight",
        columns: [
          "Weight",
          "HRZE for 2 months",
          "HRE for 4 months"
        ],
        rows: [
          [
            "25-34 kg",
            "2",
            "2"
          ],
          [
            "35-49 kg",
            "3",
            "3"
          ],
          [
            "50-64 kg",
            "4",
            "4"
          ],
          [
            "65-75 kg",
            "5",
            "5"
          ],
          [
            "Over 75 kg",
            "6",
            "6"
          ]
        ]
      },
      {
        heading: "Rifampicin interactions",
        columns: [
          "Medicine",
          "Action"
        ],
        rows: [
          [
            "Pill or implant",
            "Use copper IUD, LNG-IUD or DMPA"
          ],
          [
            "Dolutegravir",
            "50 mg twice daily"
          ],
          [
            "Warfarin",
            "Monitor INR closely"
          ],
          [
            "DOAC",
            "Avoid"
          ],
          [
            "Prednisolone",
            "Often double the dose"
          ]
        ]
      }
    ],
    remember: [
      "**E Eyes, H Hands and feet, R Red urine, Z joints, S Stato-acoustic**",
      "**2-3-4-5-6** tablets for five weight bands",
      "**10 to prevent, 50-100 to treat** - pyridoxine",
      "**3 with symptoms, 5 without** - ALT stopping rule",
      "**R, then H, Z last or never** after hepatitis",
      "**High uric acid alone does not stop pyrazinamide**",
      "**Rifampicin adjustments must be reversed** after treatment ends"
    ]
  }
},
// </respiratory-first-line-att-drugs>
};

export default revision;
