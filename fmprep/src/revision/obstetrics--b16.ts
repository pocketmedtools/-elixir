import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"obstetrics-antihypertensives-pregnancy": {
    checked: "2026-12",
    updated: [
      "ACC 2026: extended-release nifedipine and labetalol are first-line oral drugs; amlodipine is second line",
      "ACC postpartum pathway 2026: act from 130/80 after birth, discharge under 140/90, review by 7-10 days",
      "CHAP 2022: treating mild chronic hypertension to under 140/90 improves outcome",
    ],
    master: {
      heading: "Antihypertensives in pregnancy: the whole answer",
      columns: ["Heading", "What to write"],
      rows: [
        ["Aim", "Prevent stroke and severe BP; does not cure pre-eclampsia"],
        ["Start", "Confirmed 140/90 or more"],
        ["Target", "Under 140/90, about 135/85; reduce dose if diastolic under 80"],
        ["CHIPS", "Diastolic 85 v 100: severe BP 27.5% v 40.6%, baby unharmed"],
        ["CHAP", "Under 140/90 v treat only if severe: poor outcome 30.2% v 37.0%"],
        ["Labetalol", "100-200 mg BD, max 2400 mg/day; not in asthma or heart block"],
        ["Nifedipine ER", "30-60 mg daily, max 120 mg; headache, ankle swelling"],
        ["Methyldopa", "250 mg BD-TDS, max 3 g; depression, stop after birth"],
        ["Acute 160/110", "Nifedipine 10-20-20 mg oral or labetalol 20-40-80 mg IV within 30-60 min"],
        ["Avoid", "ACE inhibitor, ARB, atenolol, routine diuretic, sublingual nifedipine"],
        ["Breastfeeding", "Enalapril, nifedipine, amlodipine, labetalol"],
        ["Follow-up", "BP peaks days 3-6; review by 7-10 days, then 6-12 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "High BP in pregnancy: choosing the plan",
        steps: [
          { label: "Repeat BP with the correct cuff", detail: "Severe reading: repeat within 15 minutes" },
          { label: "160/110 or more?", detail: "Yes: acute drug within 30-60 minutes, then admit", tone: "decision" },
          { label: "Danger symptoms or abnormal bloods?", detail: "Yes: admit as pre-eclampsia", tone: "warn" },
          { label: "140-159/90-109 and well", detail: "Start oral drug; bloods and urine today" },
          { label: "Asthma, slow pulse or heart block?", detail: "Yes: nifedipine. No: labetalol or nifedipine", tone: "decision" },
          { label: "Review in 3-7 days", detail: "Target under 140/90, about 135/85", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Acute control of 160/110 or more",
        steps: [
          { label: "Nifedipine 10 mg swallowed", detail: "Or labetalol 20 mg IV over 2 minutes" },
          { label: "Still severe: repeat", detail: "Nifedipine 20 mg at 20 min, or labetalol 40 mg at 10 min" },
          { label: "Third dose", detail: "Nifedipine 20 mg, or labetalol 80 mg" },
          { label: "Change class", detail: "Hydralazine 5-10 mg IV; call anaesthetist", tone: "warn" },
          { label: "Goal 140-150/90-100", detail: "Check fetal heart; add MgSO4 if severe pre-eclampsia", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which drug, which stage",
        root: "Woman with hypertension",
        arms: [
          { label: "Planning pregnancy", steps: ["Stop ACE inhibitor, ARB, statin", "Change to labetalol or nifedipine"] },
          { label: "Pregnant", steps: ["Labetalol, nifedipine ER, methyldopa", "Never ACE inhibitor or ARB"], tone: "warn" },
          { label: "Breastfeeding", steps: ["Enalapril, nifedipine, amlodipine, labetalol", "Stop methyldopa; give contraception"], tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Treat confirmed BP of **140/90 mmHg or more** in pregnancy.", "**160/110 or more** is an emergency: first dose within 30-60 minutes.", "Drugs prevent **stroke**; they do not cure pre-eclampsia.", "Aim for under **140/90**, about 135/85."] },
        { title: "Pathophysiology", points: ["The placenta **cannot autoregulate**, so a sudden BP fall starves the fetus.", "The fetal kidney needs **angiotensin II**; ACE inhibitors and ARBs cause anuria and low liquor.", "After birth tissue fluid returns to blood, so BP **peaks on days 3-6**."] },
        { title: "Clinical features", points: ["Ask headache, vision, **epigastric pain**, breathlessness and fetal movements.", "Ask about **asthma, depression** and heart disease before choosing a drug.", "Look at the strip: combinations may hide an **ARB or thiazide**."] },
        { title: "Investigations", points: ["Chronic hypertension: **creatinine, potassium, urine protein**, ECG at booking.", "New high BP after 20 weeks: **platelets, creatinine, ALT, urine protein** today.", "On enalapril after birth: check **potassium and creatinine**."] },
        { title: "Treatment - first line", points: ["**Labetalol** 100-200 mg twice daily, maximum 2400 mg a day.", "**Nifedipine ER** 30-60 mg daily, maximum 120 mg a day.", "**Methyldopa** 250 mg two or three times daily, maximum 3 g a day.", "Combine two classes before pushing one drug to its **maximum**."] },
        { title: "Inpatient / emergency care", points: ["**Nifedipine** 10 mg, then 20 mg, then 20 mg by mouth every 20 minutes.", "Or **labetalol IV** 20, 40, 80 mg every 10 minutes.", "Goal is **140-150/90-100**, not normal.", "Limit fluids to about **80 mL an hour** in pre-eclampsia.", "Give **oxytocin**, never methylergometrine, in the third stage."] },
        { title: "Special groups", points: ["**Asthma**: nifedipine, not labetalol.", "On an ACE inhibitor at 7 weeks: **stop, switch, scan**; no need for abortion.", "**Breastfeeding**: enalapril, nifedipine, amlodipine or labetalol.", "Stop **methyldopa** within about 2 days of birth.", "After maternal labetalol, check the baby's **glucose and heart rate**."] },
        { title: "Referral and follow-up", points: ["Refer after one acute dose, or before a **third regular drug**.", "Review BP by **7-10 days** after birth, sooner if it was severe.", "High BP beyond **12 weeks** is chronic: find the cause, enrol in NP-NCD."] },
        { title: "Latest updates", points: ["**CHAP**: treating at 140/90 cut poor outcomes from 37.0% to 30.2%.", "**CHIPS**: tight control cut severe BP from 40.6% to 27.5%.", "**ACC 2026**: act from 130/80 after birth; NICE keeps under 140/90."] },
      ],
      tables: [
        {
          heading: "Drugs and doses",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Labetalol", "100-200 mg oral BD, max 2400 mg/day", "Through pregnancy and after", "Not in asthma, heart block"],
            ["Nifedipine ER", "30-60 mg oral daily, max 120 mg", "Through pregnancy and after", "Headache, ankle swelling"],
            ["Methyldopa", "250 mg oral BD-TDS, max 3 g", "Stop about 2 days after birth", "Sleepiness, depression"],
            ["Nifedipine IR", "10, 20, 20 mg oral", "Every 20 min, acute", "Never sublingual"],
            ["Labetalol IV", "20, 40, 80 mg", "Every 10 min, max about 300 mg", "Slow pulse, wheeze"],
            ["Hydralazine IV", "5 mg, then 5-10 mg", "Every 20 min, max about 20 mg", "Fast pulse, sudden fall"],
            ["Enalapril", "5-20 mg oral daily", "After birth only", "High potassium; contraception"],
          ],
        },
        {
          heading: "Match the drug to the woman",
          columns: ["Problem", "Use", "Avoid"],
          rows: [["Asthma", "Nifedipine", "Labetalol"], ["Fast pulse", "Labetalol", "Hydralazine"], ["Depression", "Labetalol or nifedipine", "Methyldopa"], ["Breastfeeding", "Enalapril, amlodipine", "ARB, routine diuretic"]],
        },
        {
          heading: "CHIPS v CHAP",
          columns: ["Trial", "Compared", "Result"],
          rows: [["CHIPS 2015", "Diastolic 85 v 100", "Severe BP 27.5% v 40.6%; baby same"], ["CHAP 2022", "Under 140/90 v only if severe", "Poor outcome 30.2% v 37.0%"]],
        },
      ],
      remember: [
        "New Little Mothers Have: Nifedipine, Labetalol, Methyldopa, Hydralazine.",
        "CHIPS: tight is safe. CHAP: treat at 140/90.",
        "Nifedipine 10-20-20 by 20 minutes; labetalol 20-40-80 by 10 minutes.",
        "Wheeze: no labetalol. Low mood: no methyldopa.",
        "Enalapril: banned before birth, useful after birth.",
        "Magnesium stops fits, not high BP.",
      ],
    },
  },
};

export default revision;
