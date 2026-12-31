import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// <respiratory-pulse-oximetry-peak-flow>
"respiratory-pulse-oximetry-peak-flow": {
  checked: "2026-12",
  updated: [
    "EXAKT, BMJ 2026: common fingertip oximeters overread in darker skin",
    "FDA draft guidance, January 2025: testing across skin tones proposed",
    "NICE/BTS/SIGN 2024: PEF variability cut-off 20% or more"
  ],
  master: {
    heading: "Pulse oximetry, peak flow and walk test in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "SpO2 estimates SaO2; PEF is maximum forced expiratory flow; 6MWD is self-paced walking distance"
      ],
      [
        "Principle",
        "Red 660 nm and infrared 940 nm, pulsatile signal only"
      ],
      [
        "SpO2 technique",
        "Rest, warm finger, waveform, matching pulse, steady value, note oxygen flow"
      ],
      [
        "False high",
        "Carbon monoxide, darker skin"
      ],
      [
        "Low or absent",
        "Cold, shock, motion, varnish; methaemoglobin near 85%"
      ],
      [
        "SpO2 targets",
        "94-98%; 88-92% with hypercapnia risk"
      ],
      [
        "SpO2 action",
        "Below 94% review; below 92% urgent; below 90% oxygen and transfer"
      ],
      [
        "PEF technique",
        "Upright, zero, full breath, seal, fast blow, best of three"
      ],
      [
        "PEF variability",
        "(High - low)/mean x 100, averaged over 2 weeks"
      ],
      [
        "Variability cut-offs",
        "GINA over 10% adult and 13% child; UK 20%"
      ],
      [
        "PEF in attack",
        "33-50% severe; below 33% life-threatening"
      ],
      [
        "6MWT",
        "30 m track, continuous SpO2, best of two, 30 m important change"
      ],
      [
        "Stop 6MWT",
        "Chest pain, staggering, SpO2 below 80%"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "A low or odd SpO2 reading",
      steps: [
        {
          label: "Look at the patient first",
          detail: "Drowsy, exhausted or blue: oxygen and help now",
          tone: "warn"
        },
        {
          label: "Check waveform and pulse match",
          detail: "Warm hand, new finger, ear, second device"
        },
        {
          label: "Is the reading true?",
          detail: "Think CO, methaemoglobin, skin tone, shock",
          tone: "decision"
        },
        {
          label: "Below 90%: oxygen and transfer",
          detail: "Target 94-98%, or 88-92% if hypercapnia risk",
          tone: "warn"
        },
        {
          label: "90-93%: urgent assessment and ABG",
          detail: "Chest X-ray, find the cause"
        },
        {
          label: "94% or more but breathless",
          detail: "Sit-to-stand test, haemoglobin, PEF, ECG",
          tone: "good"
        }
      ]
    },
    {
      kind: "flow",
      heading: "PEF diary for suspected asthma",
      steps: [
        {
          label: "Teach technique",
          detail: "Best of 3, two within 40 L/min"
        },
        {
          label: "Morning and evening for 2 weeks",
          detail: "Same meter, before bronchodilator"
        },
        {
          label: "Daily (high - low)/mean x 100",
          detail: "Average all days"
        },
        {
          label: "What is the average?",
          tone: "decision"
        },
        {
          label: "20% or more: supports asthma strongly",
          detail: "Start ICS-containing treatment, arrange spirometry",
          tone: "good"
        },
        {
          label: "10-20%: supportive by GINA",
          detail: "Spirometry or repeat when symptomatic"
        },
        {
          label: "Under 10%: not proved",
          detail: "Does not exclude asthma if tested when well",
          tone: "warn"
        }
      ]
    },
    {
      kind: "compare",
      heading: "SpO2 or PEF: which test tells what",
      columns: [
        "Question",
        "SpO2",
        "PEF"
      ],
      rows: [
        [
          "Measures",
          "Oxygen saturation",
          "Large-airway flow"
        ],
        [
          "Needs effort",
          "No",
          "Yes"
        ],
        [
          "Asthma attack",
          "Falls late",
          "Falls early"
        ],
        [
          "COPD",
          "Guides oxygen",
          "Poor guide"
        ],
        [
          "Main trap",
          "Normal in CO poisoning and hypercapnia",
          "Poor effort"
        ],
        [
          "Red value",
          "Below 90%",
          "Below 33% of best"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**SpO2** estimates arterial oxygen saturation from red and infrared light.",
          "**PEF** is the fastest flow in a forced breath out from full inspiration.",
          "**6MWT** measures functional capacity, not the cause of breathlessness.",
          "Diagnosis of COPD still needs **spirometry**."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "The oximeter reads only the **pulsatile** signal, so weak pulse means weak reading.",
          "**SpO2 90% equals PaO2 about 60 mmHg**; below this, saturation falls steeply.",
          "It cannot detect a high **PaCO2**, acidosis or anaemia.",
          "Readings **below 70%** are unreliable."
        ]
      },
      {
        title: "Examination",
        points: [
          "Rest 5 minutes, warm finger, no varnish, steady waveform, then read at **30-60 seconds**.",
          "Always write **room air or oxygen flow** and respiratory rate.",
          "PEF: upright, zero, full breath, tight lips, fast blow, **best of three**.",
          "Best two PEF values should be within **40 L/min**.",
          "Tongue or cheek spitting gives a **falsely high** PEF."
        ]
      },
      {
        title: "Differential diagnosis",
        points: [
          "**Carbon monoxide** gives a falsely normal SpO2.",
          "**Methaemoglobin** gives a fixed reading near 85%.",
          "**Darker skin** often makes SpO2 read too high.",
          "Cold, shock and movement give **absent or low** readings.",
          "Normal SpO2 with severe breathlessness: think **acidosis, anaemia, asthma**."
        ]
      },
      {
        title: "Investigations",
        points: [
          "PEF variability is **(highest - lowest) divided by mean**, averaged over 2 weeks.",
          "GINA cut-off is **over 10%** in adults and **13%** in children.",
          "The UK guideline uses **20% or more**.",
          "A PEF rise of **20%** after salbutamol supports asthma.",
          "**One-minute sit-to-stand** finds exertional desaturation; a fall of 3-4 points is abnormal."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Oxygen target is **94-98%** for most acutely ill adults.",
          "Use **88-92%** in severe COPD or other hypercapnia risk.",
          "**Below 90%** on room air: give oxygen and transfer.",
          "In suspected CO poisoning give **highest oxygen** whatever the SpO2."
        ]
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "PEF **33-50%** of best is acute severe asthma.",
          "PEF **below 33%** or SpO2 below 92% is life-threatening.",
          "**Too breathless to blow** means treat first.",
          "Take an **ABG** if drowsy, on rising oxygen, or the reading is doubtful."
        ]
      },
      {
        title: "Special groups",
        points: [
          "At **Leh**, SpO2 around 90% can be normal for a newcomer.",
          "In **neuromuscular weakness** follow vital capacity because SpO2 falls late.",
          "Children **under 5** cannot do PEF reliably.",
          "In **pregnancy** keep SpO2 94% or more."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "6MWT needs a **30 m** track, standard words and continuous SpO2.",
          "Do **two walks** at baseline and use the better one.",
          "**30 m** is the minimal important difference.",
          "Stop for chest pain, staggering or **SpO2 below 80%**."
        ]
      },
      {
        title: "Latest updates",
        points: [
          "**EXAKT 2026**: devices read 0.6-1.5 points higher in darker skin.",
          "**FDA 2025 draft** proposes testing across skin tones.",
          "No fixed skin-colour correction is valid; use **trend and ABG**."
        ]
      }
    ],
    tables: [
      {
        heading: "Drugs and oxygen",
        columns: [
          "Drug",
          "Dose and route",
          "Duration",
          "Key side effects / cautions"
        ],
        rows: [
          [
            "Salbutamol test",
            "200-400 mcg by spacer",
            "Repeat PEF at 10-15 minutes",
            "Tremor, tachycardia"
          ],
          [
            "Oxygen, usual target",
            "Prongs 2-6 L/min or mask 5-10 L/min",
            "To SpO2 94-98%",
            "No smoking or flames"
          ],
          [
            "Oxygen, hypercapnia risk",
            "Venturi 24-28%",
            "To SpO2 88-92%",
            "Repeat ABG at 30-60 minutes"
          ],
          [
            "Methylene blue",
            "1-2 mg/kg IV over 5 minutes",
            "Single dose, may repeat",
            "Avoid in G6PD deficiency"
          ]
        ]
      },
      {
        heading: "SpO2 errors",
        columns: [
          "Cause",
          "Reading",
          "Action"
        ],
        rows: [
          [
            "Carbon monoxide",
            "Normal or high",
            "Co-oximetry, high-flow oxygen"
          ],
          [
            "Methaemoglobin",
            "About 85%",
            "Co-oximetry"
          ],
          [
            "Darker skin",
            "Often high",
            "Early ABG"
          ],
          [
            "Cold or shock",
            "Low or absent",
            "Warm, ear probe"
          ],
          [
            "Movement",
            "Unstable",
            "Hold still"
          ]
        ]
      },
      {
        heading: "Cut-offs to remember",
        columns: [
          "Test",
          "Value",
          "Meaning"
        ],
        rows: [
          [
            "SpO2",
            "Below 90%",
            "Oxygen and transfer"
          ],
          [
            "Exertion",
            "Fall of 3-4 points",
            "Refer"
          ],
          [
            "PEF variability",
            "Over 10% or 20%",
            "GINA or UK support for asthma"
          ],
          [
            "PEF",
            "Below 33%",
            "Life-threatening"
          ],
          [
            "6MWD",
            "30 m change",
            "Clinically important"
          ]
        ]
      }
    ],
    remember: [
      "**No wave, no save**: do not record without a waveform.",
      "**60 and 90**: PaO2 60 is SpO2 90.",
      "**CO fools, met sticks at 85.**",
      "**Best of three for PEF; best of two for 6MWT.**",
      "**10-13-20** for PEF variability.",
      "**30 and 30**: track length and important change.",
      "Treat the **patient, not the finger**."
    ]
  }
},
// </respiratory-pulse-oximetry-peak-flow>
// <respiratory-aqi-advice-lung-disease>
"respiratory-aqi-advice-lung-disease": {
  checked: "2026-12",
  updated: [
    "MoHFW/NPCCHH 2025: updated health advisory and chest clinic guidance note",
    "CPCB AQI bands: no change found at December 2026 check"
  ],
  master: {
    heading: "Bad-air-day advice in one table",
    columns: [
      "Heading",
      "What to write"
    ],
    rows: [
      [
        "Definition",
        "AQI 0-500, six bands, worst of eight pollutants"
      ],
      [
        "Bands",
        "50, 100, 200, 300, 400, 500"
      ],
      [
        "Vulnerable",
        "Under 5, older adults, pregnancy, lung or heart disease, outdoor workers, poor households"
      ],
      [
        "Harm",
        "PM2.5 reaches alveoli; oxidative stress, attacks, infarction, stroke"
      ],
      [
        "Assess",
        "Symptoms, reliever use, SpO2, PEF, ECG if chest pain"
      ],
      [
        "Exposure",
        "Time, place, windows, no indoor smoke"
      ],
      [
        "Exercise",
        "Move indoors: sensitive above 200, everyone above 300"
      ],
      [
        "Mask",
        "Sealed N95 for unavoidable exposure; not for gases"
      ],
      [
        "Purifier",
        "HEPA, CADR 5 x room volume, no ozone"
      ],
      [
        "Medicines",
        "Continue controller; step up for symptoms, not AQI"
      ],
      [
        "COPD attack",
        "Prednisolone 40 mg for 5 days; antibiotic if purulent"
      ],
      [
        "Admit",
        "SpO2 below 92%, drowsy, PEF below 50%, chest pain"
      ],
      [
        "Before season",
        "Technique, stock, vaccines, written plan"
      ]
    ]
  },
  flows: [
    {
      kind: "flow",
      heading: "Patient with symptoms on a bad-air day",
      steps: [
        {
          label: "Check danger signs",
          detail: "SpO2, respiratory rate, speech, alertness, chest pain"
        },
        {
          label: "Any danger sign?",
          tone: "decision"
        },
        {
          label: "Yes: oxygen, bronchodilator, ECG, transfer",
          detail: "Target 94-98%, or 88-92% in hypercapnia risk",
          tone: "warn"
        },
        {
          label: "No: is it only the smog?",
          detail: "Cough 2 weeks or more: TB test. Fever or focal signs: X-ray",
          tone: "decision"
        },
        {
          label: "Asthma or COPD worse: follow written plan",
          detail: "ICS-formoterol or salbutamol; steroid if a true attack"
        },
        {
          label: "Irritation only: reduce exposure",
          detail: "Saline nasal rinse, eye lubricant, no antibiotics",
          tone: "good"
        },
        {
          label: "Review in 2-7 days",
          detail: "Technique, stock, home smoke"
        }
      ]
    },
    {
      kind: "ladder",
      heading: "Protection ladder by AQI",
      steps: [
        {
          label: "0-100: usual activity",
          detail: "Regular medicines, no indoor smoke",
          tone: "good"
        },
        {
          label: "101-200: sensitive patients ease off",
          detail: "Shorter, lighter outdoor effort"
        },
        {
          label: "201-300: sensitive patients exercise indoors",
          detail: "N95 if travel is unavoidable",
          tone: "decision"
        },
        {
          label: "301-400: everyone exercises indoors",
          detail: "Clean room, purifier on, reliever ready",
          tone: "warn"
        },
        {
          label: "401-500: stay in, light activity",
          detail: "Daily symptom check, phone high-risk patients",
          tone: "warn"
        }
      ]
    },
    {
      kind: "compare",
      heading: "Mask or purifier?",
      columns: [
        "Point",
        "N95 mask",
        "HEPA purifier"
      ],
      rows: [
        [
          "Use",
          "Outdoors, unavoidable travel",
          "Bedroom, long hours"
        ],
        [
          "Works only if",
          "Sealed on the face",
          "Room closed, right CADR, kept on"
        ],
        [
          "Removes gases",
          "No",
          "No, unless carbon filter"
        ],
        [
          "Main problem",
          "Discomfort, poor fit",
          "Cost, filters"
        ],
        [
          "Evidence",
          "Very uncertain for outcomes",
          "Lowers PM2.5; symptoms improve less clearly"
        ]
      ]
    }
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**AQI** runs from 0 to 500 in six bands; the worst pollutant decides it.",
          "**Poor starts above 200**, very poor above 300, severe above 400.",
          "Official AQI is a **24-hour average**, so check hourly PM2.5 after sudden smoke.",
          "The **US AQI** shows a higher number for the same air."
        ]
      },
      {
        title: "Causes and risk factors",
        points: [
          "Winter **temperature inversion** traps smoke near the ground.",
          "High-risk people: **under 5, elderly, pregnant, lung or heart disease, outdoor workers**.",
          "Recent attack, home oxygen or FEV1 below 50% means **highest risk**.",
          "Indoor **coils, incense and tobacco** add to the dose."
        ]
      },
      {
        title: "Pathophysiology",
        points: [
          "**PM2.5** reaches alveoli and causes oxidative stress and inflammation.",
          "It also raises risk of **heart attack, arrhythmia and stroke**.",
          "**Inhaled dose** is level times breathing times duration.",
          "Attacks may rise for **1-5 days** after exposure."
        ]
      },
      {
        title: "Clinical features",
        points: [
          "Irritation gives **burning eyes, sore throat and dry cough** with normal signs.",
          "Ask about night waking, **reliever count** and missed controller doses.",
          "**Chest pain or orthopnoea** points to the heart."
        ]
      },
      {
        title: "Differential diagnosis",
        points: [
          "**Cough of 2 weeks or more** needs TB testing.",
          "**Fever with focal crackles** suggests pneumonia.",
          "**Several people with headache** in a closed room suggests carbon monoxide.",
          "Winter breathlessness with oedema may be **heart failure**."
        ]
      },
      {
        title: "Treatment - first line",
        points: [
          "Move exercise **indoors above 200** for sensitive patients and above 300 for everyone.",
          "Avoid **dawn and late evening** outdoors in winter.",
          "Stop indoor burning, wet mop, and ventilate while cooking.",
          "Use a sealed **N95** for unavoidable travel; cloth is poor.",
          "Purifier: **true HEPA, CADR 5 times room volume**, no ozone."
        ]
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Continue the controller** daily; never stop ICS in smog season.",
          "Step up for **symptoms or PEF fall**, not for AQI alone.",
          "Adults seek care after more than **12 ICS-formoterol inhalations in 24 hours**.",
          "COPD exacerbation: **prednisolone 40 mg for 5 days**."
        ]
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Admit for **SpO2 below 92%**, drowsiness, PEF below 50% or chest pain.",
          "Give salbutamol with **ipratropium 0.5 mg** by nebuliser in severe attacks.",
          "Use **88-92%** oxygen target in COPD with hypercapnia risk.",
          "**NIV** if pH is 7.35 or less with high PaCO2."
        ]
      },
      {
        title: "Special groups",
        points: [
          "**Pregnancy**: continue inhalers and avoid kitchen smoke.",
          "**Children**: indoor play and sports above AQI 200; no mask under 2 years.",
          "**Outdoor workers**: change hours, rotate, use a fitted respirator.",
          "**Low income**: start with free steps."
        ]
      },
      {
        title: "Referral and follow-up",
        points: [
          "Review **before the season**: technique, stock, vaccines and written plan.",
          "Review **2-7 days** after any attack.",
          "**Chest clinics** are advised by the national programme in 2025.",
          "Refer repeated attacks or unexplained low SpO2."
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
            "Budesonide-formoterol 200/6",
            "1 inhalation as needed plus usual",
            "Until settled",
            "Over 12 in 24 hours: seek care"
          ],
          [
            "Salbutamol",
            "2-4 puffs by spacer",
            "4-6 hourly as needed",
            "Never alone in asthma"
          ],
          [
            "Prednisolone, asthma",
            "40-50 mg oral",
            "5-7 days",
            "High sugar"
          ],
          [
            "Prednisolone, COPD",
            "40 mg oral",
            "5 days",
            "High sugar"
          ],
          [
            "Amoxicillin-clavulanate",
            "625 mg oral three times daily",
            "5 days",
            "Only if purulent sputum"
          ]
        ]
      },
      {
        heading: "AQI and action",
        columns: [
          "AQI",
          "Band",
          "Sensitive patient"
        ],
        rows: [
          [
            "0-100",
            "Good or satisfactory",
            "Usual activity"
          ],
          [
            "101-200",
            "Moderate",
            "Lighter outdoor effort"
          ],
          [
            "201-300",
            "Poor",
            "Exercise indoors"
          ],
          [
            "301-400",
            "Very poor",
            "Cleaner room, plan ready"
          ],
          [
            "401-500",
            "Severe",
            "Stay in, light activity"
          ]
        ]
      },
      {
        heading: "Belief or fact",
        columns: [
          "Belief",
          "Fact"
        ],
        rows: [
          [
            "Cloth mask is enough",
            "It filters PM2.5 poorly"
          ],
          [
            "Jaggery cleans lungs",
            "No good evidence"
          ],
          [
            "Steam treats smog cough",
            "No cure; risk of burns"
          ],
          [
            "Plants purify a room",
            "Effect is too small"
          ],
          [
            "Double steroid on bad days",
            "Only for symptoms, by the plan"
          ]
        ]
      }
    ],
    remember: [
      "**AIR**: Avoid exertion, Indoor clean air, Regular medicines.",
      "**2-3-4**: poor, very poor, severe start after 200, 300, 400.",
      "**Five times the room** gives the purifier CADR.",
      "**N95 for particles, nothing for gases.**",
      "**Winter dawn is not fresh air.**",
      "**Symptoms trigger steroids, not the app.**",
      "**Two weeks of cough: test for TB.**"
    ]
  }
},
// </respiratory-aqi-advice-lung-disease>
};

export default revision;
