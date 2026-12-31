import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// <renal-urology-nephrotic-syndrome-adult>
  "renal-urology-nephrotic-syndrome-adult": {
    checked: "2026-12",
    updated: [
      "KDIGO 2021: membranous nephropathy treated by risk category; adult minimal change steroid taper starts 2 weeks after remission",
      "FDA April 2026: sparsentan approved for FSGS without nephrotic syndrome",
      "FDA November 2026: obinutuzumab approved for primary membranous nephropathy (MAJESTY)",
    ],
    master: {
      heading: "Nephrotic syndrome in adults: whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Proteinuria over 3.5 g/day, albumin under 3.0 g/dL, oedema; usually high lipids"],
        ["Primary causes", "Membranous, minimal change, primary FSGS"],
        ["Secondary causes", "Diabetes, lupus V, AL/AA amyloid, HBV, HCV, HIV, syphilis, cancer, NSAIDs, mercury"],
        ["Clinical clues", "Days: minimal change/FSGS; weeks: membranous; macroglossia and purpura: AL amyloid"],
        ["First tests", "Dipstick, PCR, microscopy, albumin, creatinine, lipids, HbA1c, viral serology, ultrasound"],
        ["Special tests", "Anti-PLA2R, ANA, C3/C4, light chains and immunofixation, biopsy"],
        ["Oedema", "Salt under 5 g; furosemide 40 mg BD; add metolazone; lose 0.5-1 kg/day"],
        ["Minimal change / primary FSGS", "Prednisolone 1 mg/kg/day, maximum 80 mg, up to 16 weeks"],
        ["Membranous", "Low: supportive; moderate/high: rituximab; very high: cyclophosphamide with steroid"],
        ["Clots", "Highest in membranous and albumin under 2.5; LMWH then warfarin INR 2-3"],
        ["Infection", "Vaccinate; HBV cover; co-trimoxazole when prolonged combined immunosuppression"],
        ["Steroid checks", "BP, afternoon glucose, K, mood, bones, eyes; never stop suddenly"],
        ["Refer", "All adults; same day for embolism, sepsis, AKI or respiratory distress"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Swollen adult: reaching the diagnosis",
        steps: [
          {
            label: "Bilateral pitting oedema",
            detail: "Check BP, JVP, weight, retina, tongue and calves",
          },
          {
            label: "Urine dipstick 3+ protein?",
            detail: "If nil or trace, look for heart, liver, thyroid or drug cause",
            tone: "decision",
          },
          {
            label: "Confirm nephrotic syndrome",
            detail: "PCR over 3000-3500 mg/g, albumin under 3.0 g/dL",
          },
          {
            label: "Look for secondary cause",
            detail: "HbA1c, ANA, C3/C4, HBV, HCV, HIV, syphilis; light chains over 40",
          },
          {
            label: "Anti-PLA2R positive with normal eGFR?",
            detail: "Membranous; screen for cancer and HBV; biopsy may be avoided",
            tone: "decision",
          },
          {
            label: "Otherwise biopsy",
            detail: "Defer only in typical diabetes or amyloid proved elsewhere",
          },
          {
            label: "Treat by lesion and risk",
            detail: "Nephrology-led plan with GP monitoring",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Oedema ladder",
        steps: [
          {
            label: "Salt restriction",
            detail: "Under 5 g salt a day; daily weight",
          },
          {
            label: "Oral loop diuretic",
            detail: "Furosemide 40 mg twice daily, or torsemide 10-20 mg daily",
          },
          {
            label: "Double the dose",
            detail: "Check Na, K, creatinine and standing BP",
          },
          {
            label: "Add distal blockade",
            detail: "Metolazone 2.5-5 mg or amiloride 5 mg",
            tone: "warn",
          },
          {
            label: "Admit for IV furosemide",
            detail: "40-80 mg twice daily; 20% albumin only if resistant and depleted",
            tone: "warn",
          },
          {
            label: "Target",
            detail: "0.5-1 kg loss a day without postural drop",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Treatment by lesion",
        root: "Adult nephrotic syndrome",
        arms: [
          {
            label: "Minimal change",
            tone: "good",
            steps: ["Prednisolone 1 mg/kg/day, maximum 80 mg", "Taper 2 weeks after remission", "Relapses: tacrolimus or rituximab"],
          },
          {
            label: "FSGS",
            tone: "decision",
            steps: ["Primary: steroid up to 16 weeks", "Resistant: calcineurin inhibitor", "Secondary: cause and RAAS blocker, no steroid"],
          },
          {
            label: "Membranous",
            steps: ["Low risk: supportive", "Moderate or high: rituximab 1 g twice", "Very high: cyclophosphamide with steroid"],
          },
          {
            label: "Amyloid",
            tone: "warn",
            steps: ["AL: daratumumab-based therapy", "AA: control TB or inflammation"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Proteinuria over 3.5 g/day**, albumin under 3.0 g/dL and oedema define the syndrome.",
            "High lipids are common but not essential.",
            "Heavy proteinuria with normal albumin suggests **secondary FSGS**.",
            "Indian centres disagree on the commonest primary lesion; there is no central registry.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Primary: **membranous, minimal change, FSGS**.",
            "Diabetes is the commonest secondary cause.",
            "Membranous: check **hepatitis B, lupus, syphilis, cancer, NSAIDs and mercury creams**.",
            "Minimal change: NSAIDs, lithium and Hodgkin lymphoma.",
            "FSGS: obesity, single kidney, HIV, reflux, heroin and genes.",
            "AA amyloid: **TB**, bronchiectasis, leprosy and rheumatoid arthritis.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Podocyte injury** lets albumin leak without much inflammation.",
            "Anti-PLA2R forms **subepithelial deposits** in membranous disease.",
            "Plasmin activates **ENaC**, so the kidney retains sodium.",
            "Loss of **antithrombin** and high fibrinogen cause clots.",
            "Loss of **IgG and factor B** causes infection.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Frothy urine, morning facial puffiness, then leg oedema.",
            "Onset over days suggests minimal change; weeks suggests membranous.",
            "**Macroglossia, purpura and postural drop** suggest AL amyloid.",
            "Flank pain plus haematuria suggests **renal vein thrombosis**.",
            "JVP is usually normal; a raised JVP suggests the heart.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Dipstick, **PCR**, microscopy, albumin, creatinine, lipids, HbA1c and ultrasound.",
            "ANA, C3, C4, HBV, HCV, HIV and syphilis.",
            "**Anti-PLA2R** may avoid biopsy when eGFR is normal.",
            "Over 40, send **serum free light chains and immunofixation**.",
            "Biopsy most others; Congo red shows amyloid.",
            "High PCR with low ACR means **light chains**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Salt **under 5 g/day** and protein 0.8-1 g/kg/day.",
            "**Furosemide 40 mg twice daily**, doubled until response.",
            "Add metolazone for resistance; aim to lose **0.5-1 kg/day**.",
            "Give ACE inhibitor or ARB, except when volume depleted.",
            "Prednisolone **1 mg/kg/day, maximum 80 mg**, for minimal change or primary FSGS.",
            "High dose lasts no more than **16 weeks**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Membranous low risk: supportive care; **one third remit**.",
            "Moderate or high risk: **rituximab 1 g IV twice, 2 weeks apart**.",
            "Very high risk: cyclophosphamide with steroid.",
            "Resistant FSGS: tacrolimus or ciclosporin for at least 6 months.",
            "AL amyloid needs plasma cell treatment; AA needs source control.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Membranous plus albumin under 2.5** has the highest clot risk.",
            "Treat clots with LMWH, then warfarin **INR 2-3** while nephrotic.",
            "Vaccinate early; steroids can hide fever.",
            "Admit breathlessness, sepsis, AKI, clot or severe anasarca.",
            "Check **HBV before rituximab**; it can reactivate fatally.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **every adult** within days, and red flags the same day.",
            "On steroids check BP, **afternoon glucose**, potassium, mood, bones and eyes.",
            "Taper from 2 weeks after remission; never stop suddenly.",
            "Repeat anti-PLA2R every 3-6 months in membranous disease.",
            "Teach home dipstick, weekly weight and NSAID avoidance.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "KDIGO 2021 uses **risk-based** membranous treatment.",
            "FDA approved **sparsentan** in 2026 for FSGS without nephrotic syndrome.",
            "FDA approved **obinutuzumab** for membranous nephropathy in November 2026.",
            "Check Indian approval, access and cost separately.",
          ],
        },
      ],
      tables: [
        {
          heading: "Key drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Furosemide", "40 mg oral BD; IV 40-80 mg BD", "Until oedema settles", "Low K/Na, AKI"],
            ["Prednisolone", "1 mg/kg/day oral, maximum 80 mg", "Up to 16 weeks, then taper", "Glucose, infection, bone, mood"],
            ["Rituximab", "1 g IV, days 1 and 15", "Repeat by response", "HBV reactivation, infusion reaction"],
            ["Tacrolimus", "0.05-0.1 mg/kg/day oral in 2 doses", "6-12 months, then taper", "Nephrotoxic, high K, diabetes"],
            [
              "Enoxaparin",
              "40 mg SC OD; treatment 1 mg/kg BD",
              "While risk or clot treatment continues",
              "Bleeding; adjust if eGFR under 30",
            ],
            ["Ramipril", "2.5-10 mg oral OD", "Long-term", "High K, cough; not in pregnancy"],
          ],
        },
        {
          heading: "Lesion by clue",
          columns: ["Lesion", "Clue", "Biopsy"],
          rows: [
            ["Membranous", "Anti-PLA2R, clots", "Subepithelial spikes"],
            ["Minimal change", "Sudden onset, NSAIDs", "Normal light microscopy, effacement"],
            ["FSGS", "High BP; obesity in secondary", "Segmental scars"],
            ["Amyloid", "Macroglossia or chronic TB", "Congo red positive"],
            ["Diabetes", "Retinopathy, slow course", "Kimmelstiel-Wilson nodules"],
          ],
        },
        {
          heading: "Membranous risk",
          columns: ["Risk", "Clue", "Treatment"],
          rows: [
            ["Low", "Protein under 3.5 g, albumin over 3.0", "Supportive"],
            ["Moderate", "Over 3.5 g, not halved in 6 months", "Rituximab or watch"],
            ["High", "Over 8 g for 6 months or low eGFR", "Rituximab or cyclophosphamide with steroid"],
            ["Very high", "Rapid eGFR fall or life-threatening", "Cyclophosphamide with steroid"],
          ],
        },
      ],
      remember: [
        "Dip the urine before giving a diuretic.",
        "**Membranous = PLA2R + clots + cancer check**.",
        "**Thirds**: remission, persistent proteinuria, progression in untreated membranous disease.",
        "Adults get **16 weeks** before steroid resistance is declared.",
        "**ABCDE of loss**: Albumin, Binding proteins, Clot inhibitors, Defence proteins, Erythropoietin.",
        "Steroid alone never treats membranous nephropathy.",
        "Big tongue and black eyes: AL amyloid.",
      ],
    },
  },
// </renal-urology-nephrotic-syndrome-adult>
// <renal-urology-asymptomatic-bacteriuria-pyuria>
  "renal-urology-asymptomatic-bacteriuria-pyuria": {
    checked: "2026-12",
    updated: [
      "IDSA 2019 (still current for ASB): no antibiotics for delirium with bacteriuria without urinary or systemic signs",
      "EAU 2024: no ASB screening or treatment before cardiovascular surgery",
      "IDSA 2025: complicated UTI means infection beyond the bladder",
    ],
    master: {
      heading: "ASB and sterile pyuria: whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["ASB definition", "10^5 CFU/mL or more, no symptoms; 2 samples in women, 1 in men"],
        ["Sterile pyuria", "10 or more WBC/mm3 or 3 or more/HPF with no routine growth"],
        ["Treat ASB", "Pregnancy; urological procedure with mucosal trauma"],
        ["Do not treat", "Diabetes, older adult, catheter, spinal injury, healthy woman, transplant over 1 month"],
        ["Culture trap", "Pyuria, smell, nitrite or antibiogram alone is not an indication"],
        ["Causes: infective", "Recent antibiotics, chlamydia, gonorrhoea, TB, fungi"],
        ["Causes: urological", "Stone, stent, bladder cancer, prostatitis"],
        ["Causes: renal", "NSAIDs, interstitial nephritis, papillary necrosis, glomerular disease"],
        ["Work-up", "Clean repeat, microscopy, NAAT, creatinine, protein, ultrasound"],
        ["Suspected TB", "3-5 morning cultures plus NAAT; CT urography; NTEP"],
        ["Delirium", "No urinary or systemic signs: find other cause, hydrate, observe"],
        ["Refer", "Sepsis, obstruction, AKI, haematuria, persistent pyuria, suspected cancer or TB"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Positive urine culture: first decision",
        steps: [
          {
            label: "Urine culture is positive",
            detail: "Ask why it was sent",
          },
          {
            label: "New urinary or systemic symptoms?",
            detail: "Dysuria, fever, flank pain, haematuria, rigors",
            tone: "decision",
          },
          {
            label: "Yes: assess as UTI",
            detail: "Treat by site, severity and culture",
          },
          {
            label: "No: is it contaminated?",
            detail: "Three organisms or many squames suggests contamination",
            tone: "decision",
          },
          {
            label: "Pregnant or mucosa-breaching procedure?",
            detail: "These are the two routine treatment groups",
            tone: "decision",
          },
          {
            label: "Yes: targeted treatment",
            detail: "Procedure: 1-2 doses; pregnancy: obstetric plan",
          },
          {
            label: "No: no antibiotic",
            detail: "Explain, record and give return advice",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Persistent sterile pyuria ladder",
        steps: [
          {
            label: "Repeat a clean fresh sample",
            detail: "Off antibiotics if stable",
          },
          {
            label: "Review clues",
            detail: "Drugs, STI, stones, TB, smoking",
          },
          {
            label: "Basic tests",
            detail: "Microscopy, NAAT, creatinine, protein, ultrasound",
          },
          {
            label: "Suspected TB",
            detail: "3-5 morning cultures plus NAAT; CT urography",
            tone: "warn",
          },
          {
            label: "Haematuria, smoker or unexplained",
            detail: "Cystoscopy and cytology",
            tone: "warn",
          },
          {
            label: "Treat the proved cause",
            detail: "Repeat urine in 2-4 weeks",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Four urine states",
        columns: ["State", "Symptoms", "Culture", "Action"],
        rows: [
          ["Contamination", "Usually none", "Mixed growth", "Repeat only if needed"],
          ["ASB", "None", "10^5 single organism", "Usually nothing"],
          ["Symptomatic UTI", "New and compatible", "Positive; count may be lower", "Treat by site"],
          ["Sterile pyuria", "May be present", "No routine growth", "Find cause"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**ASB** is 10^5 CFU/mL or more without symptoms.",
            "Women need **two samples**; men need one.",
            "**Sterile pyuria** means white cells but no routine growth.",
            "Pyuria shows inflammation, not proof of infection.",
            "ASB affects 1-5% of healthy premenopausal women and rises with age.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "ASB: age, diabetes, catheter, retention and spinal cord injury.",
            "Sterile pyuria: **antibiotics, chlamydia, TB, stones, NSAIDs and tumour**.",
            "Nearby appendicitis or pelvic infection can add pus cells.",
            "Persistent alkaline urine with **Proteus** suggests struvite stone.",
            "Vaginal contamination is a common false cause.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Colonising bacteria may not attach to or invade the bladder.",
            "They may protect against a more harmful strain.",
            "TB grows slowly and needs **mycobacterial culture**.",
            "NSAIDs can cause interstitial nephritis and papillary necrosis.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask for **new** dysuria, fever, flank pain and haematuria.",
            "Old nocturia or incontinence is not proof of UTI.",
            "Ask about sex, drugs, stones, smoking and past TB.",
            "Beaded vas or scrotal sinus suggests **genital TB**.",
            "Confusion plus bacteria does not prove UTI.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Take clean midstream urine and process within **2 hours** or refrigerate.",
            "**Three or more organisms** suggest contamination.",
            "Low counts can be real in a woman with acute dysuria.",
            "Repeat sterile pyuria, then NAAT, creatinine, protein and ultrasound.",
            "TB: **3-5 early-morning cultures plus NAAT**.",
            "Persistent haematuria or a smoker needs cystoscopy.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Most ASB needs **no antibiotic**.",
            "Treat **pregnancy** and before mucosa-breaching urological surgery.",
            "Before such surgery give 1-2 culture-matched doses.",
            "Do not treat diabetes, old age or a catheter alone.",
            "Never send repeat culture for cure in ASB.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Chlamydia: **doxycycline 100 mg twice daily for 7 days**.",
            "TB: notify NTEP; **2HRZE then 4HRE** if drug-sensitive.",
            "Stop NSAID or suspected interstitial nephritis drug.",
            "Remove infected struvite stone completely.",
            "Avoid ciprofloxacin as a trial when TB is possible.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Confused and stable: use **PINCH ME**, hydrate and review within 48 hours.",
            "Transplant over 1 month: do not screen for ASB.",
            "Neutropenia: evidence is uncertain; treat fever urgently.",
            "Spinal injury: symptoms can be spasms or autonomic dysreflexia.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Infected obstruction needs **drainage plus IV antibiotics**.",
            "TB can cause strictures, small bladder and kidney loss.",
            "Painless haematuria may be bladder cancer.",
            "Antibiotics for ASB cause resistance and C. difficile.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Follow ASB by symptoms, not culture.",
            "Repeat sterile pyuria testing in **2-4 weeks**.",
            "Refer persistent pyuria, haematuria, obstruction, casts or falling eGFR.",
            "IDSA 2025 defines complicated UTI as **beyond the bladder**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Key drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ceftriaxone, if sensitive", "1-2 g IV", "1 dose before urological procedure", "Allergy, C. difficile"],
            ["Amikacin, if sensitive", "15 mg/kg IV", "Single pre-procedure dose", "Kidney and ear toxicity"],
            ["Doxycycline", "100 mg oral BD", "7 days for chlamydia", "Oesophagitis; avoid in pregnancy"],
            ["Metronidazole", "500 mg oral BD", "7 days for trichomonas", "Neuropathy, warfarin interaction"],
            ["2HRZE then 4HRE", "Weight-band oral FDC daily", "6 months", "Hepatitis, optic neuritis"],
          ],
        },
        {
          heading: "Who to treat for ASB",
          columns: ["Group", "Treat?", "Key point"],
          rows: [
            ["Pregnancy", "Yes", "Obstetric regimen"],
            ["TURP or PCNL", "Yes", "Targeted 1-2 doses"],
            ["Diabetes", "No", "No benefit"],
            ["Older or confused, no infection signs", "No", "Find another cause"],
            ["Catheter", "No", "Colonisation"],
            ["Transplant over 1 month", "No", "No benefit"],
          ],
        },
        {
          heading: "Causes of sterile pyuria",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["Partly treated UTI", "Recent antibiotic", "Repeat culture"],
            ["Chlamydia", "New partner", "NAAT"],
            ["TB", "Chronic frequency, haematuria", "Morning urine culture and NAAT"],
            ["Stone", "Colic", "Ultrasound or CT"],
            ["NSAID or AIN", "Creatinine rise", "Drug review and sediment"],
            ["Tumour", "Smoker, haematuria", "Cystoscopy"],
          ],
        },
      ],
      remember: [
        "**Treat the patient, not the culture.**",
        "Two treatment groups: **Pregnancy and Procedure**.",
        "PINCH ME: Pain, Infection, Nutrition, Constipation, Hydration, Medicines, Environment.",
        "Sterile pyuria causes **STONE**: STI and Stones, TB, Old antibiotics, NSAID nephritis, Epithelial tumour.",
        "Three organisms usually means contamination.",
        "Do not start ciprofloxacin before TB samples.",
        "Pus cells do not turn ASB into UTI.",
      ],
    },
  },
// </renal-urology-asymptomatic-bacteriuria-pyuria>
// <renal-urology-stress-incontinence>
  "renal-urology-stress-incontinence": {
    checked: "2026-12",
    updated: [
      "AUA/SUFU 2023: pessary, vaginal insert and PFMT with or without biofeedback; stronger mesh counselling",
      "EAU 2025 limited update: revised mid-urethral sling and behavioural therapy recommendations",
      "NICE QS77: supervised PFMT for at least 3 months remains first-line",
    ],
    master: {
      heading: "Stress incontinence: whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Involuntary leakage on effort, cough, sneeze or exercise"],
        ["Mechanism", "Urethral hypermobility, sphincter deficiency or both"],
        ["Risk factors", "Birth, obesity, cough, constipation, menopause, surgery, high-impact sport"],
        ["History", "Trigger, urgency, pads, voiding, births, drugs, future pregnancy"],
        ["Cough test", "Full bladder, 3-4 coughs, repeat standing; immediate leak is positive"],
        ["Basic tests", "Dipstick, 3-day diary, PVR when indicated"],
        ["First-line", "Supervised PFMT at least 3 months: 8 squeezes, 3 times daily, plus knack"],
        ["Lifestyle", "Lose 5-10% weight; treat cough and constipation; stop smoking"],
        ["Device", "Ring or dish pessary with knob; review 3-6 monthly"],
        ["Medicine", "Duloxetine 20 mg BD, then 40 mg BD in selected women; taper"],
        ["Surgery", "Mid-urethral sling, fascial sling, Burch, bulking; explain mesh and voiding risks"],
        ["Mixed UI", "PFMT plus bladder training; treat dominant symptom first"],
        ["Refer urgently", "Haematuria, retention, neurology, fistula, mass, postoperative pain or fever"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Woman with urinary leakage",
        steps: [
          {
            label: "Ask what triggers the leak",
            detail: "Cough/effort, sudden urge, both or continuous",
          },
          {
            label: "Red flag present?",
            detail: "Haematuria, retention, neurology, fistula or mass",
            tone: "warn",
          },
          {
            label: "Do dipstick, diary and examination",
            detail: "PVR if emptying symptoms, prolapse or neuropathy",
          },
          {
            label: "Cough stress test",
            detail: "Comfortably full bladder; repeat standing",
          },
          {
            label: "Leak immediate with cough?",
            detail: "Yes supports SUI; delayed suggests detrusor contraction",
            tone: "decision",
          },
          {
            label: "Treat the main type",
            detail: "SUI: PFMT; urgency: bladder training; mixed: both",
          },
          {
            label: "Review score and goal",
            detail: "At 6-8 weeks and after 3 months",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Stress incontinence treatment ladder",
        steps: [
          {
            label: "Remove triggers",
            detail: "Weight, cough, constipation, smoking and drugs",
          },
          {
            label: "Supervised PFMT",
            detail: "8 contractions, 3 times daily, at least 3 months",
          },
          {
            label: "Add support",
            detail: "Biofeedback if poor technique; pessary or insert",
          },
          {
            label: "Selected drug treatment",
            detail: "Duloxetine 20 mg BD then 40 mg BD; taper",
          },
          {
            label: "Specialist surgery",
            detail: "Sling, Burch, fascial sling or bulking",
            tone: "decision",
          },
          {
            label: "Long-term follow-up",
            detail: "Exercise, voiding, pain and mesh check",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Stress, urgency or mixed?",
        columns: ["Feature", "Stress", "Urgency", "Mixed"],
        rows: [
          ["Trigger", "Cough or effort", "Sudden urge", "Both"],
          ["Night", "Uncommon", "Common", "Variable"],
          ["Cough leak", "Immediate", "Absent or delayed", "May be immediate"],
          ["First care", "PFMT", "Bladder training", "Both, dominant first"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**SUI** is leakage on cough, sneeze, lifting or exercise.",
            "'Stress' means pressure, not mental stress.",
            "**Mixed UI** also has leakage with sudden urgency.",
            "Indian estimates for any female incontinence range about **10-42%**.",
            "Ask directly; many women think leakage after childbirth is normal.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Pregnancy, vaginal birth, forceps and high parity.",
            "**Obesity**, cough, constipation and heavy lifting.",
            "Age, menopause, pelvic surgery and radiotherapy.",
            "ACE inhibitor cough and **alpha-blockers** can worsen leakage.",
            "High-impact sport can cause SUI without childbirth.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Urethral pressure must stay above bladder pressure.",
            "Loss of support causes **urethral hypermobility**.",
            "Weak closure is **intrinsic sphincter deficiency**.",
            "PFMT improves strength and timing; the **knack** means squeeze before a cough.",
            "A sling gives a firm backboard under the mid-urethra.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "A small spurt occurs immediately with effort.",
            "Large delayed leakage suggests detrusor contraction.",
            "Ask about urgency, voiding, pads, sex, bowel and birth history.",
            "Continuous leakage suggests **fistula**.",
            "Weak stream and dribbling suggest retention.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Use a comfortably full bladder and **3-4 strong coughs**.",
            "Repeat standing if the lying test is negative.",
            "Do dipstick and a **3-day diary**.",
            "Check residual if emptying is poor or surgery is planned.",
            "Urodynamics is for mixed, unclear, failed or complicated cases.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Supervised PFMT for at least 3 months** is first-line.",
            "Do **8 contractions, 3 times daily** and use the knack.",
            "Aim for 5-10% weight loss if overweight.",
            "Treat cough and constipation; stop smoking and review drugs.",
            "Pads protect dignity but do not treat the cause.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "A knob **pessary** can help exercise leakage or avoid surgery.",
            "Duloxetine starts **20 mg twice daily**, then 40 mg twice daily.",
            "Check BP, mood and interactions; taper to stop.",
            "Surgery includes mid-urethral or fascial sling, Burch and bulking.",
            "Discuss mesh exposure, pain, retention and repeat operation.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy and breastfeeding: use training or pessary, not duloxetine.",
            "Persistent leakage after 3 postpartum months needs review.",
            "Prolapse can hide leakage; repeat the test after reduction.",
            "Mixed UI: treat the **dominant symptom** and do PFMT.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Haematuria, mass, retention or new neurology needs referral.",
            "Continuous leakage after birth or surgery suggests **fistula**.",
            "Pain and no urine after sling means urgent bladder drainage.",
            "Discharge, bleeding or painful sex may mean **mesh exposure**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review technique at 2-4 weeks and outcome at 3 months.",
            "Refer failed good training, major prolapse or previous surgery.",
            "Keep implant records and ask about pain at every review.",
            "Continue pelvic floor exercise for life.",
            "AUA/SUFU 2023 strengthens mesh counselling.",
          ],
        },
      ],
      tables: [
        {
          heading: "Key drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            [
              "Duloxetine",
              "20 mg oral BD, then 40 mg BD",
              "Increase after 2 weeks; review at 12 weeks; taper",
              "Nausea, high BP; avoid MAOI, liver disease, CrCl under 30",
            ],
            ["Estriol 0.1% cream", "0.5 g vaginally nightly", "2 weeks, then twice weekly", "For atrophy; investigate bleeding"],
            ["Estradiol vaginal tablet", "10 micrograms nightly", "2 weeks, then twice weekly", "For atrophy, not a cure for SUI"],
          ],
        },
        {
          heading: "Leakage types",
          columns: ["Type", "Clue", "First treatment"],
          rows: [
            ["Stress", "Immediate leak on cough", "Supervised PFMT"],
            ["Urgency", "Sudden strong urge", "Bladder training"],
            ["Mixed", "Both", "Both; dominant symptom first"],
            ["Overflow", "High residual, dribble", "Relieve retention"],
            ["Fistula", "Continuous wetness", "Specialist repair"],
          ],
        },
        {
          heading: "Surgery at a glance",
          columns: ["Operation", "Use", "Main warning"],
          rows: [
            ["Retropubic sling", "Good long-term evidence", "Bladder injury, retention, mesh"],
            ["Transobturator sling", "Selected women", "Thigh pain, mesh"],
            ["Fascial sling", "ISD or mesh avoided", "Donor pain, retention"],
            ["Burch", "Mesh avoided", "Larger surgery, prolapse"],
            ["Bulking agent", "Quick recovery needed", "Lower cure, repeat injections"],
          ],
        },
      ],
      remember: [
        "**S for Stress, Sneeze, Small spurt and Squeeze**.",
        "Immediate cough leak is stress; delayed leak is detrusor.",
        "**8 squeezes, 3 times a day, 3 months**.",
        "Knack: squeeze before you sneeze.",
        "Anticholinergics do not treat pure SUI.",
        "TVT hurts the bladder; TOT hurts the thigh.",
        "Never forget **mesh consent and bladder emptying**.",
        "Systemic HRT may worsen urinary leakage.",
      ],
    },
  },
// </renal-urology-stress-incontinence>
};

export default revision;
