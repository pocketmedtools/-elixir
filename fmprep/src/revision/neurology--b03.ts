import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-migraine": {
    checked: "2026-10",
    updated: [
      "AHS Position Statement 2024: CGRP-targeting therapies accepted as a first-line preventive option",
      "ACP clinical guideline 2025: NSAID or paracetamol, then triptan, then gepant or lasmiditan for acute episodic migraine",
      "NICE TA906/TA919 (2023) rimegepant and TA973 (2024) atogepant added to the treatment ladder",
      "MHRA 2024: topiramate pregnancy prevention programme and stricter valproate rules reflected",
      "IHS global practice recommendations 2024: stepped, resource-adapted acute and preventive treatment",
      "EHF 2022/2023: CGRP antibodies assessed at 3 months, pause considered after 12-18 months",
    ],
    master: {
      heading: "Migraine - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Primary headache, recurrent 4-72 h unilateral pulsating attacks with nausea or photo/phonophobia, with or without aura (ICHD-3)"],
        ["Epidemiology", "1.1 billion worldwide, 2nd cause of disability (GBD 2019); India 25.2% 1-year prevalence (Karnataka 2015); F:M 3:1"],
        ["Pathophysiology", "Hypothalamic premonitory phase; aura = cortical spreading depression; trigeminovascular CGRP release; central sensitisation"],
        ["Classification", "Without aura (5 attacks), with aura (2 attacks, spread 5 min or more, 5-60 min), chronic (15/8 days), complications"],
        ["History", "4 phases, diary of headache and drug days, MIDAS, triggers, SNNOOP10 red flags"],
        ["Examination", "Normal; BP, BMI, fundus, focal signs, temporal arteries over 50"],
        ["Differential", "Tension-type, cluster, MOH, TIA, occipital epilepsy, SAH, IIH, GCA, sinusitis"],
        ["Investigations", "None if typical; MRI for red flags or atypical aura; ESR/CRP over 50; ECG and pregnancy test before preventives"],
        ["Acute treatment", "NSAID or paracetamol plus metoclopramide; triptan at onset of pain; sumatriptan plus naproxen; gepant or lasmiditan; no opioids"],
        ["Emergency", "IV fluids, metoclopramide/prochlorperazine, ketorolac, SC sumatriptan, dexamethasone; valproate, magnesium, DHE, nerve block"],
        ["Prophylaxis", "4 or more days a month; propranolol, amitriptyline, topiramate, flunarizine, candesartan; then CGRP antibodies, gepants, botulinum toxin"],
        ["Women", "Mini-prophylaxis for menstrual migraine; no combined pill with aura (MEC 4); pregnancy paracetamol, avoid valproate/topiramate"],
        ["MOH", "Analgesic 15 or more / triptan or opioid 10 or more days; withdraw and start preventive together"],
        ["Updates", "AHS 2024 CGRP first line; ACP 2025 acute ladder; NICE gepant TAs; MHRA 2024 topiramate and valproate"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing migraine in the OPD",
        steps: [
          { label: "Recurrent headache - take history and diary", detail: "Headache days, drug days, aura, triggers" },
          { label: "Any SNNOOP10 red flag?", detail: "Thunderclap, fever, over 50, papilloedema, focal sign, pregnancy", tone: "decision" },
          { label: "Yes - investigate as secondary headache", detail: "CT/MRI, ESR/CRP, LP as indicated", tone: "warn" },
          { label: "No - apply ICHD-3 criteria", detail: "5 attacks 4-72 h, or 2 attacks with spreading 5-60 min aura" },
          { label: "Check drug days", detail: "Analgesic 15 or more / triptan 10 or more days a month means MOH", tone: "decision" },
          { label: "Diagnose migraine; score MIDAS; plan acute and preventive care", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Acute treatment ladder (stratified care)",
        caption: "Start at the step matching attack severity; limit acute drugs to 2-3 days a week",
        steps: [
          { label: "NSAID or paracetamol plus antiemetic", detail: "Ibuprofen 400-600 mg, aspirin 900 mg, paracetamol 1 g + metoclopramide 10 mg" },
          { label: "Oral triptan at onset of pain", detail: "Sumatriptan 50-100 mg or rizatriptan 10 mg; try a second triptan" },
          { label: "Triptan plus NSAID, or non-oral triptan", detail: "Sumatriptan + naproxen 500 mg; SC 6 mg or nasal 20 mg if vomiting" },
          { label: "Gepant or ditan", detail: "Rimegepant 75 mg, ubrogepant 50-100 mg, lasmiditan 50-200 mg", tone: "decision" },
          { label: "Emergency parenteral therapy", detail: "IV metoclopramide/prochlorperazine, ketorolac, dexamethasone; no opioids", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing a preventive by comorbidity",
        root: "Migraine on 4 or more days a month",
        arms: [
          { label: "Hypertension or anxiety", steps: ["Propranolol 40-160 mg", "Candesartan 16 mg"] },
          { label: "Insomnia or depression", steps: ["Amitriptyline 10-75 mg at night", "Venlafaxine 75-150 mg"] },
          { label: "Obesity or epilepsy", steps: ["Topiramate 50 mg twice daily", "Contraception needed"] },
          { label: "Pregnancy planned", tone: "warn", steps: ["Propranolol or low-dose amitriptyline", "No valproate, topiramate, candesartan, CGRP drugs"] },
          { label: "Failed 2-3 oral drugs or chronic migraine", tone: "good", steps: ["CGRP antibody or atogepant", "Botulinum toxin 155 U every 12 weeks"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Migraine** is a primary headache with recurrent 4-72 hour attacks.",
            "Pain is usually unilateral and pulsating, with **nausea, photophobia and phonophobia**.",
            "About one-third of patients have **aura**.",
            "**25.2% of Indian adults** have migraine in a year (Karnataka survey 2015).",
            "Migraine is the **second leading cause of disability** worldwide.",
            "Women are affected **three times more** than men; peak 25-45 years.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The **hypothalamus** causes premonitory yawning and craving before pain.",
            "**Aura is cortical spreading depression** moving at 3-5 mm a minute.",
            "Trigeminal nerves release **CGRP**, causing neurogenic inflammation.",
            "**Central sensitisation** causes allodynia; triptans then work less well.",
            "**Triptans** act on 5-HT1B/1D receptors; gepants block the CGRP receptor.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Without aura**: 5 or more attacks, 2 of 4 pain features, 1 of 2 associations.",
            "**With aura**: 2 or more attacks; aura spreads over 5 minutes, each lasts **5-60 minutes**.",
            "**Chronic migraine**: 15 or more headache days a month for over 3 months.",
            "**Status migrainosus**: a debilitating attack lasting over 72 hours.",
            "Hemiplegic and brainstem aura are rare and need imaging first.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Four phases: **premonitory, aura, headache, postdrome**.",
            "Patient lies still in a **dark quiet room**; activity worsens pain.",
            "Children have shorter, often bilateral attacks with abdominal pain.",
            "Keep a **diary** of headache days and painkiller days.",
            "**Examination is normal**; always check BP and fundus.",
            "Aura **spreads slowly**; TIA is sudden and maximal at onset.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Typical migraine with normal examination needs **no investigation**.",
            "**MRI** for red flags or atypical aura (motor, brainstem, over 60 minutes).",
            "Over 50 with new headache: same-day **ESR and CRP**.",
            "Before preventives: BP, ECG if at risk, and a **pregnancy test**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Advise regular sleep, meals, fluids, limited caffeine and **aerobic exercise**.",
            "Acute: **NSAID or paracetamol plus metoclopramide** at the first sign of pain.",
            "Next: a **triptan at onset of pain**, not during aura.",
            "**Sumatriptan plus naproxen** works better than either alone.",
            "Use SC or nasal triptan if vomiting starts early.",
            "**Never use opioids** or codeine for routine migraine.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Offer prevention at **4 or more headache days a month**.",
            "First line: **propranolol, amitriptyline, topiramate, flunarizine or candesartan**.",
            "Judge at **8-12 weeks**; aim for 50% fewer migraine days.",
            "Then **CGRP antibodies**, atogepant or rimegepant; AHS 2024 allows them first line.",
            "**Botulinum toxin 155 units** every 12 weeks for chronic migraine.",
            "Gepants or lasmiditan when triptans fail or are contraindicated.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **status migrainosus**, dehydration or a first atypical attack.",
            "Give IV fluids, **metoclopramide or prochlorperazine** and ketorolac.",
            "**Dexamethasone 10-24 mg IV** reduces recurrence after discharge.",
            "Refractory: IV valproate, magnesium, DHE or **occipital nerve block**.",
            "**Avoid IV opioids**; they cause revisits and medication overuse.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Menstrual migraine: **frovatriptan or naproxen mini-prophylaxis** for 5-6 days.",
            "Aura plus combined pill is **MEC 4**; use progestogen-only or IUD.",
            "Pregnancy: **paracetamol and metoclopramide**; sumatriptan if needed; no NSAIDs after 20 weeks.",
            "Avoid **valproate and topiramate** in women who may become pregnant.",
            "Children: ibuprofen 10 mg/kg; **no aspirin under 16 years**.",
            "Lactation: paracetamol, ibuprofen and sumatriptan are safe.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Medication overuse headache**: analgesics 15 or more, triptans or opioids 10 or more days a month.",
            "Treat MOH by **stopping the overused drug** and starting a preventive together.",
            "Aura **doubles ischaemic stroke risk**, more with smoking and oestrogen.",
            "Red flags: **thunderclap**, fever, papilloedema, focal signs, new headache over 50.",
            "Refer after **2-3 failed preventives** or for chronic migraine.",
          ],
        },
      ],
      tables: [
        {
          heading: "Migraine drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ibuprofen / naproxen", "400-600 mg / 500 mg orally", "At onset; under 15 days a month", "GI bleed; avoid after 20 weeks of pregnancy"],
            ["Paracetamol + metoclopramide", "1 g + 10 mg orally", "At onset", "Dystonia with metoclopramide; safe in pregnancy"],
            ["Sumatriptan", "50-100 mg oral, 6 mg SC, 20 mg nasal", "Repeat after 2 h; under 10 days a month", "Contraindicated in CAD, stroke, uncontrolled HTN"],
            ["Rimegepant", "75 mg ODT", "Max 75 mg a day; alternate days for prevention", "Nausea; no vasoconstriction; avoid in pregnancy"],
            ["Propranolol", "40-160 mg a day orally", "Review at 8-12 weeks; 6-12 months", "Avoid in asthma, heart block"],
            ["Amitriptyline", "10-75 mg at night", "Titrate every 1-2 weeks", "Sedation, weight gain, dry mouth"],
            ["Topiramate", "25 mg to 50 mg twice daily", "Increase 25 mg weekly", "Paraesthesia, stones, teratogenic"],
            ["Flunarizine", "5-10 mg at night", "About 6 months", "Weight gain, depression, parkinsonism"],
            ["Erenumab / fremanezumab", "70-140 mg / 225 mg SC monthly", "Assess at 3 months", "Constipation, hypertension (erenumab); cost"],
          ],
        },
        {
          heading: "Migraine versus look-alikes",
          columns: ["Condition", "Key feature", "Test"],
          rows: [
            ["Migraine", "Unilateral, pulsating, 4-72 h, lies still", "Clinical"],
            ["Tension-type", "Bilateral, pressing, no nausea", "Clinical"],
            ["Cluster", "Orbital, 15-180 min, autonomic, restless", "Clinical"],
            ["TIA", "Sudden, negative, maximal at onset", "MRI DWI"],
            ["SAH", "Thunderclap within 1 minute", "CT, then LP"],
            ["IIH", "Papilloedema, obese young woman", "MRI/MRV, LP pressure"],
          ],
        },
        {
          heading: "ICHD-3 migraine criteria",
          columns: ["Type", "Attacks needed", "Key criteria"],
          rows: [
            ["Without aura", "5 or more", "4-72 h; 2 of 4 pain features; 1 of 2 associations"],
            ["With aura", "2 or more", "Spread over 5 min or more; each symptom 5-60 min"],
            ["Chronic", "15 or more days a month", "Over 3 months; 8 days with migraine features"],
            ["MOH", "15 or more days a month", "Analgesic 15 or more, triptan or opioid 10 or more days"],
          ],
        },
      ],
      remember: [
        "**POUND**: Pulsatile, One day, Unilateral, Nausea, Disabling.",
        "Aura spreads and is positive; **TIA is sudden and negative**.",
        "**Treat early**, before allodynia sets in.",
        "Triptan at headache onset, **not during aura**; try two triptans.",
        "**MOH rule 15 and 10** days a month.",
        "**Aura plus combined pill = MEC 4**.",
        "Emergency: metoclopramide, ketorolac, dexamethasone - **never opioids**.",
        "No valproate or topiramate in a woman who may become pregnant.",
      ],
    },
  },
};

export default revision;
