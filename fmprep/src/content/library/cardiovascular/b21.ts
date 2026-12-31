import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "cardiovascular-hypertension-landmark-trials",
  title: "Landmark Hypertension Trials",
  frequency: "common",
  oneLiner:
    "The landmark hypertension trials answer four questions: **which first drug** (ALLHAT: a low-dose thiazide-type diuretic is as good as newer drugs), **which pair** (ACCOMPLISH: ACE inhibitor plus amlodipine), **how low** (SPRINT, STEP, ESPRIT: systolic near 120-130 mmHg prevents more events) and **in whom and when** (HYVET: treat fit people over 80; TIME: any hour of the day).",
  keywords: [
    "ALLHAT", "HOPE", "ACCOMPLISH", "SPRINT", "STEP", "HYVET", "ESPRIT", "TIME", "BPROAD", "ACCORD BP", "ONTARGET", "LIFE", "SHEP",
    "TOPSPIN", "OPTIMAL-STROKE", "OPTIMAL-DIABETES", "chlorthalidone", "intensive BP control", "bedtime dosing", "single-pill combination",
  ],
  sections: [
    {
      heading: "Why these trials matter: definition and Indian burden",
      points: [
        "A **landmark trial** is a randomised outcome trial that changed what doctors prescribe. Its currency is **stroke, infarction, heart failure and death**, not mmHg. [Standard teaching]",
        "**NFHS-5** recorded hypertension in **24% of men and 21% of women**, up from 19% and 17% in the previous round. [NFHS-5]",
        "The Indian care gap is large: a national analysis found about **1 in 3 diagnosed, under 1 in 5 treated and only 1 in 12 controlled**. [NFHS-5 analysis]",
        "So for most Indian patients the first gain comes from **being diagnosed and kept on any effective treatment**; choosing between 130 and 120 comes later. [Standard teaching]",
        "Trials before 2000 mostly asked **'does treatment work?'**; ALLHAT and ACCOMPLISH asked **'which drug?'**; SPRINT and later trials asked **'how low?'** [Standard teaching]",
        "Diagnosis, staging and the full drug ladder are in the Hypertension topic; this topic gives the evidence behind them.",
      ],
    },
    {
      heading: "How to read a trial in one minute (PICO, then absolute numbers)",
      points: [
        "Use **PICO**: Patients, Intervention, Comparator, Outcome. Then ask whether **your patient would have been enrolled**. [Standard teaching]",
        "**Hazard ratio (HR) 0.75** means a 25% lower relative rate. A **95% confidence interval crossing 1.0** means the result is not statistically significant. [Standard teaching]",
        "**Absolute risk reduction (ARR)** is control rate minus treated rate; **number needed to treat (NNT) = 100 divided by ARR in percent**, always quoted with the time. [Standard teaching]",
        "Worked example: ACCOMPLISH, 11.8% minus 9.6% = 2.2%, so **NNT is about 45 over 3 years**. [ACCOMPLISH 2008]",
        "Check which part of a **composite outcome** drove the result. In SPRINT it was mainly heart failure and death; in BPROAD, mainly stroke. [Standard teaching]",
        "**Stopping early** (HOPE, ACCOMPLISH, HYVET, SPRINT) tends to exaggerate the size of benefit, though rarely its direction. [Standard teaching]",
        "**Non-inferior or neutral is still useful**: ALLHAT and TIME were neutral on their primary outcome, yet both simplified practice. [Standard teaching]",
      ],
    },
    {
      heading: "Mechanism: why drugs and targets gave different results",
      points: [
        "Cardiovascular mortality roughly **doubles for each 20/10 mmHg rise above 115/75**, so lower pressure should prevent events until organ perfusion suffers. [Standard teaching]",
        "Most of the benefit comes from **the fall in BP itself**; class-specific effects are smaller. That is why ALLHAT's three drugs matched on coronary events. [Standard teaching]",
        "**Diuretics prevent heart failure best** because they remove sodium and volume; amlodipine does not, and alpha-blockers cause fluid retention. This explains the heart failure signals in ALLHAT. [Standard teaching]",
        "**Low-renin, salt-sensitive patients respond less to an ACE inhibitor alone.** In ALLHAT the excess stroke with lisinopril was concentrated in Black patients, whose BP was less well controlled. [Standard teaching]",
        "**An ACE inhibitor plus a calcium-channel blocker** combines two vasodilators and reduces ankle oedema, because the ACE inhibitor also opens the venous side. [Standard teaching]",
        "**Intensive lowering reduces glomerular pressure**, so creatinine rises early. In most SPRINT patients this was haemodynamic and recovered. [Standard teaching]",
        "**Stroke is the outcome most sensitive to BP**, which is why it falls most in trials from China and in stroke survivors. [Standard teaching]",
      ],
    },
    {
      heading: "Classification: sort the trials by the question asked",
      points: [
        "**Does treating the old help?** SHEP (isolated systolic hypertension, 60 and over) and **HYVET** (80 and over). [Standard teaching]",
        "**Which first drug?** **ALLHAT**; LIFE (losartan or atenolol in LVH); the Diuretic Comparison Project (chlorthalidone or hydrochlorothiazide). [Standard teaching]",
        "**Which drug protects a high-risk patient?** **HOPE** (ramipril) and ONTARGET (telmisartan, ramipril or both). [Standard teaching]",
        "**Which combination?** **ACCOMPLISH** for outcomes; TOPSPIN for BP lowering in Indians. [Standard teaching]",
        "**How low?** ACCORD BP, **SPRINT, STEP, ESPRIT**, BPROAD, OPTIMAL-STROKE and OPTIMAL-DIABETES. [Standard teaching]",
        "**What time of day?** **TIME** and BedMed. [Standard teaching]",
        "**What if three drugs fail?** PATHWAY-2 (spironolactone as the fourth drug). [Standard teaching]",
      ],
    },
    {
      heading: "ALLHAT (2002): which first drug?",
      points: [
        "**Question**: in high-risk hypertensives aged 55 and over, are newer drugs better than a cheap thiazide-type diuretic? [ALLHAT 2002]",
        "**Design**: 33,357 patients given **chlorthalidone, amlodipine or lisinopril**; a fourth arm, doxazosin, was stopped early in 2000. [ALLHAT 2002]",
        "**Primary result**: fatal coronary disease or non-fatal infarction was the same: **11.5%, 11.3% and 11.4%** at 6 years. [ALLHAT 2002]",
        "**Amlodipine** gave more heart failure than chlorthalidone (**10.2% against 7.7%, relative risk 1.38**). [ALLHAT 2002]",
        "**Lisinopril** gave more stroke (**6.3% against 5.6%, relative risk 1.15**) and more heart failure (relative risk 1.19). [ALLHAT 2002]",
        "**Doxazosin** doubled heart failure (relative risk about 2.04), so an **alpha-blocker is not a first-line BP drug**, even in a man with prostatic symptoms. [ALLHAT 2000]",
        "**Limits**: step-up drugs did not suit an ACE inhibitor arm (no added diuretic or calcium-channel blocker), and chlorthalidone caused more hypokalaemia and new diabetes. [Standard teaching]",
        "**Change in practice**: low-dose thiazide-type diuretics became a first-line class and stay there with ACE inhibitors, ARBs and calcium-channel blockers. [Standard teaching]",
      ],
    },
    {
      heading: "HOPE (2000), ONTARGET (2008) and LIFE (2002): blocking the renin-angiotensin system",
      points: [
        "**HOPE question**: does **ramipril 10 mg** protect people aged 55 and over with vascular disease, or diabetes plus another risk factor, who do not have heart failure? [HOPE 2000]",
        "**HOPE result**: 9,297 patients; infarction, stroke or cardiovascular death **14.0% against 17.8%, relative risk 0.78**, NNT about 26 over roughly 5 years. [HOPE 2000]",
        "**HOPE change**: an ACE inhibitor became standard in vascular disease and high-risk diabetes, even when BP is not high. [Standard teaching]",
        "HOPE was not a pure BP trial. The recorded fall in BP was small, so how much benefit came from BP and how much from the drug is still argued. [Standard teaching]",
        "**ONTARGET**: telmisartan 80 mg equalled ramipril 10 mg, and **the two together gave more hypotension and more renal harm** (renal composite 14.5% against 13.5%). [ONTARGET 2008]",
        "**ONTARGET change**: an ARB is a proper substitute for ACE inhibitor cough, and **ACE inhibitor plus ARB is never combined**. [Standard teaching]",
        "**LIFE**: 9,193 patients with ECG LVH; losartan reduced **stroke by 25%** against atenolol at similar BP. Beta-blockers lost first place in uncomplicated hypertension. [LIFE 2002]",
      ],
    },
    {
      heading: "ACCOMPLISH (2008) and TOPSPIN (2025): which pair?",
      points: [
        "**ACCOMPLISH question**: with an ACE inhibitor, is **amlodipine or hydrochlorothiazide** the better partner? [ACCOMPLISH 2008]",
        "**Design**: 11,506 high-risk patients started directly on a **single-pill pair**: benazepril-amlodipine or benazepril-hydrochlorothiazide. [ACCOMPLISH 2008]",
        "**Result**: cardiovascular events **9.6% against 11.8%, HR 0.80**; stopped early at a mean of 36 months. [ACCOMPLISH 2008]",
        "**Change**: ACE inhibitor or ARB plus calcium-channel blocker became a preferred first pair, and starting with two drugs in one pill became normal. [Standard teaching]",
        "**Limit**: the diuretic was short-acting hydrochlorothiazide, not chlorthalidone or indapamide, so it does not prove that every diuretic pair is worse. [Standard teaching]",
        "**TOPSPIN (India)**: 1,981 adults at 35 hospitals; amlodipine-perindopril, perindopril-indapamide and amlodipine-indapamide lowered 24-hour systolic BP **equally, by about 14 mmHg**. [TOPSPIN 2025]",
        "**TOPSPIN message**: about **70% reached under 140/90** and under 3% stopped for side effects, so in Indians the **pair you can supply every month is the right pair**. It measured BP, not events. [TOPSPIN 2025]",
      ],
    },
    {
      heading: "SPRINT (2015, final 2021) and ACCORD BP (2010): how low?",
      points: [
        "**SPRINT question**: is a systolic target **under 120** better than under 140 in high-risk adults aged 50 and over **without diabetes or previous stroke**? [SPRINT 2015]",
        "**Result (9,361 patients)**: events **1.77% against 2.40% a year, HR 0.73**; all-cause death **HR 0.75**. [SPRINT final report 2021]",
        "**NNT** was about 61 over 3.3 years to prevent one primary event. [Standard teaching]",
        "**Price paid**: more **hypotension, syncope, electrolyte disturbance and acute kidney injury**; injurious falls were not increased. [SPRINT final report 2021]",
        "**Brain**: mild cognitive impairment was about 20% less frequent with the lower target. [SPRINT MIND]",
        "**Measurement trap**: SPRINT used **automated readings after 5 minutes of quiet rest, often unattended**. These run lower than a rushed OPD reading, so do not chase a casual reading of 120. [Standard teaching]",
        "**ACCORD BP (4,733 with type 2 diabetes)**: the same targets gave HR 0.88 (0.73-1.06), **not significant**, though stroke fell (HR 0.59). [ACCORD BP 2010]",
        "**Why they differed**: ACCORD was smaller, had fewer events than planned, and tested glucose control at the same time. The direction of effect was the same. [Standard teaching]",
      ],
    },
    {
      heading: "STEP (2021), ESPRIT (2024) and the 2024-2026 target trials",
      points: [
        "**STEP**: 8,511 Chinese patients aged **60-80**; target **110 to under 130** against 130 to under 150. Events **3.5% against 4.6%, HR 0.74**. [STEP 2021]",
        "**STEP harm**: only hypotension rose (**3.4% against 2.6%**); dizziness, syncope and fractures did not. It used an ordinary office device plus home readings, so it suits practice. [STEP 2021]",
        "**ESPRIT**: 11,255 high-risk Chinese adults **including diabetes and previous stroke**; under 120 against under 140. Events **9.7% against 11.1%, HR 0.88**. [ESPRIT 2024]",
        "**ESPRIT deaths**: cardiovascular death fell 39% and all-cause death 21%; syncope rose slightly (0.4% against 0.1%). [ESPRIT 2024]",
        "**BPROAD**: 12,821 with **type 2 diabetes**; under 120 against under 140 gave **HR 0.79**, with more hyperkalaemia and symptomatic hypotension. [BPROAD 2024]",
        "**OPTIMAL-STROKE (Brazil)**: 4,368 with previous **ischaemic stroke or TIA**; under 120 gave **HR 0.79 (0.67-0.94)**, with more renal events (3.9% against 2.2%). [OPTIMAL-STROKE 2026]",
        "**OPTIMAL-DIABETES (Brazil)**: 9,476 patients; **HR 0.90 (0.77-1.06), not significant**, but pooled with BPROAD and ACCORD the reduction was 16%. [OPTIMAL-DIABETES 2026]",
        "**Achieved BP matters more than the written target**: the intensive arm of OPTIMAL-STROKE averaged 122 mmHg, not under 120. [OPTIMAL-STROKE 2026]",
      ],
    },
    {
      heading: "HYVET (2008) and SHEP (1991): treating the old",
      points: [
        "**HYVET question**: does treatment help or harm at **age 80 and over**, when systolic BP stays at **160 or more**? [HYVET 2008]",
        "**Regimen**: **indapamide SR 1.5 mg**, adding **perindopril 2-4 mg** if needed, aiming for **150/80** against placebo in 3,845 patients. [HYVET 2008]",
        "**Result**: death from any cause fell **21%** and heart failure **64%**. [HYVET 2008]",
        "**Exam trap**: the primary outcome, total stroke, fell 30% but was **just short of significance (P = 0.06)**; stroke death fell 39%. [HYVET 2008]",
        "**Change**: age alone stopped being a reason to withhold treatment. [Standard teaching]",
        "**Limit**: participants were fitter than average, so it does not prove benefit in severe frailty or late dementia. [Standard teaching]",
        "**SHEP**: in isolated systolic hypertension at 60 and over, low-dose **chlorthalidone** cut stroke by **36%** (5.2 against 8.2 per 100 at 5 years). [SHEP 1991]",
      ],
    },
    {
      heading: "TIME (2022), DCP (2022) and PATHWAY-2 (2015): practical questions",
      points: [
        "**TIME question**: is an **evening dose** better than a morning dose? In 21,104 UK patients it was not: **HR 0.95 (0.83-1.10)**. [TIME 2022]",
        "**BedMed (Canada)**: bedtime dosing was safe but did not reduce events; its nursing-home companion trial agreed. [BedMed 2025]",
        "**Bottom line on timing**: take tablets **whenever they will be remembered**. Give a diuretic in the morning if night-time urination is a problem. [Standard teaching]",
        "These trials overturned the earlier Hygia claim of a very large benefit from bedtime dosing. [Standard teaching]",
        "**Diuretic Comparison Project**: **chlorthalidone was not better than hydrochlorothiazide** for events (10.4% against 10.0%), with more hypokalaemia (6.0% against 4.4%). [DCP 2022]",
        "**PATHWAY-2**: in resistant hypertension, **spironolactone 25-50 mg** beat bisoprolol, doxazosin and placebo as the fourth drug. [PATHWAY-2 2015]",
      ],
    },
    {
      heading: "Using the evidence in the OPD: drugs and doses",
      points: [
        "**Confirm first**: two or more visits, or home readings. Treating white-coat readings to a trial target only causes harm. [Standard teaching]",
        "**Start with a pair in one pill** when BP is 140/90 or more: for example **telmisartan 40 mg plus amlodipine 5 mg orally once daily**. [Standard teaching]",
        "**Review in 2-4 weeks**, raise the dose, then add **chlorthalidone 12.5 mg or indapamide SR 1.5 mg once daily** as the third drug. [Standard teaching]",
        "**Fourth drug**: spironolactone 25 mg once daily if potassium is below 4.5 mmol/L and eGFR is above 45. [Standard teaching]",
        "**Target**: reach under 140/90 in everyone first; then **120-129 systolic if tolerated** by a properly taken reading. [ESC 2024]",
        "**One tablet, one time, one refill date** does more for control than any choice between first-line classes. [Standard teaching]",
        "Non-drug steps (salt, weight, alcohol, activity) were background care in all these trials; **they are added to drugs, not replaced by them**. [Standard teaching]",
      ],
    },
    {
      heading: "Harms, and what the trials do not cover (IPD and emergency)",
      points: [
        "**These are outpatient, long-term trials.** Do not use SPRINT to lower BP quickly in a ward patient with pain, fever or missed doses. [Standard teaching]",
        "**Hypertensive emergency** has its own targets: about 25% lower mean pressure in the first hour, with IV drugs. See the Hypertensive Crisis topic. [Standard teaching]",
        "**Intensive-treatment patient with syncope or systolic under 100**: hold the diuretic, check standing BP, sodium, potassium and creatinine, and step down one drug. [Standard teaching]",
        "**Creatinine rise up to 30%** after starting an ACE inhibitor or ARB is acceptable if the patient is well; above this, stop and look for volume loss or renal artery stenosis. [Standard teaching]",
        "**Potassium above 5.5 mmol/L**: stop spironolactone, reduce the ACE inhibitor or ARB and repeat within days; above 6.0, treat as an emergency. [Standard teaching]",
        "**Sick-day rule**: withhold ACE inhibitor, ARB and diuretic during vomiting or diarrhoea; restart 24-48 hours after eating and drinking normally. [Standard teaching]",
      ],
    },
    {
      heading: "Special groups: which trial fits which patient",
      points: [
        "**Type 2 diabetes**: BPROAD supports a low target and ESPRIT included diabetes; ACCORD and OPTIMAL-DIABETES were neutral. Aim under 130 and go lower only if easily tolerated. [Standard teaching]",
        "**Previous ischaemic stroke or TIA (stable phase)**: OPTIMAL-STROKE and ESPRIT support lower targets, with creatinine and sodium checks. [OPTIMAL-STROKE 2026]",
        "**Fit and over 80**: treat as in HYVET, start with one low-dose drug, and check standing BP at every visit. [Standard teaching]",
        "**Frail, falling, or limited life expectancy**: these patients were excluded. Set a comfort-based target and avoid drug-induced hypotension. [Standard teaching]",
        "**CKD**: SPRINT included non-diabetic CKD and event reduction was similar, but kidney failure was not prevented. [Standard teaching]",
        "**Pregnancy**: none of these trials apply. ACE inhibitors and ARBs are contraindicated; use labetalol, nifedipine or methyldopa. [Standard teaching]",
        "**Resource-limited setting**: ALLHAT, TOPSPIN and DCP all support **cheap generic drugs** given without interruption. [Standard teaching]",
      ],
    },
    {
      heading: "Follow-up, referral and programme link",
      points: [
        "**Every month until controlled**, then every 3 months; under NP-NCD refill at the Ayushman Arogya Mandir. [Standard teaching]",
        "**Creatinine, sodium and potassium** at baseline and 2-4 weeks after an ACE inhibitor, ARB, diuretic or spironolactone, then yearly. [Standard teaching]",
        "**Standing BP** at 1 and 3 minutes in anyone elderly, diabetic or aiming below 130. [Standard teaching]",
        "The **India Hypertension Control Initiative** (launched 2017) uses simple protocols, steady drug supply and team care. This is how trial benefit reaches a population. [IHCI]",
        "**Refer** if BP is uncontrolled on three drugs including a diuretic, if onset is under 40, or if secondary hypertension is suspected. [Standard teaching]",
        "**Audit one number**: the share of registered patients whose last BP was under 140/90. [Standard teaching]",
      ],
    },
    {
      heading: "Latest guideline updates, and exam angle",
      points: [
        "**ESC 2024**: systolic target **120-129 mmHg** for most treated adults if tolerated; otherwise as low as reasonably achievable. [ESC 2024]",
        "**AHA/ACC 2025**: target **under 130/80 for all adults, encouraging under 120 systolic**; two drugs in a single pill preferred. [AHA/ACC 2025]",
        "**AHA/ACC 2025**: at 130/80 or more with PREVENT risk under 7.5%, give drugs if 3-6 months of lifestyle change fails. [AHA/ACC 2025]",
        "**2026 pooled analysis (Blood Pressure Lowering Treatment Trialists)**: each 5 mmHg systolic fall cut major events by **10% at every risk level**, with larger absolute gain at high risk. [BPLTTC 2026]",
        "**Write each trial in four lines**: question, patients and numbers, result with one figure, change in practice. [Standard teaching]",
        "**Common mistakes**: saying SPRINT included diabetes, saying HYVET proved fewer total strokes, crediting ACCOMPLISH with chlorthalidone, and recommending bedtime dosing. [Standard teaching]",
        "**Do not confuse names**: the hypertension ESPRIT (2024) is different from the older stroke trial of aspirin plus dipyridamole; STEP here is also not the semaglutide STEP programme. [Standard teaching]",
      ],
    },
  ],
  tables: [
    {
      heading: "The eight trials: question, result, change in practice",
      columns: ["Trial (year)", "Patients", "Question", "Key result", "Change in practice"],
      rows: [
        ["HOPE (2000)", "9,297; vascular disease or diabetes, 55 and over", "Ramipril 10 mg or placebo", "Events 14.0% against 17.8%; RR 0.78", "ACE inhibitor for high vascular risk"],
        ["ALLHAT (2002)", "33,357 high-risk; 55 and over", "Chlorthalidone, amlodipine or lisinopril", "Coronary events equal; heart failure least with chlorthalidone", "Thiazide-type diuretic is first-line; doxazosin is not"],
        ["HYVET (2008)", "3,845; 80 and over; systolic 160 or more", "Indapamide with or without perindopril, or placebo", "Death down 21%, heart failure down 64%; total stroke P = 0.06", "Treat the fit very old"],
        ["ACCOMPLISH (2008)", "11,506 high-risk", "Benazepril with amlodipine or with hydrochlorothiazide", "9.6% against 11.8%; HR 0.80", "ACE inhibitor plus amlodipine; start with one-pill pair"],
        ["SPRINT (2015)", "9,361; 50 and over; no diabetes or stroke", "Systolic under 120 or under 140", "HR 0.73; death HR 0.75", "Lower targets worldwide"],
        ["STEP (2021)", "8,511 Chinese; 60-80", "110 to under 130, or 130 to under 150", "3.5% against 4.6%; HR 0.74", "Under 130 is safe in older adults"],
        ["TIME (2022)", "21,104 UK", "Evening or morning dose", "HR 0.95; no difference", "Any time the patient remembers"],
        ["ESPRIT (2024)", "11,255 Chinese; diabetes and stroke included", "Under 120 or under 140", "9.7% against 11.1%; HR 0.88", "Low target extends to diabetes and stroke"],
      ],
    },
    {
      heading: "The target trials compared",
      columns: ["Trial", "Diabetes", "Previous stroke", "Targets compared (systolic)", "HR for events", "Main harm"],
      rows: [
        ["ACCORD BP 2010", "All", "Some", "Under 120, under 140", "0.88, not significant", "Hypokalaemia, creatinine rise"],
        ["SPRINT 2015", "None", "None", "Under 120, under 140", "0.73", "Hypotension, syncope, kidney injury"],
        ["STEP 2021", "Some", "None", "110 to under 130, 130 to under 150", "0.74", "Hypotension"],
        ["ESPRIT 2024", "Some", "Some", "Under 120, under 140", "0.88", "Syncope"],
        ["BPROAD 2024", "All", "Some", "Under 120, under 140", "0.79", "Hyperkalaemia, hypotension"],
        ["OPTIMAL-STROKE 2026", "Not a selection criterion", "All (ischaemic stroke or TIA)", "Under 120, under 140", "0.79", "Renal events, hyponatraemia"],
        ["OPTIMAL-DIABETES 2026", "All", "Not a selection criterion", "Under 120, under 140", "0.90, not significant", "Renal events"],
      ],
    },
    {
      heading: "Drugs that came out of the trials",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Chlorthalidone (ALLHAT, SHEP)", "12.5 mg orally each morning; maximum 25 mg", "Long term; review at 2-4 weeks", "Hypokalaemia, hyponatraemia, gout, raised glucose"],
        ["Indapamide SR (HYVET)", "1.5 mg orally each morning", "Long term; no useful gain from higher doses", "Hyponatraemia, especially in elderly women; sulfonamide allergy"],
        ["Amlodipine (ACCOMPLISH, TOPSPIN)", "5 mg orally once daily; maximum 10 mg", "Increase after 2-4 weeks", "Ankle oedema, flushing; start 2.5 mg in the frail"],
        ["Ramipril (HOPE)", "2.5 mg orally once daily; double every 1-2 weeks to 10 mg", "Long term", "Cough, hyperkalaemia, angioedema; contraindicated in pregnancy"],
        ["Perindopril (HYVET, TOPSPIN)", "4 mg orally once daily; maximum 8 mg; 2 mg in the very old", "Increase after 4 weeks", "As for ramipril"],
        ["Telmisartan (ONTARGET)", "40 mg orally once daily; maximum 80 mg", "Increase after 4 weeks", "Hyperkalaemia; contraindicated in pregnancy; never with an ACE inhibitor"],
        ["Spironolactone (PATHWAY-2)", "25 mg orally once daily; maximum 50 mg", "Potassium at 1 and 4 weeks", "Hyperkalaemia, gynaecomastia; avoid if potassium above 5.0"],
      ],
    },
    {
      heading: "Trial names and terms that are easily confused",
      columns: ["Pair", "First", "Second", "How to separate them"],
      rows: [
        ["SPRINT and ACCORD BP", "No diabetes; positive", "All diabetes; primary outcome neutral", "Same targets, different patients and power"],
        ["ALLHAT and ACCOMPLISH", "First single drug", "First combination", "Chlorthalidone in ALLHAT, hydrochlorothiazide in ACCOMPLISH"],
        ["HOPE and ONTARGET", "Ramipril or placebo", "Telmisartan, ramipril or both", "Both together harm the kidney"],
        ["SHEP and HYVET", "60 and over, isolated systolic", "80 and over, systolic 160 or more", "Chlorthalidone in SHEP, indapamide in HYVET"],
        ["Relative and absolute risk", "HR 0.75 = 25% fewer", "ARR 1% = NNT 100", "Always give both, with the time"],
      ],
    },
    {
      heading: "Safety checks when aiming for a lower target",
      columns: ["Check", "When", "Acceptable", "Act if"],
      rows: [
        ["Standing BP at 1 and 3 minutes", "Every visit", "Fall under 20/10 mmHg", "Larger fall or dizziness: step down"],
        ["Creatinine", "2-4 weeks after a change", "Rise up to 30%", "Above 30%: stop the ACE inhibitor or ARB and look for a cause"],
        ["Potassium", "2-4 weeks after a change", "3.5-5.0 mmol/L", "Above 5.5: stop spironolactone, repeat in days"],
        ["Sodium", "2-4 weeks after a thiazide-type drug", "135 mmol/L or more", "Below 130 or confused: stop the diuretic"],
        ["Home BP", "Before raising treatment", "Average under 135/85", "Clinic high but home normal: do not add drugs"],
      ],
    },
  ],
  redFlags: [
    "BP 180/120 mmHg or more **with** chest pain, breathlessness, confusion, visual loss or a neurological deficit: emergency admission.",
    "**Syncope or a fall with injury** in a patient on intensive treatment.",
    "**Potassium 6.0 mmol/L or more**, or ECG changes of hyperkalaemia, on an ACE inhibitor, ARB or spironolactone.",
    "**Creatinine rise of more than 30%**, or low urine output, after starting or increasing treatment.",
    "**Sodium below 125 mmol/L, or confusion**, on a thiazide-type diuretic.",
    "**Lip, tongue or throat swelling** on an ACE inhibitor: stop for life and treat as an airway emergency.",
    "**Pregnancy** discovered while on an ACE inhibitor or ARB: stop the same day, switch, and refer.",
  ],
  pearls: [
    "**ALLHAT = ALL equal for the heart attack**, but the diuretic wins on heart failure.",
    "**ACCOMPLISH = ACE inhibitor + Calcium-channel blocker** (the letters A and C).",
    "**SPRINT left out sugar and stroke**: no diabetes, no previous stroke.",
    "**HYVET 80-160-150**: age 80, entry systolic 160, target 150/80.",
    "**STEP is the easiest to copy**: ordinary clinic device, home readings, target under 130, age 60-80.",
    "**TIME: no time is better**. The best hour is the one the patient remembers.",
    "**ONTARGET: one, not both**. ACE inhibitor plus ARB harms the kidney.",
    "**Relative risk sells, absolute risk decides**: quote the NNT and the harm in the same breath.",
  ],
  mcqs: [
    {
      id: "cardiovascular-hypertension-landmark-trials-q1",
      stem: "In ALLHAT, which outcome was clearly more frequent with amlodipine than with chlorthalidone?",
      options: ["Fatal coronary disease or non-fatal infarction", "Death from any cause", "Heart failure", "Total stroke"],
      answer: 2,
      explanation:
        "Heart failure occurred in 10.2% on amlodipine and 7.7% on chlorthalidone (relative risk 1.38). The primary coronary outcome was equal in all arms, and all-cause death did not differ. The excess of stroke in ALLHAT was seen with lisinopril, not amlodipine.",
      difficulty: "moderate",
    },
    {
      id: "cardiovascular-hypertension-landmark-trials-q2",
      stem: "A 62-year-old man with hypertension and type 2 diabetes asks about a systolic target under 120 mmHg. Which trial excluded patients like him?",
      options: ["SPRINT", "BPROAD", "ACCORD BP", "ESPRIT"],
      answer: 0,
      explanation:
        "SPRINT excluded diabetes and previous stroke. BPROAD and ACCORD BP enrolled only people with type 2 diabetes, and ESPRIT included many. The evidence for a low target in diabetes therefore comes mainly from BPROAD and ESPRIT, not SPRINT.",
      difficulty: "easy",
    },
    {
      id: "cardiovascular-hypertension-landmark-trials-q3",
      stem: "An 84-year-old independent woman has a confirmed systolic BP of 170 mmHg. Which statement about HYVET is correct?",
      options: [
        "It showed a significant fall in total stroke but no effect on death",
        "It showed fewer deaths and less heart failure with indapamide-based treatment",
        "It aimed for a systolic BP under 120 mmHg",
        "It enrolled mainly frail nursing-home residents",
      ],
      answer: 1,
      explanation:
        "HYVET cut all-cause death by 21% and heart failure by 64% using indapamide SR with perindopril if needed. Total stroke fell by 30% but P was 0.06. The target was 150/80 mmHg, and participants were relatively fit, so results do not transfer directly to nursing-home residents.",
      difficulty: "moderate",
    },
    {
      id: "cardiovascular-hypertension-landmark-trials-q4",
      stem: "In ACCOMPLISH, events occurred in 9.6% on benazepril-amlodipine and 11.8% on benazepril-hydrochlorothiazide over about 3 years. The number needed to treat is closest to:",
      options: ["20", "120", "220", "45"],
      answer: 3,
      explanation:
        "The absolute risk reduction is 11.8 minus 9.6, which is 2.2%. The number needed to treat is 100 divided by 2.2, about 45 over 3 years. The figure of 20 confuses the 20% relative reduction with the absolute one, and 220 is a decimal-place error.",
      difficulty: "hard",
    },
    {
      id: "cardiovascular-hypertension-landmark-trials-q5",
      stem: "A patient has read that BP tablets must be taken at bedtime to prevent heart attacks. The best evidence-based reply is:",
      options: [
        "Move all tablets to bedtime because TIME showed fewer events",
        "Split every tablet into morning and night doses",
        "Take them at whatever time you will reliably remember, because TIME found no difference",
        "Take them only in the morning because evening dosing raised the stroke rate",
      ],
      answer: 2,
      explanation:
        "TIME (21,104 patients) found no difference between evening and morning dosing (HR 0.95, 0.83-1.10), and BedMed agreed. Evening dosing was neither better nor harmful for stroke. Splitting doses adds tablets and lowers adherence without outcome benefit.",
      difficulty: "easy",
    },
  ],
  theory: [
    {
      id: "cardiovascular-hypertension-landmark-trials-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "Discuss the landmark trials that decide (a) the choice of first drug and combination, and (b) the blood pressure target in hypertension. How do they change your management of a 68-year-old Indian man with BP 164/92 mmHg?",
      openingLines: [
        "Landmark hypertension trials are randomised outcome trials that settled which drug to start, which pair to use, how low to go and in whom.",
        "Together they show that lowering BP matters more than the class, that ACE inhibitor or ARB plus amlodipine is a strong first pair, and that a systolic BP of 120-130 mmHg prevents more events if tolerated.",
      ],
      answer: [
        {
          heading: "Choice of first drug",
          points: [
            "ALLHAT 2002 (33,357): chlorthalidone, amlodipine and lisinopril equal for coronary events; more heart failure with amlodipine, more stroke and heart failure with lisinopril; doxazosin arm stopped.",
            "HOPE 2000: ramipril 10 mg, events 14.0% against 17.8% in high vascular risk.",
            "LIFE: losartan cut stroke by 25% against atenolol in LVH, so beta-blockers are not first choice without another indication.",
          ],
        },
        {
          heading: "Choice of combination",
          points: [
            "ACCOMPLISH 2008: ACE inhibitor plus amlodipine better than with hydrochlorothiazide, HR 0.80.",
            "TOPSPIN 2025 (India): three single-pill pairs equal for 24-hour BP.",
            "ONTARGET: never combine an ACE inhibitor with an ARB.",
          ],
        },
        {
          heading: "Target",
          points: [
            "SPRINT: under 120 against under 140, HR 0.73, more syncope and kidney injury; no diabetes or stroke.",
            "STEP (60-80 years): under 130, HR 0.74. ESPRIT: HR 0.88 including diabetes and stroke.",
            "HYVET: treat the fit over 80. ACCORD and OPTIMAL-DIABETES were neutral; BPROAD positive.",
          ],
        },
        {
          heading: "Applying this to the patient",
          points: [
            "Confirm with home BP; check standing BP, creatinine, potassium, glucose, lipids, urine albumin and ECG.",
            "Salt restriction, weight, tobacco stopped; start telmisartan 40 mg plus amlodipine 5 mg in one pill, at any fixed time (TIME trial).",
            "Review at 2-4 weeks; add chlorthalidone 12.5 mg if needed.",
            "First goal under 140/90, then systolic 120-129 if tolerated, since he fits the STEP age group.",
          ],
        },
        {
          heading: "Limits and follow-up",
          points: [
            "Trials used careful BP measurement and fitter patients; do not chase a casual reading.",
            "Repeat electrolytes at 2-4 weeks; monthly visits until controlled; NP-NCD refill close to home.",
          ],
        },
      ],
      mustDraw: ["Table: trial, patients, question, result, change in practice", "Flow from confirmed BP to single-pill pair to target"],
      markSplit: [
        { part: "First drug trials", marks: 2.5 },
        { part: "Combination trials", marks: 1.5 },
        { part: "Target trials", marks: 3 },
        { part: "Application to the patient", marks: 2 },
        { part: "Limits and follow-up", marks: 1 },
      ],
      keywords: ["ALLHAT", "ACCOMPLISH", "SPRINT", "STEP", "HYVET", "ESPRIT", "TIME", "single-pill combination", "NNT"],
    },
    {
      id: "cardiovascular-hypertension-landmark-trials-t2",
      paper: "I",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Compare the SPRINT and STEP trials and state how each influences the BP target in older adults.",
      openingLines: [
        "SPRINT (2015) and STEP (2021) both tested a lower systolic target, but in different patients and with different BP measurement.",
        "Both showed about a quarter fewer cardiovascular events at the cost of more hypotension.",
      ],
      answer: [
        {
          heading: "Patients and targets",
          points: [
            "SPRINT: 9,361 US adults aged 50 and over at raised risk, no diabetes or stroke; under 120 against under 140.",
            "STEP: 8,511 Chinese adults aged 60-80, no previous stroke, diabetes allowed; 110 to under 130 against 130 to under 150.",
          ],
        },
        {
          heading: "Results",
          points: [
            "SPRINT: HR 0.73; all-cause death HR 0.75.",
            "STEP: 3.5% against 4.6%, HR 0.74; no significant fall in all-cause death.",
          ],
        },
        {
          heading: "Harms and measurement",
          points: [
            "SPRINT: more syncope, electrolyte disturbance and kidney injury; automated, often unattended readings.",
            "STEP: more hypotension only; ordinary office device with home monitoring.",
          ],
        },
        {
          heading: "Practice",
          points: [
            "Aim for systolic under 130 in fit older adults, and 120-129 if tolerated (ESC 2024); check standing BP; relax the target in frailty.",
          ],
        },
      ],
      mustDraw: ["Two-column comparison table of SPRINT and STEP"],
      markSplit: [
        { part: "Patients and targets", marks: 1.5 },
        { part: "Results", marks: 1.5 },
        { part: "Harms and measurement", marks: 1 },
        { part: "Practice", marks: 1 },
      ],
      keywords: ["SPRINT", "STEP", "under 120", "under 130", "unattended", "home BP", "hypotension"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Braunwald's Heart Disease, 12th edition, 2022",
    "ALLHAT Collaborative Research Group, JAMA, 2002;288:2981-2997",
    "SPRINT Research Group, New England Journal of Medicine, 2015, and final report, 2021",
    "Zhang W et al., STEP trial, New England Journal of Medicine, 2021;385:1268-1279; Liu J et al., ESPRIT trial, Lancet, 2024;404:245-255",
    "Jamerson K et al., ACCOMPLISH, New England Journal of Medicine, 2008;359:2417-2428; Beckett NS et al., HYVET, New England Journal of Medicine, 2008;358:1887-1898",
    "ESC Guidelines for the management of elevated blood pressure and hypertension, 2024",
    "AHA/ACC Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults, 2025",
  ],
});

