import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-suicide-self-harm": {
    checked: "2026-10",
    updated: [
      "NICE NG225 2022: no risk tools or low/medium/high categories to decide care; psychosocial assessment and safety plan for all",
      "WHO 2025: about 727,000 suicide deaths in 2021",
      "NCRB ADSI 2022: 1,70,924 suicides in India, rate 12.4 per lakh",
      "India National Suicide Prevention Strategy 2022 and Tele-MANAS 14416 (2022)",
      "Bharatiya Nyaya Sanhita 2023 dropped IPC 309; MHCA 2017 s115 unchanged",
      "VA/DoD suicide risk CPG 2024 and US National Strategy for Suicide Prevention 2024",
    ],
    master: {
      heading: "Suicide and self-harm - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Self-harm = intentional self-poisoning or self-injury irrespective of motive (NICE); suicide = death with intent"],
        ["Burden", "WHO 2025: about 727,000 deaths (2021); India NCRB 2022: 1,70,924, rate 12.4 per lakh; hanging 58%, poisoning 25%"],
        ["Strongest predictor", "Previous self-harm: 50-100 times risk in the next year; 15-20% repeat in a year"],
        ["Risk factors", "Male, elderly, depression, alcohol, psychosis, hopelessness, chronic illness, recent discharge, means at home"],
        ["Model", "Stress-diathesis; low CSF 5-HIAA; Joiner - burdensomeness, thwarted belonging, acquired capability"],
        ["High intent markers", "Planning, alone, avoids discovery, note, violent method, believed fatal"],
        ["Immediate care", "ABC, antidote (NAC, atropine), ECG, observation, MLC without delaying care"],
        ["Assessment", "Psychosocial assessment of needs; C-SSRS structures; no SAD PERSONS for decisions"],
        ["Admit if", "Ongoing intent with plan, psychosis, severe depression, no safe home, cannot engage"],
        ["Treatment", "Safety plan, means restriction, SSRI in small supplies, lithium or clozapine, CBT, DBT-A"],
        ["Follow-up", "48-72 hours, then weekly; caring contacts; Tele-MANAS 14416"],
        ["Law", "MHCA s115 presumes severe stress; BNS 2023 dropped IPC 309; BNS s226 for coercive attempts"],
        ["Prevention", "NSPS 2022 (10% fall by 2030); WHO LIVE LIFE; pesticide bans; responsible media"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "After self-harm - from arrival to discharge",
        steps: [
          { label: "Stabilise: ABC, GCS, glucose, ECG", detail: "Paracetamol level at 4 h; antidotes; close observation", tone: "warn" },
          { label: "Medically fit and sober?", detail: "Exclude delirium before psychiatric judgement", tone: "decision" },
          { label: "Psychosocial assessment", detail: "Act, current intent, mental disorder, stressors, supports, means" },
          { label: "Persistent intent, psychosis or no safe home?", detail: "Yes = psychiatric admission (MHCA)", tone: "decision" },
          { label: "Safety plan and means removal with family", detail: "Pesticides, tablets locked; 1-2 week supplies" },
          { label: "Treat cause and review in 48-72 hours", detail: "SSRI, CBT; Tele-MANAS 14416", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Intensity of response by level of concern",
        steps: [
          { label: "Passive death wish, no plan", detail: "Support, treat depression, safety plan, review 1 week" },
          { label: "Active ideation without plan", detail: "Safety plan, means counselling, review 48-72 h" },
          { label: "Ideation with plan or recent self-harm", detail: "Same-day specialist assessment, family supervision", tone: "decision" },
          { label: "Intent with plan, means or psychosis", detail: "Admission, one-to-one observation, consider ECT", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Suicide attempt vs non-suicidal self-injury",
        columns: ["Feature", "Suicide attempt", "NSSI"],
        rows: [
          ["Intent", "To die", "Relief of emotional pain"],
          ["Method", "Poisoning, hanging, lethal", "Superficial cutting, burning"],
          ["Frequency", "Usually single or few", "Repeated, often many times"],
          ["After the act", "May regret surviving", "Feels relief"],
          ["Long-term risk", "Highest suicide risk", "Also raises later suicide risk"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Self-harm** is intentional self-poisoning or self-injury, whatever the motive.",
            "**NSSI** is repeated self-injury without wish to die, usually for emotional relief.",
            "WHO 2025: about **727,000 suicide deaths** worldwide in 2021.",
            "India 2022: **1,70,924 suicides**, rate **12.4 per lakh** (NCRB ADSI).",
            "Commonest Indian methods: **hanging** (58%) and **poisoning** (25%).",
            "**Previous self-harm** is the strongest predictor of later suicide.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Mental disorder**: depression, bipolar, alcohol use, schizophrenia, personality disorder.",
            "**Demographic**: male, elderly, young adult, single, living alone, unemployed.",
            "**Clinical**: hopelessness, insomnia, agitation, chronic pain, recent psychiatric discharge.",
            "**Social in India**: family conflict, dowry, debt, crop failure, exam failure.",
            "**Lethal means** at home turn a short crisis into death.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Stress-diathesis**: lasting vulnerability plus an acute stressor.",
            "Low CSF **5-HIAA** links to impulsive, violent attempts.",
            "**Joiner**: burdensomeness and thwarted belonging create desire; repeated harm creates capability.",
            "**Lithium** cuts impulsivity; **ketamine** acts within hours via NMDA block.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about **planning, isolation, a note** and belief the act was fatal.",
            "Ask **directly in graded steps**; asking does not plant the idea.",
            "Screen for depression, psychosis, alcohol and past self-harm.",
            "Warning signs: **IS PATH WARM**.",
            "See **adolescents alone** for part of the interview.",
          ],
        },
        {
          title: "Examination",
          points: [
            "ABC, GCS, pupils, glucose first; look for **toxidromes**.",
            "Look for **ligature marks**, wrist cuts and old parallel scars.",
            "Mental state: hopelessness, psychosis; **exclude delirium** first.",
            "Assess **capacity** to consent to treatment.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No test predicts suicide**; tests guide poisoning care.",
            "**Paracetamol level at 4 hours**, salicylate, LFT, RFT, ABG.",
            "**ECG**: QRS over 100 ms in TCA overdose; QTc for citalopram.",
            "C-SSRS structures enquiry; **SAD PERSONS** must not decide care.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Psychosocial assessment** for every self-harm presentation (NICE NG225).",
            "**Safety plan**: warning signs, coping, people, professionals, safe environment.",
            "**Means restriction**: lock pesticides and tablets; prescribe 1-2 weeks at a time.",
            "Treat depression with an **SSRI**; avoid TCAs (lethal in overdose).",
            "**Lithium** in mood disorders and **clozapine** in schizophrenia reduce suicide.",
            "Brief CBT or problem-solving; **DBT-A** for repeated adolescent self-harm.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Antidotes: **NAC** for paracetamol, **atropine** titration for organophosphates.",
            "Admit for **intent with plan**, psychosis, severe depression or no safe home.",
            "One-to-one observation; remove ligature points and sharps.",
            "Register MLC but **never delay treatment** for police formalities.",
            "**Modified ECT** for severe depression with high suicide risk.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review within **48-72 hours**, then weekly for a month.",
            "If an appointment is missed, **actively contact** the person.",
            "Weekly review on antidepressants if **under 25**.",
            "Link to DMHP and **Tele-MANAS 14416**.",
            "Repetition **15-20%** in a year; suicide about **1.6%** in a year.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE NG225 2022**: no risk scores or risk categories to decide discharge.",
            "**NSPS 2022**: cut suicide mortality **10% by 2030**.",
            "**MHCA s115**: no punishment; **BNS 2023** dropped IPC 309.",
            "**WHO LIVE LIFE**: means, media, life skills, early identification.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in suicide risk",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Escitalopram", "10 mg oral OD (5 mg elderly)", "6-9 months after remission, 1-2 week supplies", "Activation; weekly review under 25"],
            ["Sertraline", "50 mg oral OD, up to 200 mg", "As above", "GI upset; safest in cardiac disease"],
            ["Lithium", "Titrate to 0.6-0.8 mmol/L", "Long term in mood disorder", "Toxic in overdose; renal and thyroid checks"],
            ["Clozapine", "Titrate to 300-450 mg/day", "Long term, specialist", "Agranulocytosis; weekly ANC 18 weeks"],
            ["Amitriptyline", "Avoid", "Not used", "Lethal in overdose"],
          ],
        },
        {
          heading: "High intent vs low intent markers",
          columns: ["Feature", "High intent", "Lower intent"],
          rows: [
            ["Planning", "Planned in advance", "Impulsive"],
            ["Setting", "Alone, avoids discovery", "In front of others"],
            ["Note or final acts", "Present", "Absent"],
            ["Belief about lethality", "Thought it would kill", "Knew it was safe"],
            ["After the act", "Regrets surviving", "Sought help at once"],
          ],
        },
        {
          heading: "Indian law and programmes",
          columns: ["Instrument", "Key point"],
          rows: [
            ["MHCA 2017 s115", "Presumed severe stress; no punishment; State must give care"],
            ["BNS 2023", "IPC 309 dropped; s226 for coercive attempts"],
            ["NSPS 2022", "10% fall by 2030; district services"],
            ["Tele-MANAS", "14416, 24-hour, regional languages"],
          ],
        },
      ],
      remember: [
        "**IS PATH WARM**: Ideation, Substance, Purposelessness, Anxiety, Trapped, Hopeless, Withdrawal, Anger, Reckless, Mood.",
        "Asking about suicide **does not plant the idea**.",
        "**No risk score** decides discharge (NICE NG225).",
        "Two anti-suicide drugs: **lithium** and **clozapine**.",
        "**Means restriction** is the best-proven prevention.",
        "Follow up in **48-72 hours**.",
        "**MHCA s115**: attempted suicide is not a crime.",
      ],
    },
  },
  "psychiatry-psychiatric-classification-treatments": {
    checked: "2026-10",
    updated: [
      "WHO ICD-11 CDDR 2024: official diagnostic guidance for chapter 06 (ICD-11 in force since January 2022)",
      "DSM-5-TR 2022: prolonged grief disorder, codes for suicidal behaviour and NSSI",
      "FDA 2024: xanomeline-trospium, first antipsychotic without D2 blockade",
      "FDA January 2025: esketamine nasal spray approved as monotherapy for treatment-resistant depression",
      "MHRA 2024: valproate not to be started under 55 years unless two specialists agree",
      "NICE NG222 2022 depression severity split at PHQ-9 16",
    ],
    master: {
      heading: "Classification and treatment modalities - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Systems", "ICD-11 chapter 06 (WHO, effective 1 Jan 2022, CDDR 2024); DSM-5-TR (APA, 2022); ICD-10 F0-F9 still in Indian records"],
        ["Why classify", "Communication, treatment, prognosis, research, statistics, legal"],
        ["Burden", "NMHS 2015-16: lifetime 13.7%, current 10.6%, treatment gap 70-92%"],
        ["ICD-11 new", "Complex PTSD, prolonged grief, gaming disorder, bodily distress disorder, hoarding; catatonia separate"],
        ["ICD-11 removed", "Schizophrenia subtypes, neurasthenia; gender incongruence moved to chapter 17"],
        ["Personality", "One diagnosis: mild, moderate, severe; 5 trait domains plus borderline pattern"],
        ["DSM-5 change", "Multiaxial system abolished; WHODAS replaces GAF; schizophrenia 6 months vs ICD-11 1 month"],
        ["Neurosis vs psychosis", "Insight and reality testing preserved vs lost"],
        ["Pharmacotherapy", "Antidepressants, antipsychotics, mood stabilisers, anxiolytics, others"],
        ["Psychotherapy", "Supportive, CBT, behaviour therapy, IPT, DBT, family, MI, psychodynamic"],
        ["ECT", "Modified; catatonia and severe depression; 6-12 sessions; MHCA s95"],
        ["Neuromodulation", "rTMS to left DLPFC, accelerated iTBS, tDCS, VNS, DBS"],
        ["Monitoring", "Metabolic for SGAs; lithium levels; clozapine ANC"],
      ],
    },
    flows: [
      {
        kind: "branch",
        heading: "Treatment modalities in psychiatry",
        root: "Biopsychosocial treatment",
        arms: [
          { label: "Biological", steps: ["Antidepressants", "Antipsychotics", "Mood stabilisers", "Anxiolytics and hypnotics", "ECT, rTMS, esketamine"] },
          { label: "Psychological", steps: ["Supportive", "CBT", "Behaviour therapy (ERP, desensitisation)", "IPT, DBT", "Family therapy, MI"] },
          { label: "Social", tone: "good", steps: ["Psychoeducation", "Rehabilitation and vocational training", "DMHP and Tele-MANAS", "Disability benefits"] },
        ],
      },
      {
        kind: "flow",
        heading: "Modified ECT - the procedure",
        steps: [
          { label: "Indication and informed consent", detail: "Minor: guardian consent plus Review Board permission (MHCA s95)", tone: "decision" },
          { label: "Pre-ECT work-up", detail: "Examination, CBC, electrolytes, ECG, anaesthetic fitness; NPO 6 h" },
          { label: "Premedication and induction", detail: "Glycopyrrolate; propofol, thiopentone or etomidate" },
          { label: "Muscle relaxation and oxygen", detail: "Succinylcholine 0.5-1 mg/kg; bite block" },
          { label: "Brief-pulse stimulus", detail: "Bitemporal or right unilateral; seizure 25 s or more on EEG" },
          { label: "Recovery and course", detail: "Monitor confusion; 6-12 sessions, 2-3 per week", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "ICD-11 vs DSM-5-TR",
        columns: ["Feature", "ICD-11", "DSM-5-TR"],
        rows: [
          ["Publisher", "WHO, free, global", "American Psychiatric Association"],
          ["In force", "1 January 2022", "2013, text revision 2022"],
          ["Style", "Clinical descriptions, flexible", "Operational criteria, research-friendly"],
          ["Schizophrenia duration", "1 month", "6 months including 1 month active"],
          ["Personality disorder", "Single, graded severity plus traits", "10 categories (alternative model in section III)"],
          ["Complex PTSD", "Included", "Not included"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Two systems: **ICD-11** (WHO) and **DSM-5-TR** (APA).",
            "ICD-11 came into force on **1 January 2022**; its guide is the **CDDR 2024**.",
            "Classification is **descriptive**, because biomarkers are lacking.",
            "India NMHS: **lifetime 13.7%**, current 10.6%, treatment gap 70-92%.",
            "Indian records still use **ICD-10 F0-F9** blocks widely.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "ICD-11 chapter 06 has about **21 groupings**, neurodevelopmental to neurocognitive.",
            "New: **complex PTSD**, prolonged grief, gaming disorder, bodily distress disorder.",
            "**Schizophrenia subtypes removed**; symptom specifiers used instead.",
            "**Personality disorder**: mild, moderate or severe, with five trait domains.",
            "**Catatonia** is a separate grouping; sleep disorders have their own chapter.",
            "DSM-5 **abolished the multiaxial system**.",
            "Schizophrenia needs **1 month** in ICD-11 and **6 months** in DSM-5-TR.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Mesolimbic dopamine** excess gives positive symptoms.",
            "Antipsychotic effect at **65-80% D2 occupancy**; EPS above 80%.",
            "**5-HT2A block** in SGAs means fewer EPS but more weight gain.",
            "Receptors predict side effects: **H1** weight, **M1** dryness, **alpha1** dizziness.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "First episode: **CBC, glucose, electrolytes, LFT, TSH**; B12, HIV, VDRL if suspected.",
            "Antipsychotics: **weight, waist, BP, glucose, lipids** at baseline, 12 weeks, yearly.",
            "Lithium: **eGFR, TSH, calcium** before; levels weekly until stable.",
            "Clozapine: **weekly ANC for 18 weeks**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**SSRIs** first for depression, anxiety and OCD.",
            "**SGAs** (risperidone, olanzapine, aripiprazole) first for psychosis.",
            "**Lithium** for bipolar; avoid **valproate** in women of childbearing potential.",
            "**Benzodiazepines** only for 2-4 weeks.",
            "**CBT** for depression, anxiety, OCD; **ERP** for OCD.",
            "**IPT** for depression; **DBT** for borderline personality and self-harm.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Clozapine** after two failed antipsychotics.",
            "**Long-acting injectables** for poor adherence.",
            "**Modified ECT** for catatonia, severe or psychotic depression, suicide risk.",
            "ECT course: **6-12 sessions**, 2-3 per week; seizure 25 s on EEG.",
            "**rTMS** or esketamine for treatment-resistant depression.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: sertraline preferred; avoid valproate; **ECT is safe**.",
            "**Elderly**: half dose; antipsychotics raise stroke and death in dementia.",
            "**Liver disease**: lorazepam or oxazepam; **CKD**: avoid lithium.",
            "**Diabetes**: prefer aripiprazole over olanzapine.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**NMS**: fever, rigidity, confusion, high CK; stop drug, dantrolene or bromocriptine.",
            "**Serotonin syndrome**: clonus, hyperthermia; cyproheptadine.",
            "**Lithium toxicity** above 1.5 mmol/L: tremor, ataxia, confusion.",
            "**Acute dystonia**: promethazine 25-50 mg IM.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**MHCA s95**: no unmodified ECT; minors need Board permission.",
            "**Section 94** emergency treatment excludes ECT.",
            "Advance directive (**s5**) and nominated representative (**s14**).",
            "Refer psychosis, bipolar, resistance, children and ECT candidates.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ICD-11 CDDR 2024** released for clinical use.",
            "**Xanomeline-trospium 2024**: antipsychotic without D2 block.",
            "**Esketamine monotherapy** for resistant depression (FDA 2025).",
            "**Valproate**: no new starts under 55 without two specialists (MHRA 2024).",
          ],
        },
      ],
      tables: [
        {
          heading: "Core psychotropics",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Escitalopram", "10-20 mg oral OD", "6-9 months after remission", "Nausea, sexual dysfunction, hyponatraemia"],
            ["Risperidone", "2-6 mg/day oral", "1-2 years after first episode", "Prolactin rise, EPS"],
            ["Olanzapine", "10-20 mg oral at night", "1-2 years after first episode", "Weight gain, diabetes"],
            ["Clozapine", "300-450 mg/day after titration", "Long term", "Agranulocytosis, myocarditis, seizures"],
            ["Lithium", "Level 0.6-0.8 mmol/L", "Long term", "Tremor, hypothyroidism, renal, toxicity"],
            ["Lorazepam", "1-2 mg oral or IM", "Maximum 2-4 weeks", "Dependence, sedation"],
          ],
        },
        {
          heading: "Neurosis vs psychosis",
          columns: ["Feature", "Neurosis", "Psychosis"],
          rows: [
            ["Reality testing", "Intact", "Lost"],
            ["Insight", "Present", "Absent"],
            ["Delusions or hallucinations", "Absent", "Present"],
            ["Examples", "Anxiety, OCD, phobia", "Schizophrenia, mania"],
          ],
        },
        {
          heading: "ECT at a glance",
          columns: ["Aspect", "Key point"],
          rows: [
            ["Best indication", "Catatonia; severe or psychotic depression with suicide risk"],
            ["Anaesthesia", "Propofol or thiopentone plus succinylcholine 0.5-1 mg/kg"],
            ["Adequate seizure", "25 s or more on EEG"],
            ["Relative contraindications", "Raised ICP, MI within 3 months, recent stroke, aneurysm"],
            ["Side effects", "Confusion, amnesia, headache; mortality about 2 per 100,000"],
          ],
        },
      ],
      remember: [
        "ICD-11 in force **1 January 2022**; CDDR **2024**.",
        "ICD-11 new: **complex PTSD, prolonged grief, gaming disorder**.",
        "Schizophrenia: **1 month ICD-11, 6 months DSM-5-TR**.",
        "Receptor rule: **H1 weight, M1 dry, alpha1 dizzy, D2 stiff**.",
        "**Catatonia** responds best to ECT.",
        "**ECT is safe in pregnancy**; unmodified ECT is banned.",
        "Level-monitored drugs: **lithium, valproate, carbamazepine**, and clozapine ANC.",
      ],
    },
  },
  "psychiatry-national-mental-health-programme": {
    checked: "2026-10",
    updated: [
      "Tele-MANAS launched October 2022 (14416); mobile app and video consultation 2024",
      "National Suicide Prevention Strategy 2022",
      "Health and Wellness Centres renamed Ayushman Arogya Mandir 2024; NPCDCS renamed NP-NCD 2023",
      "Bharatiya Nyaya Sanhita 2023 dropped IPC 309, consistent with MHCA s115",
      "WHO mhGAP guideline update 2023; WHO World Mental Health Today 2025",
    ],
    master: {
      heading: "NMHP and MHCA 2017 - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Burden", "NMHS 2015-16: current 10.6%, lifetime 13.7%, treatment gap 70-92%"],
        ["NMHP 1982 objectives", "Minimum care for all; mental health in general care; community participation"],
        ["DMHP", "Bellary 1985 pilot; launched 1996; now under NHM in nearly all districts"],
        ["DMHP team", "Psychiatrist, clinical psychologist, psychiatric social worker, psychiatric nurse"],
        ["DMHP components", "OPD, 10-bed ward, outreach, training, IEC, school and college counselling, workplace stress, suicide prevention"],
        ["Primary care", "mhGAP conditions; Ayushman Arogya Mandir MNS package; CHO and ASHA screening"],
        ["Tele-MANAS", "10 Oct 2022; 14416; 24 x 7; Tier 1 counsellors, Tier 2 specialists; NIMHANS nodal"],
        ["MHCA basics", "Replaced MHA 1987; UNCRPD-aligned; s2(s) definition; s4 capacity"],
        ["MHCA rights", "s18 access (free for BPL and homeless); s20 dignity; s21(4) insurance; s23 confidentiality"],
        ["Decision support", "s5 advance directive; s14 nominated representative"],
        ["Admission", "Independent; minor; supported up to 30 days (s89); beyond 30 days with Board (s90)"],
        ["Safeguards", "s94 emergency 72 h, no ECT; s95 bans unmodified ECT, sterilisation, chaining; s97 restraint"],
        ["Other", "s100 police within 24 h; s115 suicide; s108 penalties; Review Boards s73"],
      ],
    },
    flows: [
      {
        kind: "ladder",
        heading: "Levels of mental health care under NMHP",
        steps: [
          { label: "Community: ASHA, family, Tele-MANAS 14416", detail: "Awareness, identification, adherence support" },
          { label: "Ayushman Arogya Mandir: CHO", detail: "Screen PHQ-9, GAD-7, AUDIT; psychoeducation; follow-up" },
          { label: "PHC or CHC medical officer", detail: "Diagnose common disorders, start SSRI, continue maintenance drugs" },
          { label: "District hospital DMHP team", detail: "Psychiatrist, psychologist, social worker, nurse; 10-bed ward", tone: "decision" },
          { label: "Medical college or institute", detail: "NIMHANS, CIP Ranchi, LGBRIMH Tezpur; ECT, complex cases", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Admitting a person with mental illness under MHCA 2017",
        steps: [
          { label: "Assess capacity (s4)", detail: "Understand, appreciate consequences, communicate", tone: "decision" },
          { label: "Has capacity: independent admission (s86)", detail: "Can seek discharge at any time", tone: "good" },
          { label: "Lacks capacity with risk: supported admission (s89)", detail: "Psychiatrist plus second professional; up to 30 days" },
          { label: "Beyond 30 days (s90)", detail: "Two psychiatrists; Review Board approval within 21 days", tone: "warn" },
          { label: "Discharge planning (s98)", detail: "Community follow-up with nominated representative" },
        ],
      },
      {
        kind: "compare",
        heading: "Mental Health Act 1987 vs Mental Healthcare Act 2017",
        columns: ["Feature", "MHA 1987", "MHCA 2017"],
        rows: [
          ["Philosophy", "Custodial, institution-focused", "Rights-based, UNCRPD-aligned"],
          ["Right to care", "Not stated", "Legal right to access care (s18)"],
          ["Advance directive", "None", "Recognised (s5)"],
          ["Involuntary admission", "Magistrate reception orders", "Supported admission with Review Board"],
          ["Attempted suicide", "Punishable under IPC 309", "Presumed severe stress, not punished (s115)"],
          ["ECT", "Not regulated", "Only modified; minors need Board permission"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**NMHS 2015-16**: current prevalence 10.6%, lifetime 13.7%.",
            "**Treatment gap** is 70-92% across disorders.",
            "About **0.75 psychiatrists per lakh**, far below need.",
            "Integration into primary care and **task-sharing** close the gap.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**NMHP 1982**: minimum care for all, mental health in general care, community participation.",
            "**Bellary model 1985** became the template for DMHP.",
            "**DMHP 1996**: district team of psychiatrist, psychologist, social worker, nurse.",
            "2003 restructuring; **Scheme A** Centres of Excellence and **Scheme B** PG departments (2008).",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "DMHP gives **OPD, 10-bed ward**, outreach clinics and free drugs.",
            "**Targeted interventions**: school life skills, college counselling, workplace stress, suicide prevention.",
            "**mhGAP** lets non-specialists treat depression, psychosis, epilepsy, dementia, substance use, self-harm.",
            "**Ayushman Arogya Mandir** includes a mental, neurological and substance use package.",
            "CHOs screen; the **medical officer** starts SSRIs and continues maintenance drugs.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Independent admission** for a person with capacity.",
            "**Supported admission** up to 30 days (s89); beyond 30 days needs the **Review Board** (s90).",
            "**Section 94**: 72-hour emergency treatment by any doctor; **no ECT**.",
            "**Section 95**: no unmodified ECT, no sterilisation, no chaining.",
            "**Section 97**: restraint only as last resort; **no seclusion**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Minors**: admitted by nominated representative; Board informed in 72 hours.",
            "**Homeless**: free care (s18); police bring them in within **24 hours** (s100).",
            "**RPwD Act 2016**: mental illness is a disability; certify with **IDEAS**, benchmark 40%.",
            "**Students**: UMMEED 2023 and Supreme Court 2025 guidelines.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Chaining, abandonment or abuse must be **reported** to the Authority or Board.",
            "Active suicidal intent needs **same-day** specialist care.",
            "**Penalty (s108)**: up to 6 months or Rs 10,000 fine; repeat up to 2 years.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **psychosis, bipolar, high suicide risk, children**, perinatal severe illness.",
            "Follow stable psychosis and epilepsy **monthly** in primary care.",
            "**Tele-MANAS 14416**: 24 x 7, two tiers, 20+ languages.",
            "Plan discharge with the **nominated representative** (s98).",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**MHCA 2017** replaced the Mental Health Act 1987.",
            "**s115** plus **BNS 2023**: attempted suicide is no longer a crime.",
            "**Tele-MANAS (2022)** and its app (2024).",
            "**NSPS 2022**: 10% fall in suicide deaths by 2030.",
            "**Ayushman Arogya Mandir (2024)** and **NP-NCD (2023)** renamings.",
          ],
        },
      ],
      tables: [
        {
          heading: "Essential psychotropics in primary care",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Fluoxetine", "20 mg oral OD, up to 40-60 mg", "9-12 months after remission", "Activation; review adolescents weekly"],
            ["Haloperidol", "1.5-3 mg/day oral; 5 mg IM for agitation", "12 months or more after first episode", "EPS, dystonia, NMS"],
            ["Risperidone", "1-6 mg/day oral", "12 months or more after first episode", "Prolactin rise, weight gain"],
            ["Lithium", "Level 0.6-1.0 mmol/L", "Long term with level monitoring", "Toxicity, hypothyroid, renal"],
            ["Sodium valproate", "500 mg-2 g/day oral", "Long term", "Teratogenic; avoid in women of childbearing age"],
            ["Diazepam", "5-10 mg oral up to 4 times daily", "Alcohol withdrawal, taper 5-7 days", "Sedation, respiratory depression"],
          ],
        },
        {
          heading: "MHCA 2017 key sections",
          columns: ["Section", "Provision"],
          rows: [
            ["4", "Capacity: understand, appreciate, communicate"],
            ["5 / 14", "Advance directive / nominated representative"],
            ["18", "Right to access care; free for BPL and homeless"],
            ["21(4)", "Insurance parity"],
            ["89 / 90", "Supported admission up to / beyond 30 days"],
            ["94", "Emergency treatment 72 hours, no ECT"],
            ["95", "Bans unmodified ECT, sterilisation, chaining"],
            ["100", "Police take person to hospital within 24 hours"],
            ["115", "Attempted suicide not punished"],
          ],
        },
        {
          heading: "Programme timeline",
          columns: ["Year", "Milestone"],
          rows: [
            ["1982", "NMHP"],
            ["1985", "Bellary pilot"],
            ["1996", "DMHP"],
            ["2014", "National Mental Health Policy"],
            ["2017", "Mental Healthcare Act"],
            ["2022", "Tele-MANAS and NSPS"],
          ],
        },
      ],
      remember: [
        "Years: **1982 NMHP, 1985 Bellary, 1996 DMHP, 2014 Policy, 2017 MHCA, 2022 Tele-MANAS**.",
        "DMHP team: **4 Ps** - psychiatrist, psychologist, psychiatric social worker, psychiatric nurse.",
        "Capacity: **understand, appreciate, communicate**.",
        "**s94 = 72 hours, no ECT**; **s95 = banned procedures**.",
        "**s115**: attempted suicide presumed due to severe stress.",
        "Tele-MANAS **14416**, NIMHANS nodal.",
        "NMHS: **10.6% current, 13.7% lifetime**.",
      ],
    },
  },
};

export default revision;
