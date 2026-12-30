import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-cellulitis-mimics-stasis": {
    checked: "2026-12",
    updated: [
      "British Lymphology Society red legs pathway, 2020: no antibiotics just in case for bilateral red legs",
      "Webb, NEJM 2020: compression reduced recurrent cellulitis, 15% versus 40%",
      "No newer national guideline on stasis dermatitis found in the December 2026 search"
    ],
    master: {
      heading: "The red leg that is not cellulitis on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Eczema of the lower legs from chronic venous hypertension"
        ],
        [
          "Key clue",
          "Both legs, itchy, scaly, brown, swollen, afebrile"
        ],
        [
          "Mechanism",
          "Valve failure, high pressure, leaking red cells, haemosiderin, inflammation, fibrosis"
        ],
        [
          "CEAP C4",
          "a eczema or pigment; b lipodermatosclerosis or atrophie blanche; c corona phlebectatica"
        ],
        [
          "Mimics",
          "Cellulitis, DVT, contact dermatitis, lymphoedema, gout, drug oedema"
        ],
        [
          "ALT-70",
          "Asymmetry 3, leucocytes 1, tachycardia 1, age 70 2; 0-2 mimic, 5-7 cellulitis"
        ],
        [
          "Before compression",
          "Pulses and ABPI: 0.8-1.3 full, 0.5-0.8 specialist, below 0.5 none"
        ],
        [
          "Skin care",
          "Paraffin emollient, permanganate soak if weeping"
        ],
        [
          "Steroid",
          "Mometasone 0.1% once daily, 1-2 weeks, then step down"
        ],
        [
          "Compression",
          "Class 2, 18-24 mmHg below knee; elevate and walk"
        ],
        [
          "Avoid",
          "Antibiotics just in case, neomycin, lanolin, frusemide for venous oedema"
        ],
        [
          "Refer",
          "Ulcer, abnormal ABPI, varicose veins with skin change, contact allergy, doubt"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Red leg: first ten minutes",
        steps: [
          {
            label: "Is the patient ill?",
            detail: "Low BP, confusion, severe pain, dusky skin: emergency",
            tone: "warn"
          },
          {
            label: "One leg or both?",
            detail: "Both and afebrile: a mimic is likely",
            tone: "decision"
          },
          {
            label: "Itch and scale, or pain and heat?",
            detail: "Itch: eczema. Pain and fever: cellulitis",
            tone: "decision"
          },
          {
            label: "Check for clot",
            detail: "One swollen calf: Wells score, D-dimer, ultrasound",
            tone: "warn"
          },
          {
            label: "Score ALT-70 if still unsure",
            detail: "0-2 mimic, 3-4 uncertain, 5-7 cellulitis"
          },
          {
            label: "Feel pulses, do ABPI",
            detail: "Needed before full compression"
          },
          {
            label: "Treat the cause",
            detail: "Emollient, steroid, compression; review in 24-48 h if unsure",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for stasis dermatitis",
        steps: [
          {
            label: "Skin care and leg elevation",
            detail: "Paraffin twice daily; legs up 30 min, 3-4 times a day"
          },
          {
            label: "Topical steroid",
            detail: "Mometasone 0.1% once daily for 1-2 weeks"
          },
          {
            label: "Compression",
            detail: "Class 2 (18-24 mmHg) if ABPI 0.8-1.3",
            tone: "good"
          },
          {
            label: "Look again if no better in 2-4 weeks",
            detail: "Contact allergy, tinea, wrong diagnosis",
            tone: "decision"
          },
          {
            label: "Vein treatment",
            detail: "Duplex, then ablation if there is reflux"
          },
          {
            label: "Specialist care",
            detail: "Ulcer, lipodermatosclerosis, ABPI under 0.8 or over 1.3",
            tone: "warn"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Sorting the red leg",
        root: "Red, swollen lower leg",
        arms: [
          {
            label: "Both legs, itchy, scaly",
            tone: "good",
            steps: [
              "Stasis dermatitis",
              "Emollient and steroid",
              "ABPI then compression"
            ]
          },
          {
            label: "One leg, painful, febrile",
            tone: "warn",
            steps: [
              "Cellulitis",
              "Mark the edge",
              "Antibiotic and review"
            ]
          },
          {
            label: "One swollen calf",
            tone: "decision",
            steps: [
              "Possible DVT",
              "Wells score",
              "Ultrasound"
            ]
          },
          {
            label: "Edge matches a cream or dressing",
            tone: "neutral",
            steps: [
              "Contact dermatitis",
              "Stop the product",
              "Patch test later"
            ]
          },
          {
            label: "Severe pain, dusky, toxic",
            tone: "warn",
            steps: [
              "Necrotising infection",
              "Resuscitate",
              "Surgeon now"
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
            "**Stasis dermatitis** is eczema from chronic venous hypertension.",
            "It is the **commonest mimic** of cellulitis.",
            "About **30%** of presumed cellulitis admissions were wrong.",
            "**Bilateral cellulitis is rare**.",
            "In India also think of **filariasis and amlodipine oedema**."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Valve failure keeps ankle venous pressure **high during walking**.",
            "Capillaries leak fluid and red cells, giving **oedema and brown haemosiderin**.",
            "Inflammation breaks the skin barrier and causes **itch**.",
            "Late fibrosis gives **lipodermatosclerosis**.",
            "Broken skin absorbs creams, so **contact allergy** is common."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**C4a**: eczema or pigment.",
            "**C4b**: lipodermatosclerosis or atrophie blanche.",
            "**C5** is a healed ulcer; **C6** is an active ulcer.",
            "Eczema may be **acute weeping, subacute or chronic dry**."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Itch, heaviness and evening swelling** over months.",
            "Scale, crust, brown stain and varicose veins, **usually both legs**.",
            "Redness **fades on leg elevation**.",
            "**Inverted champagne bottle** leg means lipodermatosclerosis.",
            "A sharp edge matching a dressing means **contact allergy**."
          ]
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Cellulitis**: one leg, sudden, painful, febrile.",
            "**DVT**: one swollen calf with risk factors.",
            "**Lymphoedema**: toes swollen, Stemmer sign positive.",
            "**Gout**: the joint is the most tender point.",
            "**Necrotising fasciitis**: pain out of proportion and a toxic patient."
          ]
        },
        {
          title: "Investigations",
          points: [
            "The diagnosis is **clinical**; do not swab dry eczema.",
            "**ALT-70**: 0-2 mimic, 3-4 uncertain, 5-7 cellulitis.",
            "ALT-70 is **not validated in primary care**.",
            "**ABPI** before full compression; duplex for reflux.",
            "**Patch test** if eczema persists or spreads."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Emollient** twice daily; keep paraffin away from flames.",
            "**Mometasone 0.1%** once daily for 1-2 weeks, then step down.",
            "**Permanganate soaks 1:10,000** if weeping.",
            "**Class 2 stockings** (18-24 mmHg) when ABPI is 0.8-1.3.",
            "Raise the legs and **walk daily**.",
            "**No antibiotics just in case**; mark the edge and review in 24-48 hours."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Stop **neomycin, lanolin** and home pastes.",
            "Use a **potent steroid** for acute lipodermatosclerosis, then compression.",
            "**Tacrolimus 0.1%** is an off-label steroid-sparing option.",
            "**Diuretics** do not treat venous oedema.",
            "**Vein ablation** treats reflux; it speeds ulcer healing."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Diabetes**: ABPI may be falsely high; use toe pressure.",
            "**Heart failure**: treat it before compressing.",
            "**Pregnancy**: one swollen leg is DVT until excluded.",
            "**Dark skin**: rely on warmth, tenderness and swelling.",
            "**Elderly**: thin skin, falls and difficulty with stockings."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Venous ulcer**, true cellulitis and contact allergy are the main complications.",
            "**Severe pain, dusky skin or shock** needs emergency surgery.",
            "**Cold foot or ABPI below 0.5** needs urgent vascular care.",
            "Remove compression for **pain, numbness or blue toes**.",
            "Refer an **ulcer not healed in 2 weeks**."
          ]
        }
      ],
      tables: [
        {
          heading: "Treatment of stasis dermatitis",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Plain paraffin emollient",
              "Topical twice or more daily",
              "Long term",
              "Flammable"
            ],
            [
              "Mometasone 0.1%",
              "Topical once daily",
              "1-2 weeks",
              "Skin thinning; not on ulcers"
            ],
            [
              "Potassium permanganate",
              "1:10,000 soak, 10-15 min",
              "A few days",
              "Stains; poisonous if swallowed"
            ],
            [
              "Tacrolimus 0.1%",
              "Topical twice daily, off-label",
              "Until clear",
              "Burning"
            ],
            [
              "Prednisolone",
              "0.5 mg/kg orally daily, severe contact eczema",
              "7-14 days",
              "Glucose, infection"
            ],
            [
              "Class 2 stocking",
              "18-24 mmHg below knee",
              "Daytime, long term",
              "Check ABPI first"
            ]
          ]
        },
        {
          heading: "Stasis dermatitis or cellulitis?",
          columns: [
            "Feature",
            "Stasis",
            "Cellulitis"
          ],
          rows: [
            [
              "Side",
              "Both",
              "One"
            ],
            [
              "Onset",
              "Chronic",
              "Acute"
            ],
            [
              "Symptom",
              "Itch",
              "Pain"
            ],
            [
              "Surface",
              "Scale, brown",
              "Smooth, hot"
            ],
            [
              "Fever",
              "No",
              "Often"
            ]
          ]
        },
        {
          heading: "ABPI and compression",
          columns: [
            "ABPI",
            "Action"
          ],
          rows: [
            [
              "0.8-1.3",
              "Full compression"
            ],
            [
              "0.5-0.8",
              "Reduced, specialist only"
            ],
            [
              "Below 0.5",
              "None, urgent referral"
            ],
            [
              "Above 1.3",
              "Toe pressure first"
            ]
          ]
        }
      ],
      remember: [
        "**Two red legs, no fever: think veins.**",
        "**ALT-70**: 3, 1, 1, 2.",
        "**Itch is eczema; pain is infection or clot.**",
        "**No pulses, no pressure.**",
        "Four parts: **moisturise, calm, compress, move**.",
        "**Neomycin and lanolin** make a bad leg worse.",
        "Bed rest cures the redness and the **antibiotic takes the credit**."
      ]
    }
  }
};

export default revision;
