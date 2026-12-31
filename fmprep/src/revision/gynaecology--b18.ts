import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"gynaecology-pcos-long-term-care": {
  checked: "2026-12",
  updated: [
    "Lancet 2026: PCOS renamed PMOS; diagnosis and 2023 guideline recommendations unchanged",
    "JAMA 2025 (MYPP): myo-inositol did not prevent pregnancy complications in PCOS",
    "International PCOS Guideline 2023: metabolic, sleep and mood screening stressed; next full guideline due 2028"
  ],
  master: {
    heading: "PCOS long-term care on one page",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Core idea",
        "Four tracks for life: metabolic, endometrial, fertility, psychological"
      ],
      [
        "Glucose",
        "75 g OGTT at diagnosis for all, repeat every 1-3 years"
      ],
      [
        "Other screens",
        "Fasting lipids, BP, waist, PHQ-9 and GAD-7, sleep questions"
      ],
      [
        "Endometrium",
        "No gap over 3 months: COC, MPA 10 mg for 10-14 days, or LNG-IUS"
      ],
      [
        "When to biopsy",
        "Abnormal bleeding with age 45 or over, obesity, long amenorrhoea or failed treatment"
      ],
      [
        "Metformin",
        "500 mg with dinner, build to 1.5-2 g/day; for metabolic features"
      ],
      [
        "Inositol",
        "Limited evidence; no pregnancy benefit in MYPP 2025"
      ],
      [
        "Before fertility drugs",
        "hCG, semen analysis, OGTT, folic acid, stop unsafe drugs"
      ],
      [
        "First-line induction",
        "Letrozole 2.5 mg for 5 days, up to 7.5 mg"
      ],
      [
        "Next lines",
        "Clomiphene plus metformin; gonadotrophins or drilling; IVF"
      ],
      [
        "Pregnancy",
        "OGTT before 20 weeks and at 24-28 weeks; watch BP"
      ],
      [
        "Refer",
        "Letrozole resistance, 6 failed ovulatory cycles, hyperplasia, virilisation"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Long-term PCOS visit",
      steps: [
        {
          label: "Confirm the diagnosis and exclude pregnancy",
          tone: "neutral"
        },
        {
          label: "Metabolic screen",
          detail: "75 g OGTT, lipids, BP, BMI, waist"
        },
        {
          label: "Mood and sleep screen",
          detail: "PHQ-9, GAD-7, snoring and sleepiness"
        },
        {
          label: "Longest gap between periods over 3 months?",
          detail: "If yes, give COC, cyclical MPA or LNG-IUS",
          tone: "decision"
        },
        {
          label: "Abnormal bleeding with risk factors?",
          detail: "TVS and endometrial biopsy",
          tone: "warn"
        },
        {
          label: "Does she want pregnancy now?",
          detail: "Yes: fertility ladder. No: contraception and symptom care",
          tone: "decision"
        },
        {
          label: "Recall date written down",
          detail: "Glucose every 1-3 years, BP yearly",
          tone: "good"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Fertility ladder in PCOS",
      steps: [
        {
          label: "Preconception care",
          detail: "Folic acid, OGTT, BP, weight, stop unsafe drugs"
        },
        {
          label: "Semen analysis, and tubal test if risk",
          tone: "decision"
        },
        {
          label: "Letrozole",
          detail: "2.5 mg for 5 days, then 5 mg, then 7.5 mg",
          tone: "good"
        },
        {
          label: "Clomiphene plus metformin if letrozole not possible",
          detail: "50-150 mg for 5 days"
        },
        {
          label: "Gonadotrophins or ovarian drilling",
          detail: "Specialist ultrasound monitoring"
        },
        {
          label: "IVF with OHSS prevention",
          tone: "warn"
        }
      ]
    },
    {
      kind: "compare",
      heading: "Letrozole versus clomiphene",
      columns: [
        "Feature",
        "Letrozole",
        "Clomiphene"
      ],
      rows: [
        [
          "Class",
          "Aromatase inhibitor",
          "Oestrogen receptor modulator"
        ],
        [
          "Dose",
          "2.5-7.5 mg for 5 days",
          "50-150 mg for 5 days"
        ],
        [
          "Live birth in PPCOS II",
          "About 27.5%",
          "About 19.1%"
        ],
        [
          "Endometrium",
          "Not thinned",
          "May be thinned"
        ],
        [
          "Place",
          "First line",
          "Alternative, best with metformin"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "PCOS is a **lifelong metabolic and reproductive disorder**, not a cyst disease.",
          "New name since May 2026: **PMOS**. Diagnosis is unchanged.",
          "Follow four tracks: **metabolic, endometrial, fertility, mood**.",
          "Lean women also get glucose intolerance, so **screen everyone**."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "**Insulin resistance** raises insulin, which drives ovarian androgen and lowers SHBG.",
          "The **2-hour glucose** rises before the fasting value.",
          "No ovulation means **no progesterone**, so the endometrium overgrows.",
          "**Letrozole** lowers oestrogen briefly, FSH rises and a follicle grows."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Ask for the **longest gap** between periods and any abnormal bleeding.",
          "Ask about pregnancy wish **now, later or never**.",
          "Screen **mood, eating pattern and sleep** at diagnosis.",
          "Check BMI, waist, BP and **acanthosis**.",
          "Rapid virilisation is **not PCOS**."
        ]
      },
      {
        title: "Investigations",
        points: [
          "**75 g OGTT** at diagnosis for all; repeat every 1-3 years.",
          "**Fasting lipids** at diagnosis for all.",
          "Do not order fasting insulin or HOMA-IR.",
          "HbA1c misleads in **iron deficiency** and haemoglobin variants.",
          "No routine endometrial scan or biopsy without symptoms.",
          "Biopsy for abnormal bleeding with **obesity, long amenorrhoea or age 45 or over**."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Lifestyle care for all; **5-10% weight loss** helps cycles and glucose.",
          "**Metformin** 500 mg with dinner, building to 1.5-2 g/day, for metabolic features.",
          "Protect the endometrium: **COC, MPA 10 mg for 10-14 days, or LNG-IUS**.",
          "**Letrozole 2.5 mg for 5 days** is first-line for ovulation, up to 7.5 mg.",
          "Do **semen analysis** before any ovulation drug."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "Use **clomiphene plus metformin** if letrozole is not possible.",
          "Then low-dose **gonadotrophins** or ovarian drilling, then IVF.",
          "GLP-1 drugs may help obesity; **contraception is essential**.",
          "Stop semaglutide **2 months** and tirzepatide **1 month** before conception.",
          "**Inositol** has limited evidence and must not replace proven treatment."
        ]
      },
      {
        title: "Special groups",
        points: [
          "Pregnancy: OGTT before **20 weeks** and again at **24-28 weeks**.",
          "Do not give metformin only to prevent miscarriage or gestational diabetes.",
          "After 45, new irregular bleeding needs **endometrial sampling**.",
          "Do not start metformin at eGFR below 45; stop below **30**."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "**OHSS**: swelling, vomiting, breathlessness and low urine output after induction.",
          "Type 2 diabetes, gestational diabetes and pre-eclampsia are commoner.",
          "Endometrial hyperplasia with **atypia** needs prompt referral.",
          "Suicidal thoughts need **same-day** assessment."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Review at 3 months, then every **6-12 months**.",
          "Refer after **6 ovulatory cycles** without pregnancy or no ovulation on 7.5 mg.",
          "Refer sooner at **35 years or over**, or with tubal or male factor.",
          "Give her a written date for the next OGTT."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**Lancet 2026**: renamed PMOS; next full guideline is due in 2028.",
          "**JAMA 2025**: myo-inositol gave no pregnancy benefit (25.0% versus 26.8%).",
          "India restricted letrozole for infertility in **2011**; check status and record consent."
        ]
      }
    ],
    tables: [
      {
        heading: "Drugs in long-term PCOS care",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Letrozole",
            "2.5-7.5 mg orally daily",
            "5 days from day 2-5 of the cycle",
            "Flushes, headache; exclude pregnancy, record consent"
          ],
          [
            "Clomiphene",
            "50-150 mg orally daily",
            "5 days; up to 6 ovulatory cycles",
            "Twins, thin lining; stop for visual symptoms"
          ],
          [
            "Metformin",
            "500 mg, up to 2 g/day orally",
            "Long term with yearly review",
            "GI upset, low B12; stop at eGFR under 30"
          ],
          [
            "Medroxyprogesterone",
            "10 mg orally daily",
            "10-14 days every 1-3 months",
            "Not contraceptive; bloating, mood change"
          ],
          [
            "LNG-IUS 52 mg",
            "Intrauterine device",
            "Several years, see label",
            "Early spotting"
          ]
        ]
      },
      {
        heading: "OGTT cut-offs (mg/dL)",
        columns: [
          "Category",
          "Fasting",
          "2-hour"
        ],
        rows: [
          [
            "Normal",
            "Under 100",
            "Under 140"
          ],
          [
            "Impaired glucose tolerance",
            "Under 126",
            "140-199"
          ],
          [
            "Diabetes",
            "126 or more",
            "200 or more"
          ]
        ]
      },
      {
        heading: "Which drug for which goal",
        columns: [
          "Goal",
          "Best choice",
          "Not the answer"
        ],
        rows: [
          [
            "Pregnancy",
            "Letrozole",
            "Metformin alone"
          ],
          [
            "Glucose and weight",
            "Lifestyle, metformin",
            "Combined pill"
          ],
          [
            "Endometrium",
            "COC, MPA or LNG-IUS",
            "Yearly scans"
          ],
          [
            "Hair and acne",
            "COC, cosmetic care",
            "Metformin"
          ]
        ]
      }
    ],
    remember: [
      "**MOTHER**: Mood, OGTT, Triglycerides, Hypertension, Endometrium, Reproductive plan.",
      "**Rule of 3**: no more than 3 months without a bleed or cover.",
      "**Metformin for metabolism, letrozole for babies, pill for periods.**",
      "Fasting glucose alone **misses** impaired glucose tolerance.",
      "**Never treat half a couple**: semen analysis first.",
      "WHO group II anovulation equals **PCOS**.",
      "4 mm endometrial cut-off is for **postmenopausal** women only."
    ]
  }
},
"gynaecology-pelvic-inflammatory-disease": {
  checked: "2026-12",
  updated: [
    "NACO 2024: Kit 6 cefixime raised from 400 mg to 800 mg single dose",
    "AFP December 2026: ceftriaxone 500 mg IM with 14 days of doxycycline and metronidazole; same with an IUCD or HIV",
    "CDC 2021: metronidazole is part of the standard regimen, not optional"
  ],
  master: {
    heading: "PID on one page",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "Ascending polymicrobial infection of uterus, tubes, ovaries and peritoneum"
      ],
      [
        "Organisms",
        "Gonococcus, chlamydia, M. genitalium, anaerobes, E. coli, streptococci"
      ],
      [
        "Minimum criteria",
        "Pain plus any one: cervical motion, uterine or adnexal tenderness"
      ],
      [
        "First test",
        "Urine hCG, then NAAT, wet mount, CBC, CRP, HIV, syphilis"
      ],
      [
        "Scan",
        "For mass, severe illness, doubt or no response"
      ],
      [
        "Outpatient drugs",
        "Ceftriaxone 500 mg IM + doxycycline 100 mg BD + metronidazole 500 mg BD, 14 days"
      ],
      [
        "NACO Kit 6",
        "Cefixime 800 mg + doxycycline 100 mg BD + metronidazole 400 mg BD, 14 days"
      ],
      [
        "Admit",
        "Abscess, pregnancy, severe illness, vomiting, failure, surgical doubt"
      ],
      [
        "Inpatient drugs",
        "Ceftriaxone 1 g IV daily + doxycycline + metronidazole 12-hourly"
      ],
      [
        "IUCD",
        "Leave in; remove if not better by 48-72 hours"
      ],
      [
        "Partner",
        "Treat contacts of last 60 days; no sex until both treated"
      ],
      [
        "Complications",
        "Abscess, Fitz-Hugh-Curtis, infertility, ectopic, chronic pain"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Suspected PID in the OPD",
      steps: [
        {
          label: "Pelvic pain in a sexually active woman"
        },
        {
          label: "Urine pregnancy test",
          detail: "Positive: exclude ectopic pregnancy today",
          tone: "warn"
        },
        {
          label: "Any pelvic tenderness sign?",
          detail: "Cervical motion, uterine or adnexal",
          tone: "decision"
        },
        {
          label: "Send swabs, HIV and syphilis tests",
          detail: "Do not wait for results"
        },
        {
          label: "Any reason to admit?",
          detail: "Abscess, pregnancy, severe illness, vomiting",
          tone: "decision"
        },
        {
          label: "If no: outpatient regimen for 14 days",
          detail: "Ceftriaxone 500 mg IM + doxycycline + metronidazole",
          tone: "good"
        },
        {
          label: "Review at 72 hours",
          detail: "Not better: admit, scan, rethink",
          tone: "warn"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Tubo-ovarian abscess ladder",
      steps: [
        {
          label: "Admit and give IV antibiotics",
          detail: "Ceftriaxone, doxycycline, metronidazole"
        },
        {
          label: "Reassess at 48-72 hours",
          detail: "Fever, pain, CRP and size",
          tone: "decision"
        },
        {
          label: "Image-guided drainage",
          detail: "About 7-8 cm or more, or not improving"
        },
        {
          label: "Laparoscopy",
          detail: "Drainage failed or diagnosis unclear"
        },
        {
          label: "Emergency laparotomy",
          detail: "Rupture or shock",
          tone: "warn"
        }
      ]
    },
    {
      kind: "branch",
      heading: "PID with an IUCD in place",
      root: "Start antibiotics and review at 48-72 hours",
      arms: [
        {
          label: "Improving",
          tone: "good",
          steps: [
            "Keep the device",
            "Finish 14 days",
            "Treat the partner"
          ]
        },
        {
          label: "Not improving",
          tone: "warn",
          steps: [
            "Scan for abscess",
            "Remove the device",
            "Admit for IV treatment",
            "Give another contraceptive"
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
          "PID is **ascending polymicrobial infection** of the upper genital tract.",
          "It is a **clinical diagnosis** with a low threshold.",
          "Peak age is **15-25 years**.",
          "Many women have mild or **silent** disease."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "Starters: **gonorrhoea, chlamydia, M. genitalium**.",
          "Followers: vaginal **anaerobes**, E. coli and streptococci.",
          "Risk: age under 25, new partners, no condom, past PID.",
          "Procedures, abortion and delivery open the cervix.",
          "IUCD risk is mainly in the **first 3 weeks**."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "Infection climbs, often **just after menses**.",
          "Lost **cilia** cause ectopic pregnancy.",
          "Blocked **fimbriae** cause infertility.",
          "Trapped pus becomes a **pyosalpinx**, then an abscess.",
          "Inflamed liver capsule gives **Fitz-Hugh-Curtis** syndrome."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "**Bilateral** dull lower pain, discharge, dyspareunia, irregular bleeding.",
          "Fever may be **absent**.",
          "One is enough: **cervical motion, uterine or adnexal tenderness**.",
          "A mass suggests **abscess**; rigidity suggests rupture."
        ]
      },
      {
        title: "Differential diagnosis",
        points: [
          "**Ectopic pregnancy**: test hCG in every woman.",
          "**Appendicitis**: migrating right-sided pain with early vomiting.",
          "**Torsion**: sudden colic with an ovarian mass.",
          "**Endometriosis**: cyclical and chronic, no fever.",
          "**Tuberculosis**: infertility, scanty periods, no antibiotic response."
        ]
      },
      {
        title: "Investigations",
        points: [
          "hCG, NAAT, wet mount, CBC, CRP, urine, **HIV and syphilis**.",
          "**TVS** for mass, severe illness, doubt or no response.",
          "A normal scan does **not exclude** PID.",
          "Never delay antibiotics for results."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Ceftriaxone 500 mg IM once**.",
          "Plus **doxycycline 100 mg BD and metronidazole 500 mg BD for 14 days**.",
          "NACO Kit 6: **cefixime 800 mg**, doxycycline and metronidazole 400 mg BD for 14 days.",
          "Treat **partners of the last 60 days**; no sex until both finish.",
          "Review at **72 hours**."
        ]
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Admit for abscess, pregnancy, severe illness, vomiting, failure or surgical doubt.",
          "**Ceftriaxone 1 g IV daily** with doxycycline and metronidazole 12-hourly.",
          "Alternative: clindamycin 900 mg 8-hourly plus gentamicin.",
          "Change to oral after **24-48 hours** of improvement.",
          "Drain an abscess of about **7-8 cm or more** or one not improving.",
          "Rupture needs **resuscitation and surgery**."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**IUCD**: leave it; remove only if no better at 48-72 hours.",
          "**Pregnancy**: admit; azithromycin replaces doxycycline.",
          "**HIV**: same regimens.",
          "**Under 18**: consider abuse and POCSO duties.",
          "**After menopause**: look for cancer behind an abscess."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "**Infertility** about one in ten after one attack, half after three.",
          "**Ectopic** risk is 6-10 times higher; scan early in pregnancy.",
          "Up to one in three has **chronic pelvic pain**.",
          "Retest at **3 months** if gonorrhoea or chlamydia was found."
        ]
      }
    ],
    tables: [
      {
        heading: "PID drugs",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Ceftriaxone",
            "500 mg IM; 1 g IV daily if admitted",
            "Once; or until step-down",
            "Allergy; 1 g IM if 150 kg or more"
          ],
          [
            "Doxycycline",
            "100 mg orally BD",
            "14 days",
            "Oesophagitis, sun reaction; not in pregnancy"
          ],
          [
            "Metronidazole",
            "500 mg orally BD (400 mg in kit)",
            "14 days",
            "Metallic taste, nausea, neuropathy if prolonged"
          ],
          [
            "Clindamycin + gentamicin",
            "900 mg IV 8-hourly + 3-5 mg/kg daily",
            "Until step-down",
            "C. difficile; kidney and ear toxicity"
          ],
          [
            "Moxifloxacin",
            "400 mg orally daily",
            "14 days",
            "QT, tendon; for M. genitalium"
          ]
        ]
      },
      {
        heading: "Look-alikes",
        columns: [
          "Condition",
          "Clue",
          "Test"
        ],
        rows: [
          [
            "Ectopic",
            "Missed period, fainting",
            "hCG, TVS"
          ],
          [
            "Appendicitis",
            "Migrating pain",
            "Ultrasound or CT"
          ],
          [
            "Torsion",
            "Sudden colic, mass",
            "Urgent scan, laparoscopy"
          ],
          [
            "Endometriosis",
            "Cyclical pain",
            "TVS or MRI"
          ]
        ]
      },
      {
        heading: "Criteria",
        columns: [
          "Level",
          "Findings"
        ],
        rows: [
          [
            "Minimum",
            "Cervical motion, uterine or adnexal tenderness"
          ],
          [
            "Additional",
            "Fever above 38.3 C, mucopus, WBC, ESR or CRP, NAAT"
          ],
          [
            "Specific",
            "Biopsy endometritis, TOA or thick tubes, laparoscopy"
          ]
        ]
      }
    ],
    remember: [
      "**hCG first**, always.",
      "**One sign** is enough to treat.",
      "**14 days of both** oral drugs.",
      "**72 hours**: review, admit or rethink.",
      "**Leave the IUCD, treat the PID.**",
      "**I-E-C**: Infertility, Ectopic, Chronic pain.",
      "RUQ pain plus pelvic pain is **Fitz-Hugh-Curtis**."
    ]
  }
},
"gynaecology-chronic-pelvic-pain-women": {
  checked: "2026-12",
  updated: [
    "SOGC Guideline 445 (January 2024): interdisciplinary care that includes nociplastic pain, replacing the 2005 guidance",
    "AFP 2025: pelvic floor physiotherapy improves pain, function and mood",
    "GaPP2: gabapentin no better than placebo in unexplained chronic pelvic pain",
    "EMBOLIZE trial of pelvic vein embolisation is still under way"
  ],
  master: {
    heading: "Chronic pelvic pain on one page",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "Pelvic pain for over 3-6 months with effect on function"
      ],
      [
        "Six sources",
        "Gynae, gut, bladder, muscle, nerve, central sensitisation"
      ],
      [
        "History",
        "Pain map; link with periods, sex, stool, urine, posture"
      ],
      [
        "Examination",
        "Carnett sign, one-finger levator test, then bimanual"
      ],
      [
        "Basic tests",
        "hCG, urine, STI tests by risk, TVS"
      ],
      [
        "Laparoscopy",
        "Second line; a third to a half are normal"
      ],
      [
        "Stage 1",
        "Education, goals, NSAID for flares, treat bowel, hormone trial"
      ],
      [
        "Stage 2",
        "Physiotherapy, CBT, amitriptyline or duloxetine, injections"
      ],
      [
        "Stage 3",
        "Interdisciplinary clinic, surgery for proven lesion"
      ],
      [
        "Avoid",
        "Repeat antibiotics, opioids, routine gabapentin, LUNA, early hysterectomy"
      ],
      [
        "Venous pain",
        "Worse standing and after sex; vein 6 mm or more with reflux"
      ],
      [
        "Refer now",
        "Mass, bleeding, weight loss, obstruction, new pain after 50"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Assessing chronic pelvic pain",
      steps: [
        {
          label: "Pelvic pain for over 3-6 months"
        },
        {
          label: "Exclude pregnancy and red flags",
          detail: "Mass, bleeding, weight loss, acute change",
          tone: "warn"
        },
        {
          label: "Pain map",
          detail: "Periods, sex, stool, urine, posture, scar"
        },
        {
          label: "Carnett sign positive?",
          detail: "Yes: abdominal wall, try lidocaine",
          tone: "decision"
        },
        {
          label: "One-finger pelvic floor test reproduces pain?",
          detail: "Yes: relaxation physiotherapy",
          tone: "decision"
        },
        {
          label: "Urine, STI tests by risk and TVS"
        },
        {
          label: "List every source and start stage 1",
          detail: "Review at 4-6 weeks",
          tone: "good"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Three-stage treatment",
      steps: [
        {
          label: "Stage 1: explain, set goals, simple care",
          detail: "NSAID for flares, bowel care, hormone trial 3-6 months",
          tone: "good"
        },
        {
          label: "Stage 2: treat each source",
          detail: "Physiotherapy, CBT, amitriptyline 10-50 mg, duloxetine 30-60 mg"
        },
        {
          label: "Stage 2: injections",
          detail: "Lidocaine 1% for ACNES or trigger points"
        },
        {
          label: "Stage 3: interdisciplinary pain clinic"
        },
        {
          label: "Stage 3: surgery only for a proven lesion",
          detail: "Not for unexplained pain",
          tone: "warn"
        }
      ]
    },
    {
      kind: "compare",
      heading: "Three pains with a normal routine scan",
      columns: [
        "Feature",
        "Venous",
        "Bladder",
        "Pelvic floor"
      ],
      rows: [
        [
          "Worse with",
          "Standing, after sex",
          "Filling",
          "Sitting, sex"
        ],
        [
          "Better with",
          "Lying down",
          "Voiding",
          "Heat, relaxation"
        ],
        [
          "Sign",
          "Vulval varices",
          "Tender anterior wall",
          "Tender levator ani"
        ],
        [
          "Treatment",
          "Progestogen, embolisation",
          "Training, amitriptyline",
          "Down-training physiotherapy"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Pelvic pain for **over 3-6 months** that affects function.",
          "It is common, roughly **one in six** women.",
          "Several sources usually **coexist**.",
          "The pain is **real**, even when tests are normal."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "**Gynae**: endometriosis, adenomyosis, adhesions, venous disorder, tuberculosis.",
          "**Gut**: IBS, constipation, inflammatory bowel disease.",
          "**Bladder**: bladder pain syndrome, stone, infection.",
          "**Muscle**: pelvic floor, abdominal wall, hip.",
          "**Nerve**: ACNES, scar nerve injury, pudendal neuralgia.",
          "**Central**: sensitisation, poor sleep, depression, past abuse."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "**Nociceptive**: tissue lesion. **Neuropathic**: nerve injury. **Nociplastic**: altered processing.",
          "Pelvic organs share nerves, so pain **spreads between organs**.",
          "Pain causes levator spasm, and **spasm causes more pain**."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Ask about **periods, sex, stool, urine, posture and scars**.",
          "Worse standing and after sex: **venous**.",
          "Worse on filling, better on voiding: **bladder**.",
          "Worse sitting with perineal burning: **pudendal**.",
          "Ask privately about mood, sleep and **violence**."
        ]
      },
      {
        title: "Examination",
        points: [
          "Use **one finger** before bimanual examination.",
          "**Carnett positive** means abdominal wall pain.",
          "Press **levator ani** and ask if this is her pain.",
          "Look for uterosacral nodules and a **fixed uterus**.",
          "Explain, seek consent and let her stop you."
        ]
      },
      {
        title: "Investigations",
        points: [
          "hCG, urine and STI tests by risk.",
          "**TVS** for mass, adenomyosis, endometrioma and veins.",
          "A normal scan does **not exclude** endometriosis.",
          "**Laparoscopy** is second-line; a third to a half are normal.",
          "Lidocaine injection **proves and treats** ACNES."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Explain pain, agree on **function goals**.",
          "NSAID for **flares**, not daily for months.",
          "Treat IBS and constipation at the same time.",
          "Cyclical pain: **hormonal trial for 3-6 months**.",
          "Stop repeated antibiotics without proof of infection."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Relaxation physiotherapy** for a tight floor; avoid strengthening.",
          "**CBT** or mindfulness as pain treatment.",
          "**Amitriptyline 10-50 mg** at night or duloxetine 30-60 mg.",
          "Venous pain: medroxyprogesterone 30 mg daily, then selected embolisation.",
          "Surgery only for a **proven lesion**.",
          "Avoid opioids, LUNA and routine gabapentin."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "Mass, bleeding, weight loss or **new pain after 50**.",
          "Sudden change: think **torsion, ectopic, abscess**.",
          "Saddle numbness or retention: **cauda equina**.",
          "Suicidal thoughts or violence need **same-day** help."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Review at **4-6 weeks**, then every 3 months.",
          "Track one score and **one functional goal**.",
          "Refer after a failed 3-6 month trial or with infertility.",
          "**SOGC 2024** supports an interdisciplinary approach."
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
            "Ibuprofen",
            "400 mg orally TDS with food",
            "Short flares",
            "Gastritis, kidney injury"
          ],
          [
            "Dienogest",
            "2 mg orally daily",
            "3-6 month trial",
            "Spotting, low mood"
          ],
          [
            "Amitriptyline",
            "10-50 mg orally at night",
            "Judge at 6-8 weeks",
            "Dry mouth, constipation, QT"
          ],
          [
            "Duloxetine",
            "30-60 mg orally daily",
            "Judge at 6-8 weeks",
            "Nausea, BP rise; taper"
          ],
          [
            "Lidocaine 1%",
            "5-10 mL at the tender point",
            "Repeat if useful",
            "Aspirate first"
          ]
        ]
      },
      {
        heading: "Source and sign",
        columns: [
          "Source",
          "Key sign",
          "First step"
        ],
        rows: [
          [
            "Endometriosis",
            "Cyclical pain, nodules",
            "Hormonal trial"
          ],
          [
            "IBS",
            "Linked to stool",
            "Diet, antispasmodic"
          ],
          [
            "Pelvic floor",
            "Tender levator",
            "Relaxation physiotherapy"
          ],
          [
            "ACNES",
            "Carnett positive",
            "Lidocaine"
          ],
          [
            "Bladder pain",
            "Eased by voiding",
            "Bladder training"
          ],
          [
            "Venous",
            "Worse standing",
            "Progestogen trial"
          ]
        ]
      },
      {
        heading: "Mechanism and drug",
        columns: [
          "Mechanism",
          "Words",
          "Treatment"
        ],
        rows: [
          [
            "Nociceptive",
            "Cramping, aching",
            "NSAID, hormones"
          ],
          [
            "Neuropathic",
            "Burning, shooting",
            "Block, tricyclic, SNRI"
          ],
          [
            "Nociplastic",
            "Widespread, tired",
            "Education, exercise, CBT"
          ]
        ]
      }
    ],
    remember: [
      "**Six sources**: Gynae, Gut, Bladder, Muscle, Nerve, Mind-brain.",
      "**One finger before two hands.**",
      "**Carnett positive means wall, not womb.**",
      "**Tight floor: relax, do not strengthen.**",
      "**GaPP2**: gabapentin no better than placebo.",
      "**Normal laparoscopy** does not mean no pain.",
      "No hysterectomy for **unexplained** pain."
    ]
  }
},
"gynaecology-menopausal-hormone-practice": {
  checked: "2026-12",
  updated: [
    "BMS May 2026: revised pathway for unscheduled bleeding and new oestrogen dose bands",
    "NICE NG23 April 2026: bleeding advice aligned with its suspected cancer guideline",
    "US FDA November 2025: heart, breast and dementia statements leave the boxed warning; endometrial cancer warning stays for oestrogen alone"
  ],
  master: {
    heading: "Prescribing MHT on one page",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Best window",
        "Under 60 or within 10 years of menopause"
      ],
      [
        "Indications",
        "Troublesome flushes; POI and early menopause to about 51; bone in symptomatic women"
      ],
      [
        "Four questions",
        "Timing, uterus, risk, bleeding stage"
      ],
      [
        "Do not start",
        "Breast cancer, unexplained bleeding, active liver disease, recent MI or stroke, acute VTE"
      ],
      [
        "Uterus, period in last 12 months",
        "Sequential: oestrogen daily, progestogen 12-14 days a month"
      ],
      [
        "Uterus, 12 months without period",
        "Continuous combined"
      ],
      [
        "No uterus",
        "Oestrogen alone"
      ],
      [
        "Route",
        "Transdermal for obesity, clots, migraine, triglycerides, gallstones"
      ],
      [
        "Doses",
        "Patch 25-50 microgram or gel 0.75-1.5 mg; progesterone 100 or 200 mg nightly"
      ],
      [
        "Tibolone",
        "2.5 mg daily; not over 60 or after breast cancer"
      ],
      [
        "WHI combined arm",
        "8 more breast cancers, strokes and PE per 10,000 a year"
      ],
      [
        "Bleeding",
        "4 mm on continuous, 7 mm on sequential; biopsy if above"
      ],
      [
        "Review and stop",
        "3 months, then yearly; no fixed limit; taper or stop"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Starting hormone therapy",
      steps: [
        {
          label: "Troublesome menopausal symptoms"
        },
        {
          label: "Under 60 or within 10 years of menopause?",
          detail: "If not, specialist or non-hormonal care",
          tone: "decision"
        },
        {
          label: "Any contraindication?",
          detail: "Breast cancer, bleeding, liver, MI, stroke, acute VTE",
          tone: "warn"
        },
        {
          label: "Uterus present?",
          detail: "No: oestrogen alone. Yes: add progestogen",
          tone: "decision"
        },
        {
          label: "Period in the last 12 months?",
          detail: "Yes: sequential. No: continuous combined",
          tone: "decision"
        },
        {
          label: "Choose the route",
          detail: "Transdermal if any clot or metabolic risk"
        },
        {
          label: "Review at 3 months, then yearly",
          tone: "good"
        }
      ]
    },
    {
      kind: "flow",
      heading: "Unscheduled bleeding on MHT",
      steps: [
        {
          label: "Take history and do a speculum examination",
          detail: "Missed doses, progestogen dose, STI, cervix"
        },
        {
          label: "Heavy, or most days for 4 weeks?",
          detail: "Urgent pathway",
          tone: "warn"
        },
        {
          label: "One major or two minor risk factors?",
          detail: "BMI 40 or above, Lynch; BMI 30-39, diabetes, PCOS",
          tone: "decision"
        },
        {
          label: "Low risk and early: adjust progestogen",
          detail: "Up to 6 months in total"
        },
        {
          label: "Still bleeding: transvaginal ultrasound",
          detail: "4 mm continuous, 7 mm sequential",
          tone: "decision"
        },
        {
          label: "Above cut-off, irregular or not seen: biopsy",
          tone: "warn"
        }
      ]
    },
    {
      kind: "compare",
      heading: "Three ways to treat",
      columns: [
        "Feature",
        "Sequential",
        "Continuous combined",
        "Tibolone"
      ],
      rows: [
        [
          "When",
          "Period within 12 months",
          "No period for 12 months",
          "No period for 12 months"
        ],
        [
          "Bleeding",
          "Monthly",
          "None after 3-6 months",
          "None after 3-6 months"
        ],
        [
          "Progestogen",
          "12-14 days a month",
          "Daily",
          "Built in"
        ],
        [
          "Main caution",
          "Not contraceptive",
          "Breast risk with duration",
          "Stroke over 60, breast cancer"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "MHT is **oestrogen, plus progestogen if there is a uterus**.",
          "Best window: **under 60 or within 10 years** of menopause.",
          "Main use is **troublesome flushes**.",
          "In POI and early menopause, replace until about **51**.",
          "Do not use it to prevent **heart disease or dementia**."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "Oral oestrogen passes the liver and raises **clotting factors and triglycerides**.",
          "Transdermal oestradiol **avoids** this first pass.",
          "Oestrogen alone causes **endometrial hyperplasia** and cancer.",
          "Progestogen protects the uterus but adds **breast** risk."
        ]
      },
      {
        title: "Classification that matters",
        points: [
          "**Sequential**: period within 12 months; monthly bleed.",
          "**Continuous combined**: no period for 12 months; no bleed after 3-6 months.",
          "**Oestrogen alone**: after total hysterectomy.",
          "**LNG-IUS plus oestrogen**: also gives contraception; change at 5 years.",
          "Move from sequential to continuous after **5 years or by age 54**."
        ]
      },
      {
        title: "Examination",
        points: [
          "Ask about bleeding, clots, breast, heart, stroke, liver and migraine.",
          "Check **BP and BMI**; examine a symptomatic breast.",
          "**No FSH** over 45 with typical symptoms.",
          "No routine endometrial scan or thrombophilia test."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Patch **25-50 microgram/24 h** twice weekly, or gel **0.75-1.5 mg** daily.",
          "Oral oestradiol 1-2 mg only if clot risk is low.",
          "Micronised progesterone **100 mg nightly**, or **200 mg for 12-14 days** a month.",
          "Adjust at **6-12 weeks** by symptoms, not blood level.",
          "High-dose oestrogen needs **more progestogen**."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Tibolone 2.5 mg daily** suits women under 60 with low desire.",
          "Never use tibolone **after breast cancer**.",
          "Progesterone upset: give at bedtime, change type or use LNG-IUS.",
          "Severe symptoms with a contraindication need **non-hormonal** drugs."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**POI**: oral oestradiol 2 mg or patch 100 microgram, with progestogen.",
          "**Past VTE**: no oral oestrogen; transdermal only with specialist advice.",
          "**Migraine with aura** is not an absolute bar to transdermal MHT.",
          "**Levothyroxine**: recheck TSH after starting oral oestrogen.",
          "Perimenopause still needs **contraception**."
        ]
      },
      {
        title: "Complications and red flags",
        points: [
          "WHI combined arm: **8 more** breast cancers, strokes and PE per 10,000 a year.",
          "The same arm had **5 fewer** hip fractures.",
          "WHI women averaged **63 years** and took oral drugs.",
          "Stop oestrogen for suspected **clot, stroke, MI or jaundice**.",
          "Heavy bleeding or bleeding on most days for 4 weeks is **urgent**."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Review at **3 months**, then yearly.",
          "Reassuring lining: **4 mm** continuous, **7 mm** sequential.",
          "New bleeding after a bleed-free period needs **scan and biopsy**.",
          "There is **no fixed 5-year limit**.",
          "Taper over 3-6 months or stop at once; both are acceptable."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**FDA November 2025**: heart, breast and dementia statements removed from the boxed warning.",
          "**Endometrial cancer warning stays** for systemic oestrogen alone.",
          "**BMS May 2026**: urgent pathway for one major or two minor risk factors.",
          "**NICE April 2026**: bleeding advice aligned with its cancer guideline."
        ]
      }
    ],
    tables: [
      {
        heading: "MHT drugs",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Oestradiol patch",
            "25-50 microgram/24 h, twice weekly",
            "Review yearly",
            "Skin rash, breast tenderness"
          ],
          [
            "Oestradiol gel",
            "0.75-1.5 mg on skin daily",
            "Review yearly",
            "Let it dry; avoid contact transfer"
          ],
          [
            "Oral oestradiol",
            "1-2 mg daily",
            "Review yearly",
            "VTE, gallstones, triglycerides"
          ],
          [
            "Micronised progesterone",
            "100 mg nightly or 200 mg 12-14 days",
            "With all systemic oestrogen",
            "Sleepiness; take at bedtime"
          ],
          [
            "Tibolone",
            "2.5 mg orally daily",
            "Review yearly",
            "Stroke over 60; not after breast cancer"
          ]
        ]
      },
      {
        heading: "Pick the regimen",
        columns: [
          "Situation",
          "Regimen"
        ],
        rows: [
          [
            "Period within 12 months",
            "Sequential combined"
          ],
          [
            "No period for 12 months",
            "Continuous combined or tibolone"
          ],
          [
            "Total hysterectomy",
            "Oestrogen alone"
          ],
          [
            "Subtotal hysterectomy or ablation",
            "Combined"
          ],
          [
            "Vaginal symptoms only",
            "Local oestrogen"
          ]
        ]
      },
      {
        heading: "Contraindication or caution",
        columns: [
          "Do not start",
          "Prefer transdermal"
        ],
        rows: [
          [
            "Breast or oestrogen-dependent cancer",
            "Obesity, smoking"
          ],
          [
            "Unexplained bleeding",
            "High triglycerides, gallstones"
          ],
          [
            "Recent MI or stroke, acute VTE",
            "Migraine, controlled hypertension"
          ],
          [
            "Active liver disease",
            "Diabetes"
          ]
        ]
      }
    ],
    remember: [
      "**TURB**: Timing, Uterus, Risk, Bleeding stage.",
      "**Any uterus, always progestogen.**",
      "**Skin route for risk**: metabolic and clot risk go transdermal.",
      "**4 and 7 mm**: continuous and sequential cut-offs.",
      "**12 months** without a period separates sequential from continuous.",
      "WHI was **oral hormones at a mean age of 63**.",
      "MHT is **not contraception**."
    ]
  }
},
};

export default revision;
