import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// <infectious-fever-dengue-high-risk-groups>
"infectious-fever-dengue-high-risk-groups": {
  checked: "2026-12",
  updated: [
    "WHO arboviral guideline 2025: oral fluid protocol, no steroid or immunoglobulin, platelets for active bleeding",
    "NCVBDC National Guidelines 2023: separate section on high-risk groups",
    "Singapore National Dengue Guideline 2026: atypical dengue and co-infection in older adults"
  ],
  master: {
    heading: "High-risk dengue: whole topic at a glance",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "Dengue in pregnancy, infancy, old age or heart disease; admit even without warning signs"
      ],
      [
        "Why risky",
        "Baseline hides leak; poor tolerance of shock, fluid and bleeding"
      ],
      [
        "Pregnancy signs",
        "Haematocrit baseline 30-36%; 40% at term is high"
      ],
      [
        "Infant",
        "4-9 months, waning maternal IgG; check glucose and sodium"
      ],
      [
        "Elderly",
        "Afebrile, confusion, fall; SBP 40 mmHg below usual is shock"
      ],
      [
        "Heart",
        "Leak versus failure: JVP, echo, haematocrit"
      ],
      [
        "Tests",
        "NS1 to day 5, IgM after; haematocrit 4-6 hourly; ECG, troponin, LDH as needed"
      ],
      [
        "Fluids",
        "Isotonic; small steps; cardiac 250 mL aliquots; stop by 24-48 h"
      ],
      [
        "Delivery",
        "After the critical phase; platelets at delivery"
      ],
      [
        "Antiplatelets",
        "Old stent: hold below about 50,000; recent stent: cardiology daily"
      ],
      [
        "Expanded dengue",
        "Heart, brain, liver, kidney, HLH"
      ],
      [
        "Discharge",
        "Afebrile 48 h, eating, platelets rising above 50,000"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "First contact with high-risk dengue",
      steps: [
        {
          label: "Fever in season + pregnancy, infant, elderly or heart disease",
          detail: "Fix day 1 of fever",
          tone: "neutral"
        },
        {
          label: "Test on arrival",
          detail: "NS1 or IgM, malaria test, CBC with haematocrit, glucose",
          tone: "neutral"
        },
        {
          label: "Compare with own baseline",
          detail: "BP, pulse, haematocrit, weight",
          tone: "decision"
        },
        {
          label: "Admit",
          detail: "Even without warning signs",
          tone: "good"
        },
        {
          label: "Cold limbs, drowsy, breathless or bleeding",
          detail: "HDU or ICU now",
          tone: "warn"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Fluid steps when the heart is weak",
      steps: [
        {
          label: "Oral fluids",
          detail: "If drinking and warm",
          tone: "neutral"
        },
        {
          label: "2-3 mL/kg/h isotonic crystalloid",
          detail: "Poor intake or rising haematocrit; review in 2 h",
          tone: "neutral"
        },
        {
          label: "250 mL over 15-30 min",
          detail: "Shock with flat JVP; reassess, repeat if responsive",
          tone: "decision"
        },
        {
          label: "Noradrenaline early",
          detail: "Persisting hypotension without fluid response",
          tone: "warn"
        },
        {
          label: "Stop fluid, furosemide 20-40 mg IV",
          detail: "Recovery phase with overload",
          tone: "good"
        }
      ]
    },
    {
      kind: "branch",
      heading: "Pregnant with dengue: delivery decision",
      root: "Is delivery unavoidable now?",
      arms: [
        {
          label: "No",
          tone: "good",
          steps: [
            "Postpone beyond the critical phase",
            "Paracetamol, fluids, fetal monitoring",
            "Review when platelets rise"
          ]
        },
        {
          label: "Yes",
          tone: "warn",
          steps: [
            "Tertiary unit with blood and NICU",
            "Platelets at or during delivery",
            "IV oxytocin, tranexamic acid ready",
            "Observe newborn in hospital"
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
          "**High-risk dengue**: pregnancy, infant, elderly, heart disease.",
          "**Admit** even without warning signs.",
          "Danger period is **24-48 hours after fever falls**."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "Leak lasts **24-48 hours**, then fluid returns and can overload the heart.",
          "Infants: falling **maternal IgG** at 4-9 months enhances infection.",
          "Pregnancy: **haemodilution** hides leak.",
          "Elderly: stiff arteries keep pulse pressure wide."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Pregnancy: abdominal pain and vomiting can be mistaken for labour or **pre-eclampsia**.",
          "Infant: poor feeding, **seizure**, no urine for 6 hours.",
          "Elderly: **confusion or fall**, little fever.",
          "Beta-blocker hides **tachycardia**."
        ]
      },
      {
        title: "Investigations",
        points: [
          "**NS1** up to day 5, **IgM** from day 5, malaria test always.",
          "**Haematocrit 4-6 hourly** in the critical phase.",
          "Pregnancy: LDH, urine protein, coagulation, fetal monitoring.",
          "Cardiac: ECG, troponin, echo."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Paracetamol** only; no NSAID, no IM injection, no steroid.",
          "Oral fluids first if drinking.",
          "No **platelets** for a count alone.",
          "Hold SGLT2 inhibitor, diuretic and ACE inhibitor when intake is poor."
        ]
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Infant compensated shock: **10 mL/kg over 1 hour**.",
          "Heart failure with shock: **250 mL**, reassess, early noradrenaline.",
          "Overload in recovery: stop fluid, **furosemide**."
        ]
      },
      {
        title: "Special groups",
        points: [
          "Delay delivery until the **critical phase** is over.",
          "Give platelets **at or during delivery**; aim above 50,000 for caesarean.",
          "Observe the **newborn**; continue breastfeeding.",
          "Old stent: hold aspirin below about **50,000**.",
          "Recent stent: decide **daily with cardiology**."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "**Expanded dengue**: myocarditis, encephalitis, liver failure, AKI, HLH.",
          "Fever beyond day 7-8 with falling counts: check **ferritin**.",
          "Stent thrombosis follows forgotten antiplatelets."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Discharge: afebrile **48 hours**, eating, platelets rising.",
          "CBC in 3-7 days; growth scan in 2-4 weeks if pregnant.",
          "Write the **antiplatelet restart date**."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**WHO 2025**: first integrated arboviral guideline.",
          "**NCVBDC 2023**: section on high-risk groups."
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
            "Paracetamol",
            "500 mg-1 g oral 6-hourly; infant 10-15 mg/kg",
            "While febrile",
            "Max 3-4 g/day; 2 g if frail"
          ],
          [
            "Isotonic crystalloid",
            "2-7 mL/kg/h; cardiac shock 250 mL",
            "24-48 h",
            "Pulmonary oedema"
          ],
          [
            "Furosemide",
            "20-40 mg IV",
            "Single, repeat by response",
            "Never in the shock phase"
          ],
          [
            "Tranexamic acid",
            "1 g IV over 10 minutes",
            "Within 3 h of birth",
            "Seizure if given fast"
          ],
          [
            "Platelets",
            "1 adult dose IV",
            "At delivery or bleeding",
            "Short effect"
          ]
        ]
      },
      {
        heading: "Dengue or HELLP?",
        columns: [
          "Feature",
          "Dengue",
          "HELLP"
        ],
        rows: [
          [
            "Fever",
            "Yes",
            "No"
          ],
          [
            "BP",
            "Normal or low",
            "High"
          ],
          [
            "White cells",
            "Low",
            "Normal"
          ],
          [
            "Haematocrit",
            "Rises",
            "Falls"
          ],
          [
            "Delivery",
            "Postpone",
            "Usually needed"
          ]
        ]
      },
      {
        heading: "Leak or overload?",
        columns: [
          "Feature",
          "Leak",
          "Overload"
        ],
        rows: [
          [
            "Limbs",
            "Cold",
            "Warm"
          ],
          [
            "JVP",
            "Flat",
            "Raised"
          ],
          [
            "Haematocrit",
            "Rising",
            "Falling"
          ],
          [
            "Action",
            "Small bolus",
            "Stop fluid, diuretic"
          ]
        ]
      }
    ],
    remember: [
      "**PIEH**: Pregnancy, Infant, Elderly, Heart.",
      "Haematocrit 40% at term is **high**.",
      "Platelets **with the knife, not the night before**.",
      "**250 mL and look again** in heart disease.",
      "SBP **40 mmHg below usual** is shock in the elderly.",
      "No restart date means **stent at risk**."
    ]
  }
},
// </infectious-fever-dengue-high-risk-groups>
// <infectious-fever-herpes-zoster-adult>
"infectious-fever-herpes-zoster-adult": {
  checked: "2026-12",
  updated: [
    "RZV launched in India in April 2023 for adults 50 years and above",
    "CDC: immunocompromised adults from 19 years, second dose possible at 1-2 months",
    "Nature 2025: live zoster vaccination linked to fewer dementia diagnoses in Wales; not an indication"
  ],
  master: {
    heading: "Herpes zoster: whole topic at a glance",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "Reactivation of latent VZV in a sensory ganglion; one dermatome"
      ],
      [
        "Risk",
        "Age above 50, HIV, cancer, transplant, steroids, JAK inhibitors, diabetes"
      ],
      [
        "Prodrome",
        "Burning pain 1-5 days before rash"
      ],
      [
        "Signs",
        "Grouped vesicles stopping at the midline"
      ],
      [
        "Danger sites",
        "Nose tip (eye), ear (Ramsay Hunt), S2-4 (bladder)"
      ],
      [
        "Disseminated",
        "More than 20 vesicles outside primary and adjacent dermatomes"
      ],
      [
        "Tests",
        "Clinical; PCR if atypical; Tzanck cannot separate HSV"
      ],
      [
        "Antiviral",
        "Valaciclovir 1 g three times daily for 7 days, within 72 h"
      ],
      [
        "Severe",
        "IV acyclovir 10 mg/kg 8-hourly; isolate"
      ],
      [
        "Pain",
        "Paracetamol, short tramadol, gabapentin or pregabalin"
      ],
      [
        "PHN",
        "Pain 90 days or more; 10-20%"
      ],
      [
        "Contacts",
        "Can give chickenpox; immune globulin within 10 days if high risk"
      ],
      [
        "Vaccine",
        "RZV 2 doses, 2-6 months apart, from 50 years"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Painful dermatomal rash in the OPD",
      steps: [
        {
          label: "Grouped vesicles in one dermatome",
          detail: "Prodromal pain; stops at midline",
          tone: "neutral"
        },
        {
          label: "Check eye, ear, power, bladder, brain",
          detail: "Any positive: refer the same day",
          tone: "warn"
        },
        {
          label: "Count vesicles outside the dermatome",
          detail: "More than 20: disseminated",
          tone: "decision"
        },
        {
          label: "Check immune status and creatinine",
          detail: "HIV test when indicated",
          tone: "neutral"
        },
        {
          label: "Start oral antiviral",
          detail: "Valaciclovir 1 g three times daily for 7 days",
          tone: "good"
        }
      ]
    },
    {
      kind: "branch",
      heading: "Rash older than 72 hours",
      root: "Is there a reason to treat now?",
      arms: [
        {
          label: "Treat",
          tone: "good",
          steps: [
            "New vesicles still forming",
            "Immunocompromised",
            "Eye, ear or CNS disease"
          ]
        },
        {
          label: "Pain and skin care only",
          tone: "neutral",
          steps: [
            "Healthy host, all lesions crusted",
            "Analgesic ladder",
            "Review for PHN"
          ]
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Zoster pain ladder",
      steps: [
        {
          label: "Paracetamol 1 g 6-8 hourly",
          detail: "Maximum 3-4 g/day",
          tone: "neutral"
        },
        {
          label: "Add tramadol 50 mg 6-8 hourly",
          detail: "Short course only",
          tone: "neutral"
        },
        {
          label: "Gabapentin or pregabalin",
          detail: "Start low, reduce in CKD",
          tone: "neutral"
        },
        {
          label: "Amitriptyline 10-25 mg at night",
          detail: "Caution in elderly and heart disease",
          tone: "neutral"
        },
        {
          label: "Lidocaine 5% plaster",
          detail: "Healed intact skin only",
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
          "**Reactivation** of latent VZV, not new infection.",
          "Lifetime risk is about **1 in 3**.",
          "A contact can catch **chickenpox**, not zoster."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "**Age above 50** is the main risk.",
          "Immunosuppression: HIV, cancer, transplant, steroid, **JAK inhibitor**.",
          "Offer **HIV test** when young, recurrent or multidermatomal."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "Falling **T-cell immunity** lets virus replicate in the ganglion.",
          "Nerve inflammation causes **pain before rash**.",
          "Nerve damage leads to **PHN**."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Burning pain for **1-5 days**, then grouped vesicles.",
          "Rash **stops at the midline**; crusts in 7-10 days.",
          "**Hutchinson sign**: nose-tip vesicles mean eye risk.",
          "**Ramsay Hunt**: ear vesicles with facial palsy.",
          "Sacral zoster can cause **urinary retention**."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Diagnosis is **clinical**.",
          "**PCR** for atypical or disseminated disease.",
          "Tzanck smear cannot separate **VZV from HSV**."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Valaciclovir 1 g three times daily for 7 days**.",
          "Or **acyclovir 800 mg five times daily** for 7-10 days.",
          "After 72 hours treat if new vesicles or **high-risk disease**.",
          "No topical acyclovir; no routine steroid."
        ]
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "**More than 20 vesicles** outside the dermatome means disseminated.",
          "**IV acyclovir 10 mg/kg 8-hourly**, slow infusion with fluids.",
          "**Airborne and contact** precautions until crusted."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**CKD**: valaciclovir 1 g 12-hourly at 30-49 mL/min, daily at 10-29.",
          "**Pregnancy**: acyclovir is acceptable; fetal risk is minimal.",
          "**Non-immune pregnant contact**: IgG, then immune globulin within 10 days."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "**PHN**: pain for 90 days or more, 10-20%.",
          "Eye loss, deafness, motor weakness, **stroke**.",
          "Confusion on treatment in CKD suggests **drug toxicity**."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**RZV** in India since 2023, from 50 years.",
          "**Two IM doses**, 2-6 months apart; 1-2 months if immunocompromised.",
          "Dementia benefit is a research signal for the **live vaccine**."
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
            "Valaciclovir",
            "1 g oral three times daily",
            "7 days",
            "Confusion in CKD unless reduced"
          ],
          [
            "Famciclovir",
            "500 mg oral three times daily",
            "7 days",
            "Headache; reduce in CKD"
          ],
          [
            "Acyclovir",
            "800 mg oral five times daily",
            "7-10 days",
            "Nausea; reduce in CKD"
          ],
          [
            "Acyclovir IV",
            "10 mg/kg 8-hourly",
            "10-14 days in total",
            "Kidney crystals; hydrate"
          ],
          [
            "Gabapentin",
            "300 mg at night, titrate",
            "Until pain settles, then taper",
            "Sedation, falls"
          ]
        ]
      },
      {
        heading: "Look-alikes",
        columns: [
          "Condition",
          "Distribution",
          "Clue"
        ],
        rows: [
          [
            "Zoster",
            "One dermatome",
            "Pain first"
          ],
          [
            "Herpes simplex",
            "Same small site",
            "Recurrent"
          ],
          [
            "Paederus dermatitis",
            "Linear, exposed skin",
            "Monsoon, no neuralgia"
          ],
          [
            "Varicella",
            "Both sides",
            "Itch, all stages"
          ]
        ]
      },
      {
        heading: "Recombinant or live vaccine",
        columns: [
          "Feature",
          "Recombinant",
          "Live"
        ],
        rows: [
          [
            "Doses",
            "2 IM",
            "1 SC"
          ],
          [
            "Efficacy",
            "About 90-97%",
            "About 50%"
          ],
          [
            "Weak immunity",
            "Allowed",
            "Contraindicated"
          ]
        ]
      }
    ],
    remember: [
      "**1 g, 3 times, 7 days** for valaciclovir.",
      "**72 hours** is a target, not a wall.",
      "**Nose tip = eye today**.",
      "**20 outside = disseminated**.",
      "**90 days = PHN**.",
      "RZV **50-2-2 to 6**: age 50, 2 doses, 2-6 months.",
      "Antivirals shorten zoster; the **vaccine prevents PHN**."
    ]
  }
},
// </infectious-fever-herpes-zoster-adult>
// <infectious-fever-hiv-primary-care>
"infectious-fever-hiv-primary-care": {
  checked: "2026-12",
  updated: [
    "ACC/AHA 2026 and HHS HIV panel: statin for people with HIV aged 40-75 years",
    "ESC/EAS 2025: statin from age 40 regardless of risk",
    "WHO 2025: integrate diabetes, hypertension, mental health and alcohol care into HIV services",
    "WHO 2025: cabotegravir plus rilpivirine as a switch option without active hepatitis B",
    "India 2026: single-dose HPV programme at 14 years; girls with HIV need more doses"
  ],
  master: {
    heading: "HIV primary care: whole topic at a glance",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "Lifelong shared care with the ART centre"
      ],
      [
        "Burden",
        "About 25.2 lakh PLHIV; adult prevalence 0.18% (2026)"
      ],
      [
        "Goals",
        "Suppressed virus, long healthy life, no transmission, no stigma"
      ],
      [
        "Every visit",
        "Adherence, TB four-symptom screen, BP, weight, mood, pregnancy wish"
      ],
      [
        "Every year",
        "Viral load, creatinine, urine, glucose, lipids, ALT, syphilis"
      ],
      [
        "Heart",
        "Statin from 40 to 75 years; stop tobacco"
      ],
      [
        "Cervix",
        "HPV DNA from 25 years, every 3-5 years"
      ],
      [
        "Vaccines",
        "Influenza, pneumococcal, hepatitis B, HPV 3 doses, zoster"
      ],
      [
        "Live vaccines",
        "Only if CD4 is 200 or more"
      ],
      [
        "Interactions",
        "Metals 2 h/6 h; metformin max 1 g; no simvastatin with boosted PI"
      ],
      [
        "Conception",
        "Suppressed 6 months, or PrEP for partner; folic acid"
      ],
      [
        "Law",
        "HIV Act 2017: consent, confidentiality, no discrimination"
      ],
      [
        "Refer",
        "Viral load above 1,000, pregnancy, TB, renal decline"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "From positive test to steady care",
      steps: [
        {
          label: "Confirmed HIV-positive",
          detail: "Private counselling, support person",
          tone: "neutral"
        },
        {
          label: "Link to ART centre the same day",
          detail: "Named contact; check arrival within 7 days",
          tone: "decision"
        },
        {
          label: "ART started",
          detail: "Viral load at 6 and 12 months",
          tone: "neutral"
        },
        {
          label: "Suppressed and stable",
          detail: "Link ART centre, multi-month supply",
          tone: "good"
        },
        {
          label: "Annual family-doctor check",
          detail: "Heart, kidney, cervix, vaccines, mood",
          tone: "good"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Viral load above 1,000 copies/mL",
      steps: [
        {
          label: "Ask about missed doses",
          detail: "No blame; look for stigma, cost, travel, mood",
          tone: "neutral"
        },
        {
          label: "Look for interactions",
          detail: "Metals, rifampicin, anticonvulsants, vomiting",
          tone: "neutral"
        },
        {
          label: "Enhanced adherence support",
          detail: "About 3 months",
          tone: "neutral"
        },
        {
          label: "Repeat viral load",
          detail: "Below 1,000: continue",
          tone: "decision"
        },
        {
          label: "Still above 1,000",
          detail: "ART centre for treatment failure",
          tone: "warn"
        }
      ]
    },
    {
      kind: "branch",
      heading: "Couple with one HIV-positive partner wants a child",
      root: "Is the positive partner suppressed for 6 months or more?",
      arms: [
        {
          label: "Yes",
          tone: "good",
          steps: [
            "Treat STIs, start folic acid",
            "Condomless sex timed to ovulation",
            "Antenatal care early"
          ]
        },
        {
          label: "No or not sure",
          tone: "warn",
          steps: [
            "Condoms now",
            "Adherence support, repeat viral load",
            "PrEP for the negative partner"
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
          "HIV on ART is a **chronic disease**.",
          "India: about **25.2 lakh** PLHIV, adult prevalence **0.18%** in 2026.",
          "Weakest step in the cascade is **staying on ART**."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "**Tobacco**, BP, diabetes and lipids drive late illness.",
          "**Immune activation** persists even when suppressed.",
          "Tenofovir disoproxil harms **kidney and bone**; dolutegravir adds **weight**."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Ask missed doses **without blame**.",
          "**TB screen** every visit: cough, fever, weight loss, night sweats.",
          "Ask **mood**, violence, contraception and wish for a child.",
          "New oral candida or zoster: check **viral load**."
        ]
      },
      {
        title: "Investigations",
        points: [
          "**Viral load yearly** once suppressed.",
          "Yearly **creatinine, urine, glucose, lipids, ALT**, syphilis test.",
          "Small stable creatinine rise is a **dolutegravir effect**.",
          "Glycosuria with normal sugar suggests **tenofovir damage**."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Statin** at 40-75 years: pitavastatin 4 mg or atorvastatin 20 mg.",
          "**Metformin** maximum 1,000 mg/day with dolutegravir.",
          "Dolutegravir **2 hours before or 6 hours after** calcium, iron or antacid.",
          "No **simvastatin** with boosted protease inhibitors."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Cervix**: HPV DNA from 25 years, every 3-5 years.",
          "**Vaccines**: influenza, pneumococcal, hepatitis B, HPV, zoster.",
          "**Live vaccines** only if CD4 is 200 or more.",
          "Check **anti-HBs** after hepatitis B vaccine."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**Safer conception**: suppressed 6 months or PrEP for partner.",
          "**Efavirenz** weakens implants and pills; dolutegravir does not.",
          "**Hepatitis B**: never stop tenofovir-lamivudine suddenly.",
          "Above 50: check **frailty**, falls and memory."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "Severe **headache**, breathlessness or fever with low CD4: admit.",
          "**Suicidal thoughts** or violence after disclosure: act today.",
          "Muscle pain on statin with boosted drugs: check **CK**."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Stable: review every **3-6 months** plus an annual check.",
          "**ART centre** for viral load above 1,000, pregnancy, TB.",
          "**HIV Act 2017**: consent, privacy, no discrimination; helpline 1097."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**2026**: statin for HIV at 40-75 years whatever the risk.",
          "**WHO 2025**: join HIV care with diabetes, BP and mental health care.",
          "**WHO 2025**: long-acting cabotegravir plus rilpivirine as a switch."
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
            "Pitavastatin",
            "4 mg oral daily",
            "Long term",
            "Myalgia, small diabetes risk"
          ],
          [
            "Atorvastatin",
            "20 mg oral daily",
            "Long term",
            "Start 10 mg with boosted PI"
          ],
          [
            "Metformin",
            "500 mg oral twice daily",
            "Long term",
            "Max 1 g/day with dolutegravir"
          ],
          [
            "Sertraline",
            "50 mg oral daily",
            "6 months or more",
            "Nausea"
          ],
          [
            "Hepatitis B vaccine",
            "40 micrograms IM",
            "0, 1, 2, 6 months",
            "Check anti-HBs"
          ]
        ]
      },
      {
        heading: "Annual checks",
        columns: [
          "Area",
          "Test",
          "Interval"
        ],
        rows: [
          [
            "HIV",
            "Viral load",
            "Yearly"
          ],
          [
            "Kidney",
            "Creatinine, urine protein",
            "Yearly"
          ],
          [
            "Metabolic",
            "Glucose, lipids, BP",
            "Yearly; BP every visit"
          ],
          [
            "Cervix",
            "HPV DNA",
            "3-5 years"
          ],
          [
            "Mood",
            "PHQ-2",
            "Yearly"
          ]
        ]
      },
      {
        heading: "General population or woman with HIV: cervix and HPV",
        columns: [
          "Item",
          "General",
          "With HIV"
        ],
        rows: [
          [
            "Start age",
            "30 years",
            "25 years"
          ],
          [
            "HPV DNA interval",
            "5-10 years",
            "3-5 years"
          ],
          [
            "HPV vaccine",
            "1 dose in national programme",
            "At least 2, ideally 3 doses"
          ]
        ]
      }
    ],
    remember: [
      "**VITAL**: Viral load, Immunise, TB and tobacco, Annual metabolic checks, Low mood and love life.",
      "**40 with HIV = statin talk**.",
      "**25 for the cervix**.",
      "**2 before, 6 after** for metals.",
      "**1 gram** metformin ceiling with dolutegravir.",
      "**CD4 200** for live vaccines.",
      "**U=U** through sex."
    ]
  }
},
// </infectious-fever-hiv-primary-care>
};

export default revision;
