import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// BEGIN gynaecology-ovulation-induction-iui-ivf
  "gynaecology-ovulation-induction-iui-ivf": {
  checked: "2026-12",
  updated: [
    "NICE NG257 (March 2026): no stand-alone ovarian stimulation for unexplained infertility; up to 4 gonadotrophin-stimulated IUI cycles considered before IVF, or offer IVF",
    "WHO infertility guideline (November 2025): stepwise care from simple advice to IUI or IVF",
    "ASRM OHSS guideline 2023: GnRH agonist trigger first for prevention",
    "HFEA 2024 data for birth rate per embryo by age; ICMR-NIRRCH data for Indian IVF cost"
  ],
  master: {
    heading: "Fertility treatment on one page",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definitions",
        "**Ovulation induction** makes an anovulatory woman release one egg; **IUI** puts washed sperm in the uterus; **IVF** fertilises outside the body."
      ],
      [
        "Choose by",
        "**Age, tubes, sperm, time** trying."
      ],
      [
        "Before drugs",
        "Semen report, tube risk or test, pregnancy test, TSH and prolactin if irregular, OGTT in PCOS, folic acid."
      ],
      [
        "First drug",
        "**Letrozole 2.5 mg daily x 5 days** from day 2-5, up to 7.5 mg; check Indian legal position and record consent."
      ],
      [
        "Alternative",
        "Clomiphene 50-150 mg x 5 days; stop for visual symptoms."
      ],
      [
        "Monitoring",
        "Scan from day 10-12; mature at **18-22 mm**; progesterone above 3 ng/mL; cancel if **3 or more at about 16 mm**."
      ],
      [
        "IUI",
        "One open tube; single insemination 24-40 h after hCG; 5-15% per cycle; stop after 3-4 cycles."
      ],
      [
        "IVF",
        "FSH, antagonist, trigger, retrieval at 36 h, day 3 or 5 transfer of **one embryo**, progesterone."
      ],
      [
        "Success by age",
        "UK 2024 birth per embryo: **38% at 18-34**, 8% at 43-44."
      ],
      [
        "Indian cost",
        "Out of pocket per cycle about Rs 1.1 lakh public, Rs 2.4 lakh private; 85% catastrophic spending."
      ],
      [
        "OHSS",
        "VEGF leak; haematocrit above **45%** is severe; LMWH, scan-guided paracentesis; no NSAID, no diuretic."
      ],
      [
        "Prevention of OHSS",
        "Low dose, antagonist cycle, **agonist trigger**, freeze-all, cabergoline."
      ],
      [
        "Refer",
        "Age 40+, blocked tubes, azoospermia, failed 7.5 mg, or 6 ovulatory cycles."
      ],
      [
        "Law",
        "ART Act 2021: women 21-50, registered clinic, donor once and up to 7 eggs; no sex selection."
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Choosing the treatment",
      steps: [
        {
          label: "Complete both partners' tests",
          detail: "Semen, ovulation, tubes, cavity, her age",
          tone: "neutral"
        },
        {
          label: "Does she ovulate?",
          detail: "No: treat thyroid or prolactin, then letrozole. High FSH: donor egg advice",
          tone: "decision"
        },
        {
          label: "Is one tube open?",
          detail: "No: treat hydrosalpinx, then IVF",
          tone: "decision"
        },
        {
          label: "Are sperm adequate?",
          detail: "Mild problem: IUI. Severe: ICSI",
          tone: "decision"
        },
        {
          label: "All normal?",
          detail: "See unexplained infertility: wait, stimulated IUI, then IVF",
          tone: "neutral"
        },
        {
          label: "Age 40 or over at any step",
          detail: "Refer now",
          tone: "warn"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Ovulation induction and escalation",
      steps: [
        {
          label: "Prepare",
          detail: "Weight, folic acid, stop tobacco, UPT negative",
          tone: "neutral"
        },
        {
          label: "Letrozole 2.5 mg x 5 days",
          detail: "From day 2-5; confirm ovulation",
          tone: "good"
        },
        {
          label: "Raise to 5, then 7.5 mg",
          detail: "Only if she does not ovulate",
          tone: "neutral"
        },
        {
          label: "Three or more follicles about 16 mm",
          detail: "Cancel; no hCG; barrier",
          tone: "warn"
        },
        {
          label: "Low-dose FSH, 37.5-75 IU daily",
          detail: "Specialist with scans",
          tone: "decision"
        },
        {
          label: "IVF",
          detail: "Antagonist cycle, agonist trigger, one embryo",
          tone: "neutral"
        }
      ]
    },
    {
      kind: "compare",
      heading: "OHSS, torsion and ectopic pregnancy",
      columns: [
        "Feature",
        "OHSS",
        "Torsion",
        "Ectopic"
      ],
      rows: [
        [
          "Onset",
          "Days after trigger, gradual",
          "Sudden",
          "Usually 5-9 weeks"
        ],
        [
          "Pain",
          "Diffuse, bloating",
          "One-sided, with vomiting",
          "One-sided, with bleeding"
        ],
        [
          "Blood count",
          "High haematocrit",
          "Usually normal",
          "Falling haemoglobin if ruptured"
        ],
        [
          "Scan",
          "Large ovaries, ascites",
          "Enlarged oedematous ovary",
          "Empty uterus or heterotopic sac"
        ],
        [
          "Action",
          "LMWH, fluids, paracentesis",
          "Urgent laparoscopy",
          "Resuscitate, treat ectopic"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Ovulation induction** makes a woman who does not ovulate release, ideally, one egg.",
          "**IUI** puts washed sperm into the uterus; one open tube is essential.",
          "**IVF** fertilises eggs outside the body; **ICSI** injects one sperm per egg.",
          "The **woman's age** is the strongest guide to success.",
          "In an Indian study, **85% of IVF users** had catastrophic health spending."
        ]
      },
      {
        title: "Classification that matters",
        points: [
          "**Not ovulating, normal FSH**: letrozole.",
          "**Hypothalamic amenorrhoea**: restore weight, then FSH with LH activity.",
          "**High FSH**: ovulation drugs fail; discuss donor eggs.",
          "**Unexplained or mild male factor**: stimulated IUI.",
          "**Blocked tubes, severe male factor or older age**: IVF or ICSI."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "**Letrozole** lowers oestradiol, so FSH rises and usually one follicle grows.",
          "**Clomiphene** blocks oestrogen receptors and may thin the lining.",
          "**hCG** copies the LH surge; ovulation follows in about 36 hours.",
          "In **OHSS**, VEGF opens capillaries; ascites forms and blood thickens."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Get the **semen report** and judge tube risk before tablets.",
          "Do a **pregnancy test** before each course.",
          "Scan from day 10-12; a mature follicle is **18-22 mm**.",
          "Progesterone above **3 ng/mL**, 7 days before the period, proves ovulation.",
          "AMH predicts egg numbers in IVF, **not natural conception**."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "**Letrozole 2.5 mg daily for 5 days** from day 2-5; raise to 7.5 mg if needed.",
          "India suspended this use in **2011**; check the current position and record consent.",
          "Clomiphene 50-150 mg is the alternative; stop for visual symptoms.",
          "Cancel if **three or more follicles** reach about 16 mm.",
          "Stop after **6 ovulatory cycles** without pregnancy."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "IUI: one insemination **24-40 hours after hCG**; 5-15% per cycle.",
          "Move on after **3-4 good IUI cycles**.",
          "IVF: injections, trigger, retrieval at 36 hours, then transfer of **one embryo**.",
          "Remove or clip a **hydrosalpinx** before IVF.",
          "UK birth rate per embryo: **38% at 18-34**, 8% at 43-44."
        ]
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Severe OHSS: ascites, low urine, breathlessness, **haematocrit above 45%**.",
          "Give **enoxaparin 40 mg SC daily** and drain tense ascites under ultrasound.",
          "Avoid **NSAIDs and diuretics**; do not flood with saline.",
          "Sudden one-sided pain with vomiting is **torsion** until excluded.",
          "After ART, an intrauterine sac does not exclude **heterotopic pregnancy**."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Refer now: **age 40 or over**, blocked tubes, azoospermia, high FSH or planned cancer treatment.",
          "Refer if there is no ovulation on letrozole 7.5 mg.",
          "Scan at **6-7 weeks** for site and number.",
          "Use a clinic registered under the **ART Act 2021**; women must be 21-50 years.",
          "Egg donors may donate **once**, with up to seven eggs."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**NICE 2026**: no stand-alone stimulation for unexplained infertility.",
          "**NICE 2026**: consider up to 4 gonadotrophin-stimulated IUI cycles before IVF, or offer IVF.",
          "**WHO 2025**: first global guideline, moving from simple to complex treatment.",
          "**ASRM 2023**: GnRH agonist trigger first to prevent OHSS."
        ]
      }
    ],
    tables: [
      {
        heading: "Fertility drugs",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Letrozole",
            "2.5-7.5 mg oral daily",
            "5 days from day 2-5; up to 6 ovulatory cycles",
            "Flushes, fatigue; UPT first; consent"
          ],
          [
            "Clomiphene",
            "50-150 mg oral daily",
            "5 days; up to 6 ovulatory cycles",
            "Visual symptoms: stop; twins"
          ],
          [
            "FSH or hMG",
            "37.5-75 IU SC daily",
            "Until one mature follicle",
            "OHSS, multiples; specialist"
          ],
          [
            "hCG",
            "5000-10,000 IU IM or 250 microgram SC",
            "Once",
            "OHSS; false positive UPT"
          ],
          [
            "Vaginal progesterone",
            "200 mg three times daily",
            "After IVF retrieval, per unit",
            "Discharge"
          ],
          [
            "Cabergoline",
            "0.5 mg oral daily",
            "7-8 days from trigger",
            "Low BP; valve disease"
          ]
        ]
      },
      {
        heading: "Which treatment for which problem",
        columns: [
          "Problem",
          "Treatment",
          "Watch for"
        ],
        rows: [
          [
            "PCOS, no ovulation",
            "Letrozole",
            "Multiple follicles"
          ],
          [
            "Hypothalamic amenorrhoea",
            "Weight gain, then FSH plus LH",
            "Low bone mass, multiples"
          ],
          [
            "Unexplained infertility",
            "Time, stimulated IUI, then IVF",
            "Lost time after 35"
          ],
          [
            "Blocked tubes",
            "IVF",
            "Hydrosalpinx first"
          ],
          [
            "Severe male factor",
            "ICSI",
            "Genetic tests in the man"
          ],
          [
            "High FSH under 40",
            "Donor egg, hormone therapy",
            "Bone and heart health"
          ]
        ]
      },
      {
        heading: "OHSS grades",
        columns: [
          "Grade",
          "Key sign",
          "Care"
        ],
        rows: [
          [
            "Mild",
            "Bloating",
            "Home"
          ],
          [
            "Moderate",
            "Vomiting, ascites on scan",
            "Close review"
          ],
          [
            "Severe",
            "Clinical ascites, low urine, Hct above 45%",
            "Admit"
          ],
          [
            "Critical",
            "Hct above 55%, anuria, clot, ARDS",
            "ICU"
          ]
        ]
      }
    ],
    remember: [
      "**Four questions**: age, tubes, sperm, time.",
      "**Semen before tablets.**",
      "**18-22 mm is ripe; 36 hours after hCG is release.**",
      "**Three at sixteen: cancel.**",
      "**Letrozole for babies, metformin for metabolism.**",
      "OHSS: **wet belly, thick blood**.",
      "Judge a clinic by **live birth per started cycle at her age**."
    ]
  }
},
// END gynaecology-ovulation-induction-iui-ivf
// BEGIN gynaecology-unexplained-infertility-fertile-window
  "gynaecology-unexplained-infertility-fertile-window": {
  checked: "2026-12",
  updated: [
    "NICE NG257 (March 2026): total of 2 years of trying, no stand-alone ovarian stimulation, then stimulated IUI or IVF",
    "ESHRE 2023 and Australian 2024: stimulated IUI as first active treatment; many add-on tests not routine",
    "WHO infertility guideline (November 2025): one diagnostic and six treatment recommendations for unexplained infertility"
  ],
  master: {
    heading: "Unexplained infertility on one page",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "**12 months** of regular unprotected sex, woman 40 or below, with normal ovulation, tubes, uterus and semen."
      ],
      [
        "Fertile window",
        "**6 days ending on ovulation day**; best 1-2 days before."
      ],
      [
        "Frequency",
        "Every 1-2 days in the window, or every 2-3 days all month."
      ],
      [
        "Calendar",
        "Shortest minus **18**; longest minus **11**."
      ],
      [
        "LH kit",
        "Start 17 days before the expected period; ovulation 24-36 h after positive; false positive in PCOS."
      ],
      [
        "Tests needed",
        "Semen, regular cycles or timed progesterone, HSG or HyFoSy, transvaginal scan."
      ],
      [
        "Tests not routine",
        "Post-coital, immune antibodies, thrombophilia, vitamin D, laparoscopy without symptoms."
      ],
      [
        "Look again for",
        "Coital difficulty, endometriosis, genital TB, cavity lesion, low reserve."
      ],
      [
        "Lifestyle",
        "Folic acid 400 microgram, no tobacco, BMI 18.5-24.9, caffeine below 200 mg, no testosterone."
      ],
      [
        "Young, short duration",
        "**Wait actively** to a total of 2 years; review every 3 months."
      ],
      [
        "Next",
        "Stimulated **IUI up to 4 cycles**, or **IVF**."
      ],
      [
        "Do not use",
        "Letrozole or clomiphene alone when she already ovulates."
      ],
      [
        "Refer early",
        "Age 38+, over 3 years, pain, abnormal test; assess at 6 months if 35+."
      ],
      [
        "Emotional care",
        "No blame, PHQ-9 and GAD-7, ask about violence, Tele-MANAS 14416."
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Is it really unexplained?",
      steps: [
        {
          label: "At least 12 months of trying?",
          detail: "6 months if she is 35 or over",
          tone: "decision"
        },
        {
          label: "Is intercourse regular and complete?",
          detail: "Ask each partner alone",
          tone: "decision"
        },
        {
          label: "Does she ovulate?",
          detail: "Regular 24-38 day cycles; progesterone 7 days before period",
          tone: "decision"
        },
        {
          label: "Is semen normal?",
          detail: "WHO 2021 limits; repeat if abnormal",
          tone: "decision"
        },
        {
          label: "Are tubes and cavity normal?",
          detail: "HSG or HyFoSy, plus transvaginal scan",
          tone: "decision"
        },
        {
          label: "Any pain, TB or cavity clue?",
          detail: "Investigate; do not call it unexplained",
          tone: "warn"
        },
        {
          label: "Label: unexplained infertility",
          detail: "Explain, then plan by age and duration",
          tone: "good"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Wait, then treat",
      steps: [
        {
          label: "Active waiting",
          detail: "Window advice, folic acid, lifestyle, mood; review 3-monthly",
          tone: "good"
        },
        {
          label: "Set the end date",
          detail: "Total 2 years; about 6 months at 35-37; none at 38+",
          tone: "decision"
        },
        {
          label: "Stimulated IUI",
          detail: "Up to 4 cycles, one insemination each",
          tone: "neutral"
        },
        {
          label: "IVF",
          detail: "Standard IVF if semen is normal; no ICSI benefit",
          tone: "neutral"
        },
        {
          label: "Tablets with intercourse alone",
          detail: "Do not use when she ovulates",
          tone: "warn"
        }
      ]
    },
    {
      kind: "compare",
      heading: "LH kit, mucus and temperature",
      columns: [
        "Point",
        "LH kit",
        "Mucus",
        "Temperature"
      ],
      rows: [
        [
          "Change",
          "Dark test line",
          "Clear and stretchy",
          "Rise 0.2-0.5 degrees C"
        ],
        [
          "Timing",
          "24-36 h before ovulation",
          "Days before",
          "After ovulation"
        ],
        [
          "Use for timing sex",
          "Good",
          "Good",
          "Poor"
        ],
        [
          "Pitfall",
          "False positive in PCOS",
          "Infection, lubricant",
          "Fever, poor sleep"
        ],
        [
          "Cost",
          "Moderate",
          "Free",
          "Low"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Unexplained infertility**: 12 months of regular unprotected sex with normal ovulation, tubes, uterus and semen.",
          "ESHRE applies the term to women aged **40 or below**.",
          "A young fertile couple has about **20-25% chance** per cycle.",
          "The **fertile window** is 6 days, ending on ovulation day.",
          "The best days are the **1-2 days before** ovulation."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "Sperm survive up to **5 days**; the egg lives about 12-24 hours.",
          "Standard tests do not check **egg quality**, fertilisation or implantation.",
          "**Egg ageing** and mild endometriosis are common hidden factors.",
          "Rare or mistimed sex is a hidden, **correctable** cause."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Ask each partner alone about **frequency, entry and ejaculation**.",
          "Ask who travels, and about lubricants, tobacco and steroids.",
          "Severe period pain or deep pain suggests **endometriosis**.",
          "Scanty periods or past TB suggests **genital tuberculosis**.",
          "Ask about blame, violence and low mood."
        ]
      },
      {
        title: "Investigations",
        points: [
          "Needed: **semen, ovulation evidence, tube test and pelvic scan**.",
          "Take progesterone **7 days before the expected period**.",
          "HSG is done on **days 6-11**; HyFoSy gives similar live birth.",
          "Not routine: immune tests, thrombophilia, vitamin D, laparoscopy or post-coital test.",
          "AMH does **not** predict natural pregnancy."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Sex every **1-2 days** in the window, or every 2-3 days all month.",
          "Calendar rule: **shortest minus 18, longest minus 11**.",
          "LH kit: start 17 days before the period; ovulation follows in 24-36 hours.",
          "Temperature rises **after** ovulation, too late for timing.",
          "Give **folic acid 400 microgram**; stop tobacco; correct weight.",
          "Active waiting needs a **review date**."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "NICE 2026: total of **2 years** of trying before treatment.",
          "Then up to **4 stimulated IUI cycles**, or IVF.",
          "**No letrozole or clomiphene alone** when she already ovulates.",
          "ICSI adds nothing when semen is normal."
        ]
      },
      {
        title: "Special groups",
        points: [
          "At 35 or over, start tests after **6 months**.",
          "At **38 or over**, refer now.",
          "LH kits mislead in **PCOS**.",
          "Couples living apart can plan leave around fertile days or freeze semen."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Review every **3 months** during planned waiting.",
          "Refer if trying for over **3 years**, or with pain or any abnormal test.",
          "Screen both partners with **PHQ-9 and GAD-7**.",
          "Say clearly that **no fault was found** in either partner.",
          "Offer **Tele-MANAS 14416** and the 181 women's helpline."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**NICE 2026** rejects stand-alone ovarian stimulation here.",
          "**ESHRE 2023** puts stimulated IUI first among active treatments.",
          "**WHO 2025** issued its first infertility guideline; most advice is conditional."
        ]
      }
    ],
    tables: [
      {
        heading: "Medicines in this setting",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Folic acid",
            "400 microgram oral daily",
            "To 12 weeks of pregnancy",
            "5 mg if high risk"
          ],
          [
            "Ibuprofen before HSG",
            "400 mg oral",
            "Once, 1 hour before",
            "Ulcer, kidney disease, pregnancy"
          ],
          [
            "Doxycycline",
            "100 mg oral twice daily",
            "5 days if PID risk",
            "Not in pregnancy"
          ],
          [
            "Clomiphene with IUI",
            "50-100 mg oral daily",
            "5 days per cycle",
            "Twins, visual symptoms"
          ],
          [
            "Letrozole with IUI",
            "2.5-5 mg oral daily",
            "5 days per cycle",
            "Check Indian legal position; exclude pregnancy"
          ]
        ]
      },
      {
        heading: "Finding the fertile days",
        columns: [
          "Method",
          "Sign",
          "Main limit"
        ],
        rows: [
          [
            "Calendar",
            "Shortest minus 18, longest minus 11",
            "Irregular cycles"
          ],
          [
            "Mucus",
            "Clear, stretchy",
            "Infection"
          ],
          [
            "LH kit",
            "Line as dark as control",
            "PCOS"
          ],
          [
            "Temperature",
            "Rise after ovulation",
            "Too late"
          ]
        ]
      },
      {
        heading: "Hidden causes",
        columns: [
          "Condition",
          "Clue",
          "Next step"
        ],
        rows: [
          [
            "Coital difficulty",
            "Rare or painful sex",
            "Treat and counsel"
          ],
          [
            "Endometriosis",
            "Period and deep pain",
            "Specialist review"
          ],
          [
            "Genital TB",
            "Scanty periods, adhesions",
            "NAAT, culture, histology"
          ],
          [
            "Cavity lesion",
            "Intermenstrual bleeding",
            "Scan, hysteroscopy"
          ],
          [
            "Low reserve",
            "Shortening cycles",
            "Refer early"
          ]
        ]
      }
    ],
    remember: [
      "**Six days, best two before.**",
      "**Minus 18, minus 11.**",
      "**LH predicts, temperature confirms, mucus guides.**",
      "**Day 28 progesterone for a 35-day cycle.**",
      "**Finished work-up first, then the label.**",
      "**No tablets alone if she ovulates.**",
      "**Waiting needs a date.**"
    ]
  }
},
// END gynaecology-unexplained-infertility-fertile-window
};

export default revision;
