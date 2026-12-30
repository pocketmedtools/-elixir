import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-stoma-care": {
    checked: "2026-12",
    updated: [
      "EHS 2023 rapid guideline: prophylactic mesh conditional for end colostomy, strong for high-risk patients",
      "BIFA 2024: high-dose loperamide retained for short bowel, with ECG monitoring"
    ],
    master: {
      heading: "Stoma care on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Surgical opening of a hollow organ on the abdominal wall"
        ],
        [
          "Types",
          "End, loop, double-barrel; temporary or permanent"
        ],
        [
          "Ileostomy",
          "Right side, 2-3 cm spout, liquid, 500-800 mL/day"
        ],
        [
          "Colostomy",
          "Left side, nearly flush, formed stool"
        ],
        [
          "Healthy stoma",
          "Pink-red, moist, painless"
        ],
        [
          "Pouch",
          "Cut 2-3 mm larger; empty at one-third to half full"
        ],
        [
          "Skin",
          "Fix fit, powder, barrier film; clotrimazole for candida"
        ],
        [
          "Early problems",
          "Necrosis, retraction, separation, high output"
        ],
        [
          "Late problems",
          "Hernia, prolapse, stenosis, varices"
        ],
        [
          "High output",
          "Over 1.5-2 L/day: saline, less water, ORS, loperamide"
        ],
        [
          "Refer now",
          "Black stoma, obstruction, irreducible prolapse, dehydration"
        ],
        [
          "Counselling",
          "Diet, work, travel, sex, mood, support group"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "High-output ileostomy",
        steps: [
          {
            label: "Measure 24-hour output",
            detail: "Over 1.5-2 L/day is high"
          },
          {
            label: "Dehydrated or electrolytes abnormal?",
            detail: "Yes: admit, 0.9% saline, correct magnesium and potassium",
            tone: "decision"
          },
          {
            label: "Look for a cause",
            detail: "Obstruction, sepsis, C. difficile, drugs, short bowel",
            tone: "warn"
          },
          {
            label: "Restrict plain fluids",
            detail: "About 500 mL-1 L/day; give glucose-saline 1 L/day"
          },
          {
            label: "Loperamide before meals",
            detail: "2-4 mg four times daily; add omeprazole 40 mg"
          },
          {
            label: "Output falls and urine sodium over 20 mmol/L",
            detail: "Go home with a sick-day plan",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Sore peristomal skin",
        steps: [
          {
            label: "Refit the pouch",
            detail: "Opening 2-3 mm larger than the stoma"
          },
          {
            label: "Protect",
            detail: "Stoma powder, then alcohol-free barrier film"
          },
          {
            label: "Treat the cause",
            detail: "Clotrimazole 1% for candida; change brand for allergy"
          },
          {
            label: "Add convexity",
            detail: "Convex plate and belt for a flush stoma",
            tone: "decision"
          },
          {
            label: "Refer",
            detail: "Ulcer, nodule or no healing in 2 weeks",
            tone: "warn"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Stoma emergencies",
        root: "The stoma looks or works badly",
        arms: [
          {
            label: "Dusky or black",
            tone: "warn",
            steps: [
              "Test-tube test",
              "Below fascia: theatre"
            ]
          },
          {
            label: "No output with colic",
            tone: "warn",
            steps: [
              "Nil by mouth, IV fluids",
              "X-ray or CT, surgeon"
            ]
          },
          {
            label: "Prolapsed",
            tone: "decision",
            steps: [
              "Pink: lie flat, sugar, reduce",
              "Dusky: emergency surgery"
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
            "A **stoma** opens a hollow organ onto the skin.",
            "It has **no pain sensation**; bleeding may be the only sign of injury.",
            "**Skin excoriation** is the commonest problem in Indian series.",
            "Ileostomy output settles to **500-800 mL/day**."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**End colostomy**: low rectal cancer or Hartmann procedure.",
            "**Loop ileostomy**: protects a low join.",
            "Emergency surgery, obesity and **no site marking** raise complications."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Ileal fluid is rich in **sodium** and digestive enzymes.",
            "**Plain water** pulls sodium into the gut and raises output.",
            "Salt loss raises **aldosterone**, which wastes potassium and magnesium."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**End, loop or double-barrel**.",
            "**Early** problems occur within 30 days; hernia and prolapse are late.",
            "**High output** is over 1.5-2 L/day."
          ]
        },
        {
          title: "Examination",
          points: [
            "**Pink and moist** is healthy.",
            "**Black** means necrosis; do the test-tube test.",
            "Look lying, sitting and standing for **creases and hernia**.",
            "**Satellite spots** suggest candida."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Electrolytes, **magnesium** and creatinine for an ileostomy.",
            "**Urine sodium below 20 mmol/L** means salt depletion.",
            "**CT** for obstruction or a suspected collection."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Cut the plate **2-3 mm** larger than the stoma.",
            "Empty at **one-third to half full**.",
            "Clean with **plain water**; no spirit, oil or cream.",
            "Fix the **leak** before treating the rash.",
            "**Irrigation** suits only an end sigmoid colostomy."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Give **0.9% saline** and correct magnesium.",
            "**Restrict plain fluids**; give glucose-saline 1 L/day.",
            "**Loperamide** 2-4 mg four times daily before meals.",
            "Add **omeprazole** 40 mg, then codeine if needed."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Dusky or black** stoma: same day surgeon.",
            "**No output with vomiting**: obstruction.",
            "**Irreducible prolapse** or painful hernia: emergency."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **1-2 weeks, 6 weeks, 3 months**, then 6-12 monthly.",
            "Loop ileostomy reversal is usually after **8-12 weeks**.",
            "Screen **mood**, work, sex and cost of bags.",
            "**Mesh**: conditional for end colostomy, strong if high risk (EHS 2023)."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs in stoma care",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Loperamide",
              "2-4 mg oral four times daily before meals",
              "Until output settles",
              "Not in obstruction; QT risk at high dose"
            ],
            [
              "Omeprazole",
              "40 mg oral once or twice daily",
              "Review at 4-8 weeks",
              "Low magnesium"
            ],
            [
              "Codeine",
              "30-60 mg oral up to four times daily",
              "Short course",
              "Sedation; avoid in CKD"
            ],
            [
              "Glucose-saline or ORS",
              "1 L/day in sips",
              "Daily while high",
              "Overload in heart failure"
            ],
            [
              "Clotrimazole 1% powder",
              "Twice daily",
              "2 weeks",
              "Avoid greasy base"
            ]
          ]
        },
        {
          heading: "Ileostomy versus colostomy",
          columns: [
            "Feature",
            "Ileostomy",
            "Colostomy"
          ],
          rows: [
            [
              "Site",
              "Right",
              "Left"
            ],
            [
              "Shape",
              "Spout",
              "Nearly flush"
            ],
            [
              "Effluent",
              "Liquid",
              "Formed"
            ],
            [
              "Main risk",
              "Salt loss, sore skin",
              "Constipation, hernia"
            ],
            [
              "Pouch",
              "Drainable",
              "Closed or drainable"
            ]
          ]
        },
        {
          heading: "Rash around the stoma",
          columns: [
            "Diagnosis",
            "Clue",
            "Action"
          ],
          rows: [
            [
              "Irritant",
              "Shape of leak",
              "Refit"
            ],
            [
              "Allergic",
              "Shape of adhesive",
              "Change brand"
            ],
            [
              "Candida",
              "Satellite spots",
              "Clotrimazole"
            ],
            [
              "Pyoderma",
              "Painful purple ulcer",
              "Refer, no debridement"
            ]
          ]
        }
      ],
      remember: [
        "Pink good, dusky danger, black dead.",
        "High output: less water, more salt.",
        "Fix the fit before the cream.",
        "2-3 mm gap, one-third full, 6-8 weeks of shrinking.",
        "Ileostomy spouts because its fluid digests skin.",
        "Never irrigate an ileostomy.",
        "Mark the site: rectus, reachable, visible."
      ]
    }
  },
  "surgery-office-day-care-surgery": {
    checked: "2026-12",
    updated: [
      "Multisociety 2024: GLP-1 drugs handled by individual risk, with a 24-hour liquid diet option",
      "SAMBA 2024: updated statement on glucose management in ambulatory surgery",
      "RCoA GPAS 2024: weigh extra help and ease of overnight admission when selecting patients"
    ],
    master: {
      heading: "Day-care surgery on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Planned admission, surgery and discharge the same day"
        ],
        [
          "Selection",
          "Surgical, medical and social criteria"
        ],
        [
          "Procedure",
          "Little bleeding, oral pain relief, early walking"
        ],
        [
          "Patient",
          "ASA I-II and stable ASA III; no age limit"
        ],
        [
          "Home",
          "Adult for 24 hours, phone, transport"
        ],
        [
          "Exclude",
          "Unstable disease, ex-preterm infant, untreated severe OSA"
        ],
        [
          "Pre-assessment",
          "1-4 weeks before; drugs, airway, home"
        ],
        [
          "Anaesthesia",
          "Local or short-acting, opioid-sparing"
        ],
        [
          "PONV",
          "Apfel score; dexamethasone plus ondansetron"
        ],
        [
          "Recovery room",
          "Aldrete 9 or more"
        ],
        [
          "Home",
          "PADSS 9 or more, void if at risk"
        ],
        [
          "24-hour rule",
          "No driving, alcohol, machines or legal papers"
        ],
        [
          "Follow-up",
          "Phone next day; written red flags"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "From referral to home",
        steps: [
          {
            label: "Is the procedure suitable?",
            detail: "Low bleeding, oral analgesia, early walking",
            tone: "decision"
          },
          {
            label: "Is the patient stable?",
            detail: "ASA I-II or optimised ASA III",
            tone: "decision"
          },
          {
            label: "Is the home safe?",
            detail: "Adult for 24 hours, phone, transport",
            tone: "decision"
          },
          {
            label: "Prepare",
            detail: "Targeted tests, drug plan, clear fluids until 2 hours before"
          },
          {
            label: "Operate early with opioid-sparing anaesthesia",
            detail: "Paracetamol, NSAID, local block, antiemetics"
          },
          {
            label: "Aldrete 9 or more, then PADSS 9 or more",
            detail: "Void if at risk",
            tone: "good"
          },
          {
            label: "Phone next day",
            detail: "Pain, vomiting, bleeding, urine, legs"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Preventing nausea and vomiting",
        steps: [
          {
            label: "Score the risk",
            detail: "Apfel: female, non-smoker, past PONV, opioids"
          },
          {
            label: "Reduce triggers",
            detail: "Regional block, propofol, less opioid, fluids"
          },
          {
            label: "One or two drugs",
            detail: "Dexamethasone 4-8 mg, ondansetron 4 mg"
          },
          {
            label: "Three or more drugs",
            detail: "For 3-4 risk factors",
            tone: "decision"
          },
          {
            label: "Rescue",
            detail: "Different class if within 6 hours; admit if not settling",
            tone: "warn"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Aldrete versus PADSS",
        columns: [
          "Point",
          "Modified Aldrete",
          "PADSS"
        ],
        rows: [
          [
            "Question",
            "Leave recovery room?",
            "Go home?"
          ],
          [
            "Phase",
            "I",
            "II"
          ],
          [
            "Items",
            "Activity, respiration, circulation, consciousness, saturation",
            "Vitals, activity, nausea, pain, bleeding"
          ],
          [
            "Pass mark",
            "9 of 10",
            "9 of 10"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Admission, operation and discharge on the **same day**, as planned.",
            "A **23-hour stay** is a different category.",
            "Insurance day care means under **24 hours** in hospital.",
            "Benefits: less **infection, clots, cost** and family disruption."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Judgement stays impaired for up to **24 hours**.",
            "**Opioids** cause nausea, retention and drowsiness.",
            "Sacral nerves recover last, so **spinal block** delays urine."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "Three gates: **procedure, patient, home**.",
            "**ASA III** is acceptable when stable.",
            "**STOP-Bang 5 or more** means high risk of sleep apnoea.",
            "**Apfel** score predicts vomiting: 10, 20, 40, 60, 80 per cent."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "Do not accept **unstable disease** or BP 180/110 or more.",
            "**Ex-preterm infants** under 60 weeks need overnight monitoring.",
            "No adult, no phone or no transport means **no day case**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**No routine tests** in a healthy patient for minor surgery.",
            "Clear fluids until **2 hours** before; light meal until 6 hours.",
            "**GLP-1 drugs**: individual plan and 24-hour liquid diet if risk is higher."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Local or nerve block** gives the smoothest recovery.",
            "Regular **paracetamol plus ibuprofen**; tramadol only as rescue.",
            "**Dexamethasone plus ondansetron** for nausea risk.",
            "Avoid long-acting opioids and **benzodiazepines**."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Aldrete 9** to leave recovery room.",
            "**PADSS 9** to go home.",
            "Void first after **spinal, groin, anal or urology** surgery.",
            "**Adult for 24 hours**; no driving, alcohol or legal papers."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Children**: first on the list; no codeine under 12 years.",
            "**Elderly**: age is no bar; avoid sedatives.",
            "**CKD or ulcer**: no NSAID."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "Unplanned admission: **pain, vomiting, bleeding, retention, no escort**.",
            "**Expanding swelling** or soaked dressings: return at once.",
            "**Pain rising after day 2** needs examination.",
            "**Calf pain or breathlessness**: think clot."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Phone call** next morning.",
            "Same-day **summary** to the family doctor.",
            "Audit cancellations, admissions and **readmissions**."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs for day surgery",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Paracetamol",
              "1 g oral 6-hourly",
              "3-5 days",
              "Max 4 g/day; less if frail"
            ],
            [
              "Ibuprofen",
              "400 mg oral 8-hourly",
              "3-5 days",
              "Ulcer, CKD, heart failure"
            ],
            [
              "Tramadol",
              "50 mg oral 6-8 hourly",
              "Rescue only",
              "Nausea, seizures"
            ],
            [
              "Ondansetron",
              "4 mg IV or 4-8 mg oral",
              "1-2 days",
              "Long QT, constipation"
            ],
            [
              "Dexamethasone",
              "4-8 mg IV",
              "Once",
              "Raised glucose"
            ]
          ]
        },
        {
          heading: "Who can be a day case",
          columns: [
            "Gate",
            "Yes",
            "No"
          ],
          rows: [
            [
              "Procedure",
              "Little bleeding",
              "Severe pain, big fluid shift"
            ],
            [
              "Patient",
              "ASA I-II, stable III",
              "Unstable, most ASA IV"
            ],
            [
              "Home",
              "Adult, phone, transport",
              "Alone or remote"
            ]
          ]
        },
        {
          heading: "PADSS items",
          columns: [
            "Item",
            "Score 2",
            "Score 0"
          ],
          rows: [
            [
              "Vitals",
              "Within 20%",
              "Over 40% change"
            ],
            [
              "Activity",
              "Steady",
              "Cannot walk"
            ],
            [
              "Nausea",
              "Minimal",
              "Persistent"
            ],
            [
              "Pain",
              "Tablets enough",
              "Severe"
            ],
            [
              "Bleeding",
              "Minimal",
              "3 or more dressings"
            ]
          ]
        }
      ],
      remember: [
        "Right procedure, right patient, right home.",
        "Aldrete leaves recovery; PADSS leaves hospital.",
        "VAN PB: Vitals, Activity, Nausea, Pain, Bleeding.",
        "Apfel: female, non-smoker, past sickness, opioids.",
        "Age and BMI alone never exclude.",
        "24-hour adult, 24-hour no driving.",
        "Not everyone must pass urine; at-risk patients must."
      ]
    }
  },
};

export default revision;
