import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-benzodiazepine-dependence": {
    checked: "2026-10",
    updated: [
      "ASAM-led joint guideline 2025: start the taper at 5-10% every 2-4 weeks, not above 25% every 2 weeks.",
      "AGS Beers 2023: avoid benzodiazepines and Z-drugs in older adults.",
      "NICE NG215 2022: agree a management plan and stop date at the first prescription.",
    ],
    master: {
      heading: "Benzodiazepine and sedative dependence at a glance",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Tolerance and withdrawal, with or without loss of control, on a GABA-A positive modulator"],
        ["Burden", "India: 1.08% of people aged 10-75 (1.18 crore) use sedatives non-medically (2019 survey)"],
        ["Risk factors", "Over 2-4 weeks of daily use, alprazolam, high dose, alcohol or opioid use, old age"],
        ["Mechanism", "Receptor uncoupling and glutamate rise; stopping leaves unopposed excitation"],
        ["Criteria", "DSM-5-TR 2 of 11 in 12 months; tolerance and withdrawal not counted if taken as prescribed"],
        ["Withdrawal", "Anxiety, insomnia, tremor, sensory change, seizure, delirium; 1 day to 3 weeks after stopping"],
        ["Assessment", "Dose, duration, missed-dose symptoms, alcohol, opioids, past seizure, PHQ-9, GAD-7, gait"],
        ["Tests", "Glucose, sodium, LFT, TSH; urine screen misses clonazepam, lorazepam and Z-drugs"],
        ["Taper", "5-10% every 2-4 weeks; never above 25% every 2 weeks; hold if symptoms"],
        ["Emergency", "Seizure: lorazepam 0.1 mg/kg IV, maximum 4 mg; overdose: ABC and supportive care"],
        ["Avoid", "Abrupt stop; flumazenil in long-term users, TCA overdose or epilepsy"],
        ["Prevention", "2-4 weeks at most, written stop date, CBT-I or SSRI first"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing a long-term sedative user",
        steps: [
          { label: "Ask drug, dose, duration, last dose", detail: "See every strip, including combination tablets" },
          { label: "Missed-dose symptoms?", detail: "Yes means physical dependence", tone: "decision" },
          { label: "Loss of control, craving or harm?", detail: "2 or more of 11 criteria: use disorder", tone: "decision" },
          { label: "Check the danger list", detail: "Past seizure or delirium, alcohol, opioids, pregnancy, suicidality", tone: "warn" },
          { label: "Any danger present: refer or admit", tone: "warn" },
          { label: "None present: OPD taper", detail: "Shared plan with CBT-I", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Taper in family practice",
        caption: "ASAM-led joint guideline 2025",
        steps: [
          { label: "Explain and agree", detail: "Letter or brief advice; treat anxiety, depression, insomnia" },
          { label: "Stabilise the dose", detail: "One prescriber; consider a longer-acting drug if interdose symptoms" },
          { label: "Cut 5-10% every 2-4 weeks", detail: "Never above 25% every 2 weeks" },
          { label: "Symptoms? Hold the dose", detail: "Then smaller steps; do not climb back", tone: "decision" },
          { label: "Slowest at the end", detail: "Diazepam 1-2 mg, then 0.5-1 mg steps" },
          { label: "Stop and follow up", detail: "1, 3 and 6 months", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Relapse, rebound or withdrawal?",
        columns: ["Feature", "Relapse", "Rebound", "Withdrawal"],
        rows: [
          ["Symptoms", "Original ones", "Original, stronger", "New ones too"],
          ["Onset", "Weeks to months", "1-3 days", "1 day to 3 weeks"],
          ["Clue", "Same worry", "Worse sleep", "Tremor, sound sensitivity, fits"],
          ["Action", "CBT or SSRI", "Reassure", "Hold or slow taper"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Physical dependence** means tolerance and withdrawal; it can occur on a correctly taken prescribed dose.",
            "**Use disorder** adds craving, loss of control and harm: 2 or more of 11 criteria in 12 months.",
            "In India about **1.08% of people aged 10-75** use sedatives non-medically (2019 survey).",
            "Most family practice cases are **iatrogenic**, from refills without review.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Daily use **beyond 2-4 weeks**, high dose and short-acting potent drugs such as **alprazolam**.",
            "Alcohol or opioid use, chronic anxiety, insomnia, pain and old age.",
            "No stop date, many prescribers and over-the-counter sale.",
            "Look for a hidden sedative in **combination tablets** with an SSRI or propranolol.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Benzodiazepines raise the **frequency** of chloride-channel opening; barbiturates prolong its duration.",
            "Long use uncouples GABA-A receptors and raises **glutamate** activity.",
            "Stopping leaves unopposed excitation: anxiety, tremor and **seizures**.",
            "**Lorazepam, oxazepam and temazepam** have no active metabolites, so they suit liver disease.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Clues are early refills, falls, forgetfulness and **morning anxiety before the next dose**.",
            "**Intoxication** looks like drunkenness without the smell of alcohol.",
            "**Withdrawal** brings tremor, sweating, brisk reflexes, insomnia and sensitivity to light and sound.",
            "It starts within a day of a short-acting drug, but **up to 3 weeks** after a long-acting one.",
            "Fever, confusion or hallucinations mean **withdrawal delirium**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "The diagnosis is **clinical**; test glucose, sodium, kidney and liver function, and TSH.",
            "A **negative urine screen** does not exclude clonazepam, lorazepam, alprazolam or zolpidem.",
            "Record **PHQ-9, GAD-7 and AUDIT-C** before the taper.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Agree a **shared plan**; never stop suddenly.",
            "Reduce by **5-10% every 2-4 weeks**, and never more than 25% every 2 weeks.",
            "Consider **diazepam or clonazepam** if a short-acting drug causes interdose symptoms.",
            "If withdrawal appears, **hold the dose**, then take smaller steps.",
            "Add **CBT or CBT-I** and treat the anxiety or depression underneath.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for past seizure or delirium, mixed dependence, unstable illness or **suicidality**.",
            "Withdrawal seizure: **lorazepam 0.1 mg/kg IV, maximum 4 mg**, after airway and glucose.",
            "Overdose: airway, breathing and **supportive care**; give naloxone first if pupils are pinpoint.",
            "**Avoid flumazenil** in long-term users, tricyclic overdose and epilepsy, because it causes fits.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Age 65 or more**: avoid sedatives and offer a taper to every long-term user.",
            "**Liver disease or frail elder**: do not convert to diazepam; it accumulates.",
            "**Pregnancy**: taper slowly with specialist help; warn about floppy infant and newborn withdrawal.",
            "**With opioids**: high risk of death; taper one drug at a time and arrange naloxone.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review **every 2-4 weeks** during the taper, with small supplies and a written card.",
            "Ask about mood, **suicidal thoughts**, sleep and alcohol at each step.",
            "Refer high-dose or multi-drug use, failed tapers, pregnancy and psychosis.",
            "Helplines: de-addiction **14446** and Tele-MANAS **14416**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "The **2025 joint guideline** made the first cuts smaller: 5-10%, not the older 10-25%.",
            "**Beers 2023** still says avoid benzodiazepines and Z-drugs in older people.",
            "**NICE 2022** wants a plan and stop date from the first prescription.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for taper, withdrawal and overdose",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Diazepam taper", "Equivalent dose oral, 1-3 divided doses", "Cut 5-10% every 2-4 weeks", "Accumulates in elders and liver disease"],
            ["Clonazepam taper", "Equivalent dose oral, 1-2 times daily", "Same percentage steps", "Sedation, falls"],
            ["Lorazepam for seizure", "0.1 mg/kg IV, maximum 4 mg", "Repeat once if needed", "Respiratory depression"],
            ["Flumazenil", "0.2 mg IV over 30 seconds, small repeats", "Single use, watch re-sedation", "Fits in dependent patients or TCA overdose"],
            ["Naloxone", "0.4 mg IV or IM, repeat to restore breathing", "Short action, observe", "Opioid withdrawal"],
            ["Escitalopram", "5-10 mg oral once daily, up to 20 mg", "Months, for underlying anxiety", "Low sodium, QT, early jitteriness"],
          ],
        },
        {
          heading: "Approximate equivalents of diazepam 5 mg",
          columns: ["Drug", "Dose", "Note"],
          rows: [
            ["Alprazolam", "0.25 mg", "Short-acting; hardest to stop"],
            ["Clonazepam", "0.25 mg", "Long-acting"],
            ["Lorazepam", "0.5 mg", "Safe in liver disease"],
            ["Chlordiazepoxide", "12.5 mg", "Alcohol withdrawal"],
            ["Nitrazepam", "5 mg", "Hangover, falls"],
            ["Zolpidem", "10 mg", "Sleep-walking, sleep-driving"],
            ["Zopiclone", "7.5 mg", "Bitter taste"],
          ],
        },
        {
          heading: "Dependence or use disorder?",
          columns: ["Point", "Physical dependence", "Use disorder"],
          rows: [
            ["Control", "Takes as prescribed", "Escalates, runs out early"],
            ["Craving", "Absent", "Common"],
            ["Harm", "Little", "Work, family, legal"],
            ["Care", "Slow OPD taper", "Taper plus addiction care"],
          ],
        },
      ],
      remember: [
        "**Ben wants it more Frequently, Barb wants it longer (Duration)**.",
        "**LOT** is safe for the liver: Lorazepam, Oxazepam, Temazepam.",
        "**5-10% every 2-4 weeks**, slowest at the end.",
        "**Hold, do not climb** when symptoms appear.",
        "**Dependence is not addiction** when tablets are taken as prescribed.",
        "**First adult seizure**: ask about a stopped sedative or alcohol.",
        "**Pinpoint pupils**: naloxone, not flumazenil.",
      ],
    },
  },
  "psychiatry-psychological-therapies": {
    checked: "2026-10",
    updated: [
      "WHO mhGAP 2023: structured psychological treatment is strongly recommended for moderate to severe depression in adults.",
      "WHO 2024: implementation manual for psychological interventions by non-specialists.",
      "NICE NG222 2022: menu of treatments by severity, with patient choice and least intrusive first.",
    ],
    master: {
      heading: "Psychological therapies in primary care at a glance",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Structured talking treatment through a therapeutic alliance"],
        ["Need", "India: 10.6% current mental illness; treatment gap about 85% (NMHS 2015-16)"],
        ["Types", "Supportive, behavioural, CBT, IPT, third-wave, psychodynamic"],
        ["Counselling skills", "Empathy, genuineness, positive regard; OARS; BATHE"],
        ["Assessment", "Safety, medical cause, PHQ-9 or GAD-7, five-area formulation, SMART goals"],
        ["CBT", "8-16 sessions, here-and-now, homework, thought record, experiments"],
        ["Behavioural activation", "Explain loop, monitor, list, schedule, review"],
        ["Problem-solving", "List, define, goal, brainstorm, weigh, plan, review"],
        ["Evidence", "HAP Goa: remission 64% versus 39%; PM+ 5 sessions; Friendship Bench"],
        ["Therapy or drug", "Therapy first if less severe; both if more severe"],
        ["Follow-up", "PHQ-9 every 2-4 weeks; response 50% fall; remission below 5"],
        ["Refer", "Suicidal plan, psychosis, mania, severe OCD or PTSD, no response"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Choosing a therapy in the OPD",
        steps: [
          { label: "Suicidal plan, psychosis or mania?", detail: "Yes: same-day specialist care", tone: "warn" },
          { label: "Medical cause, drugs or alcohol?", detail: "TSH, haemoglobin, B12, medicines", tone: "decision" },
          { label: "Score PHQ-9 and GAD-7" },
          { label: "What is the main driver?", detail: "Withdrawal, life problem, fear, thoughts, loss", tone: "decision" },
          { label: "Match the therapy", detail: "Activation, problem-solving, exposure, CBT, IPT or support" },
          { label: "Set homework and review in 2 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepped care for depression and anxiety",
        steps: [
          { label: "Step 1: recognise", detail: "Screen, psychoeducate, watch for 2 weeks" },
          { label: "Step 2: low intensity", detail: "Activation, problem-solving, guided self-help" },
          { label: "Step 3: high intensity", detail: "CBT or IPT 8-16 sessions, SSRI, or both" },
          { label: "Step 4: specialist", detail: "Risk, psychosis, resistance, inpatient care", tone: "warn" },
        ],
      },
      {
        kind: "cycle",
        heading: "Problem-solving cycle",
        steps: [
          { label: "List and choose one problem" },
          { label: "Define it and set a goal" },
          { label: "Brainstorm solutions", detail: "The patient produces them" },
          { label: "Weigh pros and cons" },
          { label: "Plan: what, when, with whom" },
          { label: "Do and review", tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Psychotherapy** is planned talking treatment through a professional relationship.",
            "**Counselling** helps a person decide for themselves; it is not advice.",
            "India's treatment gap for common mental disorders is **about 85%** (NMHS 2015-16).",
            "**Task-sharing** with trained lay workers is safe and effective.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Alliance**, hope and a shared plan explain much of the benefit in every therapy.",
            "**Beck**: thoughts drive feelings and behaviour; the triad is self, world and future.",
            "**Avoidance keeps fear alive**; exposure allows new safety learning.",
            "**Less activity means less pleasure**; activation breaks that loop.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Supportive**: listening, ventilation and guidance.",
            "**Behavioural**: activation, exposure, relaxation and contingency management.",
            "**CBT**: cognitive work plus behavioural tasks.",
            "**Third wave**: mindfulness, ACT and DBT.",
            "**IPT**: grief, role dispute, role transition or interpersonal deficit.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Check **suicide, psychosis, mania, abuse and alcohol** before starting.",
            "Exclude thyroid disease, anaemia, B12 deficiency and culprit drugs.",
            "Record **PHQ-9 or GAD-7** and function as a baseline.",
            "Draw five areas: **situation, thoughts, feelings, body and behaviour**.",
            "Agree one or two small, measurable goals.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Counselling skills**: open questions, affirm, reflect and summarise (OARS).",
            "**BATHE** gives structure to a 5-minute talk.",
            "**Behavioural activation**: explain, monitor, list, schedule, review.",
            "**Problem-solving**: the patient, not the doctor, produces the solutions.",
            "**Slow breathing** and muscle relaxation help acute anxiety.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**CBT** takes 8 sessions for less severe and 16 for more severe depression.",
            "Tools are the **thought record, Socratic questions and behavioural experiments**.",
            "**Exposure and response prevention** treats OCD; trauma-focused CBT or EMDR treats PTSD.",
            "Add an **SSRI** in more severe illness or if there is little change by 4-6 weeks.",
            "Avoid regular **benzodiazepines** during exposure; they block learning.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Adolescents**: see alone and with parents; use RKSK clinics.",
            "**Low literacy**: pictures, stories and voice notes replace written diaries.",
            "**Perinatal**: the WHO Thinking Healthy Programme uses CBT methods.",
            "**After disaster**: Look, Listen, Link; no single-session debriefing.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Some patients **worsen**, drop out or become dependent on the therapist.",
            "Keep **boundaries**; notice transference and countertransference.",
            "**Suicidal plan, psychosis, mania or stupor** needs same-day specialist care.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Repeat the score **every 2-4 weeks**; response is a 50% fall and remission is PHQ-9 below 5.",
            "Use **DMHP**, a registered clinical psychologist or **Tele-MANAS 14416**.",
            "Finish with a **relapse prevention** and safety plan, then booster visits.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2023** strongly recommends psychological treatment for moderate to severe adult depression.",
            "**WHO 2024** published a manual for running these services.",
            "**NICE 2022** offers a menu by severity with patient choice.",
          ],
        },
      ],
      tables: [
        {
          heading: "Medicines used beside therapy",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Escitalopram", "10 mg oral once daily (5 mg in elders)", "At least 6 months after remission", "Nausea, low sodium, QT"],
            ["Sertraline", "50 mg oral once daily, up to 200 mg", "At least 6 months after remission", "Loose stools, bleeding with NSAIDs"],
            ["Fluoxetine", "20 mg oral once daily; 10 mg start in adolescents", "At least 6 months after remission", "Activation, drug interactions"],
            ["Clonazepam (crisis)", "0.25-0.5 mg oral once or twice daily", "Days to 2-4 weeks", "Dependence; blunts exposure"],
          ],
        },
        {
          heading: "Which therapy for which problem",
          columns: ["Problem", "Therapy", "Length"],
          rows: [
            ["Depression", "Activation, CBT, IPT, problem-solving", "6-16 sessions"],
            ["Panic, GAD, phobia", "CBT with exposure", "7-15 sessions"],
            ["OCD", "Exposure and response prevention", "Specialist-led"],
            ["PTSD", "Trauma-focused CBT or EMDR", "8-12 sessions"],
            ["Insomnia", "CBT-I", "About 4-8 sessions"],
            ["Self-harm, borderline", "DBT", "Months"],
            ["Substance use", "Motivational interviewing", "Brief, repeated"],
          ],
        },
        {
          heading: "Counselling, advice and psychotherapy",
          columns: ["Point", "Advice", "Counselling", "Psychotherapy"],
          rows: [
            ["Who decides", "Doctor", "Client", "Both together"],
            ["Focus", "Information", "Current problem", "Patterns of thought and behaviour"],
            ["Length", "Minutes", "1-6 sessions", "8 or more"],
          ],
        },
      ],
      remember: [
        "**BATHE**: Background, Affect, Trouble, Handling, Empathy.",
        "**OARS**: Open, Affirm, Reflect, Summarise.",
        "**Rogers**: empathy, genuineness, positive regard.",
        "**Beck's triad**: self, world, future.",
        "**Act first, feeling follows**.",
        "**HAP Goa**: 64% versus 39% remission.",
        "**PM+**: 5 sessions, 4 skills.",
        "**No homework, no CBT**.",
      ],
    },
  },
  "psychiatry-chronic-illness-mental-health": {
    checked: "2026-12",
    updated: [
      "ESC 2025: first consensus statement on mental health and cardiovascular disease; Psycho-Cardio teams and ACTIVE principles.",
      "ADA 2026: at least yearly screening for anxiety and fear of hypoglycaemia; ADA 2027 widens psychosocial screening further.",
      "ASCO 2023: psychological treatment before drugs in adult cancer survivors.",
    ],
    master: {
      heading: "Mental health in chronic physical illness at a glance",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Mental disorder together with a long-term physical disease; the link is two-way"],
        ["Burden", "2-3 times commoner; South Asia screening: COPD 44%, diabetes 40%, stroke 39%, cancer 37%"],
        ["Mechanism", "Cortisol, inflammation, autonomic imbalance, platelets, poor self-care"],
        ["Types", "Normal adjustment, illness distress, adjustment disorder, depression, organic, demoralisation"],
        ["Screen", "PHQ-2, then PHQ-9; GAD-7; HADS in wards; PAID or DDS in diabetes"],
        ["Exclude", "Delirium, hypothyroidism, anaemia, B12, sodium, calcium, drugs, sleep apnoea"],
        ["Model", "Collaborative care; INDEPENDENT India 71.6% versus 57.4%"],
        ["Non-drug", "CBT, activation, exercise, rehabilitation, DSMES"],
        ["Drug", "Sertraline 50 mg or escitalopram 5-10 mg once daily; avoid tricyclics in heart disease"],
        ["Cancer", "Therapy first; no paroxetine, fluoxetine or bupropion with tamoxifen"],
        ["Cautions", "Bleeding with antiplatelets, sodium, QT, glucose"],
        ["Refer", "Suicidal plan, psychosis, treatment refusal, two failed trials"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Low mood in a patient with chronic illness",
        steps: [
          { label: "Ask the PHQ-2", detail: "3 or more: do the PHQ-9" },
          { label: "Suicidal plan or psychosis?", detail: "Yes: same-day specialist care", tone: "warn" },
          { label: "Fluctuating attention?", detail: "Yes: delirium work-up", tone: "decision" },
          { label: "Medical or drug cause?", detail: "TSH, B12, CBC, sodium, calcium; steroid, levetiracetam", tone: "decision" },
          { label: "Distress or depression?", detail: "Pleasure kept: distress. Pleasure lost: depression", tone: "decision" },
          { label: "Treat mood and disease together", detail: "Collaborative care, score every 2-4 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepped treatment",
        caption: "NICE CG91; drug details from current practice",
        steps: [
          { label: "All: educate, treat pain, sleep, anaemia" },
          { label: "Mild: exercise, guided self-help, peer support" },
          { label: "Moderate: CBT, activation, problem-solving", detail: "Add an SSRI by preference or past response" },
          { label: "Severe: therapy plus sertraline 50 mg daily", detail: "Review at 1-2 weeks" },
          { label: "No response or risk: psychiatrist", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing care by disease",
        root: "Depression confirmed",
        arms: [
          { label: "Diabetes", steps: ["SSRI and CBT", "Duloxetine if neuropathic pain", "Avoid weight-gaining drugs"] },
          { label: "After MI", steps: ["Sertraline", "Cardiac rehabilitation", "PPI if bleeding risk"], tone: "good" },
          { label: "Heart failure", steps: ["CBT and exercise first", "SSRIs did not beat placebo"] },
          { label: "Cancer", steps: ["Psychological first", "Check tamoxifen", "Mirtazapine for sleep, appetite"] },
          { label: "Never after MI", steps: ["Tricyclics"], tone: "warn" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Depression is **2-3 times commoner** in chronic physical illness.",
            "South Asian screening studies found it in **about 40% of people with diabetes**.",
            "About **1 in 5** has major depression after a heart attack.",
            "An understandable cause does not make it **untreatable**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Pain, disability, new diagnosis, dialysis, insulin start and **treatment cost**.",
            "Past depression, isolation, stigma and alcohol.",
            "Culprit drugs: **steroids, interferon, levetiracetam, isotretinoin, cycloserine and efavirenz**.",
            "**Beta-blockers** are not a proven cause.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "High **cortisol** adds insulin resistance, visceral fat and hypertension.",
            "**Cytokines** cause tiredness, poor appetite and low interest.",
            "High sympathetic tone and **platelet activation** harm the heart.",
            "Missed tablets, smoking and inactivity complete the **two-way loop**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Suspect it when **disease control slips** or tablets are missed.",
            "Trust **anhedonia, guilt and hopelessness**; fatigue and appetite loss may be the disease.",
            "**Distress** is about the illness; depression spoils all of life.",
            "Ask about suicide and access to **insulin, opioids and pesticides**.",
            "**Fluctuating attention** means delirium.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**PHQ-2** of 3 or more leads to a PHQ-9; act at 10 or more.",
            "**HADS** suits wards and cancer: 11 or more is a probable case.",
            "**PAID** of 40 or more, or DDS of 2.0 or more, shows diabetes distress.",
            "Check **TSH, B12, CBC, sodium, calcium**, kidney and liver function.",
            "Do an **ECG** before escitalopram or a tricyclic in heart disease.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **collaborative care**: one coordinator, regular scores, specialist backup.",
            "Offer **CBT, behavioural activation, exercise** and rehabilitation.",
            "**Sertraline 50 mg once daily** is the usual first drug; escitalopram 5-10 mg is an alternative.",
            "Continue for **at least 6 months after remission**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**After MI**: sertraline is safe; avoid tricyclics; no proven fall in deaths.",
            "**Heart failure and CKD**: SSRIs did not beat placebo; favour therapy and review benefit.",
            "**Diabetes**: watch for hypoglycaemia; duloxetine helps neuropathic pain with depression.",
            "**Cancer**: therapy first; with tamoxifen avoid paroxetine, fluoxetine and bupropion.",
            "**TB**: linezolid with an SSRI risks serotonin syndrome.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Suicidal plan**, unexplained hypoglycaemia or refusal of treatment needs same-day help.",
            "SSRI with **aspirin, clopidogrel or NSAID** raises bleeding; consider a PPI.",
            "Check **sodium** at about 2 weeks in elders.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **1-2 weeks**, then every 2-4 weeks.",
            "Track **PHQ-9 with BP and HbA1c** on one page.",
            "Refer for psychosis, bipolar disorder or two failed adequate trials.",
            "**Tele-MANAS 14416** gives free support.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESC 2025** wants two-way screening and Psycho-Cardio teams.",
            "**ADA 2027** widens regular screening to sleep, substance use and disordered eating.",
            "**ASCO 2023** puts therapy before drugs in cancer survivors.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antidepressants in physical illness",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline", "25-50 mg oral once daily, up to 200 mg", "At least 6 months after remission", "Bleeding, low sodium; best in heart disease"],
            ["Escitalopram", "5-10 mg oral once daily, max 20 mg (10 mg over 65)", "At least 6 months after remission", "QT prolongation, low sodium"],
            ["Mirtazapine", "15 mg oral at night, up to 45 mg", "At least 6 months after remission", "Weight gain; useful in cancer with poor appetite"],
            ["Duloxetine", "30 mg oral for 1 week, then 60 mg once daily", "At least 6 months after remission", "Raised BP; avoid in severe kidney or liver disease"],
            ["Venlafaxine XR", "37.5-75 mg oral once daily, up to 225 mg", "At least 6 months after remission", "Raised BP; suitable with tamoxifen"],
            ["Amitriptyline", "10-25 mg oral at night for pain", "Review regularly", "Avoid after MI; fatal in overdose"],
          ],
        },
        {
          heading: "Distress or depression in diabetes?",
          columns: ["Feature", "Distress", "Depression"],
          rows: [
            ["Focus", "Diabetes care", "All of life"],
            ["Pleasure", "Kept", "Lost"],
            ["Tool", "PAID 40 or more", "PHQ-9 of 10 or more"],
            ["Treatment", "Education, simpler regimen", "Therapy, SSRI"],
          ],
        },
        {
          heading: "Trials to quote",
          columns: ["Trial", "Message"],
          rows: [
            ["SADHART", "Sertraline is safe after ACS"],
            ["ENRICHD", "CBT helps mood, not survival"],
            ["MOOD-HF", "Escitalopram no better than placebo in heart failure"],
            ["CAST", "Sertraline no better than placebo in non-dialysis CKD"],
            ["INDEPENDENT", "Collaborative care works in Indian diabetes clinics"],
          ],
        },
      ],
      remember: [
        "**Two questions in every NCD clinic**: interest and mood.",
        "**Understandable is not untreatable**.",
        "**Sertraline for the heart, no tricyclics**.",
        "**Tamoxifen**: no paroxetine, fluoxetine or bupropion.",
        "**Distress needs education, depression needs treatment**.",
        "**ACTIVE**: Acknowledge, Check, Tools, Implement, Venture, Evaluate.",
        "**SSRI plus antiplatelet**: think PPI.",
      ],
    },
  },
};

export default revision;
