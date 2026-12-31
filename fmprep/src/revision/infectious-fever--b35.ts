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
};

export default revision;
