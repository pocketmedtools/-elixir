import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-intellectual-disability": {
    "checked": "2026-12",
    "updated": [
      "DEPwD, 18 November 2026: revised disability assessment guidelines replace March 2024 norms (percentages taken from press report)",
      "RPwD Amendment Rules, October 2024: portal application, 3-month limit, colour-coded UDID card",
      "Exome sequencing moving to first or second tier for genetic diagnosis"
    ],
    "master": {
      "heading": "Intellectual disability on one page",
      "columns": [
        "Heading",
        "What to write"
      ],
      "rows": [
        [
          "Definition",
          "Intellectual plus adaptive deficit, onset in developmental period"
        ],
        [
          "Under 5 years",
          "Call it global developmental delay"
        ],
        [
          "Prevalence",
          "About 2% in an Indian meta-analysis"
        ],
        [
          "Causes",
          "Down, fragile X, infection, asphyxia, hypothyroidism, encephalitis"
        ],
        [
          "Severity",
          "Mild 50-69; moderate 35-49; severe 20-34; profound under 20"
        ],
        [
          "First tests",
          "Hearing, vision, TSH, developmental test"
        ],
        [
          "Formal tests",
          "Binet-Kamat, MISIC, VSMS"
        ],
        [
          "Management",
          "Early intervention, schooling, parent training, treat comorbidity"
        ],
        [
          "Behaviour",
          "Find pain; ABC chart; risperidone last"
        ],
        [
          "Certificate",
          "50, 75, 90, 100%; borderline 25%; benchmark 40%"
        ],
        [
          "UDID colours",
          "White under 40, yellow 40 to under 80, blue 80 or more"
        ],
        [
          "Law",
          "RPwD 2016, National Trust 1999; not mental illness under MHCA 2017"
        ],
        [
          "Prevention",
          "Folic acid, iodine, rubella vaccine, safe birth, newborn TSH"
        ]
      ]
    },
    "flows": [
      {
        "kind": "flow",
        "heading": "Child with slow development",
        "steps": [
          {
            "label": "Confirm delay in two or more domains",
            "detail": "Trivandrum chart, Denver II, RBSK list"
          },
          {
            "label": "Any regression, seizure or big head?",
            "detail": "Refer urgently",
            "tone": "warn"
          },
          {
            "label": "Hearing, vision and TSH",
            "detail": "Treat at once if abnormal"
          },
          {
            "label": "Formal IQ and adaptive testing",
            "detail": "After 5 years for a firm label",
            "tone": "decision"
          },
          {
            "label": "Find the cause",
            "detail": "Microarray or exome, FMR1; MRI if indicated"
          },
          {
            "label": "DEIC therapy, school plan, UDID application",
            "tone": "good"
          }
        ]
      },
      {
        "kind": "ladder",
        "heading": "Challenging behaviour ladder",
        "steps": [
          {
            "label": "Look for pain, infection, seizure, drug effect",
            "detail": "Teeth, ears, bowel, skin"
          },
          {
            "label": "ABC chart and change the trigger",
            "detail": "1-2 weeks of recording"
          },
          {
            "label": "Parent training, communication aids, routine",
            "detail": "Reward wanted behaviour"
          },
          {
            "label": "Treat mental illness, ADHD or sleep problem"
          },
          {
            "label": "Risperidone, low dose",
            "detail": "Review 3-4 weeks; stop at 6 weeks if no response",
            "tone": "warn"
          }
        ]
      },
      {
        "kind": "compare",
        "heading": "Three children failing at school",
        "columns": [
          "Feature",
          "Intellectual disability",
          "Learning disability",
          "ADHD"
        ],
        "rows": [
          [
            "IQ",
            "Low",
            "Normal",
            "Usually normal"
          ],
          [
            "Subjects",
            "All",
            "Reading, writing or maths",
            "Variable, careless errors"
          ],
          [
            "Self-care",
            "Delayed",
            "Normal",
            "Forgetful"
          ],
          [
            "Help",
            "Special education, UDID",
            "Remedial teaching",
            "Behaviour therapy, methylphenidate"
          ]
        ]
      }
    ],
    "notes": {
      "sections": [
        {
          "title": "Definition and key facts",
          "points": [
            "Needs **three things**: low intellect, low adaptive skills and onset in the developmental period.",
            "Adaptive domains are **conceptual, social and practical**.",
            "Under 5 years say **global developmental delay**.",
            "Indian meta-analysis gives about **2%**; most cases are mild."
          ]
        },
        {
          "title": "Causes and risk factors",
          "points": [
            "**Down syndrome** is the commonest chromosomal cause.",
            "**Fragile X** is the commonest inherited cause.",
            "Pregnancy causes include rubella, CMV, iodine deficiency and alcohol.",
            "Birth causes include asphyxia, prematurity and **kernicterus**.",
            "Later causes include meningitis, JE, head injury and malnutrition.",
            "Never miss **hypothyroidism** and phenylketonuria."
          ]
        },
        {
          "title": "Classification that matters",
          "points": [
            "**Mild** is IQ 50-69 and can live semi-independently.",
            "**Moderate** is 35-49 and needs supervised work.",
            "**Severe** is 20-34; **profound** is under 20.",
            "Severity is decided by **adaptive function**, not IQ alone."
          ]
        },
        {
          "title": "Clinical features",
          "points": [
            "No words by 16-18 months or phrases by 24 months is a warning.",
            "School failure is in **all subjects**.",
            "**Loss of skills** is never simple intellectual disability.",
            "Plot head size and look for dysmorphism and skin markers.",
            "Sudden behaviour change may mean **pain or abuse**."
          ]
        },
        {
          "title": "Investigations",
          "points": [
            "Test **hearing, vision and TSH** in every child.",
            "Use **Binet-Kamat or MISIC** for IQ.",
            "Use **VSMS** for adaptive function and social quotient.",
            "Order microarray or exome, and FMR1 when features fit.",
            "MRI and EEG are **not routine**."
          ]
        },
        {
          "title": "Treatment - first line",
          "points": [
            "Give the news to both parents together, without blame.",
            "Send early to the **District Early Intervention Centre**.",
            "Teach parents small steps, prompting and **praise**.",
            "Plan inclusive or special schooling.",
            "No drug raises IQ; stop **brain tonics**."
          ]
        },
        {
          "title": "Treatment - next steps",
          "points": [
            "Record an **ABC chart** for difficult behaviour.",
            "Treat pain, constipation, teeth and ears first.",
            "Use low-dose **risperidone** only for severe risk with psychosocial care.",
            "Review at 3-4 weeks and stop at **6 weeks** if no response.",
            "Melatonin 2-3 mg can help sleep after routine fails."
          ]
        },
        {
          "title": "Special groups",
          "points": [
            "Down syndrome needs **echo, TSH, hearing and sleep apnoea** checks.",
            "Watch for **dementia** from about 40 years in Down syndrome.",
            "Presume capacity and support decisions, including about pregnancy.",
            "Abuse under 18 must be reported under **POCSO**.",
            "Avoid valproate in girls and women who may become pregnant."
          ]
        },
        {
          "title": "Referral and follow-up",
          "points": [
            "Refer urgently for **regression, seizures or a large head**.",
            "Do a full health check every year.",
            "Apply on the **UDID portal**; a decision is due in 3 months.",
            "Plan guardianship and work from **14 years** onwards.",
            "Screen the carer for depression."
          ]
        },
        {
          "title": "Latest updates",
          "points": [
            "**November 2026** guidelines replace the March 2024 norms.",
            "Reported percentages are **50, 75, 90 and 100**, with borderline 25.",
            "Card colours: **white** under 40, **yellow** 40 to under 80, **blue** 80 or more.",
            "The Mental Healthcare Act 2017 excludes intellectual disability."
          ]
        }
      ],
      "tables": [
        {
          "heading": "Drugs for comorbid problems",
          "columns": [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          "rows": [
            [
              "Risperidone",
              "0.25 mg/day under 50 kg; 0.5 mg/day if 50 kg or more, oral",
              "Stop at 6 weeks if no response",
              "Weight, glucose, prolactin, movements"
            ],
            [
              "Methylphenidate",
              "5 mg oral once or twice daily, increase weekly",
              "Review regularly",
              "Appetite, sleep, pulse, BP"
            ],
            [
              "Melatonin",
              "2-3 mg oral at night",
              "Short trial",
              "Drowsiness"
            ],
            [
              "Sertraline",
              "25 mg daily, then 50 mg",
              "6 months or more after recovery",
              "Activation, suicidality"
            ],
            [
              "Levothyroxine",
              "10-15 microgram/kg/day in newborn",
              "Lifelong if permanent",
              "Avoid overtreatment"
            ]
          ]
        },
        {
          "heading": "Severity and percentage",
          "columns": [
            "Grade",
            "IQ",
            "Percentage"
          ],
          "rows": [
            [
              "Borderline",
              "70-84",
              "25"
            ],
            [
              "Mild",
              "50-69",
              "50"
            ],
            [
              "Moderate",
              "35-49",
              "75"
            ],
            [
              "Severe",
              "20-34",
              "90"
            ],
            [
              "Profound",
              "Under 20",
              "100"
            ]
          ]
        },
        {
          "heading": "Differential",
          "columns": [
            "Condition",
            "Clue"
          ],
          "rows": [
            [
              "Learning disability",
              "Normal IQ, one skill affected"
            ],
            [
              "Autism",
              "Social deficit, repetitive behaviour"
            ],
            [
              "Hearing loss",
              "Speech delay, good non-verbal skills"
            ],
            [
              "ADHD",
              "Inattention in two settings"
            ],
            [
              "Deprivation",
              "Improves with teaching"
            ]
          ]
        }
      ],
      "remember": [
        "**50-75-90-100** for mild, moderate, severe, profound.",
        "Two deficits, one early onset.",
        "**Ears, eyes, thyroid** before any label.",
        "Behaviour is communication.",
        "White, yellow, blue: under 40, 40 to under 80, 80 plus.",
        "Fragile X: long face, large ears, large testes.",
        "Not a mental illness under the MHCA 2017."
      ]
    }
  },
  "psychiatry-gambling-internet-addiction": {
    "checked": "2026-12",
    "updated": [
      "Promotion and Regulation of Online Gaming Act 2025 in force from 1 May 2026",
      "NICE NG248 (January 2025): gambling-related harms",
      "WHO gambling fact sheet (December 2024): 1.2% of adults",
      "Economic Survey 2025-26: digital addiction as a public health risk"
    ],
    "master": {
      "heading": "Behavioural addictions on one page",
      "columns": [
        "Heading",
        "What to write"
      ],
      "rows": [
        [
          "Definition",
          "Impaired control, increasing priority, continuation despite harm"
        ],
        [
          "Time",
          "Usually 12 months with impairment"
        ],
        [
          "Formal diagnoses",
          "Gaming and gambling disorder; internet addiction is not one"
        ],
        [
          "DSM rules",
          "Gambling 4 of 9; internet gaming 5 of 9 (further study)"
        ],
        [
          "Prevalence",
          "Gambling disorder about 1.2% of adults worldwide"
        ],
        [
          "Risks",
          "ADHD, depression, impulsivity, easy access, dopamine agonists"
        ],
        [
          "Screens",
          "Lie/Bet, PGSI 8 or more, IGDS9-SF, PHQ-9"
        ],
        [
          "Must ask",
          "Suicide, debt, violence, mania, exploitation"
        ],
        [
          "First line",
          "Motivational counselling, limits, replacement, family plan"
        ],
        [
          "Next step",
          "CBT; treat comorbidity; naltrexone by specialist for gambling"
        ],
        [
          "Refer",
          "Suicide risk, psychosis, severe debt, no response"
        ],
        [
          "Law",
          "Online money games banned; in force 1 May 2026"
        ]
      ]
    },
    "flows": [
      {
        "kind": "flow",
        "heading": "Heavy screen use or betting: what to do",
        "steps": [
          {
            "label": "Is control lost and life affected?",
            "detail": "Sleep, study, work, money, relationships",
            "tone": "decision"
          },
          {
            "label": "If function is normal: advice only",
            "detail": "Healthy media habits, review if needed",
            "tone": "good"
          },
          {
            "label": "Check suicide, mania, depression, ADHD, drugs",
            "detail": "Dopamine agonist or aripiprazole?",
            "tone": "warn"
          },
          {
            "label": "Use a tool and a 7-day log",
            "detail": "PGSI, IGDS9-SF, PHQ-9"
          },
          {
            "label": "Brief motivational counselling and family plan",
            "detail": "Review in 1-2 weeks"
          },
          {
            "label": "CBT and referral if no response",
            "detail": "After 4-6 sessions or sooner if at risk"
          }
        ]
      },
      {
        "kind": "ladder",
        "heading": "Stepped care",
        "steps": [
          {
            "label": "Prevention",
            "detail": "Age-wise screen advice, media plan"
          },
          {
            "label": "Brief intervention",
            "detail": "FRAMES, one goal, device-free bedroom"
          },
          {
            "label": "CBT and family therapy",
            "detail": "Triggers, urges, beliefs, relapse plan"
          },
          {
            "label": "Treat comorbidity",
            "detail": "Depression, ADHD, bipolar disorder"
          },
          {
            "label": "Specialist care",
            "detail": "Naltrexone 50 mg daily for gambling; admit if suicidal",
            "tone": "warn"
          }
        ]
      },
      {
        "kind": "cycle",
        "heading": "The gambling cycle",
        "caption": "Break it at the urge and at the money",
        "steps": [
          {
            "label": "Trigger",
            "detail": "Boredom, stress, salary day, advert"
          },
          {
            "label": "Urge and bet",
            "detail": "Hope of a quick win"
          },
          {
            "label": "Win or near-miss",
            "detail": "Feels like skill"
          },
          {
            "label": "Loss and chasing",
            "detail": "Bigger bets, borrowing",
            "tone": "warn"
          },
          {
            "label": "Debt, guilt, secrecy",
            "detail": "Low mood brings the next trigger",
            "tone": "warn"
          }
        ]
      }
    ],
    "notes": {
      "sections": [
        {
          "title": "Definition and key facts",
          "points": [
            "Three features: **impaired control, increasing priority, continuation despite harm**.",
            "It usually lasts **12 months** and impairs life.",
            "**Function, not hours**, makes the diagnosis.",
            "\"Internet addiction\" is **not a formal diagnosis**.",
            "About **1.2% of adults** worldwide have gambling disorder."
          ]
        },
        {
          "title": "Causes and risk factors",
          "points": [
            "Young males with **impulsivity or ADHD** are at higher risk.",
            "Depression, loneliness and family conflict add risk.",
            "Variable rewards, near-misses and endless scroll keep people hooked.",
            "**Pramipexole, ropinirole and aripiprazole** can trigger gambling."
          ]
        },
        {
          "title": "Pathophysiology",
          "points": [
            "Unpredictable rewards give strong **dopamine** learning.",
            "Cues alone then produce craving.",
            "Weak prefrontal control favours quick reward.",
            "Gamblers **chase losses** and believe in luck patterns."
          ]
        },
        {
          "title": "Classification that matters",
          "points": [
            "ICD-11 lists **gaming and gambling disorder**, online or offline.",
            "DSM-5-TR gambling needs **4 of 9** criteria.",
            "Severity is mild 4-5, moderate 6-7 and severe 8-9.",
            "Internet gaming disorder needs **5 of 9** and is for further study."
          ]
        },
        {
          "title": "Clinical features",
          "points": [
            "Look for falling marks, poor sleep, eye strain and neck pain.",
            "Hidden gambling shows as **debt, borrowing and secrecy**.",
            "Stopping brings irritability for days to weeks.",
            "Ask about the feeling just before opening the app."
          ]
        },
        {
          "title": "Investigations",
          "points": [
            "Use **Lie/Bet**, then PGSI; **8 or more** is problem gambling.",
            "Use IGDS9-SF for gaming and PHQ-9 for mood.",
            "Ask for a **7-day screen log**.",
            "No scan or blood test makes the diagnosis.",
            "Check liver and kidney function before naltrexone."
          ]
        },
        {
          "title": "Treatment - first line",
          "points": [
            "Use **motivational interviewing** and one agreed goal.",
            "Keep phones **out of the bedroom** and off for an hour before sleep.",
            "Reduce gradually and replace with sport and friends.",
            "Write a **family media plan** that parents also follow.",
            "For gambling, delete apps, block payments and avoid bailouts."
          ]
        },
        {
          "title": "Treatment - next steps",
          "points": [
            "**CBT** has the best evidence.",
            "Treat depression, ADHD and bipolar disorder.",
            "**Naltrexone** 50 mg daily is for gambling, under a specialist.",
            "No medicine is approved for gaming disorder in India.",
            "Avoid **benzodiazepines**."
          ]
        },
        {
          "title": "Complications and red flags",
          "points": [
            "Ask about **suicide** at every gambling visit.",
            "Watch for mania, violence, self-neglect and online exploitation.",
            "Report child sexual exploitation under **POCSO**; helpline 1098.",
            "Loan-app threats or fraud: call **1930**.",
            "Refer if no response after 4-6 sessions."
          ]
        },
        {
          "title": "Latest updates",
          "points": [
            "The **Online Gaming Act 2025** came into force on 1 May 2026.",
            "It bans offering **online money games**, whether skill or chance.",
            "Players are not punished; e-sports remain legal.",
            "**NICE NG248** (2025) covers gambling harms.",
            "IAP: no screens under 2 years and up to **1 hour** at 2-5 years."
          ]
        }
      ],
      "tables": [
        {
          "heading": "Drugs",
          "columns": [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          "rows": [
            [
              "Naltrexone (gambling)",
              "25 mg, then 50 mg orally daily",
              "3-6 months, specialist",
              "Nausea, liver; never with opioids"
            ],
            [
              "Sertraline",
              "25-50 mg orally daily, max 200 mg",
              "6 months or more after recovery",
              "Activation, suicidality under 25"
            ],
            [
              "Atomoxetine (ADHD)",
              "0.5 then 1.2 mg/kg/day",
              "Effect in 4-8 weeks",
              "Pulse, BP, liver"
            ],
            [
              "Melatonin",
              "2-3 mg orally at night",
              "Short trial",
              "Drowsiness"
            ]
          ]
        },
        {
          "heading": "Criteria",
          "columns": [
            "Disorder",
            "Rule",
            "Time"
          ],
          "rows": [
            [
              "ICD-11 gaming or gambling",
              "All three core features with impairment",
              "Usually 12 months"
            ],
            [
              "DSM gambling",
              "4 of 9",
              "12 months"
            ],
            [
              "DSM internet gaming",
              "5 of 9",
              "12 months"
            ]
          ]
        },
        {
          "heading": "Differential",
          "columns": [
            "Condition",
            "Clue"
          ],
          "rows": [
            [
              "Healthy heavy use",
              "Normal function"
            ],
            [
              "Mania",
              "Elated, little need for sleep"
            ],
            [
              "Depression",
              "Mood problem came first"
            ],
            [
              "ADHD",
              "Inattention everywhere since childhood"
            ],
            [
              "Drug-induced",
              "New dopamine agonist or aripiprazole"
            ]
          ]
        }
      ],
      "remember": [
        "**Control, priority, continuation.**",
        "4 of 9 for gambling, 5 of 9 for gaming.",
        "**Lie and Bet** screens in 10 seconds.",
        "Reduce, replace, reward; do not snatch.",
        "New betting in Parkinson disease: check the tablets.",
        "**14416** Tele-MANAS, **1930** cybercrime, **1098** child help.",
        "No bailouts without treatment."
      ]
    }
  },
};

export default revision;
