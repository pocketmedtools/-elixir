import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-urinalysis-interpretation": {
    checked: "2026-10",
    updated: [
      "KDIGO 2024 CKD guideline: race-free CKD-EPI 2021 equation; combined eGFRcr-cys when eGFRcr unreliable; KFRE for risk.",
      "KDIGO 2024: ACR preferred over PCR and dipstick; point-of-care testing acceptable; non-indexed eGFR for drug dosing at body-size extremes.",
      "KDIGO 2024: SGLT2 inhibitors from eGFR 20; accept creatinine rise up to 30% on ACEi/ARB/SGLT2i.",
      "NKF-ASN Task Force 2021: race removed from eGFR; wider use of cystatin C.",
      "ADA Standards of Care 2025: annual eGFR and ACR in all adults with diabetes; finerenone and GLP-1 RA after FLOW 2024.",
      "Hyperglycaemic Crises Consensus 2024: blood beta-hydroxybutyrate 3.0 mmol/L or more defines ketosis; dipstick only if unavailable.",
      "ESC 2024 Hypertension: ACR and eGFR mandatory baseline tests; ACR 30 mg/g or more is organ damage.",
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Urinalysis** has three parts: physical, dipstick and microscopy of centrifuged sediment.",
            "**eGFR** shows filtration left; **ACR** shows leak; **sediment** shows where the disease is.",
            "**CKD** is abnormal structure or function for over 3 months, staged by G and A categories.",
            "Normal GFR is about **120-130 mL/min/1.73 m2**; falls about 1 mL/min per year after 40.",
            "India: **SEEK-India** found CKD in about 17%; diabetic kidney disease is the commonest cause.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Creatinine** comes from muscle; it is filtered and 10-20% secreted by the tubule.",
            "The creatinine-GFR curve is **hyperbolic**: half the GFR can go before creatinine looks abnormal.",
            "**Cystatin C** comes from all nucleated cells, is not secreted, and ignores muscle mass.",
            "**Urea** is 40-50% reabsorbed, more in dehydration, so it rises faster in prerenal states.",
            "Creatinine reflects GFR only in a **steady state**; eGFR is invalid in AKI.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**GFR categories**: G1 90+, G2 60-89, G3a 45-59, G3b 30-44, G4 15-29, G5 under 15.",
            "**ACR categories**: A1 under 30, A2 30-300, A3 over 300 mg/g (3 and 30 mg/mmol).",
            "**Nephrotic range**: PCR over 3000 mg/g or over 3.5 g per 24 hours.",
            "**Microscopic haematuria**: 3 or more RBC per high-power field on microscopy, not dipstick alone.",
            "**FENa** under 1% suggests prerenal; over 2% suggests ATN; on diuretics use FEUrea.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Collect **midstream first-morning** urine; test within 2 hours or refrigerate.",
            "**Ketone pad** misses beta-hydroxybutyrate; **protein pad** misses light chains.",
            "**Nitrite** is specific but misses Enterococcus and needs 4 hours of bladder time.",
            "**Heme-positive dipstick without RBCs** means haemoglobin or myoglobin; check plasma colour and CK.",
            "**Casts** localise disease to the kidney: RBC casts mean GN, muddy-brown mean ATN.",
            "Confirm raised **ACR in 2 of 3 samples** over 3-6 months; exclude exercise, fever, UTI, menses.",
            "**Sterile pyuria** in India: three early-morning urines for Xpert MTB/RIF Ultra and culture.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Creatinine high, GFR normal: **trimethoprim, cimetidine, dolutegravir**, fenofibrate, muscle, meat meal, Jaffe ketone interference.",
            "Creatinine falsely low: **sarcopenia**, amputation, cirrhosis, pregnancy, vegetarian diet.",
            "Cystatin C falsely high: **steroids**, hyperthyroidism, inflammation, obesity, smoking.",
            "Glycosuria with normal glucose: **SGLT2 inhibitor**, pregnancy, renal glycosuria, Fanconi syndrome.",
            "Red urine, dipstick negative: **beetroot**, rifampicin, phenazopyridine, porphyria.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Repeat** abnormal creatinine or ACR before labelling CKD; stage by G and A.",
            "ACR 30 mg/g or more: **ACE inhibitor or ARB** to maximum tolerated dose.",
            "**SGLT2 inhibitor** 10 mg daily from eGFR 20; continue until dialysis.",
            "**Finerenone** for type 2 diabetes with albuminuria and normal potassium.",
            "Accept a **creatinine rise up to 30%** after ACEi, ARB or SGLT2 inhibitor.",
            "Adjust **metformin** by eGFR: maximum 1000 mg at 30-44, stop under 30.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: creatinine normally 0.4-0.8; over 0.9-1.0 mg/dL is abnormal; eGFR not valid.",
            "**Pre-eclampsia** proteinuria: PCR 0.3 mg/mg or more, or 300 mg per 24 hours.",
            "**Children**: bedside Schwartz eGFR = 0.413 x height (cm) / creatinine.",
            "**Elderly**: low muscle overestimates GFR; use combined eGFRcr-cys before labelling CKD.",
            "**Diabetes**: yearly eGFR and ACR; type 1 from 5 years after diagnosis.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**RBC casts** with rising creatinine: possible RPGN; same-day nephrology.",
            "Creatinine up **0.3 mg/dL in 48 hours**: AKI; find the cause today.",
            "**Heme-positive, no RBCs** after crush or heat stroke: rhabdomyolysis; admit for fluids.",
            "Albuminuria independently predicts **kidney failure and cardiovascular death**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer at **eGFR under 30**, ACR 300 mg/g or more, or RBC casts.",
            "Refer for **rapid decline** over 5 mL/min per year or KFRE 5-year risk 3-5%.",
            "Monitor **1-4 times a year** according to the KDIGO heat map.",
            "Teach **sick-day rules**: pause metformin, SGLT2i, ACEi/ARB and diuretics when dehydrated.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**KDIGO 2024**: CKD-EPI 2021 race-free equation; combined creatinine-cystatin C when creatinine misleads.",
            "**KDIGO 2024**: ACR preferred test; KFRE for kidney failure risk; non-indexed eGFR for dosing.",
            "**ADA 2024 crises consensus**: blood beta-hydroxybutyrate replaces urine ketones for DKA.",
            "**ESC 2024**: ACR and eGFR are mandatory baseline tests in hypertension.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs decided by renal tests",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ramipril", "1.25-10 mg orally OD", "Long-term; titrate 2-4 weekly", "Cough, angioedema, high K; up to 30% creatinine rise acceptable"],
            ["Telmisartan / losartan", "40-80 mg / 50-100 mg orally OD", "Long-term", "High K, hypotension; teratogenic; not with ACEi"],
            ["Dapagliflozin / empagliflozin", "10 mg orally OD", "From eGFR 20 until dialysis", "Genital thrush, volume loss, euglycaemic DKA"],
            ["Finerenone", "10 mg OD (eGFR 25-59) or 20 mg OD", "Long-term; K at 4 weeks", "Hyperkalaemia; not with strong CYP3A4 inhibitors"],
            ["Metformin", "500 mg-2 g/day orally", "Full dose eGFR 45+; max 1 g at 30-44", "Stop under eGFR 30; lactic acidosis, B12 deficiency"],
            ["Nitrofurantoin", "100 mg orally BD", "5 days for cystitis", "Avoid at eGFR under 30"],
          ],
        },
        {
          heading: "Urinary casts and their meaning",
          columns: ["Cast", "Meaning"],
          rows: [
            ["Hyaline", "Normal; concentrated urine, diuretics"],
            ["RBC", "Glomerulonephritis, vasculitis"],
            ["WBC", "Pyelonephritis, interstitial nephritis"],
            ["Muddy-brown granular", "Acute tubular necrosis"],
            ["Waxy, broad", "Advanced CKD"],
            ["Fatty, oval fat bodies", "Nephrotic syndrome (Maltese cross)"],
          ],
        },
        {
          heading: "Dipstick traps",
          columns: ["Pad", "Detects", "Misses or false result"],
          rows: [
            ["Protein", "Albumin", "Misses light chains; false positive in alkaline urine"],
            ["Ketones", "Acetoacetate, acetone", "Misses beta-hydroxybutyrate"],
            ["Blood", "RBC, haemoglobin, myoglobin", "Positive without RBCs in rhabdomyolysis, haemolysis"],
            ["Nitrite", "Gram-negative nitrate reducers", "Misses Enterococcus, S. saprophyticus"],
            ["Leucocyte esterase", "Neutrophils", "False negative with glycosuria, high SG"],
            ["Glucose", "Glucose above threshold", "Positive on SGLT2i; false negative with vitamin C"],
          ],
        },
      ],
      remember: [
        "**eGFR = filter left; ACR = filter leak; sediment = site of damage.**",
        "Creatinine is **blind until half the GFR is gone**.",
        "Dipstick misses **three**: beta-hydroxybutyrate, light chains, Enterococcus.",
        "**TCD-FM** raises creatinine without GFR loss: Trimethoprim, Cimetidine, Dolutegravir, Fenofibrate, Muscle/meat.",
        "Cystatin C is **muscle-blind** but **steroid- and thyroid-sensitive**.",
        "Accept a **30% creatinine rise** on ACEi, ARB or SGLT2 inhibitor.",
        "No eGFR in **AKI, pregnancy or children** (use creatinine change, plain creatinine, Schwartz).",
        "In India: **sterile pyuria = TB**; **milky urine = filarial chyluria**.",
      ],
    },
    master: {
      heading: "Urinalysis and renal function tests - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Urinalysis = physical + dipstick + microscopy; RFT = creatinine, urea, eGFR, cystatin C, urine ACR; CKD = over 3 months, G and A staging (KDIGO 2024)"],
        ["Epidemiology", "CKD about 10% globally; SEEK-India about 17%; diabetic kidney disease commonest Indian cause; most present late"],
        ["Physiology", "Creatinine from muscle, 10-20% secreted, hyperbolic curve; cystatin C from all cells, not secreted; urea reabsorbed more in dehydration"],
        ["Staging", "G1 90+, G2 60-89, G3a 45-59, G3b 30-44, G4 15-29, G5 under 15; A1 under 30, A2 30-300, A3 over 300 mg/g"],
        ["Dipstick", "SG, pH, protein (albumin only), glucose, ketones (no BHB), blood (heme), bilirubin, urobilinogen, nitrite, leucocyte esterase"],
        ["Microscopy", "3+ RBC/hpf haematuria; dysmorphic over 40% glomerular; casts: RBC GN, WBC pyelonephritis/AIN, muddy-brown ATN, waxy CKD, fatty nephrotic"],
        ["Creatinine pitfalls", "High: trimethoprim, cimetidine, dolutegravir, meat, muscle, Jaffe ketones; low: sarcopenia, cirrhosis, pregnancy"],
        ["eGFR", "CKD-EPI 2021 race-free; combined eGFRcr-cys when unreliable; Cockcroft-Gault for drug labels; bedside Schwartz in children"],
        ["Cystatin C", "13 kDa; muscle-independent; raised by steroids, hyperthyroidism, inflammation; best in amputees, sarcopenia, borderline CKD"],
        ["ACR", "Preferred test; confirm 2 of 3 over 3-6 months; exclude exercise, fever, UTI, menses; nephrotic PCR over 3000 mg/g"],
        ["Acting on results", "ACEi/ARB max dose if ACR 30+; SGLT2i from eGFR 20; finerenone in T2D; accept 30% creatinine rise; adjust metformin"],
        ["Special groups", "Pregnancy creatinine over 0.9-1.0 abnormal, PCR 0.3 for pre-eclampsia; elderly overestimated; diabetes yearly ACR and eGFR"],
        ["Referral", "eGFR under 30, ACR 300+, RBC casts, rapid decline over 5 mL/min/year, KFRE 3-5% at 5 years"],
        ["Latest", "KDIGO 2024, NKF-ASN 2021 race-free, ADA 2025, Hyperglycaemic crises consensus 2024, ESC 2024 hypertension"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Abnormal dipstick or creatinine - working it up",
        caption: "Confirm, quantify, localise, stage, act.",
        steps: [
          { label: "Repeat on a proper sample", detail: "Midstream first-morning; no exercise, fever, menses; test within 2 h" },
          { label: "Blood positive? Do microscopy", detail: "3+ RBC/hpf = haematuria; no RBCs = haemoglobin or myoglobin (check CK)", tone: "decision" },
          { label: "Protein positive? Quantify by ACR", detail: "A2 30-300, A3 over 300 mg/g; confirm 2 of 3 in 3-6 months" },
          { label: "Look at the sediment", detail: "RBC casts = GN; muddy-brown = ATN; WBC casts = pyelonephritis/AIN", tone: "warn" },
          { label: "eGFR by CKD-EPI 2021", detail: "Add cystatin C if muscle mass extreme or eGFR 45-59 with A1", tone: "decision" },
          { label: "Stage G and A; KFRE; treat and set follow-up", detail: "Refer if eGFR under 30, ACR 300+, RBC casts, rapid decline", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Albuminuria found - kidney-protection ladder",
        caption: "KDIGO 2024 and ADA 2025: add layers, do not stop for a small creatinine rise.",
        steps: [
          { label: "Lifestyle and BP control", detail: "Salt under 5 g/day, stop smoking, stop NSAIDs; BP target SBP under 120 if tolerated" },
          { label: "ACE inhibitor or ARB to maximum dose", detail: "Ramipril up to 10 mg or telmisartan 80 mg; check K and creatinine at 2-4 weeks" },
          { label: "Add SGLT2 inhibitor", detail: "Dapagliflozin or empagliflozin 10 mg OD from eGFR 20" },
          { label: "Add finerenone in type 2 diabetes", detail: "10-20 mg OD if ACR 30+ and K normal; eGFR 25 or more" },
          { label: "Add GLP-1 RA in type 2 diabetes", detail: "Semaglutide for kidney and CV protection (FLOW 2024)", tone: "good" },
          { label: "Creatinine rise over 30% or K over 5.5", detail: "Look for volume depletion, NSAIDs, renal artery stenosis; reduce dose", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Creatinine versus cystatin C",
        caption: "Choose the marker that the patient's body does not distort.",
        columns: ["Feature", "Creatinine", "Cystatin C"],
        rows: [
          ["Source", "Muscle creatine", "All nucleated cells"],
          ["Tubular handling", "10-20% secreted", "Reabsorbed and degraded, not secreted"],
          ["Distorted by", "Muscle mass, meat, trimethoprim, Jaffe interference", "Steroids, thyroid, inflammation, obesity"],
          ["Cost and availability", "Cheap, everywhere", "Costlier, tertiary labs in India"],
          ["Best use", "Routine first-line eGFR", "Confirm CKD; extremes of body build; dosing decisions"],
        ],
      },
    ],
  },
};

export default revision;
