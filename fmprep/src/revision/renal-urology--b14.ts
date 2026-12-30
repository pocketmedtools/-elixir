import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-renal-transplant-followup": {
    checked: "2026-12",
    updated: [
      "TTS CMV Consensus 2025: expanded role for letermovir; immune monitoring to tailor prophylaxis in seropositive kidney recipients",
      "TTS BK Polyomavirus Consensus 2024: monthly plasma PCR to month 9, then 3-monthly to 2 years; clear triggers for reducing immunosuppression",
      "International PTDM Consensus 2024: updated expert statements on post-transplant diabetes",
      "NOTTO 2024-25: 13,476 kidney transplants in India in 2024"
    ],
    master: {
      heading: "Kidney transplant recipient: the whole topic in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Lifelong shared care of a CKD-T patient with a graft in the iliac fossa"
        ],
        [
          "Maintenance drugs",
          "Tacrolimus + mycophenolate + prednisolone about 5 mg; trough 12 hours after the dose"
        ],
        [
          "Raise tacrolimus",
          "Clarithromycin, azoles, diltiazem, verapamil, ritonavir, grapefruit"
        ],
        [
          "Lower tacrolimus",
          "Rifampicin, phenytoin, carbamazepine, phenobarbital, St John's wort"
        ],
        [
          "Rising creatinine",
          "20-25% above baseline: volume, trough, urine, Doppler, BK PCR, biopsy"
        ],
        [
          "Rejection types",
          "Hyperacute, acute T-cell, acute antibody-mediated, chronic active antibody-mediated (Banff)"
        ],
        [
          "Infection timeline",
          "Under 1 month hospital; 1-6 months opportunistic; over 6 months community and TB"
        ],
        [
          "Prophylaxis",
          "Co-trimoxazole for at least 6 months; valganciclovir 3-6 months; isoniazid where indicated"
        ],
        [
          "Vaccines",
          "Inactivated yes; live never. Beware live hepatitis A and live JE in India"
        ],
        [
          "Metabolic",
          "BP under 130/80, statin, OGTT for diabetes, bone health"
        ],
        [
          "Cancer",
          "Yearly skin check, cervical screening, watch for PTLD"
        ],
        [
          "Pregnancy",
          "After 1 year, stable; mycophenolate to azathioprine 6 weeks before; stop ACE inhibitor or ARB"
        ],
        [
          "Refer now",
          "Fever, creatinine rise, graft pain, anuria, seizure, unable to take tablets"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Rising creatinine in a transplant recipient",
        steps: [
          {
            label: "Creatinine 20-25% above own baseline",
            detail: "Same-day assessment",
            tone: "warn"
          },
          {
            label: "Volume, BP, graft, missed doses, new drugs",
            detail: "Diarrhoea, NSAID, clarithromycin, rifampicin"
          },
          {
            label: "12-hour tacrolimus trough and urine culture",
            detail: "High: toxicity. Low: think rejection",
            tone: "decision"
          },
          {
            label: "Doppler ultrasound",
            detail: "Obstruction, collection, artery stenosis or thrombosis"
          },
          {
            label: "Plasma BK and CMV PCR",
            detail: "BK over 10,000 copies/mL or persistently over 1,000: reduce drugs"
          },
          {
            label: "Graft biopsy at transplant unit",
            detail: "Rejection: methylprednisolone 500 mg IV for 3 days",
            tone: "good"
          }
        ]
      },
      {
        kind: "flow",
        heading: "Fever in a transplant recipient",
        steps: [
          {
            label: "Fever or unwell without fever",
            detail: "Any time after transplant",
            tone: "warn"
          },
          {
            label: "Date of transplant and exposures",
            detail: "Under 1, 1-6 or over 6 months",
            tone: "decision"
          },
          {
            label: "Cultures, CBC, creatinine, trough, chest X-ray, CMV PCR",
            detail: "Add malaria, dengue and TB tests in India"
          },
          {
            label: "Sepsis: antibiotics within 1 hour",
            detail: "Avoid aminoglycoside and clarithromycin",
            tone: "warn"
          },
          {
            label: "Call transplant team",
            detail: "They hold mycophenolate first; steroid continues"
          },
          {
            label: "Treat cause and recheck trough in 3-5 days",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "Rejection, BK nephropathy or drug toxicity",
        columns: [
          "Feature",
          "Acute rejection",
          "BK nephropathy",
          "Tacrolimus toxicity"
        ],
        rows: [
          [
            "Trigger",
            "Missed doses, rifampicin",
            "Heavy immunosuppression",
            "Macrolide, azole, diarrhoea"
          ],
          [
            "Trough",
            "Often low",
            "Often normal or high",
            "High"
          ],
          [
            "Clue",
            "Silent; donor-specific antibody",
            "Decoy cells, BK DNA in plasma",
            "Tremor, hyperkalaemia"
          ],
          [
            "Biopsy",
            "Tubulitis or microvascular inflammation",
            "SV40-positive inclusions",
            "Tubular vacuoles, arteriolar hyalinosis"
          ],
          [
            "Treatment",
            "More immunosuppression",
            "Less immunosuppression",
            "Lower dose, remove interacting drug"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A transplant recipient still has CKD; add the suffix **T** to the stage.",
            "The graft lies in the **iliac fossa** and is denervated, so pain may be absent.",
            "India did **13,476 kidney transplants in 2024**, mostly from living donors.",
            "**THOTA 1994** is the law; **NOTTO** is the national registry.",
            "Late graft loss comes from death with a working graft and chronic antibody-mediated rejection."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "**Tacrolimus and ciclosporin** block calcineurin, so IL-2 is not made.",
            "**Mycophenolate and azathioprine** stop lymphocytes making purines.",
            "Calcineurin inhibitors constrict the **afferent arteriole**, causing raised creatinine, BP and potassium.",
            "Loss of T cells lets **CMV, EBV, BK virus and HPV** return."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Hyperacute**: minutes to hours, preformed antibody, graft lost.",
            "**Acute T-cell**: first months, tubulitis, responds to steroid.",
            "**Antibody-mediated**: donor-specific antibody, C4d, harder to treat.",
            "**Chronic active**: slow creatinine rise with proteinuria.",
            "Report the biopsy by the **Banff** system."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Rejection is usually **silent**; creatinine is the only clue.",
            "Steroids hide fever, so malaise alone deserves a full assessment.",
            "**Tremor, headache or seizure** suggests a high tacrolimus level.",
            "Diarrhoea may be infection, **mycophenolate**, CMV or lymphoma, and it raises tacrolimus.",
            "Check skin, nodes, gums, graft bruit and the fistula arm."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Take a **12-hour trough** before the morning tacrolimus dose.",
            "Unwell patient: creatinine, potassium, CBC, urine culture, blood culture and chest X-ray.",
            "Diagnose CMV by **plasma PCR**, not antibodies.",
            "BK virus DNA: **monthly to month 9**, then every 3 months to 2 years.",
            "**Biopsy** separates rejection, BK virus, toxicity and recurrence."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Standard maintenance is **tacrolimus, mycophenolate and prednisolone**.",
            "Never stop or change these without the transplant team.",
            "Prescribe tacrolimus **by brand** and recheck the trough after any switch.",
            "BP target is **under 130/80 mmHg**; amlodipine is a safe first drug.",
            "Give co-trimoxazole for at least 6 months and valganciclovir for 3-6 months."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Sepsis: cultures and antibiotics within **1 hour**; hydrocortisone if shocked.",
            "Acute T-cell rejection: **methylprednisolone 500 mg IV daily for 3 days**.",
            "BK nephropathy: **reduce** immunosuppression, starting with the antimetabolite.",
            "Sudden anuria needs an **urgent Doppler ultrasound**."
          ]
        },
        {
          title: "Special groups",
          points: [
            "Vaccines: inactivated from **3-6 months**; live vaccines never.",
            "In India avoid **live hepatitis A and live JE** vaccines.",
            "Pregnancy: wait 1 year and need stable function.",
            "Change **mycophenolate to azathioprine** at least 6 weeks before conception.",
            "TB treatment: rifampicin lowers tacrolimus; use a specialist **rifabutin** plan."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer the same day for fever, graft pain, anuria or creatinine **20-25% above baseline**.",
            "After the first year, test every **2-3 months for life**.",
            "Yearly: skin check, lipids, urine protein, anti-HBs and cervical screening as due.",
            "Ask about missed doses and new drugs at every visit."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**CMV Consensus 2025** expands the role of letermovir and immune monitoring.",
            "**BK Consensus 2024**: act at persistent load over 1,000 or any over 10,000 copies/mL.",
            "**PTDM Consensus 2024** updates expert advice on post-transplant diabetes."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs after kidney transplant",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Tacrolimus",
              "Oral 12-hourly, by trough",
              "Lifelong",
              "Nephrotoxic, tremor, diabetes, hyperkalaemia"
            ],
            [
              "Mycophenolate mofetil",
              "1 g oral twice daily",
              "Lifelong",
              "Diarrhoea, leucopenia, teratogenic"
            ],
            [
              "Prednisolone",
              "About 5 mg oral daily",
              "Lifelong unless withdrawn by protocol",
              "Diabetes, bone loss; never stop suddenly"
            ],
            [
              "Azathioprine",
              "1-2 mg/kg oral daily",
              "Alternative, safe in pregnancy",
              "Marrow failure with allopurinol"
            ],
            [
              "Co-trimoxazole",
              "480 mg oral daily",
              "At least 6 months",
              "Hyperkalaemia, rash, leucopenia"
            ],
            [
              "Valganciclovir",
              "900 mg oral daily, renal dose",
              "3 months (R+), 6 months (D+/R-)",
              "Leucopenia"
            ]
          ]
        },
        {
          heading: "Tacrolimus interactions",
          columns: [
            "Raises level (toxicity)",
            "Lowers level (rejection)",
            "Safe alternative"
          ],
          rows: [
            [
              "Clarithromycin, erythromycin",
              "Rifampicin",
              "Azithromycin; rifabutin by specialist"
            ],
            [
              "Fluconazole, itraconazole, voriconazole",
              "Phenytoin, carbamazepine",
              "Topical antifungal; levetiracetam"
            ],
            [
              "Diltiazem, verapamil",
              "Phenobarbital",
              "Amlodipine"
            ],
            [
              "Ritonavir, grapefruit",
              "St John's wort",
              "Remdesivir for COVID-19"
            ]
          ]
        },
        {
          heading: "Vaccines after transplant",
          columns: [
            "Give",
            "Never give"
          ],
          rows: [
            [
              "Injectable influenza yearly",
              "MMR and varicella"
            ],
            [
              "PCV20, or PCV13/15 then PPSV23",
              "BCG and oral polio"
            ],
            [
              "Hepatitis B (check anti-HBs)",
              "Yellow fever"
            ],
            [
              "Recombinant zoster, Td/Tdap, COVID-19",
              "Live hepatitis A and live JE"
            ],
            [
              "Typhoid conjugate, inactivated hepatitis A",
              "Oral typhoid and nasal influenza"
            ]
          ]
        }
      ],
      remember: [
        "**Clarithromycin raises, rifampicin ruins.**",
        "**Live = leave it out.**",
        "**BK: back off** the immunosuppression.",
        "Aza + allo = **aplasia**.",
        "Creatinine: compare with the patient's **own baseline**.",
        "CMV appears **after** prophylaxis stops.",
        "FSGS recurs early; **ADPKD and Alport do not**."
      ]
    }
  },
  "renal-urology-polycystic-kidney": {
    checked: "2026-12",
    updated: [
      "KDIGO ADPKD 2025: home BP 110/75 mmHg or less at 18-49 years with CKD G1-G2; office systolic under 120 mmHg from 50 years",
      "KDIGO ADPKD 2025: tolvaptan for eGFR 25 or more with Mayo class 1C-1E or eGFR loss of 3 mL/min or more a year",
      "KDIGO ADPKD 2025: selective aneurysm screening by shared decision"
    ],
    master: {
      heading: "ADPKD and renal cysts: the whole topic in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Inherited, systemic, bilateral enlarging cysts with progressive CKD"
        ],
        [
          "Genes",
          "PKD1 (chromosome 16, severe, about 78%); PKD2 (chromosome 4, mild, about 15%)"
        ],
        [
          "Mechanism",
          "Polycystin loss, low calcium, high cyclic AMP, vasopressin-driven growth"
        ],
        [
          "Presentation",
          "Early hypertension, flank pain, haematuria, stones, masses, family history"
        ],
        [
          "Outside the kidney",
          "Liver cysts, berry aneurysm, mitral valve prolapse, diverticula, hernia"
        ],
        [
          "Ultrasound criteria",
          "15-39: 3 total; 40-59: 2 each; 60 plus: 4 each"
        ],
        [
          "Risk staging",
          "Mayo 1A-1E; PROPKD; eGFR slope"
        ],
        [
          "BP",
          "ACE inhibitor or ARB; 110/75 or less at home (18-49), systolic under 120 (50 plus)"
        ],
        [
          "Lifestyle",
          "Sodium under 2 g, water 2 litres, protein 0.8-1 g/kg, no NSAIDs or smoking"
        ],
        [
          "Tolvaptan",
          "45/15 mg to 90/30 mg; LFT monthly for 18 months, then every 3 months"
        ],
        [
          "Cyst infection",
          "Ciprofloxacin or co-trimoxazole for 4-6 weeks; urine may be sterile"
        ],
        [
          "Simple cyst",
          "Bosniak I-II none; IIF follow; III-IV urology"
        ],
        [
          "Kidney failure",
          "Transplant best; no recurrence; screen related donors"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing ADPKD",
        steps: [
          {
            label: "Early hypertension, flank mass, haematuria or family history",
            detail: "Take a three-generation tree"
          },
          {
            label: "Counsel, then ultrasound KUB",
            detail: "Consent, insurance and family issues"
          },
          {
            label: "Affected first-degree relative?",
            detail: "Use age-specific criteria",
            tone: "decision"
          },
          {
            label: "15-39: 3 total; 40-59: 2 each; 60 plus: 4 each",
            detail: "Meets the number: ADPKD confirmed",
            tone: "good"
          },
          {
            label: "No family history or unclear scan",
            detail: "Large kidneys with over 10 cysts each: likely; genetic test"
          },
          {
            label: "Baseline eGFR, ACR, BP and MRI volume",
            detail: "Assign Mayo class 1A-1E"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Management ladder in ADPKD",
        steps: [
          {
            label: "Everyone",
            detail: "Low salt, 2 litres of water, no NSAIDs, no smoking"
          },
          {
            label: "BP above target",
            detail: "ACE inhibitor or ARB to maximum tolerated dose"
          },
          {
            label: "Rapid progressor with eGFR 25 or more",
            detail: "Tolvaptan 45/15 mg with liver monitoring",
            tone: "decision"
          },
          {
            label: "Complication",
            detail: "Treat bleeding, infection, stone or headache urgently",
            tone: "warn"
          },
          {
            label: "eGFR about 20",
            detail: "Transplant work-up and donor screening",
            tone: "good"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Acute flank pain in ADPKD",
        root: "Acute flank pain",
        arms: [
          {
            label: "Bleeding",
            steps: [
              "Haematuria, no fever",
              "Rest, fluids, paracetamol",
              "Hold ACE inhibitor and tolvaptan"
            ]
          },
          {
            label: "Infection",
            tone: "warn",
            steps: [
              "Fever and high CRP",
              "Blood culture; urine may be sterile",
              "Cyst-penetrating antibiotic for 4-6 weeks"
            ]
          },
          {
            label: "Stone",
            tone: "decision",
            steps: [
              "Colicky pain",
              "Non-contrast CT",
              "Urgent decompression if infected or anuric"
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
            "**ADPKD** is the commonest inherited kidney disease and is a systemic disorder.",
            "It affects about **1 in 1,000 to 2,500** people.",
            "About half reach kidney failure by around **age 60**.",
            "**Simple cysts** are benign, few, and common after 50 years."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**PKD1** on chromosome 16 is common and severe.",
            "**PKD2** on chromosome 4 is milder.",
            "Each child has a **50% risk**; 10-25% have no family history.",
            "Fast progress: male sex, truncating PKD1, large kidneys, hypertension before 35."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Loss of polycystin lowers cell calcium and raises **cyclic AMP**.",
            "**Vasopressin** drives cyst growth, so water and tolvaptan help.",
            "Cysts press on vessels and release **renin**, causing early hypertension.",
            "Hyperfiltration keeps eGFR normal for years while kidney volume rises."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "**Hypertension** at about 30 years is the commonest early sign.",
            "Flank pain, visible **haematuria**, stones, infection and nocturia are common.",
            "Feel for bilateral **ballotable flank masses** and a nodular liver.",
            "Outside the kidney: **liver cysts, berry aneurysm, mitral valve prolapse**.",
            "Ask about dialysis or **brain haemorrhage** in the family."
          ]
        },
        {
          title: "Investigations",
          points: [
            "**Ultrasound** is the first test in patients and relatives.",
            "Criteria: **3 total, 2 each, 4 each** for 15-39, 40-59 and 60 plus.",
            "**MRI** gives kidney volume and the Mayo class.",
            "Genetic test if there is no family history, an unclear scan or a **young donor**.",
            "Heavy proteinuria suggests a second disease."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Start an **ACE inhibitor or ARB** and never combine them.",
            "Age 18-49 with CKD G1-G2: home BP **110/75 mmHg or less** if tolerated.",
            "Age 50 plus: office systolic **under 120 mmHg** if tolerated.",
            "Sodium under **2 g/day**, water at least **2 litres**, no smoking.",
            "Avoid **NSAIDs**; use paracetamol for pain."
          ]
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Tolvaptan** if eGFR is 25 or more with fast progression.",
            "Fast means **Mayo 1C-1E** or eGFR loss of 3 mL/min or more yearly.",
            "Check LFT **monthly for 18 months**, then every 3 months.",
            "Warn about thirst, polyuria and stopping on sick days.",
            "Transplant is best for kidney failure; ADPKD does not recur."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "**Thunderclap headache**: urgent CT for subarachnoid haemorrhage.",
            "**Cyst infection**: urine may be sterile; treat for 4-6 weeks.",
            "**Cyst bleeding**: rest and fluids; hold ACE inhibitor and tolvaptan.",
            "Stones are often **uric acid**; use non-contrast CT.",
            "Jaundice on tolvaptan: stop the drug and refer."
          ]
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: stop ACE inhibitor, ARB and tolvaptan; watch for **pre-eclampsia**.",
            "Severe liver cysts: avoid **oestrogen**.",
            "Children at risk: check BP; scan only after discussion.",
            "Screen related **kidney donors** carefully.",
            "Complex single cyst: use **Bosniak**; classes III and IV go to urology."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**KDIGO 2025** is the first KDIGO guideline on ADPKD.",
            "It gives BP targets by age and uses the **Mayo class** to choose tolvaptan.",
            "Aneurysm screening is **selective**, by shared decision; repeat at about 5-10 years if high risk."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs in ADPKD",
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
              "Potassium rise; stop in pregnancy"
            ],
            [
              "Ramipril",
              "2.5-10 mg oral daily",
              "Long term",
              "Cough, potassium rise; stop in pregnancy"
            ],
            [
              "Tolvaptan",
              "45/15 mg oral, up to 90/30 mg",
              "Long term by nephrologist",
              "Polyuria, liver injury, high sodium"
            ],
            [
              "Ciprofloxacin",
              "500 mg oral twice daily, renal dose",
              "4-6 weeks for cyst infection",
              "Tendon, QT, resistance"
            ],
            [
              "Co-trimoxazole",
              "960 mg oral twice daily, renal dose",
              "4-6 weeks for cyst infection",
              "Potassium rise, rash"
            ]
          ]
        },
        {
          heading: "Cystic kidney: which disease?",
          columns: [
            "Condition",
            "Kidney size",
            "Clue"
          ],
          rows: [
            [
              "ADPKD",
              "Large",
              "Affected parent, liver cysts"
            ],
            [
              "Simple cysts",
              "Normal",
              "Over 50, few cysts"
            ],
            [
              "Acquired cystic disease",
              "Small",
              "Long dialysis, cancer risk"
            ],
            [
              "ARPKD",
              "Large",
              "Child, hepatic fibrosis"
            ],
            [
              "Tuberous sclerosis",
              "Variable",
              "Angiomyolipoma, skin signs, epilepsy"
            ],
            [
              "Von Hippel-Lindau",
              "Variable",
              "Renal cancer, haemangioblastoma"
            ]
          ]
        },
        {
          heading: "Ultrasound criteria with a family history",
          columns: [
            "Age",
            "Needed for diagnosis"
          ],
          rows: [
            [
              "15-39",
              "3 or more cysts in total"
            ],
            [
              "40-59",
              "2 or more in each kidney"
            ],
            [
              "60 and over",
              "4 or more in each kidney"
            ],
            [
              "Age 40 or over, fewer than 2 cysts",
              "ADPKD excluded"
            ]
          ]
        }
      ],
      remember: [
        "**3 total, 2 each, 4 each.**",
        "**PKD1 = 16 = worse; PKD2 = 4 = milder.**",
        "Tolvaptan: **thirst, toilets, transaminases**.",
        "Large cystic kidneys: ADPKD. Small cystic kidneys: **dialysis**.",
        "Mayo for ADPKD, **Bosniak** for one complex cyst.",
        "Sterile urine does not exclude an **infected cyst**.",
        "Measure **BP in every relative**."
      ]
    }
  },
  "renal-urology-ckd-unknown-aetiology": {
    checked: "2026-12",
    updated: [
      "STOP CKDu interim report, September 2025: 550 people with CKD, 399 classed as CKDu, in four Uddanam mandals",
      "BMC Nephrology review 2025: diagnostic criteria for CKDu still differ widely between studies"
    ],
    master: {
      heading: "CKDu in India: the whole topic in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Definition",
          "Persistent CKD with known causes excluded; tubulointerstitial"
        ],
        [
          "Where",
          "Uddanam; also Odisha, Goa, Telangana, Tamil Nadu, Chhattisgarh"
        ],
        [
          "Burden",
          "Uddanam CKD: about 21% of men and 16% of women"
        ],
        [
          "Who",
          "Rural farm workers aged 30-60 years, both sexes"
        ],
        [
          "Suspected causes",
          "Heat, dehydration, NSAIDs, herbal toxins, agrochemicals, metals; none proven alone"
        ],
        [
          "Mechanism",
          "Repeated tubular injury to interstitial fibrosis"
        ],
        [
          "Clinical picture",
          "Silent, normal BP, bland urine, nocturia, small kidneys"
        ],
        [
          "Laboratory",
          "Low eGFR, protein under 2 g/g, low potassium, high uric acid"
        ],
        [
          "Biopsy",
          "Interstitial fibrosis, tubular atrophy, no immune deposits"
        ],
        [
          "Screening",
          "Creatinine eGFR + ACR + BP + glucose; repeat at 3 months"
        ],
        [
          "Treatment",
          "Remove exposure; standard CKD care"
        ],
        [
          "Prevention",
          "Water, rest, shade; safe water; no NSAIDs"
        ],
        [
          "Programme",
          "PMNDP, NP-NCD, Ayushman Arogya Mandir"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "Screening and diagnosis in a hotspot",
        steps: [
          {
            label: "Adult farm worker or resident of a hotspot",
            detail: "Exposure history, BP, glucose"
          },
          {
            label: "Creatinine eGFR and urine ACR",
            detail: "Never dipstick alone"
          },
          {
            label: "eGFR under 60 or ACR 30 mg/g or more?",
            detail: "No: advice and yearly retest",
            tone: "decision"
          },
          {
            label: "Look for AKI and repeat at 3 months",
            detail: "Stop NSAIDs; avoid testing just after hot work"
          },
          {
            label: "Exclude diabetes, hypertension, GN, obstruction",
            detail: "Ultrasound, microscopy; protein over 2 g/g excludes CKDu",
            tone: "warn"
          },
          {
            label: "Probable CKDu: stage by G and A",
            detail: "Potassium, uric acid; consider early biopsy",
            tone: "good"
          }
        ]
      },
      {
        kind: "ladder",
        heading: "Management ladder in CKDu",
        steps: [
          {
            label: "Remove exposure",
            detail: "Water 250 mL every 15-20 minutes in heat; rest; no NSAIDs"
          },
          {
            label: "Standard CKD care",
            detail: "BP under 130/80 mmHg; ARB if albuminuria; SGLT2 inhibitor if eligible"
          },
          {
            label: "Treat complications",
            detail: "Potassium, acidosis, anaemia, bone disease"
          },
          {
            label: "eGFR under 30 or rapid fall: refer",
            detail: "Protect arm veins; counsel family",
            tone: "decision"
          },
          {
            label: "Kidney replacement",
            detail: "Transplant, or dialysis under PMNDP",
            tone: "good"
          }
        ]
      },
      {
        kind: "compare",
        heading: "CKDu, diabetic disease or glomerulonephritis",
        columns: [
          "Feature",
          "CKDu",
          "Diabetic kidney disease",
          "Glomerulonephritis"
        ],
        rows: [
          [
            "BP",
            "Normal until late",
            "Usually high",
            "High early"
          ],
          [
            "Protein",
            "Low",
            "Moderate to heavy",
            "Often over 1 g/day"
          ],
          [
            "Sediment",
            "Bland",
            "Bland",
            "Red cells and casts"
          ],
          [
            "Clue",
            "Farm work, hotspot",
            "Retinopathy",
            "Haematuria, oedema"
          ],
          [
            "Kidney size",
            "Small later",
            "Normal or large",
            "Small later"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**CKDu** is CKD with all known causes excluded.",
            "It is a **tubulointerstitial** disease of rural farming communities.",
            "**Uddanam** in Srikakulam, Andhra Pradesh, is the main Indian hotspot.",
            "There, CKD affects about **21% of men and 16% of women**.",
            "Similar disease occurs in **Sri Lanka and Central America**."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "No single cause is proven; write **associated with**.",
            "**Heat stress and dehydration** have the best evidence, mainly from Central America.",
            "Other suspects: **NSAIDs**, herbal toxins, agrochemicals, metals and silica.",
            "Family history and low birth weight may add risk."
          ]
        },
        {
          title: "Pathophysiology",
          points: [
            "Heat and volume loss reduce blood flow to the **proximal tubule**.",
            "Repeated small injuries heal badly and cause **interstitial fibrosis**.",
            "Glomeruli are spared early, so **protein is low** and BP is normal.",
            "Tubular loss causes **low potassium**, high uric acid and nocturia."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Suspected**: eGFR under 60, ACR over 30 mg/g or protein over 150 mg/g.",
            "**Probable**: also low potassium or high uric acid, with other diseases excluded.",
            "**Confirmed**: persists at 12 weeks with a consistent biopsy.",
            "Protein over **2 g/g excludes** CKDu.",
            "Also give the KDIGO **G and A stage**."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Early disease is **silent**; later nocturia, cramps and fatigue.",
            "BP is normal and there is **no oedema**.",
            "Ask about crop, heat, water, spraying, **NSAIDs** and affected neighbours.",
            "Oedema, haematuria or retinopathy suggests **another diagnosis**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Measure **creatinine and ACR**; dipstick alone misses cases.",
            "Repeat at **3 months** to exclude AKI.",
            "Ultrasound shows normal, later **small smooth kidneys**.",
            "Check potassium, uric acid, glucose and urine microscopy.",
            "Biopsy: fibrosis, tubular atrophy and **negative immunofluorescence**."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "There is no specific cure; **remove exposure** and give CKD care.",
            "Drink about **250 mL every 15-20 minutes** in hot work, with shade and rest.",
            "Stop **NSAIDs** and unregulated herbal medicines.",
            "BP under **130/80 mmHg**; use an ARB if albuminuria is present.",
            "Use an **SGLT2 inhibitor** if eligible; pause when ill or dehydrated."
          ]
        },
        {
          title: "Complications and red flags",
          points: [
            "Dark urine or collapse in heat: **AKI, rhabdomyolysis or heat stroke**.",
            "Fever with AKI: think **leptospirosis or malaria**.",
            "Potassium **6.0 mmol/L or more**: admit.",
            "Do not push fluids in a patient with **oedema** or low urine output."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer if eGFR is **under 30**, falls quickly, or the cause is unclear.",
            "G1-G2 yearly, G3 every 6 months, G4 every **3 months**.",
            "Protect arm veins from **G4**.",
            "**PMNDP** gives free dialysis to eligible poor patients.",
            "Report clusters to the district health authority."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**STOP CKDu** repeated abnormal tests across 67 villages, giving stronger prevalence data.",
            "Its 2025 interim report counted **399 CKDu among 550 CKD** cases.",
            "Criteria still differ, so compare studies with care."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs in CKDu",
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
              "Long term if albuminuria with hypertension",
              "Potassium rise; stop when dehydrated"
            ],
            [
              "Dapagliflozin",
              "10 mg oral daily",
              "Long term if eligible",
              "Volume loss; pause when ill"
            ],
            [
              "Amlodipine",
              "5-10 mg oral daily",
              "Long term",
              "Ankle swelling"
            ],
            [
              "Sodium bicarbonate",
              "500 mg-1 g oral 2-3 times daily",
              "By bicarbonate level",
              "Sodium load"
            ],
            [
              "Paracetamol",
              "500 mg-1 g oral, maximum 3 g/day",
              "Short course",
              "Use instead of NSAIDs"
            ]
          ]
        },
        {
          heading: "Case definition",
          columns: [
            "Level",
            "Needs"
          ],
          rows: [
            [
              "Suspected",
              "Low eGFR or mild proteinuria, no known cause"
            ],
            [
              "Probable",
              "Plus low potassium or high uric acid"
            ],
            [
              "Confirmed",
              "Plus 12 weeks and biopsy, or clinical if biopsy impossible"
            ],
            [
              "Excluded",
              "Protein over 2 g/g"
            ]
          ]
        },
        {
          heading: "Three hotspots compared",
          columns: [
            "Place",
            "Typical workers",
            "Main suspect"
          ],
          rows: [
            [
              "Uddanam, India",
              "Farm and rural workers, both sexes",
              "Unknown, probably several factors"
            ],
            [
              "Sri Lanka",
              "Rice farmers",
              "Water and agrochemicals"
            ],
            [
              "Central America",
              "Sugarcane workers, mostly men",
              "Heat stress and dehydration"
            ]
          ]
        }
      ],
      remember: [
        "**Tubules first, protein last.**",
        "**Water, rest, shade.**",
        "Farmer + normal BP + bland urine + small kidneys = **CKDu**.",
        "**Over 2 g/g is not CKDu.**",
        "Test **blood, not only dipstick**.",
        "Repeat at **3 months** before you label.",
        "Associated, **not proven cause**."
      ]
    }
  },
};

export default revision;
