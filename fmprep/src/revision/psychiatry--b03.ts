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
};

export default revision;
