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
};

export default revision;
