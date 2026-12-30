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
  "dermatology-hyperhidrosis": {
    checked: "2026-12",
    updated: [
      "NICE TA1175 (July 2026): glycopyrronium bromide cream is an option after aluminium salts and oral antimuscarinics",
      "FDA 2024: sofpironium 12.45% gel for primary axillary hyperhidrosis from 9 years"
    ],
    master: {
      heading: "Hyperhidrosis and bromhidrosis in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Sweating beyond the need for temperature control"
        ],
        [
          "Types",
          "Primary focal; secondary, usually generalised"
        ],
        [
          "Primary criteria",
          "6 months or more plus 2 or more features: symmetry, onset before 25, dry sleep, family history, weekly, impairment"
        ],
        [
          "Secondary causes",
          "TB, lymphoma, thyroid, hypoglycaemia, phaeochromocytoma, menopause, drugs"
        ],
        [
          "Severity",
          "HDSS 1-4; 3 and 4 severe"
        ],
        [
          "Tests",
          "None if typical; otherwise CBC, ESR, glucose, TSH, HIV, chest X-ray"
        ],
        [
          "First line",
          "Aluminium chloride 20% at night on dry skin"
        ],
        [
          "Palms and soles",
          "Iontophoresis 15-20 mA, 20-30 minutes, 3 times weekly"
        ],
        [
          "Axilla",
          "Topical anticholinergic; botulinum toxin 50 units each side"
        ],
        [
          "Oral",
          "Oxybutynin 2.5 mg up to 5 mg twice daily; glycopyrrolate 1-2 mg twice daily"
        ],
        [
          "Surgery",
          "Sympathectomy last; compensatory sweating in 50-80%"
        ],
        [
          "Bromhidrosis",
          "Hygiene, dry skin, aluminium chloride, clindamycin 1%"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Excess sweating: diagnostic flow",
        steps: [
          {
            label: "Acute cold sweat or ill patient?",
            detail: "Glucose, ECG, vital signs now",
            tone: "warn"
          },
          {
            label: "Focal or generalised?",
            detail: "One-sided: look for nerve or chest lesion",
            tone: "decision"
          },
          {
            label: "Does it stop in sleep?",
            detail: "Yes favours primary; night sweats need tests",
            tone: "decision"
          },
          {
            label: "Check primary criteria",
            detail: "6 months or more plus 2 or more features"
          },
          {
            label: "Tests only if atypical",
            detail: "CBC, ESR, glucose, TSH, HIV, chest X-ray, TB test"
          },
          {
            label: "Score HDSS and start treatment",
            detail: "Review in 4 weeks",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Palmar hyperhidrosis: treatment ladder",
        steps: [
          {
            label: "Explain and reduce triggers",
            detail: "Clothing, caffeine, stress"
          },
          {
            label: "Aluminium chloride 20%",
            detail: "Nightly on dry skin, then weekly"
          },
          {
            label: "Tap-water iontophoresis",
            detail: "15-20 mA, 20-30 minutes, 3 times a week"
          },
          {
            label: "Botulinum toxin or oral anticholinergic",
            detail: "About 100 units per palm; oxybutynin from 2.5 mg daily"
          },
          {
            label: "Thoracic sympathectomy",
            detail: "Last resort: compensatory sweating 50-80%",
            tone: "warn"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Bromhidrosis: find the source",
        root: "Persistent offensive odour",
        arms: [
          {
            label: "Axilla",
            steps: [
              "Apocrine odour or trichomycosis",
              "Wash, trim hair, aluminium chloride"
            ]
          },
          {
            label: "Feet",
            steps: [
              "Look for pits and scaling, do KOH",
              "Clindamycin 1%, dry socks and shoes"
            ]
          },
          {
            label: "No source found",
            tone: "decision",
            steps: [
              "Mouth, nose, urine, vagina, metabolic cause",
              "Only patient smells it: mental health assessment"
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
            "**Hyperhidrosis** is sweating beyond the need for cooling.",
            "**Primary** is focal and symmetrical; **secondary** is usually generalised.",
            "**Bromhidrosis** is odour from bacterial breakdown of sweat.",
            "Patients rarely volunteer it, so ask."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "Primary disease often runs in families.",
            "Infection: **TB**, malaria, endocarditis, HIV.",
            "Endocrine: thyroid, hypoglycaemia, phaeochromocytoma, menopause.",
            "Drugs: **SSRIs**, opioids, insulin, cholinesterase inhibitors.",
            "Lymphoma causes drenching night sweats."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Eccrine glands use sympathetic nerves that release **acetylcholine**.",
            "Primary disease has normal glands and an over-active central drive.",
            "Aluminium salts **plug the sweat duct**.",
            "Botulinum toxin blocks acetylcholine release for months."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "Primary needs **6 months** of focal sweating plus two supporting features.",
            "Supporting features: symmetry, impairment, weekly episodes, onset before 25, family history, dry sleep.",
            "**HDSS 3-4** is severe."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Wet palms since school with **dry nights** is primary.",
            "Night sweats need a search for TB and lymphoma.",
            "One-sided sweating suggests a nerve or chest lesion.",
            "**Pitted keratolysis** shows small pits and strong foot odour."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Typical primary disease needs **no tests**.",
            "Otherwise do CBC, ESR, glucose, TSH, HIV and chest X-ray.",
            "**Starch-iodine test** turns blue-black and maps the area.",
            "Metanephrines are for spells with hypertension."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Aluminium chloride 20%** at night on dry skin; wash off in the morning.",
            "Use nightly until dry, then once or twice a week.",
            "Do not use after shaving; treat irritation with hydrocortisone 1%.",
            "For odour: wash, dry, trim hair, change clothes; **clindamycin 1%** if needed."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Palms and soles: **iontophoresis** 15-20 mA, 20-30 minutes, three times a week.",
            "Axilla: **botulinum toxin 50 units** each side.",
            "Oral **oxybutynin** from 2.5 mg daily or **glycopyrrolate** 1 mg twice daily.",
            "Avoid oral drugs in glaucoma and urinary retention.",
            "**Sympathectomy** is last; compensatory sweating is common."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: topical aluminium only; no iontophoresis or toxin.",
            "**Elderly**: avoid oral anticholinergics because of confusion and retention.",
            "**Pacemaker**: no iontophoresis.",
            "In hot weather, anticholinergics raise the risk of **heat stroke**."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review HDSS **4 weeks** after each step.",
            "Refer if HDSS stays 3-4 after correct topical use.",
            "Sweating with chest pain, confusion or small pupils is an emergency.",
            "Screen for low mood and social anxiety."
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
              "Aluminium chloride 20%",
              "Topical at night, dry skin",
              "Until dry, then 1-2 times weekly",
              "Stinging, dermatitis"
            ],
            [
              "Oxybutynin",
              "2.5 mg daily up to 5 mg twice daily oral",
              "Review at 4 weeks",
              "Dry mouth, confusion, retention"
            ],
            [
              "Glycopyrrolate",
              "1-2 mg twice daily oral",
              "Review at 4 weeks",
              "Dry mouth; caution in CKD"
            ],
            [
              "Botulinum toxin A",
              "50 units per axilla, about 100 per palm",
              "Repeat after 4-9 months",
              "Pain, hand weakness"
            ],
            [
              "Clindamycin 1%",
              "Topical twice daily",
              "2-4 weeks",
              "Irritation"
            ]
          ]
        },
        {
          heading: "Primary versus secondary",
          columns: [
            "Feature",
            "Primary",
            "Secondary"
          ],
          rows: [
            [
              "Onset",
              "Before 25 years",
              "Any age"
            ],
            [
              "Pattern",
              "Focal, symmetrical",
              "Generalised or one-sided"
            ],
            [
              "Sleep",
              "Stops",
              "Often continues"
            ],
            [
              "Symptoms",
              "None",
              "Fever, weight loss, palpitations"
            ],
            [
              "Tests",
              "None",
              "Look for cause"
            ]
          ]
        },
        {
          heading: "Treatment by site",
          columns: [
            "Site",
            "First",
            "Next"
          ],
          rows: [
            [
              "Axilla",
              "Aluminium chloride",
              "Topical anticholinergic, botulinum toxin"
            ],
            [
              "Palm",
              "Aluminium chloride",
              "Iontophoresis, then toxin"
            ],
            [
              "Sole",
              "Aluminium chloride, foot care",
              "Iontophoresis"
            ],
            [
              "Many sites",
              "General measures",
              "Oral anticholinergic"
            ]
          ]
        }
      ],
      remember: [
        "Primary sweating sleeps when the patient sleeps.",
        "Night, dry skin, wash in the morning: aluminium chloride.",
        "Water and current for hands and feet; toxin for axilla.",
        "Sympathetic nerve, cholinergic transmitter.",
        "Night sweats in India: test for TB.",
        "Sweating diabetic: check glucose first."
      ]
    }
  },
  "dermatology-cutaneous-tb": {
    checked: "2026-12",
    updated: [
      "ICMR STW 2022: biopsy with or without culture plus chest X-ray; treat as pulmonary TB under NTEP",
      "2025 Indian study: CBNAAT on skin has low sensitivity, so a negative test does not exclude TB",
      "Ni-kshay Poshan Yojana is Rs 1,000 a month from November 2024",
      "WHO: oral rifampicin plus clarithromycin for 8 weeks for Buruli ulcer"
    ],
    master: {
      heading: "Cutaneous TB and NTM in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Skin infection or immune reaction due to M. tuberculosis complex"
        ],
        [
          "Burden",
          "About 0.5-2% of extrapulmonary TB"
        ],
        [
          "Routes",
          "Inoculation, direct spread, blood spread"
        ],
        [
          "Common Indian forms",
          "Lupus vulgaris and scrofuloderma"
        ],
        [
          "Lupus vulgaris",
          "Apple-jelly plaque, advances one side, scars other; SCC risk"
        ],
        [
          "Scrofuloderma",
          "Undermined bluish ulcer over node or bone"
        ],
        [
          "Warty TB",
          "Single warty plaque on hand, foot or buttock"
        ],
        [
          "Tuberculids",
          "Lichen scrofulosorum, papulonecrotic, erythema induratum"
        ],
        [
          "Tests",
          "Edge biopsy: histology, AFB, NAAT, culture; chest X-ray; HIV"
        ],
        [
          "Treatment",
          "2HRZE + 4HRE daily by weight band"
        ],
        [
          "Programme",
          "Ni-kshay notification, Rs 1,000 a month, contacts"
        ],
        [
          "M. marinum",
          "Clarithromycin plus ethambutol, 3-4 months"
        ],
        [
          "Rapid growers",
          "Port-site abscess; combination by susceptibility plus surgery"
        ],
        [
          "Buruli",
          "Rifampicin plus clarithromycin, 8 weeks"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Chronic plaque, wart, ulcer or sinus: work-up",
        steps: [
          {
            label: "Over 6 weeks and no response to usual drugs?",
            detail: "Think TB, NTM, deep fungus, leprosy, SCC",
            tone: "decision"
          },
          {
            label: "Examine edge, nodes, nerves and chest",
            detail: "Diascopy; test sensation"
          },
          {
            label: "Biopsy the active edge",
            detail: "Formalin for histology; saline for NAAT and cultures"
          },
          {
            label: "Chest X-ray, HIV, glucose, tuberculin test",
            detail: "Sputum NAAT if cough"
          },
          {
            label: "Negative AFB or NAAT does not exclude TB",
            tone: "warn"
          },
          {
            label: "Start 2HRZE/4HRE and notify",
            detail: "Review response at 4-6 weeks",
            tone: "good"
          }
        ]
      },
      {
        kind: "flow",
        heading: "Skin TB: treatment and review",
        steps: [
          {
            label: "Baseline",
            detail: "Weight, liver tests, creatinine, vision, HIV"
          },
          {
            label: "2 months HRZE daily",
            detail: "FDC by weight band; pyridoxine if at risk"
          },
          {
            label: "Better at 4-6 weeks?",
            detail: "Compare photographs",
            tone: "decision"
          },
          {
            label: "Yes: 4 months HRE",
            detail: "Monthly review",
            tone: "good"
          },
          {
            label: "No by 8 weeks: new tissue",
            detail: "Check adherence, resistance, NTM, SCC",
            tone: "warn"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Non-tuberculous mycobacteria by exposure",
        root: "Chronic nodules or abscess, routine culture sterile",
        arms: [
          {
            label: "Fish tank or swimming",
            steps: [
              "M. marinum",
              "Clarithromycin plus ethambutol"
            ]
          },
          {
            label: "Surgery, injection or cosmetic work",
            tone: "warn",
            steps: [
              "M. abscessus, fortuitum or chelonae",
              "Combination by susceptibility plus surgery"
            ]
          },
          {
            label: "Painless ulcer after wetland travel",
            steps: [
              "M. ulcerans (Buruli)",
              "Rifampicin plus clarithromycin 8 weeks"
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
            "**Cutaneous TB** is skin disease due to the M. tuberculosis complex.",
            "It forms about **0.5-2%** of extrapulmonary TB.",
            "**Lupus vulgaris** and **scrofuloderma** lead Indian series.",
            "**NTM** come from water and soil, not from another patient."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "Routes: inoculation, direct spread and blood spread.",
            "Risks: HIV, diabetes, malnutrition, steroids, TNF inhibitors.",
            "Butchers, farm and mortuary workers get **warty TB**.",
            "NTM follow fish tanks, surgery, injections and cosmetic procedures."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "High immunity gives **few bacilli**; low immunity gives many.",
            "Caseating node breaks through skin to form **scrofuloderma**.",
            "**Tuberculids** are hypersensitivity reactions to a hidden focus.",
            "M. marinum and M. ulcerans prefer cool skin."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Lupus vulgaris**: soft brown plaque, active edge one side, scar on the other.",
            "**Diascopy** shows apple-jelly nodules.",
            "**Scrofuloderma**: sinus with undermined bluish edge and puckered scars.",
            "**Warty TB**: single plaque on hand, foot or buttock.",
            "**Erythema induratum**: calf nodules that ulcerate.",
            "**Fish-tank granuloma**: nodules in a line up the arm."
          ]
        },
        {
          title: "Differential diagnosis",
          points: [
            "Lupus vulgaris: sarcoid, leprosy, leishmaniasis, discoid lupus, SCC.",
            "Scrofuloderma: actinomycosis, NTM, malignant node, hidradenitis.",
            "Warty TB: chromoblastomycosis, viral wart, verrucous carcinoma.",
            "Hard everted growth in an old plaque is **SCC**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**Biopsy the active edge**; do not send a swab.",
            "Use formalin for histology and **saline for culture and NAAT**.",
            "Negative AFB or CBNAAT does **not** exclude skin TB.",
            "**Chest X-ray** and HIV test for every patient.",
            "Ask for culture at **30 degrees C** if NTM is possible."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**2HRZE + 4HRE** daily by weight band under NTEP.",
            "Add pyridoxine 10-25 mg daily for patients at risk of neuropathy.",
            "Notify on **Ni-kshay**; nutrition support is Rs 1,000 a month.",
            "Do not incise a cold abscess; aspirate through healthy skin.",
            "Expect improvement in **4-6 weeks**."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "No response by 8 weeks: repeat biopsy, culture and resistance test.",
            "**M. marinum**: clarithromycin 500 mg twice daily plus ethambutol, 3-4 months.",
            "**M. abscessus**: amikacin-based combination plus surgery.",
            "**Buruli ulcer**: rifampicin plus clarithromycin for 8 weeks."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: HRZE is safe; avoid aminoglycosides.",
            "**CKD below 30 mL/min**: pyrazinamide and ethambutol three times a week.",
            "**HIV**: start ART within 2 weeks unless meningitis is present.",
            "Children: find the adult source."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "Long-standing lupus vulgaris can turn into **SCC**.",
            "Stop HRZ if ALT exceeds **3 times normal with symptoms**, or 5 times without.",
            "Blurred vision on ethambutol: stop it and refer.",
            "Miliary rash, meningism or leg weakness needs admission."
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
              "Isoniazid",
              "5 mg/kg daily oral",
              "6 months",
              "Neuropathy, hepatitis"
            ],
            [
              "Rifampicin",
              "10 mg/kg daily oral",
              "6 months",
              "Hepatitis, interactions"
            ],
            [
              "Pyrazinamide",
              "25 mg/kg daily oral",
              "2 months",
              "Hepatitis, gout"
            ],
            [
              "Ethambutol",
              "15 mg/kg daily oral",
              "6 months",
              "Optic neuritis"
            ],
            [
              "Clarithromycin",
              "500 mg twice daily oral",
              "3-4 months (M. marinum)",
              "QT prolongation"
            ],
            [
              "Amikacin",
              "10-15 mg/kg daily IV",
              "Initial weeks (M. abscessus)",
              "Deafness, kidney injury"
            ]
          ]
        },
        {
          heading: "Forms of skin TB",
          columns: [
            "Form",
            "Look",
            "Bacilli"
          ],
          rows: [
            [
              "Chancre",
              "Painless ulcer with node",
              "Many"
            ],
            [
              "Verrucosa cutis",
              "Warty plaque",
              "Few"
            ],
            [
              "Lupus vulgaris",
              "Apple-jelly plaque with scar",
              "Few"
            ],
            [
              "Scrofuloderma",
              "Undermined sinus",
              "Many"
            ],
            [
              "Orificial",
              "Painful mucosal ulcer",
              "Many"
            ],
            [
              "Tuberculids",
              "Papules or calf nodules",
              "None grown"
            ]
          ]
        },
        {
          heading: "Look-alikes",
          columns: [
            "Disease",
            "Clue",
            "Test"
          ],
          rows: [
            [
              "Sporotrichosis",
              "Linear nodules, gardener",
              "Fungal culture"
            ],
            [
              "Chromoblastomycosis",
              "Black dots on warty plaque",
              "KOH"
            ],
            [
              "Leprosy",
              "Loss of sensation, thick nerve",
              "Smear, biopsy"
            ],
            [
              "Leishmaniasis",
              "Crusted ulcer, Rajasthan",
              "LD bodies"
            ],
            [
              "SCC",
              "Everted hard edge",
              "Biopsy"
            ]
          ]
        }
      ],
      remember: [
        "Advances one side, scars the other: lupus vulgaris.",
        "Undermined edge: tuberculosis.",
        "Formalin kills culture; keep tissue in saline.",
        "Calf and ulcer: Bazin. Shin and no ulcer: erythema nodosum.",
        "Fish tank plus line of nodules: M. marinum.",
        "Late port-site nodules, sterile pus: rapid growers.",
        "Skin TB: chest X-ray, HIV test, Ni-kshay ID."
      ]
    }
  },
};

export default revision;
