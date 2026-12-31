import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-vascular-lewy-frontotemporal": {
    checked: "2026-12",
    updated: [
      "VasCog-2-WSO criteria (JAMA Neurology 2025): VCID umbrella with preclinical, mild and major levels",
      "CRHCP trial (Nature Medicine 2025): intensive BP care cut dementia by 15% in rural China",
      "INFRONT-3 (2025): latozinemab did not slow GRN-related frontotemporal dementia",
      "NICE NG97: reviewed October 2025, 2018 drug advice unchanged",
    ],
    master: {
      heading: "Non-Alzheimer dementias on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Vascular", "Dementia due to cerebrovascular disease; stepwise or slow; slow thinking, early gait and bladder change"],
        ["Lewy body", "Fluctuation, visual hallucinations, REM sleep behaviour disorder, parkinsonism; alpha-synuclein"],
        ["Frontotemporal", "Behaviour or language first, age 45-65, memory spared early; tau or TDP-43"],
        ["One-year rule", "Dementia before or within 1 year of parkinsonism is DLB; later is Parkinson's disease dementia"],
        ["Probable DLB", "2 core features, or 1 core plus 1 indicative biomarker"],
        ["Possible bvFTD", "3 of 6: disinhibition, apathy, loss of empathy, compulsions, hyperorality, executive deficit"],
        ["Hachinski score", "4 or less Alzheimer's; 7 or more vascular"],
        ["Tests", "B12, TSH, glucose, renal, HIV and syphilis by risk, ECG, MRI with SWI"],
        ["Treat vascular", "BP below 130/80 if tolerated, statin and antiplatelet after ischaemic stroke, anticoagulant in AF, rehabilitation"],
        ["Treat DLB", "Remove triggers; rivastigmine or donepezil; low-dose levodopa; melatonin; quetiapine 12.5 mg last"],
        ["Treat FTD", "Safety, routine, SSRI or trazodone; no cholinesterase inhibitor"],
        ["Never in DLB", "Haloperidol, risperidone, olanzapine, metoclopramide, prochlorperazine"],
        ["Refer", "Under 65, suspected DLB or FTD, rapid decline, family history"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Which dementia is it?",
        steps: [
          { label: "Exclude delirium and reversible causes", detail: "Attention, drugs, infection, B12, TSH, scan", tone: "decision" },
          { label: "Formed visual hallucinations, fluctuation, stiffness?", detail: "Yes: Lewy body disease. Stop dopamine blockers", tone: "warn" },
          { label: "Behaviour or language change first, under 65?", detail: "Yes: frontotemporal. Ask about weakness and family history", tone: "decision" },
          { label: "Stroke, stepwise course, early gait or bladder change?", detail: "Yes: vascular. MRI must show enough disease", tone: "decision" },
          { label: "Recent memory loss first, slow and steady?", detail: "Yes: Alzheimer's disease; mixed disease is common after 75", tone: "neutral" },
        ],
      },
      {
        kind: "ladder",
        heading: "Hallucinations or agitation in Lewy body dementia",
        steps: [
          { label: "Treat triggers", detail: "Infection, pain, constipation, retention, poor vision" },
          { label: "Stop harmful drugs", detail: "Anticholinergics, dopamine agonists, sedatives" },
          { label: "Non-drug care", detail: "Light, glasses, reassurance; no drug if not distressed", tone: "good" },
          { label: "Cholinesterase inhibitor", detail: "Rivastigmine 1.5 mg BD upward, or donepezil 5 then 10 mg", tone: "good" },
          { label: "Quetiapine with specialist", detail: "12.5 mg at night, up to 25-50 mg, stop early", tone: "warn" },
          { label: "Never haloperidol or risperidone", detail: "Severe reaction in about half", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Three dementias side by side",
        columns: ["Feature", "Vascular", "Lewy body", "Frontotemporal"],
        rows: [
          ["Course", "Stepwise or slow", "Fluctuating", "Steady"],
          ["First loss", "Speed, planning", "Attention, visuospatial", "Conduct, language"],
          ["Signs", "Focal, gait", "Parkinsonism", "Few; motor neuron signs"],
          ["MRI", "Infarcts, white matter", "Medial temporal spared", "Frontal, anterior temporal atrophy"],
          ["Drug", "BP and stroke prevention", "Rivastigmine", "SSRI"],
          ["Avoid", "Routine donepezil", "Antipsychotics", "Cholinesterase inhibitors"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Vascular dementia** is dementia caused mainly by cerebrovascular disease.",
            "**DLB**: dementia starts before, with, or within one year of parkinsonism.",
            "**Parkinson's disease dementia**: dementia starts more than one year after motor signs.",
            "**FTD** starts with behaviour or language change, often before 65.",
            "**Mixed** Alzheimer's plus vascular disease is common after 75.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Small vessel disease cuts **frontal-subcortical circuits**, causing slowness and poor planning.",
            "**Alpha-synuclein** forms Lewy bodies.",
            "DLB loses much **acetylcholine**, so cholinesterase inhibitors often help.",
            "DLB also loses **dopamine**, so antipsychotics are dangerous.",
            "FTD is a **tau or TDP-43** disease; C9orf72, MAPT and GRN are the main genes.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Vascular types: post-stroke, multi-infarct, **subcortical ischaemic**, strategic infarct, haemorrhagic, mixed.",
            "**Probable DLB**: 2 core features, or 1 core plus 1 indicative biomarker.",
            "Indicative biomarkers: low **dopamine transporter** uptake, low MIBG uptake, REM sleep without atonia.",
            "**Possible bvFTD**: 3 of 6 behaviour features.",
            "Language types: non-fluent, **semantic**, and logopenic (usually Alzheimer's).",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Vascular: **stepwise or slow** decline, early gait change, urgency, low mood.",
            "DLB: good and bad days, **sees people or animals**, acts out dreams, falls.",
            "FTD: **rude, impulsive, uncaring, craves sweets**, and sees no problem.",
            "FTD with wasting or slurred speech suggests **motor neuron disease**.",
            "A first psychiatric illness after 45-50 may be **bvFTD**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Check **lying and standing BP**, pulse and gait in everyone.",
            "Vascular: brisk reflexes, extensor plantar, **short-stepped wide-based gait**.",
            "DLB: slowness and rigidity, usually on both sides.",
            "FTD: poor **verbal fluency** and go/no-go test, but good copying.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "All: blood count, glucose, renal, liver, calcium, **TSH, B12**, ECG.",
            "**MRI with FLAIR and SWI**; CT if MRI is unavailable.",
            "Mild white matter dots in old age do **not** prove vascular dementia.",
            "**FDG-PET** helps when FTD is suspected and MRI is normal.",
            "Genetic tests need **counselling** first.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Vascular: **BP below 130/80** if tolerated, lowered slowly in frail people.",
            "Give antiplatelet and statin **after ischaemic stroke**; anticoagulant in atrial fibrillation.",
            "DLB: **rivastigmine 1.5 mg twice daily** with food, raised slowly; or donepezil 5 then 10 mg.",
            "FTD: explain, protect money, stop driving, keep a routine; then **sertraline 25-50 mg**.",
            "No routine **cholinesterase inhibitor** in pure vascular dementia; avoid in FTD.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Neuroleptic sensitivity**: rigidity, drowsiness and collapse within hours to days.",
            "Stop the drug, admit, give fluids, and check **creatine kinase**, renal function and temperature.",
            "Severe reactions: **53% in DLB**, none in Alzheimer's in one study.",
            "Quetiapine **12.5 mg** only for dangerous psychosis, with a specialist.",
            "Give the family a **'no haloperidol, no metoclopramide'** card.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer onset **under 65**, suspected DLB or FTD, and rapid decline.",
            "Review 4-6 weeks after a drug change, then every **3-6 months**.",
            "Check standing BP, pulse, weight, falls, swallowing and **carer strain**.",
            "Helplines: Elderline **14567**, Tele-MANAS **14416**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**VasCog-2-WSO 2025** uses the term VCID with preclinical, mild and major levels.",
            "**CRHCP 2025**: intensive BP care in villages cut dementia by 15%.",
            "**Latozinemab** failed in GRN-related FTD (INFRONT-3).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs at a glance",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Rivastigmine", "1.5 mg oral BD, or patch 4.6 mg/24 h", "Raise every 2-4 weeks; long term if helpful", "Nausea, weight loss, bradycardia"],
            ["Donepezil", "5 mg oral daily, then 10 mg", "Raise at 4-6 weeks", "Syncope, vivid dreams; avoid in heart block"],
            ["Levodopa/carbidopa", "100/25 mg, half tablet 2-3 times daily", "Lowest useful dose", "Hallucinations, low standing BP"],
            ["Melatonin", "3 mg oral at bedtime, up to 6-12 mg", "While dream enactment continues", "Drowsiness"],
            ["Quetiapine", "12.5 mg oral at night", "Days to 6 weeks", "Falls, stroke, sensitivity reaction"],
            ["Sertraline", "25-50 mg oral daily", "Judge at 6-8 weeks", "Low sodium, GI upset"],
          ],
        },
        {
          heading: "Core criteria",
          columns: ["Disease", "Features", "Number needed"],
          rows: [
            ["DLB", "Fluctuation, visual hallucinations, REM sleep behaviour disorder, parkinsonism", "2 for probable"],
            ["bvFTD", "Disinhibition, apathy, loss of empathy, compulsions, hyperorality, executive deficit", "3 for possible"],
            ["Vascular", "Dementia, vascular disease on scan, link in time or site", "All 3"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Looks like", "But is", "Clue"],
          rows: [
            ["DLB", "Delirium", "Acute start, infection or drug"],
            ["DLB", "Charles Bonnet syndrome", "Poor sight, insight, normal cognition"],
            ["Vascular", "Normal pressure hydrocephalus", "Magnetic gait, large ventricles"],
            ["bvFTD", "Bipolar disorder", "Earlier episodes, true mood change"],
            ["Parkinson's disease", "Drug-induced parkinsonism", "Antipsychotic, metoclopramide, flunarizine"],
          ],
        },
      ],
      remember: [
        "DLB core: **FVRP** - Fluctuation, Visual hallucinations, REM sleep disorder, Parkinsonism.",
        "bvFTD: **DALCHE** - Disinhibition, Apathy, Loss of empathy, Compulsions, Hyperorality, Executive deficit.",
        "**One-year rule** separates DLB from Parkinson's disease dementia.",
        "In DLB: rivastigmine first, **haloperidol never**.",
        "Hachinski: **4 or less** Alzheimer's, **7 or more** vascular.",
        "A normal MMSE does not exclude **FTD**.",
        "White matter change alone: treat **BP**, not with aspirin.",
      ],
    },
  },
  "neurology-mild-cognitive-impairment": {
    checked: "2026-12",
    updated: [
      "WHO dementia risk reduction guidelines, second edition (July 2026): hearing aids, air pollution, multidomain programmes; no supplements for prevention",
      "Lancet Commission 2024: 14 modifiable factors, about 45% of cases",
      "U.S. POINTER (JAMA 2025): structured lifestyle programme slightly better than self-guided",
      "CRHCP (Nature Medicine 2025): intensive BP care cut dementia by 15%",
      "India: donanemab launched May 2026, lecanemab August 2026, for amyloid-proven early disease only",
    ],
    master: {
      heading: "MCI and prevention on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Noticed and measured cognitive decline, independence preserved, no dementia"],
        ["Burden", "Mild neurocognitive disorder 17.6% of Indians aged 60 and over"],
        ["Types", "Amnestic or non-amnestic; single or multi-domain"],
        ["Progression", "About 9.6% a year in clinics, 4.9% in the community; some return to normal"],
        ["Reversible causes", "Drugs, depression, sleep apnoea, B12, thyroid, alcohol, hearing, vision"],
        ["Tests", "MoCA, ACE-III or HMSE by schooling; function scale; bloods; ECG; MRI or CT"],
        ["Risk factors", "14 factors, about 45%; new ones are LDL and vision loss"],
        ["Treatment", "Remove causes, exercise 150 min a week, BP, LDL, sugar, tobacco, hearing, vision, social life"],
        ["Not advised", "Donepezil, ginkgo, vitamin E, omega-3, multivitamin, nootropics"],
        ["Trials", "FINGER, U.S. POINTER, SPRINT MIND, CRHCP, ACHIEVE, GEM"],
        ["Follow-up", "Every 6-12 months with an informant"],
        ["Refer", "Under 65, rapid, focal, doubtful, or possible anti-amyloid treatment"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Memory complaint to MCI plan",
        steps: [
          { label: "Acute or fluctuating?", detail: "Yes: delirium work-up today", tone: "warn" },
          { label: "Test cognition by schooling and ask an informant", detail: "MoCA, ACE-III or HMSE" },
          { label: "Is the person still independent?", detail: "No: dementia pathway. Yes with low tests: MCI", tone: "decision" },
          { label: "Look for reversible causes", detail: "Drugs, mood, sleep, B12, TSH, alcohol, senses, scan" },
          { label: "Treat risks and prescribe exercise", detail: "BP below 130/80 if tolerated; 150 min a week", tone: "good" },
          { label: "Review in 6-12 months", detail: "Same test, function, informant; refer if decline", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Fourteen risk factors by life stage",
        root: "About 45% of dementia",
        arms: [
          { label: "Early life", tone: "neutral", steps: ["Less education 5%"] },
          { label: "Midlife", tone: "warn", steps: ["Hearing loss 7%, high LDL 7%", "Depression 3%, head injury 3%", "Inactivity, diabetes, smoking, hypertension 2% each", "Obesity 1%, alcohol 1%"] },
          { label: "Late life", tone: "decision", steps: ["Social isolation 5%", "Air pollution 3%", "Vision loss 2%"] },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for MCI",
        steps: [
          { label: "Stop harmful drugs", detail: "Anticholinergics, benzodiazepines, Z-drugs" },
          { label: "Treat reversible illness", detail: "Depression, B12, thyroid, sleep apnoea" },
          { label: "Vascular and lifestyle care", detail: "BP, LDL, sugar, tobacco, exercise", tone: "good" },
          { label: "Hearing, sight, company, memory aids", tone: "good" },
          { label: "Specialist for selected patients", detail: "Amyloid testing and antibody treatment", tone: "decision" },
          { label: "Do not give donepezil or supplements", detail: "No proof of prevention", tone: "warn" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**MCI**: noticed decline, low test score, **independent**, not demented.",
            "**Subjective decline**: complaint with normal tests.",
            "India: mild neurocognitive disorder in **17.6%** of people aged 60 and over.",
            "**Function** separates MCI from dementia.",
            "Clinical Dementia Rating is about **0.5** in MCI.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Causes: early **Alzheimer's**, vascular disease, Lewy body disease, frontotemporal disease.",
            "Reversible: **drugs, depression, sleep apnoea, B12 deficiency, thyroid disease, alcohol**.",
            "**14 modifiable factors** explain about 45% of dementia worldwide.",
            "Largest shares: **hearing loss 7% and high LDL 7%**.",
            "New in 2024: **LDL and vision loss**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Amyloid can build up **15-20 years** before memory loss.",
            "**Cognitive reserve** from schooling and activity delays symptoms.",
            "Small strokes add to silent Alzheimer change and bring symptoms **earlier**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Amnestic** MCI more often leads to Alzheimer's dementia.",
            "**Non-amnestic** MCI suggests vascular, Lewy body or frontotemporal disease.",
            "Progression is about **9.6% a year in clinics** and 4.9% in the community.",
            "Over 3 years or more, **8.7% in clinics and 28.2% in the community** return to normal.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Always take an **informant history**.",
            "Ask about **money, medicines, travel, shopping and cooking**.",
            "Screen mood, sleep, snoring, alcohol and every drug.",
            "Check **hearing, sight, gait, focal signs and standing BP**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Test with **MoCA or ACE-III**; use HMSE if schooling is low.",
            "Bloods: blood count, HbA1c, creatinine, sodium, calcium, **TSH, B12**, lipids.",
            "**MRI or CT** once impairment is confirmed; ECG for atrial fibrillation.",
            "**Amyloid and APOE tests** are not health-check tests.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Stop **anticholinergics and sedatives** first.",
            "**Exercise 150 minutes a week**, plus strength and balance work.",
            "**BP below 130/80** if tolerated; manage LDL, sugar, tobacco and weight.",
            "Correct **hearing and sight**; encourage company, reading and music.",
            "**No donepezil** for MCI; it does not prevent dementia.",
            "No ginkgo, vitamin E, omega-3 or multivitamin **just to prevent dementia**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Lecanemab or donanemab**: only early Alzheimer's disease with proven amyloid.",
            "Main danger is **ARIA**, brain swelling or bleeding seen on MRI.",
            "MCI raises **delirium** risk in hospital; warn the surgical team.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review every **6-12 months** with the same test and an informant.",
            "Plan will, nominee and advance directive **while capacity is intact**.",
            "Ask about **driving and UPI fraud** at each visit.",
            "Refer onset under 65, rapid decline, focal signs or doubt.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2026** adds hearing aids, air pollution and multidomain programmes.",
            "**U.S. POINTER 2025**: structured programme slightly better than self-guided.",
            "**CRHCP 2025**: intensive BP care cut dementia by 15%.",
            "**Shingles vaccine** link with less dementia is promising but not proven.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and supplements in MCI",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Donepezil", "Not advised in MCI", "Do not start", "Syncope, bradycardia, diarrhoea"],
            ["Vitamin B12 (if deficient)", "1000 mcg IM alternate days, or 1000-2000 mcg oral daily", "1-2 weeks, then maintenance", "Low potassium in severe anaemia"],
            ["Sertraline (if depressed)", "25-50 mg oral daily", "6-12 months after recovery", "Low sodium, GI upset"],
            ["Atorvastatin (by risk)", "10-40 mg oral daily", "Long term", "Muscle pain"],
            ["Ginkgo, vitamin E, omega-3", "Not advised", "Do not start", "Cost, interactions"],
          ],
        },
        {
          heading: "Ageing, MCI, dementia",
          columns: ["Feature", "Normal ageing", "MCI", "Dementia"],
          rows: [
            ["Test", "Normal", "Low", "Low"],
            ["Function", "Normal", "Independent, slower", "Needs help"],
            ["Informant", "Not worried", "Often worried", "Worried"],
            ["Plan", "Reassure", "Risk care, review", "Full dementia care"],
          ],
        },
        {
          heading: "Trials in one line",
          columns: ["Trial", "Message"],
          rows: [
            ["FINGER 2015", "Multidomain care improved test scores"],
            ["U.S. POINTER 2025", "Structured beat self-guided by a small margin"],
            ["SPRINT MIND 2019", "MCI down 19%; dementia fall not significant"],
            ["CRHCP 2025", "Dementia down 15%"],
            ["ACHIEVE 2023", "Hearing care helped only the higher-risk group"],
            ["GEM 2008", "Ginkgo failed"],
          ],
        },
      ],
      remember: [
        "MCI or dementia? One word: **function**.",
        "**5% a year in the community, 10% in the clinic.**",
        "**14 factors, 45%.**",
        "New factors: **L and L** - LDL and loss of vision.",
        "**No pill for MCI**; treat causes and risks.",
        "Good for the **heart**, good for the brain.",
        "FINGER improved **scores**, not proven dementia rates.",
      ],
    },
  },
};

export default revision;
