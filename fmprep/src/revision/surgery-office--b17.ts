import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-suture-materials-techniques": {
    checked: "2026-12",
    updated: [
      "Triclosan-coated sutures: consider, mainly in paediatric surgery (NICE NG125 2019), but no superiority in the FALCON trial that included India (Lancet 2021)",
      "Small-bite midline closure lowers incisional hernia: 13% against 21% (STITCH, Lancet 2015)"
    ],
    master: {
      heading: "Sutures on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Strand that holds tissue edges until the wound has its own strength"
        ],
        [
          "Absorbable",
          "Catgut, polyglactin, poliglecaprone, polydioxanone"
        ],
        [
          "Non-absorbable",
          "Silk, nylon, polypropylene, polyester, steel"
        ],
        [
          "Structure",
          "Monofilament: less infection, more memory. Braided: easy knots, harbours bacteria"
        ],
        [
          "Size",
          "Face 5-0 or 6-0; limbs 4-0; trunk and scalp 3-0 or 4-0"
        ],
        [
          "Needle",
          "Reverse cutting for skin; round-bodied for mucosa, bowel, fat"
        ],
        [
          "Stitch",
          "Simple interrupted default; vertical mattress everts; subcuticular for cosmesis"
        ],
        [
          "Knot",
          "Square knot; 3 throws silk, 3-4 polyglactin, 5-6 nylon"
        ],
        [
          "Removal",
          "Face 5; scalp, trunk 7-10; lower limb, joints, palm, sole 10-14 days"
        ],
        [
          "Glue",
          "Clean, dry, short, low-tension cut; never over joints or in bites"
        ],
        [
          "Complications",
          "Infection, haematoma, dehiscence, stitch abscess, railroad scar"
        ],
        [
          "Infected stitch line",
          "Remove stitches there, drain, irrigate, leave open"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Choosing how to close a skin wound",
        steps: [
          {
            label: "Is closure safe?",
            detail: "Clean, no deep injury, not infected",
            tone: "decision"
          },
          {
            label: "Is there tension or gaping?",
            detail: "Yes: deep dermal 4-0 absorbable, then skin suture",
            tone: "decision"
          },
          {
            label: "Short, dry, low-tension cut?",
            detail: "Glue or strips, especially in a child"
          },
          {
            label: "Scalp?",
            detail: "Staples, 3-0 nylon or hair apposition"
          },
          {
            label: "All other sites",
            detail: "Nylon: face 5-0 or 6-0, limbs 4-0, trunk 3-0 or 4-0"
          },
          {
            label: "Write the removal date",
            detail: "Face 5 days; lower limb and joints 10-14 days",
            tone: "good"
          }
        ]
      },
      {
        kind: "flow",
        heading: "Suture removal visit",
        steps: [
          {
            label: "Inspect the wound",
            detail: "Sealed? Gaping? Pus?",
            tone: "decision"
          },
          {
            label: "Pus or spreading redness",
            detail: "Remove stitches there, drain, leave open",
            tone: "warn"
          },
          {
            label: "Doubtful strength",
            detail: "Remove alternate stitches, strips, review in 2-3 days"
          },
          {
            label: "Healed",
            detail: "Lift knot, cut close to skin, pull towards the wound"
          },
          {
            label: "Count and support",
            detail: "Match the number placed; strips for about a week",
            tone: "good"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Suture materials",
        root: "Suture",
        arms: [
          {
            label: "Absorbable monofilament",
            steps: [
              "Poliglecaprone: subcuticular",
              "Polydioxanone: fascia"
            ]
          },
          {
            label: "Absorbable braided",
            steps: [
              "Polyglactin 910: deep dermis",
              "Rapid polyglactin: child's skin, mucosa"
            ]
          },
          {
            label: "Non-absorbable monofilament",
            steps: [
              "Nylon: skin",
              "Polypropylene: skin, vessels, mesh"
            ]
          },
          {
            label: "Non-absorbable braided",
            steps: [
              "Silk: drains, ligatures",
              "Polyester: tendon"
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
            "A **suture** holds tissue edges until the wound is strong enough by itself.",
            "State four choices: **material, size, needle and stitch pattern**.",
            "Use the **finest** suture that holds without tension.",
            "Wound strength is under **10% at 1 week** and about **20% at 3 weeks**."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Absorbable**: catgut, polyglactin, poliglecaprone and polydioxanone.",
            "**Non-absorbable**: silk, nylon, polypropylene, polyester and steel.",
            "**Monofilament** harbours fewer bacteria but has memory, so knots slip.",
            "**Braided** suture knots well but bacteria can lodge between strands.",
            "**More zeros mean finer thread**: 6-0 is finer than 3-0."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**Catgut** is broken down by enzymes and causes marked reaction.",
            "**Synthetic absorbables** are broken down by hydrolysis, which is predictable.",
            "Strength is lost long before the thread disappears.",
            "Tight or late stitches cause **railroad scars**."
          ]
        },
        {
          title: "Needles and knots",
          points: [
            "**Reverse cutting** needle is standard for skin.",
            "**Round-bodied** needle is for mucosa, bowel, vessel and fat.",
            "Tie a **square knot**; a granny knot slips.",
            "A **surgeon's knot** has a double first throw for tension.",
            "Throws: 3 for silk, 3-4 for polyglactin, 5-6 for nylon."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Check nerve, tendon and circulation **before** local anaesthetic.",
            "Enter at **90 degrees**, take equal bites and evert the edges.",
            "**Simple interrupted** is the default stitch.",
            "**Deep dermal** absorbable stitches take the tension.",
            "**Vertical mattress** gives the best eversion.",
            "Approximate, do not strangulate."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Glue** suits short, clean, dry, low-tension cuts, especially in children.",
            "Avoid glue over joints, on mucosa and in bites.",
            "**Strips** suit fragile elderly skin and support after stitch removal.",
            "**Staples** suit scalp and trunk, not the face or hands."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Children**: glue, strips or rapid polyglactin avoid a removal visit.",
            "**Diabetes or steroids**: leave stitches several days longer.",
            "**Thin elderly skin**: do not suture a skin tear; use strips.",
            "**Keloid tendency**: no tension, early silicone and review."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Infected stitch line**: remove stitches there, drain and leave open.",
            "**Tense swelling** in 48 hours is a haematoma; open and evacuate.",
            "**Loss of movement or sensation** needs referral before closure.",
            "**Pain out of proportion** or crepitus suggests necrotising infection."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Keep dry for **24-48 hours**, then gentle washing is allowed.",
            "Review hand, foot, diabetic and contaminated wounds at **48-72 hours**.",
            "Remove: **face 5 days, scalp and trunk 7-10, lower limb 10-14**.",
            "Cut close to the skin and pull **towards** the wound."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**FALCON 2021** found triclosan-coated sutures not superior in countries including India.",
            "**NICE 2019** says consider them, mainly in paediatric surgery.",
            "**STITCH 2015**: small bites reduced midline hernia from 21% to 13%."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs around suturing",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Lignocaine plain",
              "Up to 3 mg/kg, infiltration",
              "About 1 hour",
              "Tingling, fits, arrhythmia in overdose"
            ],
            [
              "Lignocaine with adrenaline",
              "Up to 7 mg/kg, infiltration",
              "2-4 hours",
              "Caution in poorly perfused digits"
            ],
            [
              "Bupivacaine",
              "Up to 2 mg/kg, infiltration",
              "4-8 hours",
              "Cardiotoxic; never intravenous"
            ],
            [
              "Amoxicillin-clavulanate",
              "625 mg oral 8-hourly",
              "3-5 days in high-risk bites",
              "Diarrhoea, penicillin allergy"
            ]
          ]
        },
        {
          heading: "Site, size and removal",
          columns: [
            "Site",
            "Suture",
            "Remove on day"
          ],
          rows: [
            [
              "Eyelid",
              "6-0",
              "3-5"
            ],
            [
              "Face",
              "5-0 or 6-0",
              "5"
            ],
            [
              "Scalp",
              "3-0, 4-0 or staples",
              "7-10"
            ],
            [
              "Trunk",
              "3-0 or 4-0",
              "7-10; back 10-14"
            ],
            [
              "Upper limb",
              "4-0",
              "7-10"
            ],
            [
              "Lower limb, joints, sole",
              "3-0 or 4-0",
              "10-14"
            ]
          ]
        },
        {
          heading: "Absorbable and non-absorbable",
          columns: [
            "Feature",
            "Absorbable",
            "Non-absorbable"
          ],
          rows: [
            [
              "Strength",
              "Mostly lost within 60 days",
              "Kept longer"
            ],
            [
              "Examples",
              "Polyglactin, poliglecaprone, catgut",
              "Nylon, polypropylene, silk"
            ],
            [
              "Main use",
              "Deep dermis, mucosa, child's skin",
              "Skin, vessels, tendon"
            ],
            [
              "Removal",
              "Not needed",
              "Needed from skin"
            ]
          ]
        }
      ],
      remember: [
        "**More zeros, finer thread.**",
        "**Reverse cutting for skin, round for within.**",
        "Catgut: enzymes. Synthetics: hydrolysis.",
        "Vertical mattress everts; horizontal spreads tension.",
        "Face 5, trunk 7-10, joints 14.",
        "Pull the stitch towards the wound, not away.",
        "Pus under a stitch: take it out."
      ]
    }
  },
  "surgery-office-modern-dressings-npwt": {
    checked: "2026-12",
    updated: [
      "IWGDF 2023: no honey or antimicrobial dressings to promote diabetic foot ulcer healing; NPWT only considered after foot surgery",
      "SWHSI-2 trial 2025: NPWT not cost-effective for open surgical wounds, mostly foot and leg",
      "Cochrane 2022: NPWT on closed incisions probably lowers surgical site infection but may blister skin"
    ],
    master: {
      heading: "Dressings on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Principle",
          "Treat the cause; keep the wound moist, not wet"
        ],
        [
          "Assess",
          "TIME, size, depth, exudate, pulses, surrounding skin"
        ],
        [
          "Dry",
          "Hydrogel, if perfusion is adequate"
        ],
        [
          "Light exudate",
          "Film, silicone mesh or paraffin gauze"
        ],
        [
          "Light to moderate",
          "Hydrocolloid, 3-7 days"
        ],
        [
          "Moderate to heavy",
          "Foam, 3-7 days"
        ],
        [
          "Heavy or cavity",
          "Alginate or hydrofibre, filled loosely"
        ],
        [
          "Local infection",
          "Silver, iodine, PHMB or honey; review at 2 weeks"
        ],
        [
          "Debridement",
          "Sharp, surgical, autolytic, enzymatic, mechanical, larval"
        ],
        [
          "NPWT",
          "About 125 mmHg below atmospheric; change every 48-72 hours"
        ],
        [
          "NPWT never over",
          "Eschar, cancer, untreated osteomyelitis, exposed vessels or organs"
        ],
        [
          "Follow-up",
          "About 40% smaller at 4 weeks, or reassess and refer"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Choose a dressing in five questions",
        steps: [
          {
            label: "Has the cause been treated?",
            detail: "Pressure, perfusion, oedema, glucose",
            tone: "decision"
          },
          {
            label: "Is there spreading infection?",
            detail: "Yes: systemic antibiotics, source control, daily review",
            tone: "warn"
          },
          {
            label: "Is there dead tissue?",
            detail: "Debride if perfused; leave dry stable heel eschar",
            tone: "decision"
          },
          {
            label: "How wet is it?",
            detail: "Dry: hydrogel. Moderate: hydrocolloid or foam. Heavy: alginate"
          },
          {
            label: "Is it a cavity?",
            detail: "Fill loosely with ribbon and leave a tail"
          },
          {
            label: "Measure at 4 weeks",
            detail: "About 40% smaller: continue; if not, reassess",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "NPWT: safe use step by step",
        steps: [
          {
            label: "Check for contraindications",
            detail: "Eschar, cancer, osteomyelitis, exposed vessel or organ",
            tone: "warn"
          },
          {
            label: "Debride and stop bleeding",
            detail: "Review anticoagulants"
          },
          {
            label: "Fill, seal and connect",
            detail: "Loose filler; count the pieces"
          },
          {
            label: "Start suction",
            detail: "About 125 mmHg; lower if painful or on a graft"
          },
          {
            label: "Change every 48-72 hours",
            detail: "Off no more than about 2 hours a day"
          },
          {
            label: "Stop",
            detail: "Level granulating bed, bleeding, or no progress in 1-2 weeks",
            tone: "good"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Dressing by moisture",
        root: "Exudate level",
        arms: [
          {
            label: "Dry: add moisture",
            steps: [
              "Hydrogel",
              "Film as cover"
            ]
          },
          {
            label: "Moist: keep it",
            tone: "good",
            steps: [
              "Hydrocolloid",
              "Thin foam",
              "Silicone mesh"
            ]
          },
          {
            label: "Wet: absorb",
            tone: "warn",
            steps: [
              "Foam",
              "Alginate",
              "Hydrofibre"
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
            "The **primary dressing** touches the wound; the secondary one covers and absorbs.",
            "A dressing **never treats the cause** of the ulcer.",
            "Choose by **exudate, wound bed, infection, depth and skin**.",
            "If two dressings are equal, use the **cheaper** one."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**Moisture** lets epithelial cells migrate quickly.",
            "**Excess exudate** carries proteases and macerates the edge.",
            "**Alginate** swaps calcium for sodium and forms a gel.",
            "**NPWT** removes fluid, draws edges in and promotes granulation."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Black**: debride if perfused. **Yellow**: deslough. **Red**: protect. **Pink**: leave alone.",
            "**TIME**: tissue, infection, moisture, edge.",
            "**NERDS** suggests local infection; **STONEES** suggests deep infection.",
            "A clean wound that stalls may have **biofilm**."
          ]
        },
        {
          title: "Examination",
          points: [
            "Look at the **old dressing**: leakage, smell and sticking.",
            "Clean first, then **measure and photograph**.",
            "Check **pulses and sensation** in every leg wound.",
            "**Hydrocolloid gel** can mimic pus."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Do **not swab** a wound without clinical infection.",
            "**Tissue** is a better sample than a surface swab.",
            "Check glucose, haemoglobin and the **ankle-brachial index**.",
            "**Biopsy the edge** if there is no healing by 3 months."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Clean with **saline or drinkable tap water**.",
            "**Sharp debridement** is the usual quick method.",
            "**Dry**: hydrogel. **Moderate**: hydrocolloid or foam.",
            "**Heavy or cavity**: alginate or hydrofibre, filled loosely.",
            "Never put **alginate on a dry wound**."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Use **silver, iodine, PHMB or honey** only for local infection.",
            "**Review at 2 weeks** and stop if there is no benefit.",
            "**Cadexomer iodine**: avoid in thyroid disease, pregnancy and breastfeeding.",
            "**NPWT**: about 125 mmHg, changed every 48-72 hours."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Diabetic foot**: no honey or silver simply to speed healing.",
            "**Post-surgical diabetic foot wound**: NPWT may be considered.",
            "**Fragile skin**: silicone layer, no strong adhesive.",
            "**Smelly cancer wound**: metronidazole gel, charcoal and pain relief."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Blood in the NPWT tube**: stop suction, press and transfer.",
            "**Pain out of proportion** or crepitus means necrotising infection.",
            "**White soggy skin** means maceration; use more absorption.",
            "A **violaceous undermined edge** means no debridement."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**SWHSI-2 2025**: NPWT was not cost-effective in open surgical wounds.",
            "**Cochrane 2022**: NPWT on closed incisions probably reduces infection.",
            "**IWGDF 2023**: enzymatic debridement only when sharp is unavailable."
          ]
        }
      ],
      tables: [
        {
          heading: "Topical agents",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Silver dressing",
              "Sheet to wound, topical",
              "Change 3-7 days; review at 2 weeks",
              "Staining, cost"
            ],
            [
              "Cadexomer iodine",
              "3 mm layer; maximum 150 g per week",
              "Maximum 3 months",
              "Thyroid disease, pregnancy, breastfeeding"
            ],
            [
              "Medical honey",
              "Thin layer, topical",
              "Change 1-3 days",
              "Stinging, bee allergy"
            ],
            [
              "Metronidazole gel 0.75-0.8%",
              "Once daily, topical",
              "5-7 days, then review",
              "Irritation"
            ],
            [
              "Collagenase",
              "Once daily to slough",
              "Until clean",
              "Inactivated by silver or iodine"
            ]
          ]
        },
        {
          heading: "Dressing chooser",
          columns: [
            "Dressing",
            "Use",
            "Avoid"
          ],
          rows: [
            [
              "Hydrogel",
              "Dry, sloughy",
              "Heavy exudate"
            ],
            [
              "Hydrocolloid",
              "Light to moderate, clean",
              "Infection, ischaemia"
            ],
            [
              "Foam",
              "Moderate to heavy",
              "Dry wound"
            ],
            [
              "Alginate or hydrofibre",
              "Heavy, cavity",
              "Dry wound"
            ],
            [
              "Film",
              "Superficial, cover",
              "Infected or wet"
            ]
          ]
        },
        {
          heading: "Infection level and action",
          columns: [
            "Level",
            "Clue",
            "Action"
          ],
          rows: [
            [
              "Colonised",
              "Healing, no signs",
              "Ordinary dressing"
            ],
            [
              "Local",
              "Smell, exudate, friable, stalled",
              "Debride; antimicrobial for 2 weeks"
            ],
            [
              "Spreading",
              "Redness over 2 cm",
              "Systemic antibiotic"
            ],
            [
              "Systemic",
              "Fever, hypotension",
              "Admit, intravenous treatment"
            ]
          ]
        }
      ],
      remember: [
        "**Dry: add. Moist: keep. Wet: absorb.**",
        "TIME: Tissue, Infection, Moisture, Edge.",
        "Two-week rule for silver and iodine.",
        "Leave a dry stable heel eschar alone.",
        "No NPWT over eschar, cancer or vessels.",
        "Collagenase and silver do not mix.",
        "40% smaller at 4 weeks, or think again."
      ]
    }
  },
  "surgery-office-venous-ulcer-compression": {
    checked: "2026-12",
    updated: [
      "VenUS 6 (PLoS Medicine, July 2026): adjustable wraps unlikely to heal venous ulcers faster than two-layer bandage or evidence-based compression",
      "NWCSP 2024: red flags first, mild compression defined as 20 mmHg or less, strong as at least 40 mmHg",
      "ESVS 2022: early endovenous ablation is class I for active venous ulcer"
    ],
    master: {
      heading: "Venous ulcer on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Gaiter-area ulcer from venous hypertension; CEAP C6"
        ],
        [
          "Look",
          "Shallow, sloping edge, wet, pigment, eczema"
        ],
        [
          "Mechanism",
          "Reflux, obstruction or weak calf pump keeps vein pressure high"
        ],
        [
          "First test",
          "ABI with hand-held Doppler"
        ],
        [
          "ABI 0.8-1.3",
          "Full compression, about 40 mmHg"
        ],
        [
          "ABI 0.5 to under 0.8",
          "Vascular referral; reduced compression under supervision"
        ],
        [
          "ABI under 0.5",
          "No compression; urgent vascular referral"
        ],
        [
          "ABI over 1.3",
          "Unreliable; toe pressure and waveforms"
        ],
        [
          "Compression",
          "Four-layer, short-stretch, two-layer bandage or hosiery"
        ],
        [
          "Local care",
          "Tap water or saline, simple dressing, treat eczema"
        ],
        [
          "Drugs",
          "Pentoxifylline 400 mg three times daily; antibiotics only for cellulitis"
        ],
        [
          "Ablation",
          "Early: healed in 56 against 82 days (EVRA)"
        ],
        [
          "After healing",
          "Long-term stockings, replaced every 3-6 months"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Leg ulcer: from first look to compression",
        steps: [
          {
            label: "Red flags?",
            detail: "Sepsis, ischaemia, DVT, cancer: refer now",
            tone: "warn"
          },
          {
            label: "Venous picture?",
            detail: "Gaiter area, wet, pigment, eczema",
            tone: "decision"
          },
          {
            label: "Measure ABI",
            detail: "Doppler, supine for 10 minutes",
            tone: "decision"
          },
          {
            label: "ABI 0.8-1.3: strong compression",
            detail: "About 40 mmHg at the ankle",
            tone: "good"
          },
          {
            label: "Venous duplex",
            detail: "Early ablation if superficial reflux"
          },
          {
            label: "Review weekly",
            detail: "About 40% smaller at 4 weeks; unhealed at 12: refer"
          }
        ]
      },
      {
        kind: "branch",
        heading: "ABI decides compression",
        root: "ABI result",
        arms: [
          {
            label: "Under 0.5",
            tone: "warn",
            steps: [
              "No compression",
              "Urgent vascular referral"
            ]
          },
          {
            label: "0.5 to under 0.8",
            tone: "decision",
            steps: [
              "Mixed disease",
              "Reduced pressure under a specialist"
            ]
          },
          {
            label: "0.8 to 1.3",
            tone: "good",
            steps: [
              "Strong compression",
              "Venous duplex"
            ]
          },
          {
            label: "Over 1.3",
            tone: "warn",
            steps: [
              "Unreliable",
              "Toe pressure and waveforms"
            ]
          }
        ]
      },
      {
        kind: "compare",
        heading: "Four-layer against short-stretch",
        columns: [
          "Feature",
          "Four-layer",
          "Short-stretch"
        ],
        rows: [
          [
            "Material",
            "Elastic",
            "Inelastic"
          ],
          [
            "Resting pressure",
            "High",
            "Low"
          ],
          [
            "Working pressure",
            "High",
            "High"
          ],
          [
            "Best patient",
            "Less mobile, wet ulcer",
            "Walking"
          ],
          [
            "Change",
            "Weekly",
            "More often at first"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **venous ulcer** lies in the gaiter area, usually above the medial malleolus.",
            "Active ulcer is **CEAP C6**; healed ulcer is **C5**.",
            "The cause is **ambulatory venous hypertension**.",
            "It often returns if compression stops or reflux is left."
          ]
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "**Reflux, obstruction or calf pump failure** keeps venous pressure high.",
            "Capillaries leak; **haemosiderin** stains and skin hardens.",
            "**Compression** reduces reflux and oedema and helps the calf pump.",
            "**Laplace**: tension and layers raise pressure; circumference and width lower it."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Ulcer**: shallow, sloping edge, red base, heavy exudate.",
            "**Skin**: pigment, eczema, atrophie blanche and lipodermatosclerosis.",
            "**Arterial ulcer**: punched-out, pale, on toes or heel, with rest pain.",
            "**Eczema** is itchy, often in both legs; **cellulitis** is one hot, tender leg."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**ABI before compression**, even when pulses are felt.",
            "**0.8-1.3**: full compression. **Under 0.5**: none.",
            "**0.5 to under 0.8**: mixed disease, specialist care.",
            "**Over 1.3** is unreliable; measure toe pressure.",
            "**Venous duplex** finds treatable reflux.",
            "**Biopsy** an atypical or unhealed ulcer at about 12 weeks."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Strong compression**: about 40 mmHg at the ankle.",
            "**Four layers**: wool, crepe, elastic, cohesive; change weekly.",
            "**Short-stretch** suits a walking patient.",
            "Bandage from **base of toes to below knee**, 50% overlap, foot at 90 degrees.",
            "Use a **simple dressing**, leg elevation and ankle exercise."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Early endovenous ablation** healed ulcers in 56 against 82 days.",
            "**Pentoxifylline 400 mg** three times daily is an adjunct.",
            "**Eczema**: emollient and betamethasone valerate 0.1% for 1-2 weeks.",
            "**Antibiotics** only for cellulitis, not slough or smell."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Heart failure**: stabilise before strong compression.",
            "**Diabetes or CKD**: ABI may be falsely high.",
            "**Weak hands**: applicator, wrap or carer support.",
            "**Single crepe bandage** is not adequate compression."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Blue, cold or numb toes**: remove the bandage at once.",
            "**Rest pain or gangrene**: same-day vascular referral.",
            "**Heaped or bleeding edge**: biopsy for cancer.",
            "**Sudden one-sided swelling**: exclude DVT."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review within **24-72 hours**, then weekly.",
            "Expect about **40% reduction at 4 weeks**.",
            "After healing, wear **long-term stockings**.",
            "Replace stockings every **3-6 months**."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**VenUS 6 (2026)**: adjustable wraps did not heal ulcers faster.",
            "**ESVS 2022**: early ablation is a class I recommendation.",
            "Recent documents move the upper ABI limit from **1.3 to 1.4**."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs in venous ulcer",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Pentoxifylline",
              "400 mg oral three times daily",
              "Up to 6 months",
              "Nausea, dizziness, bleeding"
            ],
            [
              "Flavonoid fraction (MPFF)",
              "1,000 mg oral daily",
              "2-6 months",
              "Mild gut upset"
            ],
            [
              "Betamethasone valerate 0.1%",
              "Once daily to eczema",
              "1-2 weeks",
              "Skin thinning"
            ],
            [
              "Cephalexin",
              "500 mg oral 6-hourly",
              "5-7 days for cellulitis",
              "Allergy; adjust in CKD"
            ]
          ]
        },
        {
          heading: "Venous against arterial ulcer",
          columns: [
            "Feature",
            "Venous",
            "Arterial"
          ],
          rows: [
            [
              "Site",
              "Gaiter area",
              "Toes, heel, shin"
            ],
            [
              "Edge",
              "Sloping",
              "Punched-out"
            ],
            [
              "Pain",
              "Better on elevation",
              "Worse on elevation"
            ],
            [
              "Pulses",
              "Usually present",
              "Absent or weak"
            ],
            [
              "Treatment",
              "Compression, ablation",
              "Revascularisation"
            ]
          ]
        },
        {
          heading: "Stocking pressure in mmHg",
          columns: [
            "Class",
            "British",
            "European (RAL)"
          ],
          rows: [
            [
              "1",
              "14-17",
              "18-21"
            ],
            [
              "2",
              "18-24",
              "23-32"
            ],
            [
              "3",
              "25-35",
              "34-46"
            ]
          ]
        }
      ],
      remember: [
        "**No compression without an ABI.**",
        "Four layers: Wool, Crepe, Elastic, Cohesive.",
        "Short-stretch: low at rest, high at work.",
        "ABI over 1.3 is unreliable, not good.",
        "EVRA: 56 against 82 days.",
        "Prescribe mmHg, not only the class.",
        "Compression heals; ablation and stockings prevent return."
      ]
    }
  },
};

export default revision;
