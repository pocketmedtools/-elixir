import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-stillbirth-iufd": {
    checked: "2026-12",
    updated: [
      "RCOG Green-top 55 second edition (BJOG 2025): mifepristone plus prostaglandin first line; cytogenetic testing offered to all.",
      "FIGO 2023 dosing chart: new misoprostol schedule for fetal death at 28 weeks or more.",
      "UN IGME 2025: 1.9 million stillbirths in 2023, 14.3 per 1,000 total births."
    ],
    master: {
      heading: "IUFD and stillbirth on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "No signs of life at birth at 28 weeks or more (India, WHO comparison)"
        ],
        [
          "Burden",
          "1.9 million in 2023; 14.3 per 1,000; South Asia about 31%"
        ],
        [
          "Causes",
          "Placenta and FGR, hypertension, diabetes, infection (syphilis), anomaly, cord, intrapartum asphyxia"
        ],
        [
          "Classification",
          "Antepartum or intrapartum; fresh or macerated; ICD-PM; ReCoDe"
        ],
        [
          "Diagnosis",
          "Absent cardiac activity on real-time ultrasound, second opinion"
        ],
        [
          "Old X-ray signs",
          "Spalding (skull overlap), Robert (gas in vessels)"
        ],
        [
          "Maternal safety tests",
          "CBC, platelets, fibrinogen, PT, aPTT, Rh, creatinine, LFT"
        ],
        [
          "Cause tests",
          "Placental histology, post-mortem, microarray, HbA1c, syphilis, Kleihauer, aPL"
        ],
        [
          "Induction",
          "Mifepristone 200 mg, then misoprostol 25-50 microgram PV 4-hourly at 28 weeks or more"
        ],
        [
          "Complications",
          "DIC after about 4 weeks, sepsis, PPH, rupture, depression"
        ],
        [
          "Aftercare",
          "Anti-D, cabergoline 1 mg, contraception, registration, 6-12 week visit"
        ],
        [
          "Next pregnancy",
          "Control disease, aspirin if placental, growth scans, birth about 39 weeks"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Absent fetal movements after 28 weeks",
        steps: [
          {
            label: "Check the mother",
            detail: "BP, pulse, temperature, bleeding, uterine tenderness"
          },
          {
            label: "Real-time ultrasound the same day",
            detail: "Doppler alone is not enough",
            tone: "decision"
          },
          {
            label: "Heart beating",
            detail: "CTG, growth and liquor; see the Fetal Movements topic",
            tone: "good"
          },
          {
            label: "No cardiac activity",
            detail: "Second person confirms",
            tone: "warn"
          },
          {
            label: "Break the news",
            detail: "Private room, companion, plain words"
          },
          {
            label: "Is she unstable?",
            detail: "Abruption, sepsis, DIC or BP 160/110: resuscitate and deliver now",
            tone: "decision"
          },
          {
            label: "Stable",
            detail: "Bloods, choice of timing, mifepristone then misoprostol"
          },
          {
            label: "After birth",
            detail: "Placenta to histology, baby examined, post-mortem offered",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Management from diagnosis to next pregnancy",
        steps: [
          {
            label: "Make her safe",
            detail: "Bloods, clotting, BP, antibiotics only if infected"
          },
          {
            label: "Anti-D 300 microgram IM",
            detail: "Rh-negative, within 72 hours"
          },
          {
            label: "Mifepristone 200 mg oral",
            detail: "Then wait 24-48 hours if well"
          },
          {
            label: "Misoprostol by gestation",
            detail: "28 weeks or more: 25-50 microgram PV 4-hourly or 50-100 microgram oral 2-hourly"
          },
          {
            label: "Birth and third stage",
            detail: "Oxytocin 10 IU IM, watch for PPH",
            tone: "warn"
          },
          {
            label: "Aftercare",
            detail: "Cabergoline 1 mg unless hypertensive, contraception, mood"
          },
          {
            label: "Visit at 6-12 weeks",
            detail: "Results, cause and written plan",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Fresh or macerated stillbirth",
        columns: [
          "Feature",
          "Fresh",
          "Macerated"
        ],
        rows: [
          [
            "Time of death",
            "During labour or just before",
            "More than about 12 hours before birth"
          ],
          [
            "Skin",
            "Intact",
            "Peeling, blisters"
          ],
          [
            "Cord",
            "White",
            "Red-brown"
          ],
          [
            "Think of",
            "Asphyxia, obstruction, abruption",
            "FGR, diabetes, infection, anomaly"
          ],
          [
            "Care to review",
            "Labour monitoring",
            "Antenatal care"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Stillbirth** means no signs of life at birth at **28 weeks or more** in India.",
            "**IUFD** is death in the womb, before birth.",
            "World rate is **14.3 per 1,000** total births, about 1.9 million a year.",
            "India's SRS figure is about 3 per 1,000 and is thought to miss many deaths.",
            "India Newborn Action Plan aims for a **single-digit rate by 2030**."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Placental failure with growth restriction** is the commonest route.",
            "Mother: **pre-eclampsia, diabetes, APS**, cholestasis, severe anaemia.",
            "Infection: **syphilis**, malaria, chorioamnionitis, parvovirus.",
            "Fetus: chromosomal disease, anomaly, hydrops, twin-twin transfusion.",
            "Labour: obstruction, rupture, cord prolapse; most are **preventable**.",
            "A loose cord round the neck is **not** proof of cause."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Antepartum** is before labour; **intrapartum** is during labour.",
            "**Macerated** means dead over about 12 hours; **fresh** means recent.",
            "**ICD-PM** links the baby's cause with the mother's condition.",
            "**ReCoDe** cuts the unexplained group by recognising growth restriction."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**No fetal movements** is the main complaint.",
            "Ask about bleeding, fever, itching, headache, trauma and leaking.",
            "Ask about a **previous caesarean** before planning induction.",
            "Fundal height may be small and fetal parts unclear.",
            "A **woody tender uterus** means abruption."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**Real-time ultrasound** makes the diagnosis; a second person confirms.",
            "Safety: CBC, platelets, **fibrinogen**, PT, aPTT, Rh group.",
            "Cause: HbA1c, syphilis, TSH, **Kleihauer**, antiphospholipid antibodies.",
            "**Placental histology** is the most useful single test.",
            "Offer post-mortem and **microarray** with written consent.",
            "Full work-up finds a likely cause in up to **three-quarters**."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Vaginal birth** is right for most women.",
            "**Mifepristone 200 mg**, then misoprostol after 24-48 hours.",
            "At 28 weeks or more: misoprostol **25-50 microgram PV 4-hourly** or 50-100 microgram oral 2-hourly.",
            "A **scarred uterus** needs a senior plan and low doses.",
            "Do not rupture membranes early; infection follows.",
            "Give good pain relief and **active third stage** care."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**DIC** risk is about 10% by 4 weeks and 30% later.",
            "Keep **fibrinogen above 2 g/L** and platelets above 50.",
            "Sepsis: IV antibiotics **within 1 hour** and deliver.",
            "Abruption: blood, catheter and early delivery."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer if there is no scan, blood bank or theatre.",
            "Give **anti-D** within 72 hours to Rh-negative women.",
            "**Cabergoline 1 mg** stops milk; avoid it in hypertension.",
            "Screen both parents for **depression**.",
            "See them at **6-12 weeks** with all results.",
            "Register the stillbirth within **21 days**."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**RCOG 2025** makes mifepristone plus prostaglandin the usual first choice.",
            "**FIGO 2023** revised the misoprostol doses for 28 weeks or more.",
            "Next time: control disease, growth scans, birth at about **39 weeks**."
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
              "Mifepristone",
              "200 mg oral",
              "Once",
              "Avoid in adrenal failure"
            ],
            [
              "Misoprostol (28 weeks or more)",
              "25-50 microgram PV or 50-100 microgram oral",
              "PV 4-hourly; oral 2-hourly",
              "Hyperstimulation, rupture of a scar"
            ],
            [
              "Oxytocin",
              "10 IU IM",
              "Third stage",
              "Wait 4 h after misoprostol before infusion"
            ],
            [
              "Anti-D",
              "300 microgram IM",
              "Once within 72 h",
              "Extra dose after a large bleed"
            ],
            [
              "Cabergoline",
              "1 mg oral",
              "Once, day 1",
              "Avoid in hypertension or valve disease"
            ]
          ]
        },
        {
          heading: "Cause and best test",
          columns: [
            "Cause",
            "Test"
          ],
          rows: [
            [
              "Placental disease",
              "Histology"
            ],
            [
              "Diabetes",
              "HbA1c"
            ],
            [
              "Syphilis",
              "RPR or VDRL with a treponemal test"
            ],
            [
              "Feto-maternal bleed",
              "Kleihauer"
            ],
            [
              "Chromosomal",
              "Microarray"
            ],
            [
              "APS",
              "Antibodies twice, 12 weeks apart"
            ]
          ]
        },
        {
          heading: "Signs of fetal death",
          columns: [
            "Sign",
            "Meaning"
          ],
          rows: [
            [
              "No heart activity on ultrasound",
              "Diagnostic"
            ],
            [
              "Spalding sign",
              "Skull bones overlap after days"
            ],
            [
              "Robert sign",
              "Gas in heart and great vessels"
            ],
            [
              "Hyperflexed spine",
              "Loss of tone"
            ]
          ]
        }
      ],
      remember: [
        "Doppler suggests, **ultrasound decides**.",
        "**Never bin the placenta**.",
        "Dose of misoprostol goes **down** as weeks go **up**.",
        "**A-M-C-C** before discharge: Anti-D, Milk, Contraception, Certificate.",
        "Fresh asks about labour care; macerated asks about antenatal care.",
        "DIC: **4 weeks** of retention, or at once with abruption.",
        "Kleihauer for **all** women."
      ]
    }
  },
  "obstetrics-epilepsy-pregnancy": {
    checked: "2026-12",
    updated: [
      "AAN-AES-SMFM 2024: prefer lamotrigine, levetiracetam or oxcarbazepine; avoid valproate; folic acid at least 0.4 mg.",
      "MHRA 2024: valproate needs two specialists under 55; topiramate has a Pregnancy Prevention Programme.",
      "EURAP 2024: malformations fell from 6.1% to 3.7% as valproate use fell.",
      "RCOG Green-top 68 revision is still a consultation draft (December 2026)."
    ],
    master: {
      heading: "Epilepsy in pregnancy on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Burden",
          "0.3-0.7% of pregnancies; over 90% have a healthy baby"
        ],
        [
          "Course",
          "Two-thirds unchanged; 9-12 seizure-free months before predicts a good course"
        ],
        [
          "Levels",
          "Fall in pregnancy, lamotrigine most"
        ],
        [
          "Safest drugs",
          "Levetiracetam, lamotrigine, oxcarbazepine"
        ],
        [
          "Avoid",
          "Valproate (about 10% malformation, low IQ), topiramate"
        ],
        [
          "Folic acid",
          "5 mg daily before conception to 12 weeks"
        ],
        [
          "Unplanned pregnancy",
          "Do not stop the drug; folic acid; urgent specialist review"
        ],
        [
          "Scans",
          "Dating, anomaly at 18-20 weeks, growth if high risk"
        ],
        [
          "Fit after 20 weeks",
          "Eclampsia until proved otherwise: magnesium sulphate"
        ],
        [
          "Status",
          "Lorazepam 4 mg IV, then levetiracetam 60 mg/kg (max 4.5 g)"
        ],
        [
          "Labour",
          "Drugs on time, epidural, no pethidine, vaginal birth"
        ],
        [
          "After birth",
          "Vitamin K 1 mg to baby, reduce lamotrigine, breastfeed, safety"
        ],
        [
          "Contraception",
          "Copper IUD, LNG-IUS or DMPA with enzyme inducers"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Seizure in a pregnant woman",
        steps: [
          {
            label: "Call for help, left lateral, airway, oxygen",
            detail: "Note the time"
          },
          {
            label: "Glucose, BP, IV line",
            detail: "Treat low glucose"
          },
          {
            label: "After 20 weeks with high BP, protein or no history?",
            detail: "Magnesium sulphate loading dose",
            tone: "decision"
          },
          {
            label: "Known epilepsy, fit over 5 minutes",
            detail: "Lorazepam 4 mg IV, or midazolam 10 mg IM",
            tone: "warn"
          },
          {
            label: "Still fitting",
            detail: "Levetiracetam 60 mg/kg IV, maximum 4.5 g",
            tone: "warn"
          },
          {
            label: "Mother stable",
            detail: "Then check the fetal heart",
            tone: "good"
          },
          {
            label: "First fit, focal signs or postpartum headache",
            detail: "MRI with MR venography or CT"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Care from planning to puerperium",
        steps: [
          {
            label: "Plan",
            detail: "Contraception until the drug is changed"
          },
          {
            label: "Switch valproate",
            detail: "To levetiracetam or lamotrigine, by a specialist",
            tone: "decision"
          },
          {
            label: "Folic acid 5 mg",
            detail: "Before conception to 12 weeks"
          },
          {
            label: "Pregnant",
            detail: "Continue drug, raise dose if levels or control fall"
          },
          {
            label: "18-20 weeks",
            detail: "Detailed anomaly scan"
          },
          {
            label: "Labour",
            detail: "Drugs on time, epidural, avoid pethidine",
            tone: "warn"
          },
          {
            label: "After birth",
            detail: "Vitamin K, reduce lamotrigine over 2-3 weeks, safety",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Eclampsia or epilepsy",
        columns: [
          "Feature",
          "Eclampsia",
          "Epilepsy"
        ],
        rows: [
          [
            "History",
            "None",
            "Known fits, missed doses"
          ],
          [
            "BP",
            "140/90 or more",
            "Normal"
          ],
          [
            "Urine protein",
            "Usually positive",
            "Negative"
          ],
          [
            "Warning",
            "Headache, vision, epigastric pain",
            "Aura or usual trigger"
          ],
          [
            "First drug",
            "Magnesium sulphate",
            "Lorazepam"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Epilepsy affects **0.3-0.7%** of pregnancies.",
            "More than **90%** of these women have a healthy baby.",
            "**Two-thirds** see no change in seizure frequency.",
            "Nine to twelve seizure-free months before conception predicts a good course.",
            "Deaths are mostly **SUDEP** in women who stopped their drugs."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Drug levels fall from vomiting, bigger plasma volume and faster clearance.",
            "**Lamotrigine** falls most, because oestrogen speeds its breakdown.",
            "Total phenytoin looks low as albumin falls; check the **free level**.",
            "The neural tube closes by **day 28** after conception.",
            "Valproate blocks folate and changes gene expression, harming **brain and spine**."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Lowest risk**: levetiracetam, lamotrigine, oxcarbazepine.",
            "**Middle**: carbamazepine, about 5%.",
            "**Highest**: valproate, about **10%**, with lower IQ and autism.",
            "Risk rises with **dose** and number of drugs.",
            "Kerala registry: 10.36% with valproate against 4.96% without."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Ask for seizure type, last fit, missed doses and **folic acid**.",
            "Ask privately about stigma and hidden diagnosis.",
            "Check **BP and urine protein** at every visit.",
            "Look for rash, nystagmus, gum swelling and low mood."
          ]
        },
        {
          title: "Differential diagnosis",
          points: [
            "A fit after 20 weeks is **eclampsia until proved otherwise**.",
            "Postpartum fit with days of headache: **cerebral venous thrombosis**.",
            "Focal fit in India: think **neurocysticercosis** or tuberculoma.",
            "Always check **glucose, sodium and calcium**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "First fit: **MRI**, with venography if postpartum.",
            "CT head is allowed in an emergency.",
            "**Anomaly scan at 18-20 weeks**, with heart and spine views.",
            "Growth scans from 28 weeks on valproate, topiramate or several drugs.",
            "Check drug levels when seizures recur or toxicity is suspected."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **one drug at the lowest effective dose**.",
            "**Change valproate before conception**, with contraception until stable.",
            "**Folic acid 5 mg** daily; the 2024 American guideline accepts 0.4 mg or more.",
            "If already pregnant, **never stop the drug suddenly**.",
            "Refer urgently if she conceives on valproate or topiramate."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Left lateral, airway, oxygen, glucose, BP.",
            "**Magnesium sulphate** if eclampsia is possible.",
            "Known epilepsy: **lorazepam 4 mg IV**, then levetiracetam 60 mg/kg.",
            "Labour: drugs on time, epidural, **no pethidine**.",
            "Epilepsy alone is no reason for caesarean."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Baby: **vitamin K 1 mg IM** and breastfeeding.",
            "**Reduce lamotrigine** over 2-3 weeks after birth.",
            "Change nappies on the floor and never bathe the baby alone.",
            "With enzyme inducers use **copper IUD, LNG-IUS or DMPA**.",
            "Screen for postnatal depression."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**2024 AAN-AES-SMFM** guideline favours lamotrigine, levetiracetam or oxcarbazepine.",
            "**MHRA 2024**: two specialists must agree before valproate under 55 years.",
            "**Topiramate** now needs a Pregnancy Prevention Programme."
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
              "Levetiracetam",
              "500-1500 mg oral twice daily",
              "Throughout",
              "Irritability, low mood"
            ],
            [
              "Lamotrigine",
              "Slow rise to 100-200 mg twice daily",
              "Raise in pregnancy, reduce after birth",
              "Rash"
            ],
            [
              "Carbamazepine",
              "200-600 mg oral twice daily",
              "Throughout",
              "Low sodium, rash, enzyme inducer"
            ],
            [
              "Lorazepam",
              "4 mg IV slowly",
              "Repeat once",
              "Respiratory depression"
            ],
            [
              "Folic acid",
              "5 mg oral daily",
              "Before conception to 12 weeks",
              "Check B12 if at risk"
            ],
            [
              "Vitamin K (baby)",
              "1 mg IM",
              "Once at birth",
              "None important"
            ]
          ]
        },
        {
          heading: "Risk by drug",
          columns: [
            "Drug",
            "Major malformation",
            "Remember"
          ],
          rows: [
            [
              "Levetiracetam",
              "2.5%",
              "Preferred"
            ],
            [
              "Carbamazepine",
              "5.4%",
              "Spina bifida"
            ],
            [
              "Valproate",
              "About 10%",
              "Also low IQ and autism"
            ],
            [
              "Background",
              "2-3%",
              "No drug"
            ]
          ]
        },
        {
          heading: "Cause of a fit",
          columns: [
            "Clue",
            "Think of"
          ],
          rows: [
            [
              "High BP, protein",
              "Eclampsia"
            ],
            [
              "Missed tablets",
              "Epilepsy"
            ],
            [
              "Postpartum headache, papilloedema",
              "Venous thrombosis"
            ],
            [
              "Ring lesion on scan",
              "Neurocysticercosis or tuberculoma"
            ],
            [
              "Repeated vomiting",
              "Low sodium or low glucose"
            ]
          ]
        }
      ],
      remember: [
        "Safest pair: **L and L**, lamotrigine and levetiracetam.",
        "**V for Very bad**: valproate.",
        "Fit after 20 weeks: **BP first**.",
        "Lamotrigine: **up before, down after** birth.",
        "**Never stop suddenly.**",
        "Day 28: the neural tube is already closed.",
        "Folate **5 mg**, vitamin K **1 mg**."
      ]
    }
  },
  "obstetrics-vte-pregnancy": {
    checked: "2026-12",
    updated: [
      "ESC 2025: LMWH first choice; YEARS with adapted D-dimer to reduce CT; catheter treatment for severe PE.",
      "RCOG September 2026 statement: Green-top 37a amended risk tool and doses; new edition due 2027.",
      "Highlow 2022: fixed low-dose LMWH is enough after previous VTE."
    ],
    master: {
      heading: "VTE in pregnancy on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Burden",
          "About 1 in 1,000; 4-5 times in pregnancy, about 20 times after birth"
        ],
        [
          "Mechanism",
          "Virchow: clotting factors up, stasis, vessel injury"
        ],
        [
          "Pattern",
          "Left leg in 85-90%, iliofemoral"
        ],
        [
          "Score times",
          "Booking, admission, labour, after birth"
        ],
        [
          "Score action",
          "4: first trimester; 3: from 28 weeks; postnatal 2: 10 days"
        ],
        [
          "Prophylaxis",
          "Enoxaparin 40 mg SC daily at 50-90 kg"
        ],
        [
          "Suspected VTE",
          "Start treatment-dose LMWH, then scan"
        ],
        [
          "DVT test",
          "Compression duplex; repeat day 3 and 7"
        ],
        [
          "PE test",
          "X-ray, leg scan, YEARS, then CTPA or perfusion scan"
        ],
        [
          "Treatment",
          "Enoxaparin 1 mg/kg SC 12-hourly"
        ],
        [
          "Duration",
          "At least 6 weeks after birth and 3 months in total"
        ],
        [
          "Shock",
          "UFH, alteplase, senior team"
        ],
        [
          "Block timing",
          "12 h after prevention dose, 24 h after treatment dose"
        ],
        [
          "After birth",
          "LMWH or warfarin; no DOAC, no oestrogen pill"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected pulmonary embolism in pregnancy",
        steps: [
          {
            label: "Oxygen, pulse, BP, SpO2",
            detail: "Start treatment-dose LMWH if suspicion is real"
          },
          {
            label: "Systolic BP below 90?",
            detail: "Bedside echo, UFH, alteplase",
            tone: "warn"
          },
          {
            label: "Leg signs?",
            detail: "Duplex first; positive means treat",
            tone: "decision"
          },
          {
            label: "ECG and chest X-ray",
            detail: "Look for another cause"
          },
          {
            label: "YEARS items and D-dimer",
            detail: "DVT signs, haemoptysis, PE most likely",
            tone: "decision"
          },
          {
            label: "None and below 1000, or any and below 500 ng/mL",
            detail: "PE excluded, stop LMWH",
            tone: "good"
          },
          {
            label: "Above the cut-off",
            detail: "CTPA, or perfusion scan if X-ray is normal"
          },
          {
            label: "PE confirmed",
            detail: "LMWH to 6 weeks after birth, at least 3 months",
            tone: "warn"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Prevention by risk",
        steps: [
          {
            label: "Every woman",
            detail: "Fluids, walking, no needless bed rest"
          },
          {
            label: "Admission or illness",
            detail: "Re-score; LMWH while immobile"
          },
          {
            label: "Antenatal score 3",
            detail: "LMWH from 28 weeks",
            tone: "decision"
          },
          {
            label: "Antenatal score 4 or more",
            detail: "LMWH from first trimester",
            tone: "warn"
          },
          {
            label: "Postnatal score 2 or more",
            detail: "LMWH at least 10 days",
            tone: "decision"
          },
          {
            label: "Previous VTE or high-risk thrombophilia",
            detail: "LMWH for 6 weeks after birth",
            tone: "warn"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Anticoagulant by stage",
        root: "Which drug?",
        arms: [
          {
            label: "Pregnancy",
            tone: "good",
            steps: [
              "LMWH first choice",
              "UFH if shocked, eGFR below 30 or birth is near",
              "No warfarin or DOAC"
            ]
          },
          {
            label: "Around birth",
            tone: "decision",
            steps: [
              "Stop 24 h before if treatment dose",
              "Stop 12 h before if prevention dose",
              "Restart after 6-12 h if no bleeding"
            ]
          },
          {
            label: "Breastfeeding",
            tone: "good",
            steps: [
              "LMWH or warfarin, INR 2-3",
              "No DOAC"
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
            "VTE means **DVT or PE**, from conception to 6 weeks after birth.",
            "It affects about **1 in 1,000** pregnancies, in India too.",
            "Risk is **4-5 times** higher in pregnancy and about 20 times after birth.",
            "Most women who die had a risk factor that was missed."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Previous VTE** is the strongest risk factor.",
            "Then **antiphospholipid syndrome**, antithrombin deficiency and major medical illness.",
            "Common ones: age over 35, **BMI 30 or more**, parity 3 or more, smoking.",
            "Birth factors: **caesarean in labour**, PPH over 1 litre, infection.",
            "Early ones: hyperemesis, dehydration and IVF."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**Clotting**: fibrinogen and factor VIII rise, protein S falls.",
            "**Stasis**: the uterus presses pelvic veins and the vena cava.",
            "**Injury**: pelvic veins are damaged at birth.",
            "The **left leg** is affected in 85-90%.",
            "Clots are often iliofemoral, so the calf may look normal."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "Score at **booking, admission, labour and after birth**.",
            "**4 points or more**: LMWH from the first trimester.",
            "**3 points**: LMWH from 28 weeks.",
            "**2 points after birth**: at least 10 days.",
            "Previous VTE: continue **6 weeks** after birth."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "DVT: **one painful swollen leg**, usually left, 2 cm or more larger.",
            "Pelvic clot: groin, buttock or back pain with whole-leg swelling.",
            "PE: **sudden breathlessness**, pleuritic pain, fast pulse, SpO2 below 95%.",
            "Normal pregnancy breathlessness is gradual and mild.",
            "Postpartum headache with a fit: **cerebral venous thrombosis**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "DVT: **compression duplex**; repeat on day 3 and 7 if still suspected.",
            "PE: chest X-ray, ECG and leg scan first.",
            "**YEARS**: safe without CT below 1000 with no item, or below 500 with any.",
            "Then **CTPA or perfusion scan**; the fetal dose is very small.",
            "Never use the ordinary D-dimer cut-off.",
            "Do not test for thrombophilia in the acute stage."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Start LMWH **before** the scan if suspicion is real.",
            "**Enoxaparin 1 mg/kg SC 12-hourly**.",
            "Continue **at least 6 weeks after birth** and 3 months in all.",
            "Prevention: **40 mg SC daily** for 50-90 kg.",
            "No warfarin or DOAC in pregnancy."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Shock from PE: oxygen, **IV heparin and alteplase**.",
            "Pregnancy is not a reason to withhold thrombolysis in collapse.",
            "Stop treatment dose **24 hours** before planned birth.",
            "Spinal: **12 hours** after a prevention dose, 24 after a treatment dose.",
            "Next dose at least **4 hours** after catheter removal."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer the same day, after a first LMWH dose if safe.",
            "**LMWH and warfarin** are safe in breastfeeding.",
            "**No oestrogen** pill, patch or ring afterwards.",
            "Breathless at 3 months: look for chronic pulmonary hypertension.",
            "Next pregnancy: LMWH from the positive test in most women."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**ESC 2025** backs YEARS and early LMWH.",
            "**RCOG 2026** amended its risk tool and doses; new edition due in 2027.",
            "**Highlow 2022**: low-dose LMWH is enough for prevention."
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
              "Enoxaparin (prevention)",
              "40 mg SC daily at 50-90 kg",
              "10 days or 6 weeks after birth",
              "Bleeding; lower dose in renal failure"
            ],
            [
              "Enoxaparin (treatment)",
              "1 mg/kg SC 12-hourly",
              "6 weeks after birth, minimum 3 months",
              "Stop 24 h before birth"
            ],
            [
              "Unfractionated heparin",
              "80 units/kg IV, then 18 units/kg/h",
              "Until stable",
              "Low platelets; protamine reverses"
            ],
            [
              "Warfarin",
              "3-5 mg oral, INR 2-3",
              "From about day 5 after birth",
              "Never for VTE in pregnancy"
            ],
            [
              "Alteplase",
              "10 mg IV, then 90 mg over 2 h",
              "Once",
              "Major bleeding"
            ]
          ]
        },
        {
          heading: "Swollen leg: what is it?",
          columns: [
            "Clue",
            "Think of"
          ],
          rows: [
            [
              "One leg, painful, left",
              "DVT"
            ],
            [
              "Both ankles, evening, painless",
              "Normal oedema"
            ],
            [
              "Face and hands, high BP",
              "Pre-eclampsia"
            ],
            [
              "Fever, hot red edge",
              "Cellulitis"
            ],
            [
              "Tender cord",
              "Superficial phlebitis"
            ]
          ]
        },
        {
          heading: "Timing rules",
          columns: [
            "Situation",
            "Wait"
          ],
          rows: [
            [
              "Spinal after prevention dose",
              "12 hours"
            ],
            [
              "Spinal after treatment dose",
              "24 hours"
            ],
            [
              "LMWH after catheter removal",
              "4 hours"
            ],
            [
              "Warfarin after birth",
              "About 5 days"
            ]
          ]
        }
      ],
      remember: [
        "**Left, iliofemoral, puerperium**: three words for pregnancy VTE.",
        "**4-3-2**: first trimester, 28 weeks, after birth.",
        "**1000 or 500**: YEARS cut-offs.",
        "**12-24-4**: block and heparin hours.",
        "Treat first, scan next.",
        "Aspirin is not a substitute for LMWH.",
        "Warfarin is for the breast, not the womb."
      ]
    }
  },
  "obstetrics-respectful-maternity-care": {
    checked: "2026-12",
    updated: [
      "WHO Compendium on respectful maternal and newborn care (August 2025): first global implementation guide."
    ],
    master: {
      heading: "Respectful maternity care on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Dignity, privacy, confidentiality, no harm, informed choice, continuous support"
        ],
        [
          "Burden",
          "About 40% abused in a WHO four-country study; Indian studies 21-100%"
        ],
        [
          "Seven categories",
          "Physical, consent, confidentiality, dignity, discrimination, abandonment, detention"
        ],
        [
          "Causes",
          "System, provider and social"
        ],
        [
          "Physiology",
          "Fear raises adrenaline and weakens contractions; support favours oxytocin"
        ],
        [
          "Companion",
          "Person she chooses; non-clinical; India since 2016"
        ],
        [
          "Evidence",
          "Caesarean RR 0.75; vaginal birth RR 1.08; labour 0.69 h shorter"
        ],
        [
          "Labour room",
          "Greet, consent, cover, position, fluids, pain relief"
        ],
        [
          "Never",
          "Fundal pressure, routine episiotomy, shouting, detention"
        ],
        [
          "Emergency",
          "One person talks; brief consent; debrief in 24-48 h"
        ],
        [
          "India",
          "LaQshya, SUMAN, JSSK, Dakshata, midwifery initiative"
        ],
        [
          "Audit",
          "Exit interview, companion rate, PDSA cycle"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Consent for a vaginal examination",
        steps: [
          {
            label: "Greet and introduce",
            detail: "Use her name"
          },
          {
            label: "Explain why",
            detail: "\"I want to see how labour is going\""
          },
          {
            label: "Ask permission",
            detail: "Say she can stop you at any time",
            tone: "decision"
          },
          {
            label: "She says no",
            detail: "Respect it, ask why, offer later",
            tone: "warn"
          },
          {
            label: "She agrees",
            detail: "Curtain, companion, cover, clean gloves"
          },
          {
            label: "Examine once, gently",
            detail: "Pause during a contraction"
          },
          {
            label: "Cover and explain the finding",
            detail: "Record it and thank her",
            tone: "good"
          }
        ]
      },
      {
        kind: "cycle",
        heading: "PDSA cycle to raise the companion rate",
        steps: [
          {
            label: "Plan",
            detail: "Baseline rate and reasons for refusal"
          },
          {
            label: "Do",
            detail: "Curtains, badge, one-page rule sheet"
          },
          {
            label: "Study",
            detail: "Weekly rate and exit interviews",
            tone: "decision"
          },
          {
            label: "Act",
            detail: "Keep what works, spread to all shifts",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Companion: do and do not",
        columns: [
          "Area",
          "Does",
          "Does not"
        ],
        rows: [
          [
            "Support",
            "Encourages, holds hand, massages",
            "Scolds or frightens"
          ],
          [
            "Movement",
            "Helps her walk and change position",
            "Forces her to lie flat"
          ],
          [
            "Care",
            "Offers fluids, calls staff",
            "Gives drugs or changes the drip"
          ],
          [
            "Birth",
            "Stays at her head or side",
            "Presses on the abdomen"
          ],
          [
            "Others",
            "Respects privacy",
            "Films or handles other women"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "RMC keeps **dignity, privacy and confidentiality**.",
            "It gives **freedom from harm**, informed choice and continuous support.",
            "It is a right and a **quality standard**, not a favour.",
            "About **40%** of women in a WHO four-country study faced abuse.",
            "Indian studies vary from about 21% to 100%."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**System**: crowding, few staff, no curtains, no complaint route.",
            "**Provider**: hierarchy, burnout and learned habit.",
            "**Society**: gender, caste, poverty and stigma.",
            "At higher risk: adolescents, unmarried, HIV-positive, disabled or migrant women."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Fear raises **adrenaline**, which weakens contractions and cuts uterine blood flow.",
            "Calm and privacy help **oxytocin** and endorphins.",
            "Upright and side positions avoid pressing on the vena cava.",
            "A traumatic birth can cause **PTSD**, depression and avoidance of care."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "Bowser and Hill give **seven categories**.",
            "They are physical abuse, no consent, no confidentiality and no dignity.",
            "The others are **discrimination, abandonment and detention**.",
            "Bohren's 2015 list adds sexual abuse, poor rapport and **system failures**.",
            "Overuse of procedures is also mistreatment."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Greet, introduce, explain, ask, cover.**",
            "Vaginal examination about every **4 hours**, with consent each time.",
            "Let her choose position, walk, drink and eat lightly if low risk.",
            "Offer **pain relief** early; always numb before stitching.",
            "**No fundal pressure** and no routine episiotomy.",
            "Baby skin-to-skin, first feed within **1 hour**."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "A **birth companion** is the person the woman chooses.",
            "India has allowed companions in public facilities since **2016**.",
            "She supports, massages, gives fluids and calls for help.",
            "She does **no clinical work**.",
            "Benefits: **caesarean down by a quarter**, labour about 40 minutes shorter.",
            "Prepare the companion in the third trimester."
          ]
        },
        {
          title: "Special groups",
          points: [
            "HIV: standard precautions for all, and **no disclosure**.",
            "Adolescents: privacy, no moral comments, know POCSO duties.",
            "Disability: speak to **her**, not the attendant.",
            "Violence survivors: ask permission at every step.",
            "Stillbirth: a bed away from newborns."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "One person talks to her while others work.",
            "**Brief verbal consent** is valid in an emergency.",
            "If she cannot consent, act in her best interests and record it.",
            "**Debrief** within 24-48 hours and again at 6 weeks."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "**LaQshya**: private space, companion, certification at 70% score.",
            "**SUMAN**: assured dignified care, zero denial.",
            "**JSSK**: free care, so no detention for bills.",
            "Audit with **exit interviews** and the companion rate.",
            "If you see abuse: stop it, comfort her, record and report."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**WHO Compendium, August 2025** gives steps for putting RMC into practice.",
            "It now covers **newborn** care as well.",
            "Mother and baby stay together unless there is a medical need."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs for pain relief",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Epidural",
              "Low-dose bupivacaine with fentanyl",
              "Through labour",
              "Hypotension; avoid in clotting disorder"
            ],
            [
              "Fentanyl",
              "50-100 microgram IV",
              "Hourly if needed",
              "Breathing depression"
            ],
            [
              "Pethidine",
              "50-100 mg IM",
              "4-6 hourly",
              "Newborn depression; avoid in epilepsy"
            ],
            [
              "Lignocaine 1%",
              "10-20 mL local",
              "Before cut or repair",
              "Maximum 3 mg/kg; aspirate first"
            ],
            [
              "Ibuprofen",
              "400 mg oral 8-hourly",
              "3-5 days after birth",
              "Ulcer, kidney disease"
            ]
          ]
        },
        {
          heading: "Seven categories",
          columns: [
            "Category",
            "Example"
          ],
          rows: [
            [
              "Physical abuse",
              "Slapping"
            ],
            [
              "Non-consented care",
              "Episiotomy without asking"
            ],
            [
              "Non-confidential care",
              "HIV status called out"
            ],
            [
              "Non-dignified care",
              "Shouting"
            ],
            [
              "Discrimination",
              "Delay because of caste"
            ],
            [
              "Abandonment",
              "Left alone in second stage"
            ],
            [
              "Detention",
              "Held for bills"
            ]
          ]
        },
        {
          heading: "Evidence for support in labour",
          columns: [
            "Outcome",
            "Result"
          ],
          rows: [
            [
              "Caesarean",
              "Relative risk 0.75"
            ],
            [
              "Spontaneous vaginal birth",
              "Relative risk 1.08"
            ],
            [
              "Labour",
              "0.69 hours shorter"
            ],
            [
              "Harm",
              "None found"
            ]
          ]
        }
      ],
      remember: [
        "**Dignity, privacy, choice, safety, support.**",
        "The best companion is **her choice**.",
        "Greet, explain, ask, cover, examine, explain again.",
        "Consent includes the right to **say no**.",
        "Companion: **0.75** for caesarean.",
        "Fix the **system and the behaviour**.",
        "Shouting is not a method of delivery."
      ]
    }
  },
};

export default revision;
