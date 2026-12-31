import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-allergic-rhinitis-stepwise": {
    checked: "2026-12",
    updated: [
      "ARIA-EAACI 2024-2025: nasal steroid preferred over oral antihistamine; combined nasal antihistamine and steroid suggested over either alone.",
      "ARIA-EAACI 2024-2025: oral antihistamine preferred over leukotriene antagonist.",
      "FDA 2020: montelukast boxed warning; reserve in allergic rhinitis.",
      "GAN Phase I India 2022: prevalence 7.7% (6-7 years), 23.5% (13-14 years), 9.8% (adults)."
    ],
    master: {
      heading: "Allergic rhinitis in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "IgE-mediated nasal inflammation: sneeze, itch, watery discharge, blockage"
        ],
        [
          "Burden",
          "India: 7.7% at 6-7 years, 23.5% at 13-14 years, 9.8% of adults"
        ],
        [
          "Triggers",
          "House dust mite, cockroach, pollen, mould, pets, work dusts"
        ],
        [
          "ARIA duration",
          "Intermittent: under 4 days a week or under 4 weeks; persistent: 4 or more of both"
        ],
        [
          "ARIA severity",
          "Moderate-severe if sleep, activity, school or work is affected"
        ],
        [
          "Signs",
          "Allergic shiners, nasal crease, pale boggy turbinates"
        ],
        [
          "Tests",
          "Clinical diagnosis; skin prick or specific IgE only when needed"
        ],
        [
          "Step 1",
          "Oral or nasal antihistamine as needed"
        ],
        [
          "Step 2",
          "Daily nasal steroid: 2 sprays each nostril once daily in adults"
        ],
        [
          "Step 3",
          "Nasal steroid plus azelastine; review at 2-4 weeks"
        ],
        [
          "Technique",
          "Head forward, opposite hand, aim outwards, gentle breath"
        ],
        [
          "Avoid",
          "Depot steroid, sedating antihistamine, decongestant over 5 days"
        ],
        [
          "Montelukast",
          "Only with asthma or when others fail; boxed warning"
        ],
        [
          "Refer",
          "One-sided, bloody, polyps, failure after 4-8 weeks"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Runny, itchy or blocked nose: first visit",
        steps: [
          {
            label: "Itch, sneeze, watery nose, both sides?",
            detail: "If one-sided, bloody or painful, refer to ENT",
            tone: "decision"
          },
          {
            label: "Look inside the nose",
            detail: "Pale boggy turbinates; exclude polyp, pus, foreign body"
          },
          {
            label: "Ask about the chest and eyes",
            detail: "Wheeze or night cough: do peak flow or spirometry"
          },
          {
            label: "Grade by ARIA",
            detail: "Days per week, weeks, and effect on sleep and work",
            tone: "decision"
          },
          {
            label: "Start the matching step",
            detail: "Teach avoidance, saline and spray technique",
            tone: "good"
          },
          {
            label: "Review at 2-4 weeks",
            detail: "Check technique before stepping up"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Stepwise treatment",
        steps: [
          {
            label: "Step 1: antihistamine as needed",
            detail: "Cetirizine 10 mg or fexofenadine 120 mg",
            tone: "good"
          },
          {
            label: "Step 2: daily nasal steroid",
            detail: "Fluticasone or mometasone 2 sprays each nostril daily"
          },
          {
            label: "Step 3: add nasal antihistamine",
            detail: "Azelastine 1 spray each nostril twice daily"
          },
          {
            label: "Short rescue only",
            detail: "Oxymetazoline 5 days at most; rarely prednisolone 5-7 days",
            tone: "warn"
          },
          {
            label: "Step 4: refer",
            detail: "ENT or allergy review; immunotherapy",
            tone: "decision"
          }
        ]
      },
      {
        kind: "flow",
        heading: "Nasal spray technique",
        steps: [
          {
            label: "Blow nose, shake and prime",
            detail: "Spray into the air until a mist appears"
          },
          {
            label: "Tilt head slightly forward",
            detail: "Look at your toes, not the ceiling"
          },
          {
            label: "Use the opposite hand",
            detail: "Right hand for left nostril"
          },
          {
            label: "Aim outwards",
            detail: "Towards the outer corner of the eye, away from the septum",
            tone: "warn"
          },
          {
            label: "Press with a gentle breath in",
            detail: "No hard sniff; breathe out by mouth"
          },
          {
            label: "Do not blow for 10-15 minutes",
            detail: "Use every day; full effect in 1-2 weeks",
            tone: "good"
          }
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Allergic rhinitis** is IgE-mediated inflammation of the nasal lining.",
            "Four symptoms: **sneeze, itch, watery discharge and blockage**.",
            "In India it affects **23.5% of 13-14-year-olds** and 9.8% of adults.",
            "**Nose and lungs are one airway**; ask every patient about asthma."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**House dust mite** is the leading indoor trigger; cockroach, mould and pets follow.",
            "Pollen gives **seasonal** peaks; flour, wood and latex cause work-related symptoms.",
            "**Smoke and strong scents** irritate the nose but do not cause allergy.",
            "Family atopy, eczema and asthma raise the risk."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**Early phase**: mast cells release histamine, causing itch, sneeze and discharge.",
            "**Late phase**: eosinophils and leukotrienes cause blockage 4-8 hours later.",
            "**Antihistamines** act on the early phase; **steroids** control the late phase.",
            "Steroid sprays need **1-2 weeks** for full effect."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Intermittent**: under 4 days a week or under 4 weeks.",
            "**Persistent**: 4 or more days a week and 4 or more weeks.",
            "**Mild**: normal sleep, activity, school and work.",
            "**Moderate-severe**: any one of these is disturbed."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Allergic shiners**, a transverse nasal crease and mouth breathing are typical.",
            "Turbinates look **pale, bluish and boggy**.",
            "Itchy red eyes point to rhinoconjunctivitis.",
            "**One-sided, bloody or painful** symptoms are not allergic rhinitis.",
            "Beefy red turbinates suggest **decongestant overuse**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "The diagnosis is **clinical**.",
            "Use **skin prick test or specific IgE** for doubt, poor response or planned immunotherapy.",
            "Positive prick test: wheal at least **3 mm** above the negative control.",
            "Total IgE and eosinophil count **do not diagnose** allergic rhinitis."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Avoidance** plus isotonic saline once or twice daily for everyone.",
            "**Step 1**: cetirizine 10 mg or fexofenadine 120 mg as needed.",
            "**Step 2**: fluticasone or mometasone, 2 sprays each nostril once daily.",
            "**Technique**: head forward, opposite hand, aim away from the septum, breathe in gently.",
            "Check **technique and adherence** before changing the drug."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Step 3**: nasal steroid plus azelastine; the combination beats either alone.",
            "**Montelukast** is weaker and has a boxed warning; keep it for coexisting asthma or failure.",
            "**Oxymetazoline** for 5 days at most, to open a blocked nose.",
            "**Never** give depot steroid injections.",
            "Refer for **immunotherapy** if drugs fail."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Children**: mometasone from 3 years, fluticasone propionate from 4 years, 1 spray daily; plot height.",
            "**Pregnancy**: saline, then budesonide spray; loratadine or cetirizine if needed.",
            "**Elderly**: avoid sedating antihistamines because of falls and urinary retention.",
            "**CKD**: reduce cetirizine and levocetirizine.",
            "**Ritonavir** plus fluticasone spray can cause Cushing syndrome."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **2-4 weeks**, then every 3-6 months on daily treatment.",
            "**Step down** to the lowest dose that keeps control.",
            "Refer one-sided disease, polyps, bleeding, or failure after **4-8 weeks**.",
            "Start treatment about **2 weeks before** a known pollen season."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs in allergic rhinitis",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Fluticasone propionate 50 mcg spray",
              "2 sprays each nostril daily; 4-11 years 1 spray",
              "Daily, then halve",
              "Nosebleed; avoid with ritonavir"
            ],
            [
              "Mometasone 50 mcg spray",
              "2 sprays each nostril daily; 3-11 years 1 spray",
              "Daily, then halve",
              "Nosebleed, headache"
            ],
            [
              "Budesonide 64 mcg spray",
              "2 sprays each nostril daily",
              "Lowest effective dose",
              "Preferred in pregnancy"
            ],
            [
              "Azelastine spray",
              "1 spray each nostril twice daily",
              "As needed or daily",
              "Bitter taste, drowsiness"
            ],
            [
              "Cetirizine",
              "10 mg oral daily; 6-11 years 5 mg twice daily",
              "As needed or daily",
              "Mild sedation; reduce in CKD"
            ],
            [
              "Fexofenadine",
              "120 mg oral daily; 6-11 years 30 mg twice daily",
              "As needed or daily",
              "Not with fruit juice"
            ],
            [
              "Montelukast",
              "10 mg at night; 6-14 years 5 mg",
              "Only with asthma or failure",
              "Mood change, suicidal thoughts"
            ],
            [
              "Oxymetazoline 0.05%",
              "1-2 sprays each nostril twice daily",
              "5 days at most",
              "Rebound congestion"
            ]
          ]
        },
        {
          heading: "ARIA grid",
          columns: [
            "Pattern",
            "Mild",
            "Moderate-severe"
          ],
          rows: [
            [
              "Intermittent",
              "Antihistamine as needed",
              "Daily nasal steroid"
            ],
            [
              "Persistent",
              "Daily nasal steroid",
              "Nasal steroid plus azelastine"
            ]
          ]
        },
        {
          heading: "What else could it be",
          columns: [
            "Condition",
            "Clue",
            "Action"
          ],
          rows: [
            [
              "Viral cold",
              "Fever, sore throat, under 10 days",
              "Symptomatic care"
            ],
            [
              "Vasomotor rhinitis",
              "Cold air or food, no itch",
              "Ipratropium or azelastine"
            ],
            [
              "Rhinitis medicamentosa",
              "Drops for weeks",
              "Stop drops, nasal steroid"
            ],
            [
              "Chronic rhinosinusitis",
              "12 weeks, loss of smell",
              "Endoscopy or CT"
            ],
            [
              "Tumour or foreign body",
              "One-sided, bloody or foul",
              "Urgent ENT referral"
            ]
          ]
        }
      ],
      remember: [
        "**4 and 4** means persistent.",
        "**Itch is allergy.**",
        "**Nose to toes, right hand to left nostril.**",
        "**Blockers need steroid, sneezers need antihistamine.**",
        "**5 days** is the limit for decongestant drops.",
        "**Check technique before stepping up.**",
        "**Budesonide for the bump** (pregnancy)."
      ]
    }
  },
  "eye-ent-acute-chronic-rhinosinusitis": {
    checked: "2026-12",
    updated: [
      "AAO-HNSF 2025: offer watchful waiting first in uncomplicated acute bacterial disease with assured follow-up.",
      "AAO-HNSF 2025: first-line antibiotic is amoxicillin with or without clavulanate.",
      "AAO-HNSF 2025: no routine antibiotic in chronic disease without a flare; no biologic without polyps.",
      "Odontogenic sinusitis consensus 2021: confirm both the sinusitis and the dental disease."
    ],
    master: {
      heading: "Rhinosinusitis in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Blockage or discharge plus facial pain or reduced smell (cough in children)"
        ],
        [
          "Viral",
          "Improves within 10 days; no antibiotic"
        ],
        [
          "Bacterial",
          "Over 10 days, double worsening, or severe for 3-4 days"
        ],
        [
          "Chronic",
          "12 weeks or more with endoscopy or CT proof"
        ],
        [
          "Germs",
          "Pneumococcus, H. influenzae, Moraxella; anaerobes if dental"
        ],
        [
          "Examine",
          "Middle meatus, teeth, palate, eye, forehead, neurology"
        ],
        [
          "Imaging",
          "None if simple; contrast CT for eye or brain signs"
        ],
        [
          "First treatment",
          "Paracetamol, saline, watchful waiting"
        ],
        [
          "Antibiotic",
          "Amoxicillin with or without clavulanate for 5-7 days; doxycycline if allergic"
        ],
        [
          "Chronic treatment",
          "Nasal steroid 8-12 weeks plus saline 200-240 mL each side"
        ],
        [
          "Dental source",
          "One-sided and foul; treat the tooth"
        ],
        [
          "Orbital spread",
          "From ethmoid; admit, IV ceftriaxone plus metronidazole, CT"
        ],
        [
          "Fungal",
          "Diabetic, black crust; amphotericin B and debridement"
        ],
        [
          "Refer",
          "Eye, brain, one-sided bloody disease, failed treatment"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute sinus symptoms: what to do",
        steps: [
          {
            label: "Check eye, brain and forehead first",
            detail: "Any abnormal sign: admit and do contrast CT",
            tone: "warn"
          },
          {
            label: "Count the days",
            detail: "Under 10 days and improving is viral",
            tone: "decision"
          },
          {
            label: "Viral: symptomatic care",
            detail: "Paracetamol, saline, decongestant 5 days at most",
            tone: "good"
          },
          {
            label: "Bacterial pattern?",
            detail: "Over 10 days, double worsening, or severe for 3-4 days",
            tone: "decision"
          },
          {
            label: "Fit and can return: watch",
            detail: "Start antibiotic if not better by 7 days or if worse"
          },
          {
            label: "Severe or high risk: antibiotic now",
            detail: "Amoxicillin with or without clavulanate, 5-7 days"
          },
          {
            label: "No response at 48-72 hours",
            detail: "Recheck diagnosis, change drug, consider CT and ENT",
            tone: "warn"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Chronic rhinosinusitis treatment",
        steps: [
          {
            label: "Confirm by endoscopy or CT",
            detail: "Symptoms for 12 weeks or more",
            tone: "decision"
          },
          {
            label: "Saline and nasal steroid daily",
            detail: "200-240 mL each side; steroid for 8-12 weeks",
            tone: "good"
          },
          {
            label: "Treat the drivers",
            detail: "Allergy, smoking, asthma, teeth, diabetes"
          },
          {
            label: "Check technique, then CT and ENT review",
            detail: "Culture-guided antibiotic for a flare only"
          },
          {
            label: "Endoscopic sinus surgery",
            detail: "After failed medical treatment; continue saline and steroid"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Where the infection spreads",
        root: "Sinusitis with a danger sign",
        arms: [
          {
            label: "Ethmoid to orbit",
            tone: "warn",
            steps: [
              "Proptosis, painful movement",
              "Contrast CT orbit",
              "IV antibiotics; drain if vision falls"
            ]
          },
          {
            label: "Frontal to bone and brain",
            tone: "warn",
            steps: [
              "Pott puffy tumour, headache",
              "Contrast CT or MRI brain",
              "ENT and neurosurgery"
            ]
          },
          {
            label: "Sphenoid to cavernous sinus",
            tone: "warn",
            steps: [
              "Bilateral signs, III, IV, VI palsy",
              "MRI with venography",
              "IV antibiotics in intensive care"
            ]
          },
          {
            label: "Fungal invasion",
            tone: "warn",
            steps: [
              "Diabetic, black crust, numb cheek",
              "Urgent biopsy",
              "Amphotericin B and debridement"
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
            "**Rhinosinusitis**: blockage or discharge, plus facial pain or reduced smell.",
            "In children, **cough** replaces loss of smell.",
            "Only **0.5-2%** of viral colds become bacterial.",
            "**Chronic** means 12 weeks or more with endoscopy or CT proof.",
            "**Recurrent acute** means 4 or more episodes a year."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "Bacteria: **pneumococcus, H. influenzae, Moraxella**.",
            "**Dental disease** of upper molars and premolars brings anaerobes.",
            "Allergy, smoke, septal deviation, adenoids and polyps block drainage.",
            "**Diabetes and steroids** raise the risk of invasive fungus."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Swelling blocks the **ostiomeatal complex**, and mucus is trapped.",
            "Low oxygen and still cilia let **bacteria multiply**.",
            "The **lamina papyracea** is thin, so ethmoid infection reaches the orbit.",
            "**Chronic disease** is mainly inflammation, not infection."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Viral**: improves by 10 days.",
            "**Bacterial**: over 10 days, double worsening, or severe for 3-4 days.",
            "**Green mucus** alone does not prove bacteria.",
            "**Foul one-sided discharge** suggests a tooth, or a foreign body in a child.",
            "Face pain **without nasal symptoms** is usually migraine."
          ]
        },
        {
          title: "Examination",
          points: [
            "Look for **pus in the middle meatus**, a polyp, mass or black crust.",
            "**Tap the upper teeth** and inspect the palate.",
            "Test **vision, pupils, movements and proptosis** in every case.",
            "Boggy forehead swelling is **Pott puffy tumour**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**No test** for uncomplicated acute disease.",
            "**Plain X-ray** does not help.",
            "**Contrast CT** at once for orbital or brain signs.",
            "**Non-contrast CT** for chronic disease after failed treatment.",
            "**Dental imaging** for one-sided maxillary disease."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Viral**: paracetamol, saline and safety-net advice.",
            "**Uncomplicated bacterial**: watchful waiting with assured follow-up.",
            "**Antibiotic**: amoxicillin 500 mg or co-amoxiclav 625 mg three times daily for 5-7 days.",
            "**Penicillin allergy**: doxycycline 100 mg twice daily.",
            "**Chronic**: daily nasal steroid and high-volume saline for 8-12 weeks."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **eye, brain, bone or fungal** signs.",
            "**Ceftriaxone 2 g IV 12-hourly plus metronidazole 500 mg 8-hourly**.",
            "Add **vancomycin** for suspected MRSA or brain spread.",
            "**Drain** if vision falls, abscess is large, or no improvement in 24-48 hours.",
            "**Mucormycosis**: liposomal amphotericin B 5-10 mg/kg/day plus urgent debridement."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Children**: amoxicillin 45 mg/kg/day; 80-90 mg/kg/day with clavulanate if high risk.",
            "**Pregnancy**: amoxicillin-clavulanate if needed; avoid doxycycline and fluoroquinolones.",
            "**Diabetes**: check palate, turbinates and glucose.",
            "**HIV or low immunity**: early CT and referral."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: orbital, brain or fungal signs, forehead swelling.",
            "**Urgent**: one-sided bloody discharge, numb cheek, loose teeth.",
            "**Routine**: failed 8-12 weeks of treatment or 4 episodes a year.",
            "**Dental** review for a suspected tooth source, then recheck at 1-2 months."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs in rhinosinusitis",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Amoxicillin",
              "500 mg oral three times daily; child 45 mg/kg/day",
              "Adult 5-7 days; child 10 days",
              "Rash, diarrhoea"
            ],
            [
              "Amoxicillin-clavulanate",
              "625 mg oral three times daily",
              "5-7 days",
              "Diarrhoea, jaundice"
            ],
            [
              "Doxycycline",
              "100 mg oral twice daily",
              "5-7 days",
              "Not in pregnancy or under 8 years"
            ],
            [
              "Mometasone spray",
              "2 sprays each nostril once or twice daily",
              "2 weeks acute; 8-12 weeks chronic",
              "Nosebleed"
            ],
            [
              "Saline rinse",
              "200-240 mL each side once or twice daily",
              "Long term",
              "Use boiled-and-cooled water"
            ],
            [
              "Ceftriaxone",
              "2 g IV every 12 hours",
              "Complicated disease",
              "Allergy, biliary sludge"
            ],
            [
              "Metronidazole",
              "500 mg IV every 8 hours",
              "With ceftriaxone",
              "Neuropathy, no alcohol"
            ],
            [
              "Liposomal amphotericin B",
              "5-10 mg/kg/day IV",
              "Weeks, by response",
              "Kidney injury, low potassium"
            ]
          ]
        },
        {
          heading: "Viral or bacterial",
          columns: [
            "Feature",
            "Viral",
            "Bacterial"
          ],
          rows: [
            [
              "Course",
              "Better by 10 days",
              "Over 10 days or double worsening"
            ],
            [
              "Fever",
              "Low or none",
              "Over 38-39 C with pus for 3-4 days"
            ],
            [
              "Pain",
              "Mild, both sides",
              "Severe, often one side"
            ],
            [
              "Antibiotic",
              "Never",
              "After watchful waiting, or now if severe"
            ]
          ]
        },
        {
          heading: "Preseptal or orbital",
          columns: [
            "Sign",
            "Preseptal",
            "Orbital"
          ],
          rows: [
            [
              "Vision and pupils",
              "Normal",
              "May be abnormal"
            ],
            [
              "Eye movement",
              "Full, painless",
              "Painful or limited"
            ],
            [
              "Proptosis",
              "Absent",
              "Present"
            ],
            [
              "Action",
              "Oral or IV antibiotic, close review",
              "Admit, IV antibiotic, contrast CT"
            ]
          ]
        }
      ],
      remember: [
        "**10 days, 12 weeks, 4 a year.**",
        "**Better then worse is bacterial.**",
        "**Ethmoid to eye, frontal to forehead, sphenoid to cavernous sinus.**",
        "**Smelly and one-sided: check the tooth.**",
        "**No X-ray for simple sinusitis.**",
        "**Black crust in a diabetic is mucormycosis.**",
        "**Chronic needs steroid and saline, not repeated antibiotics.**"
      ]
    }
  },
  "eye-ent-corneal-foreign-body-abrasion": {
    checked: "2026-12",
    updated: [
      "ACEP 2024: limited anaesthetic drops for up to 24 hours appear safe only in strictly simple abrasions; not routine take-home advice here.",
      "Cochrane 2017: no strong evidence that NSAID drops give a meaningful fall in pain."
    ],
    master: {
      heading: "Corneal abrasion and foreign body in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Epithelial defect that stains green; superficial particle in the cornea"
        ],
        [
          "Key question",
          "Hammering or high speed? Think intraocular foreign body"
        ],
        [
          "First test",
          "Visual acuity in each eye"
        ],
        [
          "Exclude",
          "Open globe: peaked pupil, soft eye, positive Seidel test"
        ],
        [
          "Stain",
          "Fluorescein with cobalt-blue light"
        ],
        [
          "Evert",
          "Upper lid in every case unless the globe may be open"
        ],
        [
          "Remove",
          "Proparacaine, moist bud, then tangential 25-26 gauge needle"
        ],
        [
          "Rust ring",
          "Finish at 24-48 hours if stubborn"
        ],
        [
          "Medicines",
          "Chloramphenicol ointment four times daily for 3-5 days, oral pain relief"
        ],
        [
          "Lens or plant injury",
          "Moxifloxacin drops, review next day"
        ],
        [
          "Never",
          "Patch, steroid, anaesthetic drops to take home"
        ],
        [
          "Arc eye",
          "Both eyes, 6-12 hours after welding, heals in 24-72 hours"
        ],
        [
          "Review",
          "24-48 hours; refer if not healed by 72 hours"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Painful watering eye after injury",
        steps: [
          {
            label: "Chemical?",
            detail: "Irrigate at once for 30 minutes before anything else",
            tone: "warn"
          },
          {
            label: "Check visual acuity",
            detail: "One drop of proparacaine if lid spasm is severe"
          },
          {
            label: "Signs of open globe?",
            detail: "Peaked pupil, soft eye, hammering: shield and transfer",
            tone: "decision"
          },
          {
            label: "Stain with fluorescein",
            detail: "Do Seidel test; look for a white spot under the stain"
          },
          {
            label: "Evert the upper lid",
            detail: "Sweep out any particle with a moist bud"
          },
          {
            label: "Corneal particle seen?",
            detail: "Superficial and off-centre: remove; otherwise refer",
            tone: "decision"
          },
          {
            label: "Antibiotic ointment and oral pain relief",
            detail: "Review at 24-48 hours",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Removing a corneal foreign body",
        steps: [
          {
            label: "Proparacaine 0.5%, steady head, good light",
            detail: "Consent; hand resting on the cheek"
          },
          {
            label: "Saline irrigation",
            detail: "For loose particles",
            tone: "good"
          },
          {
            label: "Moist sterile cotton bud",
            detail: "Roll, do not scrub"
          },
          {
            label: "25-26 gauge needle, bevel up",
            detail: "Tangential to the cornea; lift from the edge",
            tone: "decision"
          },
          {
            label: "Leave stubborn rust for 24-48 hours",
            detail: "Refer if deep, central or failed",
            tone: "warn"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Abrasion, ulcer or arc eye",
        columns: [
          "Feature",
          "Abrasion",
          "Ulcer",
          "Arc eye"
        ],
        rows: [
          [
            "Eyes",
            "One",
            "One",
            "Both"
          ],
          [
            "Onset",
            "At injury",
            "1-3 days after injury",
            "6-12 hours after exposure"
          ],
          [
            "Stain",
            "Line or patch",
            "Over a white spot",
            "Diffuse dots"
          ],
          [
            "Healing",
            "24-48 hours",
            "Weeks",
            "24-72 hours"
          ],
          [
            "Action",
            "Ointment, review",
            "Scrape, refer same day",
            "Lubricate, oral pain relief"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Abrasion** is loss of corneal epithelium only; it heals without a scar.",
            "**Foreign body** is usually iron, dust, husk or an insect part.",
            "Small abrasions close in **24-48 hours**.",
            "Plant injury can lead to a **blinding fungal ulcer**."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Grinding** gives surface iron; **hammering** gives penetrating fragments.",
            "**Contact lens** wear brings Pseudomonas risk.",
            "**Welding** without a helmet causes arc eye.",
            "Trichiasis, facial palsy and coma cause **repeated abrasions**."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Pain, watering, **lid spasm and photophobia** start at once.",
            "**Arc eye** starts 6-12 hours later and affects both eyes.",
            "**Pain on waking** weeks later suggests recurrent erosion.",
            "Relief with one anaesthetic drop suggests a **surface cause**."
          ]
        },
        {
          title: "Examination",
          points: [
            "**Visual acuity first**, each eye.",
            "Exclude **open globe**: peaked pupil, shallow chamber, soft eye.",
            "**Fluorescein** with cobalt-blue light shows the defect.",
            "**Seidel test** positive means a leaking wound.",
            "**Evert the upper lid**; vertical scratches mean a particle underneath.",
            "**White under green** means ulcer."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**None** for a simple abrasion.",
            "**CT orbit** for a suspected intraocular fragment.",
            "**Never MRI** if metal is possible.",
            "**Scrape** for stain and culture if there is an infiltrate."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Proparacaine 0.5%** for the procedure only.",
            "Try saline, then a moist bud, then a **tangential 25-26 gauge needle**.",
            "**Chloramphenicol 1% ointment** four times daily for 3-5 days.",
            "**Oral** paracetamol or ibuprofen for pain.",
            "**No patch, no steroid, no anaesthetic drops** to take home."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Remove remaining **rust** at 24-48 hours.",
            "**Lens or plant injury**: moxifloxacin drops four times daily and next-day review.",
            "**Recurrent erosion**: lubricant by day and ointment at night for 6-12 weeks or more.",
            "**Arc eye**: lubricant, oral pain relief, dark glasses."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Open globe**: shield, no pressure, fasting, antiemetic, tetanus, systemic antibiotic, transfer.",
            "**Chemical injury**: irrigate for at least 30 minutes before referral.",
            "**Do not** pull out a protruding object."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Children**: never patch; refer for sedation if they cannot keep still.",
            "**Diabetes**: slow healing, so review daily.",
            "**Pregnancy**: avoid oral NSAIDs from 20 weeks.",
            "**Only-eyed** patients: refer early."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **24-48 hours** until the stain is gone.",
            "**Refer now**: open globe, intraocular fragment, infiltrate, falling vision.",
            "**Within 24 hours**: central, deep or failed removal.",
            "Refer if not healed by **72 hours**.",
            "Prescribe **goggles** as firmly as the ointment."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs for abrasion and foreign body",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Proparacaine 0.5%",
              "1 drop in clinic",
              "Single visit",
              "Never to take home"
            ],
            [
              "Chloramphenicol 1% ointment",
              "Four times daily",
              "3-5 days",
              "Blur; avoid with marrow failure history"
            ],
            [
              "Moxifloxacin 0.5%",
              "1 drop four times daily",
              "5-7 days",
              "For lens or plant injury"
            ],
            [
              "Cyclopentolate 1%",
              "1 drop once or twice daily",
              "1-2 days",
              "Optional; avoid with shallow chamber"
            ],
            [
              "Ketorolac 0.5%",
              "1 drop four times daily",
              "1-2 days at most",
              "Weak evidence; corneal melt if prolonged"
            ],
            [
              "Ibuprofen",
              "400 mg oral three times daily with food",
              "1-3 days",
              "Ulcer, asthma, CKD, pregnancy"
            ]
          ]
        },
        {
          heading: "Stain patterns",
          columns: [
            "Pattern",
            "Meaning"
          ],
          rows: [
            [
              "Line or patch",
              "Simple abrasion"
            ],
            [
              "Vertical lines",
              "Particle under the upper lid"
            ],
            [
              "Diffuse dots, both eyes",
              "Arc eye"
            ],
            [
              "Branching",
              "Herpes simplex"
            ],
            [
              "Over a white spot",
              "Ulcer"
            ],
            [
              "Clear stream in green",
              "Open wound"
            ]
          ]
        },
        {
          heading: "When to refer",
          columns: [
            "Finding",
            "Urgency"
          ],
          rows: [
            [
              "Open globe or intraocular fragment",
              "Immediately"
            ],
            [
              "Infiltrate, pus, reduced vision",
              "Same day"
            ],
            [
              "Central, deep or failed removal",
              "Within 24 hours"
            ],
            [
              "Not healed",
              "At 72 hours"
            ]
          ]
        }
      ],
      remember: [
        "**Vision, stain, evert.**",
        "**No patch, no steroid, no anaesthetic to go.**",
        "**Hammering: CT, not MRI.**",
        "**Vertical lines: look under the lid.**",
        "**Green over white is an ulcer.**",
        "**Needle tangential, hand on cheek.**",
        "**Both eyes at night: arc eye.**"
      ]
    }
  },
  "eye-ent-retinopathy-prematurity-leukocoria": {
    checked: "2026-12",
    updated: [
      "ICROP3 2021: plus disease is a spectrum; aggressive ROP replaces aggressive posterior ROP.",
      "FDA 2023: aflibercept 0.4 mg approved for ROP; prolonged follow-up needed.",
      "RAINBOW 5-year results: less high myopia after ranibizumab 0.2 mg than after laser.",
      "Indian screening rule: under 34 weeks or under 2000 g, first examination before day 30."
    ],
    master: {
      heading: "White pupil and ROP in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Leukocoria",
          "White reflex; retinoblastoma until proved otherwise"
        ],
        [
          "Main causes",
          "Retinoblastoma, cataract, ROP stage 5, PFV, Coats, toxocariasis"
        ],
        [
          "Red reflex test",
          "Dim room, 45 cm, both eyes together; before discharge and each visit"
        ],
        [
          "Abnormal reflex",
          "White, absent, dull or unequal: refer within days"
        ],
        [
          "Retinoblastoma clue",
          "Under 5 years, normal-sized eye, calcified mass"
        ],
        [
          "Avoid",
          "CT where possible, and biopsy always"
        ],
        [
          "Retinoblastoma care",
          "Life, eye, vision: focal, chemotherapy, enucleation; RB1 test"
        ],
        [
          "Congenital cataract",
          "Surgery at 4-6 weeks (one eye), 6-8 weeks (both)"
        ],
        [
          "ROP whom",
          "Under 34 weeks or under 2000 g; 34-36 weeks if sick"
        ],
        [
          "ROP when",
          "Before day 30; at 2-3 weeks for the smallest"
        ],
        [
          "ROP type 1",
          "Zone I with plus or stage 3; zone II stage 2-3 with plus"
        ],
        [
          "ROP treatment",
          "Within 48 hours: laser or anti-VEGF"
        ],
        [
          "Prevention",
          "Oxygen target 90-95%, rubella vaccine, RBSK"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with a white or unequal red reflex",
        steps: [
          {
            label: "Repeat in a dim room at 45 cm",
            detail: "Do not reassure if doubtful"
          },
          {
            label: "Pain, redness, proptosis or bleeding?",
            detail: "If yes, send the same day",
            tone: "decision"
          },
          {
            label: "Phone the paediatric eye centre",
            detail: "Seen within days; track the visit",
            tone: "warn"
          },
          {
            label: "Dilated examination and B-scan",
            detail: "White in the lens or behind it?",
            tone: "decision"
          },
          {
            label: "Cataract",
            detail: "Surgery at 4-6 weeks (one eye) or 6-8 weeks (both)"
          },
          {
            label: "Calcified mass: retinoblastoma",
            detail: "MRI, cancer team, RB1 test; no biopsy",
            tone: "warn"
          },
          {
            label: "Other cause",
            detail: "ROP stage 5, PFV, Coats or toxocariasis: retina specialist"
          }
        ]
      },
      {
        kind: "flow",
        heading: "ROP screening from admission to discharge",
        steps: [
          {
            label: "Under 34 weeks or under 2000 g?",
            detail: "Also 34-36 weeks with a stormy course",
            tone: "decision"
          },
          {
            label: "Book the date on admission",
            detail: "Write it on the chart and discharge card"
          },
          {
            label: "First dilated examination",
            detail: "Before day 30; at 2-3 weeks if under 1200 g",
            tone: "warn"
          },
          {
            label: "Classify zone, stage and plus",
            detail: "Repeat every 1-3 weeks",
            tone: "decision"
          },
          {
            label: "Type 1 or aggressive ROP",
            detail: "Treat within 48 hours by laser or anti-VEGF",
            tone: "warn"
          },
          {
            label: "Vessels mature",
            detail: "Stop; yearly check for myopia and squint",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Cataract, retinoblastoma and advanced ROP",
        columns: [
          "Feature",
          "Congenital cataract",
          "Retinoblastoma",
          "ROP stage 5"
        ],
        rows: [
          [
            "Age seen",
            "Birth to infancy",
            "Under 5 years",
            "3-6 months"
          ],
          [
            "Birth history",
            "Term or preterm",
            "Usually term",
            "Preterm, oxygen"
          ],
          [
            "White seen",
            "In the lens",
            "Behind a clear lens",
            "Behind a clear lens"
          ],
          [
            "Eyes",
            "One or both",
            "One or both",
            "Both"
          ],
          [
            "Key test",
            "Slit lamp, fundus or B-scan",
            "B-scan for calcium, MRI",
            "Indirect ophthalmoscopy"
          ],
          [
            "Treatment",
            "Early surgery, patching",
            "Chemotherapy, focal, enucleation",
            "Vitreoretinal surgery, low vision care"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Leukocoria** is a white pupil reflex; think **retinoblastoma** first.",
            "**Congenital cataract** is the commonest treatable cause.",
            "**ROP** is abnormal retinal vessel growth in preterm babies.",
            "India sees about **1500-2000 new retinoblastomas** a year.",
            "**Early ROP gives no outward sign.**"
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**ROP**: low gestation, low weight, excess oxygen, sepsis, poor weight gain.",
            "**Retinoblastoma**: RB1 mutation on 13q14; both copies lost.",
            "**Cataract**: inherited, rubella, galactosaemia, hypocalcaemia, Down syndrome.",
            "Others: PFV, Coats disease, toxocariasis, coloboma, detachment."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**Phase 1**: high oxygen lowers VEGF, and vessel growth stops.",
            "**Phase 2**: hypoxic retina raises VEGF, and abnormal vessels grow.",
            "Scar tissue contracts and causes **retinal detachment**.",
            "**Bilateral retinoblastoma** always means a germline mutation."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Stages**: line, ridge, new vessels, partial detachment, total detachment.",
            "**Zone I** surrounds the disc and carries the highest risk.",
            "**Plus disease**: dilated veins and twisted arteries.",
            "**Type 1**: zone I with plus or stage 3; zone II stage 2-3 with plus.",
            "**A-ROP** progresses fast and may skip early stages."
          ]
        },
        {
          title: "Examination",
          points: [
            "**Red reflex**: dim room, 45 cm, both eyes together.",
            "Do it **before discharge and at every visit**.",
            "White, absent, dull or unequal is **abnormal**.",
            "**Small eye** suggests PFV; **normal size** suggests retinoblastoma.",
            "Believe the **parent's photograph** even if your test is normal."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**Dilated fundus examination** is needed in every case.",
            "**B-scan** shows calcium in retinoblastoma.",
            "**MRI** of brain and orbits; avoid CT; **never biopsy**.",
            "**Bilateral cataract**: rubella, CMV, glucose, calcium, urine reducing substances."
          ]
        },
        {
          title: "ROP screening",
          points: [
            "**Whom**: under 34 weeks or under 2000 g; sick babies of 34-36 weeks.",
            "**When**: before day 30 of life.",
            "**Smallest babies** (under 1200 g): at 2-3 weeks.",
            "**Repeat** every 1-3 weeks until vessels mature.",
            "Write the **date and place** on the discharge card."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Type 1 ROP**: treat within 48 hours by laser or anti-VEGF.",
            "**Ranibizumab 0.2 mg** suits zone I and aggressive ROP; follow for months.",
            "**Cataract**: surgery at 4-6 weeks for one eye, 6-8 weeks for both.",
            "**Retinoblastoma**: focal treatment, chemotherapy, or enucleation for advanced eyes.",
            "Goals in order: **life, eye, vision**."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Pain, redness, proptosis or bleeding** with a white pupil: same day.",
            "**Germline retinoblastoma** brings later osteosarcoma.",
            "**ROP survivors** get myopia, squint, glaucoma and late detachment.",
            "**Delayed cataract surgery** causes permanent amblyopia."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "**White reflex**: seen within days, with a phone call and tracking.",
            "**Overdue ROP check**: within 24-48 hours.",
            "**Siblings** of germline cases are examined from birth.",
            "**RBSK and DEIC** link screening to treatment.",
            "**Oxygen target 90-95%** prevents ROP."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs used in ROP and leukocoria",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Cyclopentolate 0.5% + phenylephrine 2.5%",
              "1 drop each eye",
              "2-3 times before screening",
              "Apnoea, raised blood pressure"
            ],
            [
              "Ranibizumab",
              "0.2 mg into the vitreous",
              "Single dose",
              "Late reactivation, infection"
            ],
            [
              "Bevacizumab",
              "0.625 mg into the vitreous, off-label",
              "Single dose",
              "Systemic VEGF suppression"
            ],
            [
              "Aflibercept",
              "0.4 mg into the vitreous",
              "Single dose",
              "Prolonged monitoring"
            ],
            [
              "Vincristine, etoposide, carboplatin",
              "IV by weight (oncology)",
              "Usually 6 cycles",
              "Neutropenia, hearing and kidney toxicity"
            ]
          ]
        },
        {
          heading: "White pupil: what is it",
          columns: [
            "Condition",
            "Clue"
          ],
          rows: [
            [
              "Retinoblastoma",
              "Under 5 years, calcium on B-scan"
            ],
            [
              "Congenital cataract",
              "White in the lens"
            ],
            [
              "ROP stage 5",
              "Preterm, both eyes"
            ],
            [
              "Persistent fetal vasculature",
              "One small eye, term baby"
            ],
            [
              "Coats disease",
              "Boy, one eye, yellow exudate"
            ],
            [
              "Toxocariasis",
              "Older child, puppy contact"
            ]
          ]
        },
        {
          heading: "Dates to remember",
          columns: [
            "Event",
            "Time"
          ],
          rows: [
            [
              "ROP first examination",
              "Before day 30"
            ],
            [
              "ROP, smallest babies",
              "2-3 weeks"
            ],
            [
              "Type 1 ROP treatment",
              "Within 48 hours"
            ],
            [
              "One-sided cataract surgery",
              "4-6 weeks of age"
            ],
            [
              "Bilateral cataract surgery",
              "6-8 weeks of age"
            ]
          ]
        }
      ],
      remember: [
        "**34 weeks, 2000 g, 30 days, 48 hours.**",
        "**White pupil: retinoblastoma first.**",
        "**No CT, no biopsy.**",
        "**Life, eye, vision.**",
        "**Line, ridge, vessels, partial, total**: ROP stages 1-5.",
        "**Oxygen is a drug.**",
        "**Believe the photograph.**"
      ]
    }
  },
};

export default revision;