topics.push({
  id: "cardiovascular-heart-failure-landmark-trials",
  title: "Landmark Heart Failure Trials",
  frequency: "common",
  oneLiner:
    "The landmark heart failure trials built the **four foundational drugs of HFrEF** one at a time - **ACE inhibitor (CONSENSUS), beta-blocker (MERIT-HF), mineralocorticoid antagonist (RALES), then ARNI (PARADIGM-HF) and SGLT2 inhibitor (DAPA-HF)** - gave preserved ejection fraction its first effective drugs (**EMPEROR-Preserved, FINEARTS-HF**), and showed that **starting and raising them fast saves lives (STRONG-HF)**.",
  keywords: [
    "CONSENSUS", "SOLVD", "MERIT-HF", "CIBIS-II", "COPERNICUS", "RALES", "EMPHASIS-HF", "PARADIGM-HF", "PARAGON-HF", "DAPA-HF", "EMPEROR-Reduced",
    "EMPEROR-Preserved", "DELIVER", "FINEARTS-HF", "TOPCAT", "SPIRIT-HF", "STRONG-HF", "DIGIT-HF", "four pillars", "foundational medical therapy",
  ],
  sections: [
    {
      heading: "Definition and Indian burden: why the trials matter here",
      points: [
        "**Heart failure trials are read by ejection fraction.** What works at a low LVEF may not work at a normal one, so always state the LVEF of the patients enrolled. [Standard teaching]",
        "**ESC 2026** uses two classes: **HFrEF (LVEF under 50%)** and **HFpEF (50% or more)**. The older trials used 40% or 35%, and the 41-49% group was called mildly reduced. [ESC 2026]",
        "**India**: the National Heart Failure Registry followed 10,851 patients; mean age was **59.9 years** and **ischaemic heart disease caused 72%**. [NHFR 2022]",
        "**90-day mortality was 14.2%**, about 1 in 7. [NHFR 2022]",
        "Only **47.5% of eligible Indian patients** received guideline-directed drugs, so the biggest gain now is **using what the trials already proved**. [NHFR 2022]",
        "Diagnosis and the titration ladder are in the Heart Failure and Chronic HF Optimisation topics; this topic explains why each drug is there.",
      ],
    },
    {
      heading: "How to read a heart failure trial",
      points: [
        "The usual primary outcome is **cardiovascular death or heart failure hospitalisation**. Ask which half drove the result. [Standard teaching]",
        "**Background therapy matters**: each new drug was added to the older ones, so the benefits add up; they do not replace each other. [Standard teaching]",
        "**NNT = 100 divided by the absolute difference in percent.** PARADIGM-HF: 26.5 minus 21.8 = 4.7%, **NNT 21 over about 27 months**. [PARADIGM-HF 2014]",
        "**Run-in phases** remove people who cannot tolerate the drug. PARADIGM-HF had one, so expect more hypotension in the clinic than in the paper. [Standard teaching]",
        "**Total (recurrent) events** are counted in newer trials such as FINEARTS-HF, giving a **rate ratio** rather than a hazard ratio. [Standard teaching]",
        "**An open-label trial** such as STRONG-HF can be biased for hospitalisation, less so for death. [Standard teaching]",
      ],
    },
    {
      heading: "Mechanism: why each drug works",
      points: [
        "Low output switches on the **renin-angiotensin-aldosterone and sympathetic systems**. In the short term they hold the BP up; in the long term they cause salt retention, fibrosis and remodelling. [Standard teaching]",
        "**ACE inhibitors and ARBs** lower afterload and block angiotensin-driven remodelling. [Standard teaching]",
        "**Beta-blockers** protect the myocyte from catecholamines, slow the rate and prevent **sudden arrhythmic death**. LVEF rises over months, after a possible early dip. [Standard teaching]",
        "**Aldosterone escapes ACE inhibition** within weeks to months. An MRA blocks what escapes, reducing fibrosis and potassium loss. [Standard teaching]",
        "**Neprilysin breaks down natriuretic peptides.** Sacubitril preserves them, but also raises bradykinin and angiotensin II. So it is paired with an ARB and **never with an ACE inhibitor (angioedema)**. [Standard teaching]",
        "**SGLT2 inhibitors** cause sodium and glucose loss in urine, lower intraglomerular pressure and improve cardiac energy use. They work **with or without diabetes**. [Standard teaching]",
        "**HFpEF** is driven by obesity, hypertension, stiffness, inflammation and fibrosis more than by adrenergic drive, which may explain why beta-blockers and ACE inhibitors failed there. [Standard teaching]",
      ],
    },
    {
      heading: "Classification: the trials by drug, LVEF and time",
      points: [
        "**ACE inhibitor**: CONSENSUS (1987, NYHA IV), then SOLVD (milder disease). [Standard teaching]",
        "**Beta-blocker**: CIBIS-II (bisoprolol), **MERIT-HF** (metoprolol succinate) and COPERNICUS (carvedilol in severe disease). [Standard teaching]",
        "**MRA**: **RALES** (severe HFrEF), EMPHASIS-HF (mild HFrEF), TOPCAT and SPIRIT-HF (HFpEF, spironolactone), **FINEARTS-HF** (LVEF 40% or more, finerenone). [Standard teaching]",
        "**ARNI**: **PARADIGM-HF** (HFrEF, positive) and PARAGON-HF (HFpEF, just missed). [Standard teaching]",
        "**SGLT2 inhibitor**: **DAPA-HF** and EMPEROR-Reduced (40% or less), **EMPEROR-Preserved** and DELIVER (above 40%). [Standard teaching]",
        "**Strategy rather than drug**: **STRONG-HF** (rapid titration) and DAPA ACT HF (start in hospital). [Standard teaching]",
        "**Selected patients**: SHIFT (ivabradine), VICTORIA (vericiguat), A-HeFT (hydralazine-nitrate) and DIGIT-HF (digitoxin). [Standard teaching]",
      ],
    },
    {
      heading: "CONSENSUS (1987): the ACE inhibitor",
      points: [
        "**Question**: does **enalapril** prolong life in **NYHA class IV** heart failure? [CONSENSUS 1987]",
        "**Patients**: only 253; 127 on enalapril and 126 on placebo. [CONSENSUS 1987]",
        "**Result**: 6-month mortality **26% against 44%**, a 40% relative reduction; still 31% lower at one year. [CONSENSUS 1987]",
        "**NNT about 6 for 6 months**, one of the largest effects in cardiology, because these patients were so ill. [CONSENSUS 1987]",
        "**How it worked**: fewer deaths from progressive pump failure; **sudden death was unchanged**, which left the gap that beta-blockers later filled. [CONSENSUS 1987]",
        "**Price**: more symptomatic hypotension, so **start at 2.5 mg** when the patient is on a high diuretic dose. [Standard teaching]",
        "**Change**: heart failure moved from symptom relief to **survival-prolonging neurohormonal therapy**. SOLVD extended this to milder disease. [Standard teaching]",
      ],
    },
    {
      heading: "MERIT-HF (1999): the beta-blocker",
      points: [
        "**Question**: can a beta-blocker, once forbidden in heart failure, **reduce death** in stable patients with LVEF 40% or less? [Standard teaching]",
        "**Drug**: **metoprolol CR/XL (succinate)**, 12.5 mg daily in NYHA III-IV or 25 mg in NYHA II, doubled over 8 weeks to a target of **200 mg once daily**. [MERIT-HF 1999]",
        "**Result (3,991 patients)**: mortality **7.2% against 11.0% per patient-year, relative risk 0.66**. [MERIT-HF 1999]",
        "**Sudden death** fell by 41% (relative risk 0.59). [MERIT-HF 1999]",
        "**Change**: beta-blockers became compulsory in stable HFrEF. CIBIS-II with bisoprolol and COPERNICUS with carvedilol gave reductions of similar size. [Standard teaching]",
        "**Only trial-proven beta-blockers count**: **metoprolol succinate, bisoprolol, carvedilol** (and nebivolol in the elderly). Metoprolol tartrate and atenolol are not substitutes. [Standard teaching]",
        "**Start when dry and stable**, not in acute pulmonary oedema. In a patient already on one, continue it unless there is shock or marked bradycardia. [Standard teaching]",
      ],
    },
    {
      heading: "RALES (1999): the mineralocorticoid antagonist",
      points: [
        "**Question**: does low-dose **spironolactone 25 mg** add to an ACE inhibitor and loop diuretic in severe HFrEF (LVEF 35% or less)? [RALES 1999]",
        "**Result (1,663 patients)**: death **35% against 46%, relative risk 0.70**, NNT 9 over about 2 years. [RALES 1999]",
        "**Side effects**: gynaecomastia or breast pain in **10% of men against 1%**; serious hyperkalaemia was rare under trial monitoring. [RALES 1999]",
        "**The Ontario lesson**: after publication, spironolactone prescribing rose about fivefold and **hyperkalaemia admissions more than doubled** (1.2 to 2.8 per 1,000). [Ontario study 2006]",
        "**Why**: real patients were older, with worse kidneys and less monitoring. **The potassium check is part of the prescription.** [Standard teaching]",
        "**EMPHASIS-HF** later extended the class to mild symptoms using eplerenone, which causes much less gynaecomastia. [Standard teaching]",
        "**Change**: an MRA is the third foundational drug, and in India the cheapest. [Standard teaching]",
      ],
    },
    {
      heading: "PARADIGM-HF (2014): the ARNI",
      points: [
        "**Question**: is **sacubitril/valsartan** better than **enalapril 10 mg twice daily**, the established treatment? [PARADIGM-HF 2014]",
        "**Result (8,442 patients)**: cardiovascular death or heart failure hospitalisation **21.8% against 26.5%, HR 0.80**. [PARADIGM-HF 2014]",
        "**Death** also fell: cardiovascular 13.3% against 16.5%; **all-cause 17.0% against 19.8%, HR 0.84**. [PARADIGM-HF 2014]",
        "**Harms**: more symptomatic hypotension; less cough and less renal impairment than enalapril. [Standard teaching]",
        "**Rule from the design**: stop the ACE inhibitor and **wait 36 hours** before the first dose. No washout is needed from an ARB. [Standard teaching]",
        "**Change**: ARNI is preferred to an ACE inhibitor in HFrEF where affordable. Generic versions are now sold in India. [Standard teaching]",
        "**PARAGON-HF** in preserved LVEF just missed significance (12.8 against 14.6 events per 100 patient-years). [PARAGON-HF 2019]",
      ],
    },
    {
      heading: "DAPA-HF (2019) and EMPEROR-Reduced (2020): the SGLT2 inhibitor in HFrEF",
      points: [
        "**Question**: does **dapagliflozin 10 mg** help HFrEF (LVEF 40% or less) **even without diabetes**? [DAPA-HF 2019]",
        "**Result (4,744 patients)**: worsening heart failure or cardiovascular death **16.3% against 21.2%, HR 0.74**, NNT about 21. [DAPA-HF 2019]",
        "**Cardiovascular death** 9.6% against 11.5% (HR 0.82); all-cause death 11.6% against 13.9% (HR 0.83). [DAPA-HF 2019]",
        "**The benefit was the same with and without diabetes**; more than half of the patients had no diabetes. [Standard teaching]",
        "**EMPEROR-Reduced** confirmed it with empagliflozin 10 mg: 19.4% against 24.7% in 3,730 patients. [EMPEROR-Reduced 2020]",
        "**Why it is easy to use**: one dose, no titration, little effect on BP, and it lowers the risk of hyperkalaemia. [Standard teaching]",
        "**Change**: the fourth foundational drug, and often the **first to start** when BP is low. [Standard teaching]",
      ],
    },
    {
      heading: "EMPEROR-Preserved (2021) and DELIVER (2022): first success in preserved LVEF",
      points: [
        "**Question**: does **empagliflozin 10 mg** help when LVEF is **above 40%**? [EMPEROR-Preserved 2021]",
        "**Result (5,988 patients)**: **13.8% against 17.1%, HR 0.79** over 26 months, NNT about 31. [EMPEROR-Preserved 2021]",
        "**Driven by hospitalisation**: total admissions 407 against 541. **Death was not reduced.** [EMPEROR-Preserved 2021]",
        "**Side effects**: more uncomplicated genital and urinary infections and hypotension. [EMPEROR-Preserved 2021]",
        "**DELIVER** (dapagliflozin, 6,263 patients, above 40%): **16.4% against 19.5%, HR 0.82**. [DELIVER 2022]",
        "**Change**: SGLT2 inhibitors are recommended **across the whole range of LVEF**, so treatment can begin before the echo is repeated or refined. [ESC 2026]",
      ],
    },
    {
      heading: "FINEARTS-HF (2024), TOPCAT and SPIRIT-HF: MRA at LVEF 40% and above",
      points: [
        "**FINEARTS-HF question**: does **finerenone**, a non-steroidal MRA, help at LVEF **40% or more**? [FINEARTS-HF 2024]",
        "**Result (6,001 patients, 32 months)**: cardiovascular death plus total worsening events **rate ratio 0.84**, mainly fewer heart failure events. [FINEARTS-HF 2024]",
        "**Hyperkalaemia**: potassium above 5.5 mmol/L in **14.6% against 7.1%**. [FINEARTS-HF 2024]",
        "**Trial dose**: eGFR 60 or less, start 10 mg and rise to 20 mg; eGFR above 60, start 20 mg and rise to 40 mg. Increase only if potassium is under 5.0. [FINEARTS-HF protocol]",
        "**TOPCAT (spironolactone)** was neutral overall. In the **Americas HR was 0.82**, but in Russia and Georgia 1.10, with doubts about whether patients there had the disease or took the drug. [TOPCAT analyses]",
        "**SPIRIT-HF (2026, spironolactone)** showed no benefit and more hyperkalaemia and hypotension, but enrolled only 730 patients, under half of its plan. [SPIRIT-HF 2026]",
        "**Change**: ESC 2026 makes an MRA foundational at every LVEF. The strongest evidence above 40% is for finerenone. [ESC 2026]",
      ],
    },
    {
      heading: "STRONG-HF (2022) and in-hospital starts: how fast?",
      points: [
        "**Question**: after an acute admission, is **rapid titration with close follow-up** better than usual care? [STRONG-HF 2022]",
        "**Strategy**: about half the target doses before discharge, **full doses by 2 weeks after discharge**, and four visits in 2 months. [STRONG-HF 2022]",
        "**Visits** at about 1, 2, 3 and 6 weeks, each with examination, BP, pulse, potassium, creatinine and NT-proBNP. [Standard teaching]",
        "**Result (1,078 patients)**: death or heart failure readmission at 180 days **15.2% against 23.3%**, NNT about 12. Stopped early. [STRONG-HF 2022]",
        "**Safety**: more minor adverse events (41% against 29%), but serious events were equal (16% against 17%). [STRONG-HF 2022]",
        "**DAPA ACT HF-TIMI 68**: starting dapagliflozin in hospital was not significant alone (10.9% against 12.7%), but **pooled SGLT2 trials showed fewer early deaths (HR 0.57)**. [DAPA ACT HF 2025]",
        "**Change**: discharge is the start of titration, not the end of treatment. SGLT2 inhibitor was not part of the original STRONG-HF drug set; add it as well. [Standard teaching]",
      ],
    },
    {
      heading: "Turning trials into a prescription: OPD and ward",
      points: [
        "**HFrEF**: give all four classes at low dose within days to weeks, then raise them. **Four low doses beat one full dose.** [Standard teaching]",
        "**Typical start**: ramipril 2.5 mg or sacubitril/valsartan 24/26-49/51 mg twice daily; bisoprolol 1.25 mg or metoprolol succinate 12.5-25 mg; spironolactone 12.5-25 mg; dapagliflozin 10 mg. [Standard teaching]",
        "**Loop diuretic** treats congestion only. It has no mortality trial, so use the lowest dose that keeps the patient dry. [Standard teaching]",
        "**On the ward**: decongest, continue tested drugs unless there is shock, add the missing classes before discharge, and book the first visit within 7 days. [Standard teaching]",
        "**Low BP without symptoms is not a reason to stop.** First reduce the diuretic if dry, then remove nitrates, calcium-channel blockers and alpha-blockers. [Standard teaching]",
        "**HFpEF**: SGLT2 inhibitor plus MRA, control BP, treat obesity and atrial fibrillation; diuretic for congestion. [ESC 2026]",
        "**Checks**: potassium and creatinine at 1-2 weeks and after every dose increase of an ACE inhibitor, ARNI or MRA. [Standard teaching]",
      ],
    },
    {
      heading: "Special groups and what the trials leave out",
      points: [
        "**CKD**: SGLT2 inhibitors can start down to an eGFR of about 20. Avoid starting an MRA if potassium is above 5.0 mmol/L or eGFR is below 30 (finerenone below 25). [Standard teaching]",
        "**Pregnancy**: ACE inhibitor, ARB, ARNI, MRA and SGLT2 inhibitor are all contraindicated. Use hydralazine, nitrate, a beta-blocker and a cautious diuretic. [Standard teaching]",
        "**Type 1 diabetes or past ketoacidosis**: avoid SGLT2 inhibitors. Stop them 3 days before major surgery and during severe illness. [Standard teaching]",
        "**Elderly and frail**: under-represented in trials. Start low, change one drug at a time and check standing BP. [Standard teaching]",
        "**Rheumatic valve disease, common in India**, was excluded from nearly all these trials. The valve needs repair or replacement, not just four drugs. [Standard teaching]",
        "**Younger Indian patients with ischaemic disease**: look for revascularisation and add statin and antiplatelet therapy. [Standard teaching]",
        "**Cost**: enalapril or ramipril, metoprolol succinate, spironolactone and generic dapagliflozin make an affordable four-drug set. [Standard teaching]",
      ],
    },
    {
      heading: "Follow-up, referral and prognosis",
      points: [
        "**First visit within 7 days of discharge**, then every 1-2 weeks until doses are stable, then every 3 months. [Standard teaching]",
        "**Repeat the echo after 3 months** of full treatment. LVEF 35% or less then means referral for **ICD, and CRT if LBBB with a wide QRS**. [Standard teaching]",
        "**If LVEF recovers, do not stop the drugs.** In TRED-HF about 4 in 10 relapsed within 6 months of withdrawal. [Standard teaching]",
        "**Refer** for NYHA III-IV symptoms on treatment, repeated admissions, systolic BP under 90, rising creatinine, or intolerance of two or more classes. [Standard teaching]",
        "**Prognosis**: about 1 in 7 Indian patients in the national registry died within 90 days, so the early weeks matter most. [NHFR 2022]",
        "**Prevention**: BP control, treatment of diabetes and early reperfusion of infarction prevent most cases. NP-NCD screening is the entry point. [Standard teaching]",
      ],
    },
    {
      heading: "Latest updates and exam angle",
      points: [
        "**ESC 2026**: two LVEF classes, **'foundational medical therapy'**, SGLT2 inhibitor and MRA at every LVEF, and stages A to D. [ESC 2026]",
        "**ESC 2026**: semaglutide or tirzepatide **should be considered (class IIa)** in preserved LVEF with obesity. [ESC 2026]",
        "**DIGIT-HF (2025)**: digitoxin in advanced HFrEF, **39.5% against 44.1%, HR 0.82**. This does not transfer to digoxin. [DIGIT-HF 2025]",
        "**DECISION (2026)**: low-dose digoxin in 1,001 patients with LVEF 50% or less did not significantly reduce events. [DECISION 2026]",
        "**VICTOR (2025)** tested vericiguat in stable patients without recent worsening. Its place remains after a recent worsening event. [Standard teaching]",
        "**Write the story in order**: ACE inhibitor 1987, beta-blocker and MRA 1999, ARNI 2014, SGLT2 inhibitor 2019, preserved LVEF 2021, strategy 2022, finerenone 2024. [Standard teaching]",
        "**Common mistakes**: saying EMPEROR-Preserved reduced death, naming metoprolol tartrate for MERIT-HF, giving an ARNI with an ACE inhibitor, and quoting FINEARTS-HF for HFrEF. [Standard teaching]",
      ],
    },
  ],
  tables: [
    {
      heading: "The eight trials: question, result, change in practice",
      columns: ["Trial (year)", "Patients", "Compared", "Key result", "Change in practice"],
      rows: [
        ["CONSENSUS (1987)", "253; NYHA IV", "Enalapril or placebo", "6-month death 26% against 44%", "ACE inhibitor prolongs life"],
        ["MERIT-HF (1999)", "3,991; LVEF 40% or less", "Metoprolol succinate or placebo", "Death RR 0.66; sudden death RR 0.59", "Beta-blocker in all stable HFrEF"],
        ["RALES (1999)", "1,663; LVEF 35% or less, severe", "Spironolactone 25 mg or placebo", "Death 35% against 46%; RR 0.70", "MRA added; monitor potassium"],
        ["PARADIGM-HF (2014)", "8,442; HFrEF", "Sacubitril/valsartan or enalapril", "21.8% against 26.5%; HR 0.80", "ARNI preferred to ACE inhibitor"],
        ["DAPA-HF (2019)", "4,744; LVEF 40% or less", "Dapagliflozin 10 mg or placebo", "16.3% against 21.2%; HR 0.74", "SGLT2 inhibitor with or without diabetes"],
        ["EMPEROR-Preserved (2021)", "5,988; LVEF above 40%", "Empagliflozin 10 mg or placebo", "13.8% against 17.1%; HR 0.79", "First proven drug in preserved LVEF"],
        ["STRONG-HF (2022)", "1,078; after acute admission", "Rapid titration or usual care", "15.2% against 23.3% at 180 days", "Full doses by 2 weeks, close visits"],
        ["FINEARTS-HF (2024)", "6,001; LVEF 40% or more", "Finerenone or placebo", "Rate ratio 0.84", "MRA benefit extends to higher LVEF"],
      ],
    },
    {
      heading: "Foundational drugs with trial-tested doses",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Enalapril (CONSENSUS)", "2.5 mg orally twice daily; target 10-20 mg twice daily", "Double every 2 weeks", "Cough, hypotension, hyperkalaemia; angioedema, pregnancy"],
        ["Sacubitril/valsartan (PARADIGM-HF)", "24/26 or 49/51 mg orally twice daily; target 97/103 mg twice daily", "Double every 2-4 weeks; 36-hour gap after an ACE inhibitor", "Hypotension, hyperkalaemia; past angioedema, pregnancy"],
        ["Metoprolol succinate (MERIT-HF)", "12.5-25 mg orally once daily; target 200 mg", "Double every 2 weeks when dry", "Bradycardia, fatigue; severe asthma, heart block"],
        ["Bisoprolol (CIBIS-II)", "1.25 mg orally once daily; target 10 mg", "Increase every 2 weeks", "As above"],
        ["Carvedilol (COPERNICUS)", "3.125 mg orally twice daily; target 25 mg twice daily", "Double every 2 weeks; with food", "As above, more postural hypotension"],
        ["Spironolactone (RALES)", "12.5-25 mg orally once daily; target 25-50 mg", "Potassium at 1 and 4 weeks", "Hyperkalaemia, gynaecomastia; potassium above 5.0, eGFR below 30"],
        ["Finerenone (FINEARTS-HF)", "10 mg or 20 mg orally once daily by eGFR; maximum 20 mg or 40 mg", "Increase after 4 weeks if potassium under 5.0", "Hyperkalaemia; not started if eGFR below 25; strong CYP3A4 inhibitors"],
        ["Dapagliflozin or empagliflozin", "10 mg orally once daily", "No titration", "Genital thrush, ketoacidosis; type 1 diabetes"],
      ],
    },
    {
      heading: "Does the drug work at this ejection fraction?",
      columns: ["Class", "LVEF 40% or less", "LVEF above 40%", "Deciding trials"],
      rows: [
        ["ACE inhibitor or ARB", "Yes, reduces death", "No clear outcome benefit in preserved LVEF", "CONSENSUS, SOLVD"],
        ["ARNI", "Yes, better than enalapril", "Possible gain just above 40-50%", "PARADIGM-HF, PARAGON-HF"],
        ["Beta-blocker", "Yes, reduces death", "Only for another reason (AF, angina)", "MERIT-HF, CIBIS-II, COPERNICUS"],
        ["Steroidal MRA", "Yes, reduces death", "Uncertain", "RALES, EMPHASIS-HF; TOPCAT, SPIRIT-HF"],
        ["Finerenone", "Not established by FINEARTS-HF", "Yes, fewer worsening events", "FINEARTS-HF"],
        ["SGLT2 inhibitor", "Yes", "Yes, mainly fewer admissions", "DAPA-HF, EMPEROR-Reduced; EMPEROR-Preserved, DELIVER"],
      ],
    },
    {
      heading: "Trials that are easily confused",
      columns: ["Pair", "First", "Second"],
      rows: [
        ["DAPA-HF and DELIVER", "Dapagliflozin, LVEF 40% or less", "Dapagliflozin, LVEF above 40%"],
        ["EMPEROR-Reduced and EMPEROR-Preserved", "Empagliflozin, LVEF 40% or less", "Empagliflozin, LVEF above 40%"],
        ["PARADIGM-HF and PARAGON-HF", "ARNI or enalapril, reduced LVEF, positive", "ARNI or valsartan, preserved LVEF, just missed"],
        ["RALES and TOPCAT", "Spironolactone, reduced LVEF, positive", "Spironolactone, preserved LVEF, neutral"],
        ["DIGIT-HF and DECISION", "Digitoxin, positive", "Digoxin, not significant"],
      ],
    },
    {
      heading: "Safety limits when using trial doses",
      columns: ["Test", "Continue", "Reduce or recheck", "Stop and seek advice"],
      rows: [
        ["Potassium (ACE inhibitor, ARNI, MRA)", "5.0 mmol/L or less", "5.1-5.9 mmol/L: do not increase; above 5.5, halve the MRA", "6.0 mmol/L or more"],
        ["Creatinine", "Rise up to 30%", "30-50%: review diuretic and NSAIDs", "Rise over 100% or eGFR below 20"],
        ["Systolic BP", "90 mmHg or more without symptoms", "Dizzy: cut the diuretic if dry", "Under 90 with poor perfusion"],
        ["Heart rate", "50-70 per minute", "Below 50: halve the beta-blocker", "Heart block or syncope"],
      ],
    },
  ],
  redFlags: [
    "**Breathlessness at rest, pink frothy sputum or SpO2 below 90%**: acute pulmonary oedema, admit.",
    "**Systolic BP under 90 with cold limbs, confusion or low urine output**: cardiogenic shock.",
    "**Potassium 6.0 mmol/L or more**, or a broad QRS, on an ACE inhibitor, ARNI or MRA.",
    "**Swelling of lips, tongue or throat** on an ACE inhibitor or ARNI: stop for life.",
    "**Syncope, sustained palpitations or an ICD shock** in HFrEF.",
    "**Vomiting, abdominal pain and deep breathing on an SGLT2 inhibitor**: ketoacidosis, even with normal glucose.",
    "**Weight gain above 2 kg in 3 days** with worsening symptoms: same-day review.",
  ],
  pearls: [
    "**Order of discovery**: ACE inhibitor 1987, beta-blocker and MRA 1999, ARNI 2014, SGLT2 inhibitor 2019.",
    "**CONSENSUS spared pump failure; MERIT-HF spared sudden death.** That is why both drugs are needed.",
    "**RALES is 30**: 30% fewer deaths, and its misuse taught us to check potassium.",
    "**Reduced: four drugs. Preserved: two drugs** (SGLT2 inhibitor and MRA), ESC 2026.",
    "**EMPEROR-Preserved keeps people out of hospital**; it did not reduce death.",
    "**36 hours** between an ACE inhibitor and an ARNI; none from an ARB.",
    "**STRONG-HF: half before discharge, full by 2 weeks.**",
    "**No loop diuretic has a mortality trial**: it treats congestion, not prognosis.",
  ],
  mcqs: [
    {
      id: "cardiovascular-heart-failure-landmark-trials-q1",
      stem: "Which finding is correct for EMPEROR-Preserved?",
      options: [
        "Empagliflozin reduced all-cause death by about 20%",
        "Only patients with type 2 diabetes were enrolled",
        "Benefit came mainly from fewer heart failure hospitalisations",
        "Patients had LVEF of 40% or less",
      ],
      answer: 2,
      explanation:
        "EMPEROR-Preserved (LVEF above 40%, with or without diabetes) cut the composite from 17.1% to 13.8% (HR 0.79), driven by fewer heart failure admissions. Neither cardiovascular nor all-cause death fell significantly. LVEF of 40% or less was the EMPEROR-Reduced population.",
      difficulty: "moderate",
    },
    {
      id: "cardiovascular-heart-failure-landmark-trials-q2",
      stem: "A man with HFrEF on ramipril is to change to sacubitril/valsartan. What must be done, and why?",
      options: [
        "Stop ramipril for 36 hours first, to avoid angioedema",
        "Give both for one week, to avoid rebound hypertension",
        "Stop the beta-blocker for 36 hours, to avoid bradycardia",
        "Switch at the next dose, because no interval is needed",
      ],
      answer: 0,
      explanation:
        "Neprilysin and ACE both break down bradykinin. Blocking them together can cause angioedema, so a 36-hour gap is required after an ACE inhibitor. No gap is needed after an ARB. The beta-blocker is continued, and overlapping the two drugs is dangerous.",
      difficulty: "easy",
    },
    {
      id: "cardiovascular-heart-failure-landmark-trials-q3",
      stem: "After RALES was published, hospital admissions for hyperkalaemia rose in routine practice. The best explanation is:",
      options: [
        "The trial had hidden a very high rate of severe hyperkalaemia",
        "Spironolactone was replaced by eplerenone",
        "Doctors stopped using ACE inhibitors",
        "The drug was given to older patients with worse kidney function and less monitoring",
      ],
      answer: 3,
      explanation:
        "RALES used a low dose, strict exclusion and regular potassium checks, and serious hyperkalaemia was rare. In Ontario, prescribing rose about fivefold in less selected and less monitored patients already on ACE inhibitors, and admissions more than doubled. The trial openly reported its potassium data.",
      difficulty: "moderate",
    },
    {
      id: "cardiovascular-heart-failure-landmark-trials-q4",
      stem: "A 60-year-old woman is ready for discharge after acute HFrEF. Which plan matches STRONG-HF?",
      options: [
        "Loop diuretic only, and start other drugs after 3 months",
        "About half the target doses before discharge, full doses by 2 weeks, with early repeated visits",
        "One drug to full dose before adding the next, over 6 months",
        "Full doses of all drugs on the day of admission",
      ],
      answer: 1,
      explanation:
        "STRONG-HF gave roughly half the target doses before discharge and full doses by 2 weeks, with close visits and blood tests. Death or readmission at 180 days fell from 23.3% to 15.2%. Slow one-by-one titration resembles the losing arm, and full doses on day one risk hypotension.",
      difficulty: "moderate",
    },
    {
      id: "cardiovascular-heart-failure-landmark-trials-q5",
      stem: "Which drug and trial pairing correctly describes proven benefit in heart failure with LVEF of 40% or more?",
      options: [
        "Metoprolol succinate - MERIT-HF",
        "Enalapril - CONSENSUS",
        "Finerenone - FINEARTS-HF",
        "Digitoxin - DIGIT-HF",
      ],
      answer: 2,
      explanation:
        "FINEARTS-HF enrolled LVEF of 40% or more and found a rate ratio of 0.84 for cardiovascular death and total worsening events. MERIT-HF and DIGIT-HF studied reduced ejection fraction, and CONSENSUS studied NYHA IV disease before preserved ejection fraction was a recognised category.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "cardiovascular-heart-failure-landmark-trials-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "Trace the evidence for drug treatment of heart failure from CONSENSUS to FINEARTS-HF. State how it guides treatment of a 58-year-old man with LVEF 30% being discharged after acute heart failure.",
      openingLines: [
        "Modern treatment of heart failure rests on outcome trials that added one drug class at a time, each on top of the last.",
        "Reduced ejection fraction now has four foundational drugs; preserved ejection fraction has two, an SGLT2 inhibitor and a mineralocorticoid antagonist (ESC 2026).",
      ],
      answer: [
        {
          heading: "Neurohormonal blockade in HFrEF",
          points: [
            "CONSENSUS 1987: enalapril in NYHA IV, 6-month death 26% against 44%.",
            "MERIT-HF 1999: metoprolol succinate, death RR 0.66, sudden death RR 0.59.",
            "RALES 1999: spironolactone 25 mg, death 35% against 46%; watch potassium.",
            "PARADIGM-HF 2014: ARNI better than enalapril, HR 0.80; all-cause death HR 0.84.",
          ],
        },
        {
          heading: "SGLT2 inhibitors",
          points: [
            "DAPA-HF 2019: dapagliflozin, HR 0.74, with or without diabetes.",
            "EMPEROR-Preserved 2021: empagliflozin above LVEF 40%, HR 0.79, fewer admissions but not fewer deaths. DELIVER agreed.",
          ],
        },
        {
          heading: "MRA above LVEF 40%, and strategy",
          points: [
            "FINEARTS-HF 2024: finerenone, rate ratio 0.84; more hyperkalaemia.",
            "STRONG-HF 2022: rapid titration, 15.2% against 23.3% at 180 days.",
          ],
        },
        {
          heading: "Applying it to this patient",
          points: [
            "Before discharge: ramipril 2.5 mg (or sacubitril/valsartan 24/26 mg twice daily), metoprolol succinate 25 mg, spironolactone 25 mg, dapagliflozin 10 mg; diuretic to stay dry.",
            "Raise to full doses by about 2 weeks if BP, pulse, potassium and creatinine allow; visits at 1, 2, 3 and 6 weeks.",
            "Look for ischaemia; statin and antiplatelet if coronary disease.",
            "Repeat echo at 3 months: LVEF 35% or less, refer for ICD or CRT.",
          ],
        },
        {
          heading: "Limits",
          points: [
            "Valve disease, frail and advanced CKD patients were largely excluded.",
            "In the Indian registry only 47.5% received guideline drugs and 90-day death was 14.2%.",
          ],
        },
      ],
      mustDraw: ["Timeline of trials 1987-2024", "Four-drug diagram with the trial beside each drug"],
      markSplit: [
        { part: "Neurohormonal trials", marks: 3.5 },
        { part: "SGLT2 inhibitor trials", marks: 2 },
        { part: "MRA above 40% and strategy", marks: 1.5 },
        { part: "Application", marks: 2 },
        { part: "Limits", marks: 1 },
      ],
      keywords: ["CONSENSUS", "MERIT-HF", "RALES", "PARADIGM-HF", "DAPA-HF", "EMPEROR-Preserved", "FINEARTS-HF", "STRONG-HF", "foundational therapy"],
    },
    {
      id: "cardiovascular-heart-failure-landmark-trials-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on the evidence for drug treatment in heart failure with preserved ejection fraction.",
      openingLines: [
        "For decades no drug improved outcomes in heart failure with preserved ejection fraction; SGLT2 inhibitors changed this in 2021.",
        "ESC 2026 now names two foundational classes, SGLT2 inhibitors and mineralocorticoid antagonists.",
      ],
      answer: [
        {
          heading: "SGLT2 inhibitors",
          points: ["EMPEROR-Preserved: HR 0.79. DELIVER: HR 0.82. Benefit mainly on hospitalisation, with or without diabetes."],
        },
        {
          heading: "Mineralocorticoid antagonists",
          points: [
            "FINEARTS-HF: finerenone at LVEF 40% or more, rate ratio 0.84.",
            "TOPCAT: neutral overall, HR 0.82 in the Americas. SPIRIT-HF 2026: no benefit but underpowered.",
          ],
        },
        {
          heading: "Drugs that did not succeed",
          points: ["ARNI just missed in PARAGON-HF; ACE inhibitors, ARBs and beta-blockers have no clear outcome benefit without another indication."],
        },
        {
          heading: "Practice",
          points: [
            "Dapagliflozin or empagliflozin 10 mg daily, MRA with potassium checks, diuretic for congestion.",
            "Treat BP, atrial fibrillation and obesity; semaglutide or tirzepatide if obese (class IIa). Exclude amyloid and constriction.",
          ],
        },
      ],
      mustDraw: ["Table: class, trial, result, use in preserved LVEF"],
      markSplit: [
        { part: "SGLT2 inhibitors", marks: 1.5 },
        { part: "Mineralocorticoid antagonists", marks: 1.5 },
        { part: "Unsuccessful drugs", marks: 1 },
        { part: "Practice", marks: 1 },
      ],
      keywords: ["HFpEF", "EMPEROR-Preserved", "DELIVER", "FINEARTS-HF", "TOPCAT", "SPIRIT-HF", "PARAGON-HF"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Braunwald's Heart Disease, 12th edition, 2022",
    "ESC Guidelines for the management of heart failure, European Heart Journal, 2026",
    "AHA/ACC/HFSA Guideline for the Management of Heart Failure, 2022",
    "CONSENSUS Trial Study Group, New England Journal of Medicine, 1987; MERIT-HF Study Group, Lancet, 1999; Pitt B et al., RALES, New England Journal of Medicine, 1999",
    "McMurray JJV et al., PARADIGM-HF, 2014, and DAPA-HF, 2019, New England Journal of Medicine",
    "Anker SD et al., EMPEROR-Preserved, New England Journal of Medicine, 2021;385:1451-1461; Solomon SD et al., FINEARTS-HF, New England Journal of Medicine, 2024;391:1475-1485; Mebazaa A et al., STRONG-HF, Lancet, 2022;400:1938-1952",
    "Harikrishnan S et al., National Heart Failure Registry (India), ESC Heart Failure, 2022",
  ],
});

export default topics;
