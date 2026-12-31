import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "cardiovascular-calcium-channel-blockers-nitrates": {
    checked: "2026-12",
    updated: [
      "ESC chronic coronary syndromes 2024: antianginal drugs may be combined early and chosen by pulse, BP and comorbidity.",
      "ICMR STW May 2026: two drugs from different classes can be the default start in most hypertensive adults.",
      "ESC heart failure 2026: HFrEF now means LVEF under 50%, relevant before using verapamil or diltiazem."
    ],
    master: {
      heading: "CCBs and nitrates: the whole topic in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "CCB definition",
          "Block L-type calcium channels; arteriolar dilatation"
        ],
        [
          "Classes",
          "DHP: amlodipine, cilnidipine; non-DHP: verapamil, diltiazem"
        ],
        [
          "Amlodipine dose",
          "2.5-10 mg once daily"
        ],
        [
          "Oedema mechanism",
          "Arteriole dilates, venule does not; capillary pressure rises"
        ],
        [
          "Oedema treatment",
          "Lower dose, add ACE inhibitor or ARB, switch; no furosemide"
        ],
        [
          "Cilnidipine",
          "L and N type; 5-20 mg daily; mixed Indian evidence"
        ],
        [
          "Verapamil and diltiazem hazards",
          "HFrEF, AV block, beta-blocker, WPW with AF"
        ],
        [
          "Statin limits (FDA)",
          "Simvastatin 20 mg with amlodipine, 10 mg with verapamil or diltiazem"
        ],
        [
          "Nitrate mechanism",
          "Nitric oxide raises cyclic GMP; venodilatation lowers preload"
        ],
        [
          "Tolerance",
          "24-48 hours; leave a 10-14 hour nitrate-free gap"
        ],
        [
          "Sublingual use",
          "GTN 0.5 mg sitting; call 108 if pain lasts 5 minutes; maximum 3 doses"
        ],
        [
          "Sildenafil rule",
          "No nitrate for 24 hours; 48 hours after tadalafil"
        ],
        [
          "Nitrate contraindications",
          "Systolic under 90, RV infarct, severe AS, obstructive HCM"
        ],
        [
          "CCB poisoning",
          "Calcium, vasopressor, high-dose insulin with glucose"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Swollen ankles on amlodipine",
        steps: [
          {
            label: "Bilateral ankle swelling",
            detail: "One leg only: think DVT",
            tone: "decision"
          },
          {
            label: "Check JVP, chest, urine albumin, creatinine",
            detail: "Abnormal: investigate heart, kidney or liver",
            tone: "decision"
          },
          {
            label: "All normal: CCB oedema",
            detail: "Reassure, raise legs, walk"
          },
          {
            label: "Reduce to 5 or 2.5 mg and add ACE inhibitor or ARB",
            detail: "38% less oedema with the combination",
            tone: "good"
          },
          {
            label: "Still swollen: switch",
            detail: "Cilnidipine or lercanidipine 10-20 mg"
          },
          {
            label: "Do not add furosemide",
            detail: "Prescribing cascade",
            tone: "warn"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Chest pain: sublingual nitrate plan",
        steps: [
          {
            label: "Ask about sildenafil or tadalafil",
            detail: "24 hours or 48 hours: no nitrate",
            tone: "warn"
          },
          {
            label: "Sit down, GTN 0.5 mg or ISDN 5 mg under tongue",
            detail: "Systolic BP must be 90 or more"
          },
          {
            label: "Pain after 5 minutes: call 108",
            detail: "Chew aspirin 300 mg if not allergic",
            tone: "decision"
          },
          {
            label: "Repeat every 5 minutes",
            detail: "Maximum 3 doses while waiting"
          },
          {
            label: "ECG and ACS pathway",
            detail: "Relief does not rule out ACS",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Which antianginal suits the patient?",
        columns: [
          "Patient",
          "Good choice",
          "Avoid"
        ],
        rows: [
          [
            "Fast pulse, asthma, normal LVEF",
            "Diltiazem or verapamil",
            "Beta-blocker"
          ],
          [
            "Slow pulse or AV block",
            "Amlodipine, nitrate",
            "Verapamil, diltiazem, beta-blocker"
          ],
          [
            "HFrEF",
            "Beta-blocker, amlodipine if needed",
            "Verapamil, diltiazem"
          ],
          [
            "Uses sildenafil",
            "Beta-blocker, CCB",
            "Nitrate, nicorandil"
          ],
          [
            "Vasospastic angina",
            "CCB plus nitrate",
            "Non-selective beta-blocker"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "CCBs block **L-type calcium channels**; nitrates release **nitric oxide**.",
            "**Amlodipine** acts on arterioles. **Verapamil and diltiazem** also slow the heart.",
            "Nitrates relieve symptoms but do not lengthen life in stable angina.",
            "**Nicorandil** counts as a nitrate for interactions."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "CCB oedema: the arteriole dilates but the **venule** does not, so capillary pressure rises.",
            "ACE inhibitors and ARBs dilate the venule and reduce the swelling.",
            "Nitrates raise **cyclic GMP** and dilate veins, so preload falls.",
            "Continuous nitrate use causes **tolerance** in 24-48 hours.",
            "**PDE5 inhibitors** stop cyclic GMP breakdown, so BP can collapse with a nitrate."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Ankle swelling is worse by **evening**, with no breathlessness.",
            "Oedema: **16.6%** on amlodipine against 6.2% on placebo.",
            "Verapamil causes **constipation**; all CCBs can cause gum overgrowth.",
            "Nitrates cause **headache** and fainting on standing.",
            "Ask privately about **sildenafil** use."
          ]
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Heart failure**: orthopnoea, raised JVP and crackles.",
            "**Kidney disease**: morning facial puffiness and frothy urine.",
            "**DVT**: one leg, sudden and tender.",
            "Other drugs: **pioglitazone**, NSAIDs and pregabalin."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Start amlodipine **5 mg** daily; use 2.5 mg in frail patients.",
            "For oedema, lower the dose and **add an ACE inhibitor or ARB**.",
            "Acute angina: sit and take **GTN 0.5 mg** or ISDN 5 mg under the tongue.",
            "Call 108 if pain lasts **5 minutes** after the first dose.",
            "ISMN extended-release: **30-60 mg every morning**."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Switch to **cilnidipine** or lercanidipine 10-20 mg if swelling continues.",
            "Cilnidipine evidence is mixed: a larger Indian record study found **no less oedema**.",
            "Leave a nitrate-free gap of **10-14 hours** daily.",
            "Never pair verapamil or diltiazem with a **beta-blocker**.",
            "Simvastatin limit: **20 mg** with amlodipine, **10 mg** with verapamil or diltiazem."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Pulmonary oedema with high BP: **GTN IV 5-10 micrograms/min**, titrated.",
            "Never give **sublingual nifedipine**.",
            "Stable PSVT: verapamil **5 mg IV over 2 minutes** if adenosine fails and LVEF is normal.",
            "CCB poisoning: calcium, vasopressor and **high-dose insulin** 1 unit/kg with glucose."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**HFrEF**: avoid verapamil and diltiazem; amlodipine is neutral.",
            "**WPW with AF**: AV-node blockers can cause ventricular fibrillation.",
            "**Pregnancy**: nifedipine extended-release is a first-line drug.",
            "**Albuminuria**: combine a CCB with an ACE inhibitor or ARB."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "Pulse **under 40**, syncope or new heart block.",
            "Systolic BP **under 90** after a nitrate.",
            "Collapse after nitrate plus **PDE5 inhibitor**: legs up, saline, vasopressor.",
            "Rising weekly use of sublingual tablets means **unstable** disease."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**ESC 2024**: combine antianginal drugs early, matched to the patient.",
            "**ICMR 2026**: two-drug start can be the default in hypertension.",
            "**ESC 2026**: HFrEF now means LVEF under 50%."
          ]
        }
      ],
      tables: [
        {
          heading: "Doses to remember",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Amlodipine",
              "2.5-10 mg oral once daily",
              "Long term",
              "Ankle oedema, gum overgrowth"
            ],
            [
              "Cilnidipine",
              "5-20 mg oral once daily",
              "Long term",
              "Headache; weaker evidence"
            ],
            [
              "Diltiazem SR",
              "120-360 mg oral daily",
              "Long term",
              "No beta-blocker, no HFrEF"
            ],
            [
              "Verapamil SR",
              "120-480 mg oral daily",
              "Long term",
              "Constipation, heart block"
            ],
            [
              "GTN",
              "0.5 mg sublingual",
              "Every 5 minutes, maximum 3",
              "No PDE5 inhibitor"
            ],
            [
              "ISMN extended-release",
              "30-120 mg oral every morning",
              "Long term",
              "Headache; keep nitrate-free gap"
            ],
            [
              "Nicorandil",
              "5-20 mg oral twice daily",
              "Long term",
              "Mouth and anal ulcers"
            ]
          ]
        },
        {
          heading: "DHP versus non-DHP",
          columns: [
            "Point",
            "Amlodipine",
            "Verapamil / diltiazem"
          ],
          rows: [
            [
              "Pulse",
              "Same or faster",
              "Slower"
            ],
            [
              "HFrEF",
              "Neutral",
              "Avoid"
            ],
            [
              "With beta-blocker",
              "Safe",
              "Avoid"
            ],
            [
              "Main side effect",
              "Ankle oedema",
              "Bradycardia, constipation"
            ]
          ]
        },
        {
          heading: "When a nitrate is unsafe",
          columns: [
            "Situation",
            "Reason"
          ],
          rows: [
            [
              "Sildenafil within 24 hours",
              "Severe hypotension"
            ],
            [
              "Tadalafil within 48 hours",
              "Severe hypotension"
            ],
            [
              "Right ventricular infarct",
              "Depends on preload"
            ],
            [
              "Severe AS or obstructive HCM",
              "Fall in preload causes syncope"
            ],
            [
              "Systolic BP under 90 mmHg",
              "Coronary perfusion falls"
            ]
          ]
        }
      ],
      remember: [
        "Amlodipine oedema: pressure, not volume.",
        "Add an ACE inhibitor, not furosemide.",
        "Verapamil: very slow heart, very slow bowel.",
        "Nitrates need a night off.",
        "Sildenafil 24, tadalafil 48.",
        "Swallowed for BP in pregnancy, never under the tongue: nifedipine.",
        "Shock, slow pulse and high sugar: CCB poisoning."
      ]
    }
  },
  "cardiovascular-statin-intolerance": {
    checked: "2026-12",
    updated: [
      "ACC/AHA dyslipidaemia guideline 2026: statin-intolerance algorithm with another statin, less-than-daily dosing or added non-statins.",
      "CTT Lancet 2026: blinded trials do not support most side effects listed on statin labels; small liver-enzyme signal confirmed.",
      "CTT 2024: new diabetes up 10% with low or moderate and 36% with high intensity statins, mostly near the threshold."
    ],
    master: {
      heading: "Statin side effects and intolerance in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Two statins tried, one at lowest dose; improves on stopping"
        ],
        [
          "How common",
          "9.1% overall; 5.9-7.0% by strict definitions"
        ],
        [
          "Placebo comparison",
          "Muscle symptoms 27.1% statin, 26.6% placebo"
        ],
        [
          "Risk factors",
          "Age, hypothyroidism, CKD, interactions, high dose, South Asian on rosuvastatin"
        ],
        [
          "Statin-like pain",
          "Symmetrical thighs, within 4 weeks, clears in 2 weeks"
        ],
        [
          "Tests",
          "CK, creatinine, TSH, ALT, vitamin D"
        ],
        [
          "CK under 4 times ULN",
          "Continue, reduce, or pause and rechallenge"
        ],
        [
          "CK 4-10 times ULN",
          "Stop if symptoms; low-dose retry"
        ],
        [
          "CK over 10 times ULN",
          "Stop; same-day kidney tests"
        ],
        [
          "Rechallenge",
          "Rosuvastatin 5 mg daily, then alternate days"
        ],
        [
          "Substitutes",
          "Ezetimibe, bempedoic acid, PCSK9 antibody, inclisiran"
        ],
        [
          "ALT",
          "Act if over 3 times ULN on repeat"
        ],
        [
          "New diabetes",
          "Continue the statin and treat diabetes"
        ],
        [
          "Persistent weakness",
          "Anti-HMGCR antibody; no more statin"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Muscle symptoms on a statin",
        steps: [
          {
            label: "Ask about weakness and dark urine",
            detail: "Yes: same-day CK, creatinine, potassium",
            tone: "warn"
          },
          {
            label: "Look for other causes",
            detail: "TSH, vitamin D, interacting drugs, exercise"
          },
          {
            label: "Measure CK",
            detail: "Use the laboratory's upper limit",
            tone: "decision"
          },
          {
            label: "Under 4 times ULN",
            detail: "Reduce, or pause 2-4 weeks"
          },
          {
            label: "4-10 times ULN with symptoms",
            detail: "Stop, recheck, retry low dose"
          },
          {
            label: "Over 10 times ULN",
            detail: "Stop; admit if kidney injury",
            tone: "warn"
          },
          {
            label: "Rechallenge when clear",
            detail: "Low dose of another statin",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Getting LDL down despite intolerance",
        steps: [
          {
            label: "Lower dose or different statin",
            detail: "Rosuvastatin 5 mg or atorvastatin 10 mg daily"
          },
          {
            label: "Less-than-daily dosing",
            detail: "Rosuvastatin 5-10 mg alternate days"
          },
          {
            label: "Add ezetimibe",
            detail: "10 mg daily"
          },
          {
            label: "Add bempedoic acid",
            detail: "180 mg daily; watch gout and gallstones"
          },
          {
            label: "PCSK9 antibody or inclisiran",
            detail: "Very high risk and still above goal"
          },
          {
            label: "Check lipids at 4-12 weeks",
            detail: "Keep the highest tolerated statin dose",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Myalgia, toxic myopathy or immune myopathy?",
        columns: [
          "Point",
          "Myalgia",
          "Toxic myopathy",
          "Immune myopathy"
        ],
        rows: [
          [
            "Power",
            "Normal",
            "May be weak",
            "Proximal weakness"
          ],
          [
            "CK",
            "Normal",
            "Raised",
            "Very high"
          ],
          [
            "After stopping",
            "Settles in weeks",
            "Recovers",
            "Persists or worsens"
          ],
          [
            "Statin again",
            "Yes",
            "Cautiously",
            "Never"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Intolerance needs **two statins**, one at the lowest daily dose.",
            "Symptoms must improve on **reducing or stopping**.",
            "**Complete**: no statin tolerated. **Partial**: some dose tolerated but goal missed.",
            "Overall prevalence is about **9%**, and lower by strict definitions.",
            "In blinded trials, muscle symptoms were **27.1% on statin and 26.6% on placebo**."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "Untreated **hypothyroidism**, older age, CKD, alcohol and low vitamin D.",
            "**Clarithromycin, azoles and gemfibrozil** raise statin levels.",
            "South Asians have higher **rosuvastatin** levels; start with 5 mg.",
            "**Simvastatin 80 mg** should not be started.",
            "**Nocebo**: expecting harm produces real pain."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Myalgia**: ache with normal CK.",
            "**Myopathy**: pain or weakness with raised CK.",
            "**Rhabdomyolysis**: CK over 10 times normal with kidney injury, or over 50 times.",
            "**Immune myopathy**: weakness and high CK continue after stopping."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Statin pain is **symmetrical**, in thighs, buttocks or calves.",
            "It usually starts within **4 weeks** and clears within 2 weeks of stopping.",
            "Test **proximal power** by rising from a chair without using the arms.",
            "Weakness or **dark urine** needs same-day tests."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Check **CK**, creatinine, potassium, TSH, ALT and vitamin D.",
            "Do not check CK routinely in people **without symptoms**.",
            "Do not start a statin if CK is over **4 times** normal.",
            "Act on ALT only if over **3 times normal on repeat**.",
            "Test **anti-HMGCR** if weakness persists after stopping."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Correct thyroid disease, vitamin D and **drug interactions** first.",
            "CK under 4 times normal: reduce, or pause for **2-4 weeks**.",
            "CK over **10 times** normal: stop and check kidneys today.",
            "Rechallenge with **rosuvastatin 5 mg** or atorvastatin 10 mg.",
            "Next, try rosuvastatin **5-10 mg on alternate days**."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Add **ezetimibe 10 mg** daily.",
            "Then **bempedoic acid 180 mg** daily; it is not activated in muscle.",
            "**PCSK9 antibodies** lower LDL by about 50-60%.",
            "**Fenofibrate, niacin and coenzyme Q10** are not substitutes.",
            "Never leave a stent patient **without** lipid treatment."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**New diabetes**: continue the statin and treat the glucose.",
            "**Fatty liver**: a statin is safe and useful.",
            "**Decompensated cirrhosis**: avoid.",
            "**Pregnancy**: stop in most women.",
            "**CrCl under 30**: limit rosuvastatin to 10 mg."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Rhabdomyolysis**: saline early, treat potassium, protect the kidneys.",
            "**Immune myopathy**: refer; immunoglobulin or steroids; no statin again.",
            "Jaundice on a statin: stop and refer.",
            "Recheck lipids **4-12 weeks** after any change."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**ACC/AHA 2026**: alternate statin, less-than-daily dosing or added non-statins.",
            "**CTT 2026**: memory loss, depression and poor sleep are not caused by statins.",
            "**CTT 2024**: diabetes risk rises 10%, or 36% with high intensity.",
            "**CLEAR Outcomes 2023**: bempedoic acid cut major events by 13%."
          ]
        }
      ],
      tables: [
        {
          heading: "Rechallenge drugs and substitutes",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Rosuvastatin",
              "5-10 mg oral daily or alternate days",
              "Long term",
              "Start 5 mg in South Asians"
            ],
            [
              "Atorvastatin",
              "10 mg oral daily or alternate days",
              "Long term",
              "CYP3A4 interactions"
            ],
            [
              "Ezetimibe",
              "10 mg oral daily",
              "Long term",
              "Diarrhoea, mild ALT rise"
            ],
            [
              "Bempedoic acid",
              "180 mg oral daily",
              "Long term",
              "Gout, gallstones, tendon rupture"
            ],
            [
              "Evolocumab",
              "140 mg SC every 2 weeks",
              "Long term",
              "Injection-site reaction, cost"
            ],
            [
              "Inclisiran",
              "284 mg SC at 0, 3 months, then 6-monthly",
              "Long term",
              "Injection-site reaction, cost"
            ]
          ]
        },
        {
          heading: "CK and action",
          columns: [
            "CK level",
            "Action"
          ],
          rows: [
            [
              "Under 4 times ULN",
              "Reduce or pause, then rechallenge"
            ],
            [
              "4-10 times ULN with symptoms",
              "Stop, recheck, low-dose retry"
            ],
            [
              "Over 10 times ULN",
              "Stop, same-day kidney function"
            ],
            [
              "Over 50 times ULN",
              "Rhabdomyolysis: admit"
            ]
          ]
        },
        {
          heading: "Other causes of muscle pain",
          columns: [
            "Cause",
            "Clue"
          ],
          rows: [
            [
              "Hypothyroidism",
              "High TSH, LDL and CK"
            ],
            [
              "Osteomalacia",
              "Bone pain, high ALP"
            ],
            [
              "Polymyalgia rheumatica",
              "Over 50, high ESR, normal CK"
            ],
            [
              "Claudication",
              "Calf pain on walking"
            ],
            [
              "Inflammatory myopathy",
              "Weakness, rash, high CK"
            ]
          ]
        }
      ],
      remember: [
        "Two statins, one at the lowest dose.",
        "Four, think; ten, stop.",
        "TSH before blame.",
        "Normal CK is myalgia; raised CK is myopathy.",
        "Rosuvastatin on alternate days, not simvastatin.",
        "New diabetes: keep the statin.",
        "Still weak after stopping: anti-HMGCR."
      ]
    }
  },
  "cardiovascular-troponin-natriuretic-interpretation": {
    checked: "2026-12",
    updated: [
      "Fifth Universal Definition of MI 2026: primary, secondary and procedure-related MI replace types 1-5; sex-specific limits.",
      "ESC heart failure 2026: OPD NT-proBNP limits of 125, 250 and 500 by age.",
      "ESC heart failure 2026: emergency rule-out stays 300, with likely limits of 450, 900 and 1800."
    ],
    master: {
      heading: "Troponin and natriuretic peptides in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Myocardial injury",
          "Troponin above the 99th percentile"
        ],
        [
          "Acute injury",
          "Rise or fall"
        ],
        [
          "Infarction",
          "Acute injury plus evidence of ischaemia"
        ],
        [
          "2026 classes",
          "Primary, secondary, procedure-related"
        ],
        [
          "hs-troponin timing",
          "0 and 1, 2 or 3 hours"
        ],
        [
          "Conventional timing",
          "0 and 6 hours, 12 if needed"
        ],
        [
          "hs-cTnT rule-in",
          "52 ng/L, or 1-hour change of 5"
        ],
        [
          "CKD",
          "Look for change over 20%"
        ],
        [
          "Sepsis",
          "Treat sepsis; no routine ACS drugs"
        ],
        [
          "OPD NT-proBNP likely",
          "125, 250, 500 by age"
        ],
        [
          "Emergency rule-out",
          "NT-proBNP 300, BNP 100"
        ],
        [
          "Emergency likely",
          "450, 900, 1800 by age"
        ],
        [
          "Obesity",
          "Lower the limit by 25%, 30%, 40%"
        ],
        [
          "ARNI",
          "Use NT-proBNP, not BNP"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "A raised troponin: five questions",
        steps: [
          {
            label: "Check ECG within 10 minutes",
            detail: "ST elevation: reperfuse, do not wait",
            tone: "warn"
          },
          {
            label: "Check kit, unit and pain-onset time",
            detail: "0.04 ng/mL is 40 ng/L"
          },
          {
            label: "Repeat the sample",
            detail: "1-3 hours for hs, 6 hours for conventional"
          },
          {
            label: "Rise or fall?",
            detail: "No: chronic injury",
            tone: "decision"
          },
          {
            label: "Evidence of ischaemia?",
            detail: "No: sepsis, PE, myocarditis, failure",
            tone: "decision"
          },
          {
            label: "Yes: infarction",
            detail: "Primary: ACS care. Secondary: treat the cause",
            tone: "good"
          }
        ]
      },
      {
        kind: "flow",
        heading: "Breathless in OPD: using NT-proBNP",
        steps: [
          {
            label: "Suspected heart failure",
            detail: "History, examination, ECG"
          },
          {
            label: "Send NT-proBNP",
            detail: "Note age, BMI, rhythm, eGFR, ARNI"
          },
          {
            label: "Under 125 pg/mL",
            detail: "Unlikely; look for another cause",
            tone: "good"
          },
          {
            label: "At or above 125, 250 or 500 by age",
            detail: "Heart failure likely: echo",
            tone: "decision"
          },
          {
            label: "Obese",
            detail: "Lower the limit by 25-40%",
            tone: "warn"
          },
          {
            label: "Strong suspicion, low value",
            detail: "Still do an echo"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Primary MI, secondary MI and chronic injury",
        columns: [
          "Point",
          "Primary MI",
          "Secondary MI",
          "Chronic injury"
        ],
        rows: [
          [
            "Mechanism",
            "Coronary plaque event",
            "Supply-demand mismatch",
            "Long-standing heart or kidney disease"
          ],
          [
            "Troponin",
            "Rise or fall",
            "Rise or fall",
            "Stable"
          ],
          [
            "Ischaemia",
            "Yes",
            "Yes",
            "No"
          ],
          [
            "Treatment",
            "ACS drugs, angiography",
            "Correct the cause",
            "Control risk factors"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Myocardial injury**: troponin above the 99th percentile.",
            "**Acute injury** needs a rise or fall.",
            "**Infarction** is acute injury plus evidence of ischaemia.",
            "**BNP and NT-proBNP** rise when heart muscle is stretched.",
            "Both tests show strain or damage, **not the cause**."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Cardiac troponin **I and T** leak from damaged or stressed muscle.",
            "hs-troponin rises in **1-3 hours** and peaks at 12-24 hours.",
            "Troponin T stays raised for **10-14 days**, and troponin I for 7-10 days.",
            "**Neprilysin** breaks down BNP but not NT-proBNP.",
            "NT-proBNP depends more on the **kidney**."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "2026 definition: **primary, secondary and procedure-related** MI.",
            "**Primary**: plaque rupture or another acute coronary event.",
            "**Secondary**: anaemia, shock, hypoxia or fast AF.",
            "**Chronic injury**: stable raised value, change 20% or less.",
            "**MINOCA** is a working label, not a final diagnosis."
          ]
        },
        {
          title: "Differential diagnosis",
          points: [
            "Cardiac: heart failure, **myocarditis**, Takotsubo.",
            "Non-cardiac: **sepsis**, pulmonary embolism, CKD, stroke.",
            "India: dengue, scrub typhus, leptospirosis and **scorpion sting**.",
            "False positive: heterophile antibody or fibrin clot."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Read the **kit, unit, cut-off and pain-onset time**.",
            "hs-troponin: **0 and 1, 2 or 3 hours**. Conventional: 0 and 6 hours.",
            "hs-cTnT rule-in: **52 ng/L**, or a change of 5 in one hour.",
            "OPD NT-proBNP likely: **125, 250, 500** by age.",
            "Emergency: rule out under **300**; likely over **450, 900, 1800**.",
            "A negative **card test** early does not exclude MI."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Chest pain: **ECG within 10 minutes** and hospital transfer.",
            "Suspected ACS: **aspirin 300 mg** chewed.",
            "Secondary MI: **correct the cause**; avoid routine heparin.",
            "Raised NT-proBNP in OPD: arrange an **echo**.",
            "If congested, start **furosemide 20-40 mg** daily while waiting."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**CKD**: compare with the old value; look for a change over 20%.",
            "**Sepsis**: marks short-term risk; treat the infection.",
            "**Obesity**: lower the NT-proBNP limit by 25%, 30% or 40%.",
            "**ARNI**: follow NT-proBNP, because BNP may rise.",
            "**AF**: raises natriuretic peptides without heart failure."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**ST elevation**: reperfuse without waiting for troponin.",
            "Raised troponin with **hypoxia and clear lungs**: think embolism.",
            "Unequal pulses: think **aortic dissection**.",
            "Raised troponin with shock or arrhythmia: admit to ICU."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**Fifth Universal Definition 2026** drops the numbered types.",
            "It uses **sex-specific** troponin limits.",
            "**ESC 2026** gives age-based OPD NT-proBNP limits.",
            "BNP has **no age limits**, because data are insufficient."
          ]
        }
      ],
      tables: [
        {
          heading: "First doses once the cause is clear",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Aspirin",
              "300 mg chewed",
              "Once, then 75 mg daily",
              "Bleeding, allergy"
            ],
            [
              "Clopidogrel",
              "300 mg oral load",
              "Then 75 mg daily",
              "Bleeding"
            ],
            [
              "Atorvastatin",
              "80 mg oral daily",
              "Long term",
              "Myalgia"
            ],
            [
              "Enoxaparin",
              "1 mg/kg SC 12-hourly",
              "Up to 8 days",
              "Once daily if CrCl under 30"
            ],
            [
              "Furosemide",
              "40 mg IV or 20-40 mg oral",
              "Titrate",
              "Low potassium, low BP"
            ]
          ]
        },
        {
          heading: "NT-proBNP cut-offs (pg/mL)",
          columns: [
            "Setting",
            "Under 50",
            "50-74",
            "75 and over"
          ],
          rows: [
            [
              "OPD unlikely",
              "Under 125",
              "Under 125",
              "Under 125"
            ],
            [
              "OPD likely",
              "125 or more",
              "250 or more",
              "500 or more"
            ],
            [
              "Emergency rule-out",
              "Under 300",
              "Under 300",
              "Under 300"
            ],
            [
              "Emergency likely",
              "Over 450",
              "Over 900",
              "Over 1800"
            ]
          ]
        },
        {
          heading: "Injury or infarction",
          columns: [
            "Pattern",
            "Change",
            "Ischaemia"
          ],
          rows: [
            [
              "Primary or secondary MI",
              "Yes",
              "Yes"
            ],
            [
              "Acute non-ischaemic injury",
              "Yes",
              "No"
            ],
            [
              "Chronic injury",
              "No",
              "No"
            ]
          ]
        }
      ],
      remember: [
        "Injury is troponin up; infarction is change plus ischaemia.",
        "125 in clinic, 300 in casualty.",
        "Clinic 125-250-500; emergency 450-900-1800.",
        "On ARNI, pick the one with N: NT-proBNP.",
        "Obesity hides failure; AF and CKD exaggerate it.",
        "0.04 ng/mL is 40 ng/L.",
        "In CKD, change matters more than the number."
      ]
    }
  },
  "cardiovascular-young-hypertension": {
    checked: "2026-12",
    updated: [
      "ESC 2024: screen for secondary causes when hypertension is diagnosed before 40; start with sleep apnoea if obese.",
      "AHA/ACC 2025: PREVENT risk; low-risk stage 1 gets a drug if BP is still 130/80 or more after 3-6 months.",
      "ICMR STW May 2026: diagnose on two visits, or one visit at 160/100 or more; two-drug start can be the default.",
      "NICE NG136 review, February 2026: healthy-living advice for raised BP below the diagnostic level."
    ],
    master: {
      heading: "Hypertension under 40 in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Confirmed 140/90 or more at age 18-39"
        ],
        [
          "Burden",
          "Over 1 in 10 younger Indian adults; half unaware"
        ],
        [
          "Lifestyle causes",
          "Obesity, salt, alcohol, poor sleep, inactivity"
        ],
        [
          "Drug causes",
          "Pill, NSAIDs, decongestants, steroids, stimulants"
        ],
        [
          "Secondary causes",
          "Kidney, aldosteronism, OSA, FMD, Takayasu, coarctation"
        ],
        [
          "Must examine",
          "Femoral pulses, both arms, leg BP, bruits, fundus"
        ],
        [
          "Basic tests",
          "Urine albumin, creatinine, potassium, HbA1c, lipids, TSH, ECG"
        ],
        [
          "Extra tests",
          "Aldosterone-renin ratio, renal ultrasound, sleep study"
        ],
        [
          "ISH of the young",
          "Decide by home BP and organ damage"
        ],
        [
          "Start drugs now",
          "160/100 or more, organ damage, diabetes, CKD, CVD"
        ],
        [
          "Drugs",
          "Telmisartan plus amlodipine; chlorthalidone third"
        ],
        [
          "Target",
          "Under 140/90; 130/80 in high risk (ICMR)"
        ],
        [
          "Planning pregnancy",
          "Labetalol, nifedipine ER, methyldopa"
        ],
        [
          "Emergency",
          "180/110-120 with acute organ damage: admit"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "High BP in an adult under 40",
        steps: [
          {
            label: "Repeat correctly, right cuff, both arms",
            detail: "Then home or ambulatory BP"
          },
          {
            label: "Home average 135/85 or more?",
            detail: "No: white-coat, review yearly",
            tone: "decision"
          },
          {
            label: "Ask about pill, NSAIDs, stimulants, alcohol",
            detail: "Stop and recheck in 4-8 weeks"
          },
          {
            label: "Femoral pulses, urine, creatinine, potassium",
            detail: "ECG, HbA1c, lipids, TSH"
          },
          {
            label: "Any clue to a secondary cause?",
            detail: "Targeted test and referral",
            tone: "warn"
          },
          {
            label: "Under 160/100 and low risk",
            detail: "Lifestyle for up to 3 months"
          },
          {
            label: "160/100 or more, or organ damage",
            detail: "Start two drugs now",
            tone: "good"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Isolated systolic hypertension of the young",
        root: "Systolic 140 or more, diastolic under 90",
        arms: [
          {
            label: "Home BP normal, no organ damage",
            tone: "good",
            steps: [
              "Likely spurious or white-coat",
              "Lifestyle advice, no tablets",
              "Home BP every 6 months, clinic yearly"
            ]
          },
          {
            label: "Home BP high or organ damage",
            tone: "warn",
            steps: [
              "True hypertension",
              "Look for a secondary cause",
              "Lifestyle plus drugs"
            ]
          },
          {
            label: "Wide pulse pressure with another illness",
            tone: "decision",
            steps: [
              "Check anaemia, thyroid, aortic regurgitation",
              "Pregnancy test when relevant",
              "Treat the cause"
            ]
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Woman on an ARB who wants a baby",
        steps: [
          {
            label: "Confirm BP and find the cause",
            detail: "Urine albumin, creatinine, potassium"
          },
          {
            label: "Stop ARB, ACE inhibitor, spironolactone, statin",
            detail: "Before conception",
            tone: "warn"
          },
          {
            label: "Start labetalol or nifedipine ER",
            detail: "100 mg twice daily or 30 mg daily"
          },
          {
            label: "Folic acid, weight and tobacco advice",
            detail: "Contraception until BP is controlled"
          },
          {
            label: "Low-dose aspirin at 12-16 weeks",
            detail: "Reduces pre-eclampsia"
          },
          {
            label: "Treat at 140/90 or more",
            detail: "Watch days 3-6 after delivery",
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
            "Confirmed BP of **140/90 or more** at 18-39 years.",
            "**ICMR 2026**: two visits, or one visit at 160/100 or more.",
            "More than **1 in 10** younger Indian adults; about half are unaware.",
            "**10-year risk** looks low, but lifetime risk is high.",
            "Check BP at least every **3 years** under 40."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "Lifestyle: **obesity, salt, alcohol**, poor sleep and inactivity.",
            "Drugs: **combined pill, NSAIDs**, decongestants and steroids.",
            "Gym and street: anabolic steroids, **energy drinks**, cocaine.",
            "Secondary: **kidney disease**, aldosteronism and sleep apnoea.",
            "Vascular: fibromuscular dysplasia, **Takayasu** and coarctation."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Early disease has high **sympathetic drive** and cardiac output.",
            "Obesity adds sodium retention and aldosterone.",
            "In tall thin youths the pulse wave is **amplified** at the arm.",
            "Their **central aortic pressure** may be normal."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Most have **no symptoms**.",
            "Ask about cramps, spells, **snoring** and frothy urine.",
            "Ask every woman about **contraception and pregnancy plans**.",
            "Feel **femoral pulses**, compare both arms and measure leg BP.",
            "Listen for bruits and check the **fundus**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Confirm with **home BP (135/85 or more)** or ambulatory BP.",
            "Test urine albumin, creatinine, **potassium**, HbA1c, lipids, TSH and ECG.",
            "ESC 2024: look for **secondary causes** under 40.",
            "Obese patients: assess **sleep apnoea** first.",
            "**Aldosterone-renin ratio**: a normal potassium does not exclude aldosteronism.",
            "Order metanephrines or cortisol tests only for **clues**."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Salt under **5 g** daily, weight loss and 150 minutes of weekly exercise.",
            "Remove the **offending drug** and recheck in 4-8 weeks.",
            "Low-risk 140-159/90-99: drugs now, or after up to **3 months** of lifestyle.",
            "BP **160/100 or more** or organ damage: start drugs now.",
            "Start **telmisartan 40 mg**, usually with amlodipine 5 mg."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "Third drug: **chlorthalidone 12.5 mg**.",
            "Never combine an **ACE inhibitor with an ARB**.",
            "Beta-blocker only for a **specific reason**, such as migraine or AF.",
            "Check potassium and creatinine **1-2 weeks** after a RAS blocker.",
            "Target **under 140/90**, or under 130/80 in high-risk patients (ICMR)."
          ]
        },
        {
          title: "Special groups",
          points: [
            "**ISH of the young**: normal home BP and no organ damage means no tablets.",
            "**Planning pregnancy**: labetalol, nifedipine ER or methyldopa.",
            "Stop **ARB, ACE inhibitor and spironolactone** before conception.",
            "Avoid the **combined pill**; use an IUD or progestogen-only pill.",
            "After delivery, BP peaks on **days 3-6**."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**180/110-120 with organ symptoms**: admit; lower by up to 25% in the first hour.",
            "Pregnant with **160/110 or more**: treat within 30-60 minutes.",
            "**Papilloedema or haemorrhages**: malignant hypertension.",
            "Low potassium, haematuria, bruit or pulse delay: **refer**."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**ESC 2024**: secondary screening under 40, sleep apnoea first if obese.",
            "**AHA/ACC 2025**: low-risk stage 1 gets a drug after 3-6 months.",
            "**ICMR 2026**: two-drug start can be the default.",
            "**Yano 2015**: ISH raised 31-year risk, more in women."
          ]
        }
      ],
      tables: [
        {
          heading: "Doses to remember",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Telmisartan",
              "40-80 mg oral daily",
              "Long term",
              "High potassium; not in pregnancy"
            ],
            [
              "Amlodipine",
              "5-10 mg oral daily",
              "Long term",
              "Ankle oedema"
            ],
            [
              "Chlorthalidone",
              "12.5-25 mg oral daily",
              "Long term",
              "Low potassium, gout"
            ],
            [
              "Labetalol",
              "100-200 mg oral twice daily",
              "Planning or pregnant",
              "Avoid in asthma"
            ],
            [
              "Nifedipine ER",
              "30-60 mg oral daily",
              "Planning or pregnant",
              "Headache, oedema"
            ],
            [
              "Methyldopa",
              "250 mg oral 2-3 times daily",
              "Pregnancy",
              "Low mood, drowsiness"
            ]
          ]
        },
        {
          heading: "Secondary cause and first test",
          columns: [
            "Cause",
            "Clue",
            "Test"
          ],
          rows: [
            [
              "Kidney disease",
              "Frothy urine",
              "Urine albumin, ultrasound"
            ],
            [
              "Aldosteronism",
              "Low potassium",
              "Aldosterone-renin ratio"
            ],
            [
              "Sleep apnoea",
              "Snoring, obese",
              "Sleep study"
            ],
            [
              "Takayasu",
              "Weak arm pulse",
              "CT or MR aortography"
            ],
            [
              "Coarctation",
              "Radio-femoral delay",
              "Echo, arm-leg BP"
            ],
            [
              "Phaeochromocytoma",
              "Spells",
              "Metanephrines"
            ]
          ]
        },
        {
          heading: "Spurious or true ISH",
          columns: [
            "Point",
            "Spurious",
            "True"
          ],
          rows: [
            [
              "Person",
              "Tall, thin, active",
              "Overweight, smoker"
            ],
            [
              "Home BP",
              "Normal",
              "High"
            ],
            [
              "Organ damage",
              "No",
              "Possible"
            ],
            [
              "Treatment",
              "Review",
              "Lifestyle and drugs"
            ]
          ]
        }
      ],
      remember: [
        "Four Ps: Pill, Painkillers, Powders, Pregnancy plans.",
        "Every young hypertensive: femoral pulse and potassium.",
        "Obese and under 40: sleep apnoea first.",
        "Trust home BP in a tall thin youth.",
        "Lovely New Mother: Labetalol, Nifedipine, Methyldopa.",
        "No RAS blocker without a contraception note.",
        "Low 10-year risk is not low lifetime risk."
      ]
    }
  },
};

export default revision;
