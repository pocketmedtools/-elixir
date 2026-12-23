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
};

export default revision;
