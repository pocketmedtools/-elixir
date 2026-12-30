import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// BEGIN renal-urology-urological-emergencies
"renal-urology-urological-emergencies": {
  checked: "2026-12",
  updated: [
    "EAU Urological Infections 2025: Fournier gangrene - antibiotics on presentation, repeated debridement within 24 hours, no adjuncts outside trials.",
    "EAU Sexual and Reproductive Health 2025: phenylephrine 200 micrograms every 3-5 minutes, maximum 1 mg in 1 hour.",
    "AUA/SMSNA 2021: phenylephrine with aspiration first; distal shunts preferred to proximal venous shunts.",
  ],
  master: {
    heading: "Urological emergencies in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Conditions in which hours decide loss of testis, penis, kidney or life"],
      ["The five to list", "**Torsion, priapism, Fournier gangrene, retention, paraphimosis**"],
      ["Also name", "Infected obstructed kidney, clot retention, penile fracture"],
      ["Torsion - signs", "Sudden pain, vomiting, high horizontal hard testis, **absent cremasteric reflex**"],
      ["Torsion - score", "TWIST 0-2 low, 3-4 Doppler, **5-7 theatre**"],
      ["Torsion - treatment", "Explore within **6 hours**, fix both sides; outward detorsion only as a bridge"],
      ["Priapism - types", "Ischaemic: painful, dark blood. High-flow: painless, bright blood"],
      ["Priapism - treatment", "Aspirate, **phenylephrine 200 micrograms every 3-5 min, max 1 mg/hour**, then distal shunt"],
      ["Fournier - signs", "Pain beyond redness, black skin, crepitus, shock in a diabetic"],
      ["Fournier - treatment", "Fluids, pip-tazo plus clindamycin, **urgent repeated debridement**"],
      ["Retention", "14-16 Fr catheter, record volume, tamsulosin, watch for diuresis"],
      ["Paraphimosis", "Plain lidocaine block, compress, reduce; dorsal slit if it fails"],
      ["Prognosis", "Testis under 10% after 24 h; Fournier mortality 20-40%"],
      ["Prevention", "Foreskin forward after catheter; teach boys that testicular pain is an emergency"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Acute painful scrotum",
      steps: [
        {
          label: "Boy or young man with acute scrotal pain",
          detail: "Note time of onset, analgesia, nil by mouth",
          tone: "neutral",
        },
        {
          label: "Score TWIST",
          detail: "Swelling 2, hard 2, reflex absent 1, vomiting 1, high testis 1",
          tone: "decision",
        },
        {
          label: "Score 5-7 or strong suspicion",
          detail: "Straight to theatre; no scan",
          tone: "warn",
        },
        {
          label: "Score 3-4",
          detail: "Urgent Doppler; explore if any doubt remains",
          tone: "decision",
        },
        {
          label: "Score 0-2",
          detail: "Urine test; look for blue dot, epididymitis, hernia",
          tone: "neutral",
        },
        {
          label: "At operation",
          detail: "Untwist, assess viability, fix both testes",
          tone: "good",
        },
      ],
    },
    {
      kind: "ladder",
      heading: "Ischaemic priapism: step up until soft",
      steps: [
        {
          label: "Analgesia, penile block, blood tests",
          detail: "CBC, sickling test; note duration",
          tone: "neutral",
        },
        {
          label: "Aspirate the corpora with a 19G needle",
          detail: "Send gas; irrigate with saline if clotted",
          tone: "neutral",
        },
        {
          label: "Phenylephrine into the corpora",
          detail: "200 micrograms every 3-5 min, max 1 mg in 1 hour; monitor BP",
          tone: "decision",
        },
        {
          label: "Distal corporoglanular shunt",
          detail: "With or without tunnelling",
          tone: "warn",
        },
        {
          label: "Discuss early penile prosthesis",
          detail: "Over 36 hours: recovery of erections is unlikely",
          tone: "warn",
        },
      ],
    },
    {
      kind: "branch",
      heading: "Name the emergency from the main complaint",
      root: "Acute genital or urinary emergency",
      arms: [
        {
          label: "Painful testis",
          tone: "warn",
          steps: ["Torsion until explored", "Explore within 6 hours"],
        },
        {
          label: "Painful persistent erection",
          tone: "warn",
          steps: ["Over 4 hours: ischaemic priapism", "Aspirate and give phenylephrine"],
        },
        {
          label: "Painful perineum, toxic patient",
          tone: "warn",
          steps: ["Fournier gangrene", "Antibiotics, fluids and debridement"],
        },
        {
          label: "Cannot pass urine",
          tone: "decision",
          steps: ["Palpable bladder: catheterise", "Empty bladder: think anuria or shock"],
        },
        {
          label: "Swollen glans with a tight ring",
          tone: "decision",
          steps: ["Paraphimosis: compress and reduce", "Dorsal slit if this fails"],
        },
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "A urological emergency is one where **hours** decide loss of an organ or life.",
          "The five to list: **torsion, priapism, Fournier gangrene, retention, paraphimosis**.",
          "Torsion peaks at **12-18 years** and in newborns; testis salvage is 90% within 6 hours.",
          "Priapism is an erection over **4 hours**; about 95% are ischaemic.",
          "Fournier gangrene is a **polymicrobial necrotising infection** of the perineum and genitals.",
          "All five are **clinical diagnoses**; imaging must not delay treatment.",
        ],
      },
      {
        title: "Causes and risk factors",
        points: [
          "Torsion: **bell-clapper deformity**, often on both sides, and undescended testis.",
          "Priapism: **sickle cell disease**, papaverine injection, antipsychotics, trazodone, leukaemia.",
          "High-flow priapism follows **perineal trauma**.",
          "Fournier: **diabetes**, malnutrition, perianal abscess, stricture, recent surgery, alcohol.",
          "Retention: BPH, constipation, clot, stricture and **anticholinergic drugs**.",
          "Paraphimosis: foreskin left back **after catheterisation**.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "Torsion blocks **veins first**, then arteries, so the testis is swollen before it dies.",
          "Ischaemic priapism is a **compartment syndrome** with hypoxic, acidotic trapped blood.",
          "Smooth muscle fibrosis is permanent by about **48 hours**.",
          "Fournier spreads along **Colles fascia** after small vessels thrombose.",
          "Testes are spared because their arteries come from the **aorta**.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "Torsion: sudden pain with vomiting, **high horizontal testis**, absent cremasteric reflex.",
          "Boys may complain only of **abdominal pain**, so always examine the scrotum.",
          "Ischaemic priapism: rigid painful shaft with a **soft glans**.",
          "Fournier: pain **beyond the redness**, dusky skin, crepitus, shock.",
          "Retention: tender palpable bladder; test perianal sensation and anal tone.",
          "Paraphimosis: swollen glans with a **tight ring** behind it; blue glans means ischaemia.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "**TWIST 5-7** goes to theatre without imaging; 3-4 needs urgent Doppler.",
          "Ischaemic corporal gas: **pO2 under 30, pCO2 over 60, pH under 7.25**.",
          "Priapism also needs CBC and **haemoglobin electrophoresis**.",
          "Fournier: glucose, creatinine, lactate, cultures; CT only if stable and doubtful.",
          "Do **not** send PSA during acute retention.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Give analgesia first: **morphine 0.1 mg/kg IV**.",
          "Torsion: call the surgeon; detorse **outwards** only if theatre is far.",
          "Paraphimosis: **plain lidocaine** block, compress for 5-10 minutes, then reduce.",
          "Retention: **14-16 Fr catheter**, balloon after urine flows, tamsulosin 0.4 mg daily.",
          "Priapism: aspirate, then **phenylephrine 200 micrograms** every 3-5 minutes, maximum 1 mg in an hour.",
        ],
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Torsion: explore, untwist and **fix both testes**; remove a dead testis.",
          "Priapism not settling: **distal shunt**; discuss a prosthesis if over 36 hours.",
          "Fournier: **pip-tazo 4.5 g 6-hourly plus clindamycin**, fluids, insulin and urgent debridement.",
          "Plan a **second look at 24-48 hours** in Fournier gangrene.",
          "Infected obstructed kidney: antibiotics and urgent **nephrostomy or JJ stent**.",
          "Clot retention: **22-24 Fr three-way catheter** and hand washout.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "Sickle priapism: aspirate first; **exchange transfusion** does not replace it.",
          "High-flow priapism: observe, then **selective embolisation** if it persists.",
          "Delirious old man: check for **full bladder and paraphimosis**.",
          "Pelvic fracture with blood at the meatus: **no blind catheter**.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "Phone ahead and write **time of onset** and signs in the referral note.",
          "After torsion, check for **atrophy** at about 6 months.",
          "After paraphimosis, check glucose and refer for later **circumcision**.",
          "Send sickle patients to haematology for **hydroxyurea**.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**EAU 2025**: Fournier debridement within 24 hours; no hyperbaric oxygen outside trials.",
          "**EAU 2025**: phenylephrine 200 micrograms per dose, maximum 1 mg in 1 hour.",
          "**AUA/SMSNA 2021**: distal shunt, not proximal venous shunt, after failed aspiration.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drug table",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Morphine", "0.1 mg/kg IV", "Repeat to comfort", "Sedation, vomiting"],
          ["Phenylephrine", "200 micrograms intracavernosal", "Every 3-5 min, max 1 mg in 1 hour", "High BP, slow pulse"],
          ["Piperacillin-tazobactam", "4.5 g IV 6-hourly", "Until source controlled", "Allergy, AKI with vancomycin"],
          ["Clindamycin", "900 mg IV 8-hourly", "With pip-tazo or meropenem", "C. difficile"],
          ["Lidocaine 1% plain", "Penile block, max 3 mg/kg", "Once", "Never with adrenaline"],
          ["Tamsulosin", "0.4 mg orally daily", "At least 2-3 days before catheter removal", "Postural hypotension"],
        ],
      },
      {
        heading: "Torsion or epididymo-orchitis?",
        columns: ["Feature", "Torsion", "Epididymo-orchitis"],
        rows: [
          ["Onset", "Sudden, minutes", "Gradual, days"],
          ["Vomiting", "Common", "Uncommon"],
          ["Fever and dysuria", "Absent", "Present"],
          ["Lie of testis", "High, horizontal", "Normal"],
          ["Cremasteric reflex", "Absent", "Present"],
          ["Urine", "Normal", "Pus cells"],
          ["Doppler", "Flow absent or low", "Flow increased"],
          ["Action", "Explore now", "Antibiotics and rest"],
        ],
      },
      {
        heading: "Ischaemic and high-flow priapism",
        columns: ["Feature", "Ischaemic", "High-flow"],
        rows: [
          ["Pain", "Severe", "None or mild"],
          ["Blood", "Dark, pH under 7.25", "Bright red"],
          ["Cause", "Sickle cell, drugs", "Trauma"],
          ["Urgency", "Emergency", "Can observe"],
          ["Treatment", "Aspirate, phenylephrine, shunt", "Embolise if persistent"],
        ],
      },
    ],
    remember: [
      "**Time is testis**: 6 hours is the limit.",
      "**TWIST**: swelling 2, hard 2, reflex 1, sickness 1, high-riding 1.",
      "**Open the book** to untwist, then fix both sides.",
      "**Dark blood is danger**; bright blood can wait.",
      "**Pain beyond the redness** is Fournier gangrene until proved otherwise.",
      "**Balloon after urine, foreskin forward after balloon.**",
      "Testes are spared in Fournier because the **aorta** feeds them.",
    ],
  },
},
// END renal-urology-urological-emergencies
// BEGIN renal-urology-renal-function-elderly
"renal-urology-renal-function-elderly": {
  checked: "2026-12",
  updated: [
    "KDIGO 2024: combined creatinine-cystatin C eGFR when available; non-indexed eGFR at extremes of weight for dosing.",
    "AGS Beers 2023: baclofen avoided at eGFR under 60; apixaban preferred to rivaroxaban for long-term use.",
    "STOPP/START version 3 (2023): NSAIDs under eGFR 50, nitrofurantoin under 45, metformin under 30.",
  ],
  master: {
    heading: "Kidney function and drug safety in the elderly",
    columns: ["Heading", "What to write"],
    rows: [
      ["Key idea", "Creatinine stays normal because **muscle and GFR fall together**"],
      ["Rate of loss", "About **1 mL/min/1.73 m2 a year** after 40, very variable"],
      ["Threshold", "CKD is still **eGFR under 60 for over 3 months** at any age (KDIGO 2024)"],
      ["Staging tool", "CKD-EPI 2021 plus ACR; add cystatin C if frail"],
      ["Dosing tool", "**Cockcroft-Gault**: (140 - age) x kg / (72 x creatinine), x 0.85 in women"],
      ["Avoid", "NSAIDs, glibenclamide, baclofen, long-term nitrofurantoin"],
      ["Reduce", "Gabapentin, metformin, digoxin, enoxaparin, co-trimoxazole"],
      ["Triple whammy", "ACE inhibitor or ARB + diuretic + NSAID = AKI"],
      ["Sick days", "Pause **SADMANS**, restart after 24-48 hours of eating"],
      ["Creatinine rise", "Accept up to **30%** after ACE inhibitor, ARB or SGLT2 inhibitor"],
      ["Monitoring", "Yearly; 3-6 monthly if eGFR under 45; 1-2 weeks after a drug change"],
      ["Refer", "eGFR under 30, ACR over 300, fall over 5 a year, unexplained haematuria"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Before prescribing for an older patient",
      steps: [
        {
          label: "Creatinine in the last 3-6 months?",
          detail: "Use a recent value; repeat if unwell",
          tone: "neutral",
        },
        {
          label: "Measure weight and calculate CrCl",
          detail: "Cockcroft-Gault, x 0.85 in women",
          tone: "neutral",
        },
        {
          label: "Frail, thin, amputee or narrow-range drug?",
          detail: "Add cystatin C",
          tone: "decision",
        },
        {
          label: "Is the drug nephrotoxic or renally cleared?",
          detail: "Check NSAID, DOAC, gabapentin, metformin, digoxin",
          tone: "decision",
        },
        {
          label: "Change drug, dose or interval",
          detail: "Keep the loading dose",
          tone: "warn",
        },
        {
          label: "Give sick-day card and test date",
          detail: "Creatinine and potassium in 1-2 weeks",
          tone: "good",
        },
      ],
    },
    {
      kind: "branch",
      heading: "Three ways a drug harms the old kidney patient",
      root: "Reduced GFR and a new drug",
      arms: [
        {
          label: "Damages the kidney",
          tone: "warn",
          steps: ["NSAIDs", "Aminoglycosides", "Herbal remedies with heavy metals"],
        },
        {
          label: "Builds up in the body",
          tone: "decision",
          steps: ["Gabapentin, baclofen", "Digoxin, metformin", "Dabigatran, enoxaparin"],
        },
        {
          label: "Raises potassium",
          tone: "warn",
          steps: ["ACE inhibitor, ARB", "Spironolactone", "Trimethoprim"],
        },
      ],
    },
    {
      kind: "compare",
      heading: "Ageing kidney or CKD?",
      columns: ["Feature", "Ageing", "CKD"],
      rows: [
        ["eGFR fall", "About 1 a year", "Often over 3-5 a year"],
        ["ACR", "Under 30 mg/g", "Often 30 or more"],
        ["Urine sediment", "Bland", "Blood or casts possible"],
        ["Ultrasound", "Smooth, mildly small", "Small, bright, scarred"],
        ["Plan", "Yearly check, safe dosing", "Full kidney protection"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Renal ageing is a slow GFR fall with **bland urine and little albuminuria**.",
          "GFR falls about **1 mL/min a year** after 40, but this varies widely.",
          "KDIGO 2024 keeps **eGFR under 60** as the CKD limit at all ages.",
          "In LASI-DAD, about **23%** of older Indians had eGFR under 60.",
          "**Creatinine looks normal** because muscle mass falls along with GFR.",
        ],
      },
      {
        title: "Causes and risk factors",
        points: [
          "Faster loss: **diabetes, hypertension, albuminuria**, heart failure and past AKI.",
          "Hidden low GFR: **sarcopenia**, low weight, amputation, bed rest, malnutrition.",
          "Drug harm: **polypharmacy**, self-bought pain-killers and herbal mixtures.",
          "Dehydration: poor thirst, diuretics, fear of incontinence and dementia.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "**Nephrosclerosis**: fewer nephrons, thick arterioles and interstitial scarring.",
          "Blood flow depends on **prostaglandins**, so NSAIDs cause AKI easily.",
          "Weak autoregulation means small BP falls reduce GFR.",
          "Low renin and aldosterone make **hyperkalaemia** more likely.",
          "Poor concentrating power causes **nocturia and dehydration**.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "Usually silent; found on a routine creatinine test.",
          "Drug build-up looks like old age: **drowsiness, falls, confusion, jerks**.",
          "Do a **brown-bag review** of every medicine, including herbal ones.",
          "Measure **weight and standing BP** at each visit.",
          "Feel for a **full bladder** in men.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "Creatinine with eGFR, potassium, sodium, **urine ACR** and urinalysis.",
          "Stage with **CKD-EPI 2021**; dose with **Cockcroft-Gault**.",
          "Use **cystatin C** if frail, thin, paralysed or on narrow-range drugs.",
          "Ultrasound with **post-void residue** if eGFR falls suddenly.",
          "No equation is reliable while creatinine is **still changing**.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Ask: is it needed, is there a safer choice, what dose, when to check?",
          "Pain: **paracetamol up to 3 g a day** and topical treatment, not oral NSAIDs.",
          "**Loading dose stays the same**; adjust the maintenance dose or interval.",
          "Keep ACE inhibitor or ARB for albuminuria; accept a **30%** creatinine rise.",
          "SGLT2 inhibitor 10 mg daily if **eGFR is 20 or more**.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "**NSAIDs**: avoid under CrCl 30 (Beers) or eGFR 50 (STOPP).",
          "**Metformin**: maximum 1 g a day at eGFR 30-44; stop under 30.",
          "**Gabapentin and pregabalin**: reduce under 60. **Baclofen**: avoid under 60.",
          "**Enoxaparin**: 1 mg/kg once daily under CrCl 30.",
          "**Apixaban** 2.5 mg twice daily if two of: age 80, 60 kg, creatinine 1.5.",
          "Never use **glibenclamide** in older people.",
        ],
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Admit for **potassium 6.0 or more**, AKI stage 2-3, confusion or bleeding.",
          "Stop the culprit, check the bladder, give **250 mL fluid boluses** and re-examine.",
          "ECG change: **calcium gluconate 10% 30 mL IV**, then insulin with glucose.",
          "Sulfonylurea hypoglycaemia **recurs for 24-72 hours**.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "Check yearly; every **3-6 months** if eGFR is under 45.",
          "Recheck **1-2 weeks** after changing ACE inhibitor, ARB or diuretic.",
          "Refer if **eGFR under 30**, ACR over 300 mg/g or rapid fall.",
          "Give **SADMANS** sick-day rules in writing to patient and caregiver.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**KDIGO 2024**: combined creatinine-cystatin C eGFR when available.",
          "**KDIGO 2024**: use non-indexed eGFR at extremes of body weight.",
          "**Beers 2023**: avoid baclofen at eGFR under 60; prefer apixaban to rivaroxaban.",
          "**STOPP v3 2023**: nitrofurantoin limit is eGFR 45.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drug table",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Paracetamol", "500-1000 mg oral 8-hourly", "Max 3 g/day; 2 g if under 50 kg", "Liver injury"],
          ["Apixaban", "5 mg or 2.5 mg oral twice daily", "Long term", "Bleeding"],
          ["Enoxaparin", "1 mg/kg SC daily if CrCl under 30", "By indication", "Bleeding"],
          ["Metformin", "Max 1 g/day oral at eGFR 30-44", "Stop under 30", "Lactic acidosis"],
          ["Linagliptin", "5 mg oral daily", "Long term", "No renal change"],
          ["Dapagliflozin", "10 mg oral daily", "Hold on sick days", "Thrush, ketoacidosis"],
          ["Digoxin", "62.5-125 micrograms oral daily", "Level 0.5-0.9 ng/mL", "Nausea, arrhythmia"],
        ],
      },
      {
        heading: "Which formula when",
        columns: ["Question", "Use", "Do not use"],
        rows: [
          ["Is it CKD and what stage?", "CKD-EPI eGFR plus ACR", "Cockcroft-Gault"],
          ["What dose of a DOAC?", "Cockcroft-Gault", "Indexed eGFR"],
          ["Frail or low muscle?", "Creatinine-cystatin C eGFR", "Creatinine alone"],
          ["Very small or very large patient?", "De-indexed eGFR", "eGFR per 1.73 m2"],
          ["AKI?", "Trend and urine output", "Any formula"],
        ],
      },
      {
        heading: "Beers and STOPP limits",
        columns: ["Drug", "Beers 2023", "STOPP v3"],
        rows: [
          ["NSAIDs", "Avoid under 30", "Avoid under 50"],
          ["Nitrofurantoin", "Avoid under 30", "Avoid under 45"],
          ["Dabigatran", "Avoid or adjust under 30", "Avoid under 30"],
          ["Baclofen", "Avoid under 60", "Not in renal list"],
          ["Metformin", "Not in kidney table", "Avoid under 30"],
        ],
      },
    ],
    remember: [
      "**Normal creatinine, thin elder: calculate before you trust.**",
      "**Stage with CKD-EPI, dose with Cockcroft-Gault, doubt with cystatin C.**",
      "**SADMANS** for sick days.",
      "**Triple whammy**: ACE inhibitor or ARB, diuretic, NSAID.",
      "**Apixaban ABC**: Age 80, Body weight 60, Creatinine 1.5.",
      "**CrCl divided by 10** gives the months between DOAC blood tests.",
      "Any new symptom in an older person is a **drug effect until proved otherwise**.",
    ],
  },
},
// END renal-urology-renal-function-elderly
// BEGIN renal-urology-urethral-catheter-problems
"renal-urology-urethral-catheter-problems": {
  checked: "2026-12",
  updated: [
    "EAUN 2024: treat bypassing as a symptom; no larger balloon; review the last 3 changes in blockage.",
    "CATHETER II 2024: weekly saline or citric acid washouts gave no statistically proven fall in blockage.",
  ],
  master: {
    heading: "Long-term catheter problems in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Long-term", "More than about **4 weeks**"],
      ["Blockage", "No drainage plus painful palpable bladder; encrustation, clot, kink, stone"],
      ["Bypassing", "Leak around the tube: **blockage, spasm, constipation, traction**"],
      ["Encrustation", "Proteus, urease, ammonia, alkaline urine, **struvite and apatite**"],
      ["First look", "Bag, tube, bowels, bladder, meatus"],
      ["Blocked", "Unkink, then **change the catheter**"],
      ["Leaking", "Laxative, secure, smaller tube, **10 mL balloon**, then mirabegron"],
      ["Blocker plan", "Silicone, fluids, citrate, change before the shortest of last 3 intervals"],
      ["Early repeated block", "Ultrasound for **bladder stone**"],
      ["Balloon stuck", "Passive syringe, 1-2 mL water, cut valve only, guided puncture"],
      ["Dysreflexia", "Sit up, unblock, nifedipine 10 mg if BP stays high"],
      ["Alternatives", "Trial without catheter, CISC, sheath, suprapubic, surgery"],
      ["Do not", "Treat cloudy urine, upsize for leaks, use saline in the balloon"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Catheter leaking or not draining",
      steps: [
        {
          label: "Check pulse, BP, temperature, mental state",
          detail: "Sepsis or dysreflexia needs hospital care",
          tone: "warn",
        },
        {
          label: "Is the bag filling?",
          detail: "Check kinks, full bag, bag height",
          tone: "decision",
        },
        {
          label: "Not filling, bladder palpable",
          detail: "Change the catheter; flush only for clot or debris",
          tone: "warn",
        },
        {
          label: "Not filling, bladder empty",
          detail: "Creatinine, fluids, ultrasound",
          tone: "warn",
        },
        {
          label: "Filling but leaking",
          detail: "Bowels, traction, tube size, 10 mL balloon",
          tone: "neutral",
        },
        {
          label: "Still leaking",
          detail: "Mirabegron 25-50 mg daily; ultrasound for stone",
          tone: "neutral",
        },
        {
          label: "Review the need",
          detail: "Trial without catheter, CISC or surgery",
          tone: "good",
        },
      ],
    },
    {
      kind: "cycle",
      heading: "How encrustation keeps coming back",
      steps: [
        {
          label: "Biofilm forms on the new catheter",
          detail: "Proteus swarms along the surface",
          tone: "neutral",
        },
        {
          label: "Urease turns urea into ammonia",
          detail: "Urine pH over 7.5",
          tone: "warn",
        },
        {
          label: "Struvite and apatite settle",
          detail: "Around the eyes and in the lumen",
          tone: "warn",
        },
        {
          label: "Flow slows and stops",
          detail: "Leak, pain, infection risk",
          tone: "warn",
        },
        {
          label: "Catheter is changed",
          detail: "Bacteria and stone fragments stay behind",
          tone: "decision",
        },
      ],
    },
    {
      kind: "compare",
      heading: "Blockage or bladder spasm?",
      columns: ["Feature", "Blockage", "Spasm"],
      rows: [
        ["Bag", "Empty", "Filling"],
        ["Bladder", "Palpable", "Not palpable"],
        ["Pain", "Steady, rising", "Cramps that come and go"],
        ["Action", "Change the catheter", "Bowels, smaller tube, mirabegron"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Long-term means a catheter kept for more than about **4 weeks**.",
          "**Bypassing** is leakage around the tube and affects 40-67% of users.",
          "**Encrustation** is crystal deposit; about half of long-term users block repeatedly.",
          "**Bacteriuria is universal** by 30 days and needs no treatment by itself.",
          "Common users: BPH, stroke, spinal injury, dementia and cancer.",
        ],
      },
      {
        title: "Causes and risk factors",
        points: [
          "Blockage: **encrustation**, clot, mucus, stone, kink, full or high bag.",
          "Bypassing: blockage, **spasm, constipation**, traction, oversized tube or balloon.",
          "Encrustation: Proteus, alkaline urine, low fluids, latex and **bladder stones**.",
          "Balloon stuck: **saline crystals** or a faulty valve.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "Bacteria build a **biofilm** within hours to days.",
          "**Urease** splits urea into ammonia and raises urine pH above 7.5.",
          "**Struvite and calcium phosphate** settle in the biofilm and block the eyes.",
          "A larger balloon leaves more **residual urine** and irritates the trigone.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "Blocked: empty bag, pain, **palpable bladder**, leakage; agitation in dementia.",
          "Spasm: **bag filling** but clothes wet, cramps come and go.",
          "Grit on the tip and early blockage mean **encrustation**.",
          "Follow the tube **from bag to meatus**, then do a rectal examination.",
          "Look for **paraphimosis, meatal erosion** and skin damage.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "**Bladder scan** separates blockage from low urine output.",
          "Cut open the old catheter and look for **grit**.",
          "**Culture only if symptomatic**, from a newly placed catheter.",
          "**Ultrasound** for bladder stone if blockage is early or repeated.",
          "Check creatinine yearly and after long blockage.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Blocked: unkink, lower the bag, then **change the catheter**.",
          "Flush gently with **30-50 mL saline** only for clot or debris.",
          "Leaking: treat **constipation**, secure the tube, keep a 10 mL balloon.",
          "Use the **smallest size** that drains well; never upsize for a leak.",
          "Spasm: **mirabegron 25-50 mg daily**, or low-dose oxybutynin with care.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "Blockers: **all-silicone**, urine output of 50-100 mL/hour and citrate drinks.",
          "Change **before the shortest** of the last 3 intervals.",
          "Citric acid washouts are **optional and unproven**.",
          "Stuck balloon: passive syringe, 1-2 mL water, cut valve only, then **guided puncture**.",
          "Offer **trial without catheter**, CISC, suprapubic catheter or prostate surgery.",
        ],
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Fever with a blocked catheter: change it, take cultures, start **IV antibiotics**.",
          "Dysreflexia: **sit up, unblock**, then nifedipine 10 mg if systolic stays 150 or more.",
          "Clots: **22-24 Fr three-way** catheter and hand washout.",
          "Suprapubic tube out: **replace at once** if the tract is mature.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "Ask at each visit: **is it still needed?**",
          "Keep a record of date, size, material, **balloon volume** and next change.",
          "Refer for repeated blockage, stone, haematuria, erosion or failed insertion.",
          "Teach carers: bag low, **closed system**, clean hands, warning card.",
          "After about **10 years**, remember squamous bladder cancer.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**EAUN 2024**: bypassing is a symptom, so treat its cause.",
          "**EAUN 2024**: silicone catheters are changed at 12 weeks if trouble-free.",
          "**CATHETER II 2024**: weekly washouts are feasible but not proven to prevent blockage.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drug table",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Mirabegron", "25-50 mg oral daily", "Review at 4-6 weeks", "Raised BP"],
          ["Oxybutynin", "2.5-5 mg oral 2-3 times daily", "Stop if no gain in 4 weeks", "Confusion, constipation"],
          ["Polyethylene glycol", "17 g oral daily", "To soft stool", "Bloating"],
          ["Nifedipine", "10 mg bite and swallow", "Dysreflexia only", "Low BP"],
          ["Tamsulosin", "0.4 mg oral daily", "From 2-3 days before removal", "Postural fall"],
          ["Lidocaine 2% gel", "10-15 mL urethral (men)", "Each change", "Allergy"],
        ],
      },
      {
        heading: "What the bag and bladder tell you",
        columns: ["Bag", "Bladder", "Meaning", "Action"],
        rows: [
          ["Empty", "Full", "Blocked", "Change catheter"],
          ["Empty", "Empty", "AKI or dehydration", "Bloods, fluids"],
          ["Filling, leak", "Empty", "Spasm, constipation", "Treat cause"],
          ["Clots", "Full", "Clot retention", "Three-way washout"],
          ["Purple", "Empty", "Constipation, alkaline urine", "Laxative, no antibiotic"],
        ],
      },
      {
        heading: "Catheter materials",
        columns: ["Material", "Change at", "Note"],
        rows: [
          ["Coated latex (PTFE, silicone)", "About 4 weeks", "Cheap, encrusts early"],
          ["Hydrogel-coated latex", "Up to 12 weeks", "Comfortable"],
          ["All-silicone", "Up to 12 weeks", "Wide lumen, best for blockers"],
        ],
      },
    ],
    remember: [
      "**BLOCK**: Blockage, Loaded bowel, Oversized, Contractions, Kinked or pulled.",
      "**Leak means find the cause, not a bigger tube.**",
      "**Proteus makes ammonia; ammonia makes stones; stones make blocks.**",
      "**Three changes make a pattern.**",
      "**Water in the balloon**, never saline or air.",
      "**Purple bag: laxative, not antibiotic.**",
      "**The best catheter is no catheter.**",
    ],
  },
},
// END renal-urology-urethral-catheter-problems
// BEGIN renal-urology-stone-prevention
"renal-urology-stone-prevention": {
  checked: "2026-12",
  updated: [
    "AUA 2026 medical management of kidney stones: replaces 2014; covers children; allows empirical drug prevention in recurrent stones.",
    "PUSH trial (Lancet 2026): behavioural hydration programme did not reduce recurrence over 2 years.",
    "NOSTONE (NEJM 2023): once-daily hydrochlorothiazide not significantly better than placebo.",
  ],
  master: {
    heading: "Stone prevention in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Recurrence", "**20-67% at 5-10 years** in adults (AUA 2026)"],
      ["Commonest correctable cause", "**Low urine volume**"],
      ["Everyone", "Stone analysis, calcium, creatinine, uric acid, electrolytes, urinalysis with pH"],
      ["24-hour urine", "High-risk, recurrent or interested; **4-6 weeks after** the episode"],
      ["PTH", "If calcium is high or high-normal"],
      ["Fluids", "Urine **over 2.5 L a day**"],
      ["Diet", "Salt under 5 g, **calcium 1000-1200 mg**, animal protein 0.8-1.0 g/kg"],
      ["High urine calcium", "Low salt, then **chlorthalidone 25 mg daily**"],
      ["Low citrate", "**Potassium citrate 30-60 mEq/day**"],
      ["High uric acid in urine", "Less meat, allopurinol 100-300 mg"],
      ["Uric acid stone", "Raise pH to **6.5-7.0** to dissolve"],
      ["Struvite", "Remove all stone and treat infection"],
      ["Follow-up", "8-12 weeks after a change, then yearly"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "From passed stone to prevention plan",
      steps: [
        {
          label: "Send the stone for analysis",
          detail: "Strain urine; infrared or X-ray diffraction",
          tone: "neutral",
        },
        {
          label: "Basic blood and urine screen",
          detail: "Calcium, creatinine, uric acid, bicarbonate, urine pH",
          tone: "neutral",
        },
        {
          label: "Calcium high or high-normal?",
          detail: "Check PTH; refer if raised",
          tone: "warn",
        },
        {
          label: "High-risk or recurrent?",
          detail: "Two 24-hour urines, 4-6 weeks after the episode",
          tone: "decision",
        },
        {
          label: "Fluids and diet for all",
          detail: "Urine over 2.5 L; salt under 5 g; normal calcium",
          tone: "good",
        },
        {
          label: "Add a matched drug",
          detail: "Citrate, thiazide or allopurinol",
          tone: "neutral",
        },
        {
          label: "Recheck at 8-12 weeks, then yearly",
          detail: "Potassium, creatinine, urine pH, ultrasound",
          tone: "good",
        },
      ],
    },
    {
      kind: "branch",
      heading: "Match the drug to the urine finding",
      root: "24-hour urine abnormality",
      arms: [
        {
          label: "High calcium",
          tone: "decision",
          steps: ["Low salt, normal calcium", "Chlorthalidone 25 mg daily"],
        },
        {
          label: "Low citrate",
          tone: "decision",
          steps: ["Fruit and lime water", "Potassium citrate 30-60 mEq/day"],
        },
        {
          label: "High uric acid",
          tone: "decision",
          steps: ["Less animal protein", "Allopurinol 100-300 mg daily"],
        },
        {
          label: "High oxalate",
          tone: "warn",
          steps: ["Calcium with meals, fewer oxalate foods", "Very high: test for primary hyperoxaluria"],
        },
        {
          label: "Low volume",
          tone: "good",
          steps: ["Urine over 2.5 L a day", "Adjust for heat and work"],
        },
      ],
    },
    {
      kind: "ladder",
      heading: "Prevention step by step",
      steps: [
        {
          label: "Water",
          detail: "Urine over 2.5 L a day, pale straw colour",
          tone: "good",
        },
        {
          label: "Diet",
          detail: "Salt under 5 g, calcium 1000-1200 mg, less meat",
          tone: "good",
        },
        {
          label: "Treat the cause",
          detail: "Parathyroid surgery, bowel disease, stop culprit drug",
          tone: "neutral",
        },
        {
          label: "One matched drug",
          detail: "Citrate, thiazide or allopurinol",
          tone: "decision",
        },
        {
          label: "Combination or specialist drug",
          detail: "Thiazide plus citrate; tiopronin; RNA interference",
          tone: "warn",
        },
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Prevention starts **after the stone has passed** or been removed.",
          "Without it, **20-67%** of adults have another stone in 5-10 years.",
          "India's **stone belt** runs from Punjab and Rajasthan to Maharashtra.",
          "Stones go with **hypertension, diabetes, obesity**, low bone density and CKD.",
          "High risk: recurrent, bilateral, childhood, solitary kidney, or non-calcium stones.",
        ],
      },
      {
        title: "Causes and risk factors",
        points: [
          "**Low urine volume** is the commonest correctable cause.",
          "Diet: high salt, much meat, cola, **low calcium** and few fruits.",
          "Disease: **hyperparathyroidism**, tubular acidosis, gout, Crohn disease, bariatric surgery.",
          "Drugs: topiramate, acetazolamide, **vitamin C tablets**, excess vitamin D.",
          "Genetic: **cystinuria** and primary hyperoxaluria.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "**Supersaturation** makes crystals; water dilutes every salt at once.",
          "**Sodium drags calcium** into the urine.",
          "Gut calcium **binds oxalate**, so a low-calcium diet raises urinary oxalate.",
          "**Citrate** holds calcium and stops crystal growth.",
          "Acid urine makes **uric acid** stones; infected alkaline urine makes struvite.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "Ask about earlier stones, **fluid diary**, work, diet, drugs and family.",
          "Check BP, BMI and signs of **gout**.",
          "Thirst, constipation and bone pain suggest **high calcium**.",
          "Short stature or rickets in a child suggests **tubular disease**.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "Everyone: **stone analysis**, calcium, creatinine, uric acid, bicarbonate, potassium and urinalysis.",
          "Check **PTH** if calcium is high or high-normal.",
          "**24-hour urine** for high-risk, recurrent or interested patients.",
          "Collect it **4-6 weeks after** the episode, on the usual diet.",
          "Read **sodium and creatinine first**: diet clue and completeness.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Pass **over 2.5 L of urine** a day; more drink in summer.",
          "Keep **salt under 5 g** a day.",
          "Eat **normal calcium, 1000-1200 mg**, with meals; never stop milk.",
          "Animal protein **0.8-1.0 g/kg a day**; limit soft drinks.",
          "Restrict oxalate foods **only if urine oxalate is high**.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "Low citrate or recurrent oxalate stones: **potassium citrate 30-60 mEq/day**.",
          "High urine calcium: **chlorthalidone 25 mg** or indapamide 2.5 mg daily.",
          "High urine uric acid: **allopurinol** 100 mg, raised to 300 mg.",
          "Uric acid stone: raise urine pH to **6.5-7.0** to dissolve it.",
          "Struvite: **remove all stone**; cystine: fluids, alkali, tiopronin.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Children**: always high risk and need a full work-up.",
          "**Pregnancy**: fluids and diet; delay the urine study until after delivery.",
          "**CKD or RAAS blocker**: potassium citrate may cause hyperkalaemia.",
          "**Osteoporosis**: keep food calcium; take supplements with meals.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "Repeat urine tests **8-12 weeks** after a change, then yearly.",
          "Check **potassium and creatinine** 2-4 weeks after a thiazide or citrate.",
          "Refer children, CKD, solitary kidney, cystine, struvite and **high PTH**.",
          "**Fever or no urine** with a stone needs same-day hospital care.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**AUA 2026** replaces the 2014 guideline and includes children.",
          "**AUA 2026** allows empirical drugs when urine studies are not available.",
          "**PUSH 2026**: coaching raised urine output slightly but did not cut recurrence.",
          "**NOSTONE 2023**: once-daily hydrochlorothiazide was no better than placebo.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drug table",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Potassium citrate", "30-60 mEq/day oral in 2-3 doses", "Long term", "Stomach upset, high potassium"],
          ["Chlorthalidone", "25 mg oral daily", "Long term", "Low potassium, low sodium, gout"],
          ["Indapamide", "2.5 mg oral daily", "Long term", "Low potassium"],
          ["Allopurinol", "100-300 mg oral daily", "Long term", "Severe rash"],
          ["Sodium bicarbonate", "650-1300 mg oral 3 times daily", "If potassium unsafe", "Sodium load"],
          ["Tiopronin", "800-1000 mg/day oral, divided", "Specialist", "Proteinuria, low counts"],
        ],
      },
      {
        heading: "24-hour urine targets",
        columns: ["Test", "Target", "Treatment if abnormal"],
        rows: [
          ["Volume", "Over 2.5 L", "Fluids"],
          ["Calcium", "Under 250 mg (women), 300 mg (men)", "Low salt, thiazide"],
          ["Oxalate", "Under 40-45 mg", "Calcium with meals"],
          ["Citrate", "Over 320 mg", "Potassium citrate"],
          ["Uric acid", "Under 750 mg (women), 800 mg (men)", "Less meat, allopurinol"],
          ["Sodium", "Under 100-150 mmol", "Less salt"],
        ],
      },
      {
        heading: "Stone type at a glance",
        columns: ["Stone", "Urine pH", "Clue", "Prevention"],
        rows: [
          ["Calcium oxalate", "Any", "Opaque, commonest", "Fluids, low salt, citrate"],
          ["Calcium phosphate", "Over 6.5", "Tubular acidosis, high PTH", "Treat cause"],
          ["Uric acid", "Under 5.5", "Lucent, diabetes, gout", "Alkali"],
          ["Struvite", "Over 7", "Staghorn, infection", "Clear stone"],
          ["Cystine", "Acid", "Hexagonal crystals, young", "Fluids, pH over 7"],
        ],
      },
    ],
    remember: [
      "**Keep the milk, cut the salt.**",
      "**SALT**: Stone analysis, Adequate fluid, Low salt with normal calcium, Targeted drug.",
      "**Urine over 2.5 L** is the target, not just intake.",
      "**Uric acid melts; calcium does not.**",
      "Thiazide loses potassium, so **pair it with potassium citrate**.",
      "**Lucent stone in acid urine** is uric acid.",
      "**One serum calcium** can find a parathyroid adenoma.",
    ],
  },
},
// END renal-urology-stone-prevention
};

export default revision;
