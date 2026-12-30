import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-hiccups": {
    checked: "2026-12",
    updated: [
      "Steger systematic review 2015: baclofen and gabapentin suggested first; metoclopramide and chlorpromazine in reserve",
      "JAMA Network Open 2021: FISST device, 92% self-reported success, no control group",
      "Scottish Palliative Care Guidelines (web edition): review at 3 days; baclofen 5-20 mg 8-hourly as required"
    ],
    master: {
      heading: "Hiccups in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Involuntary diaphragm and intercostal contraction cut short by glottic closure"
        ],
        [
          "Classes",
          "Acute under 48 hours; persistent over 48 hours; intractable over 1 month"
        ],
        [
          "Reflex arc",
          "In: vagus, phrenic, T6-T12. Centre: medulla, C3-C5. Out: phrenic, recurrent laryngeal"
        ],
        [
          "Peripheral causes",
          "GERD, distension, obstruction, liver abscess, basal pneumonia, inferior MI, goitre, ear hair"
        ],
        [
          "Central causes",
          "Lateral medullary infarct, tumour, NMOSD, encephalitis"
        ],
        [
          "Systemic causes",
          "Uraemia, low sodium or calcium, dexamethasone, midazolam, opioids"
        ],
        [
          "Examination",
          "Ear, neck, chest, abdomen, cranial nerves"
        ],
        [
          "Tests",
          "CBC, glucose, creatinine, electrolytes, calcium, LFT, ECG, chest X-ray; then endoscopy or MRI"
        ],
        [
          "Simple measures",
          "Breath-holding, iced water, Valsalva, small meals"
        ],
        [
          "Drugs",
          "Baclofen 5 mg or gabapentin 100-300 mg three times daily; metoclopramide 10 mg; chlorpromazine 25 mg"
        ],
        [
          "Avoid",
          "Baclofen in dialysis; dopamine blockers in Parkinson disease; metoclopramide in obstruction"
        ],
        [
          "Refer",
          "Brainstem signs, MI, sepsis, obstruction, weight loss, dysphagia"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to a patient with hiccups",
        steps: [
          {
            label: "Confirm hiccup and fix the duration",
            detail: "Exclude choking, belching and gasping",
            tone: "neutral"
          },
          {
            label: "Over 48 hours or any red flag?",
            detail: "No: physical measures and reassurance",
            tone: "decision"
          },
          {
            label: "Look for danger first",
            detail: "ECG, neurology, abdomen, hydration, sensorium",
            tone: "warn"
          },
          {
            label: "Examine ear, neck, chest and abdomen",
            detail: "Review steroids, sedatives, opioids",
            tone: "neutral"
          },
          {
            label: "Basic tests",
            detail: "CBC, glucose, creatinine, electrolytes, calcium, LFT, chest X-ray",
            tone: "neutral"
          },
          {
            label: "Cause found?",
            detail: "Treat it; if none, endoscopy and MRI brainstem as guided",
            tone: "decision"
          },
          {
            label: "Start one drug and review at 3 days",
            detail: "Baclofen or gabapentin; metoclopramide if gastric stasis",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        caption: "Evidence is weak at every step",
        steps: [
          {
            label: "Physical measures",
            detail: "Breath-holding, iced water, Valsalva",
            tone: "neutral"
          },
          {
            label: "Treat the cause",
            detail: "PPI, decompression, electrolytes, stop culprit drug",
            tone: "neutral"
          },
          {
            label: "Baclofen or gabapentin",
            detail: "5 mg three times daily, or 100-300 mg three times daily",
            tone: "neutral"
          },
          {
            label: "Metoclopramide or haloperidol",
            detail: "10 mg every 8 hours, or 0.5-1 mg as required",
            tone: "neutral"
          },
          {
            label: "Chlorpromazine",
            detail: "25 mg three to four times daily; watch BP and QT",
            tone: "warn"
          },
          {
            label: "Specialist",
            detail: "Phrenic nerve block, vagal stimulation",
            tone: "neutral"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Causes of persistent hiccups",
        root: "Hiccups over 48 hours",
        arms: [
          {
            label: "Peripheral",
            tone: "neutral",
            steps: [
              "GERD, distension, obstruction",
              "Liver abscess, basal pneumonia, inferior MI",
              "Goitre, nodes, hair on eardrum"
            ]
          },
          {
            label: "Central",
            tone: "warn",
            steps: [
              "Lateral medullary infarct",
              "Tumour, encephalitis",
              "NMOSD area postrema syndrome"
            ]
          },
          {
            label: "Systemic",
            tone: "decision",
            steps: [
              "Uraemia, low sodium, low calcium",
              "Dexamethasone, midazolam, opioids",
              "Alcohol"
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
            "**Hiccup** is a diaphragm spasm cut short by glottic closure.",
            "**Persistent** means over 48 hours; **intractable** means over 1 month.",
            "Brief bouts are harmless and need no tests.",
            "Long bouts are commoner in **men** and in advanced illness."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Gastric**: distension, GERD, gastroparesis, obstruction and cancer.",
            "**Diaphragm**: liver abscess, basal pneumonia and inferior MI.",
            "**Ear**: hair or foreign body stimulates the auricular branch of the vagus.",
            "**Brainstem**: lateral medullary infarct, tumour and NMOSD.",
            "**Metabolic**: uraemia, hyponatraemia and hypocalcaemia.",
            "**Drugs**: dexamethasone, midazolam, opioids and chemotherapy."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**Afferents** are the vagus, phrenic and sympathetic T6-T12.",
            "The **centre** lies in the medulla, with links to C3-C5.",
            "**Efferents** are the phrenic and recurrent laryngeal nerves.",
            "**GABA** inhibits the arc, so baclofen helps.",
            "**Dopamine** promotes it, so chlorpromazine and metoclopramide help.",
            "High **PaCO2** suppresses hiccups; this is why breath-holding works."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Ask duration, relation to meals and whether hiccups **continue in sleep**.",
            "Ask about vertigo, dysphagia, chest pain, fever, vomiting and weight loss.",
            "**Hiccups with intractable vomiting** over 48 hours suggest area postrema syndrome.",
            "Check every new drug, especially a **steroid course**."
          ]
        },
        {
          title: "Examination",
          points: [
            "Do **otoscopy** in every persistent case.",
            "Feel the neck for goitre, nodes and masses.",
            "Look for hepatic tenderness, distension and succussion splash.",
            "Test cranial nerves, gait and sensation for a **brainstem lesion**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "First: CBC, glucose, **creatinine, electrolytes, calcium**, LFT, ECG and chest X-ray.",
            "Ultrasound if fever, pain or hepatomegaly is present.",
            "**Endoscopy** for alarm features or no cause found.",
            "**MRI brainstem** for any neurological sign; CT can miss medullary infarct."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Treat the **cause** and stop the culprit drug.",
            "Try **breath-holding, iced water and Valsalva**; never press the eyeballs.",
            "**Omeprazole 20 mg** once or twice daily if reflux is likely.",
            "**Baclofen 5 mg** three times daily, raised to 10 mg three times daily.",
            "Or **gabapentin 100-300 mg** three times daily.",
            "Review at **3 days** and change if no better."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Metoclopramide 10 mg** every 8 hours for gastric stasis, up to 5 days.",
            "**Chlorpromazine 25 mg** three to four times daily is kept in reserve.",
            "**Haloperidol 0.5-1 mg** as required is a palliative option.",
            "Severe cases: slow IV chlorpromazine infusion, lying flat, with BP monitoring.",
            "Refractory: specialist **phrenic nerve block**."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Dialysis**: avoid baclofen because it causes encephalopathy.",
            "**Parkinson disease**: avoid metoclopramide, haloperidol and chlorpromazine.",
            "**Pregnancy**: physical measures and reflux care first.",
            "**Infants**: burp and reassure.",
            "**Elderly**: lowest dose; watch for falls and confusion."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer the same day for **brainstem signs, MI, sepsis or obstruction**.",
            "Refer to gastroenterology for dysphagia, bleeding or weight loss.",
            "Watch sleep, weight, mood and sedation at each review.",
            "Taper baclofen; **never stop it suddenly**."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs for hiccups",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Baclofen",
              "5 mg orally three times daily, to 10 mg",
              "Taper when settled",
              "Sedation, falls; avoid in dialysis"
            ],
            [
              "Gabapentin",
              "100-300 mg orally three times daily",
              "Titrate, then taper",
              "Drowsiness; reduce in CKD"
            ],
            [
              "Metoclopramide",
              "10 mg orally every 8 hours",
              "Up to 5 days",
              "Dystonia; avoid in Parkinson disease, obstruction"
            ],
            [
              "Chlorpromazine",
              "25 mg orally three to four times daily",
              "Short course",
              "Hypotension, QT prolongation, sedation"
            ],
            [
              "Haloperidol",
              "0.5-1 mg as required; 1-3 mg at bedtime",
              "Review at 3 days",
              "QT prolongation, parkinsonism"
            ]
          ]
        },
        {
          heading: "Classification",
          columns: [
            "Type",
            "Duration",
            "Action"
          ],
          rows: [
            [
              "Acute",
              "Under 48 hours",
              "Reassure"
            ],
            [
              "Persistent",
              "Over 48 hours",
              "Find the cause"
            ],
            [
              "Intractable",
              "Over 1 month",
              "Specialist work-up"
            ]
          ]
        },
        {
          heading: "Cause and clue",
          columns: [
            "Cause",
            "Clue"
          ],
          rows: [
            [
              "GERD",
              "Heartburn, after meals"
            ],
            [
              "Lateral medullary infarct",
              "Vertigo, crossed sensory loss"
            ],
            [
              "Liver abscess",
              "Fever, right upper pain"
            ],
            [
              "Uraemia",
              "Oliguria, asterixis"
            ],
            [
              "Ear foreign body",
              "Seen on otoscopy"
            ],
            [
              "Steroid",
              "Began after dexamethasone"
            ]
          ]
        }
      ],
      remember: [
        "**48 hours and 1 month** are the two cut-offs.",
        "**VPS in, PR out**: Vagus, Phrenic, Sympathetic in; Phrenic, Recurrent laryngeal out.",
        "**Always look in the ear.**",
        "**Central: baclofen. Gastric: metoclopramide.**",
        "**No baclofen on dialysis.**",
        "Hiccups plus vertigo: think **Wallenberg syndrome**.",
        "Evidence for every drug is **weak**; say so."
      ]
    }
  },
  "symptom-approach-dry-mouth-taste": {
    checked: "2026-12",
    updated: [
      "BSR 2024 Sjögren disease guideline: pilocarpine 5 mg once daily, rising to three or four times daily; hydroxychloroquine trial for 6-12 months",
      "ISOO/MASCC/ASCO 2021: tissue-sparing radiotherapy first; pilocarpine or cevimeline may be offered after radiation",
      "ACR/EULAR 2016 remains the classification: 4 or more points"
    ],
    master: {
      heading: "Dry mouth and taste in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definitions",
          "Xerostomia is felt; hyposalivation is measured (0.1 mL/min or less); dysgeusia is distorted taste"
        ],
        [
          "Causes of dryness",
          "5 Ds: Drugs, Dehydration, Diabetes, Disease of glands, Destruction by radiation"
        ],
        [
          "Causes of altered taste",
          "Smell loss, drugs, oral disease, deficiency, nerve lesion"
        ],
        [
          "Mechanism",
          "M3 blockade or gland loss lowers saliva; tastants need saliva to dissolve"
        ],
        [
          "Taste nerves",
          "VII front two-thirds, IX back third, X epiglottis"
        ],
        [
          "Key history",
          "Drug timeline, dry biscuit test, dry eyes, polyuria, smell"
        ],
        [
          "Key signs",
          "Mirror sticks, root caries, candida, parotid swelling"
        ],
        [
          "First tests",
          "HbA1c, CBC, creatinine, LFT, TSH, ferritin, B12"
        ],
        [
          "Sicca tests",
          "Sialometry, Schirmer, anti-Ro, lip biopsy; score 4 or more"
        ],
        [
          "Dry mouth care",
          "Change drug, water, sugar-free gum, substitute, fluoride"
        ],
        [
          "Pilocarpine",
          "5 mg once daily to three or four times daily; avoid in asthma, iritis, angle closure"
        ],
        [
          "Taste care",
          "Stop drug, treat mouth, correct deficiency, olfactory training"
        ],
        [
          "Refer",
          "Gland mass, one-sided nerve signs, Sjögren disease, ulcer over 2 weeks"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to dry mouth",
        steps: [
          {
            label: "Confirm dryness",
            detail: "Mirror sticks, no saliva pool, needs water with dry food",
            tone: "neutral"
          },
          {
            label: "Any emergency?",
            detail: "DKA, anticholinergic toxicity, botulism",
            tone: "warn"
          },
          {
            label: "Review every drug",
            detail: "Is there an anticholinergic or diuretic?",
            tone: "decision"
          },
          {
            label: "Check glucose, HbA1c and basic tests",
            detail: "CBC, creatinine, LFT, TSH",
            tone: "neutral"
          },
          {
            label: "Dry eyes, gland swelling or arthralgia?",
            detail: "Anti-Ro, Schirmer, sialometry; HIV and hepatitis C",
            tone: "decision"
          },
          {
            label: "Protect teeth and moisten",
            detail: "Fluoride, sugar-free gum, saliva substitute",
            tone: "good"
          },
          {
            label: "Residual gland function?",
            detail: "Pilocarpine 5 mg once daily, then raise",
            tone: "neutral"
          }
        ]
      },
      {
        kind: "flow",
        heading: "Approach to altered taste",
        steps: [
          {
            label: "Test four basic tastes and smell",
            detail: "Each side of the tongue",
            tone: "neutral"
          },
          {
            label: "Basic tastes normal?",
            detail: "Smell loss: examine the nose, olfactory training",
            tone: "decision"
          },
          {
            label: "New drug?",
            detail: "Metronidazole, ACE inhibitor, metformin, terbinafine",
            tone: "decision"
          },
          {
            label: "Look in the mouth",
            detail: "Candida, caries, dryness, glossitis",
            tone: "neutral"
          },
          {
            label: "Blood tests",
            detail: "HbA1c, CBC, creatinine, TSH, B12, ferritin",
            tone: "neutral"
          },
          {
            label: "One-sided or other nerve signs?",
            detail: "Ear examination and MRI brain",
            tone: "warn"
          },
          {
            label: "Treat the cause and watch weight",
            detail: "Recovery takes weeks to months",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Drug dryness or Sjögren disease?",
        columns: [
          "Feature",
          "Drug-induced",
          "Sjögren disease"
        ],
        rows: [
          [
            "Onset",
            "After a new drug",
            "Slow, over months"
          ],
          [
            "Eyes",
            "Usually mild",
            "Dry, gritty"
          ],
          [
            "Parotids",
            "Normal",
            "May be swollen"
          ],
          [
            "Joints and fatigue",
            "Absent",
            "Common"
          ],
          [
            "Anti-Ro",
            "Negative",
            "Often positive"
          ],
          [
            "Treatment",
            "Change the drug",
            "Moisten, pilocarpine, rheumatology"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Xerostomia** is the feeling of dryness; **hyposalivation** is measured low flow.",
            "**Dysgeusia** is distorted taste and **ageusia** is lost taste.",
            "About **one in five** adults reports dry mouth.",
            "Most people who say taste is lost have lost **smell**."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Drugs** are the commonest cause: tricyclics, antihistamines, antipsychotics, oxybutynin and diuretics.",
            "**Diabetes and dehydration** come next; check glucose the same day.",
            "**Gland disease**: Sjögren disease, HIV, hepatitis C, sarcoidosis and IgG4 disease.",
            "**Radiotherapy** destroys glands; the parotid is most sensitive.",
            "**Taste drugs**: metronidazole, clarithromycin, ACE inhibitors, metformin and terbinafine.",
            "**Deficiency** of zinc, B12 or iron also alters taste."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**M3 receptors** drive watery saliva; blocking them causes dryness.",
            "Resting flow is about **0.3-0.4 mL/min**, mostly submandibular.",
            "Less saliva means more **caries, candida** and swallowing trouble.",
            "**Taste nerves**: VII front two-thirds, IX back third, X epiglottis.",
            "Taste cells renew about every **10 days**."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**ACR/EULAR 2016** needs 4 or more points for Sjögren disease.",
            "**Anti-Ro** gives 3 points and lip biopsy gives 3.",
            "Eye staining, **Schirmer 5 mm or less** and saliva 0.1 mL/min or less give 1 each.",
            "Previous neck radiotherapy and active hepatitis C are exclusions."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Ask if a **dry biscuit** can be eaten without water.",
            "Match the start of symptoms to **new drugs**, infection or dental work.",
            "Ask about dry eyes, joint pain, polyuria, smell and snoring.",
            "Salt, sugar, sour and bitter felt normally means **taste is intact**."
          ]
        },
        {
          title: "Examination",
          points: [
            "A **mirror sticks** to the cheek and no saliva pools under the tongue.",
            "Look for **root caries**, candida, fissured tongue and glossitis.",
            "Feel both parotids; a **hard fixed gland** suggests cancer.",
            "Check nose, ears and cranial nerves I, V, VII, IX and X."
          ]
        },
        {
          title: "Investigations",
          points: [
            "First: **HbA1c, CBC, creatinine, LFT and TSH**; add ferritin and B12.",
            "Sicca features: **anti-Ro, ANA, Schirmer and sialometry**.",
            "Offer HIV and hepatitis C tests if glands are swollen.",
            "**MRI brain** for one-sided taste loss or other nerve signs."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Change the culprit drug** before adding another.",
            "Sips of water, **sugar-free gum**, humidity and saliva substitute.",
            "**Fluoride** paste and dental review every 3-6 months.",
            "**Nystatin** four times daily for 7-14 days for candidiasis.",
            "For smell loss, **olfactory training** twice daily for at least 3 months."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Pilocarpine 5 mg** once daily, raised to three or four times daily.",
            "Avoid it in **uncontrolled asthma, acute iritis and angle-closure glaucoma**.",
            "**Zinc** only if deficiency is likely; evidence is mixed.",
            "Burning mouth: **clonazepam 1 mg** sucked and spat out, short term.",
            "Sjögren fatigue or systemic symptoms: **hydroxychloroquine** trial for 6-12 months."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "Dry mouth with vomiting and drowsiness: think **DKA**.",
            "Diplopia, dysphagia and descending weakness: think **botulism**.",
            "Persistent parotid swelling or purpura in Sjögren disease: think **lymphoma**.",
            "Anti-Ro in pregnancy: **1-2% risk** of fetal heart block.",
            "Refer any mouth ulcer or patch lasting over **2 weeks**."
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
              "Pilocarpine",
              "5 mg orally once daily, to three or four times daily",
              "Judge at 8-12 weeks",
              "Sweating; avoid in asthma, iritis, angle closure"
            ],
            [
              "Nystatin",
              "400,000-600,000 units orally four times daily",
              "7-14 days",
              "Nausea; remove dentures"
            ],
            [
              "Fluconazole",
              "100-200 mg orally once daily",
              "7-14 days",
              "Interactions, QT prolongation; avoid in pregnancy"
            ],
            [
              "Zinc sulfate",
              "220 mg orally once daily",
              "Up to 3 months",
              "Nausea, copper deficiency"
            ],
            [
              "Clonazepam",
              "1 mg sucked and spat out, up to three times daily",
              "Short term",
              "Drowsiness, dependence"
            ]
          ]
        },
        {
          heading: "ACR/EULAR 2016 (4 or more)",
          columns: [
            "Item",
            "Points"
          ],
          rows: [
            [
              "Anti-Ro/SSA positive",
              "3"
            ],
            [
              "Lip biopsy focus score 1 or more",
              "3"
            ],
            [
              "Ocular staining 5 or more",
              "1"
            ],
            [
              "Schirmer 5 mm or less in 5 minutes",
              "1"
            ],
            [
              "Saliva 0.1 mL/min or less",
              "1"
            ]
          ]
        },
        {
          heading: "Cause and clue",
          columns: [
            "Cause",
            "Clue"
          ],
          rows: [
            [
              "Drug",
              "New tablet before onset"
            ],
            [
              "Diabetes",
              "Thirst, polyuria"
            ],
            [
              "Sjögren disease",
              "Dry eyes, parotid swelling"
            ],
            [
              "Mouth breathing",
              "Dry only on waking"
            ],
            [
              "Smell loss",
              "Basic tastes normal"
            ],
            [
              "Burning mouth",
              "Normal mucosa"
            ]
          ]
        }
      ],
      remember: [
        "**5 Ds**: Drugs, Dehydration, Diabetes, Disease of glands, Destruction.",
        "**Felt or measured?** Xerostomia or hyposalivation.",
        "**7 front, 9 back, 10 epiglottis** for taste.",
        "**Ro 3, biopsy 3, the rest 1 each; 4 wins.**",
        "**Drug chart before ANA.**",
        "**Test smell** in every taste complaint.",
        "No **lemon drops** if the patient has teeth."
      ]
    }
  },
  "symptom-approach-oropharyngeal-dysphagia-elderly": {
    checked: "2026-12",
    updated: [
      "AHA/ASA 2026 stroke guideline: swallow screen before oral intake; pharyngeal electrical stimulation in selected patients",
      "UEG/ESNM 2025: VFSS and FEES are the instrumental tests of choice",
      "RCSLT 2024: thickened fluids are not a blanket or first-line measure"
    ],
    master: {
      heading: "Swallowing difficulty in the elderly in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Difficulty starting the swallow or moving the bolus safely to the upper oesophagus"
        ],
        [
          "Causes",
          "Stroke, Parkinson disease, dementia, sarcopenia, myasthenia, MND, cancer, pouch, drugs"
        ],
        [
          "Mechanism",
          "Late airway closure causes aspiration; weak push leaves residue"
        ],
        [
          "Symptoms",
          "Cough, wet voice, slow meals, weight loss, repeated pneumonia"
        ],
        [
          "Screen",
          "EAT-10 of 3 or more; 90 mL water swallow test"
        ],
        [
          "Examination",
          "Alertness, mouth, voice, cough, cranial nerves, chest"
        ],
        [
          "Instrumental test",
          "VFSS or FEES; PAS 8 is silent aspiration"
        ],
        [
          "First steps",
          "Upright, small sips, oral hygiene, drug review, speech-language pathologist"
        ],
        [
          "Texture",
          "Least restrictive IDDSI level; thickener only after assessment"
        ],
        [
          "Nutrition",
          "30 kcal/kg/day, protein 1 g/kg/day or more, MNA-SF"
        ],
        [
          "Tube",
          "NG if unsafe; PEG if beyond 4 weeks; hand feeding in advanced dementia"
        ],
        [
          "Pneumonia",
          "Amoxicillin-clavulanate 1.2 g IV every 8 hours for 5-7 days"
        ],
        [
          "Refer",
          "Stroke, cancer signs, bulbar signs, silent aspiration"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Older person who coughs at meals",
        steps: [
          {
            label: "Is this an emergency?",
            detail: "Choking, stroke, SpO2 below 94%, myasthenic crisis",
            tone: "warn"
          },
          {
            label: "Timing: immediate or delayed?",
            detail: "Seconds later behind the sternum: oesophageal pathway",
            tone: "decision"
          },
          {
            label: "EAT-10 and drug review",
            detail: "3 or more is abnormal",
            tone: "neutral"
          },
          {
            label: "Alert and upright? Water swallow test",
            detail: "Teaspoons first, then 90 mL",
            tone: "decision"
          },
          {
            label: "Fail, or pass with repeated pneumonia",
            detail: "VFSS or FEES",
            tone: "neutral"
          },
          {
            label: "Find the cause",
            detail: "Neurology, ENT, sarcopenia, MRI or antibodies as guided",
            tone: "neutral"
          },
          {
            label: "Individual plan",
            detail: "Posture, exercises, oral care, texture, nutrition, carer training",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Feeding ladder",
        caption: "Use the lowest rung that is safe and wanted",
        steps: [
          {
            label: "Normal food with safe feeding habits",
            detail: "Upright, small bites, clean mouth",
            tone: "neutral"
          },
          {
            label: "Posture and swallow exercises",
            detail: "Chin tuck, head turn to weak side, Shaker",
            tone: "neutral"
          },
          {
            label: "Modified texture",
            detail: "Least restrictive IDDSI level; review often",
            tone: "neutral"
          },
          {
            label: "Nasogastric tube",
            detail: "Short term; confirm pH 5.5 or less or X-ray",
            tone: "decision"
          },
          {
            label: "PEG",
            detail: "Beyond about 4 weeks with suitable goals",
            tone: "decision"
          },
          {
            label: "Advanced dementia: careful hand feeding",
            detail: "No PEG; comfort and dignity",
            tone: "good"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Causes of oropharyngeal dysphagia",
        root: "Trouble starting the swallow",
        arms: [
          {
            label: "Neurological",
            tone: "warn",
            steps: [
              "Stroke",
              "Parkinson disease, dementia",
              "Motor neurone disease"
            ]
          },
          {
            label: "Muscular",
            tone: "neutral",
            steps: [
              "Sarcopenia after illness",
              "Myasthenia gravis",
              "Myositis, thyroid disease"
            ]
          },
          {
            label: "Structural",
            tone: "decision",
            steps: [
              "Head and neck cancer",
              "Zenker diverticulum",
              "Radiotherapy fibrosis, osteophytes"
            ]
          },
          {
            label: "Drugs",
            tone: "neutral",
            steps: [
              "Antipsychotics, benzodiazepines",
              "Opioids",
              "Anticholinergics (dry mouth)"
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
            "**Oropharyngeal dysphagia** is trouble starting or safely transferring the swallow.",
            "**Presbyphagia** is the slower but safe swallow of normal ageing.",
            "**Aspiration** goes below the vocal cords; **silent aspiration** causes no cough.",
            "Up to **half of acute stroke** patients are affected.",
            "Indian community studies report **9.9% to 36.6%**, depending on method."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Stroke** is the main sudden cause.",
            "**Parkinson disease, dementia and motor neurone disease** cause slow onset.",
            "**Sarcopenic dysphagia** follows illness, fasting and bed rest.",
            "**Myasthenia** gives dysphagia that worsens through the meal.",
            "**Structural**: head and neck cancer, Zenker diverticulum, radiotherapy.",
            "**Drugs**: antipsychotics, benzodiazepines, opioids and anticholinergics."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "The pharyngeal phase takes about **1 second** and is run by the medulla.",
            "**Late laryngeal closure** lets thin liquid into the airway.",
            "**Weak tongue and pharynx** leave residue that is aspirated later.",
            "Pneumonia needs aspiration, a **dirty mouth** and a weak host.",
            "Poor intake causes sarcopenia, which weakens the swallow further."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Cough, choking, **wet voice**, nasal regurgitation and drooling.",
            "Hidden signs: meals over **30 minutes**, weight loss and repeated chest infection.",
            "**Thin liquids worse** suggests a neuromuscular cause.",
            "**Late regurgitation with bad breath** suggests Zenker diverticulum.",
            "**EAT-10 of 3 or more** is abnormal."
          ]
        },
        {
          title: "Examination",
          points: [
            "Check **alertness** first; never test a drowsy patient by mouth.",
            "Look at teeth, dentures, candida, tongue wasting and fasciculation.",
            "Listen to voice, speech and **strength of cough**.",
            "**Gag reflex** does not predict a safe swallow.",
            "**Water swallow test**: cough, wet voice or stopping within 90 mL is a fail."
          ]
        },
        {
          title: "Investigations",
          points: [
            "CBC, glucose, creatinine, electrolytes, TSH, B12 and chest X-ray.",
            "**MNA-SF** for nutrition; albumin is not a nutrition test.",
            "**VFSS or FEES** is the instrumental test of choice.",
            "**Barium swallow before endoscopy** if a pouch is suspected.",
            "MRI brain, AChR antibody, CK or ENT endoscopy as the signs direct."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Treat the cause and **stop sedating drugs**.",
            "Sit **upright at 90 degrees** and stay up for 30 minutes after food.",
            "Small sips and bites, quiet room, no rushing.",
            "**Oral hygiene** at least twice daily; remove dentures at night.",
            "Speech-language pathologist for **chin tuck, head turn and exercises**.",
            "**Least restrictive** safe texture; never crush modified-release tablets."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Thickened fluids** cut aspiration, but fewer pneumonias or deaths are not proven.",
            "Give about **30 kcal/kg/day** and at least 1 g/kg/day protein.",
            "**NG tube** if unsafe; **PEG** if needed beyond about 4 weeks.",
            "**Advanced dementia**: careful hand feeding, not PEG.",
            "**Levodopa** 45-60 minutes and **pyridostigmine** 30-60 minutes before meals."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Stroke**: swallow screen before any food, drink or tablet.",
            "**Choking**: 5 back blows, then 5 abdominal thrusts; CPR if unresponsive.",
            "**Aspiration pneumonia**: amoxicillin-clavulanate 1.2 g IV every 8 hours for 5-7 days.",
            "**Refeeding risk**: thiamine first, start about 10 kcal/kg/day, check phosphate daily."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "**ENT urgently** for hoarseness over 3 weeks, neck mass or painful progression.",
            "**Neurology** for new bulbar signs or fatigable weakness.",
            "Review weight, chest, mouth, hydration and carer in **1-2 weeks**.",
            "Give **influenza and pneumococcal** vaccines.",
            "Link to **NPHCE** clinics and home care."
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
              "Pyridostigmine",
              "30-60 mg orally every 4-6 hours before meals",
              "Long term, by neurologist",
              "Diarrhoea, bradycardia; avoid in obstruction"
            ],
            [
              "Levodopa-carbidopa",
              "100/25 mg orally three times daily",
              "Long term; never stop suddenly",
              "Nausea, low BP, dyskinesia"
            ],
            [
              "Glycopyrrolate",
              "1 mg orally two to three times daily",
              "Review at 1-2 weeks",
              "Constipation, retention"
            ],
            [
              "Amoxicillin-clavulanate",
              "1.2 g IV every 8 hours",
              "5-7 days in total",
              "Diarrhoea, cholestasis, allergy"
            ],
            [
              "Thiamine",
              "200-300 mg daily",
              "First 10 days of refeeding",
              "Rare IV anaphylaxis"
            ]
          ]
        },
        {
          heading: "Oropharyngeal or oesophageal?",
          columns: [
            "Feature",
            "Oropharyngeal",
            "Oesophageal"
          ],
          rows: [
            [
              "Timing",
              "Within 1 second",
              "Seconds later"
            ],
            [
              "Clue",
              "Cough, wet voice",
              "Sticks behind sternum"
            ],
            [
              "Cause",
              "Stroke, Parkinson disease",
              "Cancer, stricture"
            ],
            [
              "Test",
              "VFSS or FEES",
              "Endoscopy"
            ]
          ]
        },
        {
          heading: "Tools and cut-offs",
          columns: [
            "Tool",
            "Meaning"
          ],
          rows: [
            [
              "EAT-10",
              "3 or more is abnormal"
            ],
            [
              "Water swallow test",
              "Cough or wet voice is a fail"
            ],
            [
              "GUSS",
              "0-9 severe, 20 normal"
            ],
            [
              "PAS",
              "6-8 aspiration, 8 silent"
            ],
            [
              "MNA-SF",
              "0-7 malnourished, 8-11 at risk"
            ]
          ]
        }
      ],
      remember: [
        "**Screen before you feed.**",
        "**Gag is not a swallow test.**",
        "**Turn to the weak side.**",
        "**Clean mouth, clean lungs.**",
        "**Thickener is an option, not a reflex.**",
        "**Hand feeding, not PEG, in advanced dementia.**",
        "**Barium before scope** for a pouch.",
        "Repeated right lower lobe pneumonia: think **silent aspiration**."
      ]
    }
  },
};

export default revision;
