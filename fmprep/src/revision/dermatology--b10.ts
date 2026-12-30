import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-bullous-disorders": {
    checked: "2026-12",
    updated: [
      "Consensus Based Indian Guidelines for pemphigus vulgaris and foliaceus (IDOJ, January 2025) added",
      "EADV pemphigus 2020: rituximab with steroid is first line in moderate-to-severe disease",
      "EADV bullous pemphigoid 2022: potent topical steroid first, prednisone 0.5 mg/kg/day as alternative",
      "FDA June 2025: dupilumab approved for adult bullous pemphigoid"
    ],
    master: {
      heading: "Pemphigus and pemphigoid in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Pemphigus: intraepidermal split, anti-desmoglein. Pemphigoid: subepidermal split, anti-BP180 and BP230"
        ],
        [
          "Who",
          "Pemphigus: 30-50 years in India. Pemphigoid: over 60-70 years"
        ],
        [
          "Triggers",
          "Penicillamine, captopril; gliptins, diuretics, checkpoint inhibitors; tumour in paraneoplastic type"
        ],
        [
          "Look",
          "Pemphigus: painful, flaccid, mouth first. Pemphigoid: itchy, tense, mouth spared"
        ],
        [
          "Bedside signs",
          "Nikolsky and bulla spread positive in pemphigus; Nikolsky negative in pemphigoid"
        ],
        [
          "Biopsies",
          "Blister edge in formalin; perilesional skin in Michel medium or saline for DIF"
        ],
        [
          "DIF",
          "Fishnet in pemphigus; linear in pemphigoid; granular IgA in dermatitis herpetiformis"
        ],
        [
          "Supportive care",
          "Leave roof, paraffin gauze, mouth care, fluids, protein, treat infection"
        ],
        [
          "Pemphigus drugs",
          "Prednisolone about 1 mg/kg/day plus rituximab 1 g on days 0 and 14"
        ],
        [
          "Pemphigoid drugs",
          "Clobetasol 0.05%; prednisolone 0.5 mg/kg/day; doxycycline; dupilumab"
        ],
        [
          "Screen first",
          "Hepatitis B, hepatitis C, HIV, TB, pregnancy; G6PD for dapsone"
        ],
        [
          "Refer",
          "Same day if extensive, septic, eye or airway signs; others within a week"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Adult with blisters: diagnostic flow",
        steps: [
          {
            label: "Sick, febrile or dusky painful skin?",
            detail: "Think SJS/TEN or sepsis: admit now",
            tone: "warn"
          },
          {
            label: "Exclude common causes",
            detail: "Bites, burns, impetigo, herpes, contact dermatitis, diabetic bulla"
          },
          {
            label: "Flaccid or tense? Mouth involved?",
            detail: "Flaccid with mouth: pemphigus. Tense with itch: pemphigoid",
            tone: "decision"
          },
          {
            label: "Tzanck smear and drug review",
            detail: "Acantholytic cells; ask about gliptin, captopril"
          },
          {
            label: "Two biopsies",
            detail: "Blister edge in formalin; perilesional in Michel medium"
          },
          {
            label: "DIF gives the diagnosis",
            detail: "Fishnet, linear or granular IgA",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Bullous pemphigoid: treatment ladder",
        steps: [
          {
            label: "Stop trigger and dress skin",
            detail: "Replace gliptin; leave blister roof"
          },
          {
            label: "Potent topical steroid",
            detail: "Clobetasol 0.05% to lesions"
          },
          {
            label: "Oral prednisolone",
            detail: "0.5 mg/kg/day, taper after control"
          },
          {
            label: "Steroid-sparing drug",
            detail: "Doxycycline 100 mg twice daily; methotrexate, azathioprine or mycophenolate"
          },
          {
            label: "Biologic or IVIG",
            detail: "Dupilumab 600 mg then 300 mg every 2 weeks; rituximab if resistant",
            tone: "warn"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Pemphigus versus pemphigoid at a glance",
        columns: [
          "Feature",
          "Pemphigus vulgaris",
          "Bullous pemphigoid"
        ],
        rows: [
          [
            "Blister",
            "Flaccid",
            "Tense"
          ],
          [
            "Symptom",
            "Pain",
            "Itch"
          ],
          [
            "Mouth",
            "Usually involved",
            "Usually spared"
          ],
          [
            "Nikolsky",
            "Positive",
            "Negative"
          ],
          [
            "Split",
            "Suprabasal",
            "Subepidermal"
          ],
          [
            "DIF",
            "Fishnet IgG and C3",
            "Linear IgG and C3"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pemphigus** is an intraepidermal autoimmune blistering disease; antibodies attack desmogleins.",
            "**Bullous pemphigoid** is subepidermal; antibodies attack BP180 and BP230.",
            "Pemphigus presents at **30-50 years** in India; pemphigoid mostly after 60-70 years.",
            "A Kerala district survey estimated pemphigus at **4.4 per million**."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Gliptins**, most of all vildagliptin, can trigger pemphigoid 1-2 years after starting.",
            "**Penicillamine and captopril** can trigger pemphigus.",
            "Stroke, dementia and Parkinson disease are linked to pemphigoid.",
            "**Paraneoplastic pemphigus** goes with lymphoma, CLL, Castleman disease and thymoma."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**Dsg3** antibodies damage mucosa; **Dsg1** antibodies damage superficial skin.",
            "Loss of cell adhesion is **acantholysis**; basal cells look like a row of tombstones.",
            "Pemphigoid roof is full epidermis, so the blister stays **tense**.",
            "Eosinophils, IgE and IL-4/IL-13 explain itch in pemphigoid."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Mouth erosions come first** in over half of pemphigus vulgaris patients.",
            "Pemphigus gives painful raw areas; intact blisters are few.",
            "Pemphigoid starts as itchy eczema-like or urticated plaques before blisters.",
            "**Pemphigus foliaceus** shows cornflake crusts on scalp and upper trunk, with a normal mouth.",
            "**Nikolsky sign** is positive in pemphigus, SJS/TEN and scalded skin syndrome."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**Tzanck smear** shows acantholytic cells in pemphigus.",
            "Send the **blister edge in formalin** for histology.",
            "Send **perilesional skin in Michel medium or saline** for immunofluorescence.",
            "**Fishnet** means pemphigus, **linear** means pemphigoid, **granular IgA** means dermatitis herpetiformis.",
            "Screen for hepatitis B, HIV, TB and pregnancy before immunosuppression."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Stop the trigger drug; leave the blister roof and use non-adherent dressings.",
            "**Pemphigoid**: clobetasol 0.05%, or prednisolone **0.5 mg/kg/day** if topical care is not feasible.",
            "**Moderate-to-severe pemphigus**: prednisolone about 1 mg/kg/day plus **rituximab 1 g on days 0 and 14**.",
            "Taper steroid only when new lesions stop and old ones heal."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Azathioprine or mycophenolate spare steroid but take **6-12 weeks** to act.",
            "**DCP pulse** remains an Indian option when rituximab is unaffordable; warn about infertility.",
            "**Dupilumab** is approved by the FDA for adult pemphigoid (June 2025).",
            "IVIG 2 g/kg per cycle is for resistant disease."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit if erosions exceed about **10% body surface**, or with fever or poor intake.",
            "Give fluids for urine output of **0.5 mL/kg/hour**; burns formulas overfill these patients.",
            "Culture and treat infection; do not give routine prophylactic antibiotics.",
            "Use barrier nursing, warmth, protein feeding and glucose monitoring."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: prednisolone is preferred; avoid mycophenolate, cyclophosphamide and methotrexate.",
            "**Pemphigoid gestationis** starts around the umbilicus.",
            "Elderly patients die of steroid harm; use the lowest effective dose.",
            "Give hepatitis B antiviral cover before rituximab if HBsAg is positive."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer suspected cases within **1 week**; same day if septic or extensive.",
            "Review every 1-2 weeks while active, then every 1-3 months.",
            "Check BP, glucose, CBC, liver tests, bones and eyes.",
            "Give inactivated vaccines before rituximab; **no live vaccines**.",
            "Never stop steroid suddenly; carry a steroid card."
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
              "Clobetasol 0.05%",
              "Topical once or twice daily",
              "Until control, then taper",
              "Atrophy; large amounts suppress adrenals"
            ],
            [
              "Prednisolone",
              "PV about 1 mg/kg/day; BP 0.5 mg/kg/day oral",
              "Months, tapering",
              "Diabetes, infection, bone loss"
            ],
            [
              "Rituximab",
              "1 g IV, days 0 and 14",
              "Repeat if relapse",
              "Infusion reaction; hepatitis B reactivation"
            ],
            [
              "Azathioprine",
              "1-2.5 mg/kg/day oral",
              "Long term",
              "Cytopenia, hepatitis; avoid allopurinol"
            ],
            [
              "Doxycycline",
              "100 mg twice daily oral",
              "Months",
              "Photosensitivity, oesophagitis"
            ],
            [
              "Dapsone",
              "50-100 mg/day oral",
              "Long term",
              "Haemolysis; check G6PD"
            ],
            [
              "Dupilumab",
              "600 mg SC, then 300 mg every 2 weeks",
              "With steroid taper",
              "Conjunctivitis, arthralgia"
            ]
          ]
        },
        {
          heading: "Differential of blisters",
          columns: [
            "Condition",
            "Key feature",
            "Confirming test"
          ],
          rows: [
            [
              "Pemphigus vulgaris",
              "Mouth erosions, flaccid bullae",
              "Fishnet DIF"
            ],
            [
              "Bullous pemphigoid",
              "Old age, itch, tense bullae",
              "Linear DIF"
            ],
            [
              "SJS/TEN",
              "New drug, dusky skin, fever",
              "Clinical; histology"
            ],
            [
              "Bullous impetigo",
              "Child, localised, crust",
              "Gram stain and culture"
            ],
            [
              "Zoster",
              "Dermatomal pain, grouped vesicles",
              "Tzanck or PCR"
            ],
            [
              "Dermatitis herpetiformis",
              "Extensor itch, coeliac disease",
              "Granular IgA; anti-tTG"
            ]
          ]
        },
        {
          heading: "Split level and antigen",
          columns: [
            "Disease",
            "Split",
            "Antigen"
          ],
          rows: [
            [
              "Pemphigus foliaceus",
              "Subcorneal",
              "Desmoglein 1"
            ],
            [
              "Pemphigus vulgaris",
              "Suprabasal",
              "Desmoglein 3, with or without 1"
            ],
            [
              "Bullous pemphigoid",
              "Subepidermal",
              "BP180, BP230"
            ],
            [
              "Epidermolysis bullosa acquisita",
              "Subepidermal",
              "Collagen VII"
            ]
          ]
        }
      ],
      remember: [
        "PemphiguS is Superficial; pemphigoiD is Deep.",
        "Pain and flaccid: pemphigus. Itch and tense: pemphigoid.",
        "Fishnet, line, granules: pemphigus, pemphigoid, dermatitis herpetiformis.",
        "Formalin for histology, Michel for immunofluorescence.",
        "Elderly diabetic with blisters: check for a gliptin.",
        "Mouth ulcer beyond 3 weeks: biopsy.",
        "Hepatitis B test before rituximab."
      ]
    }
  },
  "dermatology-skin-cancers": {
    checked: "2026-12",
    updated: [
      "ESMO 2024 melanoma: margins 0.5, 1 and 2 cm; sentinel node biopsy over 1 mm",
      "FDA October 2025: adjuvant cemiplimab for high-risk cutaneous SCC",
      "EADO 2023 BCC: easy- versus difficult-to-treat; surgery first",
      "JAMA Dermatology 2025: nicotinamide 500 mg twice daily linked to fewer new skin cancers"
    ],
    master: {
      heading: "Skin cancer in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Types",
          "BCC and SCC (keratinocyte), melanoma (melanocyte)"
        ],
        [
          "India",
          "About 1-2% or less of cancers; acral melanoma commonest subtype"
        ],
        [
          "Causes",
          "Ultraviolet light, arsenic, scars, immunosuppression, xeroderma pigmentosum, HPV"
        ],
        [
          "BCC",
          "Pearly, rolled edge, telangiectasia, slow, upper face"
        ],
        [
          "SCC",
          "Indurated, everted edge, lip, ear, hand, scar; nodes 2-5%"
        ],
        [
          "Melanoma",
          "ABCDE, EFG, ugly duckling, Hutchinson sign"
        ],
        [
          "Referral score",
          "Weighted 7-point checklist 3 or more: urgent"
        ],
        [
          "Biopsy",
          "Full thickness; 2 mm margin excision for suspected melanoma"
        ],
        [
          "Prognosis",
          "Breslow thickness, then ulceration, then nodes"
        ],
        [
          "Margins",
          "Melanoma 0.5, 1, 2 cm; BCC 3-5 mm; SCC 4-6 mm or more"
        ],
        [
          "Topicals",
          "5-FU for actinic keratosis; imiquimod for superficial BCC"
        ],
        [
          "Advanced",
          "Vismodegib for BCC; cemiplimab for SCC; checkpoint or BRAF plus MEK for melanoma"
        ],
        [
          "Prevent",
          "Shade, clothing, safe water, scar care, monthly self-check"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspicious skin lesion: what to do",
        steps: [
          {
            label: "Look at whole skin, nails, soles and nodes",
            detail: "Good light, dermoscope if available"
          },
          {
            label: "Changing, bleeding, firm or not healing?",
            detail: "ABCDE, EFG, 7-point score 3 or more",
            tone: "decision"
          },
          {
            label: "Full-thickness biopsy",
            detail: "2 mm margin if melanoma suspected; indurated edge if SCC"
          },
          {
            label: "Never freeze or shave an undiagnosed dark lesion",
            tone: "warn"
          },
          {
            label: "Stage",
            detail: "Breslow, ulceration, nodes; imaging if advanced"
          },
          {
            label: "Definitive excision and follow-up",
            detail: "Skin and nodes every 3-6 months at first",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Melanoma margin and node plan by thickness",
        steps: [
          {
            label: "In situ",
            detail: "0.5 cm margin; no node biopsy",
            tone: "good"
          },
          {
            label: "1 mm or less",
            detail: "1 cm margin; discuss node biopsy if 0.8 mm or ulcerated"
          },
          {
            label: "Over 1 to 2 mm",
            detail: "1 cm margin with sentinel node biopsy"
          },
          {
            label: "Over 2 mm",
            detail: "2 cm margin with sentinel node biopsy"
          },
          {
            label: "Clinical node disease",
            detail: "Neoadjuvant immunotherapy, then surgery",
            tone: "warn"
          }
        ]
      },
      {
        kind: "compare",
        heading: "BCC, SCC and melanoma",
        columns: [
          "Feature",
          "BCC",
          "SCC",
          "Melanoma"
        ],
        rows: [
          [
            "Edge",
            "Rolled, pearly",
            "Everted, indurated",
            "Irregular, notched"
          ],
          [
            "Growth",
            "Years",
            "Weeks to months",
            "Months"
          ],
          [
            "Metastasis",
            "Very rare",
            "2-5%",
            "Common if thick"
          ],
          [
            "Indian clue",
            "Often pigmented",
            "Scar, arsenic, Kangri",
            "Sole and nail"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**BCC** invades locally and rarely spreads; **SCC** can reach nodes.",
            "**Melanoma** is least common but causes most skin cancer deaths worldwide.",
            "Skin cancer is about **1-2% or less** of Indian cancers.",
            "**Acral melanoma** is the commonest melanoma subtype in Indian series."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "Ultraviolet light is the main cause worldwide.",
            "**Arsenic** in tube-well water causes many tumours on covered skin.",
            "**Marjolin ulcer** is SCC in a burn scar, sinus or chronic ulcer.",
            "Transplant drugs, HIV and HPV raise SCC risk.",
            "A child with skin cancer probably has **xeroderma pigmentosum**."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**PTCH1** loss switches on the hedgehog pathway in BCC.",
            "SCC grows stepwise: actinic keratosis, Bowen disease, invasive cancer.",
            "Melanoma grows sideways first, then **vertically**; depth predicts spread.",
            "**BRAF V600** is common in skin melanoma; KIT is seen more in acral melanoma."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**BCC**: pearly papule, rolled edge, telangiectasia, upper face.",
            "**SCC**: tender indurated nodule or ulcer with everted edge.",
            "**ABCDE**: asymmetry, border, colour, diameter over 6 mm, evolving.",
            "**EFG**: elevated, firm, growing - the nodular melanoma rule.",
            "**Hutchinson sign** is nail streak pigment spreading to the nail fold."
          ]
        },
        {
          title: "Differential diagnosis",
          points: [
            "Seborrhoeic keratosis looks **stuck-on** and waxy.",
            "Pyogenic granuloma can hide amelanotic melanoma; always send histology.",
            "Subungual haematoma grows out with the nail.",
            "Bowen disease mimics a single patch of eczema or tinea."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Suspected melanoma: **full-thickness excision with 2 mm margin**, never a superficial shave.",
            "SCC or BCC: biopsy the **indurated edge**.",
            "The report must give **Breslow thickness and ulceration**.",
            "Sentinel node biopsy is advised for melanoma **over 1 mm**.",
            "Test BRAF in stage III-IV disease."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**BCC**: excision; Mohs for facial, recurrent or high-risk tumours.",
            "**SCC**: excision with 4-6 mm margin, wider if high risk; check nodes.",
            "**Melanoma margins**: 0.5 cm in situ, 1 cm up to 2 mm, 2 cm above.",
            "Superficial BCC: imiquimod 5% five days a week for 6 weeks.",
            "Actinic keratosis: cryotherapy or 5-FU 5% twice daily for 2-4 weeks."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Advanced BCC: **vismodegib 150 mg daily**, then cemiplimab.",
            "Advanced SCC: **cemiplimab 350 mg** every 3 weeks.",
            "Stage III melanoma: neoadjuvant immunotherapy, then surgery.",
            "Stage IV melanoma: checkpoint inhibitors, or BRAF plus MEK inhibitors if mutated."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "An ulcer not healed in **4-6 weeks** needs a biopsy.",
            "Numbness or facial weakness suggests nerve invasion.",
            "Colitis, pneumonitis or endocrine failure on immunotherapy needs urgent steroid.",
            "Neglected BCC destroys nose, eyelid and orbit."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer urgently if the **7-point score is 3 or more**.",
            "Review SCC every 3-6 months for 2 years.",
            "Review melanoma with skin and node checks, then yearly for life.",
            "Teach monthly checks of soles, nails and scalp.",
            "**Nicotinamide 500 mg twice daily** may help after a first keratinocyte cancer."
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
              "5-fluorouracil 5%",
              "Topical twice daily",
              "2-4 weeks (actinic keratosis)",
              "Brisk redness; avoid in pregnancy"
            ],
            [
              "Imiquimod 5%",
              "Topical 5 days a week",
              "6 weeks",
              "Local reaction, flu-like illness"
            ],
            [
              "Nicotinamide",
              "500 mg twice daily oral",
              "Long term, high risk",
              "Nausea"
            ],
            [
              "Vismodegib",
              "150 mg daily oral",
              "Until progression",
              "Cramps, taste loss, teratogenic"
            ],
            [
              "Cemiplimab",
              "350 mg IV every 3 weeks",
              "Until progression",
              "Immune colitis, pneumonitis"
            ],
            [
              "Dabrafenib plus trametinib",
              "150 mg twice daily plus 2 mg daily oral",
              "BRAF V600 melanoma",
              "Fever, cardiomyopathy"
            ]
          ]
        },
        {
          heading: "Weighted 7-point checklist",
          columns: [
            "Feature",
            "Points"
          ],
          rows: [
            [
              "Change in size",
              "2"
            ],
            [
              "Irregular shape",
              "2"
            ],
            [
              "Irregular colour",
              "2"
            ],
            [
              "7 mm or more",
              "1"
            ],
            [
              "Inflammation",
              "1"
            ],
            [
              "Oozing or crusting",
              "1"
            ],
            [
              "Change in sensation",
              "1"
            ]
          ]
        },
        {
          heading: "Look-alikes",
          columns: [
            "Lesion",
            "Clue",
            "Action"
          ],
          rows: [
            [
              "Seborrhoeic keratosis",
              "Stuck-on, waxy",
              "Reassure"
            ],
            [
              "Pyogenic granuloma",
              "Fast, bleeding",
              "Excise, histology"
            ],
            [
              "Nail haematoma",
              "Trauma, grows out",
              "Recheck 4-6 weeks"
            ],
            [
              "Bowen disease",
              "Single scaly plaque",
              "Biopsy"
            ],
            [
              "Lupus vulgaris",
              "Apple-jelly nodules",
              "Histology, TB tests"
            ]
          ]
        }
      ],
      remember: [
        "Rolled BCC, everted SCC, undermined TB.",
        "ABCDE for flat melanoma; EFG for nodular.",
        "Breslow decides everything: stage, margin, node.",
        "Margins: half, one, two centimetres.",
        "Look at soles and nails in every Indian adult.",
        "Non-healing at 4-6 weeks: biopsy.",
        "Raindrop pigment and palm keratoses: arsenic."
      ]
    }
  },
};

export default revision;
