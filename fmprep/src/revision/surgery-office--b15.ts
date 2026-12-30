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
  "surgery-office-thyroid-surgery-followup": {
    checked: "2026-12",
    updated: [
      "American Thyroid Association 2025: response-based follow-up and less TSH suppression",
      "Second International Workshop 2022: permanent hypoparathyroidism means more than 12 months; PTH above 10 pg/mL at 12-24 hours reassures",
      "DAS, BAETS and ENT UK 2022: SCOOP steps for neck haematoma"
    ],
    master: {
      heading: "After thyroid surgery on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Five checks",
          "Airway, calcium, voice, hormone, histology"
        ],
        [
          "First 24 hours",
          "Haematoma: SCOOP at the bedside"
        ],
        [
          "Day 1-4",
          "Calcium lowest at 24-72 hours"
        ],
        [
          "Signs",
          "Chvostek, Trousseau, long QT"
        ],
        [
          "Tests",
          "Corrected calcium, magnesium, phosphate, PTH, ECG"
        ],
        [
          "Severe low calcium",
          "Calcium gluconate 10% 10-20 mL IV over 10-20 minutes"
        ],
        [
          "Oral treatment",
          "Calcium three times daily and calcitriol 0.25-0.5 mcg twice daily"
        ],
        [
          "Voice",
          "Laryngoscopy if beyond 2 weeks; early speech therapy"
        ],
        [
          "Hormone",
          "Levothyroxine 1.6 mcg/kg/day; TSH at 6-8 weeks"
        ],
        [
          "Cancer",
          "TSH by response; ultrasound, thyroglobulin with antibody"
        ],
        [
          "Permanent low PTH",
          "Beyond 12 months; keep calcium low-normal"
        ],
        [
          "Refer now",
          "Stridor, swelling, tetany, aspiration"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Tingling after thyroidectomy",
        steps: [
          {
            label: "Check airway and neck",
            detail: "Tense swelling: open the wound at once",
            tone: "warn"
          },
          {
            label: "Send calcium, magnesium, phosphate, PTH; do ECG",
            detail: "Correct calcium for albumin"
          },
          {
            label: "Tetany, long QT or calcium below about 7.5?",
            detail: "Decides IV or oral treatment",
            tone: "decision"
          },
          {
            label: "Yes: IV calcium gluconate 10% 10-20 mL",
            detail: "In 5% dextrose over 10-20 minutes, then infusion",
            tone: "warn"
          },
          {
            label: "No: oral calcium and calcitriol",
            detail: "500-1000 mg three times daily; 0.25-0.5 mcg twice daily"
          },
          {
            label: "Recheck in 24-48 hours and wean over weeks",
            detail: "Beyond 12 months means permanent",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Voice change after surgery",
        steps: [
          {
            label: "Listen and look",
            detail: "Voice, cough, swallow, stridor"
          },
          {
            label: "Laryngoscopy",
            detail: "If beyond 2 weeks; earlier with choking",
            tone: "decision"
          },
          {
            label: "Speech therapy",
            detail: "Chin tuck, thickened fluids, voice hygiene"
          },
          {
            label: "Injection laryngoplasty",
            detail: "Poor voice or aspiration"
          },
          {
            label: "Permanent surgery",
            detail: "No recovery by 6-12 months"
          },
          {
            label: "Both cords paralysed",
            detail: "Secure the airway now",
            tone: "warn"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Low calcium after neck surgery",
        root: "Corrected calcium is low",
        arms: [
          {
            label: "High phosphate, low PTH",
            tone: "warn",
            steps: [
              "Hypoparathyroidism",
              "Calcium with calcitriol"
            ]
          },
          {
            label: "Low phosphate, PTH not low",
            tone: "decision",
            steps: [
              "Hungry bone or low vitamin D",
              "High-dose calcium, calcitriol, vitamin D"
            ]
          },
          {
            label: "Does not respond",
            steps: [
              "Check magnesium",
              "Give magnesium first"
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
            "Check **airway, calcium, voice, hormone and histology**.",
            "**Haematoma** is a first-day emergency.",
            "Transient low calcium follows about **20-30 per cent** of total thyroidectomies.",
            "Lobectomy **rarely** causes low calcium."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Parathyroids lose blood supply from the **inferior thyroid artery**.",
            "PTH falls in hours; calcium is lowest at **24-72 hours**.",
            "Hypoparathyroidism has **high phosphate**; hungry bone has low phosphate."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Permanent** hypoparathyroidism lasts beyond 12 months.",
            "**One nerve** gives hoarseness; both give stridor.",
            "**External superior laryngeal** injury loses high notes."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Tingling** of lips and fingers, cramps and spasm.",
            "**Breathy voice** and choking on liquids suggest cord palsy.",
            "**Shoulder droop** follows accessory nerve injury."
          ]
        },
        {
          title: "Examination",
          points: [
            "**Trousseau**: cuff 20 mmHg above systolic for 3 minutes.",
            "**Chvostek** is positive in some normal people.",
            "A **tense neck** with distress is a haematoma."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**PTH above 10 pg/mL** at 12-24 hours reassures.",
            "Add **magnesium**, phosphate and ECG.",
            "**TSH** at 6-8 weeks.",
            "**Thyroglobulin** always with its antibody."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Oral **calcium** 500-1000 mg elemental three times daily with food.",
            "**Calcitriol** 0.25-0.5 mcg twice daily.",
            "**Levothyroxine** 1.6 mcg/kg/day on an empty stomach.",
            "Keep calcium and levothyroxine **4 hours** apart."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**SCOOP**: skin exposure, cut sutures, open skin, open muscles, pack.",
            "**Calcium gluconate** 10-20 mL IV over 10-20 minutes with ECG.",
            "Correct **magnesium** or calcium will not rise.",
            "Both cords paralysed: **secure the airway**."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: raise levothyroxine by 25-30 per cent early.",
            "**PPI or bariatric surgery**: use calcium citrate.",
            "**Medullary cancer**: calcitonin, CEA and RET; no TSH suppression."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**ATA 2025**: TSH goal follows response; complete suppression is not routine.",
            "After lobectomy most patients **avoid levothyroxine**.",
            "**Workshop 2022**: permanent now means beyond 12 months."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs after thyroid surgery",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Calcium gluconate 10%",
              "10-20 mL IV over 10-20 min",
              "Then infusion",
              "Slow pulse, tissue necrosis"
            ],
            [
              "Calcium carbonate",
              "500-1000 mg elemental three times daily",
              "Weeks, then wean",
              "Constipation, blocks levothyroxine"
            ],
            [
              "Calcitriol",
              "0.25-0.5 mcg twice daily",
              "Weeks, then wean",
              "High calcium"
            ],
            [
              "Levothyroxine",
              "1.6 mcg/kg/day oral",
              "Lifelong",
              "Atrial fibrillation, bone loss if excess"
            ]
          ]
        },
        {
          heading: "Causes of low calcium",
          columns: [
            "Cause",
            "Phosphate",
            "PTH"
          ],
          rows: [
            [
              "Hypoparathyroidism",
              "High",
              "Low"
            ],
            [
              "Hungry bone",
              "Low",
              "Normal or high"
            ],
            [
              "Vitamin D deficiency",
              "Low",
              "High"
            ],
            [
              "CKD",
              "High",
              "High"
            ]
          ]
        },
        {
          heading: "Which nerve?",
          columns: [
            "Nerve",
            "Sign"
          ],
          rows: [
            [
              "Recurrent, one side",
              "Breathy voice"
            ],
            [
              "Recurrent, both",
              "Stridor"
            ],
            [
              "External superior laryngeal",
              "Lost high notes"
            ],
            [
              "Accessory",
              "Shoulder droop"
            ]
          ]
        }
      ],
      remember: [
        "Day 0 haematoma, day 2 calcium.",
        "SCOOP the haematoma; do not scan it.",
        "High phosphate: hypoparathyroid. Low phosphate: hungry bone.",
        "Calcium not rising? Check magnesium.",
        "Trousseau beats Chvostek for specificity.",
        "One nerve hoarse, both nerves stridor.",
        "Permanent means more than 12 months."
      ]
    }
  },
  "surgery-office-cancer-surgery-followup": {
    checked: "2026-12",
    updated: [
      "ASCO 2026: breast cancer follow-up by low, intermediate and high intensity groups",
      "CHALLENGE trial, NEJM 2025: structured exercise improves colon cancer survival",
      "ICMR-NCRP 2025: lifetime cancer risk in India about 11 per cent",
      "Union Budget 2025-26: day-care cancer centres in district hospitals"
    ],
    master: {
      heading: "Cancer survivorship on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Care after curative treatment, for life"
        ],
        [
          "Four parts",
          "Surveillance, late effects, health promotion, coordination"
        ],
        [
          "Timing",
          "Most relapses in the first 2-3 years"
        ],
        [
          "Breast",
          "Risk-based visits, mammogram, no routine markers"
        ],
        [
          "Colorectal",
          "CEA, CT, colonoscopy at 1 year"
        ],
        [
          "Oral",
          "Look and feel monthly to 3-monthly in year 1; TSH after radiotherapy"
        ],
        [
          "Cervix",
          "Pelvic examination 3-6 monthly for 2 years"
        ],
        [
          "Late effects",
          "Lymphoedema, neuropathy, bone, heart, thyroid, bowel"
        ],
        [
          "Mood",
          "Distress score 4 or more: PHQ-9, GAD-7"
        ],
        [
          "Lifestyle",
          "No tobacco, exercise, vaccines, weight"
        ],
        [
          "Emergencies",
          "Cord compression, neutropenic fever, clot, bleeding"
        ],
        [
          "Care plan",
          "Written summary, shared care, family screening"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "New symptom in a cancer survivor",
        steps: [
          {
            label: "Emergency sign?",
            detail: "Weak legs, neutropenic fever, clot, bleeding: admit now",
            tone: "warn"
          },
          {
            label: "Has it lasted over 2-3 weeks or is it getting worse?",
            detail: "Or a hard lump or weight loss",
            tone: "decision"
          },
          {
            label: "Examine the field, nodes, liver, spine and nerves",
            detail: "Weigh the patient"
          },
          {
            label: "Targeted test",
            detail: "FNAC for node, MRI for spine, CT for rising CEA"
          },
          {
            label: "Recurrence likely?",
            detail: "Cancer team within 1-2 weeks",
            tone: "decision"
          },
          {
            label: "Not likely: treat, explain and review in 2-4 weeks",
            detail: "Look for late effects",
            tone: "good"
          }
        ]
      },
      {
        kind: "cycle",
        heading: "The follow-up visit",
        steps: [
          {
            label: "Ask",
            detail: "Worries, symptoms, function, tablets, tobacco"
          },
          {
            label: "Examine",
            detail: "Weight, scar, nodes, organ field"
          },
          {
            label: "Test by plan",
            detail: "Only what changes treatment",
            tone: "decision"
          },
          {
            label: "Treat late effects",
            detail: "Pain, fatigue, mood, bowel, bone"
          },
          {
            label: "Promote health",
            detail: "Exercise, vaccines, screening",
            tone: "good"
          },
          {
            label: "Update plan and recall",
            detail: "Next date in writing"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Three common schedules",
        columns: [
          "Point",
          "Breast",
          "Colorectal",
          "Oral cavity"
        ],
        rows: [
          [
            "Early visits",
            "3-12 monthly by risk",
            "3-6 monthly",
            "1-3 monthly"
          ],
          [
            "Key test",
            "Mammogram",
            "CEA, CT, colonoscopy",
            "Mouth and neck examination"
          ],
          [
            "Extra",
            "DEXA, adherence",
            "Bowel function, stoma",
            "TSH, teeth, mouth opening"
          ],
          [
            "Do not",
            "Routine markers or scans",
            "Routine PET-CT",
            "Ignore tobacco"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Survivorship** care starts when curative treatment ends.",
            "Four parts: **surveillance, late effects, health promotion, coordination**.",
            "India's lifetime cancer risk is about **11 per cent**.",
            "A **written care plan** guides everyone."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Relapse comes from **micrometastases** or residual local cells.",
            "Head and neck cancer: **80-90 per cent** of relapses within 2 years.",
            "Hormone-positive breast cancer can return **after 10 years**.",
            "Tobacco damages the **whole field**, so second cancers occur."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**New lump**, weight loss, night bone pain, cough or bleeding.",
            "Symptoms beyond **2-3 weeks** need examination.",
            "Ask about **eating, bowel, bladder, sex, sleep and work**."
          ]
        },
        {
          title: "Examination",
          points: [
            "**Weight**, scar, nodes, liver and spine at each visit.",
            "Oral cancer: **feel** tongue, floor of mouth and neck.",
            "Arm difference of **2 cm** suggests lymphoedema.",
            "Mouth opening under **35 mm** is trismus."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Breast: **mammogram**, no routine markers or scans.",
            "Colorectal: **CEA, CT, colonoscopy** at 1 year.",
            "Neck radiotherapy: **TSH** every 6-12 months.",
            "Aromatase inhibitor: **DEXA** every 1-2 years."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Lymphoedema**: compression, skin care, exercise.",
            "**Neuropathy**: duloxetine 30 mg, then 60 mg daily.",
            "**Flushes**: venlafaxine; never oestrogen in breast cancer.",
            "**Fatigue**: treat causes, then graded exercise.",
            "**Gastrectomy**: B12 1000 mcg every 1-3 months for life."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Cord compression**: dexamethasone 16 mg/day and urgent MRI spine.",
            "**Neutropenic fever**: antibiotic within 60 minutes.",
            "**Swollen painful limb**: Doppler for clot."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: test only if it changes care.",
            "**Pregnancy**: stop tamoxifen at least 3 months before.",
            "**Young or strong family history**: genetic referral."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Visits are **closest in the first 2-3 years**.",
            "New hard lump or rising marker: refer in **1-2 weeks**.",
            "**PM-JAY** and travel concessions reduce drop-out.",
            "Screen mood; distress **4 or more** needs assessment."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**ASCO 2026**: breast follow-up in three intensity groups.",
            "**CHALLENGE 2025**: exercise raised colon cancer survival.",
            "**Budget 2025-26**: day-care cancer centres in districts."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs for late effects",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Duloxetine",
              "30 mg, then 60 mg oral daily",
              "Review 4-8 weeks",
              "Nausea, BP; caution with tamoxifen"
            ],
            [
              "Venlafaxine",
              "37.5-75 mg oral daily",
              "Review 4 weeks",
              "Raised BP, withdrawal"
            ],
            [
              "Pilocarpine",
              "5 mg oral three times daily",
              "8-12 week trial",
              "Asthma, glaucoma"
            ],
            [
              "Loperamide",
              "2-4 mg before meals",
              "By response",
              "Obstruction"
            ],
            [
              "Vitamin B12",
              "1000 mcg IM every 1-3 months",
              "Lifelong",
              "Rare allergy"
            ]
          ]
        },
        {
          heading: "Follow-up schedule",
          columns: [
            "Cancer",
            "Visits",
            "Test"
          ],
          rows: [
            [
              "Breast",
              "6-12 monthly low risk, 3-6 monthly high risk",
              "Mammogram"
            ],
            [
              "Colorectal",
              "3-6 monthly 2 years, 6-monthly to 5",
              "CEA, CT, colonoscopy"
            ],
            [
              "Oral",
              "1-3 monthly in year 1",
              "Examination, TSH"
            ],
            [
              "Cervix",
              "3-6 monthly for 2 years",
              "Pelvic examination"
            ]
          ]
        },
        {
          heading: "Treatment and late effect",
          columns: [
            "Treatment",
            "Late effect",
            "Check"
          ],
          rows: [
            [
              "Neck radiotherapy",
              "Hypothyroidism, dry mouth",
              "TSH, teeth"
            ],
            [
              "Anthracycline",
              "Heart failure",
              "Echocardiography"
            ],
            [
              "Aromatase inhibitor",
              "Bone loss",
              "DEXA"
            ],
            [
              "Taxane or platinum",
              "Neuropathy",
              "Feet"
            ],
            [
              "Axillary surgery",
              "Lymphoedema",
              "Arm girth"
            ]
          ]
        }
      ],
      remember: [
        "Four pillars: watch, repair, promote, coordinate.",
        "First 2-3 years, most relapses.",
        "Breast: mammogram yes, markers no.",
        "Colon: CEA, CT, colonoscopy at one year.",
        "Back pain and weak legs: MRI today.",
        "Exercise is treatment after colon cancer.",
        "Two to three weeks of a new symptom means examine."
      ]
    }
  },
};

export default revision;
