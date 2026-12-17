import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-ocd": {
    checked: "2026-10",
    updated: [
      "ICD-11 CDDR (2024): OCD in the obsessive-compulsive and related disorders chapter, with hypochondriasis and olfactory reference disorder; insight graded fair-good vs poor-absent.",
      "DSM-5-TR (2022): insight and tic-related specifiers retained; text on suicide risk and culture updated.",
      "WFSBP guideline version 3 (2023): SSRIs and ERP first line, clomipramine second line, risperidone or aripiprazole augmentation, deep TMS and DBS for refractory OCD.",
      "International consensus (Mataix-Cols 2016): response is a 35% Y-BOCS fall, remission a Y-BOCS of 12 or less.",
      "Deep TMS (H7 coil) FDA-cleared for OCD (2018); remote and internet-delivered ERP now supported by trials.",
    ],
    master: {
      heading: "Master revision table - obsessive-compulsive disorder",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Obsessions** (intrusive, ego-dystonic, own thoughts, resisted) and/or **compulsions** (acts or mental rituals to neutralise them), **over 1 hour a day** or distressing. [DSM-5-TR, ICD-11]"],
        ["Epidemiology", "Lifetime **2-3%**; India NMHS **under 1%**; onset about **19-20 years**, boys earlier; untreated for **7-10 years** on average."],
        ["Causes", "Heritability **40-50%**; stress, postpartum; **PANDAS** after strep; basal ganglia or frontal lesions; clozapine-induced."],
        ["Pathophysiology", "**CSTC loop** (OFC, ACC, caudate, thalamus) overactive; serotonin, dopamine (tic-related), glutamate; ritual negatively reinforced."],
        ["Classification", "OCRD chapter: OCD, BDD, olfactory reference, hypochondriasis, hoarding, trichotillomania, skin-picking; insight and **tic-related** specifiers."],
        ["Clinical features", "Contamination-washing, doubt-checking, symmetry-ordering, forbidden thoughts; reassurance seeking; family accommodation; comorbid depression and tics."],
        ["MSE", "Thoughts recognised as **own**, resisted, senseless; grade insight; ask about suicide; look for tics and chapped hands."],
        ["Differential", "GAD (realistic worry), depressive rumination, delusion and thought insertion, **OCPD (ego-syntonic)**, tics, BDD."],
        ["Assessment", "**Y-BOCS 0-40**: 8-15 mild, 16-23 moderate, 24-31 severe, 32-40 extreme; response **35% fall**, remission **12 or less**."],
        ["First line", "**ERP** 12-20 sessions and/or **high-dose SSRI**: fluoxetine 40-60, sertraline 150-200, fluvoxamine 150-300 mg; trial **8-12 weeks**."],
        ["Resistant OCD", "2 failed SSRIs plus ERP; **clomipramine 150-250 mg**; **risperidone 0.5-2 mg or aripiprazole 5-15 mg** augmentation; deep TMS, DBS, capsulotomy."],
        ["Special groups", "Children: CBT-ERP first, sertraline from 6 years; pregnancy: sertraline, avoid paroxetine; elderly: sodium, organic work-up."],
        ["Follow-up", "Review every 2 weeks during titration; Y-BOCS every 4-6 weeks; continue **12-24 months** after response, taper slowly."],
        ["Exam one-liners", "**Clomipramine is the only TCA** that works; ECT does not treat OCD; reassurance is a compulsion; benzodiazepines do not treat obsessions."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Recognising OCD in the OPD",
        steps: [
          { label: "Clue: washing hands, checking, repeated tests, harm thoughts", detail: "Ask the 5 Zohar-Fineberg screening questions" },
          { label: "Are the thoughts own, unwanted and resisted?", detail: "Yes: obsession; felt as from outside: think psychosis", tone: "decision" },
          { label: "Over 1 hour a day or distress or impairment?", detail: "Yes: OCD; no: subclinical, reassure and review", tone: "decision" },
          { label: "Grade with Y-BOCS and insight", detail: "8-15 mild, 16-23 moderate, 24-31 severe, 32-40 extreme" },
          { label: "Screen for depression, suicide, tics, bipolar", detail: "Suicidal or psychotic features: refer the same day", tone: "warn" },
          { label: "Late or abrupt onset, neuro signs, child after strep", detail: "MRI brain, thyroid, ASO titre before labelling primary OCD", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder in OCD",
        steps: [
          { label: "Psychoeducation and self-help ERP", detail: "Mild OCD; stop reassurance and family accommodation", tone: "good" },
          { label: "ERP or a high-dose SSRI", detail: "Fluoxetine 40-60 mg, sertraline 150-200 mg, fluvoxamine 150-300 mg; 8-12 weeks" },
          { label: "ERP plus SSRI; switch to a second SSRI", detail: "Severe OCD or partial response" },
          { label: "Clomipramine", detail: "25 mg at night, raised to 150-250 mg; ECG first", tone: "decision" },
          { label: "Antipsychotic augmentation", detail: "Risperidone 0.5-2 mg or aripiprazole 5-15 mg; stop if no gain by 8-12 weeks" },
          { label: "Neuromodulation and neurosurgery", detail: "Deep TMS, then DBS or anterior capsulotomy for chronic refractory illness", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Obsession vs delusion vs overvalued idea",
        columns: ["Feature", "Obsession", "Delusion", "Overvalued idea"],
        rows: [
          ["Source felt as", "Own mind", "External reality", "Own belief"],
          ["Conviction", "Recognised as senseless", "Absolute, unshakeable", "Strong, not absolute"],
          ["Resistance", "Resisted", "Not resisted", "Not resisted; pursued"],
          ["Emotion", "Anxiety, distress", "Varies with content", "Intense, emotionally charged"],
          ["Example", "Fear of contamination", "Persecution by neighbours", "Belief one is fat in anorexia"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Obsessions** are intrusive, unwanted thoughts, images or urges, recognised as one's own.",
            "**Compulsions** are acts or mental rituals done to reduce the anxiety from obsessions.",
            "Diagnosis needs symptoms for **over 1 hour a day** or clear distress or impairment.",
            "Lifetime prevalence is **2-3%**; NMHS India found it in under 1% of adults.",
            "Onset is about **19-20 years**; patients often hide symptoms for **7-10 years**.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "Heritability is about **40-50%**; first-degree relatives have double the risk.",
            "The **CSTC loop** (orbitofrontal cortex, cingulate, caudate, thalamus) is overactive.",
            "Only **serotonergic drugs** work, which supports the serotonin hypothesis.",
            "Tic-related OCD involves **dopamine** and responds to added antipsychotics.",
            "A ritual relieves anxiety briefly, so it is **negatively reinforced** and repeats.",
            "**PANDAS** is abrupt childhood OCD after streptococcal infection.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "ICD-11 groups it under **obsessive-compulsive and related disorders**, no longer anxiety disorders.",
            "The group includes **body dysmorphic disorder**, hoarding, hypochondriasis, trichotillomania and skin-picking.",
            "Specify insight: **good, poor, or absent with delusional beliefs**.",
            "Specify **tic-related** OCD; it is commoner in boys with early onset.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Four dimensions: **contamination, checking, symmetry, forbidden thoughts**.",
            "Look for **chapped, eczematous hands** from repeated washing.",
            "Patients seek **reassurance**, which itself becomes a compulsion.",
            "Families often join rituals; this **accommodation** keeps the illness going.",
            "Always ask about **depression and suicide**, and look for tics.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**GAD**: realistic everyday worries without neutralising rituals.",
            "**Delusion**: fixed belief, not resisted; **thought insertion** feels placed from outside.",
            "**OCPD**: ego-syntonic perfectionism without true obsessions.",
            "**Tics**: sudden movements after a sensory urge, not to prevent harm.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; no test confirms OCD.",
            "**Y-BOCS** has 10 items scored 0-4, total **0-40**.",
            "Response is a **35% fall**; remission is a score of **12 or less**.",
            "Do **MRI, thyroid and ASO** when onset is late, abrupt or neurological.",
            "Take an **ECG** before clomipramine; check sodium in older adults on SSRIs.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**ERP**: graded exposure to the feared cue while blocking the ritual.",
            "ERP needs about **12-20 sessions** with daily homework.",
            "SSRIs need **higher doses** than in depression, such as fluoxetine 40-60 mg.",
            "Judge an SSRI only after **8-12 weeks**, with 4-6 weeks at top dose.",
            "Severe OCD: give **ERP and SSRI together**.",
            "Continue treatment **12-24 months** after response, then taper slowly.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Resistance means **two failed SSRI trials** plus adequate ERP.",
            "Next use **clomipramine 150-250 mg**, the only TCA that works.",
            "Augment with **risperidone 0.5-2 mg** or aripiprazole 5-15 mg for 8-12 weeks.",
            "Refractory cases: **deep TMS**, then DBS or anterior capsulotomy.",
            "**ECT does not treat OCD**; it helps only comorbid severe depression.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Children: **CBT with ERP first**; sertraline is approved from 6 years.",
            "Pregnancy and breastfeeding: prefer **sertraline**; avoid starting paroxetine.",
            "Postpartum harm thoughts in OCD cause **avoidance of the baby**, not harm.",
            "New OCD after 50 needs an **organic work-up** first.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer for **suicidality**, Y-BOCS 24 or more, or two failed trials.",
            "Review every **2 weeks** while raising the dose, then monthly.",
            "Repeat **Y-BOCS every 4-6 weeks** to measure response.",
            "Free tele-counselling through **Tele-MANAS 14416**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in OCD",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Fluoxetine", "20 mg oral OD, up to 40-60 mg (max 80)", "8-12 weeks trial; 1-2 years after response", "Activation, insomnia, sexual dysfunction"],
            ["Sertraline", "50 mg oral OD, up to 150-200 mg", "8-12 weeks trial", "GI upset; preferred in pregnancy and heart disease"],
            ["Fluvoxamine", "50 mg at night, up to 150-300 mg/day divided", "8-12 weeks trial", "Nausea, sedation; CYP1A2 interactions"],
            ["Clomipramine", "25 mg at night, up to 150-250 mg/day", "Titrate 2-4 weeks; ECG first", "Anticholinergic, seizures, cardiotoxic overdose"],
            ["Risperidone", "0.5-2 mg oral at night (add-on)", "8-12 weeks; stop if no benefit", "Prolactin rise, EPS, weight gain"],
            ["Aripiprazole", "5-15 mg oral OD (add-on)", "8-12 weeks; stop if no benefit", "Akathisia, restlessness"],
          ],
        },
        {
          heading: "Y-BOCS severity bands",
          columns: ["Score", "Severity", "Action"],
          rows: [
            ["0-7", "Subclinical", "Reassure and review"],
            ["8-15", "Mild", "Self-help or brief ERP"],
            ["16-23", "Moderate", "ERP or SSRI"],
            ["24-31", "Severe", "ERP plus SSRI; refer"],
            ["32-40", "Extreme", "Specialist care"],
          ],
        },
        {
          heading: "OCD vs look-alikes",
          columns: ["Condition", "Key feature", "Insight"],
          rows: [
            ["OCD", "Ego-dystonic obsessions with rituals", "Usually present"],
            ["OCPD", "Ego-syntonic perfectionism and rigidity", "Sees nothing wrong"],
            ["GAD", "Realistic worries, no rituals", "Present"],
            ["Schizophrenia", "Delusions, thought insertion", "Absent"],
            ["Tic disorder", "Urge then sudden movement", "Variable"],
          ],
        },
      ],
      remember: [
        "**Higher dose, longer wait**: SSRI trial in OCD is 8-12 weeks.",
        "**ERP** works only if the ritual is blocked; exposure alone fails.",
        "**Clomipramine** is the only TCA that helps OCD.",
        "Y-BOCS **35% fall** is response; **12 or less** is remission.",
        "**Reassurance is a compulsion**; teach families to stop it.",
        "Absent insight is still OCD: **'with absent insight / delusional beliefs'**.",
        "Abrupt OCD with tics after sore throat: think **PANDAS**.",
      ],
    },
  },
};

export default revision;
