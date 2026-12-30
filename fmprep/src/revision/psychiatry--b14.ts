import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-postpartum-psychiatric": {
    checked: "2026-12",
    updated: [
      "J Clin Psychiatry 2026 meta-analysis: lithium prevents postpartum recurrence of mood disorders, though data are limited.",
      "NICE CG192 (last updated 2020) remains in force: assessment within 4 hours, no valproate.",
      "MHCA 2017 section 21(2): a child under 3 years ordinarily stays with the admitted mother.",
    ],
    master: {
      heading: "Postpartum psychosis at a glance",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Abrupt psychosis, mania or mixed state, usually within 2 weeks of childbirth"],
        ["Frequency", "1-2 per 1000 births"],
        ["Risk factors", "Bipolar disorder (37% relapse), past episode (31%), family history, first birth, stopped drugs"],
        ["Mechanism", "Hormone withdrawal and sleep loss in a bipolar-prone brain; immune factors"],
        ["Early signs", "Cannot sleep even when the baby sleeps; restless, elated or suspicious"],
        ["Core features", "Delusions about the baby, hallucinations, labile mood, perplexity, fluctuation"],
        ["Risks", "Suicide, infanticide, neglect; denial does not reassure"],
        ["Exclude", "Sepsis, eclampsia, venous thrombosis, encephalitis, thyroid disease, drugs"],
        ["Tests", "Glucose, electrolytes, calcium, CBC, CRP, TSH, creatinine, urine, ECG; MRI if neurological signs"],
        ["First hour", "Safety, vital signs, never alone with baby, specialist assessment within 4 hours"],
        ["Treatment", "Benzodiazepine for sleep, antipsychotic, lithium (0.8-1.0 mmol/L), ECT"],
        ["Avoid", "Valproate, antidepressant alone, bromocriptine, NSAID with lithium"],
        ["Law", "Section 21(2): child under 3 stays with mother unless unsafe; section 89 supported admission"],
        ["Prevention", "Ask at booking, plan by 32 weeks, prophylaxis from delivery, protect sleep"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Behaviour change after childbirth",
        steps: [
          { label: "Check vital signs and glucose", detail: "Fever, high BP, low SpO2 or low glucose means organic first" },
          { label: "Neurological signs or fever?", detail: "Treat sepsis or eclampsia; MR venography", tone: "warn" },
          { label: "Delusions, hallucinations, mania or confusion?", detail: "Yes means postpartum psychosis", tone: "decision" },
          { label: "Ask about harm to self and baby", detail: "Also interview the family alone", tone: "decision" },
          { label: "Never leave mother and baby alone", tone: "warn" },
          { label: "Specialist assessment within 4 hours", detail: "Admit, mother-baby unit if available", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          { label: "Safety, fluids and sleep", detail: "One-to-one nursing; others give night feeds" },
          { label: "Benzodiazepine", detail: "Lorazepam 1-2 mg, short term" },
          { label: "Antipsychotic", detail: "Olanzapine 5-20 mg or quetiapine 300-600 mg/day" },
          { label: "Add lithium", detail: "12-hour level 0.8-1.0 mmol/L; lowers relapse", tone: "good" },
          { label: "ECT", detail: "Catatonia, food refusal, high suicide risk, drug failure", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Blues, depression or psychosis",
        columns: ["Feature", "Blues", "Depression", "Psychosis"],
        rows: [
          ["Onset", "Day 3-5", "Weeks", "Abrupt, under 2 weeks"],
          ["Frequency", "Over half", "About 1 in 5", "1-2 per 1000"],
          ["Delusions", "No", "Only if severe", "Yes"],
          ["Insight", "Kept", "Kept", "Lost"],
          ["Action", "Reassure", "Therapy, SSRI", "Admit"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Postpartum psychosis** is abrupt psychosis or mania, usually within 2 weeks of childbirth.",
            "It affects **1-2 per 1000** births.",
            "It is closely linked to **bipolar disorder**.",
            "Many women have **no past psychiatric history**.",
            "It is a **psychiatric emergency**: risk of suicide and infanticide.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Bipolar disorder**: 37% relapse after delivery.",
            "**Past postpartum psychosis**: 31% relapse; older books say about 50%.",
            "Medication-free in pregnancy: **66%** relapse, against 23% on prophylaxis.",
            "Family history, first delivery and **sleep loss** add risk.",
            "Mechanism: **hormone withdrawal** and sleep loss act on a vulnerable brain.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Earliest sign: she **cannot sleep even when the baby sleeps**.",
            "Then agitation, elation, suspicion, delusions and hallucinations.",
            "Delusions often involve the **baby**: divine, evil or exchanged.",
            "Perplexity and confusion **change hour to hour**.",
            "Mutism, posturing and food refusal mean **catatonia**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Ask directly about **suicide, harm to the baby and commands**.",
            "Indian inpatients: **43%** had infanticidal ideas and 36% infanticidal behaviour.",
            "**Denial does not reassure**; interview the family separately.",
            "Check vital signs, neck, fundi, reflexes, wound, lochia and calves.",
            "Watch mother with baby, and **examine the baby**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Blues**: day 3-5, no delusions, gone by 2 weeks.",
            "**OCD**: she is horrified by the thoughts and keeps insight.",
            "**Sepsis, eclampsia and venous thrombosis** must be excluded first.",
            "Facial movements, seizures or catatonia suggest **NMDA-receptor encephalitis**.",
            "Consider thyroid disease, steroids and **dopamine agonists**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "The diagnosis is **clinical**; do not delay transfer for tests.",
            "All: glucose, electrolytes, calcium, CBC, CRP, **TSH**, creatinine, urine and ECG.",
            "**MRI with venography** for headache, seizure, focal signs or papilloedema.",
            "EEG, CSF and antibodies if the picture is **atypical**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Never leave mother and baby alone** together.",
            "Specialist assessment **within 4 hours**; admit, ideally to a mother-baby unit.",
            "Restore sleep with a short course of **lorazepam**.",
            "Give an **antipsychotic**, then add **lithium** to lower relapse.",
            "**ECT** for catatonia, food refusal or high suicide risk.",
            "Do not give an **antidepressant alone**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Breastfeeding: **olanzapine or quetiapine** preferred; avoid clozapine.",
            "**Lithium** enters milk; specialist decision with infant monitoring.",
            "**No valproate** in women of childbearing potential with mental illness.",
            "Avoid **NSAIDs** with lithium; use paracetamol after caesarean.",
            "MHCA section 21(2): child **under 3 years** stays with the mother unless unsafe.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Most recover in **weeks to months**.",
            "Continue drugs **6-12 months**; watch for a later depressive phase.",
            "Review weekly for a month, then monthly; follow the **baby** too.",
            "Next pregnancy: refer early, start prophylaxis **from delivery**, protect sleep.",
            "Give contraception and the **Tele-MANAS 14416** number.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug treatment",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lorazepam", "1-2 mg oral or IM as needed", "Days to 2 weeks", "Sedation; watch the breastfed baby"],
            ["Olanzapine", "5-10 mg oral at night, maximum 20 mg", "6-12 months", "Weight gain, diabetes"],
            ["Quetiapine", "50-100 mg at night, up to 300-600 mg/day", "6-12 months", "Hypotension, sedation, QT"],
            ["Haloperidol + promethazine", "5 mg IM + 25-50 mg IM", "Emergency only", "Dystonia, QT"],
            ["Lithium", "300 mg twice daily, level 0.8-1.0 mmol/L", "6-12 months or longer", "NSAIDs, dehydration, thyroid, breast milk"],
          ],
        },
        {
          heading: "Organic mimics",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["Sepsis", "Fever, foul lochia", "CBC, CRP, cultures"],
            ["Eclampsia", "High BP, seizure", "Urine protein, platelets"],
            ["Venous thrombosis", "Headache, papilloedema", "MR venography"],
            ["Encephalitis", "Dyskinesia, catatonia", "EEG, CSF, antibodies"],
            ["Thyroid disease", "Tremor, tachycardia", "TSH, free T4"],
          ],
        },
        {
          heading: "Numbers to quote",
          columns: ["Fact", "Figure"],
          rows: [
            ["Incidence", "1-2 per 1000 births"],
            ["Relapse, bipolar disorder", "37%"],
            ["Relapse, past postpartum psychosis", "31%"],
            ["Time to assessment", "Within 4 hours"],
            ["Remission on stepwise treatment", "98.4% (64 women)"],
            ["Sustained remission at 9 months", "79.7%"],
          ],
        },
      ],
      remember: [
        "Psychosis after birth is **bipolar until proved otherwise**.",
        "**Cannot sleep when the baby sleeps**: act today.",
        "**A lucid hour is not recovery.**",
        "**OCD mothers fear the thought; psychotic mothers believe it.**",
        "**No valproate, no SSRI alone, no bromocriptine, no NSAID with lithium.**",
        "**Lithium clearance falls after delivery**: recheck the level.",
        "India's first mother-baby unit: **NIMHANS, 2009**.",
      ],
    },
  },
  "psychiatry-eating-disorders": {
    checked: "2026-12",
    updated: [
      "APA 2023: eating-disorder-focused psychotherapy for all three main disorders; family-based treatment for adolescents.",
      "MEED (RCPsych CR233, 2022) replaced MARSIPAN: score many risk signs, and avoid underfeeding.",
      "ICD-11: adult low weight is BMI under 18.5, and dangerously low is under 14.",
      "2025 meta-analysis: mortality ratio 5.21 in anorexia and 2.20 in bulimia.",
    ],
    master: {
      heading: "Eating disorders at a glance",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Disturbed eating and weight-related thinking that harms health or function"],
        ["Types", "Anorexia, bulimia, binge-eating disorder, ARFID"],
        ["India", "Rising, under-recognised; non-fat-phobic anorexia presents as fullness or gas"],
        ["Anorexia", "Low weight (ICD-11 BMI under 18.5), fear of gain, body-image disturbance"],
        ["Bulimia", "Binges plus compensation, weekly for 3 months; weight normal or high"],
        ["Mechanism", "Starvation slows the body; vomiting causes hypokalaemic alkalosis"],
        ["Signs", "Bradycardia, lanugo; Russell sign, parotids, dental erosion"],
        ["Screen", "SCOFF 2 or more; not as the sole test"],
        ["Tests", "Electrolytes, phosphate, magnesium, glucose, CBC, LFT, TSH, ECG"],
        ["Admit", "Pulse under 40, BMI under 13, potassium under 3.0, syncope, suicidal intent"],
        ["Refeeding", "Thiamine 100 mg first; 10-20 kcal/kg/day if high risk; daily electrolytes"],
        ["Therapy", "Family-based treatment in adolescents; CBT-ED in adults"],
        ["Drugs", "Fluoxetine 60 mg in bulimia; no drug cures anorexia; never bupropion"],
        ["Prognosis", "Highest mortality in anorexia: cardiac death and suicide"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected eating disorder in the OPD",
        steps: [
          { label: "Clue: weight loss, amenorrhoea, fainting, dental erosion" },
          { label: "Ask kindly; SCOFF", detail: "2 or more yes answers", tone: "decision" },
          { label: "BMI, pulse, BP lying and standing, temperature, SUSS" },
          { label: "Bloods with phosphate and magnesium; ECG", detail: "Exclude TB, diabetes, thyroid and gut disease" },
          { label: "Any danger sign?", detail: "Pulse under 40, BMI under 13, K under 3.0, syncope, suicidal intent", tone: "decision" },
          { label: "Yes: admit today", detail: "Medical ward with psychiatry", tone: "warn" },
          { label: "No: early referral and weekly monitoring", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Safe refeeding",
        steps: [
          { label: "Thiamine 100 mg daily", detail: "Before any feed or glucose" },
          { label: "Correct potassium, magnesium and phosphate", detail: "Feeding can start alongside" },
          { label: "Start energy by risk", detail: "High risk 10-20 kcal/kg/day; lower risk about 1400 kcal/day" },
          { label: "Daily electrolytes for the first week", tone: "decision" },
          { label: "Fall in phosphate: stop increasing, replace", detail: "10-20% fall is already mild refeeding syndrome", tone: "warn" },
          { label: "Reach full target by about day 7", detail: "Underfeeding is also dangerous", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Anorexia or bulimia",
        columns: ["Feature", "Anorexia", "Bulimia"],
        rows: [
          ["Weight", "Low", "Normal or high"],
          ["Attitude", "Denial", "Shame"],
          ["Signs", "Lanugo, slow pulse", "Russell sign, parotids, teeth"],
          ["Blood", "Low glucose, leucopenia", "Low potassium, alkalosis"],
          ["Treatment", "Weight restoration, FBT", "CBT-ED, fluoxetine 60 mg"],
          ["Mortality ratio", "5.21", "2.20"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Anorexia**: low weight, fear of gain, disturbed body image.",
            "**Bulimia**: binges with compensation, weekly for 3 months.",
            "**Binge-eating disorder**: binges without compensation.",
            "**ARFID**: food avoidance without body-image concern.",
            "In India anorexia may be **non-fat-phobic**: she blames gas or fullness.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Starvation lowers T3 and raises vagal tone: **slow pulse, low BP, cold**.",
            "Low leptin switches off GnRH, causing **amenorrhoea** and bone loss.",
            "Vomiting causes **hypokalaemic hypochloraemic alkalosis**.",
            "Refeeding raises insulin and drives **phosphate** into cells.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "ICD-11: low weight is **BMI under 18.5**; dangerously low is under 14.",
            "DSM severity: mild 17 or more, moderate 16, severe 15, **extreme under 15**.",
            "**Atypical anorexia** has a normal BMI after rapid loss, and is still dangerous.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Presents as **missed periods, fainting, tiredness, constipation** or tooth pain.",
            "Starvation: lanugo, dry skin, cold blue hands, muscle wasting.",
            "Purging: **Russell sign, parotid swelling, dental erosion**.",
            "Always ask about **suicide, self-harm** and skipped insulin.",
            "**SUSS test**: cannot rise from a squat means weak muscles.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Exclude **TB, type 1 diabetes, hyperthyroidism, coeliac disease and IBD**.",
            "Patients with these illnesses are **worried** by the weight loss.",
            "**Raised ESR** is against simple anorexia.",
            "Depression reduces appetite **without fear of weight gain**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**SCOFF 2 or more** suggests an eating disorder; never use it alone.",
            "All: CBC, electrolytes, **phosphate, magnesium**, glucose, LFT, TSH and **ECG**.",
            "**DXA** after about a year underweight or without periods.",
            "**Normal results do not mean safe.**",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Refer early; talk about **health, not appearance**.",
            "Adolescents: **family-based treatment**.",
            "Adults with anorexia: **CBT-ED, MANTRA or SSCM**.",
            "Bulimia: **CBT-ED**, with or without fluoxetine up to 60 mg.",
            "Binge eating: **guided self-help** or CBT.",
            "**Never bupropion** in anorexia or bulimia.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit: pulse **under 40**, BMI **under 13**, potassium **under 3.0**, syncope or suicidal intent.",
            "Under 18: below **70% of median BMI**.",
            "**Thiamine 100 mg** before feeding.",
            "High risk: start **10-20 kcal/kg/day** and check electrolytes daily.",
            "Reach the full target by about **day 7**; do not underfeed.",
            "Rehydrate **slowly**, by mouth if possible.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Mortality ratio **5.21** in anorexia, 2.20 in bulimia.",
            "Deaths are from **arrhythmia and suicide**.",
            "Osteoporosis, infertility and dental loss may persist.",
            "The contraceptive pill **does not protect bone**.",
            "Diabetes with **insulin omission** needs joint urgent care.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug treatment",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Fluoxetine (bulimia)", "20 mg oral, up to 60 mg each morning", "6-12 months", "Nausea, insomnia, suicidality under 25"],
            ["Lisdexamfetamine (binge eating)", "30 mg oral, up to 50-70 mg", "Specialist only", "Misuse, BP rise; not in anorexia"],
            ["Olanzapine (anorexia)", "2.5-10 mg oral at night", "Specialist trial", "Sedation, QT"],
            ["Thiamine", "100 mg oral or IV daily", "Before feeding, then 5-7 days or more", "Rare anaphylaxis"],
            ["Potassium chloride", "40-80 mmol/day oral, divided", "Until normal", "Never IV bolus; correct magnesium"],
          ],
        },
        {
          heading: "Refeeding syndrome severity (ASPEN 2020)",
          columns: ["Grade", "Fall in phosphate, potassium or magnesium"],
          rows: [
            ["Mild", "10-20%"],
            ["Moderate", "20-30%"],
            ["Severe", "Over 30%, or organ failure"],
            ["Timing", "Within 5 days of starting or increasing feeds"],
          ],
        },
        {
          heading: "Types compared",
          columns: ["Feature", "Anorexia", "Bulimia", "Binge-eating"],
          rows: [
            ["Weight", "Low", "Normal or high", "Often high"],
            ["Compensation", "Yes", "Yes", "No"],
            ["Danger", "Bradycardia, refeeding", "Low potassium", "Metabolic syndrome"],
            ["Treatment", "FBT, CBT-ED", "CBT-ED, fluoxetine", "Guided self-help, CBT"],
          ],
        },
      ],
      remember: [
        "**SCOFF**: Sick, Control, One stone, Fat, Food; 2 or more is positive.",
        "**Slow pulse in a thin teenager is starvation, not fitness.**",
        "**Low potassium with alkalosis at normal weight**: think vomiting.",
        "**Thiamine first, then food, then phosphate check.**",
        "**Underfeeding also kills.**",
        "**Fluoxetine 60 mg for bulimia; bupropion never.**",
        "**She may say 'gas', not 'fat'.**",
      ],
    },
  },
  "psychiatry-personality-disorders": {
    checked: "2026-12",
    updated: [
      "APA 2024: structured psychotherapy first; medicines time-limited, for one target symptom; review every 6 months.",
      "ICD-11: one diagnosis graded mild, moderate or severe, with trait domains and optional borderline pattern.",
      "NICE NG225 (2022): do not use risk tools to predict suicide or self-harm.",
    ],
    master: {
      heading: "Personality disorders at a glance",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Enduring, inflexible pattern from early adulthood that impairs self and relationships"],
        ["Burden", "World 7.8%; Indian surveys 0.6%; borderline PD 0.7-2.7% lifetime"],
        ["Causes", "Genes (46% in borderline PD), temperament, adversity, invalidating home"],
        ["DSM-5-TR", "10 types: A odd, B dramatic, C anxious"],
        ["ICD-11", "Mild, moderate, severe; five traits; borderline pattern"],
        ["Borderline PD", "5 of 9: abandonment, relationships, self, impulsivity, self-harm, mood, emptiness, anger, paranoia"],
        ["Clinic clues", "Frequent crises, self-harm, treatment failure, staff conflict"],
        ["Differential", "Bipolar disorder, depression, complex PTSD, ADHD, substances, organic change"],
        ["Relationship", "Validate, set boundaries, one doctor, fixed visits, one team plan"],
        ["Therapy", "DBT, mentalisation-based therapy, good psychiatric management"],
        ["Medicines", "None for the disorder; target symptom, short time, small supplies"],
        ["Crisis", "Treat injury, assess acute risk, crisis plan, review in 48-72 hours"],
        ["Prognosis", "93% remission over 10 years; 50% full recovery; suicide up to 10%"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected personality disorder",
        steps: [
          { label: "Repeated crises, self-harm or strained relationships" },
          { label: "Lifelong pattern since youth?", detail: "Use a collateral history", tone: "decision" },
          { label: "New after 40: look for organic disease", detail: "Cognition, TSH, brain imaging", tone: "warn" },
          { label: "Check mood disorder, PTSD, substances, ADHD", detail: "Treat first, then reassess personality" },
          { label: "Assess suicide risk and safety at home", tone: "warn" },
          { label: "Refer for diagnosis and structured therapy", detail: "Continue regular visits yourself", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Crisis visit in borderline PD",
        steps: [
          { label: "Treat injury or overdose first" },
          { label: "Listen and validate", detail: "I can see how painful this is" },
          { label: "New plan, hopelessness, loss or intoxication?", detail: "Acute-on-chronic risk", tone: "decision" },
          { label: "Yes: urgent psychiatry, do not leave alone", tone: "warn" },
          { label: "No: use the crisis plan, remove means", detail: "Sedative only if needed, 1 week at most" },
          { label: "Review in 48-72 hours", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Borderline PD or bipolar disorder",
        columns: ["Feature", "Borderline PD", "Bipolar disorder"],
        rows: [
          ["Mood change lasts", "Hours", "Days to weeks"],
          ["Trigger", "Rejection, conflict", "Often none"],
          ["Need for sleep", "Unchanged", "Reduced in mania"],
          ["Course", "Persistent pattern", "Episodes with recovery"],
          ["Main treatment", "Psychotherapy", "Mood stabiliser"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An **enduring, inflexible pattern** from early adulthood that harms self and relationships.",
            "World prevalence is **7.8%**; Indian surveys give 0.6%, probably too low.",
            "**Borderline PD**: 0.7-2.7% lifetime, about 6% in primary care.",
            "Traits become a disorder only when they are **inflexible and harmful**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Genes explain about **46%** of borderline PD.",
            "Emotional sensitivity plus an **invalidating childhood** is the biosocial model.",
            "Self-harm gives **quick relief**, which reinforces it.",
            "**Splitting**: people are all good or all bad.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "DSM-5-TR: **A odd, B dramatic, C anxious**; ten types.",
            "ICD-11: **mild, moderate, severe**, with five trait domains.",
            "**Personality difficulty** in ICD-11 is not a disorder.",
            "**Borderline pattern** is an optional ICD-11 qualifier.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Borderline PD needs **5 of 9** features.",
            "Mood shifts last **hours** and follow conflict.",
            "Emptiness, anger, impulsivity and **fear of abandonment** are typical.",
            "Clinic clues: frequent crises, failed drugs, **staff conflict**.",
            "Paranoia or dissociation is **brief** and stress-related.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Bipolar disorder**: episodes of days to weeks with less need for sleep.",
            "**Complex PTSD**: stable negative self-image after trauma.",
            "Do not diagnose personality **during a depression or intoxication**.",
            "**New change after 40** is organic until proved otherwise.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**One doctor, fixed regular visits, one team plan.**",
            "**Validate the feeling, limit the behaviour.**",
            "**Structured psychotherapy** such as DBT is the main treatment.",
            "Where DBT is absent use **good psychiatric management** principles.",
            "Discuss hard cases in a **Balint group**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**No drug** treats borderline PD itself.",
            "Treat co-existing illness: **one drug, one target, one stop date**.",
            "Avoid benzodiazepines, **tricyclics** and large supplies.",
            "Review all medicines **every 6 months**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Treat the **injury or overdose first**, with respect.",
            "Look for **acute-on-chronic** risk: new plan, loss, hopelessness, intoxication.",
            "**Do not use risk scales** to predict suicide.",
            "Crisis sedative for **1 week at most**.",
            "Admit briefly with a **clear goal**; review within 48-72 hours.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: suicidal intent, overdose, violence, risk to a child.",
            "Refer for structured therapy and **diagnostic doubt**.",
            "**93%** have a 2-year remission over 10 years; 50% recover fully.",
            "Up to **10%** die by suicide, so never dismiss self-harm.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug treatment",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline (co-existing depression)", "50 mg oral daily, up to 200 mg", "Stop if no benefit", "Nausea; suicidality under 25"],
            ["Promethazine (crisis)", "25-50 mg oral at night", "1 week at most", "Drowsiness; harmful in overdose"],
            ["Aripiprazole (specialist)", "5-15 mg oral daily", "Time-limited", "Akathisia"],
            ["Benzodiazepines", "Avoid", "A few days if unavoidable", "Disinhibition, dependence"],
            ["Tricyclics", "Avoid", "Not applicable", "Fatal in overdose"],
          ],
        },
        {
          heading: "Clusters",
          columns: ["Cluster", "Types", "Clinic approach"],
          rows: [
            ["A - odd", "Paranoid, schizoid, schizotypal", "Be open and precise; respect distance"],
            ["B - dramatic", "Borderline, antisocial, histrionic, narcissistic", "Validate, set limits, stay consistent"],
            ["C - anxious", "Avoidant, dependent, obsessive-compulsive", "Encourage, build autonomy, give choices"],
          ],
        },
        {
          heading: "Difficult encounters",
          columns: ["Pattern", "Your feeling", "Response"],
          rows: [
            ["Dependent clinger", "Exhaustion", "Fixed visits, limits"],
            ["Entitled demander", "Anger", "Acknowledge, state the limit"],
            ["Help-rejecter", "Guilt", "Small goals, regular review"],
            ["Self-destructive denier", "Hopelessness", "Realistic goals, check for depression"],
          ],
        },
      ],
      remember: [
        "**Hours: borderline. Days to weeks: bipolar.**",
        "**Weird, wild, worried**: clusters A, B and C.",
        "**Three Cs**: Continuity, Clear boundaries, Crisis plan.",
        "**Validate the feeling, limit the behaviour.**",
        "**One drug, one target, one stop date.**",
        "**Your own anger is a clinical sign.**",
        "**Give hope**: most people remit.",
      ],
    },
  },
};

export default revision;
