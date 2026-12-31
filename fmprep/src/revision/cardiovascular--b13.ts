import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "cardiovascular-hypertension-special-groups": {
    checked: "2026-10",
    updated: [
      "ESC 2024: SBP target 120-129 if tolerated, ALARA in 85-plus and frail, treatment threshold 140/90 in 85-plus or frail",
      "AHA/ACC 2025: target under 130/80 for all adults including 65-plus, diabetes and CKD; wider primary aldosteronism screening",
      "KDIGO 2021 BP in CKD: SBP under 120 with standardised office BP, when tolerated",
      "KDIGO 2024 CKD: SGLT2 inhibitor if eGFR 20 or more; finerenone for type 2 diabetes with albuminuria",
      "ADA Standards of Care 2025: target under 130/80; ACEi/ARB for UACR 30 or more; two-drug pill if 140/90 or more since ADA 2027 (150/90 earlier)",
      "Endocrine Society 2025: suggests aldosterone-renin ratio screening in all people with hypertension",
      "ESPRIT 2024 and BPROAD 2025 trials: SBP under 120 reduces cardiovascular events in high-risk and diabetic patients",
    ],
    master: {
      heading: "Master revision table - Hypertension in special groups",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Same diagnostic threshold for all: office **140/90** confirmed by home **135/85** or ABPM **130/80**; groups differ in **start point, target, drug and pace** (ADA and AHA/ACC use 130/80)."],
        ["Burden (India)", "**ICMR-INDIAB 2023**: hypertension 35.5%, diabetes 11.4%; half of diabetics hypertensive; hypertension in **60-90% of CKD**; ISH dominant after 60."],
        ["Pathophysiology", "Elderly: **stiff aorta, ISH, low renin, blunted baroreflex**; CKD: salt retention, RAAS, intraglomerular hypertension; diabetes: insulin-driven sodium retention, autonomic neuropathy; young: high output and renin, secondary causes."],
        ["Targets", "ESC 2024 **SBP 120-129** if tolerated, **ALARA** in 85-plus or frail; AHA/ACC 2025 **under 130/80**; KDIGO 2021 **SBP under 120** in CKD; ADA 2025 **under 130/80**; NP-NCD under 140/90."],
        ["Key history", "Elderly: falls, postural giddiness, NSAIDs, frailty; CKD: frothy urine, NSAIDs, herbal; diabetes: neuropathy, hypoglycaemia; young: paroxysms, cramps, claudication, OCP, steroids, supplements, pregnancy plans."],
        ["Key examination", "**Standing BP at 1 and 3 min**, auscultatory gap, pseudohypertension; young - **radio-femoral delay, leg BP, inter-arm difference, renal bruit**; fundus; ABI."],
        ["Investigations", "**UACR** (A1 under 30, A2 30-300, A3 over 300 mg/g), eGFR CKD-EPI 2021, K, Na, HbA1c, lipids, ECG; ABPM for white-coat/masked/nocturnal; young - **ARR**, TSH, renal USG, Doppler, metanephrines, echo."],
        ["Elderly treatment", "Amlodipine or **chlorthalidone / indapamide SR**, then ACEi/ARB; monotherapy start if 85-plus/frail; avoid alpha-blockers, clonidine, IR nifedipine; deprescribe if SBP under 120 or falls; **HYVET, SPRINT, STEP**."],
        ["CKD treatment", "**ACEi/ARB max dose** for A2-A3, accept creatinine rise up to 30%; **SGLT2i if eGFR 20 or more**; finerenone (T2D); chlorthalidone works to stage 4 (**CLICK**); loop for overload; **never ACEi plus ARB**."],
        ["Diabetes treatment", "Under 130/80; ACEi/ARB first if UACR 30 or more; CCB or thiazide-like as partner; **SGLT2i, GLP-1 RA, finerenone** for cardio-renal protection; beta-blocker only if compelling (nebivolol)."],
        ["Young treatment", "Confirm with ABPM; **screen every one for a secondary cause**; ACEi/ARB plus CCB pill; women planning pregnancy - **nifedipine SR, labetalol, methyldopa**; treat cause (FMD angioplasty, coarctation repair, adrenalectomy, CPAP)."],
        ["Red flags", "Creatinine rise over 30% on ACEi, **K 6.0 or more**, flash pulmonary oedema, syncope/falls, phaeo paroxysms, absent femoral pulses, rapidly falling eGFR."],
        ["Follow-up", "Creatinine and K **2-4 weeks** after each change; titrate every 2-4 weeks to target in 3 months; UACR/eGFR yearly; refer eGFR under 30, UACR 300 or more, rapid decline."],
        ["Programme", "**NP-NCD** screening at 30-plus at Ayushman Arogya Mandir; **IHCI** stepwise protocol; 75/25 initiative; NLEM and Jan Aushadhi drugs."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Young hypertensive (under 40): finding the cause",
        caption: "Every young hypertensive gets a basic screen; imaging and hormones are targeted by clues.",
        steps: [
          { label: "Office BP 140/90 or more in a person under 40", detail: "Correct cuff, both arms, leg BP once", tone: "neutral" },
          { label: "Confirm with ABPM or home BP", detail: "ABPM 24-h 130/80, home 135/85; exclude white-coat and spurious ISH", tone: "decision" },
          { label: "Basic screen for all", detail: "Urine, UACR, creatinine, K, TSH, aldosterone-renin ratio, renal ultrasound, ECG", tone: "neutral" },
          { label: "Clue-directed tests", detail: "Bruit: renal Doppler or CTA (FMD, Takayasu); femoral delay: echo or MRA; paroxysms: metanephrines; snoring: sleep study", tone: "decision" },
          { label: "Cause found: treat or refer", detail: "FMD balloon angioplasty, coarctation repair, adrenalectomy, CPAP, stop offending drug", tone: "good" },
          { label: "No cause: lifestyle plus drugs", detail: "ACEi/ARB plus CCB pill; no ACEi/ARB if pregnancy possible without contraception", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Diabetic or albuminuric CKD: the treatment ladder",
        caption: "Each step adds protection; check creatinine and potassium 2-4 weeks after each.",
        steps: [
          { label: "Lifestyle, statin, glycaemic control, salt under 5 g", detail: "Avoid potassium salt substitutes in advanced CKD", tone: "neutral" },
          { label: "ACEi or ARB at maximum tolerated dose", detail: "Ramipril to 10 mg or telmisartan to 80 mg; accept creatinine rise up to 30%", tone: "good" },
          { label: "Add SGLT2 inhibitor", detail: "Dapagliflozin or empagliflozin 10 mg; start if eGFR 20 or more", tone: "good" },
          { label: "Add CCB or thiazide-like diuretic for BP", detail: "Amlodipine 5-10 mg; chlorthalidone 12.5-25 mg; loop if eGFR under 30 with overload", tone: "neutral" },
          { label: "Add finerenone (type 2 diabetes, UACR 30 or more)", detail: "10 mg if eGFR 25-59, 20 mg if 60 or more; K 5.0 or less to start", tone: "decision" },
          { label: "Add GLP-1 RA; spironolactone if still resistant", detail: "Semaglutide (FLOW); spironolactone only with K under 4.5 and close monitoring", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Four special groups side by side",
        columns: ["Feature", "Elderly", "CKD", "Diabetes", "Young"],
        rows: [
          ["Typical pattern", "Isolated systolic, wide pulse pressure", "Volume-driven, nocturnal", "Masked, non-dipping", "Diastolic or spurious ISH"],
          ["Target", "SBP 120-129; ALARA if 85-plus or frail", "SBP under 120 (KDIGO) if tolerated", "Under 130/80 (ADA)", "SBP 120-129"],
          ["First drug", "CCB or thiazide-like", "ACEi or ARB (if albuminuria)", "ACEi or ARB (if UACR 30 or more)", "ACEi/ARB plus CCB pill"],
          ["Add-on", "ACEi or ARB", "SGLT2i, diuretic, finerenone", "SGLT2i, GLP-1 RA, finerenone", "Thiazide-like diuretic"],
          ["Main pitfall", "Orthostatic hypotension, hyponatraemia, falls", "Hyperkalaemia, AKI", "Hypoglycaemia masked by beta-blocker", "Missed secondary cause; ACEi in pregnancy"],
          ["Key trial", "HYVET, SPRINT, STEP", "CLICK, DAPA-CKD, EMPA-KIDNEY", "ACCORD, BPROAD, FIDELIO", "Lifetime risk cohorts"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "The **diagnostic threshold** is the same in every group: office 140/90 confirmed out of office.",
            "Groups differ in **start point, target, drug choice** and speed of titration.",
            "ICMR-INDIAB 2023: **hypertension 35.5%**, diabetes 11.4% of Indian adults.",
            "Hypertension is present in **60-90% of CKD**, depending on stage and cause.",
            "**Isolated systolic hypertension** is the commonest form after 60 years.",
            "Secondary causes are much **more common in the young** than in older patients.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Elderly: a **stiff aorta** returns the reflected wave early, raising systolic and lowering diastolic BP.",
            "Elderly: **blunted baroreflex** causes orthostatic hypotension and falls with over-treatment.",
            "Elderly have **low renin**, so CCBs and thiazide-like diuretics work best.",
            "CKD: **angiotensin II** constricts the efferent arteriole; ACEi/ARB lower glomerular pressure and albuminuria.",
            "**SGLT2 inhibitors** restore tubuloglomerular feedback and add to RAS blockade.",
            "Diabetes: **autonomic neuropathy** causes non-dipping and postural hypotension.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "ESC 2024 target: **SBP 120-129** if tolerated in most adults, including robust elderly.",
            "**ALARA** (as low as reasonably achievable) for 85-plus, frail or symptomatic orthostatic hypotension.",
            "KDIGO 2021: **SBP under 120** in CKD using standardised office BP.",
            "ADA 2025 and AHA/ACC 2025: **under 130/80** in diabetes and all adults.",
            "Albuminuria: **A1 under 30, A2 30-300, A3 over 300** mg/g UACR.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Elderly: ask about **falls**, postural giddiness, memory and every drug including NSAIDs.",
            "Measure **standing BP at 1 and 3 minutes**; a fall of 20/10 is orthostatic hypotension.",
            "Elderly: beware the **auscultatory gap** and pseudohypertension from calcified arteries.",
            "Young: ask about **paroxysms**, cramps, claudication, snoring, pills, steroids and supplements.",
            "Young: feel **femoral pulses**, check leg BP and inter-arm difference, listen for bruits.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "All groups: **UACR**, creatinine with eGFR, potassium, sodium, HbA1c, lipids, ECG, fundus.",
            "Recheck **creatinine and potassium 2-4 weeks** after any RAS blocker, MRA or diuretic change.",
            "Creatinine rise up to **30%** is acceptable; above that, look for renal artery stenosis.",
            "**ABPM** finds white-coat in the elderly and masked or nocturnal hypertension in diabetes and CKD.",
            "Young: **aldosterone-renin ratio**, TSH, renal ultrasound, then Doppler, metanephrines or echo as indicated.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Elderly: **amlodipine** or chlorthalidone/indapamide SR first, then add ACEi or ARB.",
            "Elderly 85-plus or frail: **start low-dose monotherapy**, titrate every 2-4 weeks.",
            "CKD with albuminuria: **ACEi or ARB at maximum tolerated dose**.",
            "Diabetes: ACEi or ARB first if **UACR 30 or more**; two-drug pill if BP **140/90 or more** (ADA 2027; earlier 150/90).",
            "Young: **ACEi/ARB plus CCB** pill, unless pregnancy is possible.",
            "Salt **under 5 g a day**, weight loss, exercise, no tobacco, little alcohol.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Add **SGLT2 inhibitor** in CKD with eGFR 20 or more, with or without diabetes.",
            "Add **finerenone** in type 2 diabetes with albuminuria and potassium 5.0 or less.",
            "**Chlorthalidone** still works in stage 4 CKD; use a loop diuretic for fluid overload.",
            "Resistant hypertension: **spironolactone** 12.5-25 mg if eGFR over 45 and potassium under 4.5.",
            "Never combine **ACEi with ARB** or aliskiren.",
            "Women planning pregnancy: **nifedipine SR, labetalol or methyldopa**; stop ACEi/ARB.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Dialysis**: control volume and dry weight; use home BP 135/85 as threshold.",
            "Elderly: avoid **alpha-blockers, clonidine** and immediate-release nifedipine (Beers 2023).",
            "Diabetes: avoid non-vasodilating **beta-blockers** unless compelling; they mask hypoglycaemia.",
            "Adolescents 13 and over use **adult cut-offs** (AAP 2017).",
            "Pause ACEi, ARB, diuretics, SGLT2i and metformin on **sick days** (SADMANS).",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Over-treating the elderly causes **falls, syncope, AKI and hyponatraemia**.",
            "**Potassium 6.0 or more** on RAS blocker or MRA needs urgent treatment.",
            "**Flash pulmonary oedema** in an elderly hypertensive suggests renal artery stenosis.",
            "Absent femoral pulses in a young hypertensive suggests **coarctation**.",
            "Paroxysmal headache, sweating and palpitations suggest **phaeochromocytoma**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESC 2024**: SBP 120-129 for most; ALARA in 85-plus and frail.",
            "**AHA/ACC 2025**: under 130/80 for all adults, including older adults.",
            "**KDIGO 2024**: SGLT2i at eGFR 20 or more; finerenone for diabetic albuminuric CKD.",
            "**Endocrine Society 2025**: screen all hypertensives for primary aldosteronism.",
            "**ESPRIT 2024, BPROAD 2025**: SBP under 120 cuts events in high-risk and diabetic patients.",
            "India **NP-NCD** keeps under 140/90 at primary care; IHCI protocol guides titration.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in special groups",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amlodipine", "2.5-10 mg oral once daily", "Lifelong; titrate 2-4 weekly", "Ankle oedema, flushing; first line in elderly"],
            ["Telmisartan / losartan", "20-80 mg / 25-100 mg oral once daily", "Lifelong; creatinine and K at 2-4 weeks", "Hyperkalaemia, AKI; avoid in pregnancy"],
            ["Ramipril", "1.25-10 mg oral once daily", "Lifelong; to maximum tolerated", "Cough, angioedema, hyperkalaemia; never with ARB"],
            ["Chlorthalidone / indapamide SR", "12.5-25 mg / 1.5 mg oral once daily", "Lifelong; sodium and K at 2-4 weeks", "Hyponatraemia in elderly, hypokalaemia, gout"],
            ["Furosemide / torsemide", "20-80 mg twice daily / 5-20 mg once daily oral", "Titrate to weight", "Volume depletion, AKI, hypokalaemia"],
            ["Dapagliflozin / empagliflozin", "10 mg oral once daily", "Start if eGFR 20 or more; continue to dialysis", "Genital infection, euglycaemic DKA on sick days"],
            ["Finerenone", "10 mg (eGFR 25-59) or 20 mg (60 or more) oral daily", "Up-titrate at 4 weeks if K 4.8 or less", "Hyperkalaemia; do not start if K over 5.0"],
            ["Spironolactone", "12.5-25 mg oral once daily", "K and creatinine at 1-2 and 4 weeks", "Hyperkalaemia, gynaecomastia"],
            ["Nifedipine SR / labetalol", "20-60 mg twice daily / 100-400 mg twice daily oral", "Pre-conception and pregnancy", "Headache; bronchospasm with labetalol"],
          ],
        },
        {
          heading: "Targets by group",
          columns: ["Group", "Start drugs at", "Target", "First drug"],
          rows: [
            ["Elderly 65-84, robust", "140/90", "SBP 120-129 (ESC 2024)", "CCB or thiazide-like"],
            ["85-plus or frail", "140/90", "ALARA", "Low-dose monotherapy"],
            ["CKD", "140/90 (130/80 in AHA/ACC)", "SBP under 120 (KDIGO 2021)", "ACEi or ARB if albuminuria"],
            ["Diabetes", "130/80 (ADA)", "Under 130/80 (ADA 2025)", "ACEi or ARB if UACR 30 or more"],
            ["Young under 40", "140/90 confirmed", "SBP 120-129", "ACEi/ARB plus CCB"],
          ],
        },
        {
          heading: "Secondary causes in the young",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["Fibromuscular dysplasia", "Young woman, epigastric bruit", "Renal Doppler, CT angiography"],
            ["Takayasu arteritis", "Absent pulses, inter-arm difference, raised ESR", "CT/MR angiography"],
            ["Coarctation of aorta", "Radio-femoral delay, low leg BP", "Echo, MR angiography"],
            ["Primary aldosteronism", "Hypokalaemia, resistant BP", "Aldosterone-renin ratio"],
            ["Phaeochromocytoma", "Paroxysms of headache, sweating, palpitations", "Plasma free metanephrines"],
            ["Renal parenchymal disease", "Haematuria, proteinuria, oedema", "Urine microscopy, UACR, renal ultrasound"],
          ],
        },
      ],
      remember: [
        "**Same threshold, different target**: say this in the first line of any special-groups answer.",
        "**ALARA** in the 85-plus and frail; **120-129** for everyone else who tolerates it (ESC 2024).",
        "**HYVET** proved treating over-80s saves lives; age alone is never a reason not to treat.",
        "**Creatinine up to 30%** after ACEi is the drug working; continue it.",
        "**Four pillars of diabetic CKD**: RAS blocker, SGLT2i, finerenone, GLP-1 RA.",
        "**Feel the femorals** in every young hypertensive.",
        "**SADMANS**: Sulfonylureas, ACEi, Diuretics, Metformin, ARBs, NSAIDs, SGLT2i - pause on sick days.",
        "Elderly: **start low, go slow, but go**, and check standing BP each step.",
      ],
    },
  },
};

export default revision;
