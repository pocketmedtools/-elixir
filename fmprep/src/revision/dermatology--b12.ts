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
            "**Class 2 stockings** (18-24 mmHg British, 23-32 European) when ABPI is 0.8-1.3.",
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
  },
  "dermatology-antihistamines-practice": {
    checked: "2026-12",
    updated: [
      "International urticaria guideline, 2026: same drug up to fourfold, never above",
      "AAAAI/ACAAI, December 2026: second-generation drugs preferred",
      "FDA, May 2025: severe itch after stopping long-term cetirizine or levocetirizine",
      "India, 2025 and August 2026: chlorpheniramine-phenylephrine not under 4 years, wider label warning"
    ],
    master: {
      heading: "Antihistamines on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Mechanism",
          "Inverse agonists that hold the H1 receptor in its inactive form"
        ],
        [
          "Sedating",
          "Chlorpheniramine, pheniramine, promethazine, hydroxyzine, diphenhydramine"
        ],
        [
          "Newer",
          "Cetirizine, levocetirizine, fexofenadine, loratadine, bilastine"
        ],
        [
          "Use",
          "Urticaria, allergic rhinitis and conjunctivitis, insect bites"
        ],
        [
          "Not useful",
          "Eczema alone, scabies, colds, bradykinin angioedema"
        ],
        [
          "Adult dose",
          "Cetirizine 10, levocetirizine 5, fexofenadine 180, loratadine 10, bilastine 20 mg daily"
        ],
        [
          "Updosing",
          "Same drug up to 4 times in chronic urticaria, then omalizumab"
        ],
        [
          "Pregnancy",
          "Loratadine or cetirizine, standard dose"
        ],
        [
          "Children",
          "Cetirizine 2.5 mg twice daily at 2-6 years; no promethazine under 2"
        ],
        [
          "Elderly",
          "Avoid first generation (Beers 2023)"
        ],
        [
          "Driving",
          "Fexofenadine or bilastine; no sedating drug"
        ],
        [
          "CKD",
          "Cetirizine 5 mg daily at eGFR 30-59; alternate days at 15-29; avoid below 15"
        ],
        [
          "Topical",
          "Causes contact allergy; absorption can poison children"
        ],
        [
          "Emergency",
          "Adrenaline IM first, never an antihistamine alone"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "An itchy or swollen patient: is it an antihistamine?",
        steps: [
          {
            label: "Airway, breathing or BP problem?",
            detail: "IM adrenaline 0.5 mg at once",
            tone: "warn"
          },
          {
            label: "Are there wheals?",
            detail: "Each clears within 24 hours without a mark",
            tone: "decision"
          },
          {
            label: "Swelling without wheals?",
            detail: "Think ACE inhibitor or hereditary angioedema",
            tone: "warn"
          },
          {
            label: "No wheals",
            detail: "Look for scabies, eczema, tinea, liver or kidney disease"
          },
          {
            label: "Wheals or allergic rhinitis",
            detail: "Choose a second-generation drug",
            tone: "good"
          },
          {
            label: "Check the person",
            detail: "Age, pregnancy, eGFR, driving, prostate, QT",
            tone: "decision"
          },
          {
            label: "Review at 2-4 weeks",
            detail: "Stop, continue or updose in urticaria"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Chronic urticaria ladder",
        steps: [
          {
            label: "Standard dose every day",
            detail: "Cetirizine 10 mg or fexofenadine 180 mg for 2-4 weeks"
          },
          {
            label: "Same drug, up to four times",
            detail: "Cetirizine up to 40 mg/day; off-label",
            tone: "decision"
          },
          {
            label: "Refer for add-on",
            detail: "Omalizumab 300 mg under the skin every 4 weeks"
          },
          {
            label: "Other specialist options",
            detail: "Dupilumab, remibrutinib or ciclosporin"
          },
          {
            label: "Step down",
            detail: "After about 3 months of full control",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Sedating or newer antihistamine",
        columns: [
          "Feature",
          "First generation",
          "Second generation"
        ],
        rows: [
          [
            "Brain entry",
            "High",
            "Low"
          ],
          [
            "Driving",
            "Unsafe",
            "Fexofenadine and bilastine safest"
          ],
          [
            "Dry mouth and retention",
            "Common",
            "Rare"
          ],
          [
            "Elderly",
            "Avoid",
            "Preferred"
          ],
          [
            "Updosing",
            "Never",
            "Up to four times in urticaria"
          ],
          [
            "Example",
            "Chlorpheniramine",
            "Cetirizine"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "H1 antihistamines are **inverse agonists**, so regular use works best.",
            "They help **urticaria, allergic rhinitis and insect bites**.",
            "They do little for **eczema, scabies, dry skin or colds**.",
            "They never replace **adrenaline** in anaphylaxis.",
            "They fail in **bradykinin angioedema**."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**First generation** drugs enter the brain and block muscarinic receptors.",
            "Examples are **chlorpheniramine, promethazine, hydroxyzine and diphenhydramine**.",
            "**Second generation** drugs stay mostly out of the brain.",
            "**Fexofenadine and bilastine** sedate least; cetirizine sedates some people.",
            "**Terfenadine and astemizole** were withdrawn for torsades."
          ]
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Wheals** clear within 24 hours without a mark.",
            "**Night itch in the family** means scabies.",
            "**Swelling without wheals** means ACE inhibitor or hereditary angioedema.",
            "**Itch without rash** needs liver, kidney, thyroid and blood tests.",
            "**Itch days after stopping cetirizine** may be withdrawal."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Most patients need **no tests**.",
            "Check **eGFR** in older people before cetirizine.",
            "Do an **ECG** before hydroxyzine if there is heart disease.",
            "Stop oral drugs about **7 days** before skin-prick tests.",
            "Use **UAS7** or the Urticaria Control Test to judge control."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Cetirizine 10 mg, fexofenadine 180 mg or loratadine 10 mg** once daily.",
            "**Fexofenadine**: take with water, not fruit juice.",
            "**Bilastine 20 mg**: take on an empty stomach.",
            "Blocked nose needs an **intranasal steroid**.",
            "Never use **two antihistamines together**."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Chronic urticaria: take the drug **daily for 2-4 weeks** first.",
            "Then raise the **same drug up to four times**.",
            "Tell the patient that this is **off-label**.",
            "Next, refer for **omalizumab 300 mg every 4 weeks**.",
            "**Step down** slowly after about 3 months of control."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Anaphylaxis**: adrenaline 0.5 mg IM into the outer thigh.",
            "**Chlorpheniramine 10 mg slow IV** is only for later skin symptoms.",
            "**Promethazine** leaking from a vein can cause gangrene.",
            "Overdose is **hot, dry, confused, wide pupils and seizures**.",
            "Give **sodium bicarbonate** for a wide QRS."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy and breastfeeding**: loratadine or cetirizine at standard dose.",
            "**Children**: cetirizine 2.5 mg twice daily at 2-6 years.",
            "**No promethazine under 2**; no chlorpheniramine-phenylephrine under 4.",
            "**Elderly**: avoid all first-generation drugs.",
            "**Drivers**: fexofenadine or bilastine.",
            "**CKD**: cetirizine 5 mg daily at eGFR 30-59; avoid below 15."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "Sedating drugs cause **falls, delirium, retention and accidents**.",
            "**Topical antihistamines** cause contact and photo-contact allergy.",
            "**Diphenhydramine lotion** over large areas can poison a child.",
            "**Hydroxyzine** prolongs the QT interval.",
            "Wheeze, hoarseness or low BP means **anaphylaxis**."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**Urticaria guideline 2026** keeps the fourfold limit.",
            "**Dupilumab and remibrutinib** join omalizumab as add-on options.",
            "**FDA 2025** warned of severe itch after stopping cetirizine or levocetirizine.",
            "**India 2026** widened the under-4 warning for chlorpheniramine-phenylephrine.",
            "**Beers 2023** says avoid first-generation drugs in older adults."
          ]
        }
      ],
      tables: [
        {
          heading: "Common antihistamines",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Cetirizine",
              "10 mg orally once daily",
              "1-2 weeks acute; longer if chronic",
              "Mild drowsiness; reduce in CKD"
            ],
            [
              "Levocetirizine",
              "5 mg orally at night",
              "As above",
              "As cetirizine"
            ],
            [
              "Fexofenadine",
              "120-180 mg orally once daily",
              "As above",
              "No fruit juice or antacid"
            ],
            [
              "Loratadine",
              "10 mg orally once daily",
              "As above",
              "Reduce in severe liver disease"
            ],
            [
              "Bilastine",
              "20 mg orally once daily",
              "As above",
              "Empty stomach"
            ],
            [
              "Chlorpheniramine",
              "4 mg orally every 4-6 h; 10 mg slow IV",
              "Short term",
              "Sedation, retention, elderly"
            ]
          ]
        },
        {
          heading: "Best choice by patient",
          columns: [
            "Patient",
            "Prefer",
            "Avoid"
          ],
          rows: [
            [
              "Driver",
              "Fexofenadine, bilastine",
              "Sedating drugs"
            ],
            [
              "Elderly",
              "Fexofenadine, loratadine",
              "Hydroxyzine, chlorpheniramine"
            ],
            [
              "Pregnant",
              "Loratadine, cetirizine",
              "Hydroxyzine"
            ],
            [
              "Child under 2",
              "Treat the cause",
              "Promethazine"
            ],
            [
              "Long QT",
              "Fexofenadine, loratadine",
              "Hydroxyzine"
            ]
          ]
        },
        {
          heading: "Does histamine drive it?",
          columns: [
            "Condition",
            "Histamine?",
            "Treat with"
          ],
          rows: [
            [
              "Urticaria",
              "Yes",
              "Second-generation drug"
            ],
            [
              "Anaphylaxis",
              "Mixed",
              "Adrenaline"
            ],
            [
              "ACE inhibitor swelling",
              "No",
              "Airway care, stop drug"
            ],
            [
              "Eczema",
              "Mostly no",
              "Emollient, topical steroid"
            ],
            [
              "Scabies",
              "No",
              "Permethrin"
            ]
          ]
        }
      ],
      remember: [
        "**One drug, four times, no more.**",
        "**2 and 4**: no promethazine under 2, no chlorpheniramine-phenylephrine under 4.",
        "**Fexo with water; bilastine without food.**",
        "**Beers says no** to first-generation drugs in the elderly.",
        "**Adrenaline first** in anaphylaxis.",
        "**No wheals, no histamine**: think bradykinin.",
        "**Never on the skin**: topical antihistamines sensitise."
      ]
    }
  }
};

export default revision;
