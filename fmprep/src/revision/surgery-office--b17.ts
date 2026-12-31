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
};

export default revision;
