import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-adolescent-depression-self-harm": {
    checked: "2026-12",
    updated: [
      "WHO mhGAP 2023: psychosocial care first; fluoxetine with therapy after specialist consultation, ages 13-17",
      "Supreme Court of India, July 2025 (Sukdeb Saha): 15 interim guidelines for schools and coaching centres",
      "MHRA October 2026: boxed leaflet warning and patient card on suicidal thoughts with antidepressants",
    ],
    master: {
      heading: "Adolescent depression and self-harm in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "2 weeks or more of depressed or irritable mood or loss of interest, 5 of 9 symptoms, loss of function"],
        ["Burden", "14,488 student suicides in India in 2024, 8.5% of all suicides"],
        ["Risk factors", "Family history, abuse, bullying, exam pressure, substance use, chronic illness"],
        ["Interview", "See alone; limited confidentiality; HEEADSSS; ask directly about suicide"],
        ["Severity", "PHQ-A 5-9 mild, 10-14 moderate, 15-19 moderately severe, 20-27 severe"],
        ["Differential", "Normal moodiness, adjustment, bipolar, substance use, eating disorder, psychosis, thyroid, anaemia"],
        ["First treatment", "Support, sleep, activity, CBT or IPT-A; DBT-A for repeated self-harm"],
        ["Medicine", "Fluoxetine 10 mg, then 20 mg after 1-2 weeks, with specialist advice"],
        ["Boxed warning", "Thoughts or behaviour about 4% against 2%; review weekly for 4 weeks"],
        ["After self-harm", "Medical care, psychosocial assessment, safety plan, review in 48-72 hours"],
        ["Law", "POCSO mandatory report; MHCA section 87 for minors; section 115"],
        ["School", "Share needs, not diagnosis; named teacher; graded return"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing the irritable or withdrawn adolescent",
        steps: [
          { label: "Meet family, then see adolescent alone", detail: "Explain limits of confidentiality first" },
          { label: "HEEADSSS and nine symptoms", detail: "2 weeks or more, with loss of function; PHQ-A" },
          { label: "Suicidal thoughts, plan or attempt?", detail: "Ask directly; if yes, same-day assessment and do not leave alone", tone: "decision" },
          { label: "Abuse or unsafe home?", detail: "POCSO report, Childline 1098, safe adult", tone: "warn" },
          { label: "Exclude mimics", detail: "Bipolar, substance use, eating disorder, thyroid, anaemia" },
          { label: "Grade severity and agree a shared plan", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          { label: "Support, sleep, activity, school contact", detail: "Mild; review in 2 weeks" },
          { label: "CBT, IPT-A or family therapy", detail: "Moderate, or mild that persists 4-6 weeks" },
          { label: "Add fluoxetine 10 mg, then 20 mg", detail: "Specialist advice; weekly review for 4 weeks", tone: "decision" },
          { label: "Change to sertraline or escitalopram", detail: "Specialist; check adherence, abuse, bipolar disorder" },
          { label: "Admission", detail: "High risk, psychosis, refusing food, unsafe home", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "After self-harm: where next?",
        root: "Medically safe and psychosocial assessment done",
        arms: [
          { label: "Intent continues, psychosis or unsafe home", tone: "warn", steps: ["Do not leave alone", "Same-day psychiatry", "Admit under the procedure for minors"] },
          { label: "Distress, support present, no current plan", tone: "decision", steps: ["Written safety plan", "Lock away medicines; pesticides out of the house", "Review in 48-72 hours"] },
          { label: "Repeated self-injury", steps: ["Refer for DBT-A", "Treat depression and trauma", "Involve parents and school"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Irritable mood** can replace depressed mood in adolescents.",
          "Need **5 of 9 symptoms for 2 weeks** with loss of function.",
          "**Dysthymia** needs 1 year at this age, not 2.",
          "**14,488 students** died by suicide in India in 2024, 8.5% of all suicides.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Family**: parental depression, conflict, criticism, abuse or neglect.",
          "**School**: exam pressure, failure, bullying, hostel or coaching life.",
          "**Self**: ADHD, learning disorder, chronic illness, substance use, poor sleep.",
          "**Protective**: one trusted adult, friends, school belonging, sleep and exercise.",
        ] },
        { title: "Clinical features", points: [
          "Presents with **headache, abdominal pain or tiredness**.",
          "Parents notice **anger, falling marks and school refusal**.",
          "Mood may **lift with friends**; this does not exclude depression.",
          "**Self-injury** often relieves distress but marks later suicide risk.",
        ] },
        { title: "Examination", points: [
          "**See alone**, after explaining the limits of confidentiality.",
          "Use **HEEADSSS**, moving from easy to sensitive questions.",
          "**Ask directly** about suicide; asking does not plant the idea.",
          "Ask about **bullying, abuse and past mania** every time.",
          "Check weight, pallor, thyroid and injuries, with a **chaperone**.",
        ] },
        { title: "Investigations", points: [
          "**PHQ-A** at baseline and review; look at the self-harm item separately.",
          "**CBC and TSH** when symptoms suggest them.",
          "Possible overdose: **paracetamol level at 4 hours or later**, liver tests, ECG.",
        ] },
        { title: "Treatment - first line", points: [
          "**Mild**: support, sleep, activity and review in 2 weeks; no drug.",
          "**Moderate or worse**: CBT or interpersonal therapy, with referral.",
          "**DBT-A** suits repeated self-harm.",
          "Stop the **bullying or abuse**; therapy alone will not.",
        ] },
        { title: "Treatment - next steps", points: [
          "**Fluoxetine 10 mg**, then 20 mg after 1-2 weeks, with therapy and specialist advice.",
          "Boxed warning: thoughts or behaviour about **4% against 2%** on placebo.",
          "Review **weekly for 4 weeks** and after each dose change.",
          "**Agitation or elation** needs same-day review.",
          "Continue **6-12 months** after recovery; avoid stopping near exams.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "**Treat the medical problem first**, without judgement.",
          "Do a **psychosocial assessment** before discharge, for everyone.",
          "Give a **safety plan**, not a no-harm contract.",
          "Review within **48-72 hours**.",
          "**Admit** for intent, psychosis, severe illness or unsafe home.",
        ] },
        { title: "Referral and follow-up", points: [
          "**Break confidentiality** for serious danger, abuse or legal duty; tell the patient first.",
          "**POCSO** makes reporting of sexual offences under 18 mandatory.",
          "Tell the school the **needs, not the diagnosis**.",
          "**Tele-MANAS 14416** and Childline 1098.",
        ] },
        { title: "Latest updates", points: [
          "**WHO 2023**: therapy first, then fluoxetine with therapy.",
          "**Supreme Court 2025**: 15 interim guidelines for educational institutions.",
          "**MHRA 2026**: boxed leaflet warning; no FDA removal of its own warning found.",
        ] },
      ],
      tables: [
        {
          heading: "Medicines",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Fluoxetine", "10 mg oral, then 20 mg each morning", "6-12 months after recovery", "Activation, insomnia; weekly review"],
            ["Sertraline", "25 mg oral, then 50 mg daily", "Same; second choice", "Nausea, diarrhoea"],
            ["Escitalopram (12 years and over)", "5 mg oral, then 10 mg daily", "Same; second choice", "QT prolongation"],
            ["Avoid", "Paroxetine, venlafaxine, tricyclics", "Not routine", "Poor benefit; overdose danger"],
          ],
        },
        {
          heading: "Differential",
          columns: ["Condition", "Separating clue"],
          rows: [
            ["Normal moodiness", "Function preserved"],
            ["Adjustment disorder", "Clear stressor, criteria not met"],
            ["Bipolar disorder", "Past high energy, little need for sleep"],
            ["Substance use", "Mood follows use"],
            ["Early psychosis", "Hallucinations, delusions, self-neglect"],
          ],
        },
        {
          heading: "Severity and action",
          columns: ["PHQ-A", "Severity", "Action"],
          rows: [
            ["5-9", "Mild", "Support, review in 2 weeks"],
            ["10-14", "Moderate", "Therapy and referral"],
            ["15-19", "Moderately severe", "Therapy with fluoxetine, specialist"],
            ["20-27", "Severe", "Urgent specialist care"],
          ],
        },
      ],
      remember: [
        "**HEEADSSS**: Home, Education, Eating, Activities, Drugs, Sexuality, Suicide, Safety.",
        "**Alone, limits, ask**: the opening three steps.",
        "**10 then 20**: fluoxetine in mg.",
        "**4 against 2**: percent in the boxed warning data.",
        "**Warning means watch**, not withhold.",
        "**1098 for the child, 14416 for the mind.**",
      ],
    },
  },

  "psychiatry-relapse-prevention-alcohol": {
    checked: "2026-12",
    updated: [
      "WHO mhGAP 2023: strong recommendation for combined psychosocial and drug care; baclofen conditional",
      "JAMA review 2023: naltrexone 50 mg and acamprosate have the best evidence",
      "ACG 2024: baclofen strongly recommended as an option in compensated alcohol-associated liver disease",
    ],
    master: {
      heading: "Alcohol relapse prevention in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Aim", "Abstinence or fewer heavy days, after withdrawal has settled"],
        ["Assess", "Goal, opioids, liver, kidney, heart, psychosis, pregnancy, support"],
        ["Naltrexone", "50 mg daily; NNT 11 for heavy drinking; no opioids for 7-10 days"],
        ["Acamprosate", "666 mg three times daily; NNT 11 for any drinking; not below 30 mL/min"],
        ["Disulfiram", "250 mg daily, supervised, written consent, never covert"],
        ["Reaction", "10-30 minutes after alcohol; possible for 14 days after the last tablet"],
        ["Baclofen", "5 mg then 10 mg three times daily; cirrhosis; taper"],
        ["Second line", "Topiramate or gabapentin"],
        ["Psychosocial", "Motivational work, CBT, HALT, AA, Al-Anon"],
        ["Follow-up", "Weekly for 4 weeks, then spaced; continue 6-12 months or more"],
        ["Lapse", "No blame; find trigger; keep naltrexone or acamprosate; stop disulfiram"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Checks before choosing a drug",
        steps: [
          { label: "Withdrawal settled?", detail: "If not, treat withdrawal and give thiamine first", tone: "decision" },
          { label: "Opioid use in the last 7-10 days?", detail: "If yes, no naltrexone", tone: "warn" },
          { label: "Creatinine clearance", detail: "Below 30 mL/min: no acamprosate; 30-50: 333 mg three times daily" },
          { label: "Liver", detail: "Cirrhosis: baclofen; no disulfiram" },
          { label: "Heart, psychosis, pregnancy", detail: "Any present: no disulfiram", tone: "warn" },
          { label: "Match to goal and support", detail: "Shared decision; psychosocial care for all", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder",
        steps: [
          { label: "Psychosocial care for everyone", detail: "Triggers, CBT, AA, family" },
          { label: "Naltrexone 50 mg or acamprosate 666 mg TDS", detail: "First line; review at 3 months" },
          { label: "Baclofen, or supervised disulfiram", detail: "Liver disease, or a consenting patient who wants abstinence", tone: "decision" },
          { label: "Topiramate or gabapentin", detail: "Specialist advice" },
          { label: "Refer to a deaddiction centre", detail: "Repeated relapse, severe illness, many substances", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Four drugs side by side",
        columns: ["Feature", "Naltrexone", "Acamprosate", "Disulfiram", "Baclofen"],
        rows: [
          ["Target", "Mu-opioid receptor", "Glutamate", "Aldehyde dehydrogenase", "GABA-B receptor"],
          ["Best for", "Heavy drinking", "Abstinence", "Supervised abstinence", "Liver disease"],
          ["Main bar", "Opioids, liver failure", "Kidney failure", "Heart, psychosis, liver", "Kidney disease, sedation"],
          ["If alcohol is taken", "No reaction", "No reaction", "Dangerous reaction", "More sedation"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Relapse prevention** starts when withdrawal has settled.",
          "A **lapse** is one slip; a **relapse** is return to the old pattern.",
          "**Medicine plus psychosocial care** is better than detoxification alone.",
          "Offer drugs in **moderate to severe** alcohol use disorder.",
        ] },
        { title: "Causes and risk factors", points: [
          "**External cues**: shop, pay day, festivals, drinking friends.",
          "**Internal cues**: HALT, that is hungry, angry, lonely, tired.",
          "**Untreated depression, insomnia or pain** drives relapse.",
        ] },
        { title: "Investigations", points: [
          "**Creatinine** decides acamprosate.",
          "**Liver tests** decide naltrexone and disulfiram.",
          "**ECG** before disulfiram if over 40 or at cardiac risk.",
          "Ask about **tramadol and codeine**; urine screens can miss them.",
        ] },
        { title: "Treatment - first line", points: [
          "**Naltrexone 50 mg daily** reduces heavy drinking; NNT 11.",
          "Patient must be **opioid-free for 7-10 days**.",
          "**Acamprosate 666 mg three times daily** supports abstinence; NNT 11.",
          "Halve acamprosate at clearance **30-50**; do not give below 30 mL/min.",
          "Continue either drug for **6-12 months or more**.",
        ] },
        { title: "Treatment - next steps", points: [
          "**Disulfiram 250 mg daily**: written consent, supervisor, 24 hours after last drink.",
          "**Never give it secretly**, whatever the family asks.",
          "**Baclofen 5 mg, then 10 mg three times daily** suits cirrhosis.",
          "**Taper baclofen**; sudden stopping can cause seizures.",
          "**Topiramate or gabapentin** are second line.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "**Disulfiram reaction**: flushing, headache, vomiting, low blood pressure in 10-30 minutes.",
          "It can happen for **14 days** after the last tablet.",
          "Treat with **flat position, oxygen, IV fluids and ECG**; no proven antidote.",
          "**Hidden alcohol**: tonics, cough syrup, mouthwash and hand rub.",
        ] },
        { title: "Special groups", points: [
          "**Cirrhosis**: baclofen; no disulfiram.",
          "**Kidney failure**: naltrexone; no acamprosate.",
          "**Opioid users**: acamprosate; no naltrexone.",
          "**Pregnancy**: psychosocial care and specialist advice; no disulfiram.",
        ] },
        { title: "Referral and follow-up", points: [
          "Review **weekly for 4 weeks**, then space visits.",
          "Give the **time and place of an AA meeting**; Al-Anon helps families.",
          "After a lapse, **find the trigger** and continue treatment.",
          "**Refer** repeated relapse, liver failure, psychosis or suicidal thoughts.",
          "Helplines: **14446** for deaddiction, **14416** Tele-MANAS.",
        ] },
        { title: "Latest updates", points: [
          "**WHO 2023**: combined care strongly recommended; baclofen conditional.",
          "**ACG 2024**: baclofen leads in compensated liver disease.",
          "**GLP-1 drugs** are still research treatments for alcohol use.",
        ] },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Naltrexone", "50 mg oral daily", "6-12 months or more", "Nausea; no opioids; avoid in liver failure"],
            ["Acamprosate", "666 mg oral three times daily", "6-12 months or more", "Diarrhoea; not below 30 mL/min"],
            ["Disulfiram", "250 mg oral daily, supervised", "While supervised and useful", "Hepatitis, psychosis, reaction with alcohol"],
            ["Baclofen", "5 mg, then 10 mg oral three times daily", "Review often; taper to stop", "Sedation; care in kidney disease"],
          ],
        },
        {
          heading: "Patient to drug",
          columns: ["Patient", "Choose", "Avoid"],
          rows: [
            ["Normal liver, wants to cut down", "Naltrexone", "Disulfiram"],
            ["Takes tramadol", "Acamprosate", "Naltrexone"],
            ["Kidney failure", "Naltrexone", "Acamprosate"],
            ["Compensated cirrhosis", "Baclofen", "Disulfiram"],
            ["Heart disease or psychosis", "Naltrexone or acamprosate", "Disulfiram"],
          ],
        },
        {
          heading: "Collapse on disulfiram",
          columns: ["Cause", "Clue", "Action"],
          rows: [
            ["Alcohol reaction", "Flushing minutes after alcohol", "Flat, oxygen, fluids, ECG"],
            ["Anaphylaxis", "Urticaria, wheeze", "Adrenaline IM"],
            ["Infarction", "Chest pain, ECG change", "Acute coronary care"],
          ],
        },
      ],
      remember: [
        "**Kidney for acamprosate, liver for naltrexone, heart for disulfiram.**",
        "**HALT**: Hungry, Angry, Lonely, Tired.",
        "**Tramadol means no naltrexone.**",
        "**14 days**: the reaction outlasts the tablet.",
        "**Consent, supervisor, sober 24 hours**: three needs for disulfiram.",
        "**Never stop baclofen suddenly.**",
      ],
    },
  },

  "psychiatry-nms-serotonin-syndrome": {
    checked: "2026-12",
    updated: [
      "CMAJ 2026: active cooling is critical; cyproheptadine is an addition to benzodiazepines",
      "NMS consensus criteria 2011 and Hunter criteria remain the reference standards",
    ],
    master: {
      heading: "NMS and serotonin syndrome in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["NMS", "Fever, lead-pipe rigidity, mental change, unstable vitals, high CK after dopamine blockade"],
        ["Serotonin syndrome", "Clonus, brisk reflexes, agitation, sweating, diarrhoea after serotonergic drugs"],
        ["Onset", "NMS over days; serotonin syndrome within hours"],
        ["NMS causes", "Haloperidol, depots, metoclopramide, levodopa withdrawal"],
        ["Serotonin causes", "MAO inhibitor, linezolid, methylene blue, tramadol with an SSRI or SNRI"],
        ["Criteria", "NMS: above 38 C twice, CK 4 times normal; Hunter: clonus"],
        ["Tests", "CK, potassium, creatinine, blood gas, INR, ECG, infection screen"],
        ["First steps", "Stop drug, ABC, cool, IV fluid, lorazepam 1-2 mg IV, transfer"],
        ["NMS drugs", "Bromocriptine 2.5 mg 8-12 hourly; dantrolene 1-2.5 mg/kg IV"],
        ["Serotonin drug", "Cyproheptadine 12 mg, then 2 mg 2-hourly or 8 mg 6-hourly, maximum 32 mg/day"],
        ["Avoid", "Haloperidol, paracetamol alone, bromocriptine in serotonin syndrome"],
        ["Rechallenge", "2 weeks after oral, 6 weeks after depot; new drug, low dose, slow rise"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hot, stiff and confused: which syndrome?",
        steps: [
          { label: "Fever, confusion, abnormal tone", detail: "ABC, glucose, core temperature" },
          { label: "List every drug in the last 5 weeks", detail: "Include antiemetics, opioids, linezolid, depots" },
          { label: "Is there clonus?", detail: "Ankle, eyes, spontaneous; repeat after sedation", tone: "decision" },
          { label: "Clonus: serotonin syndrome", detail: "Hours; brisk reflexes, dilated pupils, diarrhoea" },
          { label: "Lead pipe, no clonus: NMS", detail: "Days; CK at least 4 times normal" },
          { label: "Always exclude infection", detail: "Meningitis, sepsis, malaria: treat early if in doubt", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder",
        steps: [
          { label: "Stop the drug", detail: "Restart levodopa if that was withdrawn", tone: "warn" },
          { label: "Cool, IV fluid, monitor", detail: "Paracetamol does not work" },
          { label: "Benzodiazepine", detail: "Lorazepam 1-2 mg IV or diazepam 5-10 mg IV" },
          { label: "Specific drug", detail: "NMS: bromocriptine or dantrolene. Serotonin: cyproheptadine 12 mg", tone: "decision" },
          { label: "Paralyse and ventilate", detail: "If temperature stays high; rocuronium, not suxamethonium", tone: "warn" },
          { label: "ECT for NMS that does not respond", detail: "Or for malignant catatonia" },
        ],
      },
      {
        kind: "compare",
        heading: "Bedside comparison",
        columns: ["Feature", "NMS", "Serotonin syndrome"],
        rows: [
          ["Onset", "Days", "Hours"],
          ["Tone", "Lead pipe", "Raised, legs more"],
          ["Reflexes", "Normal or low", "Brisk, clonus"],
          ["Pupils", "Normal", "Dilated"],
          ["Bowel", "Quiet or normal", "Diarrhoea"],
          ["CK", "Very high", "Near normal unless severe"],
          ["Recovery", "2-14 days", "24-72 hours"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**NMS** is a reaction to dopamine blockade or dopamine drug withdrawal.",
          "**Serotonin syndrome** is dose-related serotonin excess.",
          "NMS is **rare, about 1-2 per 10,000** exposed, with 5-10% mortality.",
        ] },
        { title: "Causes and risk factors", points: [
          "**NMS**: haloperidol, depots, metoclopramide, prochlorperazine, levosulpiride.",
          "**Stopping levodopa suddenly** causes the same picture.",
          "**NMS risks**: rapid dose rise, dehydration, restraint, lithium, past NMS.",
          "**Serotonin**: MAO inhibitor with an SSRI is the most dangerous pair.",
          "**Linezolid and methylene blue** are MAO inhibitors.",
          "**Tramadol, pethidine and dextromethorphan** add to an SSRI.",
        ] },
        { title: "Pathophysiology", points: [
          "**D2 blockade** in hypothalamus and basal ganglia gives heat and rigidity.",
          "**5-HT2A excess** gives clonus, hyperreflexia and heat.",
          "Heat comes from **muscle**, so antipyretics do not work.",
        ] },
        { title: "Clinical features", points: [
          "**NMS over days**: mental change, rigidity, fever, unstable vitals.",
          "**Serotonin within 24 hours**: agitation, tremor, sweating, diarrhoea.",
          "Early NMS is often **mistaken for worse psychosis**.",
        ] },
        { title: "Examination", points: [
          "**Clonus** at ankle or eyes points to serotonin.",
          "**Lead-pipe rigidity** with low or normal reflexes points to NMS.",
          "Severe rigidity can **hide clonus**; examine again.",
          "Take a **core temperature**.",
        ] },
        { title: "Differential diagnosis", points: [
          "**Infection first**: sepsis, meningitis, encephalitis, cerebral malaria.",
          "**Anticholinergic**: dry skin, quiet bowel, urinary retention.",
          "**Malignant hyperthermia**: soon after an anaesthetic.",
          "**Malignant catatonia**: mutism and posturing before the fever.",
        ] },
        { title: "Investigations", points: [
          "**CK at least 4 times normal** supports NMS.",
          "Check **potassium, creatinine, blood gas, INR and ECG**.",
          "**Hunter criteria**: 84% sensitive and 97% specific.",
          "**Cultures, malaria test, CT and lumbar puncture** if infection is possible.",
        ] },
        { title: "Treatment - first line", points: [
          "**Stop the drug**, except levodopa, which is restarted.",
          "**Cool actively** and give IV crystalloid.",
          "**Lorazepam 1-2 mg IV**, repeated to effect.",
          "**Avoid haloperidol** and restraint without sedation.",
          "**Transfer early** to a hospital with ICU.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "**NMS**: bromocriptine 2.5 mg every 8-12 hours, up to 45 mg a day.",
          "**Dantrolene** 1-2.5 mg/kg IV for severe heat and rigidity.",
          "Continue bromocriptine **10 days after recovery**, then taper.",
          "**Serotonin**: cyproheptadine 12 mg, maximum 32 mg a day.",
          "**Paralyse and ventilate** if heat is not controlled; use rocuronium.",
          "**No bromocriptine** in serotonin syndrome.",
        ] },
        { title: "Referral and follow-up", points: [
          "**Rechallenge** 2 weeks after recovery, 6 weeks after a depot.",
          "Use a **different low-potency drug**, low dose, slow rise.",
          "**Fluoxetine** needs 5 weeks before an MAO inhibitor.",
          "Give an **alert card** and report the reaction.",
        ] },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lorazepam", "1-2 mg IV", "Repeat to effect", "Respiratory depression"],
            ["Bromocriptine (NMS)", "2.5 mg oral or tube 8-12 hourly", "About 10 days after recovery", "Low BP, vomiting, psychosis"],
            ["Dantrolene (NMS)", "1-2.5 mg/kg IV", "Maximum 10 mg/kg/day", "Liver injury, weakness"],
            ["Cyproheptadine (serotonin)", "12 mg oral or tube, then 2 mg 2-hourly or 8 mg 6-hourly", "Until settled; maximum 32 mg/day", "Sedation, dry mouth"],
          ],
        },
        {
          heading: "Hot and confused: differential",
          columns: ["Condition", "Skin", "Neuromuscular sign"],
          rows: [
            ["NMS", "Sweaty", "Lead pipe"],
            ["Serotonin syndrome", "Sweaty", "Clonus"],
            ["Anticholinergic toxicity", "Dry", "Normal"],
            ["Malignant hyperthermia", "Mottled, sweaty", "Marked rigidity"],
            ["Heat stroke", "Hot, dry or sweaty", "Often flaccid"],
          ],
        },
        {
          heading: "Combinations to avoid",
          columns: ["Combination", "Danger", "Safer step"],
          rows: [
            ["MAO inhibitor with SSRI", "Serotonin syndrome", "2-week gap; 5 weeks after fluoxetine"],
            ["Linezolid with SSRI", "Serotonin syndrome", "Another antibiotic, or specialist plan"],
            ["Tramadol with SSRI", "Serotonin syndrome, seizure", "Paracetamol"],
            ["Haloperidol with metoclopramide", "NMS, dystonia", "One dopamine blocker only"],
          ],
        },
      ],
      remember: [
        "**FEVER**: Fever, Encephalopathy, Vitals unstable, Enzymes raised, Rigidity.",
        "**Clonus is serotonin, lead pipe is NMS.**",
        "**Hours against days.**",
        "**Bromocriptine for blockade, cyproheptadine for clonus.**",
        "**Stop all but levodopa.**",
        "**2 and 6**: weeks before rechallenge, oral and depot.",
      ],
    },
  },

};

export default revision;
