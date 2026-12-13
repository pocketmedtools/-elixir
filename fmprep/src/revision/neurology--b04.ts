import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-tension-type-headache": {
    checked: "2026-10",
    updated: [
      "EAN guideline on medication-overuse headache 2020: education, withdrawal, early prophylaxis",
      "Carlsen JAMA Neurology 2020: withdrawal plus prophylaxis from day 1 beats delayed prophylaxis",
      "NICE CG150 (updated 2021): no opioids for TTH; acupuncture for chronic TTH",
      "AHS 2024 position statement: CGRP therapies first-line for migraine prevention, including with MOH",
      "AGS Beers Criteria 2023: amitriptyline potentially inappropriate in older adults",
    ],
    master: {
      heading: "Tension-type and medication-overuse headache on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "TTH: bilateral, pressing, mild-moderate, not worse with activity, no nausea; MOH: headache 15+ days a month with drug overuse over 3 months"],
        ["Epidemiology", "TTH 26% globally, about 35% in Karnataka survey; MOH about 1%, 30-50% of headache-clinic patients"],
        ["Classification", "Infrequent (under 1 day/month), frequent (1-14 days), chronic TTH (15+ days for over 3 months)"],
        ["MOH thresholds", "Simple analgesics 15+ days; triptans, ergots, opioids, combinations, multiple classes 10+ days a month"],
        ["Pathophysiology", "Peripheral myofascial sensitisation (episodic), central sensitisation (chronic); MOH: low 5-HT, high CGRP, reward-circuit change"],
        ["History", "Band-like pain, keeps working; diary of headache and drug-days; screen mood and sleep"],
        ["Examination", "Normal; pericranial tenderness; fundoscopy, BP, temporal arteries if over 50"],
        ["Investigations", "None if typical and normal exam; imaging only for red flags; ESR/CRP over 50"],
        ["Acute treatment", "Paracetamol 1 g, aspirin 500-1000 mg, ibuprofen 200-400 mg; no opioids"],
        ["Prophylaxis", "Amitriptyline 10 mg at night up to 25-50 mg; mirtazapine, venlafaxine; biofeedback, CBT, acupuncture"],
        ["MOH withdrawal", "Educate; abrupt stop (analgesics, triptans), taper (opioids, barbiturates, benzodiazepines); preventive from day 1"],
        ["Admission", "Opioid, barbiturate or benzodiazepine overuse; failed outpatient withdrawal; psychiatric comorbidity"],
        ["Prognosis", "50-70% revert to episodic after withdrawal; relapse 25-40% in a year"],
        ["Latest", "EAN 2020, Carlsen 2020, NICE 2021, AHS 2024, Beers 2023"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Daily headache in the OPD - diagnostic flow",
        steps: [
          { label: "Screen for red flags (SNNOOP10)", detail: "Thunderclap, focal signs, papilloedema, fever, over 50", tone: "warn" },
          { label: "Diary for 4 weeks", detail: "Headache days, severity, every drug-day", tone: "neutral" },
          { label: "Headache 15 or more days a month?", detail: "Chronic daily headache", tone: "decision" },
          { label: "Drug-days 10+ (triptan, combination, opioid) or 15+ (simple)?", detail: "Yes means MOH plus underlying headache", tone: "decision" },
          { label: "Classify the underlying headache", detail: "Chronic TTH versus chronic migraine (8+ migraine days)", tone: "neutral" },
          { label: "Treat MOH and the underlying headache together", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "MOH withdrawal and TTH treatment ladder",
        steps: [
          { label: "Education and brief advice", detail: "Explain the vicious cycle; the 10/15-day rule", tone: "neutral" },
          { label: "Stop the overused drug", detail: "Abrupt for analgesics and triptans; taper opioids, barbiturates, benzodiazepines", tone: "warn" },
          { label: "Start preventive on day 1", detail: "Amitriptyline 10 mg at night up to 25-50 mg; topiramate or CGRP mAb if migraine", tone: "good" },
          { label: "Bridge withdrawal symptoms", detail: "Naproxen 500 mg twice daily up to 2 weeks; antiemetic", tone: "neutral" },
          { label: "Review at 4-6 weeks and 3 months", detail: "Acute drugs at most 2-3 days a week", tone: "neutral" },
          { label: "Inpatient withdrawal or specialist referral", detail: "Opioids, failed attempt, psychiatric comorbidity", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Tension-type headache versus migraine",
        columns: ["Feature", "Tension-type", "Migraine"],
        rows: [
          ["Site", "Bilateral", "Unilateral"],
          ["Quality", "Pressing", "Pulsating"],
          ["Activity", "Not worse", "Worse"],
          ["Nausea", "Absent", "Common"],
          ["Light and sound", "At most one", "Both"],
          ["Prophylaxis", "Amitriptyline", "Propranolol, topiramate, flunarizine"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Tension-type headache** is bilateral, pressing, mild to moderate and not worse with routine activity.",
            "There is **no nausea** and at most one of photophobia or phonophobia.",
            "TTH affects about **26%** of adults worldwide and about **35%** in the Karnataka survey.",
            "**Medication-overuse headache** is headache on 15 or more days a month from overused acute drugs.",
            "MOH affects about **1%** of adults and is 3-4 times commoner in women.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Infrequent episodic**: under 1 day a month.",
            "**Frequent episodic**: 1-14 days a month for over 3 months.",
            "**Chronic TTH**: 15 or more days a month for over 3 months.",
            "MOH threshold: **simple analgesics 15 days**, triptans, ergots, opioids or combinations **10 days** a month.",
            "MOH can coexist with chronic migraine or chronic TTH.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Episodic TTH comes from **sensitised pericranial muscle** nociceptors.",
            "Chronic TTH reflects **central sensitisation** and weak descending inhibition.",
            "**Amitriptyline** boosts descending serotonin and noradrenaline inhibition.",
            "MOH: low **serotonin** tone, more CGRP and a dependence-like reward change.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Band-like or cap-like pain; the patient **keeps working**.",
            "MOH: daily headache, often **on waking**, with pre-emptive tablet use.",
            "Keep a **diary** of headache days and drug-days for 4 weeks.",
            "Examination is normal apart from **pericranial tenderness**.",
            "Check BP, fundi, and temporal arteries if over 50.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No imaging** if the pattern is typical and examination is normal.",
            "Image only for **red flags**: focal signs, papilloedema, progressive or new after 50.",
            "**ESR and CRP** the same day for new headache over 50.",
            "Check Hb, creatinine and LFT after long heavy analgesic use.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Acute: **paracetamol 1 g**, aspirin 500-1000 mg or ibuprofen 200-400 mg.",
            "**No opioids** for TTH.",
            "Prophylaxis: **amitriptyline 10 mg** at night, rising to 25-50 mg.",
            "Judge at **6-8 weeks**; continue 6-12 months, then taper.",
            "Non-drug: **biofeedback**, CBT, relaxation, exercise, acupuncture.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "MOH: **educate**, then stop the overused drug completely.",
            "**Taper** opioids, barbiturates and benzodiazepines; never stop them abruptly.",
            "Start the **preventive on day 1** of withdrawal.",
            "Warn of **withdrawal headache** for 2-10 days; bridge with a short NSAID course.",
            "Second-line TTH prophylaxis: **mirtazapine** or **venlafaxine**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: paracetamol and relaxation; avoid NSAIDs after 20 weeks.",
            "**Children**: ibuprofen or paracetamol; no aspirin under 16.",
            "**Elderly**: avoid amitriptyline (Beers); new headache over 50 is secondary until proved otherwise.",
            "**CKD**: avoid NSAIDs.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **4-6 weeks**, then every 3 months with the diary.",
            "Success means a **50% fall** in headache days.",
            "Admit for withdrawal with opioid, barbiturate or benzodiazepine overuse.",
            "Relapse is **25-40%** in the first year; keep drug-days below 10.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**EAN 2020**: withdrawal plus early prophylaxis is the standard.",
            "**Carlsen 2020**: complete withdrawal beats restricted use.",
            "**NICE 2021**: no opioids; acupuncture for chronic TTH.",
            "**AHS 2024**: CGRP therapies first-line for migraine, even with MOH.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for TTH and MOH",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1000 mg orally at onset", "Under 15 days a month", "Liver toxicity in overdose"],
            ["Ibuprofen", "200-400 mg orally at onset", "Under 15 days a month", "GI bleed, renal harm; not after 20 weeks pregnancy"],
            ["Aspirin", "500-1000 mg orally at onset", "Under 15 days a month", "GI bleed; not under 16 years"],
            ["Amitriptyline", "10 mg at night, up to 25-50 mg", "6-12 months, then taper", "Drowsiness, dry mouth, weight gain; toxic in overdose"],
            ["Mirtazapine", "15-30 mg at night", "6-8 week trial", "Sedation, weight gain"],
            ["Venlafaxine", "75-150 mg a day", "6-8 week trial", "Raised BP, nausea, withdrawal symptoms"],
            ["Naproxen (bridging)", "500 mg orally twice daily", "Up to 2 weeks", "Not if an NSAID was overused"],
          ],
        },
        {
          heading: "ICHD-3 criteria at a glance",
          columns: ["Diagnosis", "Frequency", "Key feature"],
          rows: [
            ["Infrequent episodic TTH", "Under 1 day a month", "At least 10 episodes"],
            ["Frequent episodic TTH", "1-14 days a month", "Over 3 months"],
            ["Chronic TTH", "15+ days a month", "Over 3 months; mild nausea allowed"],
            ["MOH - simple analgesic", "Drug 15+ days a month", "Headache 15+ days"],
            ["MOH - triptan, opioid, combination", "Drug 10+ days a month", "Headache 15+ days"],
          ],
        },
        {
          heading: "Chronic daily headache - differentials",
          columns: ["Condition", "Clue", "Test or response"],
          rows: [
            ["Chronic TTH", "Bilateral pressing, keeps working", "Normal examination"],
            ["Chronic migraine", "Migraine features 8+ days", "Diary"],
            ["MOH", "High drug-days", "Improves after withdrawal"],
            ["Hemicrania continua", "Strictly one-sided, continuous", "Indomethacin response"],
            ["IIH", "Obese woman, visual obscurations", "Papilloedema, high LP pressure"],
            ["Giant cell arteritis", "Over 50, jaw claudication", "High ESR and CRP"],
          ],
        },
      ],
      remember: [
        "Rule of **10 and 15**: triptans, opioids, combinations 10 days; simple analgesics 15 days.",
        "TTH **keeps working**; migraine **lies down**.",
        "Count **drug-days**, not tablets.",
        "Amitriptyline: **start 10, step 10, stop at 50**.",
        "Stop the culprit and **start the preventive the same day**.",
        "**Taper** opioids and benzodiazepines; stop analgesics and triptans abruptly.",
        "Botox and CGRP antibodies do **not** treat TTH.",
      ],
    },
  },
  "neurology-status-epilepticus": {
    checked: "2026-10",
    updated: [
      "ILAE 2015 definition with t1 and t2 time points retained as current",
      "ESETT (NEJM 2019): levetiracetam, fosphenytoin and valproate equivalent as second line",
      "EcLiPSE and ConSEPT (Lancet 2019): levetiracetam not inferior to phenytoin in children",
      "NICE NG217 2022: buccal or intranasal midazolam in community, IV lorazepam in hospital",
      "APLS/Resuscitation Council UK 2022: levetiracetam 40 mg/kg as paediatric second line",
      "MHRA 2024 valproate restrictions: prefer levetiracetam in women who could become pregnant",
    ],
    master: {
      heading: "Status epilepticus on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "ILAE 2015: failure of seizure termination; convulsive t1 5 min, t2 30 min; focal 10 and 60 min"],
        ["Refractory / super-refractory", "After benzodiazepine plus one ASM / 24 h or more after anaesthesia"],
        ["Epidemiology", "10-40 per 100,000 a year; adult mortality 15-20%, refractory 30-40%"],
        ["Pathophysiology", "GABA-A receptors internalised, NMDA receptors externalised; phase 1 compensation, phase 2 decompensation after 30 min"],
        ["Causes", "ASM non-adherence, stroke, CNS infection, metabolic, alcohol, drugs (isoniazid), eclampsia, autoimmune"],
        ["Classification", "With prominent motor (convulsive, myoclonic, focal motor) versus NCSE (with or without coma)"],
        ["0-5 min", "ABC, oxygen, glucose (thiamine then dextrose if under 60 mg/dL), IV access, bloods"],
        ["5-20 min", "Lorazepam 0.1 mg/kg IV (max 4 mg), midazolam 10 mg IM, or diazepam 0.15-0.2 mg/kg IV; repeat once"],
        ["20-40 min", "Levetiracetam 60 mg/kg, fosphenytoin 20 mg PE/kg, valproate 40 mg/kg, phenytoin 20 mg/kg"],
        ["Over 40 min", "ICU, intubate, midazolam, propofol or thiopentone infusion, continuous EEG 24-48 h"],
        ["Investigations", "Glucose, Na, Ca, Mg, ASM levels, ABG, CK, CT, LP if infection, EEG if not waking"],
        ["Special", "Eclampsia MgSO4 4 g IV plus 10 g IM; isoniazid pyridoxine; neonates phenobarbitone 20 mg/kg"],
        ["Prognosis", "STESS 3 or more predicts death; sequelae epilepsy, cognitive decline"],
        ["Latest", "ESETT 2019, EcLiPSE/ConSEPT 2019, NICE NG217 2022, APLS 2022, MHRA 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Convulsive status epilepticus - time-based protocol",
        steps: [
          { label: "0-5 min: stabilise", detail: "ABC, oxygen, glucose, IV access, bloods, time the seizure", tone: "neutral" },
          { label: "Glucose under 60 mg/dL?", detail: "Thiamine 100 mg IV then 50 mL 50% dextrose", tone: "decision" },
          { label: "5-20 min: benzodiazepine", detail: "Lorazepam 0.1 mg/kg IV, midazolam 10 mg IM or diazepam 0.15-0.2 mg/kg IV; repeat once", tone: "warn" },
          { label: "20-40 min: second-line ASM", detail: "Levetiracetam 60 mg/kg, fosphenytoin 20 mg PE/kg or valproate 40 mg/kg", tone: "warn" },
          { label: "Over 40 min: refractory SE", detail: "ICU, intubate, midazolam or propofol infusion, continuous EEG", tone: "warn" },
          { label: "Seizure control and cause treated", detail: "Maintenance ASM, wean infusion after 24-48 h", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Escalation at each level of care",
        steps: [
          { label: "Home or community", detail: "Buccal or intranasal midazolam at 5 minutes; call ambulance", tone: "neutral" },
          { label: "Sub-centre or PHC", detail: "IM midazolam 10 mg; glucose; MgSO4 loading if eclampsia; refer", tone: "neutral" },
          { label: "CHC", detail: "IV lorazepam or diazepam, then phenytoin 20 mg/kg or levetiracetam 60 mg/kg; refer", tone: "decision" },
          { label: "District hospital", detail: "Second-line ASM, CT, LP, electrolyte correction", tone: "decision" },
          { label: "Tertiary ICU", detail: "Anaesthetic infusion, continuous EEG, ketamine, immunotherapy", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "ILAE 2015 semiology of status epilepticus",
        root: "Status epilepticus",
        arms: [
          { label: "With prominent motor symptoms", tone: "warn", steps: ["Convulsive tonic-clonic", "Myoclonic", "Focal motor and epilepsia partialis continua", "Tonic or hyperkinetic"] },
          { label: "Without prominent motor symptoms (NCSE)", tone: "decision", steps: ["NCSE with coma, including subtle SE", "Absence SE without coma", "Focal NCSE with impaired awareness or aphasia"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "SE is **failure of seizure termination** (ILAE 2015).",
            "Convulsive SE: treat at **5 minutes (t1)**; damage likely after **30 minutes (t2)**.",
            "Focal SE with impaired awareness: t1 **10 minutes**, t2 over 60 minutes.",
            "**Refractory SE**: continues after a benzodiazepine and one second-line drug.",
            "**Super-refractory**: continues 24 hours or more after anaesthesia.",
            "Adult mortality is about **15-20%**, refractory 30-40%.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Commonest in known epilepsy: **missed or stopped drugs**.",
            "Acute causes: **stroke**, head injury, CNS infection, alcohol withdrawal.",
            "Metabolic: **hypoglycaemia**, hyponatraemia, hypocalcaemia.",
            "Drugs: **isoniazid**, tramadol, tricyclics, carbapenems.",
            "In pregnancy think **eclampsia**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**GABA-A receptors** are pulled inside the cell, so benzodiazepines fail over time.",
            "**NMDA receptors** move to the surface, causing excitotoxic cell death.",
            "First 30 minutes: high BP, high glucose, fast pulse.",
            "After 30 minutes: **low BP, hypoxia, acidosis, rhabdomyolysis**, brain oedema.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Convulsions over 5 minutes, or no recovery between seizures.",
            "**Subtle SE**: coma with small twitches after long convulsions.",
            "**NCSE**: confusion or coma without obvious jerking; needs EEG.",
            "Not waking within **10-20 minutes** after convulsions stop needs EEG.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Capillary glucose** first.",
            "Sodium, calcium, magnesium, ASM levels, ABG, CK, creatinine.",
            "**CT head** after stabilisation; LP if infection suspected.",
            "**Continuous EEG** in refractory SE or if not waking.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "0-5 minutes: **ABC**, oxygen, recovery position, IV access.",
            "Low glucose: **thiamine 100 mg** then 50 mL of 50% dextrose.",
            "5-20 minutes: **lorazepam 0.1 mg/kg IV** (max 4 mg), repeat once.",
            "No IV: **midazolam 10 mg IM** or buccal midazolam.",
            "Give **full weight-based doses**; no more than two benzodiazepine doses.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "20-40 minutes: **levetiracetam 60 mg/kg**, fosphenytoin 20 mg PE/kg or valproate 40 mg/kg.",
            "**Phenytoin 20 mg/kg** in saline at 50 mg/min or less on a monitor.",
            "Over 40 minutes: **ICU**, intubate, midazolam or propofol infusion.",
            "Aim for EEG suppression for **24-48 hours**, then wean.",
            "Super-refractory: **ketamine**, ketogenic diet, immunotherapy.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Eclampsia**: MgSO4 4 g IV plus 10 g IM, then 5 g IM 4-hourly.",
            "Watch **knee jerk, breathing and urine**; antidote calcium gluconate.",
            "**Neonates**: phenobarbitone 20 mg/kg IV.",
            "Alcohol withdrawal: benzodiazepines; **phenytoin does not work**.",
            "Isoniazid overdose: **pyridoxine** gram for gram.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Aspiration, **rhabdomyolysis**, AKI, hyperthermia, arrhythmia.",
            "Later: epilepsy, memory and **cognitive decline**.",
            "**STESS 3 or more** predicts death.",
            "Refer every SE; refractory SE needs ICU and EEG.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESETT 2019**: three second-line drugs are equal.",
            "**EcLiPSE and ConSEPT 2019**: levetiracetam as good as phenytoin in children.",
            "**NICE 2022**: buccal midazolam in the community.",
            "**MHRA 2024**: avoid valproate in women who could become pregnant.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for status epilepticus",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lorazepam", "0.1 mg/kg IV, max 4 mg", "Repeat once at 5-10 min", "Breathing depression"],
            ["Midazolam", "10 mg IM (5 mg if 13-40 kg); buccal 0.3 mg/kg", "Single dose", "Breathing depression"],
            ["Diazepam", "0.15-0.2 mg/kg IV, max 10 mg; rectal 0.5 mg/kg", "Repeat once", "Short action; not IM"],
            ["Levetiracetam", "60 mg/kg IV, max 4.5 g, over 10 min", "Then twice daily", "Agitation; reduce in CKD"],
            ["Phenytoin", "20 mg/kg IV in saline, 50 mg/min or less", "Level 10-20 mg/L", "Hypotension, arrhythmia, purple glove"],
            ["Valproate", "40 mg/kg IV, max 3 g, over 10 min", "Then 1-2 g a day", "Liver toxicity; avoid in pregnancy"],
            ["Phenobarbitone", "15-20 mg/kg IV", "Then 1-3 mg/kg a day", "Sedation, low BP"],
            ["Magnesium sulphate", "4 g IV plus 10 g IM, then 5 g IM 4-hourly", "24 hours", "Loss of reflexes, apnoea"],
          ],
        },
        {
          heading: "ILAE 2015 time points",
          columns: ["Type of SE", "t1 (start treatment)", "t2 (lasting damage)"],
          rows: [
            ["Tonic-clonic", "5 minutes", "30 minutes"],
            ["Focal with impaired awareness", "10 minutes", "Over 60 minutes"],
            ["Absence", "10-15 minutes", "Unknown"],
          ],
        },
        {
          heading: "SE versus mimics",
          columns: ["Feature", "Epileptic SE", "Psychogenic seizure"],
          rows: [
            ["Eyes", "Open", "Tightly closed"],
            ["Movements", "Synchronous", "Asynchronous, pelvic thrust"],
            ["Recovery", "Slow, confused", "Often quick"],
            ["Lactate and prolactin", "Raised", "Normal"],
            ["EEG", "Ictal discharge", "Normal"],
          ],
        },
      ],
      remember: [
        "**5 and 30**: treat at 5 minutes, damage from 30 minutes.",
        "**Glucose first**, thiamine before dextrose.",
        "No IV? **IM midazolam 10 mg** (RAMPART).",
        "Second line: **Keppra = fosphenytoin = valproate** (ESETT).",
        "Phenytoin: **saline, slow, monitor**.",
        "Not waking? Think **NCSE** and get an EEG.",
        "Eclampsia fits: **magnesium**, not phenytoin.",
      ],
    },
  },
};

export default revision;
