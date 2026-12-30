import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-generalised-anxiety": {
    checked: "2026-12",
    updated: [
      "Singapore ACE guidance, March 2025: CBT or SSRI/SNRI for moderate GAD, both for severe GAD",
      "Gazette of India, May 2026: pregabalin moved to Schedule H1",
      "ICMR workflow: escitalopram 5 mg then 10 mg; benzodiazepine not beyond about 1 month"
    ],
    master: {
      heading: "Generalised anxiety disorder on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Excessive, hard-to-control worry in several domains, most days for 6 months, with impairment"
        ],
        [
          "Six symptoms (3 needed)",
          "Blank mind, easy fatigue, sleep trouble, keyed up, irritable, muscle tension"
        ],
        [
          "India",
          "0.57% current prevalence; 75.7% treatment gap (NMHS 2015-16)"
        ],
        [
          "Masks",
          "Headache, palpitations, gas, body ache, fatigue, dizziness, poor sleep"
        ],
        [
          "GAD-7",
          "5 mild, 10 moderate, 15 severe; 10 or more needs an interview"
        ],
        [
          "Differential",
          "Panic, depression, illness anxiety, OCD, PTSD, thyrotoxicosis, withdrawal"
        ],
        [
          "Tests",
          "TSH, haemoglobin, glucose; ECG if palpitations or over 40; PHQ-9"
        ],
        [
          "Non-drug",
          "Explanation, worry time, relaxation, exercise, CBT 12-15 sessions"
        ],
        [
          "First drug",
          "Escitalopram 5 then 10 mg (maximum 20) or sertraline 25 then 50 mg (maximum 200)"
        ],
        [
          "Next",
          "Another SSRI, or venlafaxine XR 75-225 mg, or duloxetine 60 mg; then pregabalin"
        ],
        [
          "Benzodiazepine",
          "Crisis only, 2-4 weeks, stop date, taper"
        ],
        [
          "Duration",
          "At least 6 months after remission; 1-2 years in the ICMR workflow"
        ],
        [
          "Refer",
          "Suicide risk, mania, psychosis, dependence, two failed trials"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "From many symptoms to a diagnosis of GAD",
        steps: [
          {
            label: "Many symptoms, many visits, normal tests",
            detail: "Headache, palpitations, gas, fatigue, poor sleep"
          },
          {
            label: "Ask about worry",
            detail: "What, how long each day, can you stop, what has it cost you?"
          },
          {
            label: "Give the GAD-7 and PHQ-9",
            detail: "10 or more is a positive screen",
            tone: "decision"
          },
          {
            label: "Exclude mimics",
            detail: "Thyroid, arrhythmia, anaemia, stimulants, alcohol or sedative withdrawal",
            tone: "warn"
          },
          {
            label: "Ask about suicide and past mania",
            detail: "Any risk: same-day assessment",
            tone: "warn"
          },
          {
            label: "Several worries, 6 months, 3 of 6 symptoms, impairment?",
            detail: "If not, consider panic, depression, adjustment, PTSD",
            tone: "decision"
          },
          {
            label: "GAD: grade and agree a plan",
            detail: "Mild, moderate or severe",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for GAD",
        steps: [
          {
            label: "Explain and support",
            detail: "Exercise, sleep, less caffeine, worry time, self-help"
          },
          {
            label: "CBT or SSRI/SNRI",
            detail: "Moderate illness: escitalopram 5 then 10 mg, or CBT"
          },
          {
            label: "CBT plus SSRI/SNRI",
            detail: "Severe illness: offer both from the start"
          },
          {
            label: "Optimise, then switch",
            detail: "Full dose 8-12 weeks; another SSRI or an SNRI",
            tone: "decision"
          },
          {
            label: "Pregabalin",
            detail: "75 mg twice daily, up to 600 mg/day; Schedule H1; renal dose",
            tone: "warn"
          },
          {
            label: "Psychiatry referral",
            detail: "Two failed adequate trials, risk or doubt",
            tone: "warn"
          }
        ]
      },
      {
        kind: "compare",
        heading: "GAD, panic disorder and depression",
        columns: [
          "Feature",
          "GAD",
          "Panic disorder",
          "Depression"
        ],
        rows: [
          [
            "Core",
            "Constant worry about many things",
            "Sudden surges of fear",
            "Low mood, loss of interest"
          ],
          [
            "Time course",
            "Most days for 6 months",
            "Peak within minutes",
            "Most of the day for 2 weeks"
          ],
          [
            "Thinking",
            "What if something goes wrong?",
            "I am dying now",
            "It is hopeless, I am worthless"
          ],
          [
            "Sleep",
            "Cannot fall asleep",
            "May wake in panic",
            "Early-morning waking"
          ],
          [
            "Tool",
            "GAD-7",
            "Clinical, ECG first time",
            "PHQ-9"
          ],
          [
            "First treatment",
            "CBT, SSRI or SNRI",
            "CBT or SSRI",
            "Psychological treatment, SSRI"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "GAD is **excessive, hard-to-control worry** about many everyday matters for **6 months**.",
            "Adults need **3 of 6** symptoms; children need only one.",
            "In India current prevalence is **0.57%**, and three in four are untreated.",
            "Women are affected about **twice** as often as men.",
            "Depression, other anxiety disorders and alcohol use commonly **coexist**."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "An over-active **amygdala** and weak prefrontal control keep the alarm on.",
            "**Intolerance of uncertainty** drives endless \"what if\" thinking.",
            "Low **GABA-A** tone explains rapid benzodiazepine relief.",
            "SSRIs need **2-6 weeks** to adapt the serotonin system.",
            "Pregabalin blocks the **alpha2-delta** calcium channel subunit."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "GAD-7 scores 7 symptoms over **2 weeks**, total 0-21.",
            "**5 mild, 10 moderate, 15 severe.**",
            "**10 or more** needs a diagnostic interview, not an automatic prescription.",
            "Response is a **50% fall**; remission is a score under 5."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "The worry **shifts between topics** and lasts most of the day.",
            "Patients often say **ghabrahat, tension, gas or weakness**, not worry.",
            "Masks include tension headache, palpitations, dyspepsia, frequent urination and fatigue.",
            "Look for fidgeting, sighing, tense neck muscles and **cold sweaty hands**.",
            "**Warm** sweaty hands, tremor and weight loss suggest thyrotoxicosis."
          ]
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Panic**: sudden peaks and fear of the next attack.",
            "**Depression**: loss of interest, guilt and early waking.",
            "**Illness anxiety, social anxiety and OCD** each have one main theme.",
            "**Thyrotoxicosis, arrhythmia, anaemia, stimulants and withdrawal** are the medical mimics.",
            "New anxiety after **50** needs a medical search."
          ]
        },
        {
          title: "Investigations",
          points: [
            "The diagnosis is **clinical**; test once, not repeatedly.",
            "Do **TSH, haemoglobin and glucose**; add an ECG for palpitations.",
            "Give a **PHQ-9** and ask about suicide and alcohol every time.",
            "Check **sodium** in older patients on an SSRI, and **eGFR** before pregabalin."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Explain that the **symptoms are real** and the alarm system is stuck on.",
            "Moderate GAD: **CBT or an SSRI/SNRI**. Severe GAD: offer **both**.",
            "**Escitalopram 5 mg**, then 10 mg after a week, maximum 20 mg.",
            "**Sertraline 25 mg**, then 50 mg, suits heart disease and pregnancy.",
            "Warn about **1-2 weeks of jitteriness** and nausea.",
            "Teach worry time, problem-solving, relaxation and exercise."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Judge at **4-6 weeks**, raise the dose, and wait to 8-12 weeks.",
            "Then try **another SSRI or an SNRI**.",
            "**Pregabalin** follows: 75 mg twice daily, maximum 600 mg a day.",
            "**Benzodiazepine**: crisis only, 2-4 weeks, with a stop date.",
            "Continue **at least 6 months after remission**, then taper slowly."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy and breastfeeding**: therapy first; sertraline if a drug is needed.",
            "**Elderly**: escitalopram maximum 10 mg; avoid benzodiazepines and hydroxyzine.",
            "**CKD**: halve pregabalin at clearance 30-60 mL/min.",
            "**Children**: CBT first; SSRI only with specialist advice."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **1-2 weeks, 4 weeks**, then monthly to 3 months.",
            "Refer for **suicide risk, mania, psychosis or dependence**.",
            "Refer after **two adequate drug trials** with CBT have failed.",
            "Withdrawal starts in **days** with dizziness; relapse builds over weeks.",
            "Pregabalin is a **Schedule H1** drug in India since May 2026."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs for GAD",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Escitalopram",
              "5 mg then 10 mg orally daily; maximum 20 mg",
              "At least 6 months after remission",
              "Jitteriness, low sodium, long QT"
            ],
            [
              "Sertraline",
              "25 mg then 50 mg orally daily; maximum 200 mg",
              "At least 6 months after remission",
              "Loose stools, bleeding with NSAIDs"
            ],
            [
              "Venlafaxine XR",
              "37.5 mg then 75 mg orally daily; maximum 225 mg",
              "As for SSRI",
              "Raised BP, withdrawal symptoms"
            ],
            [
              "Duloxetine",
              "30 mg then 60 mg orally daily",
              "As for SSRI",
              "Avoid in liver disease and severe CKD"
            ],
            [
              "Pregabalin",
              "75 mg orally twice daily; maximum 600 mg/day",
              "Review need often; taper",
              "Sedation, misuse, Schedule H1, renal dose"
            ],
            [
              "Clonazepam",
              "0.25-0.5 mg orally once or twice daily",
              "2-4 weeks only",
              "Dependence, falls, driving risk"
            ]
          ]
        },
        {
          heading: "Differential diagnosis",
          columns: [
            "Condition",
            "Clue"
          ],
          rows: [
            [
              "Panic disorder",
              "Peaks within minutes, fear of next attack"
            ],
            [
              "Depression",
              "Low mood, anhedonia, early waking"
            ],
            [
              "Thyrotoxicosis",
              "Warm hands, weight loss, low TSH"
            ],
            [
              "Withdrawal",
              "Tremor and sweating hours after last drink or tablet"
            ],
            [
              "OCD",
              "Intrusive thoughts and rituals"
            ]
          ]
        },
        {
          heading: "GAD-7 bands",
          columns: [
            "Score",
            "Severity",
            "Action"
          ],
          rows: [
            [
              "0-4",
              "Minimal",
              "Explain"
            ],
            [
              "5-9",
              "Mild",
              "Self-help, review"
            ],
            [
              "10-14",
              "Moderate",
              "Interview; CBT or drug"
            ],
            [
              "15-21",
              "Severe",
              "CBT plus drug; consider referral"
            ]
          ]
        }
      ],
      remember: [
        "**BE SKIM**: Blank mind, Easy fatigue, Sleep, Keyed up, Irritable, Muscle tension.",
        "**Many worries, 6 months** is GAD; one sudden peak is panic.",
        "GAD-7 goes up in fives: **5, 10, 15**.",
        "**Half-dose SSRI for the first week**, then a full dose.",
        "Every benzodiazepine needs a **stop date**.",
        "Anxiety plus **warm hands** means check TSH.",
        "Every positive GAD-7 earns a **PHQ-9 and a suicide question**."
      ]
    }
  },
  "psychiatry-treatment-resistant-depression": {
    checked: "2026-12",
    updated: [
      "Indian Psychiatric Society depression guideline, 2026: difficult-to-treat depression framework",
      "CANMAT 2023 update (published 2024): aripiprazole as a first-line adjunct after two failed trials",
      "FDA, January 2025: esketamine approved without an oral antidepressant",
      "LQD trial, Lancet Psychiatry 2025: quetiapine better than lithium over 12 months"
    ],
    master: {
      heading: "Depression not getting better on one page",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Failure of two or more antidepressants, each adequate in dose, duration and adherence"
        ],
        [
          "Adequate trial",
          "At least 4 weeks at a therapeutic dose; many definitions use 6-8 weeks"
        ],
        [
          "First thought",
          "Pseudo-resistance: Diagnosis, Dose, Duration, Drug-taking, Drivers"
        ],
        [
          "Bipolar check",
          "High energy with little sleep for 4 days or more; onset under 25; family history; switch on antidepressant"
        ],
        [
          "Tests",
          "CBC, TSH, B12, glucose, sodium, renal and liver tests; ECG if indicated"
        ],
        [
          "Step 1",
          "Raise dose, add CBT, exercise, treat sleep and alcohol"
        ],
        [
          "Step 2",
          "No response: switch to another SSRI, SNRI or mirtazapine"
        ],
        [
          "Step 3",
          "Partial response: aripiprazole 2-10 mg, quetiapine XR 150-300 mg, or lithium 0.6-1.0 mmol/L"
        ],
        [
          "STAR*D",
          "About 37, 31, 14, 13% by step; 67% total is disputed (35% in 2023 reanalysis)"
        ],
        [
          "ECT",
          "Suicidal, psychotic, catatonic, not eating; 6-12 modified sessions"
        ],
        [
          "Esketamine",
          "56-84 mg nasal, supervised, 2 hours observation; check Indian availability"
        ],
        [
          "Continue",
          "6-9 months after remission; 2 years or more if recurrent or resistant"
        ],
        [
          "Refer now",
          "Suicidal intent, psychosis, mania, stupor"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "No better at 4-6 weeks: what to do",
        steps: [
          {
            label: "Repeat PHQ-9 and ask about suicide",
            detail: "Compare with the first score"
          },
          {
            label: "Any emergency sign?",
            detail: "Intent, psychosis, mania, stupor, not eating: refer today",
            tone: "warn"
          },
          {
            label: "Run the 5 D check",
            detail: "Diagnosis, Dose, Duration, Drug-taking, Drivers",
            tone: "decision"
          },
          {
            label: "Ask patient and relative about mania",
            detail: "Positive: stop antidepressant alone, refer",
            tone: "warn"
          },
          {
            label: "Examine and test",
            detail: "TSH, CBC, B12, glucose, sodium, drug interactions"
          },
          {
            label: "Optimise dose and add therapy",
            detail: "Review in 2-4 weeks",
            tone: "good"
          },
          {
            label: "Still poor?",
            detail: "No response: switch. Partial: augment",
            tone: "decision"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for resistant depression",
        steps: [
          {
            label: "Correct pseudo-resistance",
            detail: "5 D check, treat alcohol, sleep and pain"
          },
          {
            label: "Optimise",
            detail: "Escitalopram 20 mg, sertraline 100-200 mg, plus CBT"
          },
          {
            label: "Switch",
            detail: "Another SSRI, venlafaxine XR 75-225 mg, or mirtazapine 15-45 mg"
          },
          {
            label: "Augment",
            detail: "Aripiprazole 2-10 mg, quetiapine XR 150-300 mg, lithium 0.6-1.0 mmol/L",
            tone: "decision"
          },
          {
            label: "Neuromodulation or esketamine",
            detail: "rTMS 4-6 weeks; esketamine 56-84 mg supervised"
          },
          {
            label: "Modified ECT",
            detail: "Go straight here if life is at risk",
            tone: "warn"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Where the PHQ-9 leads next",
        root: "PHQ-9 after an adequate trial",
        arms: [
          {
            label: "Fall under 25%",
            tone: "warn",
            steps: [
              "No response",
              "Recheck the 5 D's",
              "Switch drug or class"
            ]
          },
          {
            label: "Fall 25-49%",
            tone: "decision",
            steps: [
              "Partial response",
              "Raise dose, add therapy",
              "Then augment"
            ]
          },
          {
            label: "Fall 50% or more, score 5 or above",
            tone: "neutral",
            steps: [
              "Response",
              "Treat residual sleep, pain, anxiety",
              "Keep going to remission"
            ]
          },
          {
            label: "Score under 5",
            tone: "good",
            steps: [
              "Remission",
              "Continue 6-9 months",
              "2 years or more if recurrent"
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
            "TRD is failure of **two antidepressants**, each adequate and actually taken.",
            "An adequate trial is **4 weeks or more at a therapeutic dose**.",
            "**Response** is a 50% fall; **remission** is PHQ-9 under 5.",
            "**Pseudo-resistance** is commoner than true resistance in family practice.",
            "**Difficult-to-treat depression** is the newer, kinder term."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "Remember the 5 D's: **Diagnosis, Dose, Duration, Drug-taking, Drivers**.",
            "Drivers include **alcohol, violence, debt, pain and insomnia**.",
            "Check **thyroid disease, anaemia, B12 deficiency and sleep apnoea**.",
            "**Rifampicin, carbamazepine and phenytoin** lower antidepressant levels.",
            "**Steroids, interferon and levetiracetam** can cause low mood."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "Fall under 25% is **no response**; 25-49% is **partial response**.",
            "**Thase-Rush** stages I to V count failed classes, ending with ECT.",
            "**Maudsley** score is 3-15: severity, duration and failed treatments.",
            "Always note **psychotic, mixed or melancholic** features."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Draw a **timeline** of each drug, dose, weeks and reason stopped.",
            "Ask patient and relative about **mania or hypomania**.",
            "Onset **before 25**, family history and postpartum psychosis suggest bipolar disorder.",
            "Elation or agitation **on an antidepressant** is a strong warning.",
            "Look for **delusions**, slowed movement, tremor, goitre and self-harm scars."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Repeat the **PHQ-9** at every visit.",
            "Send **CBC, TSH, B12, glucose, sodium, renal and liver tests**.",
            "Low **sodium** on an SSRI mimics worsening depression.",
            "Before antipsychotics: **weight, BP, glucose and lipids**.",
            "Before lithium: **eGFR, TSH and calcium**."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "**Correct the 5 D's** before calling it resistant.",
            "Raise to **escitalopram 20 mg or sertraline 100-200 mg** if tolerated.",
            "**Add CBT** or interpersonal therapy, exercise and sleep care.",
            "Act by **4-6 weeks**; do not drift for months."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**No response: switch.** Partial response: **augment**.",
            "Wait **4-7 days** after fluoxetine; leave **2 weeks** around an MAOI.",
            "Add **aripiprazole 2-10 mg**; watch for akathisia.",
            "Or **quetiapine XR 150-300 mg**; watch weight and glucose.",
            "Or **lithium 0.6-1.0 mmol/L**; it also lowers suicide risk.",
            "Stop any add-on that has not helped by **4-6 weeks**."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Admit** for suicidal intent, psychosis, stupor or refusal of food.",
            "**Modified ECT**: 6-12 sessions, 2-3 a week, fastest for life-threatening illness.",
            "ECT without **anaesthesia and relaxant** is prohibited in India.",
            "**Esketamine** needs supervision and 2 hours of observation.",
            "**rTMS** runs daily for 4-6 weeks and spares memory."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Refer now**: suicidal intent, psychosis, mania or stupor.",
            "**Refer soon**: two failed trials or suspected bipolar disorder.",
            "Review every **2-4 weeks** while treatment is changing.",
            "Continue what worked for **6-9 months**, or 2 years if recurrent."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**IPS 2026** has a new Indian depression guideline.",
            "**LQD 2025**: quetiapine did better than lithium over 12 months.",
            "**OPTIMUM**: adding aripiprazole or bupropion gave about 28-29% remission in older adults.",
            "**FDA 2025** approved esketamine without an oral antidepressant.",
            "STAR*D total remission of **67% is disputed**; a reanalysis found 35%."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs after a failed antidepressant",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Venlafaxine XR",
              "75-225 mg orally daily",
              "Judge at 4-6 weeks",
              "Raised BP, withdrawal"
            ],
            [
              "Mirtazapine",
              "15-45 mg orally at night",
              "Judge at 4-6 weeks",
              "Sedation, weight gain"
            ],
            [
              "Aripiprazole add-on",
              "2-5 mg, up to 10-15 mg orally daily",
              "Review at 4-6 weeks",
              "Akathisia"
            ],
            [
              "Quetiapine XR add-on",
              "150-300 mg orally at night",
              "Review at 4-6 weeks",
              "Weight, diabetes, sedation"
            ],
            [
              "Lithium add-on",
              "300-400 mg orally at night, by level",
              "Level 0.6-1.0 mmol/L",
              "Kidney, thyroid, toxicity with NSAIDs"
            ],
            [
              "Esketamine nasal",
              "56-84 mg supervised",
              "Twice weekly for 4 weeks, then less",
              "BP rise, dissociation"
            ]
          ]
        },
        {
          heading: "Unipolar or bipolar?",
          columns: [
            "Feature",
            "Unipolar",
            "Bipolar"
          ],
          rows: [
            [
              "Onset",
              "After 25",
              "Before 25"
            ],
            [
              "Episodes",
              "Fewer, longer",
              "Many, short"
            ],
            [
              "Sleep",
              "Insomnia",
              "Oversleeping"
            ],
            [
              "On antidepressant",
              "Slow benefit",
              "Elation or agitation"
            ]
          ]
        },
        {
          heading: "Switch or augment?",
          columns: [
            "Point",
            "Switch",
            "Augment"
          ],
          rows: [
            [
              "Response",
              "None",
              "Partial"
            ],
            [
              "Tolerance",
              "Poor",
              "Good"
            ],
            [
              "Drawback",
              "Withdrawal, delay",
              "More side effects"
            ]
          ]
        }
      ],
      remember: [
        "**5 D's**: Diagnosis, Dose, Duration, Drug-taking, Drivers.",
        "**Two adequate trials** make TRD.",
        "**None: switch. Some: augment.**",
        "STAR*D steps: **37, 31, 14, 13**.",
        "Failed antidepressant means **ask about mania again**.",
        "**Delusions** need an antipsychotic or ECT as well.",
        "Amitriptyline **10 mg** is not an antidepressant trial."
      ]
    }
  }
};

export default revision;
