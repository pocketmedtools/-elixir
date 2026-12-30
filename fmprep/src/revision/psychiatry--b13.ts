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
  "psychiatry-psychosis-first-episode": {
    checked: "2026-12",
    updated: [
      "INTEGRATE 2025: choose by side effects, switch early, clozapine after two failures, metformin early with olanzapine or clozapine",
      "WHO mhGAP 2023: continue treatment at least 12 months from remission of a first episode",
      "NICE CG178 (reviewed September 2026): 'loading dose' wording removed and rapid neuroleptisation clarified",
    ],
    master: {
      heading: "First-episode psychosis in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "First delusions, hallucinations or disorganisation; a syndrome, not yet schizophrenia"],
        ["DUP", "First psychotic symptom to adequate treatment; longer DUP means less remission"],
        ["Early signs", "Withdrawal, falling marks, poor hygiene, suspicion, talking to self, sleep reversal"],
        ["Exclude first", "Delirium, drugs, encephalitis, epilepsy, HIV, thyroid, medicines"],
        ["Risk", "Suicide, command voices, violence, neglect, abuse"],
        ["Tests", "CBC, glucose, electrolytes, calcium, renal, liver, TSH, lipids, drug screen; imaging and CSF if organic pointers"],
        ["Refer", "Every first episode, same day or within days"],
        ["Drug", "Aripiprazole 5 to 10-15 mg or risperidone 1 to 2-4 mg, one drug, low dose"],
        ["Trial", "Decide at about 4 weeks of a therapeutic dose; clozapine after two failures"],
        ["Duration", "At least 12 months from remission"],
        ["Psychosocial", "CBT, family intervention, return to study or work, stop cannabis"],
        ["Monitoring", "Weight weekly for 6 weeks; BP, glucose, lipids at 12 weeks and yearly"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "New psychosis in the clinic",
        steps: [
          { label: "Suspected first psychosis", detail: "Delusions, voices, disorganised speech or behaviour" },
          { label: "Is consciousness clear?", detail: "Clouded or fluctuating means delirium: admit", tone: "decision" },
          { label: "Organic pointers?", detail: "Fever, seizure, focal signs, dyskinesia: imaging, EEG, CSF", tone: "warn" },
          { label: "Assess risk and capacity", detail: "Suicide, command voices, violence, neglect", tone: "warn" },
          { label: "Baseline tests, weight, BP", detail: "Do not delay treatment for non-urgent tests" },
          { label: "Same-week psychiatric care", detail: "One low-dose antipsychotic plus family education", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment of the first episode",
        steps: [
          { label: "First drug, low dose", detail: "Aripiprazole 10-15 mg or risperidone 2-4 mg" },
          { label: "Review at about 4 weeks", detail: "Check adherence, dose and substance use", tone: "decision" },
          { label: "Second drug if no response", detail: "Different side-effect profile; metformin with olanzapine" },
          { label: "Clozapine after two failures", detail: "Specialist only, with blood count monitoring", tone: "warn" },
          { label: "Remission", detail: "Continue at least 12 months, then review", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "What could a first psychosis be?",
        root: "First-episode psychosis",
        arms: [
          { label: "Organic or drug", tone: "warn", steps: ["Delirium", "Encephalitis", "Epilepsy", "Cannabis, stimulants, steroids"] },
          { label: "Mood-related", steps: ["Mania with psychosis", "Psychotic depression", "Postpartum psychosis"] },
          { label: "Primary, short", steps: ["Acute and transient: under 3 months", "Peak within 2 weeks, no prodrome"] },
          { label: "Primary, persistent", steps: ["Schizophrenia", "Delusional disorder", "Schizoaffective disorder"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "First-ever **delusions, hallucinations or disorganised thinking**; keep the final label open.",
            "**DUP** runs from the first psychotic symptom to adequate antipsychotic treatment.",
            "Longer DUP means worse symptoms and a **lower chance of remission**.",
            "Peak age is the late teens to mid-20s, a little later in women.",
            "In Chennai, **1 in 4** patients saw a faith healer first.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Family history, birth complications, childhood trauma, migration and **early heavy cannabis use**.",
            "Culprit medicines: **steroids, levodopa, anticholinergics, isoniazid, efavirenz, levetiracetam**.",
            "Medical causes: encephalitis, epilepsy, HIV, syphilis, thyroid disease, lupus, Wilson disease.",
            "Excess striatal **dopamine** gives ordinary events false meaning, which becomes delusion.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Families report a **change from the previous self**: withdrawal, falling marks, poor hygiene.",
            "Prodrome has weak or brief symptoms with **insight partly kept**.",
            "Frank psychosis brings fixed beliefs, voices, muddled speech and talking to self.",
            "Always ask about **suicide and command voices**.",
            "A belief shared by the community is not a delusion.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Clouded consciousness** means delirium until proved otherwise.",
            "**Visual hallucinations** suggest an organic or drug cause.",
            "Seizure, orofacial movements and unstable BP suggest **anti-NMDA receptor encephalitis**.",
            "**Acute and transient psychosis**: no prodrome, peak in 2 weeks, under 3 months.",
            "Mood change first suggests **mania or psychotic depression**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Every case: CBC, glucose, electrolytes, calcium, renal, liver, **TSH**, lipids and urine drug screen.",
            "Add HIV, syphilis, B12 and a pregnancy test by risk.",
            "**Image** for focal signs, seizures, headache, head injury, HIV or later onset.",
            "**CSF and EEG** for fever, seizures, dyskinesia or catatonia.",
            "Record weight, waist and BP **before the first dose**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Refer every first episode** the same day or within days.",
            "Give **one antipsychotic at a low dose**, chosen by side effects.",
            "**Aripiprazole 5 mg to 10-15 mg**, or **risperidone 1 mg to 2-4 mg**.",
            "With olanzapine, start **metformin** early.",
            "Neither argue nor agree with delusions; acknowledge the distress.",
            "Do not give antipsychotics for a **prodrome alone**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Judge response at about **4 weeks** at a proper dose, then switch if needed.",
            "Offer **clozapine after two failed trials**.",
            "Continue **at least 12 months** from remission.",
            "Add CBT, **family intervention** and early return to study or work.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for danger, catatonia, refusal of food, suspected organic cause or no safe home.",
            "De-escalate, then offer oral **lorazepam 1-2 mg**.",
            "If needed, **haloperidol 2.5-5 mg with promethazine 25-50 mg IM**.",
            "Under the 2017 Act, emergency treatment is limited to **72 hours**.",
            "Fever, rigidity and confusion mean **neuroleptic malignant syndrome**: stop the drug.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Weight **weekly for 6 weeks**, then at 12 weeks and yearly.",
            "BP, glucose and lipids at baseline, **12 weeks** and yearly.",
            "Ask about akathisia, stiffness, sexual effects and mood at each visit.",
            "Agree a written plan for early signs: poor sleep, suspicion and withdrawal.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**INTEGRATE 2025** backs early switching, clozapine after two failures and early metformin.",
            "**WHO 2023** advises at least 12 months of treatment after remission.",
            "**NICE** changed only its loading-dose wording at the 2026 review.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Aripiprazole", "5 mg oral daily, to 10-15 mg", "At least 12 months from remission", "Akathisia, insomnia"],
            ["Risperidone", "1 mg oral at night, to 2-4 mg", "At least 12 months from remission", "Stiffness, raised prolactin"],
            ["Olanzapine", "5 mg oral at night, to 10-15 mg", "At least 12 months from remission", "Weight gain, diabetes; add metformin"],
            ["Haloperidol with promethazine", "2.5-5 mg with 25-50 mg IM", "Emergency only", "Dystonia, QTc prolongation; monitor every 15 minutes"],
            ["Lorazepam", "1-2 mg oral or IM", "Days only", "Sedation, breathing depression"],
          ],
        },
        {
          heading: "Primary psychosis or delirium?",
          columns: ["Feature", "Primary psychosis", "Delirium"],
          rows: [
            ["Onset", "Weeks to months", "Hours to days"],
            ["Consciousness", "Clear", "Clouded, fluctuating"],
            ["Hallucinations", "Voices", "Visual"],
            ["Vital signs", "Normal", "Often abnormal"],
          ],
        },
        {
          heading: "Names by duration",
          columns: ["Diagnosis", "Duration"],
          rows: [
            ["Acute and transient psychotic disorder (ICD-11)", "Under 3 months"],
            ["Brief psychotic disorder (DSM-5-TR)", "1 day to 1 month"],
            ["Schizophreniform disorder (DSM-5-TR)", "1-6 months"],
            ["Schizophrenia", "1 month (ICD-11), 6 months (DSM-5-TR)"],
          ],
        },
      ],
      remember: [
        "**Organic first**, risk second, label last.",
        "First episode, **half dose**.",
        "DUP ends with **treatment**, not with the first visit.",
        "**Two failures, then clozapine**.",
        "**Metformin goes in with olanzapine**.",
        "**12 months** from remission is the minimum.",
        "Young, seizure, dyskinesia: think **NMDA encephalitis**.",
      ],
    },
  },
  "psychiatry-dementia-bpsd": {
    checked: "2026-12",
    updated: [
      "FDA April 2026: dextromethorphan-bupropion approved for agitation in Alzheimer dementia, the first non-antipsychotic",
      "BMJ 2024: antipsychotics in dementia linked to pneumonia, kidney injury, fracture and heart failure as well as stroke",
      "NICE NG97 reviewed October 2025: recommendations unchanged",
    ],
    master: {
      heading: "BPSD in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Disturbed perception, thought, mood or behaviour in dementia; up to 90% at some time"],
        ["Burden", "Dementia in 7.4% of Indians aged 60 and over, about 8.8 million"],
        ["Clusters", "Hyperactivity, psychosis, mood, apathy, sleep and appetite"],
        ["Triggers", "PAIN-D: pain, ambience, infection or impaction, needs, drugs"],
        ["Exclude", "Delirium: change over hours or days, poor attention"],
        ["Assess", "ABC diary, drug review, bladder, bowel, pain, sight, hearing, caregiver"],
        ["Approach", "DICE: describe, investigate, create, evaluate"],
        ["Non-drug", "Routine, light, music, walks, validation, carer training, respite"],
        ["Drug", "Risperidone 0.25 mg twice daily, up to 6 weeks, only for severe distress or danger"],
        ["Risks", "Death 1.6 times, stroke, pneumonia HR 2.19, kidney injury HR 1.72, falls"],
        ["Avoid", "Haloperidol and risperidone in Lewy body disease; benzodiazepines, valproate, anticholinergics"],
        ["Review", "1-2 weeks, then at least every 6 weeks; stop if no benefit by 4 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Agitated person with dementia",
        steps: [
          { label: "New or worse behaviour", detail: "Describe it: what, when, where, with whom" },
          { label: "Sudden change or poor attention?", detail: "Yes: delirium, find the cause today", tone: "decision" },
          { label: "Search with PAIN-D", detail: "Pain, ambience, infection, needs, drugs" },
          { label: "Non-drug plan with the carer", detail: "Review in 1-2 weeks", tone: "good" },
          { label: "Still severe distress or danger?", detail: "Check for Lewy body disease, ECG, consent", tone: "decision" },
          { label: "Short trial of low-dose drug", detail: "Risperidone 0.25 mg twice daily; review every 6 weeks", tone: "warn" },
        ],
      },
      {
        kind: "cycle",
        heading: "The DICE cycle",
        steps: [
          { label: "Describe", detail: "Exact behaviour, ABC diary" },
          { label: "Investigate", detail: "Pain, infection, drugs, needs, carer, room" },
          { label: "Create", detail: "Plan with the carer, non-drug first" },
          { label: "Evaluate", detail: "Did it work, was it safe? Adjust" },
        ],
      },
      {
        kind: "compare",
        heading: "BPSD, delirium or depression",
        columns: ["Feature", "BPSD", "Delirium", "Depression"],
        rows: [
          ["Onset", "Weeks to months", "Hours to days", "Weeks"],
          ["Attention", "Fairly stable", "Poor, fluctuating", "Poor effort"],
          ["Mood", "Irritable, variable", "Fearful", "Low, guilty"],
          ["First step", "ABC diary, triggers", "Treat the cause today", "Risk check, therapy"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "BPSD are disturbed **mood, perception, thought and behaviour** in dementia.",
            "**Up to 90%** of patients have them at some time.",
            "Dementia affects **7.4%** of Indians aged 60 and over, about 8.8 million.",
            "BPSD, more than memory loss, **exhausts the caregiver**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Behaviour often signals an **unmet need**.",
            "Use **PAIN-D**: Pain, Ambience, Infection or impaction, Needs, Drugs.",
            "**Anticholinergics and benzodiazepines** are common culprits.",
            "Arguing, rushing and noise make it worse.",
            "Loss of frontal control and of **serotonin and acetylcholine** lies behind the symptoms.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Clusters: **hyperactivity, psychosis, mood, apathy, sleep and appetite**.",
            "**Alzheimer disease**: apathy early, delusions of theft and agitation later.",
            "**Lewy body dementia**: formed visual hallucinations, fluctuation, parkinsonism.",
            "**Frontotemporal dementia**: disinhibition, loss of empathy, craving for sweets.",
            "**Sundowning** is restlessness that starts in late afternoon.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Test **attention first**; a sudden change is delirium until proved otherwise.",
            "Keep an **ABC diary**: antecedent, behaviour, consequence.",
            "Feel for a **full bladder and loaded colon**; check mouth, ears, skin and hips.",
            "Look for **parkinsonism**, because it changes the drug choice.",
            "Ask the caregiver how they are coping, and look for **abuse**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "CBC, glucose, electrolytes, calcium, renal tests and TSH for a new change.",
            "Test urine only with symptoms or fever; **bacteriuria alone is not a cause**.",
            "**CT head** after a fall, on anticoagulants or with focal signs.",
            "**ECG** before an antipsychotic or citalopram.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **DICE**: Describe, Investigate, Create, Evaluate.",
            "Treat pain with regular **paracetamol**, relieve constipation, stop culprit drugs.",
            "**Do not argue**; validate the feeling and distract.",
            "Fixed routine, morning daylight, walks, favourite **music**, good lighting.",
            "**Train and support the caregiver** and arrange respite.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Drugs are only for **severe distress, danger or failed non-drug care**.",
            "**Risperidone 0.25 mg twice daily**, usually to 0.5 mg twice daily, for up to 6 weeks.",
            "**Quetiapine 12.5-25 mg** at night if there is parkinsonism.",
            "Review at 1-2 weeks, then **at least every 6 weeks**; stop if no benefit by 4 weeks.",
            "Drugs do **not** help wandering, calling out or repeated questions.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Antipsychotics raise **death about 1.6 times**.",
            "**Pneumonia HR 2.19**, kidney injury HR 1.72, plus stroke, clots and fracture.",
            "Risk is **highest in the first week**.",
            "**Lewy body disease**: haloperidol or risperidone can cause fatal rigidity.",
            "Avoid benzodiazepines, **valproate** and anticholinergics.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer for danger, psychosis, suspected Lewy body or frontotemporal disease.",
            "Admit for delirium, refusal of fluids, suspected abuse or carer collapse.",
            "Resources: **ARDSI, Elderline 14567, Tele-MANAS 14416**.",
            "Track falls, weight, swallowing, stiffness and caregiver strain.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Dextromethorphan-bupropion** gained FDA approval in April 2026, the first non-antipsychotic for this use.",
            "**Brexpiprazole** 2 mg, maximum 3 mg, was FDA approved in 2023.",
            "Check Indian approval before using either drug.",
            "NICE left its dementia guideline unchanged in October 2025.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Risperidone", "0.25 mg oral twice daily, to 0.5 mg twice daily", "Up to 6 weeks", "Stroke, death, stiffness; not in Lewy body disease"],
            ["Quetiapine", "12.5-25 mg oral at night", "Stop by 4 weeks if no benefit", "Sedation, low BP on standing, falls"],
            ["Haloperidol", "0.25-0.5 mg oral or IM", "Emergency single doses", "Stiffness, QTc; never in Lewy body disease"],
            ["Sertraline", "25 mg oral daily, to 50-100 mg", "Review at 6-8 weeks", "Low sodium, falls"],
            ["Rivastigmine", "1.5 mg oral twice daily or 4.6 mg/24 h patch", "Long term if helpful", "Nausea, slow pulse; useful in Lewy body disease"],
          ],
        },
        {
          heading: "Which symptoms respond to drugs?",
          columns: ["Symptom", "Drug response", "Better answer"],
          rows: [
            ["Severe aggression", "Modest", "Treat triggers, then short risperidone"],
            ["Distressing psychosis", "Modest", "Exclude delirium, then short trial"],
            ["Wandering", "None", "Escorted walks, identity card"],
            ["Repeated questions", "None", "Calm answer, distraction"],
            ["Rejection of care", "None", "Warmth, privacy, pain relief"],
          ],
        },
        {
          heading: "Clues to the type of dementia",
          columns: ["Type", "Behaviour clue", "Drug warning"],
          rows: [
            ["Alzheimer", "Apathy, theft delusions, agitation", "Risperidone short term only"],
            ["Lewy body", "Visual hallucinations, fluctuation", "No haloperidol or risperidone"],
            ["Frontotemporal", "Disinhibition, sweet craving", "No cholinesterase inhibitor"],
            ["Vascular", "Depression, lability", "Antipsychotic adds stroke risk"],
          ],
        },
      ],
      remember: [
        "**PAIN-D** before any pill.",
        "**DICE**: Describe, Investigate, Create, Evaluate.",
        "**ABC**: Antecedent, Behaviour, Consequence.",
        "Sudden change equals **delirium**.",
        "Lewy body: **no haloperidol**, think rivastigmine.",
        "Every antipsychotic needs a **target, consent, review date and stop date**.",
        "Worse on an antipsychotic? Think **akathisia**.",
        "Treat two people: **patient and caregiver**.",
      ],
    },
  },
  "psychiatry-smokeless-tobacco-areca": {
    checked: "2026-12",
    updated: [
      "WHO 2024: first clinical guideline on stopping tobacco, covering all products including smokeless",
      "Cochrane 2025: counselling (RR 1.76) and varenicline (RR 1.35) help smokeless users; nicotine replacement evidence is low certainty",
      "IARC 2024: about 1 in 3 oral cancers worldwide is due to smokeless tobacco or areca nut",
    ],
    master: {
      heading: "Smokeless tobacco and areca in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Tobacco used without burning; areca nut is a separate addictive carcinogen"],
        ["Burden", "21.4% of Indian adults; about 83,400 attributable oral cancers in India in 2022"],
        ["Products", "Khaini, gutkha, zarda, mawa, betel quid, mishri, gul"],
        ["Mechanism", "Lime speeds nicotine entry; nitrosamines damage DNA; arecoline and copper cause fibrosis"],
        ["Ask", "Tobacco or supari in any form, time to first use, number a day"],
        ["Look", "All oral sites, bands, induration, mouth opening, neck nodes"],
        ["Premalignant", "Leukoplakia, erythroplakia (highest risk), submucous fibrosis"],
        ["Refer", "Ulcer over 3 weeks, red patch, hard lesion, node, opening under 3 fingers"],
        ["Quit plan", "5 A's, quit date, 4 D's, stop areca too, quitline 1800-11-2356"],
        ["Drugs", "Varenicline to 1 mg twice daily for 12 weeks; gum 2 or 4 mg; patch if mouth is sore"],
        ["Fibrosis", "Stop areca, exercises, nutrition, injections, surgery; 4-6% malignant change"],
        ["Prevention", "Oral check every 5 years from 30 to 65; COTPA; state gutkha bans"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Every visit: ask, look, act",
        steps: [
          { label: "Ask about tobacco or supari in any form", detail: "Type, number, time to first use" },
          { label: "Two-minute mouth and neck check", detail: "All sites, feel lesions, measure opening" },
          { label: "Suspicious lesion?", detail: "Red patch, hard area, ulcer over 3 weeks, node", tone: "decision" },
          { label: "Yes: refer for biopsy", detail: "Cancer unit within 2 weeks", tone: "warn" },
          { label: "All users: brief advice and quit date", detail: "Stop tobacco and areca together" },
          { label: "Counselling plus drug if dependent", detail: "Review week 1, then 1, 3, 6, 12 months", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Quitting ladder",
        steps: [
          { label: "Brief advice", detail: "30 seconds to 3 minutes at every contact" },
          { label: "Counselling and quitline", detail: "1800-11-2356; RR 1.76 for counselling" },
          { label: "Add varenicline", detail: "0.5 mg rising to 1 mg twice daily for 12 weeks", tone: "good" },
          { label: "Or nicotine replacement", detail: "Gum 2 or 4 mg; patch if mouth sore or stiff" },
          { label: "Relapse or heavy dependence", detail: "Tobacco Cessation Centre, new date", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "White, red or stiff?",
        columns: ["Feature", "Leukoplakia", "Erythroplakia", "Submucous fibrosis"],
        rows: [
          ["Look", "White, not scraped off", "Velvety red", "Pale with bands"],
          ["Main cause", "Tobacco", "Tobacco, alcohol", "Areca nut"],
          ["Cancer risk", "Moderate", "Highest", "About 4-6%"],
          ["Action", "Biopsy", "Urgent biopsy", "Stop areca, exercises, review"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Smokeless tobacco is **chewed, held, rubbed or sniffed** without burning.",
            "**Areca nut (supari)** is addictive and carcinogenic even without tobacco.",
            "**21.4%** of Indian adults use smokeless tobacco, twice as many as smoke.",
            "About **83,400** oral cancers in India in 2022 were due to these habits.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Cheap sachets, sweet flavours, social custom, long work hours and health myths.",
            "Women often use **mishri or gul** as a tooth cleaner.",
            "Children start with **sweet supari** and move to gutkha.",
            "Smoking, alcohol, depression and low schooling often go together.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Lime** raises pH, so nicotine crosses the mucosa faster.",
            "Nicotine releases **dopamine**, which drives repeated use.",
            "**Nitrosamines (NNN, NNK)** damage DNA and cause cancer.",
            "**Arecoline and copper** increase and cross-link collagen, causing submucous fibrosis.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about **tobacco in any form**, time to first use and overnight use.",
            "First use **within 30 minutes of waking** means high dependence.",
            "Burning with spicy food and stiff opening suggest **submucous fibrosis**.",
            "**Ulcer over 3 weeks**, ear pain or a neck lump suggests cancer.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Check lips, cheeks, grooves, gums, tongue, floor of mouth, palate and throat.",
            "**Feel** every lesion for hardness, and feel the neck nodes.",
            "Mouth opening should admit **three of the patient's own fingers**.",
            "**Red patch** is more dangerous than white.",
            "Candidiasis scrapes off; leukoplakia does not.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use the **5 A's**: Ask, Advise, Assess, Assist, Arrange.",
            "Set a quit date within 2 weeks; stop **tobacco and areca together**.",
            "**4 D's**: Delay, Deep breathing, Drink water, Do something else.",
            "Use saunf or cardamom as a substitute, **never supari**.",
            "Give the **quitline number 1800-11-2356**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Varenicline** 0.5 mg rising over a week to 1 mg twice daily, for 12 weeks.",
            "**Gum 4 mg** if first use is within 30 minutes of waking, otherwise 2 mg.",
            "Use a **patch** if the mouth is sore or stiff.",
            "No drug is approved for areca dependence alone.",
            "Submucous fibrosis: exercises, nutrition, specialist injections, surgery if severe.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: counselling first; avoid varenicline and bupropion.",
            "**eGFR below 30**: varenicline 0.5 mg twice daily at most.",
            "**Seizure disorder**: never bupropion.",
            "**Limited mouth opening** is a difficult airway; warn the anaesthetist.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer red patches, hard lesions, ulcers over **3 weeks**, nodes and poor mouth opening.",
            "Contact in **week 1**, then at 1, 3, 6 and 12 months.",
            "Check premalignant lesions every **3-6 months**.",
            "Submucous fibrosis turns malignant in about **4-6%**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2024** guideline covers smokeless products as well as smoking.",
            "**Cochrane 2025**: counselling and varenicline help smokeless users quit.",
            "National programme: mouth check **every 5 years from age 30 to 65**.",
            "Karnataka, Gujarat and Odisha acted against gutkha again in **2026**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Varenicline", "0.5 mg oral daily for 3 days, twice daily for 4 days, then 1 mg twice daily", "12 weeks", "Nausea, vivid dreams; reduce if eGFR below 30"],
            ["Nicotine gum", "2 mg or 4 mg every 1-2 hours, chew and park", "8-12 weeks, then taper", "Hiccups, jaw ache; unsuitable in stiff mouth"],
            ["Nicotine patch", "21 mg/24 h on skin, then 14 mg, then 7 mg", "6 + 2 + 2 weeks", "Skin rash, poor sleep"],
            ["Bupropion SR", "150 mg oral daily for 3 days, then twice daily", "7-12 weeks", "Insomnia; never with seizures or eating disorder"],
          ],
        },
        {
          heading: "Submucous fibrosis groups",
          columns: ["Group", "Mouth opening", "Care"],
          rows: [
            ["I", "Over 35 mm", "Stop habit, review"],
            ["II", "26-35 mm", "Exercises, antioxidants"],
            ["III", "15-25 mm", "Specialist injections"],
            ["IVA", "Under 15 mm", "Surgery and exercises"],
            ["IVB", "With another premalignant or malignant lesion", "Cancer pathway"],
          ],
        },
        {
          heading: "Mouth lesion differential",
          columns: ["Lesion", "Key clue"],
          rows: [
            ["Leukoplakia", "White, does not scrape off"],
            ["Candidiasis", "Scrapes off, red base"],
            ["Lichen planus", "Lacy lines on both cheeks"],
            ["Aphthous ulcer", "Painful, soft, heals in under 2 weeks"],
            ["Cancer", "Hard, bleeds, over 3 weeks"],
          ],
        },
      ],
      remember: [
        "Ask **'tobacco in any form'**, not 'do you smoke?'",
        "**Three fingers, three weeks**: poor opening or a lasting ulcer means refer.",
        "**Red beats white** for danger.",
        "Tobacco-free pan masala is **not** safe.",
        "Stiff mouth: **patch, not gum**.",
        "**4 D's**: Delay, Deep breathing, Drink water, Do something else.",
        "Vitamins for a non-healing ulcer waste the curable weeks.",
      ],
    },
  },
};

export default revision;
