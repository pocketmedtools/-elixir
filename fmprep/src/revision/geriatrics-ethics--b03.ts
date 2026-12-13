import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-cancer-pain-opioids": {
    checked: "2026-10",
    updated: [
      "ASCO opioid guideline 2023: IR opioid at lowest dose for opioid-naive, routine laxative, methadone by experts, consider naloxone co-prescription",
      "NCCN Adult Cancer Pain 2025: universal screening, 4 As monitoring, rotation for adverse effects, safe storage and disposal",
      "WHO cancer pain guideline 2018: ladder is an educational guide; low-dose strong opioid may be started directly for moderate-severe pain",
      "CDC opioid guideline 2022: explicitly excludes cancer, palliative and end-of-life pain",
      "AGS Beers 2023: avoid opioid with benzodiazepine or gabapentinoid; tramadol caution for hyponatraemia",
      "NLEM 2022 lists oral, SR and injectable morphine; NDPS Amendment Act 2014 and Rules 2015 remain the legal basis",
    ],
    master: {
      heading: "Master revision table - Opioids in palliative care",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Opioids are the mainstay for **moderate-severe cancer and palliative pain**; oral IR morphine titrated **by the clock** with a **rescue of 1/6 of the 24-h dose**; pain is **total pain** (physical, psychological, social, spiritual)."],
        ["Burden", "Pain in **55% during treatment, 66% in advanced cancer**; India about **14.6 lakh new cancers (2022)**; only **1-4%** in need get palliative care; morphine use among the lowest in the world."],
        ["Pharmacology", "Mu receptor (Gi/o): opens K+, closes Ca2+, less transmitter in dorsal horn; descending inhibition. **M3G (neuroexcitatory) and M6G (analgesic) accumulate in renal failure**. No tolerance to **constipation and miosis**."],
        ["Classification", "Somatic, visceral, neuropathic, mixed; background vs **breakthrough** (incident, spontaneous, end-of-dose); NRS **mild 1-3, moderate 4-6, severe 7-10**; WHO 3-step ladder (2018: a guide, not a rule)."],
        ["History and exam", "SOCRATES for each pain; what is actually taken; bowels, nausea, drowsiness, jerks; fears; total pain. Exam: pupils, **RR and sedation**, myoclonus, spinal tenderness and neurology, bladder, faecal loading."],
        ["Investigations", "Creatinine/eGFR (**under 30 avoid morphine, codeine, tramadol**), corrected calcium, LFT, sodium; X-ray painful bone; **whole-spine MRI within 24 h** if cord compression; ECG before methadone."],
        ["Starting morphine", "**IR morphine 5 mg 4-hourly** (2.5 mg elderly/frail/eGFR 30-60) + **same dose hourly PRN**; double dose at bedtime; laxative and antiemetic from day one."],
        ["Titration", "Every 24 h: **(regular + rescue) / 6 = new 4-hourly dose**; raise 30-50%; more than 3-4 rescues a day means raise the regular dose; when stable, **SR 12-hourly** at half the 24-h dose."],
        ["Adjuvants", "Paracetamol 1 g QID (3 g if frail); NSAID + PPI for bone; **8 Gy single fraction RT**; amitriptyline 10-25 mg or gabapentin/pregabalin for neuropathic; dexamethasone 4-8 mg for compression."],
        ["Switching and parenteral", "Oral:SC **2:1**, oral:IV **3:1**, tramadol:morphine 10:1, morphine:oxycodone 1.5-2:1, **25 mcg/h fentanyl = 60-90 mg oral morphine/day**; reduce 25-50% on rotation."],
        ["Toxicity", "Neurotoxicity (myoclonus, delirium): reduce, hydrate, rotate to fentanyl. **RR under 8 and unrousable: naloxone 400 mcg in 10 mL, 20-40 mcg IV every 2 min**; watch for re-narcotisation."],
        ["Special groups", "Renal: **fentanyl or buprenorphine**; liver: lower dose, longer interval; elderly: start low, no pethidine; children: no codeine or tramadol under 12; SUD: one prescriber, small supplies."],
        ["NDPS law", "**NDPS Amendment Act 2014**: Essential Narcotic Drugs, uniform central rule; **Rules 2015**: RMI recognised by State Drug Controller, trained medical practitioner, registers and returns."],
        ["Exam traps", "Morphine **SOS only** is wrong; **no laxative** is wrong; **fentanyl patch in opioid-naive** is dangerous; tolerance vs dependence vs addiction vs pseudo-addiction."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Oral morphine titration in an opioid-naive patient",
        caption: "The sequence examiners expect, from assessment to stable SR dose.",
        steps: [
          { label: "Assess pain, type, red flags, eGFR", detail: "NRS 4 or more; exclude cord compression, fracture, obstruction", tone: "decision" },
          { label: "Start IR morphine 4-hourly", detail: "5 mg (2.5 mg if elderly, frail or eGFR 30-60); avoid if eGFR under 30" },
          { label: "Rescue: same dose hourly as needed", detail: "Rescue = 1/6 of the 24-hour dose" },
          { label: "Co-prescribe laxative and antiemetic", detail: "Senna + lactulose; haloperidol 0.5-1.5 mg at night for 1 week", tone: "warn" },
          { label: "Every 24 h recalculate", detail: "(Regular + rescue) / 6 = new 4-hourly dose; increase 30-50%" },
          { label: "Stable 2-3 days: switch to SR 12-hourly", detail: "Half the 24-h dose every 12 h; keep IR rescue", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "WHO analgesic ladder (2018: a guide, not a rule)",
        caption: "Adjuvants at every step; low-dose morphine can replace step 2.",
        steps: [
          { label: "Step 1: non-opioid +/- adjuvant", detail: "Paracetamol 1 g QID; ibuprofen 400 mg TDS with PPI" },
          { label: "Step 2: weak opioid or low-dose morphine", detail: "Tramadol 50-100 mg 6-hourly (max 400 mg) or IR morphine 2.5-5 mg 4-hourly" },
          { label: "Step 3: strong opioid", detail: "Morphine titrated; oxycodone; fentanyl patch only once stable", tone: "good" },
          { label: "Step 4: interventions", detail: "Nerve blocks, intrathecal pump, vertebroplasty, palliative RT", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "Choosing the opioid by organ function",
        columns: ["Situation", "Prefer", "Avoid", "Why"],
        rows: [
          ["eGFR under 30", "Fentanyl, buprenorphine", "Morphine, codeine, tramadol, pethidine", "Renal metabolites cause neurotoxicity"],
          ["Liver failure", "Low-dose morphine, longer interval", "Methadone, high-dose oxycodone", "Clearance falls, bioavailability rises"],
          ["Cannot swallow", "SC morphine (half oral dose), fentanyl patch if stable", "Oral SR tablets", "Route lost"],
          ["Opioid-naive", "IR oral morphine", "Fentanyl patch, SR morphine to start", "Titration needs short-acting drug"],
          ["Elderly / frail", "IR morphine 2.5 mg, oxycodone", "Pethidine, opioid + benzodiazepine", "Delirium, falls, respiratory depression"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Opioids** are the mainstay for moderate to severe cancer and palliative pain.",
            "Pain is present in **66%** of advanced cancer; about 38% rate it moderate to severe.",
            "Cancer pain is **total pain**: physical, psychological, social and spiritual.",
            "With WHO principles, **70-90%** of patients get relief with oral drugs.",
            "In India only an estimated **1-4%** of those in need receive palliative care.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Mu receptors** reduce transmitter release in the dorsal horn and boost descending inhibition.",
            "**Pain antagonises respiratory depression**, so titrated morphine rarely depresses breathing.",
            "No tolerance to **constipation and miosis**; tolerance to nausea and sedation within days.",
            "Morphine metabolites **M3G and M6G** accumulate in renal failure, causing myoclonus and delirium.",
            "**Codeine** needs CYP2D6 to work; tramadol adds serotonin and noradrenaline reuptake block.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Pain types: **somatic, visceral, neuropathic** and mixed.",
            "**Breakthrough pain**: incident, spontaneous, or end-of-dose failure.",
            "NRS **mild 1-3, moderate 4-6, severe 7-10**; PAINAD in advanced dementia.",
            "**WHO principles**: by mouth, by clock, by ladder, for the individual, attention to detail.",
            "WHO 2018: the ladder is a guide; **low-dose morphine** may skip step 2.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Take a **SOCRATES** history for each pain; most patients have 2-3 pains.",
            "Ask what is **actually taken**; PRN-only use guarantees poor control.",
            "Ask every visit about **bowels, nausea, drowsiness, jerks and confusion**.",
            "Elderly or demented patients show pain as **agitation, guarding or refusal to move**.",
            "**Pinpoint pupils alone** are expected; with slow breathing and drowsiness they mean excess.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Pain is assessed by **history and scale**, not by a test.",
            "Check **eGFR**: under 30 means avoid morphine, codeine and tramadol.",
            "Check **corrected calcium** with confusion, constipation or worsening bone pain.",
            "**Whole-spine MRI within 24 hours** for suspected cord compression.",
            "**ECG for QTc** before methadone.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**IR morphine 5 mg every 4 hours**; 2.5 mg if elderly, frail or eGFR 30-60.",
            "**Rescue** the same dose hourly as needed; rescue is one-sixth of the 24-hour dose.",
            "Every 24 hours, **total divided by 6** gives the new 4-hourly dose.",
            "Once stable, switch to **SR morphine 12-hourly** at half the daily dose.",
            "Always add **senna plus lactulose**, and haloperidol at night for the first week.",
            "Add **amitriptyline or gabapentin** for neuropathic pain; dexamethasone for compression.",
            "Bone pain: **8 Gy single-fraction** radiotherapy plus NSAID.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Cannot swallow: **SC morphine at half** the oral daily dose.",
            "Switching opioids: calculate the equivalent, then **reduce by 25-50%**.",
            "**Fentanyl 25 mcg/h** equals about 60-90 mg oral morphine a day; never for opioid-naive.",
            "**Neurotoxicity**: reduce dose, hydrate, rotate to fentanyl.",
            "RR under 8 and unrousable: **naloxone 20-40 mcg IV every 2 minutes**, diluted.",
            "Refractory constipation: **methylnaltrexone** SC on alternate days, unless obstructed.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Renal failure**: fentanyl or buprenorphine.",
            "**Elderly**: start low, go slow, avoid pethidine and opioid plus benzodiazepine.",
            "**Children**: morphine 200-400 mcg/kg 4-hourly; no codeine or tramadol under 12.",
            "**Substance use history**: still treat; one prescriber, small supplies, safe storage.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**New back pain** in cancer is cord compression until MRI says otherwise.",
            "Constipation affects up to **90%** on regular opioids.",
            "**Myoclonus and hallucinations** signal neurotoxicity; check renal function and calcium.",
            "Properly titrated opioids **do not shorten life**; double effect covers intent to relieve.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NDPS Amendment Act 2014**: Essential Narcotic Drugs under uniform central regulation.",
            "**NDPS Rules 2015**: Recognised Medical Institution with a trained medical practitioner.",
            "**ASCO 2023**: IR opioid to start, routine laxative, consider naloxone.",
            "**CDC 2022** dose limits do not apply to cancer or palliative pain.",
            "**NLEM 2022** lists oral, SR and injectable morphine.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for palliative pain",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["IR morphine", "5 mg oral 4-hourly + same dose hourly PRN", "Recalculate every 24 h", "Constipation, nausea, sedation; avoid eGFR under 30"],
            ["SR morphine", "Half the 24-h dose oral 12-hourly", "Once stable 2-3 days", "Not for titration; do not crush"],
            ["SC morphine", "Half the oral 24-h dose", "Syringe driver or 4-hourly boluses", "Use when unable to swallow"],
            ["Tramadol", "50-100 mg oral 6-hourly", "Max 400 mg/day", "Seizures, serotonin syndrome, hyponatraemia"],
            ["Fentanyl patch", "12-25 mcg/h", "Change every 72 h", "Never opioid-naive; safe in renal failure"],
            ["Naloxone", "20-40 mcg IV every 2 min (diluted)", "Lasts 30-90 min", "Full bolus causes pain crisis"],
            ["Senna + lactulose", "15 mg at night + 15 mL twice daily", "As long as opioid continues", "Avoid in obstruction"],
          ],
        },
        {
          heading: "Pain type and the drug it needs",
          columns: ["Pain type", "Clue", "Add to opioid"],
          rows: [
            ["Bone", "Localised, tender, worse on movement", "NSAID, 8 Gy RT, bisphosphonate"],
            ["Neuropathic", "Burning, shooting, allodynia", "Amitriptyline, gabapentin or pregabalin"],
            ["Nerve compression / capsule", "Root or liver pain", "Dexamethasone 4-8 mg morning"],
            ["Colic", "Cramping with obstruction", "Hyoscine butylbromide SC"],
            ["Incident", "Predictable with movement", "Rescue 20-30 min before activity"],
          ],
        },
        {
          heading: "Conversion ratios",
          columns: ["From", "To", "Ratio"],
          rows: [
            ["Oral morphine", "SC morphine", "2:1"],
            ["Oral morphine", "IV morphine", "3:1"],
            ["Oral tramadol", "Oral morphine", "10:1"],
            ["Oral morphine", "Oral oxycodone", "1.5:1 to 2:1"],
            ["Oral morphine 60-90 mg/day", "Fentanyl patch", "25 mcg/h"],
          ],
        },
      ],
      remember: [
        "**By mouth, by clock, by ladder, for the individual, attention to detail.**",
        "**Rescue = 1/6** of the 24-hour dose; **new dose = total / 6**.",
        "**Opioid without laxative is a prescribing error.**",
        "**2:1 oral to SC, 3:1 oral to IV**; cut 25-50% when switching.",
        "**No patch for the naive.**",
        "**Kidneys fail, fentanyl prevails.**",
        "**NDPS 2014: END, RMI, one licence, trained doctor.**",
      ],
    },
  },

};

export default revision;
