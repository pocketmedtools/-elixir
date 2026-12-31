import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "cardiovascular-hypertension-landmark-trials": {
    checked: "2026-12",
    updated: [
      "OPTIMAL-STROKE (NEJM 2026): systolic target under 120 cut events after ischaemic stroke or TIA, HR 0.79",
      "OPTIMAL-DIABETES (NEJM 2026): neutral alone, HR 0.90; pooled with BPROAD and ACCORD, 16% fewer events",
      "AHA/ACC 2025: target under 130/80, encouraging under 120 systolic",
      "TOPSPIN (India, 2025): three single-pill pairs lowered BP equally",
      "BedMed (2025) agreed with TIME: bedtime dosing gives no outcome benefit",
      "ESC 2024: systolic target 120-129 mmHg if tolerated",
    ],
    master: {
      heading: "Hypertension trials in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Four questions", "Which drug, which pair, how low, in whom and when"],
        ["ALLHAT 2002", "Chlorthalidone = amlodipine = lisinopril for coronary events; diuretic best for heart failure; doxazosin stopped"],
        ["HOPE 2000", "Ramipril 10 mg: 14.0% against 17.8%; ACE inhibitor for high vascular risk"],
        ["ONTARGET 2008", "Telmisartan = ramipril; both together harm the kidney"],
        ["ACCOMPLISH 2008", "ACE inhibitor plus amlodipine better than plus hydrochlorothiazide; HR 0.80"],
        ["SPRINT 2015", "Under 120 against under 140: HR 0.73, death HR 0.75; no diabetes or stroke; more syncope and AKI"],
        ["STEP 2021", "Age 60-80, under 130: HR 0.74; only hypotension increased"],
        ["ESPRIT 2024", "Under 120 with diabetes and stroke included: HR 0.88"],
        ["HYVET 2008", "80 and over: death down 21%, heart failure down 64%; total stroke P = 0.06"],
        ["TIME 2022", "Evening = morning; HR 0.95"],
        ["Diabetes targets", "BPROAD positive (0.79); ACCORD and OPTIMAL-DIABETES neutral"],
        ["In the OPD", "Single-pill pair, review 2-4 weeks, under 140/90 first, then 120-129 if tolerated"],
        ["Safety", "Standing BP; creatinine, sodium and potassium at 2-4 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From trial evidence to today's prescription",
        steps: [
          { label: "Confirm BP on repeat visits or at home", detail: "Trial targets assume careful readings", tone: "neutral" },
          { label: "Start a single-pill pair", detail: "Telmisartan 40 mg + amlodipine 5 mg (ACCOMPLISH, TOPSPIN)", tone: "neutral" },
          { label: "Fix a time the patient will remember", detail: "Morning or evening are equal (TIME)", tone: "good" },
          { label: "Add a thiazide-type diuretic if above target", detail: "Chlorthalidone 12.5 mg or indapamide SR 1.5 mg (ALLHAT, HYVET)", tone: "neutral" },
          { label: "Reached under 140/90?", detail: "First goal for everyone", tone: "decision" },
          { label: "Tolerated, no postural fall?", detail: "Go on to 120-129 systolic (SPRINT, STEP, ESPRIT)", tone: "good" },
          { label: "Dizzy, frail, creatinine up over 30%?", detail: "Step down and relax the target", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Which trial answers which question?",
        root: "Hypertension trial",
        arms: [
          { label: "Which drug?", steps: ["ALLHAT: diuretic is as good", "HOPE: ramipril in high risk", "ONTARGET: never ACE inhibitor + ARB"] },
          { label: "Which pair?", steps: ["ACCOMPLISH: ACE inhibitor + amlodipine", "TOPSPIN: three pairs equal in Indians"] },
          { label: "How low?", tone: "decision", steps: ["SPRINT, STEP, ESPRIT: lower is better", "BPROAD: yes in diabetes", "ACCORD: neutral"] },
          { label: "Who and when?", steps: ["HYVET: treat over 80", "TIME: any hour"] },
        ],
      },
      {
        kind: "compare",
        heading: "SPRINT, STEP and ESPRIT side by side",
        columns: ["Feature", "SPRINT", "STEP", "ESPRIT"],
        rows: [
          ["Patients", "9,361; 50 and over", "8,511; 60-80", "11,255; 50 and over"],
          ["Diabetes", "Excluded", "Included", "Included"],
          ["Previous stroke", "Excluded", "Excluded", "Included"],
          ["Low target", "Under 120", "110 to under 130", "Under 120"],
          ["HR for events", "0.73", "0.74", "0.88"],
          ["Main harm", "Syncope, AKI", "Hypotension", "Syncope"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Landmark trials answer: **which drug, which pair, how low, in whom and when**.",
            "**ARR** is control rate minus treated rate; **NNT** is 100 divided by ARR in percent.",
            "A confidence interval that **crosses 1.0** is not significant.",
            "In India only about **1 in 12** people with hypertension is controlled.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Most benefit comes from **the fall in BP itself**, not the drug class.",
            "**Diuretics prevent heart failure** by removing salt and water.",
            "**Stroke** is the outcome most sensitive to BP.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**First drug**: ALLHAT, HOPE, LIFE.",
            "**Combination**: ACCOMPLISH, TOPSPIN, ONTARGET.",
            "**Target**: SPRINT, STEP, ESPRIT, BPROAD, ACCORD.",
            "**Very old**: HYVET. **Timing**: TIME.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**ALLHAT**: chlorthalidone, amlodipine and lisinopril gave equal coronary events.",
            "Amlodipine and lisinopril gave **more heart failure** than chlorthalidone; doxazosin doubled it.",
            "**HOPE**: ramipril 10 mg cut events from 17.8% to 14.0% in high-risk patients.",
            "**ACCOMPLISH**: ACE inhibitor plus amlodipine beat ACE inhibitor plus hydrochlorothiazide, HR 0.80.",
            "**ONTARGET**: never combine an ACE inhibitor with an ARB.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**SPRINT**: under 120 gave HR 0.73 and fewer deaths, but more syncope and kidney injury.",
            "SPRINT **excluded diabetes and previous stroke** and used careful automated readings.",
            "**STEP**: under 130 at age 60-80 gave HR 0.74 with only more hypotension.",
            "**ESPRIT**: under 120 gave HR 0.88 with diabetes and stroke included.",
            "**TIME**: evening and morning doses are equal; choose the hour the patient remembers.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Over 80 and fit**: HYVET cut death by 21% and heart failure by 64%.",
            "HYVET total stroke was **not significant** (P = 0.06).",
            "**Diabetes**: BPROAD positive; ACCORD and OPTIMAL-DIABETES neutral.",
            "**After ischaemic stroke or TIA**: OPTIMAL-STROKE, HR 0.79, with more renal events.",
            "**Frail or pregnant** patients were not studied; do not apply these targets.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Check **standing BP** at every visit when aiming low.",
            "Accept a **creatinine rise up to 30%**; above that, stop and investigate.",
            "**Potassium 6.0 or more** on an ACE inhibitor, ARB or spironolactone is an emergency.",
            "**Confusion on a thiazide-type drug**: check sodium the same day.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESC 2024**: systolic 120-129 if tolerated.",
            "**AHA/ACC 2025**: under 130/80, encouraging under 120 systolic; single-pill pair preferred.",
            "**TOPSPIN 2025**: three pairs equal in Indian adults, about 70% under 140/90.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and the trials behind them",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Chlorthalidone", "12.5-25 mg orally each morning", "Long term", "Low potassium and sodium, gout"],
            ["Indapamide SR", "1.5 mg orally each morning", "Long term", "Low sodium in the elderly"],
            ["Amlodipine", "5-10 mg orally once daily", "Long term", "Ankle oedema"],
            ["Ramipril", "2.5 mg, up to 10 mg orally once daily", "Long term", "Cough, high potassium, angioedema; not in pregnancy"],
            ["Telmisartan", "40-80 mg orally once daily", "Long term", "High potassium; not in pregnancy; not with an ACE inhibitor"],
            ["Spironolactone", "25-50 mg orally once daily", "Fourth drug", "High potassium, gynaecomastia"],
          ],
        },
        {
          heading: "Eight trials in four columns",
          columns: ["Trial", "Compared", "Result", "Bottom line"],
          rows: [
            ["HOPE", "Ramipril or placebo", "RR 0.78", "ACE inhibitor in high risk"],
            ["ALLHAT", "Three first drugs", "Coronary events equal", "Diuretic is first-line"],
            ["HYVET", "Indapamide or placebo, 80 and over", "Death down 21%", "Treat the fit very old"],
            ["ACCOMPLISH", "ACE inhibitor + amlodipine or + HCTZ", "HR 0.80", "A + C pair"],
            ["SPRINT", "Under 120 or under 140", "HR 0.73", "Lower is better if tolerated"],
            ["STEP", "Under 130 or under 150, age 60-80", "HR 0.74", "Safe in older adults"],
            ["TIME", "Evening or morning", "HR 0.95", "Any time"],
            ["ESPRIT", "Under 120 or under 140", "HR 0.88", "Includes diabetes and stroke"],
          ],
        },
        {
          heading: "SPRINT or ACCORD BP?",
          columns: ["Feature", "SPRINT", "ACCORD BP"],
          rows: [
            ["Diabetes", "None", "All"],
            ["Size", "9,361", "4,733"],
            ["Primary outcome", "HR 0.73, significant", "HR 0.88, not significant"],
            ["Stroke", "No clear fall", "HR 0.59"],
          ],
        },
      ],
      remember: [
        "**ALL**HAT: **all equal** for heart attack; the diuretic wins on heart failure.",
        "**ACC**OMPLISH: **A**CE inhibitor plus **C**alcium-channel blocker.",
        "SPRINT had **no sugar and no stroke**.",
        "HYVET: **80-160-150** (age, entry systolic, target).",
        "TIME: **no time is better**.",
        "ONTARGET: **one, not both**.",
        "Give every trial **four lines**: question, patients, result, change in practice.",
      ],
    },
  },
  "cardiovascular-heart-failure-landmark-trials": {
    checked: "2026-12",
    updated: [
      "ESC 2026: two LVEF classes (cut-off 50%); SGLT2 inhibitor and MRA foundational at every LVEF",
      "SPIRIT-HF (2026): spironolactone gave no benefit at higher LVEF, but the trial was underpowered",
      "FINEARTS-HF (2024): finerenone reduced worsening events at LVEF 40% or more",
      "DAPA ACT HF-TIMI 68 (2025): in-hospital dapagliflozin neutral alone; pooled SGLT2 data favourable",
      "DIGIT-HF (2025): digitoxin positive; DECISION (2026): digoxin not significant",
    ],
    master: {
      heading: "Heart failure trials in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["CONSENSUS 1987", "Enalapril, NYHA IV: 6-month death 26% against 44%; ACE inhibitor prolongs life"],
        ["MERIT-HF 1999", "Metoprolol succinate: death RR 0.66; sudden death RR 0.59"],
        ["RALES 1999", "Spironolactone 25 mg: death 35% against 46%; check potassium"],
        ["PARADIGM-HF 2014", "ARNI against enalapril: HR 0.80; 36-hour washout"],
        ["DAPA-HF 2019", "Dapagliflozin: HR 0.74, with or without diabetes"],
        ["EMPEROR-Preserved 2021", "Empagliflozin, LVEF above 40%: HR 0.79; fewer admissions, not deaths"],
        ["STRONG-HF 2022", "Full doses by 2 weeks: 15.2% against 23.3% at 180 days"],
        ["FINEARTS-HF 2024", "Finerenone, LVEF 40% or more: rate ratio 0.84; more hyperkalaemia"],
        ["HFrEF today", "ACE inhibitor or ARNI + beta-blocker + MRA + SGLT2 inhibitor"],
        ["HFpEF today", "SGLT2 inhibitor + MRA; diuretic, BP, AF, obesity"],
        ["Monitoring", "Potassium and creatinine at 1-2 weeks and after each increase"],
        ["India", "Registry: 90-day death 14.2%; only 47.5% on guideline drugs"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "How the four-drug treatment was built",
        steps: [
          { label: "1987 CONSENSUS", detail: "Enalapril in NYHA IV: death 26% against 44%", tone: "neutral" },
          { label: "1999 MERIT-HF", detail: "Metoprolol succinate: one third fewer deaths", tone: "neutral" },
          { label: "1999 RALES", detail: "Spironolactone: 30% fewer deaths; check potassium", tone: "warn" },
          { label: "2014 PARADIGM-HF", detail: "ARNI beats enalapril, HR 0.80", tone: "neutral" },
          { label: "2019 DAPA-HF", detail: "SGLT2 inhibitor, HR 0.74, diabetes or not", tone: "neutral" },
          { label: "2021 EMPEROR-Preserved", detail: "First success above LVEF 40%", tone: "good" },
          { label: "2022 STRONG-HF", detail: "Go fast: full doses by 2 weeks", tone: "good" },
          { label: "2024 FINEARTS-HF", detail: "Finerenone at LVEF 40% or more", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Discharge plan based on STRONG-HF",
        steps: [
          { label: "Decongest and stabilise", detail: "No IV drugs, no shock", tone: "neutral" },
          { label: "Start all four classes at low dose", detail: "Aim for about half the target dose before discharge", tone: "neutral" },
          { label: "Week 1 visit", detail: "BP, pulse, weight, potassium, creatinine", tone: "neutral" },
          { label: "Safe to increase?", detail: "Systolic 95 or more, pulse above 55, potassium 5.0 or less", tone: "decision" },
          { label: "Full doses by week 2", detail: "Then check at weeks 3 and 6", tone: "good" },
          { label: "Potassium above 5.5 or symptomatic low BP", detail: "Hold the increase, find the cause, retry", tone: "warn" },
          { label: "Echo at 3 months", detail: "LVEF 35% or less: refer for ICD or CRT", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "Reduced or preserved: what the trials support",
        columns: ["Drug", "LVEF 40% or less", "LVEF above 40%"],
        rows: [
          ["ACE inhibitor / ARNI", "Fewer deaths", "No clear outcome benefit"],
          ["Beta-blocker", "Fewer deaths", "Only for AF or angina"],
          ["Spironolactone", "Fewer deaths (RALES)", "Uncertain (TOPCAT, SPIRIT-HF)"],
          ["Finerenone", "Not shown by FINEARTS-HF", "Fewer worsening events"],
          ["SGLT2 inhibitor", "DAPA-HF: yes", "EMPEROR-Preserved: fewer admissions"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**ESC 2026**: HFrEF is LVEF under 50%; HFpEF is 50% or more.",
            "Most older trials used **40% or 35%** as the limit, so state the LVEF when quoting them.",
            "**India**: 90-day death 14.2%, and only 47.5% of eligible patients get guideline drugs.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Low output switches on **renin-angiotensin-aldosterone and sympathetic** drive, causing fibrosis and remodelling.",
            "**Aldosterone escapes** an ACE inhibitor, so an MRA adds benefit.",
            "**Neprilysin inhibition** preserves natriuretic peptides but raises bradykinin.",
            "**SGLT2 inhibitors** work with or without diabetes.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**CONSENSUS**: enalapril cut 6-month death from 44% to 26% in NYHA IV.",
            "**MERIT-HF**: metoprolol succinate cut death by 34% and sudden death by 41%.",
            "**RALES**: spironolactone 25 mg cut death from 46% to 35%.",
            "**PARADIGM-HF**: sacubitril/valsartan beat enalapril, HR 0.80, with fewer deaths.",
            "**DAPA-HF**: dapagliflozin, HR 0.74, with or without diabetes.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**EMPEROR-Preserved**: empagliflozin above LVEF 40%, HR 0.79; fewer admissions, not fewer deaths.",
            "**DELIVER** confirmed this with dapagliflozin, HR 0.82.",
            "**FINEARTS-HF**: finerenone at LVEF 40% or more, rate ratio 0.84.",
            "Spironolactone at higher LVEF is **uncertain**: TOPCAT neutral, SPIRIT-HF underpowered.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**STRONG-HF**: half doses before discharge, full doses by 2 weeks after.",
            "Death or readmission at 180 days fell from **23.3% to 15.2%**.",
            "Continue an existing **beta-blocker** unless there is shock or heart block.",
            "Start an **SGLT2 inhibitor** before discharge once stable.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: avoid ACE inhibitor, ARB, ARNI, MRA and SGLT2 inhibitor.",
            "**CKD**: do not start spironolactone if potassium is above 5.0 or eGFR below 30.",
            "**Type 1 diabetes**: avoid SGLT2 inhibitors.",
            "**Rheumatic valve disease** was excluded from trials; treat the valve.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Hyperkalaemia admissions doubled** after RALES because monitoring was poor.",
            "Leave **36 hours** between an ACE inhibitor and an ARNI to avoid angioedema.",
            "**Ketoacidosis** can occur on an SGLT2 inhibitor with normal glucose.",
            "Low BP without symptoms is **not** a reason to stop treatment.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "See the patient **within 7 days** of discharge.",
            "Check potassium and creatinine **1-2 weeks** after every dose increase.",
            "Repeat the echo at **3 months**; LVEF 35% or less needs ICD or CRT review.",
            "Continue drugs even if **LVEF recovers**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESC 2026**: SGLT2 inhibitor and MRA are foundational at every LVEF.",
            "**ESC 2026**: semaglutide or tirzepatide considered in preserved LVEF with obesity (class IIa).",
            "**DIGIT-HF 2025**: digitoxin HR 0.82; this does not apply to digoxin.",
          ],
        },
      ],
      tables: [
        {
          heading: "Foundational drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Enalapril", "2.5 mg, target 10-20 mg, orally twice daily", "Lifelong", "Cough, high potassium, angioedema"],
            ["Sacubitril/valsartan", "24/26 mg, target 97/103 mg, orally twice daily", "Lifelong", "Low BP; 36-hour gap after ACE inhibitor"],
            ["Metoprolol succinate", "12.5-25 mg, target 200 mg, orally once daily", "Lifelong", "Slow pulse; start when dry"],
            ["Spironolactone", "12.5-25 mg, up to 50 mg, orally once daily", "Lifelong", "High potassium, gynaecomastia"],
            ["Finerenone", "10-20 mg, up to 20-40 mg by eGFR, orally once daily", "Lifelong", "High potassium; not started if eGFR below 25"],
            ["Dapagliflozin or empagliflozin", "10 mg orally once daily", "Lifelong", "Genital thrush, ketoacidosis"],
          ],
        },
        {
          heading: "Eight trials in four columns",
          columns: ["Trial", "Drug", "Result", "What changed"],
          rows: [
            ["CONSENSUS", "Enalapril", "Death 26% against 44%", "ACE inhibitor for all HFrEF"],
            ["MERIT-HF", "Metoprolol succinate", "RR 0.66", "Beta-blocker is compulsory"],
            ["RALES", "Spironolactone", "RR 0.70", "MRA added"],
            ["PARADIGM-HF", "Sacubitril/valsartan", "HR 0.80", "ARNI preferred"],
            ["DAPA-HF", "Dapagliflozin", "HR 0.74", "Fourth drug"],
            ["EMPEROR-Preserved", "Empagliflozin", "HR 0.79", "First drug above LVEF 40%"],
            ["STRONG-HF", "Rapid titration", "15.2% against 23.3%", "Go fast after discharge"],
            ["FINEARTS-HF", "Finerenone", "Rate ratio 0.84", "MRA above LVEF 40%"],
          ],
        },
        {
          heading: "Look-alike trial names",
          columns: ["Name", "LVEF", "Drug", "Verdict"],
          rows: [
            ["DAPA-HF", "40% or less", "Dapagliflozin", "Positive"],
            ["DELIVER", "Above 40%", "Dapagliflozin", "Positive"],
            ["PARADIGM-HF", "Reduced", "ARNI", "Positive"],
            ["PARAGON-HF", "Preserved", "ARNI", "Just missed"],
            ["TOPCAT", "Preserved", "Spironolactone", "Neutral"],
          ],
        },
      ],
      remember: [
        "Order: **ACE 1987, beta-blocker and MRA 1999, ARNI 2014, SGLT2 2019**.",
        "**Reduced four, preserved two.**",
        "CONSENSUS stops pump failure; MERIT-HF stops **sudden death**.",
        "RALES: **no spironolactone without a potassium date**.",
        "EMPEROR-Preserved: **fewer beds, not fewer deaths**.",
        "STRONG-HF: **half before home, full by a fortnight**.",
        "Only **metoprolol succinate**, not tartrate.",
      ],
    },
  },
};

export default revision;
