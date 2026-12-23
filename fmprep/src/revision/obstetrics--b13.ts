import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-gdm-postpartum": {
    checked: "2026-10",
    updated: [
      "ACC pathway 2026: postpartum visit at 7-10 days, cardiometabolic screen by 6-12 weeks, consider BP drugs from 130/80",
      "ADA Standards 2026: OGTT at 4-12 weeks, then every 1-3 years for life",
      "AHA/ACC 2025 hypertension guideline: goal under 130/80 and postpartum BP follow-up",
      "WHO 2025: first global guideline on diabetes in pregnancy",
    ],
    master: {
      heading: "After GDM and HDP - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Idea", "Pregnancy is a stress test; GDM and HDP predict lifelong disease"],
        ["Risk after GDM", "Type 2 diabetes about 10 times; CVD about 2 times; recurs in half"],
        ["Risk after pre-eclampsia", "Heart failure 4 times, coronary disease 2.5, stroke 1.8; recurs up to 1 in 6"],
        ["0-72 hours", "Stop GDM drugs, check glucose; BP 4 times daily"],
        ["7-10 days", "BP, symptoms, drugs, feeding, mood"],
        ["6-12 weeks", "75 g OGTT, lipids, creatinine, urine protein, BMI, waist"],
        ["OGTT", "Normal under 100/140; prediabetes 100-125 or 140-199; diabetes 126 or 200"],
        ["HbA1c", "Unreliable for about 3 months after birth"],
        ["Prediabetes", "7% weight loss, 150 min/week, metformin; yearly test"],
        ["BP drugs", "Nifedipine ER, amlodipine, enalapril, labetalol; change methyldopa"],
        ["After 12 weeks", "BP still 140/90 is chronic hypertension; proteinuria needs a nephrologist"],
        ["Lifelong", "Yearly BP and weight; glucose every 1-3 years; goal under 130/80"],
        ["Next pregnancy", "24-month gap, glucose first, aspirin 150 mg from 12 weeks"],
        ["Programme", "Enrol in NP-NCD even under 30; link to infant vaccine visits"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "After GDM: from delivery to lifelong care",
        steps: [
          { label: "Delivery: stop insulin and metformin", detail: "Check glucose for 24-72 hours" },
          { label: "Glucose in diabetic range?", tone: "warn", detail: "Fasting 126 or random 200 and above: treat as diabetes" },
          { label: "75 g OGTT at 4-12 weeks", tone: "decision", detail: "Fasting and 2-hour; link to infant vaccine visit" },
          { label: "Normal", tone: "good", detail: "Under 100 and under 140: test every 1-3 years" },
          { label: "Prediabetes", tone: "decision", detail: "100-125 or 140-199: 7% weight loss, metformin, yearly test" },
          { label: "Diabetes", tone: "warn", detail: "126 or 200 and above: confirm, treat, screen eyes and kidneys" },
          { label: "Before next pregnancy", detail: "Glucose test, healthy weight, folic acid" },
        ],
      },
      {
        kind: "ladder",
        heading: "After HDP: BP care step by step",
        steps: [
          { label: "BP 4 times daily in hospital", detail: "Aim under 140/90 before discharge" },
          { label: "Check by 72 hours and by 7-10 days", tone: "decision", detail: "BP peaks on days 3-6" },
          { label: "Start or adjust one drug", detail: "Nifedipine ER 30-60 mg or enalapril 5-20 mg daily" },
          { label: "160/110 or severe symptoms", tone: "warn", detail: "Nifedipine 10 mg oral or labetalol 20 mg IV; magnesium; admit" },
          { label: "6-12 weeks: BP, urine, creatinine, lipids, glucose", detail: "Taper drugs if under 130/80" },
          { label: "Yearly for life", tone: "good", detail: "Goal under 130/80 if chronic hypertension" },
        ],
      },
      {
        kind: "compare",
        heading: "GDM and HDP follow-up side by side",
        columns: ["Feature", "After GDM", "After HDP"],
        rows: [
          ["First check", "Glucose in 24-72 h", "BP by 72 h"],
          ["Key test", "75 g OGTT", "BP, urine protein, creatinine"],
          ["Main later disease", "Type 2 diabetes", "Hypertension, heart failure, stroke"],
          ["Drug that prevents", "Metformin if prediabetes", "BP control; aspirin next pregnancy"],
          ["Lifelong check", "Glucose every 1-3 years", "BP every year"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["GDM and HDP are **early warnings** of lifelong disease.", "**Type 2 diabetes** risk is about 10 times higher after GDM.", "**Heart failure** risk is about 4 times higher after pre-eclampsia.", "In South Asia **8.9%** had diabetes about six months after GDM."] },
        { title: "Causes and risk factors", points: ["**After GDM**: insulin use, early diagnosis, obesity, family history.", "**After HDP**: preterm, severe or repeated disease; both together is worst.", "Use Indian cut-offs: **BMI 23**, waist **80 cm**."] },
        { title: "Pathophysiology", points: ["Pregnancy is a **stress test** for beta cells and blood vessels.", "Glucose falls after birth, but the **beta-cell defect stays**.", "BP **peaks on days 3-6** as fluid returns to the circulation.", "**HbA1c** is unreliable for three months after birth."] },
        { title: "Clinical features", points: ["Ask about **headache, vision, upper abdominal pain, breathlessness**.", "Breathless when lying flat: think of **peripartum cardiomyopathy**.", "Thirst, polyuria and thrush suggest diabetes.", "Check BP, weight, waist, urine, feeding and mood."] },
        { title: "Investigations", points: ["**75 g OGTT at 4-12 weeks**, fasting and 2-hour.", "**Diabetes**: fasting 126 or 2-hour 200 mg/dL and above.", "**Prediabetes**: fasting 100-125 or 2-hour 140-199 mg/dL.", "Both groups: **lipids, creatinine, urine protein** by 12 weeks."] },
        { title: "Treatment - first line", points: ["**Stop** GDM drugs at delivery and check glucose.", "**Breastfeed**, lose 7% weight, walk 150 minutes a week.", "**Nifedipine ER, amlodipine or enalapril** for BP; labetalol if no asthma.", "Change **methyldopa** within two days of birth."] },
        { title: "Treatment - next steps", points: ["**Prediabetes**: metformin 500 mg, rising to 850 mg twice daily.", "**Diabetes**: treat as type 2 and check eyes, kidneys and feet.", "Avoid **statins, SGLT2 inhibitors and GLP-1 agonists** while breastfeeding."] },
        { title: "Inpatient / emergency care", points: ["**160/110**: nifedipine 10 mg oral or labetalol 20 mg IV within an hour.", "**Fit or severe symptoms**: magnesium sulphate, up to six weeks after birth.", "**Ketones or vomiting** with high glucose: type 1 diabetes, admit."] },
        { title: "Referral and follow-up", points: ["BP by **72 hours** and **7-10 days**; high after 12 weeks is chronic.", "Glucose every **1-3 years**; BP every **year**; goal under 130/80.", "Next pregnancy: glucose first, **aspirin 150 mg** from 12 weeks.", "Enrol in **NP-NCD** even if she is under 30."] },
        { title: "Latest updates", points: ["**ACC 2026**: 7-10 day visit; consider BP drugs from 130/80.", "**ADA 2026**: OGTT at 4-12 weeks; India uses 6 weeks.", "**POP-HT 2023**: home BP with guided treatment lowers later BP."] },
      ],
      tables: [
        {
          heading: "Drugs after GDM and HDP",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nifedipine ER", "30-60 mg oral once daily", "Until BP settles", "Headache, ankle swelling"],
            ["Amlodipine", "5-10 mg oral once daily", "Until BP settles or long term", "Ankle swelling"],
            ["Enalapril", "5-20 mg oral daily", "Creatinine, potassium in 1-2 weeks", "Cough; needs contraception"],
            ["Labetalol", "100-200 mg oral twice daily", "Reduce as BP falls", "Not in asthma"],
            ["Metformin", "500 mg, up to 850 mg twice daily", "Long term", "Diarrhoea, low B12"],
            ["Aspirin", "150 mg oral at night", "Next pregnancy, 12-36 weeks", "Bleeding, ulcer"],
          ],
        },
        {
          heading: "Postpartum OGTT",
          columns: ["Result", "Fasting", "2-hour", "Next step"],
          rows: [
            ["Normal", "Under 100", "Under 140", "Every 1-3 years"],
            ["Prediabetes", "100-125", "140-199", "Lifestyle, metformin, yearly"],
            ["Diabetes", "126 or more", "200 or more", "Confirm and treat"],
          ],
        },
        {
          heading: "High BP or breathless after birth",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Pre-eclampsia", "Headache, first week", "Platelets, ALT, urine"],
            ["Cardiomyopathy", "Orthopnoea, S3", "Echo"],
            ["Pulmonary embolism", "Sudden, calf pain", "CT angiogram"],
            ["Venous thrombosis of brain", "Headache, fit", "MR venography"],
          ],
        },
      ],
      remember: [
        "**The placenta leaves; the risk stays.**",
        "**OGTT, not HbA1c**, before 12 weeks.",
        "**72 and 10**: BP by 72 hours and by 10 days.",
        "**10-4-2**: diabetes after GDM, heart failure, then heart disease and stroke after pre-eclampsia.",
        "**Enalapril** suits breastfeeding, not the next conception.",
        "Take the **pregnancy history** in every woman with diabetes or high BP.",
        "Use the **vaccine visit** to do the mother's OGTT.",
      ],
    },
  },
};

export default revision;
