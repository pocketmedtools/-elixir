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
};

export default revision;
