import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-sexual-dysfunction-psych": {
    checked: "2026-10",
    updated: [
      "EAU Sexual and Reproductive Health Guidelines 2025: dapoxetine or topical anaesthetic first for lifelong premature ejaculation, with education and psychosexual therapy.",
      "BSSM position statement 2025: favours on-demand dapoxetine over off-label daily SSRIs.",
      "ICD-11 clinical descriptions (2024): sexual dysfunctions moved to a separate sexual health chapter.",
      "DSM-5-TR (2022): Dhat syndrome listed among cultural concepts of distress.",
    ],
    master: {
      heading: "Sexual problems and Dhat syndrome in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Persistent problem of desire, arousal, orgasm or pain, about 6 months, with distress"],
        ["Premature ejaculation", "About 1 minute (lifelong) or 3 minutes or less (acquired), no control, distress"],
        ["Dhat syndrome", "Weakness and anxiety blamed on semen loss; young South Asian men; Wig 1960"],
        ["Burden", "Rural South India: about 21% of men and 14% of women have a sexual disorder"],
        ["Causes", "Performance anxiety, depression, drugs, diabetes, thyroid, hormones, relationship"],
        ["Classification", "Desire, arousal, orgasm, pain; lifelong or acquired; situational or generalised"],
        ["History", "Private, normalise, clarify the words, partner, mood, drugs, coercion"],
        ["Examination", "Genitals, thyroid, BP, pulses; explain normal findings aloud"],
        ["Tests", "Urine once in Dhat; none in lifelong PE; glucose, TSH, testosterone if indicated"],
        ["Dhat treatment", "Listen, examine, educate, CBT; SSRI only for depression or anxiety; no tonics"],
        ["PE treatment", "Education, stop-start, dapoxetine 30 mg on demand or lignocaine-prilocaine"],
        ["Refer", "Suicidality, psychosis, abuse, deformity, hormonal disease, no response"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "A man who says he finishes too early",
        steps: [
          { label: "Private history, permission statement", detail: "Ask latency, control, distress, partner, mood, drugs" },
          { label: "Is the erection lost before ejaculation?", detail: "Yes: erectile dysfunction - treat this first", tone: "decision" },
          { label: "Lifelong or acquired?", detail: "About 1 minute from the start, or a fall to 3 minutes or less", tone: "decision" },
          { label: "Acquired: look for the cause", detail: "ED, anxiety, prostatitis, hyperthyroidism, new drug" },
          { label: "Lifelong: education plus stop-start", detail: "Add dapoxetine 30 mg 1-3 hours before, or topical anaesthetic" },
          { label: "Check safety before dapoxetine", detail: "Syncope, heart disease, mania, other SSRI, MAOI", tone: "warn" },
          { label: "Review at 4 weeks", detail: "Latency, control, distress, partner satisfaction", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing Dhat syndrome step by step",
        steps: [
          { label: "Listen and validate", detail: "The weakness is real" },
          { label: "Examine and show a normal urine report" },
          { label: "Sex education", detail: "Night emission and masturbation are normal and harmless", tone: "good" },
          { label: "Relabel the symptoms", detail: "Worry, poor sleep, low mood or anaemia" },
          { label: "Treat depression, anxiety, PE or ED", detail: "Sertraline 50 mg or escitalopram 10 mg if a disorder is present" },
          { label: "Brief CBT, review at 2 and 6 weeks" },
          { label: "Refer if suicidal, deluded or no better", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Premature ejaculation, erectile dysfunction and Dhat syndrome",
        columns: ["Feature", "Premature ejaculation", "Erectile dysfunction", "Dhat syndrome"],
        rows: [
          ["Core complaint", "Too quick, no control", "Cannot get or keep erection", "Weakness from semen loss"],
          ["Erection", "Normal until ejaculation", "Lost before ejaculation", "Usually normal"],
          ["Key test", "None if lifelong", "Glucose, lipids, testosterone", "Urine microscopy once"],
          ["First treatment", "Education, dapoxetine", "Lifestyle, sildenafil", "Education, CBT"],
          ["Main trap", "Missing ED", "Giving sildenafil with nitrates", "Giving tonics"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Sexual dysfunction** must be frequent, last about 6 months and cause distress.",
            "**PE**: about 1 minute (lifelong) or 3 minutes or less (acquired), with poor control and distress.",
            "**Dhat syndrome**: weakness and worry blamed on semen loss.",
            "Dhat patients are mostly **young men in their twenties**, across all of India.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Performance anxiety** is the commonest perpetuating factor.",
            "Drugs: **SSRIs, antipsychotics, beta-blockers, thiazides, opioids**, alcohol and tobacco.",
            "Diseases: **diabetes, thyroid disease, low testosterone, high prolactin**.",
            "Dhat grows from the belief that **40 drops of blood make one drop of semen**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Serotonin slows ejaculation**, so SSRIs treat PE and cause anorgasmia.",
            "Fear of failure raises sympathetic drive and causes the next failure.",
            "In Dhat, normal emissions are misread, and **anxiety symptoms seem to prove the loss**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Phases: **desire, arousal, orgasm, pain**.",
            "PE types: **lifelong, acquired, variable, subjective**.",
            "**ICD-11** has a separate sexual health chapter; ICD-10 put Dhat in F48.8.",
            "Other culture-bound states: **koro, amok, latah, susto, suudu**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Hidden presentations: **weakness, backache, burning urine, request for vitamins**.",
            "Ask what the patient means by weakness or early finishing.",
            "Ask about **mood, suicide, drugs, coercion and violence**.",
            "See the partner alone, then the couple together, with permission.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Lifelong PE needs no tests**.",
            "In Dhat do **one urine examination** and explain it.",
            "Glucose, TSH, morning testosterone and prolactin only when the history suggests disease.",
            "**PEDT 11 or more** supports PE; IIEF-5 of 21 or less suggests ED.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **PLISSIT**: permission, limited information, specific suggestions, intensive therapy.",
            "Dhat: **listen, examine, educate, CBT**; never give tonics.",
            "PE: education, **stop-start or squeeze**, then **dapoxetine 30 mg** 1-3 hours before sex.",
            "**Lignocaine-prilocaine** is the topical choice; wipe it off or use a condom.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Off-label daily **paroxetine 10-40 mg** or sertraline 50-200 mg; benefit starts in 1-2 weeks.",
            "**Tramadol is last**, and never with an SSRI.",
            "ED with PE: treat **ED first**.",
            "**Vaginismus**: education, relaxation and graded dilators used by the woman herself.",
            "SSRI side effect: planned switch to **mirtazapine or bupropion**, or add sildenafil.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Look for **depression, suicide risk, marital breakdown** and quack-drug harm.",
            "**Under 18**: POCSO Act, mandatory reporting.",
            "Saddle numbness, priapism over 4 hours or visual field loss need urgent referral.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **2, 6 and 12 weeks**.",
            "Psychiatry: suicidality, delusion, trauma, no response by 6-8 weeks.",
            "Urology or endocrinology: deformity, small testes, low testosterone, high prolactin.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Dapoxetine", "30 mg oral, 1-3 hours before sex; maximum 60 mg in 24 hours", "On demand; review at 4 weeks", "Nausea, dizziness, fainting; avoid in heart disease, mania, with SSRI or MAOI"],
            ["Lignocaine-prilocaine", "Thin layer on the glans before sex", "On demand", "Numbness in patient and partner"],
            ["Paroxetine (off label)", "10-40 mg oral daily", "Months, then taper", "Low desire, weight gain, withdrawal"],
            ["Clomipramine (off label)", "12.5-50 mg oral before sex", "On demand", "Anticholinergic, cardiac toxicity"],
            ["Sildenafil", "50 mg oral 1 hour before sex", "On demand", "Never with nitrates"],
          ],
        },
        {
          heading: "Differential of semen-loss complaint",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Dhat syndrome", "Normal urine and examination", "Education, CBT"],
            ["Urethritis", "Dysuria, discharge, exposure", "Syndromic treatment, partner"],
            ["Prostatitis", "Perineal pain, painful ejaculation", "Culture, antibiotics if bacterial"],
            ["Phosphaturia", "Clears with acetic acid", "Reassure"],
            ["Depression", "PHQ-9 of 10 or more", "SSRI, CBT, suicide assessment"],
            ["Delusion", "Fixed despite proof", "Psychiatry"],
          ],
        },
        {
          heading: "Types of premature ejaculation",
          columns: ["Type", "Latency", "Treatment"],
          rows: [
            ["Lifelong", "About 1 minute", "Dapoxetine or topical, behavioural therapy"],
            ["Acquired", "About 3 minutes or less", "Treat the cause"],
            ["Variable", "Sometimes short", "Reassure"],
            ["Subjective", "Normal", "Counsel"],
          ],
        },
      ],
      remember: [
        "**No tonic in Dhat** - it confirms the false belief.",
        "**PE = short, no control, distress.**",
        "**Morning erections present** suggests a psychological cause.",
        "**PLISSIT** is the counselling model for the family doctor.",
        "**Koro** is fear of the penis shrinking; epidemics in Assam and West Bengal.",
        "**Tramadol plus SSRI** risks serotonin syndrome.",
        "**Examine first, reassure second.**",
      ],
    },
  },
  "psychiatry-late-life-depression": {
    checked: "2026-10",
    updated: [
      "CCSMH guideline on anxiety in older adults (2024): CBT and antidepressants recommended; benzodiazepines not for routine use.",
      "AGS Beers Criteria (2023) and STOPP/START version 3 (2023): avoid TCAs, paroxetine and benzodiazepines.",
      "OPTIMUM trial (NEJM 2023): add aripiprazole in resistant late-life depression; bupropion augmentation had most falls.",
      "Lancet Commission on dementia (2024): depression is one of 14 modifiable risk factors.",
    ],
    master: {
      heading: "Late-life depression and anxiety in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Depressive episode at 60 or older; late-onset means the first episode after 60"],
        ["Burden", "LASI: about 8.3% probable major depression, 0.8% diagnosed"],
        ["Risk factors", "Widowhood, isolation, illness, stroke, sensory loss, drugs, abuse"],
        ["Mechanism", "Vascular damage of frontal-striatal circuits; may be a dementia prodrome"],
        ["Presentation", "Aches, fatigue, weight loss, early waking, memory complaints, anxiety; little sadness"],
        ["Pseudodementia", "Weeks, patient complains, 'I don't know', cues help, no aphasia"],
        ["Mimics", "Delirium, thyroid, B12, TB, cancer, Parkinson disease, drugs"],
        ["Tools", "PHQ-2, GDS-15 of 5 or more, Cornell scale in dementia, HMSE"],
        ["Tests", "CBC, glucose, sodium, creatinine, calcium, TSH, B12, ECG"],
        ["Non-drug", "Behavioural activation, problem-solving, CBT, exercise, social contact"],
        ["Drugs", "Sertraline 25-50 mg, escitalopram up to 10 mg, mirtazapine 7.5-15 mg at night"],
        ["Avoid", "TCAs, paroxetine, benzodiazepines, three or more CNS drugs"],
        ["Monitor", "Sodium at 2-4 weeks, falls, bleeding, ECG, suicide risk"],
        ["Refer", "Suicidality, psychosis, food refusal, two failed drugs, ECT"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "An older adult with low mood, aches or forgetfulness",
        steps: [
          { label: "Is attention impaired and fluctuating?", detail: "Yes: delirium - find the cause today", tone: "decision" },
          { label: "Ask interest, mood, sleep, suicide", detail: "See the patient alone and with family", tone: "warn" },
          { label: "GDS-15 and cognitive test", detail: "GDS 5 or more; HMSE, MoCA or Mini-Cog" },
          { label: "Look for medical causes and drugs", detail: "CBC, glucose, sodium, creatinine, calcium, TSH, B12, ECG" },
          { label: "Suicidal, psychotic or not eating?", detail: "Yes: admit, psychiatry, consider ECT", tone: "decision" },
          { label: "Start therapy and low-dose SSRI", detail: "Sertraline 25 mg for a week, then 50 mg" },
          { label: "Sodium at 2-4 weeks; repeat tests at 8-12 weeks", detail: "Better cognition supports pseudodementia", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepped care in late-life depression and anxiety",
        steps: [
          { label: "Educate, activate, correct hearing and vision", detail: "Daily activity plan, exercise, social contact" },
          { label: "Problem-solving therapy or CBT" },
          { label: "Sertraline or escitalopram at half dose", detail: "Mirtazapine if poor sleep, weight loss or bleeding risk" },
          { label: "Optimise the dose", detail: "Judge after 4-6 weeks at full dose" },
          { label: "Switch, or add aripiprazole with a specialist", detail: "2-2.5 mg, slow increase; watch akathisia" },
          { label: "ECT", detail: "Psychotic, suicidal or refusing food; age is no bar", tone: "warn" },
          { label: "Continue 12 months or more after remission", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Pseudodementia versus dementia",
        columns: ["Feature", "Pseudodementia", "Dementia"],
        rows: [
          ["Onset", "Weeks, dateable", "Years, insidious"],
          ["Who complains", "Patient", "Family"],
          ["Answers", "I don't know", "Near miss"],
          ["Cues", "Help", "Do not help"],
          ["Language, praxis", "Normal", "Impaired"],
          ["Worst time", "Morning", "Evening"],
          ["Antidepressant", "Cognition improves", "No change in cognition"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A depressive episode at **60 years or older**.",
            "**LASI**: about 8.3% have probable major depression; only 0.8% are diagnosed.",
            "**Late-onset** cases have more vascular disease and cognitive loss.",
            "Depression is **not normal ageing**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Social: **widowhood, loneliness, money worries, elder abuse**.",
            "Medical: **stroke, heart disease, Parkinson disease, diabetes, B12 deficiency**, sensory loss.",
            "Drugs: steroids, benzodiazepines, opioids, flunarizine, alcohol.",
            "**New anxiety after 60**: look for heart, lung, thyroid, drugs, depression and dementia.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Vascular depression**: small-vessel disease cuts frontal-striatal circuits.",
            "Executive dysfunction predicts **poor SSRI response**.",
            "SSRIs release **ADH** and empty **platelet serotonin**, causing low sodium and bleeding.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Aches, fatigue, weight loss, constipation, early waking**; sadness may be denied.",
            "Memory complaints, slowness, irritability and self-neglect are common.",
            "Anxiety shows as palpitations, dizziness and **fear of falling**.",
            "Always ask about **feeling a burden, suicide plans and stored tablets**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Pseudodementia**: weeks, 'I don't know', cues help, no aphasia.",
            "**Dementia**: years, near-miss answers, family complains.",
            "**Delirium**: hours to days, inattention, fluctuation.",
            "Exclude **thyroid disease, TB, cancer, Parkinson disease**.",
            "**Apathy** has no sadness or guilt.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**GDS-15 of 5 or more** suggests depression; use the Cornell scale in dementia.",
            "CBC, glucose, **sodium**, creatinine, calcium, **TSH, B12**.",
            "**ECG** before escitalopram, citalopram, TCAs or antipsychotics.",
            "Brain imaging for focal signs, gait change, head injury or a late first episode with decline.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Behavioural activation**, problem-solving therapy, CBT, exercise and social contact.",
            "**Sertraline 25 mg**, then 50 mg; or **escitalopram 5 mg**, maximum 10 mg.",
            "**Mirtazapine 7.5-15 mg** at night for poor sleep and appetite.",
            "Judge at **4-6 weeks**; continue **12 months or more** after remission.",
            "Same SSRIs plus CBT for **anxiety disorders**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Resistant illness: **add aripiprazole** with a specialist.",
            "**ECT** for psychosis, suicidality or food refusal.",
            "**Avoid TCAs, paroxetine, benzodiazepines, hydroxyzine**.",
            "Taper long-term benzodiazepines slowly; never stop suddenly.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Suicide**: fewer attempts but far more deaths per attempt.",
            "Confusion on an SSRI: check **sodium** first.",
            "Falls, GI bleeding, malnutrition and higher mortality.",
            "Recovered pseudodementia still carries a **higher dementia risk**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **1-2, 4 and 8 weeks**, then every 2-3 months.",
            "**Sodium at baseline and 2-4 weeks**.",
            "Refer for suicidality, psychosis, bipolarity or two failed drugs.",
            "Link to **NPHCE, Tele-MANAS 14416 and Elderline 14567**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline", "25 mg oral daily, then 50 mg; up to 200 mg", "12 months or more after remission", "Low sodium, bleeding, loose stools"],
            ["Escitalopram", "5 mg oral daily, then 10 mg maximum", "Same", "QT prolongation, low sodium"],
            ["Mirtazapine", "7.5-15 mg oral at night; up to 45 mg", "Same", "Sedation, weight gain"],
            ["Duloxetine", "30-60 mg oral daily", "Same", "BP rise; avoid if CrCl is under 30"],
            ["Buspirone", "5 mg oral twice daily, up to 30 mg/day", "Review at 4-6 weeks", "Dizziness; slow onset"],
          ],
        },
        {
          heading: "Pseudodementia, dementia, delirium",
          columns: ["Feature", "Pseudodementia", "Dementia", "Delirium"],
          rows: [
            ["Onset", "Weeks", "Years", "Hours to days"],
            ["Attention", "Mostly normal", "Normal until late", "Impaired"],
            ["Answers", "I don't know", "Near miss", "Drifting"],
            ["Reversible", "Yes", "No", "Yes"],
          ],
        },
        {
          heading: "Screening cut-offs",
          columns: ["Tool", "Cut-off", "Use"],
          rows: [
            ["PHQ-2", "3 or more", "Quick screen"],
            ["GDS-15", "5 or more", "Elders with physical illness"],
            ["PHQ-9", "10 or more", "Severity, follow-up"],
            ["Cornell scale", "Above 10", "Depression in dementia"],
            ["GAD-7", "10 or more, lower in elders", "Anxiety"],
          ],
        },
      ],
      remember: [
        "**'I don't know' = depression; near miss = dementia.**",
        "**Start low, go slow, but go all the way.**",
        "**Escitalopram 10 mg, citalopram 20 mg** are the ceilings in elders.",
        "**SAFE check**: Sodium, Anticoagulant or aspirin, Falls, ECG.",
        "**No amitriptyline or alprazolam** for sleepless elders.",
        "**ECT has no age limit.**",
        "**See the elder alone** to detect abuse.",
      ],
    },
  },
  "psychiatry-mental-healthcare-act-capacity": {
    checked: "2026-10",
    updated: [
      "Supreme Court (October 2025): National Human Rights Commission to monitor implementation of the Act.",
      "Supreme Court (July 2025, Sukdeb Saha): mental health is part of the right to life under Article 21.",
      "Bharatiya Nyaya Sanhita 2023: no general offence of attempted suicide.",
      "Central Mental Health Authority Regulations 2020: how to write and register an advance directive.",
    ],
    master: {
      heading: "Capacity and admission under the MHCA 2017 in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["The Act", "Replaced the 1987 Act; rights-based; presumes capacity"],
        ["Capacity (s4)", "Understand, appreciate consequences, communicate; specific to decision and time"],
        ["Not proof of incapacity", "Diagnosis, unwise choice, low MMSE score"],
        ["Advance directive (s5)", "Any adult, written, two witnesses, registered free; active when capacity is lost"],
        ["Representative (s14)", "Written choice; default order relative, caregiver, Board appointee"],
        ["Independent (s86)", "Own consent; may leave; 24-hour hold for assessment (s88)"],
        ["Supported (s89)", "Representative applies; psychiatrist plus one; harm or self-neglect; 30 days"],
        ["Beyond 30 days (s90)", "Two psychiatrists; Board decides in 21 days; 90, 120, 180 days"],
        ["Minor (s87)", "Guardian applies; attendant stays; Board told in 72 hours"],
        ["Emergency (s94)", "Any registered doctor; 72 hours; no ECT"],
        ["Prohibited (s95)", "Unmodified ECT, sterilisation as treatment, chaining"],
        ["Restraint (s97)", "Imminent harm only; psychiatrist authorises; no seclusion"],
        ["Review Board", "District Judge chairs; appeal to High Court in 30 days"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Patient refuses treatment: what to do",
        steps: [
          { label: "Is there immediate danger?", detail: "Yes: section 94, up to 72 hours, no ECT", tone: "warn" },
          { label: "Exclude delirium, low sugar, intoxication", detail: "Treat reversible causes first" },
          { label: "Give support, then test capacity", detail: "Understand, appreciate, reason, communicate", tone: "decision" },
          { label: "Capacity present", detail: "Respect the decision; explain risks; early review", tone: "good" },
          { label: "Capacity absent: check the directive", detail: "Follow it, or apply to the Board" },
          { label: "Section 89 criteria met?", detail: "Harm to self, harm to others or self-neglect; least restrictive", tone: "decision" },
          { label: "Supported admission for up to 30 days", detail: "Board told in 3 or 7 days; capacity review every 7 days" },
        ],
      },
      {
        kind: "branch",
        heading: "Which admission route?",
        root: "Person with mental illness needs inpatient care",
        arms: [
          { label: "Adult with capacity", tone: "good", steps: ["Section 86, own consent", "May leave on request", "24-hour hold if risk appears (s88)"] },
          { label: "Adult needing very high support", tone: "decision", steps: ["Section 89, representative applies", "Psychiatrist plus one other", "30 days, then section 90"] },
          { label: "Minor", tone: "warn", steps: ["Section 87, guardian applies", "Separate from adults, attendant stays", "Board told in 72 hours"] },
        ],
      },
      {
        kind: "compare",
        heading: "Section 89 versus section 90",
        columns: ["Point", "Section 89", "Section 90"],
        rows: [
          ["Duration", "Up to 30 days", "90, then 120, then 180 days"],
          ["Examiners", "Psychiatrist plus one other professional", "Two psychiatrists"],
          ["Risk pattern", "Recent", "Consistent or repeated"],
          ["Capacity review", "Every 7 days", "Every fortnight"],
          ["Board", "Told in 3 days (woman, minor) or 7 days", "Told in 7 days, decides in 21 days"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**MHCA 2017** replaced the Mental Health Act 1987 and protects patients' rights.",
            "**Mental illness** is a substantial disorder that grossly impairs function; intellectual disability is excluded.",
            "**Capacity is presumed** for every person.",
            "**Family signature is not consent** when the patient has capacity.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Test four steps: **understand, appreciate, reason, communicate**.",
            "Ask the patient to **repeat the information in own words**.",
            "Correct delirium, pain, deafness and language barriers first.",
            "Capacity is **decision-specific and time-specific**.",
            "Write the patient's own words and the date of the next review.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Reversible loss: **delirium, hypoxia, low sugar, intoxication, sepsis**.",
            "Psychiatric: acute psychosis, mania, severe depression, catatonia.",
            "Cognitive: moderate or severe dementia.",
            "**Lack of insight is not the same as incapacity**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Section 86**: independent, own consent.",
            "**Section 87**: minors, through the guardian.",
            "**Section 89**: supported, up to 30 days.",
            "**Section 90**: supported, beyond 30 days.",
            "**Section 94**: emergency treatment for 72 hours; not an admission route.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Offer care with **informed consent and the least restriction**.",
            "Look for an **advance directive**; it is binding when capacity is lost.",
            "Disagree with the directive? **Apply to the Board**.",
            "Involve the **nominated representative**: named person, relative, caregiver, Board appointee.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Section 94**: any registered doctor, to prevent death, serious harm or serious property damage.",
            "**No ECT** and no treatment unrelated to the emergency.",
            "**Section 89 criteria**: recent self-harm risk, violence or inability to care for self.",
            "One examiner is a psychiatrist; the other may be a **family physician**.",
            "Restraint only for **imminent harm**; seclusion is banned.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Minor**: separate ward, attendant stays, Board told in 72 hours.",
            "**Woman**: Board told within 3 days; a child under 3 stays with her.",
            "**Early dementia**: write the directive now.",
            "**Alcohol dependence with capacity**: no admission against will.",
            "**Delirium on a medical ward**: treat urgently in best interests.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Discharge request with suicide risk: **24-hour hold** for assessment.",
            "Chaining, locked rooms and hidden tablets violate rights.",
            "Penalty: up to **6 months in prison or Rs 10,000 fine**, or both, for a first offence.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Transfer with a note on danger, capacity, drugs and consent.",
            "Review capacity **every 7 days** in section 89 and every fortnight in section 90.",
            "Plan discharge with patient, representative and local doctor.",
            "Use **DMHP and Tele-MANAS 14416**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NHRC** monitors implementation after a Supreme Court order in October 2025.",
            "**Article 21** includes mental health (Supreme Court, July 2025).",
            "**BNS 2023** dropped the general offence of attempted suicide.",
          ],
        },
      ],
      tables: [
        {
          heading: "Emergency drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lorazepam", "1-2 mg oral or IM; 0.5-1 mg in elderly", "Repeat after 30-60 min; usual maximum 4 mg/day", "Respiratory depression"],
            ["Haloperidol + promethazine", "5 mg IM + 25-50 mg IM", "Repeat after 30-60 min if needed", "Dystonia, long QTc; avoid in Parkinson disease"],
            ["Olanzapine", "5-10 mg oral or 10 mg IM", "Repeat IM after 2 hours; maximum 20 mg/day", "Hypotension; not with IM benzodiazepine"],
          ],
        },
        {
          heading: "Admission routes",
          columns: ["Section", "Who applies", "Examiners", "Limit"],
          rows: [
            ["86", "Patient", "Medical officer or mental health professional", "Leaves on request"],
            ["87", "Guardian", "Psychiatrist plus one other", "Board review beyond 30 days"],
            ["89", "Representative", "Psychiatrist plus one other", "30 days"],
            ["90", "Representative", "Two psychiatrists", "90, 120, 180 days"],
          ],
        },
        {
          heading: "Time limits",
          columns: ["Limit", "What it is"],
          rows: [
            ["24 hours", "Hold on discharge; tell representative about restraint"],
            ["72 hours", "Emergency treatment; report a minor's admission"],
            ["3 or 7 days", "Report section 89 admission to the Board"],
            ["21 days", "Board decision under section 90"],
            ["30 days", "End of section 89; appeal to the High Court"],
          ],
        },
      ],
      remember: [
        "**UAC**: Understand, Appreciate, Communicate.",
        "**Unwise is not incapable.**",
        "**94 = 72 hours, any doctor, no ECT.**",
        "**3-7-21-30** for Board and section 89 time limits.",
        "**Directive works only when capacity is lost**, and not in an emergency.",
        "**MMSE does not decide capacity.**",
        "**One psychiatrist is a must; the second examiner can be you.**",
      ],
    },
  },
  "psychiatry-lithium-valproate-monitoring": {
    checked: "2026-10",
    updated: [
      "IGSLI/ISBD task force (2026): algorithm for kidney monitoring on lithium, with early nephrology referral.",
      "MHRA (February 2025): second specialist review not required for men already on valproate.",
      "MHRA (January and September 2024): two specialists before starting valproate under 55; contraception advice for men.",
      "WHO mhGAP (2023): advises against valproate in women and girls of childbearing potential.",
    ],
    master: {
      heading: "Mood stabiliser monitoring in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Why", "Lithium has a narrow therapeutic index; valproate is a major teratogen"],
        ["Lithium baseline", "eGFR, electrolytes, calcium, TSH, weight, CBC, ECG if at risk"],
        ["Level timing", "12 hours after the dose; 5-7 days after starting or change"],
        ["Level frequency", "Weekly until stable, 3-monthly in year 1, then 6-monthly"],
        ["Target", "0.6-0.8 mmol/L; 0.4-0.8 at 60-79 years; 0.4-0.7 from 80 years"],
        ["Organ tests", "eGFR, TSH, calcium, weight every 6 months"],
        ["Raises lithium", "Thiazide, ACE inhibitor, ARB, NSAID, dehydration, low salt"],
        ["Toxicity", "Coarse tremor, vomiting, ataxia, slurred speech, confusion, seizures"],
        ["Toxicity treatment", "Stop, IV saline, 6-hourly levels, dialysis by EXTRIP"],
        ["Valproate tests", "LFT, CBC, weight at baseline and within 6 months; ammonia if drowsy"],
        ["Valproate in women", "Avoid; 11% malformations, 30-40% neurodevelopmental disorders"],
        ["Carbamazepine", "HLA-B*1502, CBC, LFT, sodium; enzyme inducer"],
        ["Lamotrigine", "Slow titration; half schedule with valproate; stop for rash"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Starting and monitoring lithium",
        steps: [
          { label: "Baseline tests", detail: "eGFR, electrolytes, calcium, TSH, weight; ECG if at risk" },
          { label: "Start 300 mg twice daily", detail: "150-300 mg daily in the elderly" },
          { label: "Level at 5-7 days, 12 hours after the dose", detail: "Not in a lithium-heparin tube", tone: "decision" },
          { label: "Adjust and repeat weekly until stable", detail: "Target 0.6-0.8 mmol/L", tone: "good" },
          { label: "Level every 3 months in year 1", detail: "Then every 6 months; stay 3-monthly if high risk" },
          { label: "eGFR, TSH, calcium, weight every 6 months" },
          { label: "Illness, dehydration or a new drug?", detail: "Extra level; stop lithium if vomiting or diarrhoea", tone: "warn" },
        ],
      },
      {
        kind: "flow",
        heading: "Suspected lithium toxicity",
        steps: [
          { label: "Stop lithium; ABC, glucose, ECG", tone: "warn" },
          { label: "Level, creatinine, sodium, calcium", detail: "Repeat the level every 6 hours" },
          { label: "IV 0.9% saline", detail: "Watch sodium; no diuretics; charcoal does not work" },
          { label: "Coma, seizure or serious arrhythmia?", detail: "Yes: haemodialysis at any level", tone: "decision" },
          { label: "Level above 4.0 with impaired kidneys?", detail: "Yes: haemodialysis; also consider above 5.0 mmol/L", tone: "decision" },
          { label: "Recheck over 12 hours for rebound" },
          { label: "Find the cause and assess suicide risk", detail: "Sick-day card before discharge", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "A woman taking valproate",
        root: "Can she become pregnant?",
        arms: [
          { label: "Pregnant now", tone: "warn", steps: ["Do not stop suddenly", "Specialist review this week", "Detailed anomaly scan"] },
          { label: "Planning pregnancy", tone: "decision", steps: ["Continue contraception", "Change drug with a specialist", "Folic acid 5 mg daily"] },
          { label: "Not planning", tone: "neutral", steps: ["Offer a safer drug", "If none: IUCD or implant", "Yearly signed risk review"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Monitor four things: **baseline, level, organs, safety advice**.",
            "**Lithium**: benefit from about 0.6 mmol/L, toxicity likely above 1.5 mmol/L.",
            "**Valproate** is the most teratogenic mood stabiliser.",
            "NIMHANS audit: about **17% of women** patients got valproate; most were of childbearing age.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Lithium rises with **dehydration, diarrhoea, fever, heat, fasting, low salt**.",
            "Drugs that raise it: **thiazides, ACE inhibitors, ARBs, NSAIDs**.",
            "**SGLT2 inhibitors, theophylline and caffeine** lower it.",
            "Old age, CKD and heart failure raise the risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The kidney handles **lithium like sodium**.",
            "Lithium blocks ADH action in the collecting duct: **nephrogenic diabetes insipidus**.",
            "It blocks thyroid hormone release and raises **PTH and calcium**.",
            "Valproate depletes carnitine and blocks the urea cycle, so **ammonia rises**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Side effect: **fine tremor**, thirst, polyuria, weight gain.",
            "Toxicity: **coarse tremor, vomiting, ataxia, slurred speech, confusion**.",
            "**Chronic toxicity** is mainly neurological and can occur at modest levels.",
            "Valproate: weight gain, hair loss, PCOS, **jaundice, pancreatitis, bruising**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Lithium level: **12 hours after the dose, 5-7 days after a change**.",
            "Then **3-monthly in year 1, 6-monthly later**; high-risk patients stay 3-monthly.",
            "**Kidney, thyroid, calcium and weight every 6 months.**",
            "Valproate: **LFT, CBC, weight** at baseline and within 6 months.",
            "Carbamazepine: CBC, LFT, sodium and **HLA-B*1502** where available.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Maintenance target **0.6-0.8 mmol/L**; lower in elders.",
            "Hypothyroid: **levothyroxine, continue lithium**.",
            "BP: **amlodipine**. Pain: **paracetamol**.",
            "Stop slowly over **4 weeks to 3 months**.",
            "Lamotrigine: slow titration, **half schedule with valproate**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Stop lithium, **IV 0.9% saline**, level every 6 hours, watch sodium.",
            "**No diuretics; charcoal does not bind lithium**.",
            "**Dialysis**: above 4.0 mmol/L with impaired kidneys, or coma, seizure or arrhythmia at any level.",
            "Check for **rebound** over 12 hours after dialysis.",
            "Drowsy on valproate: **ammonia**, then levocarnitine with specialist advice.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Women who can become pregnant: avoid valproate**; malformations about 11%, neurodevelopmental problems 30-40%.",
            "**Pregnant on valproate**: do not stop suddenly; urgent specialist review.",
            "**Lithium in pregnancy**: level every 4 weeks, weekly from 36 weeks.",
            "**Men on valproate**: contraception, and plan 3 months before conception.",
            "**Fasting or major surgery**: plan ahead; stop lithium 24 hours before major surgery.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Sick-day rule**: stop lithium, take ORS, level within 24 hours.",
            "Nephrology: **eGFR below 45**, fast fall or proteinuria.",
            "Keep a clinic **register** with test dates.",
            "**SILENT**: cerebellar damage that lasts 2 months or more after stopping.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**MHRA 2024**: two specialists before starting valproate under 55 years.",
            "**MHRA 2025**: no second reviewer for men already on it.",
            "**IGSLI/ISBD 2026**: early nephrology referral, not automatic stopping of lithium.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lithium carbonate", "300 mg oral twice daily; usual 600-1200 mg/day by level", "Long term", "Tremor, polyuria, thyroid, kidney, calcium"],
            ["Valproate", "500 mg oral twice daily; 1000-2000 mg/day", "Long term", "Teratogen, liver, pancreas, platelets, weight"],
            ["Carbamazepine", "100-200 mg oral twice daily; 600-1200 mg/day", "Long term", "SJS/TEN, low sodium, enzyme inducer"],
            ["Lamotrigine", "25 mg oral daily for 2 weeks, 50 mg for 2 weeks, up to 200 mg", "Long term", "Rash; halve with valproate"],
          ],
        },
        {
          heading: "Lithium toxicity grades",
          columns: ["Level (mmol/L)", "Signs", "Action"],
          rows: [
            ["1.5-2.0", "Coarse tremor, vomiting, diarrhoea", "Stop, IV saline, repeat level"],
            ["2.0-2.5", "Ataxia, slurred speech, confusion", "High-dependency care, nephrology"],
            ["Above 2.5", "Seizure, coma, arrhythmia", "ICU, haemodialysis"],
          ],
        },
        {
          heading: "Monitoring schedule",
          columns: ["Test", "Lithium", "Valproate"],
          rows: [
            ["Level", "3-monthly in year 1, then 6-monthly", "Only if doubt"],
            ["Kidney, calcium, TSH", "6-monthly", "Not routine"],
            ["LFT and CBC", "CBC at baseline", "Baseline, within 6 months, yearly"],
            ["Weight", "6-monthly", "6-monthly"],
            ["Contraception", "Each visit", "Each visit; avoid the drug"],
          ],
        },
      ],
      remember: [
        "**DAN raises lithium**: Diuretics, ACE inhibitors and ARBs, NSAIDs.",
        "**KTC every 6 months**: Kidney, Thyroid, Calcium.",
        "**Fine tremor is a side effect; coarse tremor is toxicity.**",
        "**Never a lithium-heparin tube** for a lithium level.",
        "**Folic acid does not make valproate safe.**",
        "**Meropenem lowers valproate** - expect seizures.",
        "**Drowsy on valproate: send ammonia.**",
      ],
    },
  },
};

export default revision;
