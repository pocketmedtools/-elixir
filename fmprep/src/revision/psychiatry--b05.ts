import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-antipsychotics-practice": {
    checked: "2026-10",
    updated: [
      "Maudsley Prescribing Guidelines 15th edition (2024): dosing, hyperbolic tapering, metformin for weight gain.",
      "US FDA approval of xanomeline-trospium (2024): first non-D2 antipsychotic.",
      "US FDA removal of the clozapine REMS (2025); ANC monitoring per label continues.",
      "US FDA approval of brexpiprazole for Alzheimer agitation (2023).",
      "WHO mhGAP guideline update (2023): antipsychotics in non-specialist care with physical-health monitoring.",
    ],
    master: {
      heading: "Master revision table - antipsychotics: use and monitoring",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Drugs that relieve psychosis by **D2 blockade in the mesolimbic pathway**; atypicals add **5-HT2A blockade** or **D2 partial agonism**."],
        ["Uses", "Schizophrenia, **mania and bipolar maintenance**, psychotic depression, augmentation in resistant depression, agitation, delirium (short-term), Tourette, nausea and hiccups."],
        ["Mechanism", "Four pathways: mesolimbic (benefit), mesocortical (negative symptoms), **nigrostriatal (EPS)**, **tuberoinfundibular (prolactin)**; therapeutic **D2 occupancy 65-80%**."],
        ["Classification", "Typical - phenothiazines, butyrophenones, thioxanthenes, diphenylbutylpiperidines; high vs low potency; atypical - risperidone, olanzapine, quetiapine, clozapine, amisulpride; partial agonists - aripiprazole, cariprazine."],
        ["Typical vs atypical", "Typicals - **more EPS, TD and prolactin**; atypicals - **more metabolic**; efficacy equal except **clozapine** (CATIE, CUtLASS)."],
        ["Dosing", "One drug, lowest dose; first episode half dose; **trial 4-6 weeks**; TRS = 2 failed drugs of 6 weeks at 600 mg CPZ equivalents - **clozapine**."],
        ["EPS", "**Dystonia hours** (procyclidine IM), **akathisia days** (propranolol), **parkinsonism weeks** (reduce, trihexyphenidyl), **TD months** (stop anticholinergic, VMAT2 inhibitor)."],
        ["NMS", "**FEVER**, CK over 1,000; stop drug, ICU, cooling, fluids, lorazepam, **bromocriptine or dantrolene**; rechallenge after 2 weeks."],
        ["Metabolic monitoring", "Baseline weight, waist, BP, HbA1c, lipids, prolactin, ECG if risk; **weight weekly for 6 weeks**, all at **12 weeks, 1 year, then annually**."],
        ["Clozapine", "ANC **weekly 18 weeks, fortnightly to 1 year, monthly**; stop if **under 1.5**; troponin and CRP weekly for 4 weeks; constipation, seizures."],
        ["Depots", "Fluphenazine decanoate 12.5-50 mg 2-4 weekly; haloperidol decanoate 50-300 mg 4 weekly; **paliperidone 150/100 mg then 75 mg monthly**; olanzapine pamoate 3-hour watch."],
        ["Special groups", "Dementia - **mortality 1.6-1.7 times**; Lewy body - avoid typicals; pregnancy - continue, screen GDM; breastfeeding - avoid clozapine; CKD - reduce amisulpride, paliperidone."],
        ["Follow-up", "Every 2 weeks at start, then 1-3 monthly; **annual physical review**; stop smoking (reduce clozapine dose); refer for TRS, NMS, TD, pregnancy."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Starting and reviewing an antipsychotic",
        steps: [
          { label: "Confirm indication and psychiatric plan", detail: "First episode is referred; GP continues in shared care" },
          { label: "Baseline physical checks", detail: "Weight, waist, BP, HbA1c, lipids, prolactin, ECG if cardiac risk", tone: "decision" },
          { label: "Choose by side-effect profile", detail: "Weight concern: aripiprazole; sleep and agitation: olanzapine; avoid prolactin: not risperidone" },
          { label: "Start low, one drug, review in 2 weeks", detail: "Ask about EPS, sedation, adherence; weigh weekly for 6 weeks" },
          { label: "No response after 4-6 weeks at adequate dose?", detail: "Check adherence; switch class; after 2 failures refer for clozapine", tone: "decision" },
          { label: "Fever, rigidity, confusion", detail: "Suspect NMS: stop drug, admit", tone: "warn" },
          { label: "Remission: continue and monitor", detail: "1-2 years after first episode; 12-week, 1-year, annual metabolic checks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing antipsychotic weight gain",
        steps: [
          { label: "Prevent: choose low-risk drug, counsel diet and activity", detail: "Weigh weekly in first 6 weeks" },
          { label: "Gain of 7% or more: lifestyle programme", detail: "Diet, 150 min/week exercise, stop sugary drinks" },
          { label: "Reduce dose or switch", detail: "To aripiprazole, lurasidone or ziprasidone if mental state allows", tone: "decision" },
          { label: "Add metformin", detail: "500 mg twice daily, rising to 1 g twice daily; check eGFR" },
          { label: "Specialist options", detail: "GLP-1 receptor agonist; treat diabetes and lipids by standard targets", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Extrapyramidal syndromes side by side",
        columns: ["Syndrome", "Onset", "Clue", "Treat with"],
        rows: [
          ["Acute dystonia", "Hours to 5 days", "Oculogyric crisis, torticollis", "Procyclidine or promethazine IM"],
          ["Akathisia", "Days to weeks", "Restless legs, pacing", "Propranolol; lower dose"],
          ["Parkinsonism", "Weeks", "Symmetrical rigidity, tremor", "Lower dose; trihexyphenidyl"],
          ["Tardive dyskinesia", "Months to years", "Orofacial chewing movements", "Stop anticholinergic; VMAT2 inhibitor; clozapine"],
          ["NMS", "Usually first 2 weeks", "Fever, lead-pipe rigidity, high CK", "Stop drug; ICU; bromocriptine or dantrolene"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Antipsychotics** relieve psychosis mainly by blocking **dopamine D2 receptors** in the mesolimbic pathway.",
            "Uses include schizophrenia, **mania**, psychotic depression, agitation and short-term delirium.",
            "In India, psychotic disorders have **1.41% lifetime prevalence** (NMHS 2015-16).",
            "People with severe mental illness die **15-20 years early**, mostly from heart disease and diabetes.",
            "The GP continues treatment in **shared care** and does the physical-health monitoring.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Mesolimbic** blockade relieves delusions and hallucinations.",
            "**Mesocortical** blockade can worsen negative and cognitive symptoms.",
            "**Nigrostriatal** blockade causes extrapyramidal symptoms; **tuberoinfundibular** blockade raises prolactin.",
            "Benefit needs **65-80% D2 occupancy**; above about 78% EPS appear.",
            "**H1 and 5-HT2C** blockade cause weight gain; **alpha1** blockade causes postural hypotension.",
            "**Clozapine** works at low D2 occupancy, so it rarely causes EPS.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Typical** drugs: haloperidol, chlorpromazine, fluphenazine, trifluoperazine, flupenthixol.",
            "**High-potency** typicals cause EPS; **low-potency** typicals cause sedation and hypotension.",
            "**Atypical** drugs: risperidone, olanzapine, quetiapine, clozapine, amisulpride, lurasidone.",
            "**Partial agonists**: aripiprazole, brexpiprazole, cariprazine; least prolactin and weight effect.",
            "Efficacy is similar across drugs except **clozapine**, which is best for resistant illness.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Choose by **side-effect profile** with the patient; use one drug at the lowest effective dose.",
            "First-episode patients need about **half the usual dose**.",
            "Judge response after **4-6 weeks** at a therapeutic dose with confirmed adherence.",
            "Continue **1-2 years** after a first episode; longer after repeated relapses.",
            "Stop slowly over months; sudden stopping causes **rebound psychosis**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Treatment resistance** means two failed antipsychotics of 6 weeks each; refer for **clozapine**.",
            "Clozapine needs **ANC monitoring** weekly for 18 weeks, then fortnightly, then monthly.",
            "Use a **depot** when adherence is poor or the patient prefers injections.",
            "**Paliperidone palmitate** loads 150 mg then 100 mg in the deltoid, then 75 mg monthly.",
            "First-generation depots need a **test dose**; olanzapine pamoate needs **3 hours of observation**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Acute dystonia** in hours to days; treat with IM procyclidine or promethazine.",
            "**Akathisia** is inner restlessness; treat with **propranolol** and a lower dose.",
            "**Tardive dyskinesia** appears after months; stop anticholinergics and consider a VMAT2 inhibitor.",
            "**NMS** brings fever, rigidity, confusion and high CK; stop the drug and admit.",
            "On clozapine, **sore throat or fever** needs an urgent neutrophil count.",
            "Stop QT-prolonging drugs if **QTc exceeds 500 ms**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Baseline **weight, waist, BP, HbA1c, lipids**, prolactin, and ECG if cardiac risk.",
            "Weigh **weekly for 6 weeks**, then at 12 weeks, 1 year and yearly.",
            "Check glucose, lipids and BP at **12 weeks, 1 year**, then annually.",
            "A weight gain of **7% or more** needs action.",
            "Screen for tardive dyskinesia with the **AIMS** every 6-12 months.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "In **dementia**, antipsychotics raise death and stroke risk; use briefly and review within 6 weeks.",
            "In **Lewy body dementia or Parkinson disease**, avoid typicals; use low-dose quetiapine or clozapine.",
            "In **pregnancy**, continue the effective drug and screen for gestational diabetes.",
            "Avoid **clozapine** while breastfeeding.",
            "In **CKD**, reduce amisulpride, sulpiride and paliperidone.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review every **2 weeks** at the start, then every 1-3 months.",
            "Do a full **physical-health review** every year.",
            "After stopping smoking, **reduce clozapine or olanzapine** because levels rise.",
            "Refer for resistance, NMS, tardive dyskinesia, pregnancy planning or suicide risk.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Maudsley 15th edition (2024)** updated doses, tapering and metformin advice.",
            "**Xanomeline-trospium** (FDA 2024) is the first antipsychotic without D2 blockade.",
            "The US dropped the **clozapine REMS** in 2025, but counts continue per label.",
            "**WHO mhGAP 2023** keeps antipsychotics in primary care with physical monitoring.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antipsychotic drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Haloperidol", "2-10 mg/day oral; 5 mg IM", "Trial 4-6 weeks", "EPS, dystonia, prolactin, QTc"],
            ["Chlorpromazine", "75-300 mg/day oral", "Slow titration", "Sedation, hypotension, anticholinergic, jaundice"],
            ["Risperidone", "2-6 mg/day oral", "Raise 1 mg every 1-2 days", "Prolactin, EPS above 6 mg"],
            ["Olanzapine", "10-20 mg at night oral", "Raise 5 mg weekly", "Weight gain, diabetes, sedation"],
            ["Quetiapine", "300-750 mg/day oral", "Titrate over 4-5 days", "Sedation, hypotension, weight"],
            ["Aripiprazole", "10-30 mg once daily oral", "Trial 4-6 weeks", "Akathisia, nausea, insomnia"],
            ["Clozapine", "300-450 mg/day oral (max 900)", "Titrate over 2-3 weeks", "Agranulocytosis, myocarditis, seizures, ileus"],
          ],
        },
        {
          heading: "Typical versus atypical",
          columns: ["Feature", "Typical", "Atypical"],
          rows: [
            ["Receptor", "D2 blockade", "5-HT2A over D2, or partial agonist"],
            ["EPS and TD", "High", "Lower"],
            ["Prolactin", "High", "High with risperidone, amisulpride; low with aripiprazole"],
            ["Metabolic", "Low to moderate", "High with clozapine, olanzapine"],
            ["Cost", "Cheap, on NLEM", "Variable"],
          ],
        },
        {
          heading: "Monitoring schedule",
          columns: ["Check", "Baseline", "Then"],
          rows: [
            ["Weight and BMI", "Yes", "Weekly 6 weeks, 12 weeks, 1 year, yearly"],
            ["Waist", "Yes", "12 weeks, 1 year, yearly"],
            ["BP and pulse", "Yes", "12 weeks, 1 year, yearly"],
            ["HbA1c and lipids", "Yes", "12 weeks, 1 year, yearly"],
            ["Prolactin", "Yes", "If symptoms"],
            ["ECG", "If cardiac risk", "After dose rise of QT-risk drug"],
            ["Clozapine ANC", "Yes", "Weekly 18 weeks, fortnightly to 1 year, monthly"],
          ],
        },
      ],
      remember: [
        "**4-4-4-4**: dystonia hours, akathisia days, parkinsonism weeks, TD months.",
        "**FEVER** for NMS: Fever, Encephalopathy, Vital instability, Elevated CK, Rigidity.",
        "Akathisia gets **propranolol**, never more antipsychotic.",
        "Anticholinergics **worsen** tardive dyskinesia.",
        "**Clozapine** for resistance, suicide risk and aggression.",
        "Stopping smoking **raises** clozapine levels.",
        "Never give a typical to a **Lewy body** patient.",
      ],
    },
  },
  "psychiatry-brief-intervention-motivational": {
    checked: "2026-10",
    updated: [
      "Motivational Interviewing 4th edition (Miller and Rollnick 2023): spirit is partnership, acceptance, compassion, empowerment; processes renamed tasks.",
      "WHO statement (2023): no safe level of alcohol consumption.",
      "WHO clinical treatment guideline for tobacco cessation (2024): routine 30-second to 3-minute brief advice; cytisine added.",
      "US Surgeon General advisory on alcohol and cancer (2025).",
      "WHO mhGAP guideline update (2023): brief psychosocial interventions in non-specialist care.",
    ],
    master: {
      heading: "Master revision table - brief interventions and motivational interviewing",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition - BI", "Short (**5-30 min, 1-4 sessions**) structured intervention after screening, for **risky but not dependent** use; part of **SBIRT**."],
        ["Definition - MI", "**Collaborative, person-centred style** that evokes the patient's own motivation and resolves **ambivalence** (Miller and Rollnick 4e 2023)."],
        ["Burden", "India: alcohol users **14.6%** (16 crore), **5.7 crore need help** (MSJE 2019); AUD **4.6%** (NMHS); tobacco **28.6%** (GATS-2); WHO 2024 - **2.6 million alcohol deaths**."],
        ["Theory", "Righting reflex provokes **sustain talk**; confrontation raises drinking (Miller 1993); people believe what they hear themselves say; **change talk predicts change**."],
        ["Stages of change", "**Precontemplation, contemplation, preparation (1 month), action (under 6 months), maintenance (over 6 months)**, relapse as recycling."],
        ["FRAMES", "**Feedback, Responsibility, Advice, Menu, Empathy, Self-efficacy**."],
        ["MI spirit and tasks", "**Partnership, Acceptance, Compassion, Empowerment**; tasks - **engaging, focusing, evoking, planning**."],
        ["MI skills", "**OARS**; Elicit-Provide-Elicit; rulers ('why 5 not 2?'); decisional balance; R:Q at least **1:1, ideally 2:1**."],
        ["Change talk", "**DARN** (Desire, Ability, Reasons, Need) and **CAT** (Commitment, Activation, Taking steps)."],
        ["Screening", "**AUDIT 0-7 / 8-15 / 16-19 / 20-40**; AUDIT-C 4 men, 3 women; **ASSIST alcohol 11-26 BI, 27+ refer**; CRAFFT 2+; FTND 6+."],
        ["OPD steps", "Permission, screen and **feedback**, pros and cons, **advice and menu**, written goal, **follow-up 2-4 weeks**."],
        ["Evidence", "Cochrane 2018 - **about 20 g/week less**; USPSTF 2018 grade B; **CAP by lay counsellors, Goa (PREMIUM 2017)**."],
        ["Referral and programmes", "Refer AUDIT **20+**, ASSIST 27+, injecting, withdrawal fits; **Nasha Mukt Bharat, NAPDDR, 14446, Tele-MANAS 14416, quitline 1800-11-2356**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "SBIRT in the OPD - from screen to plan",
        steps: [
          { label: "Ask permission; screen with AUDIT-C or ASSIST", detail: "AUDIT-C 4 or more (men), 3 or more (women): full AUDIT" },
          { label: "Score the full AUDIT", detail: "0-7 education; 8-15 advice; 16-19 advice + counselling; 20-40 refer", tone: "decision" },
          { label: "Dependence or withdrawal history?", detail: "Morning drinking, tremor, past fits or DTs: refer, plan detoxification", tone: "warn" },
          { label: "Give FRAMES brief intervention", detail: "Feedback of score, BP, GGT; advice; menu; empathy; self-efficacy" },
          { label: "Agree a written goal", detail: "Low-risk limits or abstinence; 2 drink-free days a week" },
          { label: "Follow up in 2-4 weeks", detail: "Repeat feedback; escalate to specialist if no change", tone: "good" },
        ],
      },
      {
        kind: "cycle",
        heading: "Stages of change with the matching task",
        caption: "Prochaska and DiClemente 1983; relapse returns the patient to an earlier stage",
        steps: [
          { label: "Precontemplation", detail: "Raise doubt; personalised feedback" },
          { label: "Contemplation", detail: "Explore ambivalence; decisional balance", tone: "decision" },
          { label: "Preparation", detail: "Quit date within 1 month; plan and medicines" },
          { label: "Action", detail: "Under 6 months; support and manage triggers" },
          { label: "Maintenance", detail: "Over 6 months; relapse prevention", tone: "good" },
          { label: "Relapse", detail: "Normalise; learn; re-enter the cycle", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Motivational versus confrontational style",
        columns: ["Feature", "Motivational interviewing", "Confrontational or advice-only"],
        rows: [
          ["Who argues for change", "The patient", "The clinician"],
          ["Ambivalence", "Normal; explored", "Seen as denial"],
          ["Labels", "Avoided", "'Alcoholic', 'addict'"],
          ["Resistance", "Rolled with; reflected", "Challenged head-on"],
          ["Main skill", "Reflective listening (OARS)", "Questioning and telling"],
          ["Outcome", "Less drinking, better engagement", "More sustain talk; more drinking (Miller 1993)"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **brief intervention** is 5-30 minutes over 1-4 sessions, after screening.",
            "It suits **hazardous and harmful** use, not dependence.",
            "**Motivational interviewing** is a collaborative style that draws out the patient's own reasons to change.",
            "**SBIRT** means Screening, Brief Intervention and Referral to Treatment.",
            "In India about **5.7 crore** people need help for alcohol use (MSJE 2019).",
            "Tobacco is used by **28.6%** of Indian adults (GATS-2).",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Ambivalence** is normal; the aim is to resolve it towards change.",
            "The **righting reflex** makes the patient defend the habit.",
            "People believe what they **hear themselves say**, so evoke change talk.",
            "**Confrontation** increased drinking in Miller's 1993 trial.",
            "Strong **commitment language** at the end of a session predicts change.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Precontemplation**: no plan to change in 6 months; give feedback.",
            "**Contemplation**: ambivalent, change within 6 months; explore pros and cons.",
            "**Preparation**: acting within 1 month; set a date and plan.",
            "**Action** is under 6 months of change; **maintenance** is over 6 months.",
            "**Relapse** is part of the cycle, not failure.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**FRAMES**: Feedback, Responsibility, Advice, Menu, Empathy, Self-efficacy.",
            "**OARS**: Open questions, Affirmations, Reflections, Summaries.",
            "Give information by **Elicit-Provide-Elicit**.",
            "Use the **readiness ruler** and ask why the score is not lower.",
            "Agree a **written goal** and review in 2-4 weeks.",
            "MI spirit (2023): **partnership, acceptance, compassion, empowerment**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**DARN** is preparatory change talk: Desire, Ability, Reasons, Need.",
            "**CAT** is mobilising change talk: Commitment, Activation, Taking steps.",
            "Reflect **sustain talk** without arguing.",
            "Avoid the **labelling, expert and blaming traps**.",
            "Add **medicines** such as NRT, varenicline or naltrexone when indicated.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**AUDIT** bands: 0-7, 8-15, 16-19 and 20-40.",
            "**AUDIT-C** is positive at 4 in men and 3 in women.",
            "**ASSIST** alcohol 11-26 needs brief intervention; 27 or more needs referral.",
            "**GGT, MCV and BP** give personal feedback and track progress.",
            "**CRAFFT** 2 or more is positive in adolescents.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Adolescents**: see alone, promise confidentiality within safety limits, avoid lecturing.",
            "**Pregnancy**: advise complete abstinence; NRT is safer than smoking.",
            "**Chronic disease**: MI improves adherence and lifestyle change.",
            "**Lay counsellors** can deliver MI-based care, as in Goa's CAP trial.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer if **AUDIT 20 or more**, injecting, past withdrawal fits or suicidal risk.",
            "Never advise abrupt stopping without assessing **withdrawal risk**.",
            "Link to **Nasha Mukt Bharat**, helpline **14446** and Tele-MANAS **14416**.",
            "Smokers can call the **quitline 1800-11-2356**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**MI 4th edition (2023)** renamed processes as tasks and added empowerment.",
            "**WHO 2023**: no level of alcohol is safe.",
            "**WHO tobacco guideline 2024**: routine brief advice and cytisine.",
            "**US Surgeon General 2025**: alcohol is a leading preventable cause of cancer.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used alongside brief intervention",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nicotine patch", "21 mg or 14 mg/24 h transdermal", "8-12 weeks", "Skin irritation, vivid dreams"],
            ["Nicotine gum", "2-4 mg, 8-12 pieces/day", "12 weeks", "Jaw ache, hiccups"],
            ["Varenicline", "0.5 mg titrated to 1 mg twice daily oral", "12 weeks", "Nausea, dreams; reduce in CKD"],
            ["Naltrexone", "50 mg daily oral", "3-6 months or more", "Not with opioids or liver failure"],
            ["Acamprosate", "666 mg three times daily oral", "6-12 months", "Diarrhoea; avoid if CrCl under 30"],
          ],
        },
        {
          heading: "AUDIT zones",
          columns: ["Score", "Zone", "Action"],
          rows: [
            ["0-7", "I - low risk", "Alcohol education"],
            ["8-15", "II - hazardous", "Simple advice"],
            ["16-19", "III - harmful", "Advice, brief counselling, monitoring"],
            ["20-40", "IV - possible dependence", "Refer for evaluation and treatment"],
          ],
        },
        {
          heading: "Stages of change",
          columns: ["Stage", "Time frame", "Task"],
          rows: [
            ["Precontemplation", "No change planned in 6 months", "Feedback, raise doubt"],
            ["Contemplation", "Within 6 months, ambivalent", "Decisional balance, evoke change talk"],
            ["Preparation", "Within 1 month", "Quit date, plan, medicines"],
            ["Action", "Under 6 months", "Support, manage triggers"],
            ["Maintenance", "Over 6 months", "Relapse prevention"],
          ],
        },
      ],
      remember: [
        "**FRAMES**: Feedback, Responsibility, Advice, Menu, Empathy, Self-efficacy.",
        "**OARS**: Open questions, Affirmations, Reflections, Summaries.",
        "**DARN-CAT** is the language of change.",
        "**RULE**: Resist the righting reflex, Understand, Listen, Empower.",
        "Aim for **two reflections per question**.",
        "AUDIT **8, 16, 20** are the three cut-offs to remember.",
        "Relapse is **recycling**, not failure.",
      ],
    },
  },
};

export default revision;
