import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-haematuria-approach": {
    checked: "2026-10",
    updated: [
      "AUA/SUFU Microhematuria Guideline 2020 (amended 2025): three-tier risk model, ultrasound for intermediate risk, CT urography for high risk",
      "KDIGO 2025 IgA nephropathy guideline: proteinuria target under 0.5 g/day (ideally under 0.3), SGLT2 inhibitors added",
      "EAU NMIBC 2025: upper tract imaging in all visible haematuria; enhanced cystoscopy where available",
      "NICE NG12 (updated 2025): urgent referral at 45 or over for unexplained visible haematuria",
    ],
    master: {
      heading: "Haematuria approach in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Microscopic: 3 or more RBC/hpf on microscopy; visible: red or cola urine; dipstick must be confirmed"],
        ["Yield", "Cancer in about 2-4% of microscopic and 10-20% of visible haematuria"],
        ["Glomerular causes", "IgAN, PSGN, thin GBM, Alport, lupus, vasculitis, anti-GBM"],
        ["Non-glomerular causes", "Stones, UTI, BPH, bladder cancer, RCC, genitourinary TB, trauma, papillary necrosis, cyclophosphamide"],
        ["Mimics", "Haemoglobin, myoglobin (haem positive, no RBCs); beetroot, rifampicin, porphyria (dipstick negative)"],
        ["History", "Colour, clots, timing in stream, pain, sore throat interval, drugs, pack-years, occupation, family history"],
        ["Examination", "BP, oedema, pallor, renal mass, varicocele, palpable bladder, DRE, rash"],
        ["Glomerular clues", "Cola urine, no clots, dysmorphic RBCs and acanthocytes, red cell casts, proteinuria, low eGFR"],
        ["First-line tests", "Microscopy, culture, ACR, creatinine, CBC, INR if anticoagulated, ultrasound KUB"],
        ["Risk stratification", "Low: repeat UA in 6 months; intermediate: cystoscopy plus US; high: cystoscopy plus CT urography"],
        ["Emergency", "Clot retention: 22-24 Fr three-way catheter, washout, continuous saline irrigation"],
        ["Referral", "Urology: visible haematuria at 45 or over, high risk; nephrology: proteinuria, casts, eGFR fall"],
        ["Follow-up", "Repeat urinalysis within 1 year after negative work-up; yearly BP, eGFR, ACR in glomerular haematuria"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up of dipstick-positive haematuria",
        steps: [
          { label: "Dipstick positive for blood", detail: "Never diagnostic on its own" },
          { label: "Fresh urine microscopy", detail: "3 or more RBC/hpf confirms haematuria", tone: "decision" },
          { label: "No RBCs: haemoglobin or myoglobin", detail: "Check CK, LDH, haptoglobin", tone: "warn" },
          { label: "Exclude transient causes and UTI", detail: "Treat UTI, repeat microscopy at 6 weeks" },
          { label: "Glomerular or non-glomerular?", detail: "Casts, dysmorphic RBCs, ACR, eGFR, BP", tone: "decision" },
          { label: "Glomerular: nephrology route", detail: "C3, C4, ANA, ANCA, biopsy if proteinuria or eGFR fall" },
          { label: "Non-glomerular: risk-stratify", detail: "Age, pack-years, RBC count, prior gross haematuria", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "AUA/SUFU risk-based evaluation of microhaematuria",
        steps: [
          { label: "Low risk", detail: "Women under 50, men under 40, under 10 pack-years, 3-10 RBC/hpf: repeat UA in 6 months" },
          { label: "Intermediate risk", detail: "Women 50-59, men 40-59, 10-30 pack-years, 11-25 RBC/hpf: cystoscopy plus renal US", tone: "decision" },
          { label: "High risk", detail: "60 or over, over 30 pack-years, over 25 RBC/hpf, prior gross: cystoscopy plus CT urography", tone: "warn" },
          { label: "Visible haematuria", detail: "Any adult: urgent cystoscopy plus CT urography", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Glomerular versus non-glomerular",
        columns: ["Feature", "Glomerular", "Non-glomerular"],
        rows: [
          ["Colour", "Cola, smoky", "Bright red"],
          ["Clots", "Absent", "May be present"],
          ["RBCs", "Dysmorphic, acanthocytes", "Isomorphic"],
          ["Casts", "Red cell casts", "None"],
          ["Proteinuria", "Often significant", "Trace or none"],
          ["Refer to", "Nephrology", "Urology"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Microscopic haematuria** is 3 or more red cells per high-power field on microscopy.",
            "A positive **dipstick** must always be confirmed by microscopy.",
            "**Visible haematuria** carries a cancer risk of about 10-20%; microscopic about 2-4%.",
            "**Bladder cancer** is the commonest cancer found; smoking is its strongest risk factor.",
            "**IgA nephropathy** is the commonest glomerular cause in young adults.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Glomerular**: IgA nephropathy, post-streptococcal GN, thin basement membrane, Alport, lupus, vasculitis.",
            "**Urological**: stones, UTI, BPH, bladder cancer, renal cell carcinoma, genitourinary TB.",
            "**Transient**: exercise, menstruation, sex and fever; repeat after 48-72 hours.",
            "**Cancer risk**: age, male sex, smoking, aromatic amines, cyclophosphamide, pelvic radiation.",
            "Haematuria on **anticoagulants** still needs full investigation.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Glomerular red cells are deformed in transit, giving **dysmorphic cells and acanthocytes**.",
            "**Red cell casts** form in Tamm-Horsfall protein and prove a nephron source.",
            "Glomerular blood looks **cola-coloured** because haemoglobin turns to methaemoglobin.",
            "**Clots** point to a urological source; they rarely form in glomerular bleeding.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask colour, clots and **timing**: initial is urethral, terminal is bladder neck, total is bladder or above.",
            "**Painless visible haematuria** in an older smoker is bladder cancer until proved otherwise.",
            "Sore throat **1-2 days** before suggests IgA nephropathy; **1-3 weeks** before suggests PSGN.",
            "Check BP, oedema, renal masses, palpable bladder, prostate on DRE and rash.",
            "A new **left varicocele** that persists lying down suggests a left renal tumour.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Dipstick positive with **no red cells** means haemoglobinuria or myoglobinuria.",
            "**Myoglobinuria**: clear plasma and CK over 5 times normal.",
            "Dipstick negative red urine: **beetroot**, rifampicin, senna, dyes or porphyria.",
            "**Vitamin C** causes a false-negative dipstick for blood.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "First line: **microscopy, culture, ACR, creatinine**, blood count and ultrasound KUB.",
            "**Dysmorphic cells over 80%** or acanthocytes over 5% suggest glomerular bleeding.",
            "**Cystoscopy** is the gold standard for the bladder; imaging misses flat lesions.",
            "**CT urography** is the imaging of choice for high-risk and visible haematuria.",
            "**Urine cytology** and urinary markers are not part of the initial microhaematuria work-up.",
            "Sterile pyuria with haematuria: send **early-morning urine for AFB and CBNAAT**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Treat UTI** and repeat microscopy at 6 weeks; persistent haematuria needs work-up.",
            "**Low risk**: repeat urinalysis within 6 months or shared decision on cystoscopy.",
            "**Intermediate risk**: cystoscopy plus renal ultrasound.",
            "**High risk**: cystoscopy plus CT urography.",
            "Isolated glomerular haematuria: yearly **BP, eGFR and ACR**; ACE inhibitor if proteinuria appears.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Clot retention**: 22-24 Fr three-way catheter, manual washout, continuous saline irrigation.",
            "Resuscitate, cross-match and **reverse anticoagulation** if bleeding is heavy.",
            "Ongoing bleeding needs **cystoscopy, clot evacuation and diathermy**.",
            "**RPGN** with haematuria and rising creatinine is a same-day nephrology emergency.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Urgent urology**: unexplained visible haematuria at 45 or over, or high-risk microhaematuria.",
            "**Nephrology**: proteinuria, red cell casts, falling eGFR or hypertension.",
            "After a negative work-up, **repeat urinalysis within 1 year**.",
            "Any **new visible haematuria** needs repeat evaluation.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AUA/SUFU 2020 (amended 2025)**: risk-based work-up; ultrasound, not CT, for intermediate risk.",
            "**KDIGO 2025 IgAN**: proteinuria target under 0.5 g/day; SGLT2 inhibitors added to RAS blockade.",
            "**EAU NMIBC 2025**: upper tract imaging for every visible haematuria.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in common causes of haematuria",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nitrofurantoin", "100 mg orally twice daily", "5 days", "Avoid if eGFR under 45; not for pyelonephritis"],
            ["Ramipril", "2.5 mg daily, up to 10 mg", "Long term", "Hyperkalaemia, cough; avoid in pregnancy"],
            ["Dapagliflozin", "10 mg orally daily", "Long term", "Genital infection, ketoacidosis; sick-day rules"],
            ["Finasteride", "5 mg orally daily", "Months", "Halves PSA; reduced libido"],
            ["Tranexamic acid", "1 g orally or IV three times daily", "Short course", "Clot retention; avoid in upper tract bleeding"],
            ["Praziquantel", "40 mg/kg orally", "Single dose", "Abdominal pain, dizziness"],
          ],
        },
        {
          heading: "Glomerular versus non-glomerular",
          columns: ["Feature", "Glomerular", "Non-glomerular"],
          rows: [
            ["Colour", "Cola", "Bright red"],
            ["Clots", "Absent", "Present"],
            ["RBC shape", "Dysmorphic, acanthocytes", "Isomorphic"],
            ["Casts", "Red cell casts", "None"],
            ["Proteinuria", "Often over 0.5 g/day", "Minimal"],
            ["Work-up", "Serology, biopsy", "Cystoscopy, imaging"],
          ],
        },
        {
          heading: "AUA/SUFU risk groups",
          columns: ["Group", "Criteria", "Evaluation"],
          rows: [
            ["Low", "Women under 50, men under 40, under 10 pack-years, 3-10 RBC/hpf", "Repeat UA in 6 months or shared decision"],
            ["Intermediate", "Women 50-59, men 40-59, 10-30 pack-years, 11-25 RBC/hpf", "Cystoscopy plus renal ultrasound"],
            ["High", "60 or over, over 30 pack-years, over 25 RBC/hpf, prior gross haematuria", "Cystoscopy plus CT urography"],
          ],
        },
      ],
      remember: [
        "Dipstick positive, no RBCs: haemoglobin or myoglobin.",
        "Clots say urology; casts say nephrology.",
        "IgAN 1-2 days, PSGN 1-3 weeks after sore throat.",
        "Initial urethra, terminal bladder neck, total bladder or above.",
        "Never blame warfarin, BPH or UTI before the work-up is done.",
        "Ultrasound misses upper tract urothelial tumours and bladder CIS.",
        "Vitamin C gives a false-negative blood dipstick.",
      ],
    },
  },
  "renal-urology-prostate-cancer-psa": {
    checked: "2026-10",
    updated: [
      "ERSPC 23-year follow-up (NEJM 2025): durable mortality reduction, NNI about 456, NND about 12",
      "EAU Prostate Cancer Guidelines 2025: risk-adapted early detection, MRI before biopsy, transperineal biopsy, PSMA PET staging",
      "AUA/SUO Early Detection Guideline 2023: baseline PSA at 45-50, 40-45 if high risk, screen every 2-4 years to 69",
      "UK NSC draft 2025: targeted screening for BRCA carriers only",
      "Lancet Commission on prostate cancer 2024: cases to double by 2040",
    ],
    master: {
      heading: "Prostate cancer and PSA screening in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Androgen-dependent adenocarcinoma; about 70% in peripheral zone"],
        ["Burden", "Second commonest male cancer worldwide; rising in India with late presentation"],
        ["Risk factors", "Age, family history, BRCA2, African ancestry, obesity (aggressive disease)"],
        ["PSA biology", "Kallikrein protease; organ-specific, not cancer-specific"],
        ["Grading", "ISUP GG1 = 3+3 up to GG5 = 9-10; GG2+ clinically significant"],
        ["Risk groups", "Low: PSA under 10, GG1, cT1-2a; high: PSA over 20, GG4-5, cT2c"],
        ["Screening pros", "ERSPC 21% relative mortality reduction; fewer metastases"],
        ["Screening cons", "False positives, biopsy sepsis, overdiagnosis 20-50%, incontinence and ED"],
        ["Who to offer", "Informed men 50-69 (45 if family history or African, 40 if BRCA2); life expectancy over 10-15 years"],
        ["Diagnostic pathway", "Repeat PSA, MRI (PI-RADS), targeted transperineal biopsy, PSMA PET for high risk"],
        ["Treatment", "Active surveillance GG1; surgery or radiotherapy for intermediate-high; ADT plus ARPI for metastatic"],
        ["Emergency", "Cord compression: dexamethasone 16 mg, MRI within 24 h, degarelix or flare cover"],
        ["Follow-up", "PSA 3-6 monthly for 2-3 years after cure; bone and CV health on ADT"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From PSA request to diagnosis",
        steps: [
          { label: "Man asks for PSA or has symptoms", detail: "Assess risk and life expectancy" },
          { label: "Shared decision-making", detail: "Benefits and harms in numbers; decision aid", tone: "decision" },
          { label: "PSA under standard conditions", detail: "No ejaculation 48 h, no UTI, no recent catheter" },
          { label: "Raised? Repeat in a few weeks", detail: "Double the value if on 5-ARI", tone: "decision" },
          { label: "Refer for prostate MRI", detail: "PI-RADS 1-2 may avoid biopsy" },
          { label: "PI-RADS 3-5: targeted biopsy", detail: "Transperineal preferred", tone: "warn" },
          { label: "Grade and stage", detail: "ISUP grade group; PSMA PET if high risk", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management by risk",
        steps: [
          { label: "Limited life expectancy", detail: "Watchful waiting; ADT for symptoms" },
          { label: "Low risk (GG1)", detail: "Active surveillance: PSA 3-6 monthly, MRI, re-biopsy", tone: "good" },
          { label: "Intermediate risk", detail: "Prostatectomy or radiotherapy with short ADT", tone: "decision" },
          { label: "High risk or locally advanced", detail: "Radiotherapy with long ADT, or surgery in selected men" },
          { label: "Metastatic hormone-sensitive", detail: "ADT plus abiraterone, enzalutamide, apalutamide or darolutamide, with or without docetaxel", tone: "warn" },
          { label: "Castration-resistant", detail: "Switch agents, docetaxel, PSMA-lutetium, bone protection, palliative care", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Active surveillance versus watchful waiting",
        columns: ["Feature", "Active surveillance", "Watchful waiting"],
        rows: [
          ["Intent", "Curative later if needed", "Palliative"],
          ["Patient", "Low-risk, fit, long life expectancy", "Elderly or comorbid"],
          ["Monitoring", "PSA, MRI, repeat biopsy", "Symptoms only"],
          ["Trigger", "Grade or volume progression", "Symptomatic progression"],
          ["Treatment", "Surgery or radiotherapy", "ADT for symptoms"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Prostate cancer** is an androgen-dependent adenocarcinoma, mostly of the peripheral zone.",
            "Second commonest male cancer worldwide; cases may **double by 2040**.",
            "In India incidence is lower, but most men present with **advanced disease**.",
            "Autopsy cancer is common, so screening finds many **indolent tumours**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Age** is the strongest risk factor; median diagnosis around 66-68 years.",
            "A first-degree relative **doubles** the risk; BRCA2 causes aggressive early disease.",
            "**African ancestry** means earlier onset and higher mortality.",
            "Obesity and smoking are linked to **more aggressive** disease.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**ISUP GG1** is Gleason 3+3; GG5 is Gleason 9-10.",
            "**GG2 and above** counts as clinically significant cancer.",
            "**EAU low risk**: PSA under 10, GG1 and cT1-2a.",
            "**PI-RADS 3-5** on MRI usually leads to targeted biopsy.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Early cancer is **asymptomatic**; LUTS usually come from coexisting BPH.",
            "Advanced disease: **bone pain**, haematuria, retention, weight loss, cord compression.",
            "DRE: **hard, nodular, irregular gland**; refer an abnormal DRE whatever the PSA.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**PSA** is organ-specific, not cancer-specific; BPH, prostatitis and catheters raise it.",
            "Repeat a raised PSA after a few weeks under **standard conditions**.",
            "**Double PSA** in men on finasteride or dutasteride.",
            "**Free-to-total under 10%** and density over 0.15 suggest cancer.",
            "**MRI before biopsy**; transperineal biopsy has less sepsis.",
            "**PSMA PET-CT** stages high-risk disease better than CT and bone scan.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Screening benefit**: ERSPC 21% relative reduction; invite 456 to save one life.",
            "**Screening harms**: false positives, biopsy sepsis, overdiagnosis, incontinence and erectile dysfunction.",
            "Offer PSA only after **shared decision-making**, aged about 50-69 with good life expectancy.",
            "Start at **45** with family history or African ancestry, and **40** in BRCA2 carriers.",
            "**Active surveillance** for low risk; surgery or radiotherapy for intermediate and high risk.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**ADT**: leuprolide or goserelin 3-monthly, degarelix monthly, or oral relugolix.",
            "Metastatic disease: ADT plus **abiraterone or enzalutamide**, with or without docetaxel.",
            "Cover **LHRH flare** with bicalutamide, or use degarelix.",
            "On ADT check **bone health**, BP, HbA1c and lipids; give calcium and vitamin D.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Cord compression**: dexamethasone 16 mg daily, whole-spine MRI within 24 hours, then radiotherapy.",
            "**Bilateral ureteric obstruction**: nephrostomy or stent plus ADT.",
            "**Post-biopsy fever** is sepsis until proved otherwise; admit for IV antibiotics.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer a **confirmed raised age-specific PSA** or abnormal DRE to urology.",
            "After prostatectomy, PSA over **0.2 ng/mL** confirmed means recurrence.",
            "After radiotherapy, **nadir plus 2 ng/mL** means recurrence.",
            "PSA every **3-6 months for 2-3 years**, then 6-12 monthly.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ERSPC 23-year data (2025)** confirm a lasting but modest mortality benefit.",
            "**EAU 2025**: risk-adapted testing, MRI first, transperineal biopsy, PSMA PET.",
            "**AUA/SUO 2023**: baseline PSA at 45-50; screen every 2-4 years to 69.",
            "**UK NSC draft 2025**: targeted screening for BRCA carriers only.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in prostate cancer",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Leuprolide", "22.5 mg IM or SC every 3 months", "Long term", "Flare, hot flushes, osteoporosis"],
            ["Degarelix", "240 mg SC, then 80 mg every 28 days", "Long term", "Injection reactions; no flare"],
            ["Bicalutamide", "50 mg orally daily", "2-4 weeks as flare cover", "Gynaecomastia, liver toxicity"],
            ["Abiraterone", "1000 mg orally daily plus prednisolone 5 mg", "Until progression", "Hypertension, hypokalaemia, oedema"],
            ["Enzalutamide", "160 mg orally daily", "Until progression", "Fatigue, falls, rare seizures"],
            ["Denosumab", "120 mg SC every 4 weeks", "Long term", "Hypocalcaemia, jaw osteonecrosis"],
          ],
        },
        {
          heading: "PSA screening: pros and cons",
          columns: ["Pros", "Cons"],
          rows: [
            ["Fewer prostate cancer deaths (21% relative)", "About two-thirds of raised PSA have no cancer"],
            ["Fewer men with metastases", "Biopsy pain, bleeding and sepsis"],
            ["Curable cancers found early", "Overdiagnosis of indolent cancer"],
            ["Low baseline PSA allows long retest interval", "Incontinence and erectile dysfunction from treatment"],
          ],
        },
        {
          heading: "ISUP grade groups",
          columns: ["Grade group", "Gleason", "Meaning"],
          rows: [
            ["GG1", "3+3 = 6", "Indolent; surveillance"],
            ["GG2", "3+4 = 7", "Significant; favourable intermediate"],
            ["GG3", "4+3 = 7", "Unfavourable intermediate"],
            ["GG4", "8", "High risk"],
            ["GG5", "9-10", "Highest risk"],
          ],
        },
      ],
      remember: [
        "PSA is organ-specific, not cancer-specific.",
        "ERSPC: invite 456, diagnose 12, save 1.",
        "PLCO failed because controls also had PSA tests.",
        "Double the PSA on 5-ARIs.",
        "MRI before biopsy; transperineal beats transrectal.",
        "Surveillance cures later; watchful waiting palliates.",
        "Flare cover with bicalutamide; degarelix has no flare.",
      ],
    },
  },
  "renal-urology-pyelonephritis": {
    checked: "2026-10",
    updated: [
      "IDSA Complicated UTI Guideline 2025: cUTI defined as extension beyond the bladder; 7-day course with prompt response; early oral switch",
      "EAU Urological Infections 2025: parenteral first dose where fluoroquinolone resistance is high; urgent decompression of obstructed infected kidney",
      "ICMR AMRSN 2023: high ESBL and fluoroquinolone resistance in urinary E. coli in India",
      "Surviving Sepsis Campaign 2021: antibiotics within 1 hour of septic shock",
    ],
    master: {
      heading: "Acute pyelonephritis and complicated UTI in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Infection of renal pelvis and parenchyma; fever, flank pain, CVA tenderness, 10^4 CFU/mL or more"],
        ["Complicated UTI", "IDSA 2025: beyond the bladder; EAU: host factors (obstruction, male, pregnancy, diabetes, catheter)"],
        ["Organisms", "E. coli 75-90%; Klebsiella, Proteus, Enterococcus, Pseudomonas"],
        ["Indian resistance", "ESBL in over half of E. coli; poor fluoroquinolone susceptibility"],
        ["Clinical", "Fever, rigors, flank pain, vomiting; delirium in elderly; DKA in diabetics"],
        ["Investigations", "Urine culture, WBC casts, CBC, CRP, creatinine, glucose, blood cultures, ultrasound"],
        ["CT", "Severe, diabetic, non-responding at 72 hours; gas in EPN"],
        ["Outpatient", "Ceftriaxone 1 g or amikacin 15 mg/kg first dose, then culture-guided oral for 7 days"],
        ["Admit", "Sepsis, vomiting, pregnancy, obstruction, AKI, uncontrolled diabetes, failed oral"],
        ["Inpatient drugs", "Ceftriaxone; piperacillin-tazobactam; ertapenem or meropenem for ESBL or shock"],
        ["Obstruction", "Infected obstructed kidney: urgent PCN or DJ stent"],
        ["EPN", "Huang-Tseng 1-4; PCD plus antibiotics; nephrectomy if 2 or more risk factors"],
        ["Follow-up", "Review at 48-72 h; no test of cure except pregnancy; image men and recurrences"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected acute pyelonephritis",
        steps: [
          { label: "Fever, flank pain, CVA tenderness", detail: "With or without cystitis symptoms" },
          { label: "Urine culture before antibiotics", detail: "Plus CBC, CRP, creatinine, glucose" },
          { label: "Sepsis, vomiting, pregnancy, obstruction?", detail: "qSOFA 2 or more, AKI, uncontrolled diabetes", tone: "decision" },
          { label: "No: outpatient", detail: "Ceftriaxone 1 g first dose, oral by culture, 7 days", tone: "good" },
          { label: "Yes: admit, IV antibiotics, ultrasound", detail: "Ceftriaxone or carbapenem if ESBL or shock", tone: "warn" },
          { label: "Hydronephrosis: drain urgently", detail: "Nephrostomy or DJ stent", tone: "warn" },
          { label: "Fever beyond 72 h: CT", detail: "Abscess, EPN, obstruction, resistance" },
        ],
      },
      {
        kind: "ladder",
        heading: "Emphysematous pyelonephritis by Huang-Tseng class",
        steps: [
          { label: "Class 1: gas in collecting system", detail: "Antibiotics plus relief of obstruction" },
          { label: "Class 2: gas in parenchyma", detail: "Antibiotics plus percutaneous drainage" },
          { label: "Class 3A/3B: perinephric or pararenal spread", detail: "PCD if under 2 risk factors", tone: "decision" },
          { label: "Class 3 with 2 or more risk factors", detail: "Low platelets, AKI, altered sensorium, shock: nephrectomy", tone: "warn" },
          { label: "Class 4: bilateral or solitary kidney", detail: "Antibiotics plus PCD; avoid nephrectomy", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Cystitis versus pyelonephritis",
        columns: ["Feature", "Cystitis", "Pyelonephritis"],
        rows: [
          ["Fever", "Absent", "Present, often with rigors"],
          ["Pain", "Suprapubic", "Flank, CVA tenderness"],
          ["Urine", "Pyuria", "Pyuria plus WBC casts"],
          ["Culture threshold", "10^3 CFU/mL in symptomatic women", "10^4 CFU/mL"],
          ["Drugs", "Nitrofurantoin, fosfomycin", "Ceftriaxone, culture-guided oral"],
          ["Duration", "3-5 days", "7 days if prompt response"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pyelonephritis** is infection of the renal pelvis and parenchyma.",
            "Significant growth is **10^4 CFU/mL or more** of a uropathogen.",
            "**IDSA 2025** defines complicated UTI as infection extending beyond the bladder.",
            "**EAU** defines complicated UTI by host factors such as obstruction, pregnancy and diabetes.",
            "In India **ESBL E. coli** is common and ciprofloxacin is unreliable without culture.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**E. coli** causes 75-90%; Klebsiella, Proteus, Enterococcus and Pseudomonas in complicated cases.",
            "**Proteus** makes alkaline urine and staghorn stones.",
            "**S. aureus** in urine suggests bacteraemia from elsewhere.",
            "Risk factors: **diabetes**, obstruction, pregnancy, catheter, reflux, immunosuppression.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Fever, rigors, flank pain and vomiting**, often after dysuria.",
            "**CVA tenderness** is the key sign; a loin mass suggests pyonephrosis or abscess.",
            "Elderly and diabetics may show only **delirium, falls or DKA**.",
            "Screen for sepsis with **qSOFA**: RR 22 or more, SBP 100 or less, altered mentation.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Urine culture before antibiotics**; WBC casts localise to the kidney.",
            "CBC, CRP, creatinine, **glucose and ketones**, blood cultures if admitted.",
            "**Ultrasound** for sepsis, stones, diabetes, men, or no response in 72 hours.",
            "**CT** for severe or non-responding cases; it shows gas, abscess and obstruction.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Outpatient if **stable and tolerating oral** medicines.",
            "First dose **ceftriaxone 1 g** or **amikacin 15 mg/kg**, then culture-guided oral.",
            "**Ciprofloxacin 500 mg BD 7 days** or levofloxacin 750 mg 5 days only if susceptible.",
            "**7 days total** if prompt response; 10-14 days if slow.",
            "Never use **nitrofurantoin or fosfomycin** for pyelonephritis.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **sepsis, vomiting, pregnancy, obstruction, AKI or uncontrolled diabetes**.",
            "**Ceftriaxone 1-2 g IV daily**; ertapenem or meropenem for ESBL risk or shock.",
            "Septic shock: antibiotics **within 1 hour**, 30 mL/kg crystalloid, noradrenaline.",
            "**Infected obstructed kidney**: urgent nephrostomy or DJ stent; treat stone later.",
            "Switch to oral once **afebrile 24-48 hours** and eating.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**EPN**: gas-forming infection in diabetics; diagnose by CT.",
            "Huang-Tseng risk factors: **low platelets, AKI, altered sensorium, shock**.",
            "EPN with 2 or more risk factors or failed drainage needs **nephrectomy**.",
            "Abscess over **5 cm** needs percutaneous drainage.",
            "Fever beyond **72 hours** means CT for abscess, EPN or obstruction.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: admit, IV ceftriaxone, no fluoroquinolones, suppression with nitrofurantoin till delivery.",
            "**Men**: febrile UTI is complicated; image for obstruction; longer course for prostatitis.",
            "**Elderly**: do not treat asymptomatic bacteriuria.",
            "**CKD**: avoid nitrofurantoin; dose-adjust aminoglycosides and carbapenems.",
            "**Diabetes**: pause SGLT2 inhibitors and metformin when septic.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **48-72 hours** and check culture results.",
            "**No test of cure** if well, except in pregnancy.",
            "Investigate **men and recurrent** pyelonephritis with imaging.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**IDSA 2025**: new cUTI definition, 7-day courses, early oral switch.",
            "**EAU 2025**: parenteral first dose where fluoroquinolone resistance is high.",
            "**Cefepime-enmetazobactam** approved for cUTI in 2024; oral sulopenem is for cystitis only.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antibiotics for pyelonephritis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ceftriaxone", "1-2 g IV/IM once daily", "First dose or until oral switch", "No ESBL or Enterococcus cover"],
            ["Amikacin", "15 mg/kg IV/IM once daily", "Short course", "Nephro- and ototoxicity"],
            ["Ciprofloxacin", "500 mg orally twice daily", "7 days", "Only if susceptible; tendons, QT"],
            ["Levofloxacin", "750 mg orally once daily", "5 days", "As ciprofloxacin"],
            ["Cefixime", "200 mg orally twice daily", "7-14 days", "Less effective; give after parenteral dose"],
            ["Ertapenem", "1 g IV once daily", "Until oral switch", "ESBL; no Pseudomonas cover"],
            ["Meropenem", "1 g IV every 8 hours", "Until de-escalation", "Septic shock; reserve to limit CRE"],
          ],
        },
        {
          heading: "Huang-Tseng classification of EPN",
          columns: ["Class", "CT finding", "Management"],
          rows: [
            ["1", "Gas in collecting system", "Antibiotics plus drain obstruction"],
            ["2", "Gas in parenchyma", "Antibiotics plus PCD"],
            ["3A", "Perinephric spread", "PCD; nephrectomy if 2 or more risk factors"],
            ["3B", "Pararenal spread", "As 3A"],
            ["4", "Bilateral or solitary kidney", "PCD; avoid nephrectomy"],
          ],
        },
        {
          heading: "Outpatient versus admit",
          columns: ["Feature", "Outpatient", "Admit"],
          rows: [
            ["Haemodynamics", "Stable", "Sepsis or shock"],
            ["Oral intake", "Tolerating", "Vomiting"],
            ["Host", "Non-pregnant, healthy", "Pregnant, uncontrolled diabetes"],
            ["Kidney", "No obstruction, normal function", "Obstruction or AKI"],
            ["Response", "Improving", "Fever beyond 72 hours"],
          ],
        },
      ],
      remember: [
        "Infected obstructed kidney: drain now, treat stone later.",
        "Pyelonephritis threshold: 10^4 CFU/mL.",
        "WBC casts point to the kidney.",
        "Nitrofurantoin and fosfomycin never for pyelonephritis.",
        "EPN risk factors: low platelets, AKI, altered sensorium, shock.",
        "IDSA 2025: 7 days if prompt response.",
        "S. aureus bacteriuria: look for bacteraemia.",
      ],
    },
  },
};

export default revision;
