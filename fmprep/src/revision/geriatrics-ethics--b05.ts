import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-sleep-elderly": {
    checked: "2026-10",
    updated: [
      "ICSD-3-TR (AASM 2023): chronic insomnia disorder = 3 nights a week for 3 months with daytime impairment.",
      "AGS Beers Criteria 2023: avoid benzodiazepines, Z-drugs, first-generation antihistamines and doxepin over 6 mg/day.",
      "European Insomnia Guideline (ESRS 2023): CBT-I first line at all ages; orexin antagonists and PR melatonin up to 3 months.",
      "NICE TA922 2023: daridorexant for chronic insomnia after CBT-I tried or unavailable; reassess at 3 months.",
      "STOPP/START version 3 (2023): BzRAs for 4 weeks or more, or in fallers, are potentially inappropriate.",
      "AASM RLS guideline 2024: iron by ferritin and TSAT, gabapentinoids first, dopamine agonists advised against (augmentation).",
      "AASM RBD guideline 2023: melatonin and clonazepam (conditional) with bedroom safety.",
      "WHO ICOPE Handbook 2nd edition 2024: sleep and well-being in person-centred primary care plans.",
    ],
    master: {
      heading: "Master revision table - Sleep problems in older adults",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Difficulty starting or keeping sleep or early waking, with **daytime impairment**, **3 nights/week for 3 months** (ICSD-3-TR 2023)."],
        ["Epidemiology", "Symptoms in up to 40-50% over 65; disorder 10-20%; women, widowed, multimorbid; LASI links poor sleep with depression and pain."],
        ["Normal ageing", "Less N3, more N1 and WASO, efficiency 80-85%, **phase advance**, less melatonin; REM preserved; need still **7-8 h**."],
        ["Causes", "3P model; pain, nocturia, orthopnoea, COPD, GERD, depression, anxiety; OSA, RLS, RBD; diuretics, steroids, beta-blockers, SSRIs, caffeine, alcohol."],
        ["Pathophysiology", "Process S (adenosine) and Process C (SCN); hyperarousal (cortisol, beta EEG); conditioned arousal; GABA-A drugs cleared slowly in elders."],
        ["Classification", "ICSD-3-TR six groups; chronic vs short-term insomnia; onset, maintenance, early-waking phenotypes; ISI 15-21 moderate, 22-28 severe."],
        ["History", "24-h schedule, naps, daytime impairment, bed-partner (snoring, apnoea, kicking, dream enactment), URGE for RLS, mood, OTC sedatives."],
        ["Examination", "BMI, neck over 40 cm, postural BP, heart failure, Parkinsonism, neuropathy, prostate, TUG, Mini-Cog, 4AT."],
        ["Investigations", "**2-week sleep diary** (efficiency under 85%), ISI, Epworth over 10, STOP-BANG 5+, ferritin/TSAT, TSH, glucose; PSG only for OSA/RBD/failure."],
        ["First line", "**CBT-I**: stimulus control, sleep restriction (minimum 5 h), cognitive therapy, relaxation; BBTI by nurse; treat cause."],
        ["Drugs (short term)", "Melatonin PR 2 mg; doxepin 3-6 mg; ramelteon 8 mg; daridorexant 25-50 mg; Z-drug only 2-4 weeks (zolpidem **5 mg**)."],
        ["Avoid", "**Benzodiazepines**, diphenhydramine/chlorpheniramine, quetiapine, amitriptyline, alcohol (Beers 2023); trazodone weak evidence."],
        ["Deprescribing", "Taper **5-10% every 2-4 weeks** (max 25% every 2 weeks); CBT-I alongside; EMPOWER brochure: 27% stopped vs 5%."],
        ["Special", "Dementia: light, routine, no antipsychotics; RBD: melatonin, safe bedroom; RLS: iron, gabapentinoid; cirrhosis: no BZD."],
        ["Programmes and law", "NPHCE, Ayushman Arogya Mandir, Tele-MANAS 14416; benzodiazepines and zolpidem Schedule H1; not prescribable by teleconsultation."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Evaluating the older adult who cannot sleep",
        steps: [
          { label: "Complaint of poor sleep", detail: "24-h history, bed-partner history, drug and OTC list" },
          { label: "Daytime impairment present?", detail: "No impairment and normal total sleep: normal ageing or phase advance - reassure", tone: "decision" },
          { label: "Screen for red flags", detail: "Suicidal depression, delirium, injurious dream enactment, sleepy driving", tone: "warn" },
          { label: "Look for causes", detail: "STOP-BANG, URGE criteria, nocturia, pain, GDS-15, culprit drugs" },
          { label: "Tests as indicated", detail: "Sleep diary 2 weeks, ISI, ferritin/TSAT, TSH, glucose; sleep study if OSA or RBD suspected" },
          { label: "Chronic insomnia disorder confirmed", detail: "3 nights/week, 3 months, daytime impairment", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for chronic insomnia in the elderly",
        steps: [
          { label: "Treat causes and remove culprit drugs", detail: "Morning diuretics, analgesia, CPAP, iron for RLS, treat depression", tone: "good" },
          { label: "CBT-I or BBTI", detail: "Stimulus control, sleep restriction (minimum 5 h), cognitive therapy, relaxation", tone: "good" },
          { label: "Short-term low-risk drug", detail: "Melatonin PR 2 mg, doxepin 3-6 mg, ramelteon 8 mg, daridorexant 25-50 mg" },
          { label: "Z-drug only if unavoidable", detail: "Zolpidem 5 mg or zopiclone 3.75 mg, 2-4 weeks; Beers avoid", tone: "decision" },
          { label: "Benzodiazepines, antihistamines, antipsychotics", detail: "Do not use for insomnia in elders; taper if already taking", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Insomnia versus its common look-alikes",
        columns: ["Feature", "Chronic insomnia", "Obstructive sleep apnoea", "Restless legs", "Advanced phase"],
        rows: [
          ["Main complaint", "Cannot sleep, tired", "Sleepy, snoring", "Cannot settle legs", "Sleepy early, wakes 3-4 am"],
          ["Daytime sleepiness", "Low (cannot nap)", "High, Epworth over 10", "Variable", "Evening only"],
          ["Key test", "Sleep diary, ISI", "STOP-BANG, sleep study", "Ferritin, TSAT", "Diary or actigraphy"],
          ["Treatment", "CBT-I", "CPAP, avoid sedatives", "Iron, gabapentinoid", "Evening bright light"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Chronic insomnia disorder**: poor sleep with daytime impairment, 3 nights a week for 3 months (ICSD-3-TR 2023).",
            "**Short-term insomnia**: same picture lasting under 3 months.",
            "Insomnia **symptoms** in up to half of over-65s; the **disorder** in about 10-20%.",
            "**Sleep need** stays 7-8 hours in older adults; ability to sustain sleep falls.",
            "**LASI** links poor sleep in Indian elders with depression, pain, multimorbidity and widowhood.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**3P model**: predisposing, precipitating and perpetuating factors; CBT-I targets perpetuating habits.",
            "**Medical**: pain, nocturia, orthopnoea, COPD, GERD, thyroid, Parkinson's disease, dementia.",
            "**Psychiatric**: depression with early waking, anxiety, bereavement, alcohol.",
            "**Drugs**: evening diuretics, steroids, beta-blockers, SSRIs, levodopa, theophylline, caffeine, nicotine.",
            "**Sleep disorders**: OSA, restless legs, REM behaviour disorder, advanced phase.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Process S** (adenosine sleep pressure) and **Process C** (SCN clock) together time sleep.",
            "**Ageing**: less N3, more N1 and awakenings, efficiency 80-85%, phase advance, less melatonin.",
            "**Hyperarousal**: raised cortisol and cortical activity; insomnia is a 24-hour arousal disorder.",
            "**GABA-A hypnotics** clear slowly and act more strongly in elders, causing ataxia and delirium.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Take a **24-hour history**: bedtime, latency, awakenings, final wake, naps, caffeine, alcohol.",
            "**Daytime impairment** is essential; without it, reassure.",
            "**Bed partner**: snoring and apnoeas (OSA), kicking (PLMD), dream enactment (RBD).",
            "**URGE** for restless legs: urge, rest worsens, gets better moving, evening worse.",
            "Elders may present with **falls, memory lapses or night wandering** instead of a sleep complaint.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Insomnia is a **clinical diagnosis**; polysomnography is not routine.",
            "**Sleep diary** for 2 weeks; sleep efficiency under 85% is abnormal.",
            "**ISI** 15-21 moderate, 22-28 severe; **Epworth** over 10 means sleepiness.",
            "**STOP-BANG** 5-8 high OSA risk; **AHI** 5 mild, 15 moderate, 30 severe.",
            "Check **ferritin and TSAT** in restless legs; TSH, glucose, creatinine as indicated.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Treat the cause**: morning diuretics, pain relief, CPAP, iron, antidepressant.",
            "**CBT-I** is first line at every age; benefit lasts after therapy stops.",
            "**Stimulus control**: bed only when sleepy, out of bed after 20 minutes awake, fixed wake time.",
            "**Sleep restriction**: time in bed equals sleep time, minimum 5 hours; extend weekly.",
            "**Sleep hygiene** alone is not enough; **BBTI** by a trained nurse suits primary care.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Short-term options: **melatonin PR 2 mg**, doxepin 3-6 mg, ramelteon 8 mg, orexin antagonists.",
            "**Z-drugs** only 2-4 weeks at lowest dose: zolpidem 5 mg, zopiclone 3.75 mg.",
            "**Avoid** benzodiazepines, sedating antihistamines, quetiapine and amitriptyline (Beers 2023).",
            "**Taper** benzodiazepines 5-10% every 2-4 weeks (max 25% every 2 weeks); never stop abruptly.",
            "Hypnotics in over-60s: **NNT about 13, NNH about 6** (Glass 2005).",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Dementia**: daylight, routine, fewer naps; melatonin ineffective; avoid antipsychotics and benzodiazepines.",
            "**RBD**: safe bedroom, melatonin 3-12 mg; warns of future Parkinson's or Lewy body dementia.",
            "**CKD**: restless legs common; reduce gabapentin and pregabalin doses.",
            "**Cirrhosis, COPD, OSA**: avoid benzodiazepines; risk of encephalopathy or respiratory depression.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Hypnotics cause **falls, hip fracture, crashes, delirium** and dependence.",
            "**Complex sleep behaviours** on Z-drugs: stop permanently (FDA boxed warning 2019).",
            "**Opioid plus benzodiazepine**: risk of respiratory depression and death (FDA 2016).",
            "Red flags: **suicidal depression**, sleepy driving, injurious dream enactment, withdrawal seizures, delirium.",
          ],
        },
        {
          title: "Referral, follow-up and latest updates",
          points: [
            "Review **every 2-4 weeks** during CBT-I or taper with diary and ISI.",
            "Refer to **sleep physician** for OSA or RBD; **psychiatry** for dependence or suicidality.",
            "**ESRS 2023**: orexin antagonists and PR melatonin up to 3 months; BzRAs up to 4 weeks.",
            "**AASM 2024 RLS**: iron first, gabapentinoids preferred, dopamine agonists advised against.",
            "**India**: benzodiazepines and zolpidem are **Schedule H1**; not prescribable by teleconsultation.",
          ],
        },
      ],
      tables: [
        {
          heading: "Sleep drugs in older adults",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Melatonin prolonged-release", "2 mg oral, 1-2 h before bed", "Up to 13 weeks (55 and over)", "Headache; modest effect"],
            ["Low-dose doxepin", "3-6 mg oral at bedtime", "Short-term", "Above 6 mg anticholinergic; avoid in glaucoma, retention"],
            ["Ramelteon", "8 mg oral at bedtime", "Short-term", "Dizziness; avoid with fluvoxamine"],
            ["Daridorexant", "25-50 mg oral at bedtime", "Reassess at 3 months", "Somnolence; not in narcolepsy; max 25 mg moderate liver disease"],
            ["Zolpidem IR", "5 mg oral at bedtime", "2-4 weeks only", "Beers avoid; falls, delirium, complex sleep behaviours"],
            ["Zopiclone", "3.75 mg oral at bedtime", "2-4 weeks only", "Beers avoid; metallic taste, next-day impairment"],
            ["Trazodone (off-label)", "25-50 mg oral at night", "Review at 4 weeks", "Orthostatic hypotension, priapism; weak evidence"],
            ["Pregabalin (RLS)", "50-75 mg oral 1-2 h before bed", "Long-term with review", "Dizziness, oedema, falls; reduce in CKD"],
            ["Benzodiazepines", "Do not start", "Taper 5-10% every 2-4 weeks (max 25% every 2 weeks)", "Falls, fracture, dependence, withdrawal seizures"],
          ],
        },
        {
          heading: "Differential diagnosis of poor sleep in the elderly",
          columns: ["Condition", "Clue", "Test", "Action"],
          rows: [
            ["Normal ageing", "No daytime impairment", "None", "Reassure"],
            ["Chronic insomnia", "Tired but cannot sleep", "Diary, ISI", "CBT-I"],
            ["OSA", "Snoring, apnoeas, sleepiness", "STOP-BANG, sleep study", "CPAP"],
            ["Restless legs", "Urge to move, evening", "Ferritin, TSAT", "Iron, gabapentinoid"],
            ["Advanced phase", "Early sleep, early waking", "Diary", "Evening bright light"],
            ["Depression", "Early waking, low mood", "GDS-15", "Antidepressant plus CBT-I"],
            ["RBD", "Dream enactment", "Video-PSG", "Melatonin, safe bedroom"],
            ["Delirium", "Acute night confusion", "4AT", "Find cause, no hypnotic"],
          ],
        },
        {
          heading: "Assessment tools and cut-offs",
          columns: ["Tool", "Measures", "Cut-off", "Meaning"],
          rows: [
            ["Sleep diary", "Sleep efficiency", "Under 85%", "Abnormal sleep"],
            ["Insomnia Severity Index", "Insomnia severity 0-28", "15-21 / 22-28", "Moderate / severe"],
            ["Epworth Sleepiness Scale", "Daytime sleepiness 0-24", "Over 10", "Excessive sleepiness"],
            ["STOP-BANG", "OSA risk 0-8", "5-8", "High risk"],
            ["AHI", "Events per hour", "5 / 15 / 30", "Mild / moderate / severe OSA"],
            ["Ferritin", "Iron stores in RLS", "75 ng/mL or less", "Give iron"],
          ],
        },
      ],
      remember: [
        "**Sleep need does not fall with age**; the ability to sustain sleep does.",
        "Ageing: **less N3, more WASO, phase advance**, REM preserved.",
        "**3 nights, 3 months, daytime impairment** = chronic insomnia disorder.",
        "**CBT-I before pills**, at every age.",
        "**NNT 13, NNH 6** for hypnotics in the over-60s.",
        "Taper benzodiazepines **5-10% every 2-4 weeks** (max 25% every 2 weeks).",
        "**RLS: ferritin first**; dopamine agonists cause augmentation.",
        "Causes mnemonic **PILLS AND PAIN**: prostate, ill mood, legs, lungs, snoring, alcohol, naps, drugs, pain, anxiety, ill-timed clock, neuro.",
      ],
    },
  },
};

export default revision;
