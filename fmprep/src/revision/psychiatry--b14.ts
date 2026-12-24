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
};

export default revision;
