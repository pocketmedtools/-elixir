import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "endocrine-dyslipidaemia-in-diabetes": {
    checked: "2026-12",
    updated: [
      "ADA 2027: LDL, non-HDL and apoB goals stated; PREVENT risk guides the statin at 30-75 years.",
      "ADA 2027: start two BP drugs at 140/90 mmHg (was 150/90); systolic under 120 encouraged at high risk.",
      "ACC/AHA 2026 dyslipidaemia guideline brought back LDL and non-HDL goals.",
      "OPTIMAL-DIABETES (2026): systolic under 120 did not significantly reduce events, unlike BPROAD (2024).",
    ],
    master: {
      heading: "Lipids, blood pressure and aspirin in diabetes in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "High triglyceride, low HDL, small dense LDL; LDL value may look normal"],
        ["Mechanism", "Insulin resistance, more free fatty acids, VLDL rises, CETP exchange, small dense LDL"],
        ["Tests", "Lipid profile (non-fasting is fine), non-HDL, Lp(a) once, TSH, ALT, eGFR, urine ACR, ECG"],
        ["Statin by risk", "40-75: moderate for all; high intensity if added risk or PREVENT 10% or more; high with ASCVD"],
        ["LDL goals", "Under 100, under 70, under 55 mg/dL; LAI very high risk under 50"],
        ["Next lipid step", "Ezetimibe 10 mg, then PCSK9 antibody; bempedoic acid if statin intolerant"],
        ["Triglyceride", "150-499: lifestyle and statin; 500 or more: fenofibrate 145-160 mg to prevent pancreatitis"],
        ["Fibrate evidence", "FIELD, ACCORD-Lipid, PROMINENT: no heart benefit; LENS: slows retinopathy"],
        ["BP goal", "Under 130/80; systolic under 120 encouraged if high risk and safe; under 140/90 if frail"],
        ["BP drugs", "ACE inhibitor or ARB (first if albuminuria), CCB, thiazide-like; two drugs from 140/90"],
        ["Aspirin", "75-162 mg for ASCVD; primary prevention only after shared decision and low bleeding risk"],
        ["Follow-up", "BP 2-4 weekly to goal; lipids at 4-12 weeks then 6-12 monthly; ACR and eGFR yearly"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Choosing the statin in diabetes",
        caption: "Decide by age and risk, not by the LDL report",
        steps: [
          { label: "Is there ASCVD?", detail: "Yes: high intensity, LDL under 55 mg/dL", tone: "decision" },
          { label: "No ASCVD, age 40-75: added risk factor or PREVENT 10%+?", detail: "Yes: atorvastatin 40-80 mg or rosuvastatin 20-40 mg, LDL under 70", tone: "decision" },
          { label: "Age 40-75, no added risk", detail: "Atorvastatin 10-20 mg or rosuvastatin 5-10 mg, LDL under 100" },
          { label: "Age 20-39", detail: "Moderate intensity if risk enhancers or raised PREVENT risk" },
          { label: "Recheck lipids at 4-12 weeks", detail: "Check adherence first" },
          { label: "Above goal: add ezetimibe 10 mg", detail: "Then a PCSK9 antibody", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Blood pressure ladder in diabetes",
        caption: "Goal under 130/80 mmHg",
        steps: [
          { label: "130-139/80-89 mmHg: lifestyle plus one drug", detail: "ACE inhibitor or ARB if ACR is 30 mg/g or more" },
          { label: "140/90 or more: two drugs in one pill", detail: "Telmisartan 40 mg plus amlodipine 5 mg", tone: "decision" },
          { label: "Raise to full doses", detail: "Telmisartan 80 mg plus amlodipine 10 mg" },
          { label: "Add chlorthalidone 12.5-25 mg", detail: "Check sodium and potassium at 2-4 weeks" },
          { label: "Still high: resistant hypertension", detail: "Check adherence, NSAIDs, sleep apnoea, aldosterone; spironolactone 12.5-25 mg", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Aspirin in diabetes",
        root: "Does the patient have ASCVD?",
        arms: [
          { label: "Yes", tone: "good", steps: ["Aspirin 75-162 mg daily for life", "Clopidogrel 75 mg if allergic"] },
          { label: "No, but high risk and low bleeding risk", tone: "decision", steps: ["Shared decision, age 50-70", "ASCEND: 12% fewer events, 29% more bleeding"] },
          { label: "No, and over 70 or bleeding risk", tone: "warn", steps: ["Do not start aspirin", "Use statin, BP control, stop tobacco"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Diabetic dyslipidaemia is **high triglyceride, low HDL and small dense LDL**.",
            "The LDL number often looks normal, but the particle number is high.",
            "Cardiovascular disease is the **commonest cause of death** in type 2 diabetes.",
            "ICMR-INDIAB: hypertension in about **35.5%** and a lipid abnormality in about 81% of adults.",
            "Steno-2: treating glucose, BP and lipids together **halved** cardiovascular events.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "1. Insulin resistance releases **free fatty acids** from fat to the liver.",
            "2. The liver makes more **VLDL**, which carries triglyceride.",
            "3. Lipoprotein lipase is weak, so VLDL clears slowly.",
            "4. **CETP** exchanges fats, leaving low HDL and small dense LDL.",
            "5. These small particles enter the artery wall and oxidise easily.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**ASCVD present**: LDL under 55 mg/dL.",
            "**40-75 years with added risk or PREVENT 10% or more**: LDL under 70, non-HDL under 100.",
            "**40-75 years without added risk**: LDL under 100, non-HDL under 130.",
            "**LAI very high risk** (two risk factors or organ damage): LDL under 50, non-HDL under 80.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Lipid profile at diagnosis, 4-12 weeks after a change, then **6-12 monthly**.",
            "**Non-HDL is total cholesterol minus HDL**; no fasting needed.",
            "Repeat fasting if triglyceride is over 400, because calculated LDL is then wrong.",
            "Rule out **hypothyroidism, nephrotic syndrome and alcohol**.",
            "Measure Lp(a) once. A calcium score of zero does not cancel the statin.",
            "Check BP lying and **standing** for autonomic neuropathy.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Lifestyle: 5-7% weight loss, 150 minutes a week, salt under 5 g, no tobacco.",
            "**Moderate statin**: atorvastatin 10-20 mg. **High**: atorvastatin 40-80 mg or rosuvastatin 20-40 mg.",
            "BP goal **under 130/80**; ACE inhibitor or ARB first if albuminuria.",
            "Start **two BP drugs at 140/90 or more**, preferably one pill.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "LDL above goal: add **ezetimibe 10 mg**, then a PCSK9 antibody.",
            "Triglyceride 150-499: glucose, weight, alcohol and **statin first**.",
            "Triglyceride 500 or more: **fenofibrate 145-160 mg** to prevent pancreatitis.",
            "Fibrate added to a statin does **not** reduce heart events (ACCORD-Lipid, PROMINENT).",
            "Fenofibrate slowed retinopathy in **LENS**.",
            "**Aspirin 75-162 mg** for ASCVD; not routine in primary prevention.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: stop **ACE inhibitor, ARB and statin**; use labetalol, nifedipine or methyldopa.",
            "Frail elderly: BP under **140/90** is acceptable.",
            "CKD: under 130/80; no fenofibrate if eGFR is **under 30**.",
            "Over 75 already on a statin: **continue it**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Triglyceride over 1000 with abdominal pain: think **pancreatitis**.",
            "Muscle pain with dark urine: **rhabdomyolysis**; stop the statin and check CK.",
            "Creatinine rise over **30%** on a RAS blocker: stop and look for a cause.",
            "Breathlessness or epigastric discomfort: do an **ECG** for silent MI.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ADA 2027**: PREVENT risk, clear LDL goals, two BP drugs from 140/90.",
            "**BPROAD 2024**: systolic under 120 cut events by 21%.",
            "**OPTIMAL-DIABETES 2026**: same goal, no significant benefit.",
            "Safe exam answer: **under 130/80**, lower only if high risk and tolerated.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for lipids, BP and platelets",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Atorvastatin", "10-20 mg or 40-80 mg oral OD", "Lifelong", "Myalgia, ALT rise; stop in pregnancy"],
            ["Rosuvastatin", "5-10 mg or 20-40 mg oral OD", "Lifelong", "Start low in Asians; max 10 mg if eGFR under 30"],
            ["Ezetimibe", "10 mg oral OD", "Lifelong", "Mild GI upset"],
            ["Fenofibrate", "145-160 mg oral OD", "While TG risk persists", "Creatinine rise, gallstones; avoid eGFR under 30"],
            ["Telmisartan", "40-80 mg oral OD", "Lifelong", "High potassium; not in pregnancy"],
            ["Amlodipine", "5-10 mg oral OD", "Lifelong", "Ankle swelling"],
            ["Chlorthalidone", "12.5-25 mg oral OD", "Lifelong", "Low sodium and potassium, gout"],
            ["Aspirin", "75-162 mg oral OD", "Lifelong if ASCVD", "GI bleeding; not routine in primary prevention"],
          ],
        },
        {
          heading: "Goals at a glance",
          columns: ["Group", "LDL", "BP"],
          rows: [
            ["40-75, no added risk", "Under 100 mg/dL", "Under 130/80"],
            ["40-75, added risk", "Under 70 mg/dL", "Under 130/80; systolic under 120 if tolerated"],
            ["ASCVD", "Under 55 mg/dL", "Under 130/80; systolic under 120 if tolerated"],
            ["Frail elderly", "Continue current statin", "Under 140/90"],
          ],
        },
        {
          heading: "Diabetic dyslipidaemia or something else?",
          columns: ["Condition", "Pattern", "Clue"],
          rows: [
            ["Diabetic dyslipidaemia", "High TG, low HDL", "Central obesity"],
            ["Familial hypercholesterolaemia", "LDL 190 or more, normal TG", "Tendon xanthoma, family history"],
            ["Hypothyroidism", "High LDL", "Raised TSH"],
            ["Nephrotic syndrome", "High LDL and TG", "Oedema, proteinuria"],
          ],
        },
      ],
      remember: [
        "LDL ladder: **100, 70, 55**.",
        "Fenofibrate: **pancreas and retina, not heart**.",
        "ASCEND: 12% fewer events, **29% more bleeding**.",
        "BP: **130/80 goal, 140/90 two drugs**.",
        "ACE inhibitor or ARB, **never both**.",
        "Non-HDL goal is LDL goal **plus 30**.",
        "Gemfibrozil plus statin means **rhabdomyolysis**.",
      ],
    },
  },

  "endocrine-diabetes-landmark-trials": {
    checked: "2026-12",
    updated: [
      "UKPDS 91 (Lancet 2024): legacy effect persists up to 24 years after the trial.",
      "DPPOS (2025): 21-year results, diabetes 24% lower after lifestyle and 17% lower after metformin.",
      "SURPASS-CVOT (2025): tirzepatide non-inferior to dulaglutide for MACE.",
      "OPTIMAL-DIABETES (2026) did not confirm the BPROAD benefit of systolic BP under 120 mmHg.",
    ],
    master: {
      heading: "Landmark diabetes trials in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["DCCT (1993)", "1441, type 1; HbA1c 7% vs 9%; retinopathy down 76%, neuropathy 60%; severe lows up 3 times"],
        ["EDIC", "Follow-up of DCCT; metabolic memory; CVD down 30% at 30 years"],
        ["UKPDS 33", "3867, new type 2; 7.0% vs 7.9%; microvascular down 25%; MI not significant"],
        ["UKPDS 34", "Metformin in overweight: MI down 39%, death down 36%"],
        ["UKPDS 80 and 91", "Legacy at 10 and 24 years: fewer deaths and MIs after HbA1c became equal"],
        ["ACCORD", "10,251, long-standing type 2; 6.4% vs 7.5%; deaths up 22%; stopped early"],
        ["ADVANCE", "11,140; gliclazide MR; 6.5% vs 7.3%; nephropathy down 21%"],
        ["VADT", "1791 veterans; 6.9% vs 8.4%; no cardiovascular benefit"],
        ["DPP and IDPP", "DPP: 58% and 31%; IDPP: 28.5%, 26.4%, 28.2% (both)"],
        ["EMPA-REG", "7020 with CVD; MACE 14%, CV death 38%, heart failure 35%, death 32%"],
        ["LEADER", "9340; liraglutide; MACE 13%, CV death 22%, death 15%"],
        ["Steno-2", "Treat all risk factors: CV events halved"],
        ["Practice", "Early and tight if new; gentle if old and high-risk; organ-protective drugs whatever the HbA1c"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "How the evidence grew",
        caption: "Four eras of diabetes trials",
        steps: [
          { label: "1993: DCCT", detail: "Tight control prevents microvascular disease in type 1" },
          { label: "1998: UKPDS", detail: "Same in new type 2; metformin becomes first line" },
          { label: "2002-2006: DPP and IDPP", detail: "Lifestyle and metformin prevent diabetes", tone: "good" },
          { label: "2008-2009: ACCORD, ADVANCE, VADT", detail: "Very tight control late gives little heart benefit; ACCORD had more deaths", tone: "warn" },
          { label: "2015-2016: EMPA-REG and LEADER", detail: "Drugs that protect the heart and kidney", tone: "good" },
          { label: "2024: UKPDS 91", detail: "Legacy effect lasts up to 24 years", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which trial fits my patient?",
        root: "HbA1c target in type 2 diabetes",
        arms: [
          { label: "New, young, no CVD", tone: "good", steps: ["UKPDS, VERIFY", "Under 6.5-7%, combine early"] },
          { label: "Long-standing, CVD, severe lows", tone: "warn", steps: ["ACCORD, VADT", "Under 7.5-8%, avoid hypoglycaemia"] },
          { label: "Heart failure, CKD or ASCVD", tone: "decision", steps: ["EMPA-REG, LEADER, DAPA-CKD", "SGLT2 inhibitor or GLP-1 agonist whatever the HbA1c"] },
          { label: "Prediabetes", steps: ["DPP, IDPP", "Lifestyle for all; metformin for selected"] },
        ],
      },
      {
        kind: "compare",
        heading: "EMPA-REG OUTCOME versus LEADER",
        columns: ["Point", "EMPA-REG OUTCOME", "LEADER"],
        rows: [
          ["Drug", "Empagliflozin 10 or 25 mg oral", "Liraglutide up to 1.8 mg SC daily"],
          ["People", "7020 with established CVD", "9340 at high CV risk"],
          ["MACE", "Down 14%", "Down 13%"],
          ["CV death", "Down 38%", "Down 22%"],
          ["Onset of benefit", "Weeks", "12-18 months"],
          ["Best for", "Heart failure, CKD", "ASCVD, obesity"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A landmark trial changed a **target, a drug choice or advice** to patients.",
            "Quote each one as **people, treatment, comparison, result, lesson**.",
            "**NNT = 100 divided by absolute risk reduction (%)**.",
            "A confidence interval crossing 1 means **not significant**.",
            "**MACE**: cardiovascular death, non-fatal MI, non-fatal stroke.",
          ],
        },
        {
          title: "Early control trials (DCCT, UKPDS)",
          points: [
            "**DCCT**: type 1, 1441 people, HbA1c 7% versus 9%.",
            "Retinopathy fell **76%**, neuropathy 60%; severe hypoglycaemia rose three times.",
            "**UKPDS 33**: new type 2, HbA1c 7.0% versus 7.9%, microvascular disease fell **25%**.",
            "**UKPDS 34**: metformin cut MI by 39% and death by 36%.",
            "**UKPDS 38**: tight BP cut stroke by 44%.",
          ],
        },
        {
          title: "Legacy effect",
          points: [
            "Benefit **persists after HbA1c becomes equal** in both groups.",
            "**EDIC**: cardiovascular disease 30% lower at 30 years.",
            "**UKPDS 91**: 24 years later, death 10% and MI 17% lower with sulfonylurea or insulin.",
            "With **metformin**: death 20% and MI 31% lower.",
            "**Blood pressure has no legacy**, so treatment must continue.",
          ],
        },
        {
          title: "Late intensive control",
          points: [
            "**ACCORD**: target under 6%; deaths rose **22%**; stopped at 3.5 years.",
            "**ADVANCE**: gliclazide MR; nephropathy fell 21%, no heart benefit.",
            "**VADT**: no cardiovascular benefit; kidney benefit at 15 years.",
            "Lesson: relax the goal in long-standing disease with CVD.",
          ],
        },
        {
          title: "Prevention trials",
          points: [
            "**DPP**: lifestyle 58%, metformin 31%.",
            "Lifestyle meant **7% weight loss and 150 minutes a week**.",
            "**DPPOS** at 21 years: 24% and 17% lower.",
            "**IDPP-1**: lifestyle 28.5%, metformin 26.4%, both 28.2%.",
            "Combining the two **adds nothing** in Indians.",
            "**Da Qing**: diabetes delayed by about 4 years.",
          ],
        },
        {
          title: "Heart and kidney outcome trials",
          points: [
            "**EMPA-REG**: MACE 14%, CV death 38%, heart failure admission 35% lower.",
            "**LEADER**: MACE 13%, CV death 22% lower.",
            "**SUSTAIN-6**: MACE 26% lower, more retinopathy complications.",
            "**DAPA-CKD and CREDENCE**: slower kidney failure.",
            "**DPP-4 inhibitors are neutral**; saxagliptin raised heart failure admission.",
          ],
        },
        {
          title: "Treatment - what the trials changed",
          points: [
            "Metformin first; combine early in new diabetes.",
            "HbA1c **under 7%** for most, under 8% if frail.",
            "Heart failure or CKD: **SGLT2 inhibitor** whatever the HbA1c.",
            "ASCVD or obesity: **GLP-1 agonist**.",
            "Treat BP and lipids too: **Steno-2** halved events.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**NICE-SUGAR**: very tight ICU control raised deaths (27.5% versus 24.9%).",
            "ICU goal is **140-180 mg/dL**.",
            "**RABBIT 2**: basal-bolus is better than sliding scale alone.",
            "Stop SGLT2 inhibitors 3 days before surgery.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**UKPDS 91 (2024)**: legacy still present at 24 years.",
            "**DPPOS (2025)**: prevention lasts 21 years.",
            "**SURPASS-CVOT (2025)**: tirzepatide non-inferior to dulaglutide.",
            "**OPTIMAL-DIABETES (2026)**: systolic under 120 gave no significant benefit.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs made famous by the trials",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Metformin (UKPDS 34)", "500 mg oral OD-BD, up to 1 g BD", "Long-term", "GI upset, low B12; stop eGFR under 30"],
            ["Gliclazide MR (ADVANCE)", "30-120 mg oral OD with breakfast", "Long-term", "Hypoglycaemia"],
            ["Empagliflozin (EMPA-REG)", "10-25 mg oral OD", "Long-term", "Genital thrush, euglycaemic DKA"],
            ["Liraglutide (LEADER)", "0.6 mg to 1.8 mg SC daily", "Long-term", "Nausea, gallstones; not in MEN 2"],
            ["Semaglutide (SUSTAIN-6)", "0.25 mg to 1-2 mg SC weekly", "Long-term", "Nausea; check fundus first"],
          ],
        },
        {
          heading: "Glucose trials compared",
          columns: ["Trial", "Type", "HbA1c", "Result"],
          rows: [
            ["DCCT", "Type 1", "7% vs 9%", "Retinopathy down 76%"],
            ["UKPDS 33", "New type 2", "7.0% vs 7.9%", "Microvascular down 25%"],
            ["ACCORD", "Old type 2, high risk", "6.4% vs 7.5%", "Deaths up 22%"],
            ["ADVANCE", "Old type 2", "6.5% vs 7.3%", "Nephropathy down 21%"],
            ["VADT", "Old type 2", "6.9% vs 8.4%", "No CV benefit"],
          ],
        },
        {
          heading: "DPP versus IDPP",
          columns: ["Point", "DPP", "IDPP-1"],
          rows: [
            ["People", "3234, USA, BMI 34", "531, India, BMI about 26"],
            ["Lifestyle", "58%", "28.5%"],
            ["Metformin", "31%", "26.4%"],
            ["Both", "Not tested", "28.2%"],
            ["NNT (lifestyle)", "About 7", "6.4"],
          ],
        },
      ],
      remember: [
        "UKPDS: **33 SU or insulin, 34 metformin, 35 one percent rule, 38 BP**.",
        "**Glucose has a legacy, BP does not**.",
        "ACCORD: deaths **up 22%**.",
        "DPP **58 and 31**; IDPP **28.5 and 26.4**.",
        "EMPA-REG **14-38-35-32**.",
        "SGLT2 works in **weeks**, GLP-1 in **over a year**.",
        "NICE-SUGAR: ICU glucose **140-180**.",
      ],
    },
  },

  "endocrine-obesity-counselling-behaviour": {
    checked: "2026-12",
    updated: [
      "ADA 2027: first weight goal in diabetes is 5-7%; supplements not recommended for weight loss.",
      "Cochrane 2026: intermittent fasting gives little or no extra weight loss over regular dietary advice.",
      "BMJ 2025 network meta-analysis: alternate-day fasting only 1.29 kg better than continuous restriction.",
      "BMJ 2026: regain after stopping weight-loss drugs is 0.3 kg a month faster than after behavioural programmes.",
    ],
    master: {
      heading: "Weight management consultation in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Chronic relapsing disease; behavioural care is diet, activity and support together"],
        ["Cut-offs", "BMI 23-24.9 overweight, 25 or more obesity; waist 90 cm men, 80 cm women"],
        ["Ask", "Permission, person-first words, importance and confidence 0-10"],
        ["Assess", "Weight story, diet recall, activity, sleep, mood, binge eating, drugs; HbA1c, lipids, ALT, TSH"],
        ["Advise", "5-7% loss improves glucose, BP and joints; explain the biology"],
        ["Agree", "One or two SMART goals; deficit 500-750 kcal/day"],
        ["Assist and Arrange", "Plan, diary, family, dietitian; review in 2-4 weeks"],
        ["Diet choice", "Any balanced pattern the patient can keep; low-carb wins early, equal at 12 months"],
        ["Intermittent fasting", "Equal to daily restriction; cut insulin and sulfonylurea first"],
        ["Activity", "150-300 minutes a week plus strength on 2 days; 200-300 for maintenance"],
        ["Plateau", "Confirm, repeat recall, recalculate calories, protein and steps, step up treatment"],
        ["Relapse", "Expect it; return if 2-3 kg regained; no blame"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "The 5 As in a 10-minute consultation",
        steps: [
          { label: "Ask", detail: "Permission; importance and confidence 0-10", tone: "decision" },
          { label: "Assess", detail: "BMI, waist, causes, complications, past attempts" },
          { label: "Advise", detail: "5-7% loss helps; it is biology, not weak will" },
          { label: "Agree", detail: "One or two SMART goals, 500-750 kcal/day deficit" },
          { label: "Assist", detail: "Diary, family, dietitian, adjust drugs" },
          { label: "Arrange", detail: "Review in 2-4 weeks", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Weight has stopped falling: what to do",
        caption: "Plateau means 4 weeks or more without change",
        steps: [
          { label: "Is it real?", detail: "Same scale, fluid, menstrual cycle, new exercise", tone: "decision" },
          { label: "Repeat the 24-hour recall", detail: "Look for oil, portions, weekends, sweet drinks" },
          { label: "Review drugs, sleep, mood and thyroid", detail: "Insulin, sulfonylurea, steroid, antipsychotic", tone: "warn" },
          { label: "Recalculate calories at the new weight", detail: "Raise protein, strength training and steps" },
          { label: "Total loss under 5% at 3-6 months?", detail: "Discuss medicines or surgery", tone: "decision" },
          { label: "Loss of 5% or more", detail: "Accept maintenance as success", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Daily restriction, intermittent fasting and low carbohydrate",
        columns: ["Point", "Daily restriction", "Intermittent fasting", "Low carbohydrate"],
        rows: [
          ["Rule", "500-750 kcal less daily", "Limit eating hours or days", "Under 130 g/day"],
          ["12-month loss", "Reference", "Similar", "Similar"],
          ["Good for", "Most people", "Those who dislike counting", "Type 2 diabetes, high TG"],
          ["Caution", "Counting fatigue", "Lows on insulin or SU", "SGLT2 inhibitor, LDL rise"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Obesity is a **chronic relapsing disease**, so plan long-term care.",
            "Indian cut-offs: overweight BMI **23**, obesity **25**.",
            "ICMR-INDIAB: abdominal obesity in about **39.5%** of adults.",
            "**BWeL**: a 30-second offer of help gave 2.4 kg loss at one year.",
            "81% of patients found the talk **appropriate and helpful**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "1. Fat stores shrink, so **leptin falls**.",
            "2. **Ghrelin rises** and fullness hormones fall, so hunger increases.",
            "3. The smaller body burns less energy (**metabolic adaptation**).",
            "4. The deficit closes and weight levels off at **6-9 months**.",
            "Regain is **biology, not weak will**.",
          ],
        },
        {
          title: "The 5 As",
          points: [
            "**Ask** permission and readiness.",
            "**Assess** causes, complications and barriers.",
            "**Advise** on benefits and options.",
            "**Agree** on goals the patient chooses.",
            "**Assist** with a plan, and Arrange review.",
            "Use **OARS**: open questions, affirm, reflect, summarise.",
          ],
        },
        {
          title: "Clinical features and assessment",
          points: [
            "Weight story, 24-hour recall, activity, sleep and mood.",
            "Ask about **loss of control when eating** (binge eating disorder).",
            "Review drugs: insulin, sulfonylurea, steroid, olanzapine, valproate.",
            "Measure waist, and BP with a **large cuff**.",
            "Tests: **HbA1c, lipids, ALT, TSH, creatinine**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "First goal: **5-7% weight loss**.",
            "Deficit **500-750 kcal/day**; not below about 1000 kcal without supervision.",
            "Any balanced diet works; **adherence matters most**.",
            "Protein **1.0-1.2 g/kg/day**, half the plate as vegetables.",
            "Activity **150-300 minutes a week** plus strength on 2 days.",
            "Food diary and weekly weighing.",
          ],
        },
        {
          title: "Diet evidence",
          points: [
            "**Intermittent fasting**: about the same loss as daily restriction.",
            "**Low carbohydrate**: better for 3-6 months, equal by 12 months.",
            "**Mediterranean or DASH pattern**: best heart evidence.",
            "**Supplements** are not recommended for weight loss.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Plateau**: confirm it, repeat the recall, recalculate calories.",
            "**Maintenance**: 200-300 minutes a week and monthly contact.",
            "**Relapse**: come back at once if 2-3 kg returns.",
            "Under 5% loss at 3-6 months: discuss **medicine or surgery**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "On insulin or sulfonylurea: **cut the dose before the diet**.",
            "Ketogenic or 800 kcal diet: **stop SGLT2 inhibitors**.",
            "Elderly: small deficit with protein and strength work.",
            "Pregnancy: **no weight-loss diet**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Rapid loss causes **gallstones**.",
            "Sleepiness with low oxygen: **obesity hypoventilation**.",
            "Purple striae and proximal weakness: **Cushing syndrome**.",
            "Purging or suicidal thoughts: mental health referral, no diet.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to adjust during weight loss",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Glimepiride", "Halve or stop oral dose on day 1", "Review in days", "Hypoglycaemia"],
            ["Basal insulin", "Cut SC dose by 20-30%", "Adjust every 3 days", "Hypoglycaemia; never stop in type 1"],
            ["SGLT2 inhibitor", "Stop in keto or 800 kcal diet", "Until eating normally", "Ketoacidosis"],
            ["BP drugs", "Reduce if systolic under 110", "Recheck in 2 weeks", "Dizziness"],
            ["Ursodeoxycholic acid", "500-600 mg/day oral", "During rapid loss", "Diarrhoea"],
          ],
        },
        {
          heading: "How much loss, how much benefit",
          columns: ["Loss", "What improves"],
          rows: [
            ["3-5%", "Triglyceride, glucose"],
            ["5-10%", "BP, HbA1c, PCOS, knee pain"],
            ["10-15%", "Fatty liver, sleep apnoea, diabetes remission"],
          ],
        },
        {
          heading: "Not simple obesity",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Cushing syndrome", "Purple striae, bruising", "1 mg dexamethasone test"],
            ["Hypothyroidism", "Small gain, slow reflexes", "TSH"],
            ["Fluid overload", "Gain in days, oedema", "Urine protein, echo"],
            ["Drug-induced", "Starts with a new drug", "Switch the drug"],
          ],
        },
      ],
      remember: [
        "5 As: **Ask, Assess, Advise, Agree, Assist**.",
        "**OARS** steers the talk.",
        "Best diet is the one the patient **can keep**.",
        "Fasting is **equal, not superior**.",
        "Kitchen for losing, **walking for keeping**.",
        "**Plateau at 6-9 months** is normal biology.",
        "Cut the **sulfonylurea** before the calories.",
      ],
    },
  },

};

export default revision;
