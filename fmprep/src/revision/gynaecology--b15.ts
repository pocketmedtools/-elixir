import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-urogenital-fistula": {
    "checked": "2026-12",
    "updated": [
      "WHO 2018: catheter for 7-10 days after simple fistula repair (still the current WHO recommendation found)",
      "Supreme Court April 2023: States to adopt the 2022 MoHFW guidelines on unnecessary hysterectomy",
      "UN resolution 73/147 (2018): end fistula within a decade"
    ],
    "master": {
      "heading": "Obstetric fistula on one page",
      "columns": [
        "Heading",
        "What to write"
      ],
      "rows": [
        [
          "Definition",
          "Epithelialised tract between genital tract and bladder, ureter, urethra or rectum"
        ],
        [
          "Main cause",
          "Pressure necrosis in prolonged obstructed labour; hysterectomy is the main surgical cause"
        ],
        [
          "Three delays",
          "Deciding, reaching, receiving care"
        ],
        [
          "Onset",
          "Obstetric days 3-10; surgical 7-14 days"
        ],
        [
          "Cardinal symptom",
          "Continuous painless leak day and night"
        ],
        [
          "Associated injury",
          "Stillbirth, foot drop, RVF, stenosis, amenorrhoea, depression"
        ],
        [
          "Classification",
          "Goh: type 1-4 by distance from meatus, size a-c, scarring i-iii"
        ],
        [
          "Bedside test",
          "Three-swab: blue is bladder; wet but undyed is ureter"
        ],
        [
          "First aid",
          "Foley catheter same day, fluids, barrier cream, iron, refer"
        ],
        [
          "Repair",
          "Trained surgeon, clean tissue, tension-free layers; about 3 months after obstetric injury"
        ],
        [
          "After repair",
          "Catheter 7-10 days if simple; no sex for 3 months; planned caesarean next time"
        ],
        [
          "Prevention",
          "Delay first birth, partograph, timely caesarean, catheter after obstructed labour"
        ]
      ]
    },
    "flows": [
      {
        "kind": "flow",
        "heading": "Woman with continuous vaginal leakage",
        "steps": [
          {
            "label": "Ask: continuous or with cough or urge?",
            "detail": "Continuous day and night suggests fistula",
            "tone": "decision"
          },
          {
            "label": "Speculum in Sims position",
            "detail": "Site, size, scarring, vault defect"
          },
          {
            "label": "Three-swab dye test",
            "detail": "Blue is bladder; wet and undyed is ureter",
            "tone": "decision"
          },
          {
            "label": "Creatinine, urine culture, renal ultrasound",
            "detail": "Hydronephrosis suggests ureter"
          },
          {
            "label": "Catheter for bladder fistula; urgent urology for ureter",
            "tone": "warn"
          },
          {
            "label": "Refer to a trained fistula team",
            "detail": "Cystoscopy and CT urography before repair",
            "tone": "good"
          }
        ]
      },
      {
        "kind": "ladder",
        "heading": "Treatment ladder for vesicovaginal fistula",
        "steps": [
          {
            "label": "Catheter drainage for fresh small fistula",
            "detail": "About 4 weeks or more, 3-4 litres of fluid a day"
          },
          {
            "label": "Prepare the woman",
            "detail": "Iron, nutrition, skin care, treat infection, mood"
          },
          {
            "label": "Vaginal layered repair",
            "detail": "Tension-free; catheter 7-10 days if simple"
          },
          {
            "label": "Flap or abdominal repair",
            "detail": "Martius or omental flap for scarred or high fistula"
          },
          {
            "label": "Urinary diversion",
            "detail": "Only when irreparable; lifelong follow-up",
            "tone": "warn"
          }
        ]
      },
      {
        "kind": "compare",
        "heading": "Vesicovaginal versus ureterovaginal",
        "columns": [
          "Feature",
          "Vesicovaginal",
          "Ureterovaginal"
        ],
        "rows": [
          [
            "Usual cause",
            "Obstructed labour, bladder injury",
            "Hysterectomy"
          ],
          [
            "Normal voiding",
            "Reduced or absent",
            "Present"
          ],
          [
            "Blue dye in bladder",
            "Swab blue",
            "Swab wet, undyed"
          ],
          [
            "Imaging",
            "Cystoscopy",
            "CT urography"
          ],
          [
            "First step",
            "Indwelling catheter",
            "Ureteric stent, urgent urology"
          ]
        ]
      }
    ],
    "notes": {
      "sections": [
        {
          "title": "Definition and key facts",
          "points": [
            "A fistula is an **epithelium-lined tract** between the genital tract and urinary tract or bowel.",
            "**Vesicovaginal** is the commonest type.",
            "About **90%** of women with obstetric fistula also have a stillbirth.",
            "In an Odisha survey 23.7% reported symptoms but only **0.3%** had a fistula on examination.",
            "Post-hysterectomy fistula forms a **growing share** in Indian referral hospitals."
          ]
        },
        {
          "title": "Causes and risk factors",
          "points": [
            "**Prolonged obstructed labour** is the main obstetric cause.",
            "**Hysterectomy** is the main gynaecological cause.",
            "Others are radiotherapy, cervical cancer, infection, trauma and a neglected pessary.",
            "Risk rises with early pregnancy, short stature, malnutrition and home birth.",
            "Remember the **three delays**: deciding, reaching and receiving care."
          ]
        },
        {
          "title": "Pathophysiology",
          "points": [
            "The fetal head compresses the septum and causes **ischaemic necrosis**.",
            "The slough separates and the leak starts around **days 3-10**.",
            "Surgical leaks usually appear **7-14 days** after the operation.",
            "Urine bypasses the sphincter, so the leak is **continuous**.",
            "Once the tract is epithelialised it will **not close by itself**."
          ]
        },
        {
          "title": "Classification that matters",
          "points": [
            "**Goh type** uses distance from the external urinary meatus.",
            "Type 1 is over 3.5 cm; type 4 is **under 1.5 cm** and does worst.",
            "Size is a, b or c; scarring is i, ii or iii.",
            "**Waaldijk** asks whether the urethral closing mechanism is involved."
          ]
        },
        {
          "title": "Clinical features",
          "points": [
            "**Continuous painless leakage** day and night is the key symptom.",
            "Leak with **normal voiding** suggests a ureteric fistula.",
            "Cyclical haematuria with amenorrhoea after caesarean is **Youssef syndrome**.",
            "Flatus or stool through the vagina means a rectovaginal fistula.",
            "Look for vulval dermatitis, **foot drop** and depression."
          ]
        },
        {
          "title": "Investigations",
          "points": [
            "Use a **Sims speculum** first and note site, size and scarring.",
            "**Three-swab test**: blue means bladder, wet but undyed means ureter.",
            "Check creatinine, urine culture, Hb and a renal ultrasound.",
            "Do **cystoscopy and CT urography** before repair.",
            "Biopsy any hard, bleeding or irradiated edge."
          ]
        },
        {
          "title": "Treatment - first line",
          "points": [
            "Insert a **Foley catheter the same day** for a fresh bladder fistula.",
            "Continue drainage for about **4 weeks or more**; small fistulae may close.",
            "Give 3-4 litres of fluid daily, barrier cream, iron and good food.",
            "Do not give repeated blind antibiotics.",
            "Screen mood and support her after a stillbirth."
          ]
        },
        {
          "title": "Treatment - next steps",
          "points": [
            "Repair when tissue is clean, about **3 months** after obstructed labour.",
            "The **first repair** has the best chance, so use a trained surgeon.",
            "Closure must be layered, watertight and **tension-free**.",
            "Keep the catheter **7-10 days** after a simple repair (WHO 2018).",
            "Ureteric fistula needs a **stent** or ureteroneocystostomy."
          ]
        },
        {
          "title": "Complications and red flags",
          "points": [
            "Untreated fistula causes stones, infection and **renal failure**.",
            "**Anuria** after pelvic surgery suggests bilateral ureteric injury.",
            "Fever with flank pain means an infected obstructed kidney.",
            "Some women stay wet after closure from **urethral incontinence**."
          ]
        },
        {
          "title": "Referral and follow-up",
          "points": [
            "Refer **every** suspected fistula to a trained centre.",
            "Advise no vaginal sex for about 3 months after repair.",
            "Plan **caesarean** in hospital for the next birth.",
            "Prevent with partograph, timely caesarean and a **catheter after obstructed labour**."
          ]
        }
      ],
      "tables": [
        {
          "heading": "Drugs and supportive care",
          "columns": [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          "rows": [
            [
              "Oral iron",
              "60-100 mg elemental orally daily or alternate days",
              "Until Hb normal, then 3 months",
              "Constipation, dark stool"
            ],
            [
              "Nitrofurantoin",
              "100 mg modified release orally BD",
              "5 days for proven cystitis",
              "Avoid eGFR under 45, G6PD deficiency"
            ],
            [
              "Phenazopyridine (test)",
              "200 mg orally",
              "Single dose",
              "Orange urine; avoid renal failure, G6PD deficiency"
            ],
            [
              "Zinc oxide barrier",
              "Topical after each wash",
              "While leaking",
              "Local irritation"
            ]
          ]
        },
        {
          "heading": "Why is she wet?",
          "columns": [
            "Condition",
            "Pattern",
            "Key test"
          ],
          "rows": [
            [
              "Vesicovaginal fistula",
              "Continuous",
              "Blue swab"
            ],
            [
              "Ureterovaginal fistula",
              "Continuous with normal voiding",
              "Wet undyed swab, CT urography"
            ],
            [
              "Stress incontinence",
              "With cough",
              "Cough test"
            ],
            [
              "Urge incontinence",
              "With urgency",
              "Bladder diary"
            ],
            [
              "Overflow",
              "Dribbling, full bladder",
              "Residual urine"
            ]
          ]
        },
        {
          "heading": "Goh classification",
          "columns": [
            "Part",
            "Categories"
          ],
          "rows": [
            [
              "Type by distance from meatus",
              "1 over 3.5 cm; 2 2.5-3.5; 3 1.5 to under 2.5; 4 under 1.5 cm"
            ],
            [
              "Size",
              "a under 1.5 cm; b 1.5-3 cm; c over 3 cm"
            ],
            [
              "Scarring",
              "i none or mild; ii moderate or severe; iii special circumstances"
            ]
          ]
        }
      ],
      "remember": [
        "**Blue is bladder, wet and white is ureter.**",
        "Continuous leak plus normal voiding is ureterovaginal.",
        "**Catheter today, surgeon soon.**",
        "Three delays: decide, reach, receive.",
        "First repair is the best repair.",
        "7-10 days of catheter after a simple repair.",
        "23 May is the International Day to End Obstetric Fistula."
      ]
    }
  },
  "gynaecology-post-hysterectomy-care": {
    "checked": "2026-12",
    "updated": [
      "Supreme Court April 2023: all States to adopt the 2022 MoHFW guidelines on unnecessary hysterectomy",
      "ERAS Society gynaecologic oncology guideline, 2023 update",
      "2025 meta-analysis: cuff dehiscence about 1.14% after laparoscopic or robotic hysterectomy"
    ],
    "master": {
      "heading": "Care after hysterectomy on one page",
      "columns": [
        "Heading",
        "What to write"
      ],
      "rows": [
        [
          "Read the summary",
          "Route, cervix, ovaries, histology, injury, transfusion"
        ],
        [
          "Enhanced recovery",
          "Food within 24 hours, walk same day, early catheter removal, little opioid"
        ],
        [
          "Normal course",
          "Light loss up to 6 weeks; recovery 6-8 weeks if abdominal"
        ],
        [
          "Activity",
          "No heavy lifting about 6 weeks; no sex until healed, at least 6 weeks"
        ],
        [
          "Bleeding",
          "Reactionary under 24 hours; secondary days 7-14, infective"
        ],
        [
          "Fever",
          "Lungs and urine days 2-4; wound and cuff 3-7; abscess or clot after 5"
        ],
        [
          "VTE",
          "Enoxaparin 40 mg SC daily if at risk; about 28 days after major cancer surgery"
        ],
        [
          "Urinary injury",
          "Leak, flank pain, rising creatinine: urgent urology"
        ],
        [
          "Cuff dehiscence",
          "Gush, pain, bowel: moist gauze, IV fluids, theatre"
        ],
        [
          "Hormones",
          "Ovaries out under 45: oestrogen alone to about 51"
        ],
        [
          "Screening",
          "Stop if total, benign and no CIN 2 or worse"
        ],
        [
          "Review",
          "24-72 hours, 1-2 weeks, 6 weeks, then yearly"
        ]
      ]
    },
    "flows": [
      {
        "kind": "flow",
        "heading": "Fever after gynaecological surgery",
        "steps": [
          {
            "label": "Check pulse, BP, saturation, mental state",
            "detail": "Any sepsis sign: treat and transfer now",
            "tone": "warn"
          },
          {
            "label": "Which postoperative day?",
            "detail": "Days 2-4 urine or chest; 3-7 wound or cuff; after 5 abscess or clot",
            "tone": "decision"
          },
          {
            "label": "Examine wound, vault, chest, calves, abdomen",
            "detail": "Tender vault mass suggests haematoma or abscess"
          },
          {
            "label": "CBC, creatinine, urine culture, swab",
            "detail": "Ultrasound or CT when no source is found"
          },
          {
            "label": "Treat the source",
            "detail": "Open wound, drain abscess, targeted antibiotic",
            "tone": "good"
          }
        ]
      },
      {
        "kind": "ladder",
        "heading": "Recovery ladder",
        "steps": [
          {
            "label": "Day 0-1",
            "detail": "Drink, eat, walk, remove catheter, paracetamol with NSAID"
          },
          {
            "label": "Week 1-2",
            "detail": "Wound, urine, bowels, mood, histology"
          },
          {
            "label": "Week 2-6",
            "detail": "Light work; no heavy lifting, tampons or sex"
          },
          {
            "label": "Week 6",
            "detail": "Vault check, sex, exercise and work advice",
            "tone": "good"
          },
          {
            "label": "Yearly",
            "detail": "BP, glucose, lipids, bone health, hormones, prolapse"
          }
        ]
      },
      {
        "kind": "branch",
        "heading": "Which organs were removed?",
        "root": "Hysterectomy done",
        "arms": [
          {
            "label": "Ovaries conserved",
            "steps": [
              "Menopause may come a few years early",
              "Conserved ovary can still form cysts or cancer"
            ]
          },
          {
            "label": "Both ovaries removed under 45",
            "tone": "warn",
            "steps": [
              "Oestrogen alone to about 51 if safe",
              "Bone and heart risk review"
            ]
          },
          {
            "label": "Cervix kept or CIN 2 or worse",
            "tone": "decision",
            "steps": [
              "Continue cervical or vault screening"
            ]
          }
        ]
      }
    ],
    "notes": {
      "sections": [
        {
          "title": "Definition and key facts",
          "points": [
            "Hysterectomy may be **total, subtotal or radical**.",
            "In India **3.3%** of women aged 15-49 have had one (NFHS-5).",
            "The **vaginal route** is preferred when feasible because recovery is quicker.",
            "Always read the summary for **cervix, ovaries and histology**."
          ]
        },
        {
          "title": "Causes and risk factors",
          "points": [
            "Obesity, **diabetes, smoking and anaemia** raise infection risk.",
            "Cancer, previous clot and immobility raise **VTE** risk.",
            "Laparoscopic closure, infection and early sex raise **cuff dehiscence** risk.",
            "Adhesions and large uterus raise **ureteric injury** risk."
          ]
        },
        {
          "title": "Pathophysiology",
          "points": [
            "The ureter runs **under the uterine artery**, 1.5-2 cm lateral to the cervix.",
            "A vault haematoma feeds polymicrobial **infection**.",
            "Surgery activates clotting for several **weeks**.",
            "Removing both ovaries causes **abrupt menopause**."
          ]
        },
        {
          "title": "Classification that matters",
          "points": [
            "**Reactionary** haemorrhage occurs within 24 hours.",
            "**Secondary** haemorrhage occurs around days 7-14 and is infective.",
            "**Clavien-Dindo** runs from I (minor) to V (death).",
            "Grade IIIb means intervention under general anaesthesia."
          ]
        },
        {
          "title": "Clinical features",
          "points": [
            "Light vaginal loss up to **6 weeks** is normal.",
            "Pain should fall each day; **rising pain** is a warning.",
            "**Tachycardia** is the earliest sign of bleeding, sepsis or leak.",
            "A sudden watery gush suggests **cuff dehiscence** or urine leak.",
            "Flushes start within days if both ovaries were removed."
          ]
        },
        {
          "title": "Investigations",
          "points": [
            "Send CBC, creatinine and **urine culture** for fever.",
            "Use **ultrasound** for haematoma, abscess and hydronephrosis.",
            "Use contrast **CT** for abscess or visceral injury.",
            "**D-dimer is unhelpful** soon after surgery.",
            "Chase the **histology** report at the first visit."
          ]
        },
        {
          "title": "Treatment - first line",
          "points": [
            "Give **paracetamol 1 g** every 6-8 hours with a short NSAID course.",
            "Encourage food within **24 hours** and walking on the first day.",
            "Prevent constipation with fluids, fibre and a laxative.",
            "Open an infected wound and give **cephalexin** if cellulitis is present.",
            "Avoid lifting, tampons and sex for about **6 weeks**."
          ]
        },
        {
          "title": "Inpatient / emergency care",
          "points": [
            "Give **cefazolin 2 g IV** within 60 minutes before incision.",
            "Use **enoxaparin 40 mg SC daily** in women at risk.",
            "Bleeding: two cannulae, cross-match, tranexamic acid and theatre.",
            "Eviscerated bowel: **moist saline gauze**, fluids, antibiotics and theatre.",
            "Sepsis: antibiotic within the hour, then drain the source."
          ]
        },
        {
          "title": "Special groups",
          "points": [
            "Ovaries out before 45: give **oestrogen alone to about 51** if safe.",
            "Residual endometriosis may need added progestogen.",
            "Avoid NSAIDs in CKD; reduce enoxaparin if clearance is **under 30**.",
            "Vaginal oestrogen helps dryness and painful sex."
          ]
        },
        {
          "title": "Referral and follow-up",
          "points": [
            "Refer the same day for bleeding, sepsis, clot, **urine leak** or bowel at the vault.",
            "Review at 1-2 weeks and **6 weeks**, then yearly.",
            "Stop cervical screening if total, benign and **no CIN 2 or worse**.",
            "Watch for vault prolapse, bone loss and low mood.",
            "Supreme Court 2023: States must follow guidelines on **unnecessary hysterectomy**."
          ]
        }
      ],
      "tables": [
        {
          "heading": "Drugs after gynaecological surgery",
          "columns": [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          "rows": [
            [
              "Paracetamol",
              "1 g every 6-8 hours, max 4 g/day",
              "3-5 days",
              "Reduce if under 50 kg or liver disease"
            ],
            [
              "Ibuprofen",
              "400 mg orally every 8 hours",
              "3-5 days",
              "Avoid in CKD, ulcer, heart failure"
            ],
            [
              "Enoxaparin",
              "40 mg SC daily",
              "Until mobile; 28 days after major cancer surgery",
              "Bleeding; reduce if CrCl under 30"
            ],
            [
              "Cefazolin",
              "2 g IV before incision",
              "Single dose",
              "Allergy"
            ],
            [
              "Oestradiol",
              "1-2 mg orally or 50 microgram patch",
              "To about age 51",
              "Avoid in breast cancer, recent clot"
            ]
          ]
        },
        {
          "heading": "Fever by day",
          "columns": [
            "Day",
            "Think of",
            "Do"
          ],
          "rows": [
            [
              "0-2",
              "Inflammatory response",
              "Examine, walk"
            ],
            [
              "2-4",
              "Urine, chest, cannula",
              "Culture, chest film"
            ],
            [
              "3-7",
              "Wound, cuff",
              "Open, swab, antibiotic"
            ],
            [
              "After 5",
              "Abscess, clot, visceral injury",
              "CT, drain, refer"
            ]
          ]
        },
        {
          "heading": "Bleeding after hysterectomy",
          "columns": [
            "Type",
            "Time",
            "Cause and action"
          ],
          "rows": [
            [
              "Reactionary",
              "Within 24 hours",
              "Slipped tie; resuscitate, theatre"
            ],
            [
              "Secondary",
              "Days 7-14",
              "Infection; admit, antibiotics, pack or theatre"
            ],
            [
              "Granulation",
              "Weeks",
              "Contact spotting; silver nitrate"
            ],
            [
              "Dehiscence",
              "Often about 11 weeks",
              "Gush and pain; urgent repair"
            ]
          ]
        }
      ],
      "remember": [
        "**Wind, water, wound, walking, wonder drugs.**",
        "Tachycardia first, hypotension last.",
        "Water under the bridge: ureter under uterine artery.",
        "**No uterus, no progestogen.**",
        "Rising pain after laparoscopy is visceral injury until excluded.",
        "Cervix? Ovaries? Histology?",
        "Secondary bleed is septic."
      ]
    }
  },
};

export default revision;
