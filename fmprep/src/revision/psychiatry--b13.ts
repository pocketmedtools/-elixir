import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-mixed-anxiety-depression": {
    checked: "2026-12",
    updated: [
      "ICD-11: mixed depressive and anxiety disorder (6A73) now sits with mood disorders; symptoms on most days for 2 weeks",
      "WHO mhGAP 2023: new anxiety module - psychological therapy, SSRIs, stress management, exercise, collaborative care",
      "NICE NG222 2022: treat depression first when it has anxiety symptoms; consider treating a full anxiety disorder first",
    ],
    master: {
      heading: "Mixed anxiety and depression in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Both symptom sets, most days for 2 weeks, neither at its own threshold, with distress or lost function (ICD-11 6A73)"],
        ["Burden", "One-month prevalence 8.8% in one survey; Indian treatment gap about 79% (depression) and 83% (anxiety)"],
        ["Presentation", "Palpitations, headache, body ache, poor sleep, tiredness, 'tension', 'ghabrahat'"],
        ["Must ask", "Suicide, past mania, psychosis, substances, violence, drugs, pregnancy"],
        ["PHQ-9", "5 mild, 10 moderate, 15 moderately severe, 20 severe"],
        ["GAD-7", "5 mild, 10 moderate, 15 severe"],
        ["Tests", "Haemoglobin, TSH, glucose; ECG if palpitations or QT drug"],
        ["Steps 1-2", "Psychoeducation, exercise, guided self-help, behavioural activation, problem-solving"],
        ["Step 3", "CBT or SSRI: sertraline 25 then 50 mg, or escitalopram 5 then 10 mg"],
        ["Step 4", "Psychiatrist: risk, psychosis, bipolar, two failed treatments"],
        ["Follow-up", "2 weeks, then every 2-4 weeks; remission is both scores under 5; continue at least 6 months"],
        ["Avoid", "Benzodiazepine beyond 2-4 weeks; SSRI-clonazepam fixed combinations"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From body symptoms to diagnosis",
        steps: [
          { label: "Repeated visits with unexplained symptoms", detail: "Palpitations, aches, fatigue, poor sleep" },
          { label: "Exclude physical causes once", detail: "Examination, haemoglobin, TSH, glucose, ECG if indicated" },
          { label: "Give PHQ-9 and GAD-7 together", detail: "10 or more on either needs a diagnostic interview" },
          { label: "Ask about suicide and past mania", detail: "Same-day referral if there is a plan or psychosis", tone: "warn" },
          { label: "Is either full threshold met?", detail: "Yes: depression or a named anxiety disorder", tone: "decision" },
          { label: "Neither met but function lost", detail: "Mixed depressive and anxiety disorder (6A73)", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepped care",
        caption: "Least intensive effective step first; start higher if severe",
        steps: [
          { label: "Step 1: everyone", detail: "Explain, lifestyle, active monitoring, review in 2 weeks" },
          { label: "Step 2: mild or persistent", detail: "Guided self-help, behavioural activation, problem-solving" },
          { label: "Step 3: moderate or step 2 failed", detail: "CBT or SSRI: sertraline 50 mg or escitalopram 10 mg", tone: "decision" },
          { label: "Step 4: severe, risky or resistant", detail: "Psychiatrist, combined treatment, admission", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Depression, anxiety or mixed?",
        columns: ["Feature", "Depression", "Anxiety", "Mixed (6A73)"],
        rows: [
          ["Core", "Low mood, anhedonia", "Worry, fear", "Both, each subthreshold"],
          ["Sleep", "Early waking", "Cannot fall asleep", "Either or both"],
          ["Duration", "2 weeks", "Months (GAD)", "2 weeks"],
          ["Scale", "PHQ-9", "GAD-7", "Both"],
          ["First treatment", "CBT or SSRI by severity", "CBT or SSRI", "Low-intensity steps first"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Both depressive and anxiety symptoms on **most days for 2 weeks**, neither enough for its own diagnosis.",
            "ICD-11 code **6A73**, now grouped with mood disorders.",
            "DSM-5-TR has no such category; it uses the specifier **'with anxious distress'**.",
            "The combination is **more disabling** and riskier for suicide than either alone.",
            "In India about **4 in 5** people with these disorders get no treatment.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Loss** tends to cause depression, **threat** causes anxiety, and both together cause the mixed state.",
            "Look for debt, violence at home, a drinking spouse, chronic illness and recent delivery.",
            "Check culprits: steroids, salbutamol, thyroid excess, caffeine, alcohol, and **benzodiazepine withdrawal**.",
            "Shared genes and a shared **serotonin-noradrenaline** pathway explain why one SSRI helps both.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Patients bring the body: **palpitations, headache, muscle tension, gas, fatigue, poor sleep**.",
            "Listen for local words such as **'tension'** and **'ghabrahat'**.",
            "Trouble falling asleep suggests anxiety; **early waking** suggests depression.",
            "Three or more visits with normal tests should prompt **PHQ-9 and GAD-7**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**PHQ-9**: 5 mild, 10 moderate, 15 moderately severe, 20 severe.",
            "**GAD-7**: 5 mild, 10 moderate, 15 severe.",
            "A score of **10 or more** on either needs a proper interview.",
            "Any positive **item 9** needs a suicide assessment the same day.",
            "Do haemoglobin, TSH and glucose once, then **stop testing**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Full **major depression**, generalised anxiety or panic disorder take priority over the mixed label.",
            "**Adjustment disorder** follows a clear stressor and settles when it ends.",
            "**Bipolar disorder**: ask about past days of high energy with little sleep.",
            "Medical mimics are thyroid disease, anaemia, arrhythmia, sleep apnoea and withdrawal.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Step 1**: explain the body-mind link, exercise, sleep, less caffeine, review in 2 weeks.",
            "**Step 2**: guided self-help, behavioural activation, problem-solving or relaxation for 6-8 weeks.",
            "Do **not** start an antidepressant routinely for mild symptoms.",
            "Depression with anxiety symptoms: **treat depression first**.",
            "Full anxiety disorder with depression: consider treating the **anxiety disorder first**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Step 3**: CBT or an SSRI, chosen with the patient.",
            "**Sertraline 25 mg then 50 mg**, or **escitalopram 5 mg then 10 mg**, once daily.",
            "Warn of jitteriness in the first 1-2 weeks; benefit comes in **2-6 weeks**.",
            "Benzodiazepines only in crisis, for **2-4 weeks at most**.",
            "Avoid fixed-dose SSRI with clonazepam or etizolam.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy and breastfeeding**: therapy first; sertraline if a drug is needed.",
            "**Older people**: half dose, check sodium at 2-4 weeks, watch for falls.",
            "**Adolescents**: therapy first; fluoxetine if needed, with weekly review.",
            "**Heart disease**: sertraline is preferred.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Repeat both scales every 2-4 weeks; a **50% fall** is response, **under 5** is remission.",
            "Continue the drug **at least 6 months** after remission, then taper.",
            "Refer for suicidal plan, psychosis, suspected bipolar disorder or **two failed treatments**.",
            "**Tele-MANAS 14416** and the District Mental Health Programme give support.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO mhGAP 2023** added a new anxiety module with exercise, stress management and collaborative care.",
            "**MANAS (Goa)**: lay counsellor-led stepped care cut prevalence by 30%.",
            "NICE reviewed its 2022 depression guideline and left it unchanged.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline", "25 mg oral daily, then 50 mg (max 200 mg)", "At least 6 months after remission", "Nausea, jitteriness, low sodium, sexual dysfunction"],
            ["Escitalopram", "5 mg oral daily, then 10 mg (max 20 mg)", "At least 6 months after remission", "QTc prolongation; 10 mg maximum in older people"],
            ["Venlafaxine XR", "37.5 mg oral daily, then 75-225 mg", "Second line", "Raised BP, discontinuation symptoms"],
            ["Mirtazapine", "15 mg oral at night, to 30-45 mg", "Poor sleep or appetite", "Sedation, weight gain"],
            ["Clonazepam", "0.25-0.5 mg oral at night", "Crisis only, up to 2-4 weeks", "Dependence, falls; avoid with alcohol or opioids"],
          ],
        },
        {
          heading: "Severity bands",
          columns: ["Grade", "PHQ-9", "GAD-7", "Step"],
          rows: [
            ["Mild", "5-9", "5-9", "1-2"],
            ["Moderate", "10-14", "10-14", "3"],
            ["Moderately severe", "15-19", "No such band", "3"],
            ["Severe", "20-27", "15-21", "4 (or 3 with close review)"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Condition", "Deciding feature"],
          rows: [
            ["Hyperthyroidism", "Weight loss with good appetite, low TSH"],
            ["Panic disorder", "Sudden attacks peaking in minutes"],
            ["Bipolar depression", "Past high-energy periods with little sleep"],
            ["Adjustment disorder", "Clear stressor, settles when it ends"],
            ["Withdrawal state", "Timing after the last drink or tablet"],
          ],
        },
      ],
      remember: [
        "Pair the scales: **PHQ-9 with GAD-7**, every time.",
        "Two safety questions before an SSRI: **suicide and past mania**.",
        "**5-10-15** works for both scales; PHQ-9 adds 20.",
        "Start **half dose** in the anxious patient.",
        "Benzodiazepines quieten anxiety but leave depression untreated.",
        "MANAS team: **lay counsellor, primary doctor, visiting specialist**.",
        "Watchful waiting means a **booked review**, not discharge.",
      ],
    },
  },
};

export default revision;
