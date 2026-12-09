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
};

export default revision;
