import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-bipolar-mania": {
    checked: "2026-10",
    updated: [
      "MHRA January 2024: valproate not started in anyone under 55 unless two specialists agree; Pregnancy Prevention Programme for women",
      "EMA PRAC January 2024 and MHRA September 2024: men on valproate to use effective contraception during and 3 months after stopping",
      "ICD-11 CDDR 2024: a single manic or mixed episode is enough for bipolar type I; increased activity or energy is a core feature",
      "CANMAT/ISBD 2021 mixed presentations guideline: asenapine, cariprazine, aripiprazole for mania with mixed features; no antidepressants",
      "ISBD/IGSLI 2019 lithium consensus: maintenance target 0.60-0.80 mmol/L, adjusted to response and tolerability",
      "NICE CG185 updated 2023 to align valproate advice with MHRA safety measures",
      "WHO mhGAP guideline update 2023: avoid valproate in women of child-bearing potential in non-specialist care",
    ],
    master: {
      heading: "Bipolar disorder and mania - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Bipolar I: one or more manic episodes (7 days, or any duration if admitted). Bipolar II: hypomania (4 days, no impairment or psychosis) plus major depression"],
        ["Burden", "Lifetime bipolar I 0.6% globally; India NMHS 2015-16 lifetime 0.5%, current 0.3%, treatment gap about 70%; onset late teens to mid-20s"],
        ["Cause", "Heritability 60-85%; triggers are sleep loss, postpartum, antidepressants, steroids, cannabis and stimulants; kindling with each episode"],
        ["Mechanism", "Mesolimbic dopamine excess, circadian clock dysfunction, low BDNF; lithium inhibits inositol monophosphatase and GSK-3 beta"],
        ["Criteria (DIGFAST)", "Distractibility, indiscretion, grandiosity, flight of ideas, activity, sleep need reduced, talkativeness - 3 needed, 4 if only irritable"],
        ["Mental status", "Pressured speech, flight of ideas with clang associations, infectious euphoria or irritability, grandiose delusions, no insight"],
        ["Differentials", "Substance-induced, hyperthyroidism, right-hemisphere stroke, neurosyphilis, HIV, frontal lesions, schizophrenia, delirium, borderline personality"],
        ["Investigations", "CBC, glucose, renal function, electrolytes, calcium, LFT, TSH, lipids, urine drug screen, pregnancy test, ECG if over 40; CT/MRI if late onset"],
        ["Acute mania", "Stop antidepressant; lithium, valproate, quetiapine, aripiprazole, risperidone or olanzapine; severe mania: mood stabiliser plus antipsychotic; lorazepam for sleep"],
        ["Emergency", "De-escalate; IM lorazepam 2 mg or IM haloperidol 5 mg plus promethazine 25-50 mg; observations every 15 min for 1 hour; ECT if refractory"],
        ["Bipolar depression and maintenance", "Quetiapine 300 mg, lurasidone, lithium, lamotrigine; never antidepressant alone; lithium gold standard for maintenance and suicide prevention"],
        ["Monitoring", "Lithium level weekly until stable, 3-monthly year 1, then 6-monthly; eGFR and TSH 6-monthly, calcium yearly; antipsychotic weight, glucose, lipids"],
        ["Special groups", "Valproate not in women of child-bearing potential; lithium in pregnancy with monthly levels and fetal echo; elderly target 0.4-0.8 mmol/L"],
        ["Homeless and law (MHCA 2017)", "Section 100 police to public health establishment within 24 h, no lock-up; 18(7) free care; 19 community living; 94 emergency 72 h; 89 supported admission"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected mania - from assessment to plan",
        steps: [
          { label: "Reduced sleep, overtalking, overspending, grandiosity", detail: "History from family; DIGFAST 3 or more (4 if irritable)" },
          { label: "Duration and severity", detail: "Mania 7 days or admitted; hypomania 4 days, no psychosis", tone: "decision" },
          { label: "Exclude organic and substance causes", detail: "TSH, glucose, renal, calcium, urine drug screen, HIV/VDRL; CT if over 40-50 or focal signs" },
          { label: "Risk to self, others, finances; exhaustion; postpartum?", detail: "Admit: Section 86, 89 or 94 of MHCA 2017", tone: "warn" },
          { label: "Stop antidepressants; start antimanic drug", detail: "Lithium, valproate or atypical antipsychotic; baseline bloods first" },
          { label: "Remission (YMRS 12 or less)", detail: "Continue same drug as maintenance; psychoeducation and relapse plan", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Acute mania treatment ladder",
        steps: [
          { label: "Monotherapy", detail: "Lithium to 0.8-1.2 mmol/L, valproate 20-30 mg/kg/day, quetiapine 400-800 mg, olanzapine 10-15 mg, aripiprazole 15-30 mg" },
          { label: "Add short-term benzodiazepine", detail: "Lorazepam 1-2 mg or clonazepam 0.5-2 mg at night for sleep and agitation" },
          { label: "Combination", detail: "Lithium or valproate plus an atypical antipsychotic for severe or partial response", tone: "decision" },
          { label: "Rapid tranquillisation", detail: "IM lorazepam 2 mg or IM haloperidol 5 mg plus promethazine 25-50 mg; no IM olanzapine within 1 h of IM benzodiazepine", tone: "warn" },
          { label: "Modified ECT", detail: "Refractory, delirious or pregnant mania, catatonia", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Mania versus hypomania versus bipolar depression",
        columns: ["Feature", "Mania", "Hypomania", "Bipolar depression"],
        rows: [
          ["Minimum duration", "7 days or any if admitted", "4 consecutive days", "2 weeks"],
          ["Function", "Marked impairment", "No marked impairment", "Impaired"],
          ["Psychosis", "Common (about two-thirds)", "Never - psychosis makes it mania", "May occur"],
          ["Admission", "Often needed", "Not needed", "If suicidal or psychotic"],
          ["First-line drug", "Lithium, valproate or atypical antipsychotic", "Same, lower intensity; stop antidepressant", "Quetiapine, lurasidone, lithium, lamotrigine"],
          ["Avoid", "Antidepressants", "Antidepressants", "Antidepressant monotherapy"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Bipolar I** needs at least one **manic episode**; depression is not required.",
            "**Bipolar II** is hypomania plus major depression, with no lifetime mania.",
            "**Mania** lasts 7 days or more, or any duration if admission is needed.",
            "**Hypomania** lasts 4 days or more with no marked impairment, psychosis or admission.",
            "In India, NMHS 2015-16 found **0.5% lifetime** and **0.3% current**, with a 70% treatment gap.",
            "Onset is usually in the **late teens to mid-20s**; first mania after 50 suggests organic cause.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "**Heritability is 60-85%**, the highest of all common psychiatric disorders.",
            "Triggers: **sleep loss**, postpartum period, antidepressants, steroids, cannabis and stimulants.",
            "**Dopamine excess** drives euphoria and psychosis, so D2 blockers control mania quickly.",
            "**Kindling**: each episode makes the next more likely and more spontaneous.",
            "**Lithium** inhibits inositol monophosphatase and GSK-3 beta, and protects against suicide.",
            "Lithium is handled like **sodium**, so dehydration and some drugs raise its level.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**DIGFAST**: distractibility, indiscretion, grandiosity, flight of ideas, activity, sleep need reduced, talkativeness.",
            "Patients are brought by family, with **reduced sleep without tiredness** and no insight.",
            "Speech is **pressured**, with flight of ideas, clang associations and puns.",
            "**Grandiose delusions** are common; irritable mania often causes fights and police contact.",
            "**Mixed features** (agitation with despair) carry the highest suicide risk.",
            "Bipolar depression clues: **early onset, family history, postpartum onset**, antidepressant-induced switch.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Substance-induced mania** settles within days of stopping the drug; check urine drug screen.",
            "**Hyperthyroidism**, right-hemisphere stroke, neurosyphilis and HIV cause **secondary mania**.",
            "**Schizophrenia** lacks sustained mood episodes and shows negative symptoms and chronic decline.",
            "**Delirium** brings disorientation and fluctuating consciousness, unlike typical mania.",
            "**Borderline personality** mood swings last hours and are reactive to people.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No test diagnoses** bipolar disorder; tests exclude organic causes and prepare for drugs.",
            "Baseline: CBC, glucose, **renal function, calcium, TSH**, LFT, lipids and urine drug screen.",
            "Do a **pregnancy test** in every woman of child-bearing age before mood stabilisers.",
            "**CT or MRI** for first episode after 40-50, neurological signs or cognitive decline.",
            "**Lithium level**: 12 hours after the last dose, 5-7 days after any change.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop antidepressants** and stimulants; protect sleep and remove access to money and vehicles.",
            "Antimanic monotherapy: **lithium, valproate, quetiapine, aripiprazole, risperidone or olanzapine**.",
            "**Lithium** 300 mg twice daily, titrated to **0.8-1.2 mmol/L** in mania.",
            "Severe mania: **mood stabiliser plus atypical antipsychotic** works better than one drug.",
            "**Lorazepam 1-2 mg** at night for agitation and sleep, for days only.",
            "Bipolar depression: **quetiapine 300 mg**, lurasidone, lithium or lamotrigine; never antidepressant alone.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Admit** for risk to self or others, exhaustion, psychosis, postpartum mania or lithium toxicity.",
            "Use **Section 86** (independent), **89** (supported, 30 days) or **94** (emergency, 72 hours).",
            "Rapid tranquillisation: **IM lorazepam 2 mg** or **IM haloperidol 5 mg plus promethazine**.",
            "Check vital signs **every 15 minutes for the first hour** after an injection.",
            "**Modified ECT** for refractory, delirious or pregnant mania and catatonia.",
            "**Lithium toxicity**: stop lithium, IV saline; dialysis if severe neurological signs or very high level.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Valproate** is avoided in women of child-bearing potential: 10% malformations, 30-40% neurodevelopmental harm.",
            "In pregnancy prefer an **antipsychotic**; lithium needs monthly levels, weekly from 36 weeks and fetal echo.",
            "**Postpartum** relapse risk is about 1 in 3; postpartum psychosis is an emergency.",
            "**Elderly**: start lithium at 150-300 mg and aim for **0.4-0.8 mmol/L**.",
            "Avoid starting lithium if **eGFR is under 30**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Lithium level **weekly until stable**, 3-monthly in year one, then **6-monthly**.",
            "On lithium check **eGFR and TSH every 6 months** and calcium yearly.",
            "**Valproate**: LFT and platelets in the first 6 months; **carbamazepine**: sodium and CBC.",
            "Antipsychotics: weight, glucose and lipids at **12 weeks and yearly**.",
            "Avoid **NSAIDs, thiazides, ACE inhibitors** and dehydration with lithium; never stop it abruptly.",
            "Free drugs through **DMHP**; Tele-MANAS **14416** for 24x7 support.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**MHRA 2024**: no new valproate under 55 unless two specialists agree.",
            "**Homeless mentally ill**: Section 100 police take them to hospital **within 24 hours**, never a lock-up.",
            "**Section 18(7)** gives free treatment to the destitute and homeless; **Section 19** guarantees community living.",
            "**ICD-11 (2024)**: one manic episode is enough for bipolar type I.",
            "**CANMAT/ISBD 2021**: mixed features respond to cariprazine, asenapine or lurasidone, not antidepressants.",
          ],
        },
      ],
      tables: [
        {
          heading: "Mood stabilisers and antimanic drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lithium carbonate", "300 mg oral BD; elderly 150-300 mg/day", "Long-term; level 0.8-1.2 mania, 0.6-0.8 maintenance", "Tremor, polyuria, hypothyroidism, hypercalcaemia, CKD; toxicity above 1.5; NSAIDs and thiazides raise level"],
            ["Sodium valproate", "500 mg oral BD or 20-30 mg/kg/day", "Level 50-125 microgram/mL; long-term", "Weight gain, hair loss, hepatotoxicity, pancreatitis, low platelets; major teratogen"],
            ["Carbamazepine", "200 mg oral BD, up to 400-1200 mg/day", "Level 4-12 mg/L; long-term", "SJS (HLA-B*1502), agranulocytosis, hyponatraemia, enzyme induction"],
            ["Lamotrigine", "25 mg OD rising to 200 mg over 6 weeks", "Maintenance for depressive pole", "Rash and SJS; halve with valproate; not antimanic"],
            ["Olanzapine", "10-15 mg oral at night; 10 mg IM", "Acute and maintenance", "Weight gain, diabetes, sedation"],
            ["Quetiapine", "400-800 mg/day mania; 300 mg at night depression", "Acute and maintenance", "Sedation, postural hypotension, metabolic effects"],
            ["Haloperidol plus promethazine", "5 mg plus 25-50 mg IM", "Single dose, repeat if needed", "Dystonia, parkinsonism, NMS, QT prolongation"],
          ],
        },
        {
          heading: "Classification of bipolar disorders",
          columns: ["Type", "Episodes needed", "Duration rule"],
          rows: [
            ["Bipolar I", "One manic or mixed episode", "Mania 7 days or any duration if admitted"],
            ["Bipolar II", "Hypomania plus major depression", "Hypomania 4 days; depression 2 weeks"],
            ["Cyclothymia", "Subthreshold highs and lows", "2 years (1 in children)"],
            ["Rapid cycling", "4 or more episodes in 12 months", "Specifier, not separate disorder"],
            ["Mixed features", "3 or more opposite-pole symptoms", "Specifier; highest suicide risk"],
          ],
        },
        {
          heading: "Legal provisions for the homeless mentally ill (MHCA 2017)",
          columns: ["Section", "Provision", "Key number"],
          rows: [
            ["Section 100", "Police take wandering person with mental illness to public health establishment; no lock-up", "Within 24 hours"],
            ["Section 101-102", "Report of neglect or ill-treatment to Magistrate, who orders assessment", "Magistrate order"],
            ["Section 18(7)", "Free treatment for BPL, destitute and homeless persons", "At all government establishments"],
            ["Section 19", "Right to community living; half-way homes and sheltered housing", "No stay for lack of family"],
            ["Section 94", "Emergency treatment by any registered medical practitioner; no ECT", "Up to 72 hours"],
            ["Section 89", "Supported admission by two professionals, one a psychiatrist", "Up to 30 days"],
            ["Section 115", "Attempted suicide presumed due to severe stress; not punished", "Decriminalised"],
          ],
        },
      ],
      remember: [
        "**DIGFAST**: 3 symptoms for mania, 4 if mood is only irritable.",
        "**4 days hypomania, 7 days mania**; psychosis always means mania.",
        "**Lithium raisers**: NSAIDs, ACE inhibitors, ARBs, thiazides, dehydration.",
        "Lithium level **12 hours post-dose**, 5-7 days after a change.",
        "**Lithium prevents suicide**; it is the gold-standard maintenance drug.",
        "**Lamotrigine** treats the low pole, not mania.",
        "**Never an antidepressant alone** in bipolar I.",
        "**Section 100**: police, 24 hours, nearest public hospital, never a lock-up.",
      ],
    },
  },
};

export default revision;
