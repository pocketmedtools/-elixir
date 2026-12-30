import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-multimorbidity": {
    checked: "2026-12",
    updated: [
      "ESC 2024: BP as low as reasonably achievable at 85 and over, or with marked frailty, postural symptoms or limited life expectancy",
      "ADA 2026: less stringent HbA1c goal below 8% for older people with several illnesses; ADA 2027 adds transitions of care",
      "Cochrane 2021: uncertain overall benefit of multimorbidity interventions; target depression and function",
    ],
    master: {
      heading: "Multimorbidity in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Two or more long-term conditions, no index disease"],
        ["Comorbidity", "Extra condition beside an index disease"],
        ["India", "32.1% of people aged 60 and over; Kerala 59.2% (LASI wave 1 analysis)"],
        ["Treatment burden", "Effect of the work of being a patient on function and wellbeing"],
        ["Mechanism", "Shared biology, loss of reserve, workload above capacity"],
        ["Who needs the approach", "15 or more medicines: use. 10-14: consider. Also frailty, falls, admissions"],
        ["Assess", "Disease burden, treatment burden, goals, mood, frailty, standing BP"],
        ["New symptom", "Think drug first, then disease"],
        ["Conflicts", "Drug-disease, drug-drug, target-target, advice-advice"],
        ["Plan", "Goals, 2-3 priorities, medicines, coordinator, follow-up, urgent care"],
        ["Organisation", "One visit, one blood sample, one refill date, one coordinator"],
        ["Evidence", "3D trial: quality of life unchanged, patient experience better"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing a patient with multimorbidity",
        steps: [
          { label: "Two or more long-term conditions", detail: "Physical or mental, no index disease" },
          { label: "High impact or high risk?", detail: "15+ medicines use; 10-14 consider; falls, frailty, admissions", tone: "decision" },
          { label: "Measure both burdens", detail: "Symptoms and function; tablets, visits, cost, side effects" },
          { label: "Ask what matters most", detail: "Record the goal in the patient's own words", tone: "good" },
          { label: "Check frailty, mood and standing BP", detail: "4 metres in over 5 s; PHQ-2; fall of 20/10 mmHg" },
          { label: "New symptom: is it a drug?", detail: "Avoid the prescribing cascade", tone: "warn" },
        ],
      },
      {
        kind: "cycle",
        heading: "The integrated care cycle",
        steps: [
          { label: "Establish burden", detail: "Disease and treatment" },
          { label: "Agree goals", detail: "Two or three priorities" },
          { label: "Review medicines", detail: "Stop, change, or choose one drug for two diseases" },
          { label: "Write one plan", detail: "Targets, coordinator, urgent care", tone: "good" },
          { label: "One combined review", detail: "1-4 weeks after a change, then every 3-6 months" },
        ],
      },
      {
        kind: "branch",
        heading: "Resolving a guideline conflict",
        root: "Two recommendations disagree",
        arms: [
          { label: "One choice may cause serious harm", tone: "warn", steps: ["Avoid it", "Example: oral NSAID in CKD"] },
          { label: "Benefit comes late", tone: "decision", steps: ["Compare time to benefit with life expectancy", "Relax or stop the preventive drug"] },
          { label: "Both are reasonable", tone: "good", steps: ["Follow the patient's goal", "Document the reason and review date"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Multimorbidity**: two or more long-term conditions in one person, with no index disease.",
          "**Comorbidity** is an extra condition beside a chosen index disease.",
          "**Complex multimorbidity**: three or more conditions affecting three or more body systems.",
          "LASI wave 1 analysis: **32.1%** of Indians aged 60 and over; Kerala 59.2%.",
          "**Treatment burden** is the effect of the work of being a patient.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Age**, female sex, poverty, low education and obesity.",
          "**Shared causes**: tobacco and visceral obesity damage several organs.",
          "**Treatment causes disease**: steroids cause diabetes; NSAIDs cause kidney injury.",
          "**Depression** works both ways with chronic disease.",
        ] },
        { title: "Pathophysiology", points: [
          "**Loss of reserve**: a small stress causes delirium, a fall or kidney injury.",
          "**Workload above capacity** leads to missed doses and poor control.",
          "Adding more drugs then **increases the overload**.",
          "**Minimally disruptive medicine** fits treatment to daily life.",
        ] },
        { title: "Classification that matters", points: [
          "**Concordant**: shared cause and treatment, such as diabetes with hypertension.",
          "**Discordant**: treatment of one may harm the other, such as heart failure with arthritis.",
          "**Dominant**: one serious illness sets the goals for all others.",
          "NICE NG56: **use** the approach at 15 or more medicines; **consider** at 10 to 14.",
        ] },
        { title: "Clinical features", points: [
          "Ask **'What bothers you most?'** and 'What would you like to be able to do?'",
          "Ask about **dose times, visits, travel, cost** and side effects.",
          "Ask which medicines are **skipped**, without blame.",
          "Screen for **depression, falls, memory loss**, poor hearing and poor vision.",
        ] },
        { title: "Examination", points: [
          "**Gait**: more than 5 seconds for 4 metres suggests frailty.",
          "**Timed Up and Go** over 12 seconds suggests frailty in outpatients.",
          "**Standing BP**: a fall of 20/10 mmHg is postural hypotension.",
          "Look for **drug effects**: oedema, bruising, tremor, slow pulse.",
        ] },
        { title: "Investigations", points: [
          "Take **one combined blood sample** before the review.",
          "**eGFR** is the most useful number because it changes many doses.",
          "Ask whether the result **will change what you do**.",
          "**HbA1c misleads** in anaemia, transfusion and advanced CKD.",
        ] },
        { title: "Treatment - first line", points: [
          "Steps: **burden, goals, medicines, one plan, review**.",
          "Limit each visit to **two or three priorities**.",
          "Choose **one drug for two diseases**, such as an ARB for BP and albuminuria.",
          "**Exercise, no tobacco, less salt, vaccines** and treating depression help many diseases.",
          "Relax BP and HbA1c targets when frail, and **write the reason**.",
        ] },
        { title: "Complications and red flags", points: [
          "**New confusion or a fall**: look for infection, low glucose, low sodium or a drug.",
          "**Hypoglycaemia on a sulfonylurea** with CKD needs admission.",
          "**Vomiting or diarrhoea**: pause metformin, SGLT2 inhibitor, ACE inhibitor or ARB, diuretic and NSAID.",
          "**Unexplained weight loss** must not be blamed on known disease.",
        ] },
        { title: "Referral and follow-up", points: [
          "Refer with **one clear question**, the goals and the medicine list.",
          "Review **1 to 4 weeks** after any drug change.",
          "Then **one combined visit** every 3 to 6 months.",
          "**3D trial**: experience improved, quality of life did not.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs that serve two conditions",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Telmisartan", "40-80 mg orally once daily", "Long term; bloods at 1-2 weeks", "High potassium; not in pregnancy"],
            ["Empagliflozin", "10 mg orally once daily", "Long term; pause when ill", "Genital infection, ketoacidosis"],
            ["Metformin", "500 mg once daily, up to 2 g/day orally", "Increase weekly", "Diarrhoea, low B12; not at eGFR below 30"],
            ["Bisoprolol", "1.25 mg, up to 10 mg orally once daily", "Double every 2 weeks in heart failure", "Slow pulse, heart block"],
            ["Sertraline", "25-50 mg, up to 200 mg orally once daily", "Review at 2 and 4 weeks", "Low sodium, bleeding with NSAID"],
          ],
        },
        {
          heading: "Conflicts and answers",
          columns: ["Conflict", "Risk", "Answer"],
          rows: [
            ["Arthritis with CKD", "NSAID kidney injury", "Exercise, topical NSAID, paracetamol"],
            ["Heart failure with COPD", "Beta-blocker withheld", "Bisoprolol, start low"],
            ["Diabetes with heart failure", "Pioglitazone fluid retention", "SGLT2 inhibitor if suitable"],
            ["BP target with falls", "Postural hypotension", "Reduce drugs, agree a looser target"],
            ["COPD flare with diabetes", "Steroid high glucose", "Short course with glucose checks"],
          ],
        },
        {
          heading: "Terms to separate",
          columns: ["Term", "Meaning"],
          rows: [
            ["Multimorbidity", "Two or more conditions, no index disease"],
            ["Comorbidity", "Extra condition beside an index disease"],
            ["Frailty", "Low reserve, large decline after small stress"],
            ["Polypharmacy", "Many regular medicines, often five or more"],
          ],
        },
      ],
      remember: [
        "**GOALS**: Goals, Overall burden, Adjust medicines, List one plan, Schedule one review.",
        "**One** visit, one sample, one refill date, one coordinator.",
        "New symptom: **drug first**, then disease.",
        "**Workload above capacity** looks like non-adherence.",
        "**15 use, 10 to 14 consider** (NICE NG56).",
        "Do not write five separate disease plans in the exam; write **one integrated plan**.",
      ],
    },
  },
};

export default revision;
