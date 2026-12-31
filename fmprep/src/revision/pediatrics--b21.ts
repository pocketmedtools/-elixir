import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// BEGIN pediatrics-hfmd-child
  "pediatrics-hfmd-child": {
    checked: "2026-12",
    updated: [
      "UKHSA exclusion table (2026): no exclusion for a well child with HFMD or slapped cheek",
      "CV-A6 now a leading cause in many regions: widespread rash and nail shedding (scoping review 2026)"
    ],
    master: {
      heading: "HFMD and toddler exanthems on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Enterovirus syndrome: fever, painful mouth ulcers, vesicles on hands, feet and buttocks"
        ],
        [
          "Agents",
          "CV-A16, CV-A6 (atypical), EV-A71 (severe); roseola HHV-6B/7; fifth disease parvovirus B19"
        ],
        [
          "Spread",
          "Faeco-oral, droplet, blister fluid; incubation 3-6 days; stool shedding for weeks"
        ],
        [
          "Diagnosis",
          "Clinical; PCR of throat, vesicle or stool only in severe disease or outbreaks"
        ],
        [
          "Home care",
          "Paracetamol 15 mg/kg every 6 hours before feeds, cool bland food, sips, ORS"
        ],
        [
          "Avoid",
          "Antibiotics, aciclovir, steroids, aspirin, viscous lignocaine in toddlers"
        ],
        [
          "Danger signs",
          "Jerks, lethargy, ataxia, tachycardia without fever, mottling, breathlessness, no urine"
        ],
        [
          "Severe EV-A71",
          "Paediatric ICU, no repeated boluses, early ventilation, milrinone, IVIG by specialist"
        ],
        [
          "Roseola",
          "High fever 3-5 days, then rash as fever falls; febrile seizure"
        ],
        [
          "Fifth disease",
          "Slapped cheek, lacy rash; aplastic crisis; hydrops if infected before 20 weeks"
        ],
        [
          "School",
          "Home while febrile or unwell; roseola and fifth disease return when well"
        ],
        [
          "Prevention",
          "Soap and water, clean toys, no shared utensils, tell pregnant staff"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Toddler with fever, mouth ulcers and spots",
        steps: [
          {
            label: "Look at mouth, palms, soles and buttocks",
            detail: "Ulcers with peripheral vesicles and spared gums suggest HFMD"
          },
          {
            label: "Any neurological or autonomic sign?",
            detail: "Jerks, lethargy, ataxia, weakness, fast pulse without fever, mottling",
            tone: "decision"
          },
          {
            label: "Yes: transfer to paediatric ICU",
            detail: "Avoid fluid boluses; check glucose; support breathing",
            tone: "warn"
          },
          {
            label: "No: can the child drink and pass urine?",
            detail: "No urine for 6-8 hours suggests dehydration",
            tone: "decision"
          },
          {
            label: "Cannot drink: admit",
            detail: "ORS 75 mL/kg over 4 hours, nasogastric tube if needed",
            tone: "warn"
          },
          {
            label: "Drinking well: home care",
            detail: "Paracetamol 15 mg/kg every 6 hours, cool fluids, review in 24-48 hours",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "HFMD management ladder",
        steps: [
          {
            label: "Home comfort",
            detail: "Paracetamol 30 minutes before feeds, cool bland food, breastfeeding",
            tone: "good"
          },
          {
            label: "Closer review",
            detail: "Under 1 year, poor feeding or fever: see again in 24-48 hours"
          },
          {
            label: "Ward",
            detail: "Nasogastric ORS, glucose check, pulse and BP chart",
            tone: "decision"
          },
          {
            label: "ICU for EV-A71 stage 2-3",
            detail: "Hourly signs, careful fluids, ventilation, milrinone 0.25-0.75 microgram/kg/min, IVIG",
            tone: "warn"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Three rashes to separate at the bedside",
        columns: [
          "Point",
          "Roseola",
          "Measles",
          "Fifth disease"
        ],
        rows: [
          [
            "Rash and fever",
            "Rash as fever falls",
            "Rash at peak of fever",
            "Little or no fever"
          ],
          [
            "Child looks",
            "Well",
            "Ill, red eyes, cough",
            "Well"
          ],
          [
            "Mouth",
            "Nagayama spots",
            "Koplik spots",
            "Normal"
          ],
          [
            "Rash start",
            "Trunk",
            "Behind ears, hairline",
            "Cheeks"
          ],
          [
            "Key risk",
            "Febrile seizure",
            "Pneumonia, blindness",
            "Aplastic crisis, hydrops"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**HFMD** is an enterovirus illness with fever, painful mouth ulcers and vesicles on hands, feet and buttocks.",
            "Most children are **under 5 years** and recover in **7-10 days**.",
            "In India **CV-A16** is commonest; **CV-A6** causes atypical rash; **EV-A71** causes severe disease.",
            "HFMD is **not a mandatory notifiable disease** in India, but report clusters and deaths.",
            "**Roseola** is HHV-6B or HHV-7. **Fifth disease** is parvovirus B19."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "Spread is **faeco-oral**, by droplets, saliva and blister fluid. Incubation is 3-6 days.",
            "Stool shedding lasts **weeks**, so hand washing matters more than long exclusion.",
            "Risks for severe disease: **EV-A71**, age under 3, fever over 3 days, lethargy and vomiting.",
            "Immunity is serotype-specific, so **second attacks** happen."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "The virus multiplies in tonsils and gut, enters blood and seeds skin and mucosa.",
            "Vesicles are **intraepidermal**, so they heal without scars.",
            "**EV-A71** damages the brainstem and releases a surge of catecholamines.",
            "This causes tachycardia, hypertension and **neurogenic pulmonary oedema**.",
            "**Parvovirus** stops red cell production for about a week, which matters in haemolytic anaemia."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "HFMD: low fever, drooling, refusal to feed, then **oval vesicles on palms and soles**.",
            "CV-A6: large blisters on face and limbs, then **nail shedding** after 1-2 months.",
            "Roseola: age 6-24 months, 3-5 days of high fever, then rash **as fever falls**.",
            "Fifth disease: **slapped cheeks**, then a lacy rash that returns with heat or sun.",
            "Herpangina: ulcers only on the **soft palate and tonsillar pillars**, with no rash."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Typical cases need **no tests**.",
            "Check **glucose** in a drowsy or non-feeding child.",
            "**Enterovirus PCR** of throat, vesicle or stool is for severe disease and outbreaks.",
            "MRI in EV-A71 shows changes in the **dorsal brainstem**.",
            "Aplastic crisis: falling haemoglobin with **reticulocytes under 1%**."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Paracetamol 15 mg/kg** every 6 hours, given 30 minutes before feeds.",
            "Offer cool, bland foods and 5-10 mL of fluid every few minutes.",
            "Continue breastfeeding and give **ORS** if intake falls.",
            "**Avoid** antibiotics, aciclovir, steroids and aspirin.",
            "**No viscous lignocaine** in toddlers: risk of seizures and arrhythmia."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for dehydration, neurological signs, fast pulse, breathlessness, or fever under 3 months of age.",
            "Give **ORS 75 mL/kg over 4 hours**, by nasogastric tube if needed.",
            "EV-A71 with autonomic signs goes to a **paediatric ICU**.",
            "Avoid repeated fluid boluses and **ventilate early**.",
            "Milrinone and IVIG are **specialist** treatments."
          ]
        },
        {
          title: "Special groups",
          points: [
            "Pregnant contact of fifth disease: test **B19 IgG and IgM**.",
            "B19 infection **before 20 weeks** can cause fetal anaemia and hydrops.",
            "Thalassaemia or sickle cell disease: check haemoglobin and reticulocytes in all exposed siblings.",
            "**Aplastic crisis** needs slow transfusion, usually 5-10 mL/kg.",
            "Eczema with painful punched-out erosions: give **aciclovir** and refer."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Jerks at sleep onset**, lethargy, ataxia or limb weakness.",
            "**Fast pulse without fever**, sweating or mottled skin.",
            "Fast breathing or frothy secretions.",
            "**No urine for 6-8 hours** or refusal of all fluids.",
            "Sudden pallor in a child with haemolytic anaemia."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review in **24-48 hours**; neurological decline usually comes on days 2-5.",
            "Keep home while febrile, drooling or unwell.",
            "**UKHSA 2026** advises no exclusion once the child is well.",
            "Roseola and fifth disease: return to school when well.",
            "Wash hands with **soap**, clean toys and do not share utensils.",
            "Report acute flaccid paralysis under 15 years **at once**."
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
              "Paracetamol",
              "15 mg/kg orally every 6 hours",
              "As needed, maximum 60 mg/kg/day",
              "Liver injury in overdose"
            ],
            [
              "Ibuprofen",
              "5-10 mg/kg orally every 6-8 hours, from 3 months",
              "Short course",
              "Avoid in dehydration or possible dengue"
            ],
            [
              "ORS",
              "75 mL/kg over 4 hours",
              "Until rehydrated",
              "Nasogastric tube if mouth is painful"
            ],
            [
              "Midazolam",
              "0.3 mg/kg buccal, maximum 10 mg",
              "Once for seizure",
              "Respiratory depression"
            ],
            [
              "Milrinone",
              "0.25-0.75 microgram/kg/min IV",
              "ICU titration",
              "Hypotension, arrhythmia"
            ],
            [
              "IVIG",
              "1 g/kg/day IV",
              "2 days in severe EV-A71",
              "Specialist use; headache, thrombosis"
            ]
          ]
        },
        {
          heading: "Sore mouth: how to tell",
          columns: [
            "Condition",
            "Ulcer site",
            "Clue"
          ],
          rows: [
            [
              "HFMD",
              "Tongue, cheeks, hard palate",
              "Palms, soles, buttocks"
            ],
            [
              "Herpangina",
              "Soft palate, tonsillar pillars",
              "No skin rash"
            ],
            [
              "Herpetic gingivostomatitis",
              "Gums and lips",
              "Swollen, bleeding gums"
            ],
            [
              "Varicella",
              "Few on palate",
              "Itchy crops on trunk"
            ],
            [
              "Kawasaki disease",
              "No ulcers",
              "Fever 5 days or more, cracked lips"
            ]
          ]
        },
        {
          heading: "EV-A71 stages",
          columns: [
            "Stage",
            "Signs",
            "Action"
          ],
          rows: [
            [
              "1",
              "Fever, ulcers, rash",
              "Home care"
            ],
            [
              "2",
              "Jerks, ataxia, lethargy, weakness",
              "Admit, monitor every hour"
            ],
            [
              "3a",
              "Tachycardia, hypertension, sweating",
              "ICU, avoid boluses"
            ],
            [
              "3b",
              "Pulmonary oedema, shock",
              "Ventilate, inotropes"
            ],
            [
              "4",
              "Weakness, swallowing problems",
              "Rehabilitation"
            ]
          ]
        }
      ],
      remember: [
        "**Fever goes, rash shows** is roseola.",
        "**Gums spared** is HFMD; gums bleeding is herpes.",
        "**Jerks plus fast pulse** is EV-A71: go to ICU.",
        "**Slapped cheek**: think of the pregnant mother and the thalassaemic sibling.",
        "**Nails shed at 1-2 months**: reassure.",
        "**Soap beats alcohol** for enteroviruses.",
        "**Pain relief before food** is the best prescription in HFMD."
      ]
    }
  },
// END pediatrics-hfmd-child
// BEGIN pediatrics-measles-child
  "pediatrics-measles-child": {
    checked: "2026-12",
    updated: [
      "SEA Regional Verification Commission (2025): India still endemic for measles and rubella",
      "National Zero Measles-Rubella Elimination Campaign launched in April 2025",
      "WHO expert view (2026): 2026 target unlikely; interruption possible by 2029",
      "CDC (2026): vitamin A treats measles under supervision and does not prevent it"
    ],
    master: {
      heading: "Measles on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Airborne Morbillivirus exanthem: 3 Cs, Koplik spots, descending rash"
        ],
        [
          "Infectivity",
          "R0 12-18; 4 days before to 4 days after rash; airborne isolation"
        ],
        [
          "Stages",
          "Incubation 10-14 days, prodrome 2-4 days, rash, convalescence"
        ],
        [
          "Complications",
          "Pneumonia, diarrhoea, otitis, croup, corneal blindness, encephalitis 1 in 1,000, SSPE"
        ],
        [
          "Vitamin A",
          "50,000, 100,000 or 200,000 IU by age on day 1 and day 2; third dose at 2-4 weeks for eye signs"
        ],
        [
          "Other care",
          "Paracetamol, feeding, ORS and zinc; amoxicillin only if pneumonia"
        ],
        [
          "Refer",
          "Danger signs, indrawing, stridor, corneal clouding, encephalitis, severe malnutrition"
        ],
        [
          "Contacts",
          "Vaccine within 72 hours; immunoglobulin within 6 days; watch 21 days"
        ],
        [
          "Samples",
          "Serum IgM up to 28 days; throat swab or urine PCR up to 7 days"
        ],
        [
          "Vaccine",
          "MR at 9-12 and 16-24 months, 0.5 mL subcutaneous, right arm"
        ],
        [
          "Elimination",
          "95% two-dose coverage, case-based surveillance, outbreak response"
        ],
        [
          "SSPE",
          "6-10 years later; myoclonus, periodic EEG, raised CSF measles IgG; fatal"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with fever and maculopapular rash",
        steps: [
          {
            label: "Mask, separate and ventilate",
            detail: "Do not leave the child in the waiting room"
          },
          {
            label: "Record rash date and MR doses",
            detail: "Look for 3 Cs, Koplik spots and exposure in 7-21 days"
          },
          {
            label: "Danger sign or severe feature?",
            detail: "Indrawing, stridor, corneal clouding, deep mouth ulcers, drowsiness",
            tone: "decision"
          },
          {
            label: "Yes: vitamin A, first antibiotic dose, refer",
            detail: "Warn the hospital about airborne isolation",
            tone: "warn"
          },
          {
            label: "No: vitamin A today and tomorrow",
            detail: "50,000, 100,000 or 200,000 IU by age",
            tone: "good"
          },
          {
            label: "Notify and sample",
            detail: "Serum up to 28 days; throat swab or urine up to 7 days"
          },
          {
            label: "List contacts, review in 2 days",
            detail: "Vaccine within 72 hours, immunoglobulin within 6 days"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Measles contact: what to give",
        root: "Exposed and not immune",
        arms: [
          {
            label: "Eligible for live vaccine",
            tone: "good",
            steps: [
              "Within 72 hours: MR or MMR vaccine",
              "After 72 hours: still vaccinate for the future",
              "Age 6-8 months: early dose, not counted"
            ]
          },
          {
            label: "Infant too young or beyond 72 hours",
            tone: "decision",
            steps: [
              "Up to 6 days: IM immunoglobulin 0.5 mL/kg, maximum 15 mL",
              "Delay MR vaccine by 6 months"
            ]
          },
          {
            label: "Pregnant or severely immunocompromised",
            tone: "warn",
            steps: [
              "Up to 6 days: IVIG 400 mg/kg",
              "No live vaccine",
              "Watch for 21 days"
            ]
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Measles care by severity",
        steps: [
          {
            label: "Uncomplicated",
            detail: "Vitamin A on 2 days, paracetamol, feeding, home isolation",
            tone: "good"
          },
          {
            label: "Eye or mouth complication",
            detail: "Add 1% tetracycline ointment and mouth care; review in 2 days"
          },
          {
            label: "Pneumonia without danger signs",
            detail: "Amoxicillin 40 mg/kg per dose twice daily for 5 days",
            tone: "decision"
          },
          {
            label: "Severe complicated measles",
            detail: "Oxygen, ampicillin plus gentamicin, isolation, ophthalmology if cornea involved",
            tone: "warn"
          }
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Measles** is an airborne viral exanthem with fever, 3 Cs, Koplik spots and a descending rash.",
            "One case infects **12-18** susceptible people.",
            "Infectious from **4 days before to 4 days after** the rash.",
            "India's MR coverage in 2024-25 was **93.7%** (first dose) and **92.2%** (second dose).",
            "**95% two-dose coverage** is needed in every community."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Morbillivirus** has one serotype and infects only humans.",
            "Severe disease risks: age under 5, **malnutrition**, vitamin A deficiency, HIV and crowding.",
            "Missed doses come from migration, slums, refusal and **false contraindications**.",
            "Maternal antibody fades by **6-9 months**."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "The virus enters immune cells through the **SLAM** receptor and spreads in blood.",
            "The **rash is the T-cell response** to infected vessels.",
            "Loss of memory cells causes **immune amnesia** for 2-3 years.",
            "Vitamin A falls, so the cornea, gut and airway cannot repair.",
            "**SSPE** is persistent mutated virus in neurons."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Severe complicated**: danger sign, corneal clouding, or deep or extensive mouth ulcers. Refer.",
            "**Eye or mouth complication**: pus from the eye or mouth ulcers. Treat and review in 2 days.",
            "**Measles now or within 3 months**: vitamin A and home care.",
            "Surveillance classes: laboratory-confirmed, linked, clinically compatible and discarded."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Prodrome of 2-4 days: high fever, **cough, coryza, conjunctivitis**.",
            "**Koplik spots** appear 1-2 days before the rash.",
            "Rash starts **behind the ears** and reaches the feet in 3 days.",
            "Fever is **highest when the rash appears**.",
            "Fever beyond 3-4 days of rash suggests **bacterial infection**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**Do not wait** for results before treatment.",
            "Serum **IgM** up to 28 days after rash; it may be negative in the first 3 days.",
            "Throat swab or urine **PCR** up to 7 days after rash.",
            "**Genotype A** means vaccine strain.",
            "SSPE: **periodic EEG complexes** and raised CSF measles IgG."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Vitamin A on day 1 and day 2**: 50,000, 100,000 or 200,000 IU by age.",
            "Third dose at **2-4 weeks** if there are eye signs.",
            "Paracetamol, fluids, breastfeeding and one extra meal daily for 2 weeks.",
            "**1% tetracycline** ointment for eye pus. No steroid eye drops.",
            "**No routine antibiotics**; amoxicillin only for pneumonia or otitis media."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Use **airborne isolation** and N95 respirators; staff should be immune.",
            "Severe pneumonia: oxygen with **ampicillin plus gentamicin**.",
            "Add **cloxacillin** if staphylococcal infection is suspected.",
            "Croup: dexamethasone 0.6 mg/kg and nebulised adrenaline.",
            "Corneal ulcer: vitamin A today and **same-day eye referral**."
          ]
        },
        {
          title: "Special groups",
          points: [
            "Contacts: **vaccine within 72 hours**, immunoglobulin within 6 days.",
            "Pregnant or severely immunocompromised contact: **IVIG 400 mg/kg**.",
            "Infant: IM immunoglobulin 0.5 mL/kg, maximum 15 mL.",
            "An MR dose before 9 months is **not counted**.",
            "Pregnancy: avoid live vaccine and **high-dose vitamin A**."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Pneumonia** is the commonest cause of death.",
            "Others: diarrhoea, otitis media, croup, malnutrition and **corneal blindness**.",
            "Encephalitis occurs in **1 in 1,000**.",
            "SSPE appears **6-10 years later** and is fatal.",
            "Notify every fever-rash case; **5 cases in a block in 4 weeks** is an outbreak alert.",
            "India's **2026 elimination target** is unlikely to be met."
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
              "Vitamin A",
              "50,000 IU under 6 months; 100,000 IU at 6-11 months; 200,000 IU from 12 months, orally",
              "Day 1 and 2; third dose for eye signs",
              "Avoid high dose in pregnancy"
            ],
            [
              "Amoxicillin",
              "40 mg/kg per dose orally twice daily",
              "5 days",
              "Only for bacterial complications"
            ],
            [
              "Ampicillin plus gentamicin",
              "50 mg/kg IV every 6 hours plus 7.5 mg/kg once daily",
              "At least 5 days",
              "Kidney and ear toxicity"
            ],
            [
              "Zinc",
              "20 mg daily; 10 mg at 2-6 months",
              "14 days",
              "Vomiting"
            ],
            [
              "Immunoglobulin",
              "0.5 mL/kg IM or 400 mg/kg IV",
              "Once, within 6 days",
              "Delays live vaccines"
            ],
            [
              "MR vaccine",
              "0.5 mL subcutaneous, right upper arm",
              "9-12 and 16-24 months",
              "Not in pregnancy or severe immunodeficiency"
            ]
          ]
        },
        {
          heading: "IMNCI classes",
          columns: [
            "Class",
            "Signs",
            "Action"
          ],
          rows: [
            [
              "Severe complicated",
              "Danger sign, corneal clouding, deep ulcers",
              "Vitamin A, antibiotic, refer"
            ],
            [
              "Eye or mouth complication",
              "Eye pus, mouth ulcers",
              "Vitamin A, ointment, review in 2 days"
            ],
            [
              "Measles",
              "None of these",
              "Vitamin A, home care"
            ]
          ]
        },
        {
          heading: "Brain complications",
          columns: [
            "Type",
            "Timing",
            "Clue"
          ],
          rows: [
            [
              "Acute encephalitis",
              "Days 2-7 of rash",
              "Seizures, coma"
            ],
            [
              "Encephalomyelitis (ADEM)",
              "1-2 weeks after rash",
              "Multifocal signs"
            ],
            [
              "Inclusion-body encephalitis",
              "1-6 months",
              "Immunosuppressed child"
            ],
            [
              "SSPE",
              "6-10 years",
              "Falling marks, periodic myoclonus"
            ]
          ]
        }
      ],
      remember: [
        "**50-100-200 thousand IU**, two days running.",
        "**72 hours vaccine, 6 days immunoglobulin.**",
        "**4 before, 4 after** the rash.",
        "**3 Cs and Koplik.**",
        "**Pneumonia kills early, SSPE kills late.**",
        "**Second MR dose catches non-responders.**",
        "**Negative IgM on day 1 does not exclude measles.**"
      ]
    }
  },
// END pediatrics-measles-child
// BEGIN pediatrics-childhood-cancer-signs
  "pediatrics-childhood-cancer-signs": {
    checked: "2026-12",
    updated: [
      "WHO Global Initiative for Childhood Cancer: at least 60% survival by 2030",
      "Chennai childhood cancer registry (reported 2025): 136 per million in 2022-2023",
      "NICE NG12: blood count within 48 hours for leukaemia signs; X-ray within 2 days for unexplained bone pain or swelling"
    ],
    master: {
      heading: "Early signs of childhood cancer on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Burden",
          "400,000 a year worldwide; cure over 80% in rich and under 30% in poorer countries"
        ],
        [
          "Commonest in India",
          "Leukaemia, nearly half of hospital registry cases"
        ],
        [
          "Leukaemia signs",
          "Pallor, bruising, fever, bone pain, nodes, large liver or spleen"
        ],
        [
          "Wilms tumour",
          "2-5 years, well child, smooth flank mass, hypertension, haematuria"
        ],
        [
          "Neuroblastoma",
          "Ill child, midline mass, raccoon eyes, raised VMA and HVA"
        ],
        [
          "Brain tumour",
          "Waking headache, vomiting, ataxia, squint, head tilt, large head in infants"
        ],
        [
          "Retinoblastoma",
          "White pupil, squint, absent red reflex"
        ],
        [
          "Bone tumour",
          "Night pain, swelling, sunburst or onion-skin X-ray"
        ],
        [
          "First tests",
          "Count with smear, BP, urine, ultrasound; X-ray or MRI by sign"
        ],
        [
          "Never",
          "Steroid before smear, repeated palpation, casual biopsy, sedation with wide mediastinum"
        ],
        [
          "Emergencies",
          "Febrile neutropenia, tumour lysis, raised intracranial pressure, cord compression"
        ],
        [
          "Delay",
          "Rare disease, vague symptoms, chain referral, cost, gender bias"
        ],
        [
          "Support",
          "Hope, PM-JAY, confirm arrival, prevent abandonment, survivor follow-up"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Child returning with an unexplained symptom",
        steps: [
          {
            label: "Third visit or a worried parent?",
            detail: "Restart the history and undress the child"
          },
          {
            label: "Do the ten-minute check",
            detail: "Pallor, nodes, abdomen once, BP, red reflex, gait, limbs"
          },
          {
            label: "Any emergency sign?",
            detail: "Bleeding, sepsis, breathless flat, drowsy, weak legs",
            tone: "decision"
          },
          {
            label: "Yes: stabilise and transfer now",
            detail: "Antibiotic within 60 minutes for febrile neutropenia; no sedation",
            tone: "warn"
          },
          {
            label: "No: test by sign, same day",
            detail: "Smear for pallor, ultrasound for mass, X-ray for bone, MRI for brain"
          },
          {
            label: "Abnormal or still worried",
            detail: "Phone paediatric oncology; no steroid, no local biopsy",
            tone: "decision"
          },
          {
            label: "Refer directly and confirm arrival",
            detail: "Send slide, images and PM-JAY papers; call within 48 hours",
            tone: "good"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Abdominal mass in a child under 5",
        root: "BP, urine dipstick and ultrasound",
        arms: [
          {
            label: "Mass inside the kidney",
            tone: "decision",
            steps: [
              "Well child, smooth: Wilms tumour",
              "CT or MRI abdomen and chest CT",
              "No needle test at district level"
            ]
          },
          {
            label: "Mass outside the kidney",
            tone: "warn",
            steps: [
              "Ill child, calcified, midline: neuroblastoma",
              "Urine VMA and HVA, MIBG, marrow",
              "Check eyes and spine"
            ]
          },
          {
            label: "Mass in the liver",
            tone: "neutral",
            steps: [
              "Under 3 years: hepatoblastoma",
              "Alpha-fetoprotein by age"
            ]
          },
          {
            label: "Cystic mass or stool",
            tone: "good",
            steps: [
              "Hydronephrosis: urology",
              "Stool: treat and re-examine soon"
            ]
          }
        ]
      },
      {
        kind: "compare",
        heading: "Bone pain: which story is it?",
        columns: [
          "Point",
          "Growing pains",
          "Leukaemia",
          "Bone sarcoma"
        ],
        rows: [
          [
            "Site",
            "Both legs",
            "Many bones, may shift",
            "One site, near the knee"
          ],
          [
            "Time",
            "Evening, gone by morning",
            "Night and day",
            "Persistent, wakes at night"
          ],
          [
            "Child",
            "Well",
            "Pale, febrile, bruised",
            "Well at first"
          ],
          [
            "Examination",
            "Normal",
            "Nodes, spleen",
            "Firm swelling"
          ],
          [
            "Test",
            "None if typical",
            "Count and smear",
            "X-ray in two views"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Childhood cancer is **rare but largely curable**.",
            "About **400,000** children aged 0-19 years are diagnosed each year worldwide.",
            "Cure is over **80%** in rich countries and under **30%** in poorer ones.",
            "**Leukaemia** is nearly half of cases in Indian hospital registries.",
            "WHO aims for **60% survival by 2030**."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Most children have no known cause.** Tell parents it is not their fault.",
            "About **10%** have an inherited risk, such as RB1, TP53 or NF1.",
            "**Down syndrome** raises leukaemia risk.",
            "**Aniridia and hemihypertrophy** are linked with Wilms tumour.",
            "**EBV** is linked with Burkitt and Hodgkin lymphoma."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Marrow replacement causes **pallor, bleeding and infection**.",
            "Blasts stretch the periosteum and cause **night bone pain**.",
            "Posterior fossa tumours block CSF and cause **morning headache, vomiting and ataxia**.",
            "Neuroblastoma comes from **neural crest** and spreads early to marrow, bone and orbit."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Leukaemia**: pallor, bruising, fever, bone pain, nodes and large spleen.",
            "**Wilms tumour**: well child with a smooth flank mass.",
            "**Neuroblastoma**: ill child, midline mass, raccoon eyes, dancing eyes.",
            "**Brain tumour**: waking headache, vomiting, ataxia, squint, head tilt.",
            "**Retinoblastoma**: white pupil or new squint.",
            "**Bone tumour**: one-sided night pain with firm swelling."
          ]
        },
        {
          title: "Examination",
          points: [
            "**Undress the child** and plot growth.",
            "Worry about nodes **over 2 cm, hard, over 4-6 weeks, or supraclavicular**.",
            "Palpate a mass **gently and once**.",
            "Always check **BP, red reflex, fundus and heel-to-toe walk**.",
            "Feel the bones, spine and testes."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**Same-day count with manual smear** and reticulocytes. A normal white count does not exclude leukaemia.",
            "**Ultrasound** for an abdominal mass within 1-2 days.",
            "**X-ray in two views** for unexplained bone pain within 2 days.",
            "**MRI** for brain signs. No lumbar puncture before imaging.",
            "Markers: **VMA and HVA** for neuroblastoma; **alpha-fetoprotein** for hepatoblastoma."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**No steroids before the smear.**",
            "Give a broad-spectrum antibiotic **within 60 minutes** for febrile neutropenia.",
            "Avoid intramuscular injections, rectal medicines and NSAIDs when counts are low.",
            "Treat pain with paracetamol, then **oral morphine** if severe.",
            "Phone the paediatric oncology unit and send slides and images."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Tumour lysis**: IV fluid 2.5-3 L/m2/day without potassium, plus allopurinol.",
            "**Rasburicase** needs a G6PD test first.",
            "**Wide mediastinum**: sit up, give oxygen, never sedate.",
            "**Raised pressure**: head up, 3% saline 3-5 mL/kg, neurosurgery.",
            "**Cord compression**: MRI of the whole spine the same day."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Blasts** or two low cell lines.",
            "**Fever with neutrophils under 500**.",
            "Breathlessness lying flat or facial swelling.",
            "Vomiting with ataxia, squint or drowsiness.",
            "Weak legs or urinary retention.",
            "White pupil, proptosis or raccoon eyes."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "In India the longest delay is **after the first medical visit**.",
            "Causes: rare disease, vague symptoms, chain referral, cost and gender bias.",
            "Use the **three-visit rule** and refer directly.",
            "Register for **PM-JAY** and confirm arrival within 48 hours.",
            "**No live vaccines** during chemotherapy; fever means hospital at once.",
            "Survivors need yearly checks of heart, growth, thyroid, fertility and school."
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
              "Piperacillin-tazobactam",
              "100 mg/kg (piperacillin part) IV every 8 hours, maximum 4 g",
              "Start within 60 minutes",
              "Penicillin allergy"
            ],
            [
              "Allopurinol",
              "10 mg/kg/day orally in 3 doses",
              "Until lysis risk ends",
              "Rash; reduce in renal failure"
            ],
            [
              "Rasburicase",
              "0.2 mg/kg IV once daily",
              "Usually 1-5 days",
              "Not in G6PD deficiency"
            ],
            [
              "3% saline",
              "3-5 mL/kg IV over 10-20 minutes",
              "Repeat by response",
              "High sodium"
            ],
            [
              "Dexamethasone",
              "0.15 mg/kg every 6 hours, maximum 4 mg",
              "Known brain tumour swelling",
              "Can hide lymphoma"
            ],
            [
              "Oral morphine",
              "0.1-0.2 mg/kg every 4 hours, over 1 year",
              "Titrate to pain",
              "Constipation, drowsiness"
            ]
          ]
        },
        {
          heading: "Wilms tumour versus neuroblastoma",
          columns: [
            "Point",
            "Wilms tumour",
            "Neuroblastoma"
          ],
          rows: [
            [
              "Child",
              "Well",
              "Ill"
            ],
            [
              "Mass",
              "Smooth, flank",
              "Irregular, crosses midline"
            ],
            [
              "Clue",
              "Haematuria, hypertension",
              "Raccoon eyes, bone pain"
            ],
            [
              "Test",
              "Mass inside the kidney",
              "Raised VMA and HVA"
            ],
            [
              "Spread",
              "Lungs",
              "Marrow, bone, liver"
            ]
          ]
        },
        {
          heading: "Common label versus cancer",
          columns: [
            "Label",
            "Doubt it when"
          ],
          rows: [
            [
              "Growing pains",
              "One side, limp, swelling, morning pain"
            ],
            [
              "ITP",
              "Pallor, spleen, nodes, low neutrophils"
            ],
            [
              "Arthritis",
              "Night pain, low counts, high LDH"
            ],
            [
              "TB node",
              "No proof, no response, supraclavicular"
            ],
            [
              "Migraine",
              "Waking headache, ataxia, squint"
            ],
            [
              "Constipation",
              "Urinary retention, leg weakness"
            ]
          ]
        }
      ],
      remember: [
        "**Smear before steroid.**",
        "**Three visits, one symptom: re-examine.**",
        "**Wilms is well; neuroblastoma is not.**",
        "**Raccoon eyes** without injury: neuroblastoma.",
        "**White pupil**: retinoblastoma until proved otherwise.",
        "**Palpate once, scan today.**",
        "**Never lay a wide mediastinum flat.**",
        "**Say it is curable** at the first talk."
      ]
    }
  },
// END pediatrics-childhood-cancer-signs
};

export default revision;
