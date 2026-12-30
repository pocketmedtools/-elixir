import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-neuropathic-pain": {
    checked: "2026-10",
    updated: [
      "NeuPSIG revised recommendations, Lancet Neurology 2025: TCAs, SNRIs, gabapentinoids first line; topical lidocaine and capsaicin 8% second line; botulinum toxin A and opioids (including tramadol) third line.",
      "ADA Standards of Care 2025: gabapentinoids, SNRIs, TCAs and sodium-channel blockers as initial PDPN drugs; capsaicin 8% patch approved for PDPN of feet.",
      "OPTION-DM (Lancet 2022): combination of two first-line classes for partial responders.",
      "AGS Beers Criteria 2023: avoid amitriptyline in older adults; avoid gabapentinoid plus opioid.",
      "ACIP 2022 recombinant zoster vaccine for immunocompromised adults 19 or older; RZV marketed in India 2023.",
    ],
    master: {
      heading: "Master revision table - neuropathic pain",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Pain caused by a lesion or disease of the somatosensory nervous system** (IASP 2011); peripheral or central"],
        ["Burden", "**7-10%** of population; PDPN in about **1 in 5 diabetics**; India **101 million diabetics** (ICMR-INDIAB 2023), neuropathy **26.1%** (CURES)"],
        ["Causes", "Diabetes, **zoster (PHN)**, radiculopathy, leprosy, B12, alcohol, INH, chemotherapy, HIV, stroke, cord injury, MS"],
        ["Mechanism", "**Nav1.7/1.8** ectopic firing, **TRPV1**, NMDA **wind-up**, **alpha-2-delta** up-regulation, loss of **descending inhibition**"],
        ["Features", "Burning, shooting, electric; **allodynia**, hyperalgesia; sensory loss in the **same territory**"],
        ["Screening", "**DN4 4 or more of 10**; LANSS 12 or more; painDETECT 19 or more; NeuPSIG possible/probable/definite"],
        ["Investigations", "HbA1c, **B12**, TSH, eGFR, LFT; NCS if atypical; **skin biopsy** for small fibre; ECG before TCA"],
        ["First line", "**Pregabalin** 75-300 mg bd, **gabapentin** 1800-3600 mg/day, **duloxetine** 60 mg, **amitriptyline** 10-75 mg nocte"],
        ["Partial response", "**Add** a second first-line class (OPTION-DM 2022), do not switch"],
        ["Second line", "**Lidocaine 5% plaster** 12 h on/off; **capsaicin 8% patch** every 3 months"],
        ["Third line", "Tramadol, strong opioids, **botulinum toxin A**; refractory = pain clinic, **10 kHz SCS**"],
        ["Special groups", "Elderly: avoid amitriptyline; CKD: reduce gabapentinoids, **no duloxetine if CrCl under 30**; TN = **carbamazepine**"],
        ["Prevention", "**RZV 2 doses** at 50 or older; diabetes control; **pyridoxine with INH**; annual foot screen (NP-NCD)"],
        ["Latest updates", "**NeuPSIG 2025** (opioids to third line), **ADA 2025**, OPTION-DM, suzetrigine (Nav1.8) approved for acute pain 2025"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Is this neuropathic pain?",
        steps: [
          { label: "History of a nerve lesion or disease", detail: "Diabetes, zoster, disc, stroke, leprosy", tone: "neutral" },
          { label: "Pain in a neuroanatomical distribution", detail: "Dermatome, nerve, glove-and-stocking", tone: "decision" },
          { label: "DN4 screen", detail: "4 or more of 10 = likely neuropathic", tone: "decision" },
          { label: "Sensory signs in the same area", detail: "Allodynia, pinprick loss = probable", tone: "neutral" },
          { label: "Confirmatory test", detail: "NCS, MRI, skin biopsy = definite", tone: "good" },
          { label: "Exclude red flags", detail: "Progressive weakness, cauda equina, vasculitis", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Drug ladder for neuropathic pain (NeuPSIG 2025)",
        steps: [
          { label: "Treat cause and non-drug care", detail: "Glucose control, B12, foot care, sleep, CBT", tone: "neutral" },
          { label: "First line: gabapentinoid, SNRI or TCA", detail: "Pregabalin 75-300 mg bd; duloxetine 60 mg; amitriptyline 10-75 mg", tone: "good" },
          { label: "Partial response: combine two classes", detail: "OPTION-DM 2022", tone: "decision" },
          { label: "Second line: topical agents", detail: "Lidocaine 5% plaster; capsaicin 8% patch 3-monthly", tone: "neutral" },
          { label: "Third line: tramadol, opioids, botulinum toxin A", detail: "Short term, monitored", tone: "warn" },
          { label: "Pain clinic", detail: "Blocks, spinal cord stimulation", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "PDPN versus PHN versus trigeminal neuralgia",
        columns: ["Feature", "PDPN", "PHN", "Trigeminal neuralgia"],
        rows: [
          ["Distribution", "Symmetrical feet", "One dermatome", "V2/V3 face"],
          ["Pain", "Continuous burning, nocturnal", "Burning with allodynia", "Seconds-long electric shocks"],
          ["Clue", "Long-standing diabetes", "Old zoster scar", "Trigger zones"],
          ["First drug", "Gabapentinoid, duloxetine, TCA", "Lidocaine plaster or gabapentinoid", "Carbamazepine"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Neuropathic pain**: pain from a lesion or disease of the somatosensory nervous system (IASP).",
            "Affects **7-10%** of adults; **PDPN** in about one in five diabetics.",
            "**PHN** is pain lasting **90 days or more** after zoster rash.",
            "India: **101 million** diabetics (ICMR-INDIAB 2023); neuropathy in **26%** (CURES).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Peripheral**: diabetes, zoster, disc disease, leprosy, B12 deficiency, alcohol, isoniazid, chemotherapy, HIV.",
            "**Central**: stroke (thalamic), spinal cord injury, multiple sclerosis.",
            "**PHN risk**: age over 50, severe acute pain, ophthalmic zoster, immunosuppression.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Sodium channels** (Nav1.7, 1.8) fire ectopically; blocked by lidocaine, carbamazepine, TCAs.",
            "**Alpha-2-delta** calcium channel subunit up-regulated; target of gabapentin and pregabalin.",
            "**NMDA wind-up** causes central sensitisation and allodynia.",
            "**Descending inhibition** lost; SNRIs and TCAs restore it, independent of mood.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Burning, shooting, electric** pain with numbness in the same area.",
            "**Allodynia**: pain from light touch; **hyperalgesia**: excess pain to pinprick.",
            "**DN4** of 4 or more out of 10 suggests neuropathic pain.",
            "Grade certainty with **NeuPSIG**: possible, probable, definite.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**HbA1c, B12, TSH, eGFR**, LFT, CBC for every new case.",
            "**NCS** if asymmetric, motor or rapid; normal in small-fibre neuropathy.",
            "**Skin biopsy** confirms small-fibre neuropathy.",
            "**ECG** before amitriptyline if over 40 or cardiac disease.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Pregabalin** 75 mg twice daily, up to 300 mg twice daily.",
            "**Gabapentin** titrated to 1800-3600 mg a day in three doses.",
            "**Duloxetine** 30 mg for a week, then 60 mg daily.",
            "**Amitriptyline** 10 mg at night, up 10 mg weekly to 25-75 mg.",
            "Judge after **2-4 weeks** at target dose; aim for 30-50% relief.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Partial response: **add** a second first-line class (OPTION-DM 2022).",
            "**Lidocaine 5% plaster** or **capsaicin 8% patch** for focal peripheral pain.",
            "**Tramadol and strong opioids** are third line (NeuPSIG 2025).",
            "Refractory: pain clinic, **spinal cord stimulation**.",
            "**Trigeminal neuralgia**: carbamazepine is first line.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: avoid amitriptyline; use lidocaine plaster, low-dose gabapentinoid or nortriptyline.",
            "**CKD**: reduce gabapentinoid doses; avoid duloxetine if CrCl under 30.",
            "**Cardiac disease**: avoid TCAs; **liver disease**: avoid duloxetine.",
            "**Pregnancy**: non-drug care and topical lidocaine first; specialist advice.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Progressive weakness** with pain: think GBS or vasculitis; admit.",
            "**Saddle anaesthesia or retention**: cauda equina, emergency MRI.",
            "**Gabapentinoid misuse** and withdrawal; taper over at least a week.",
            "**TCA overdose**: wide QRS, seizures; give sodium bicarbonate.",
          ],
        },
        {
          title: "Referral, follow-up and latest updates",
          points: [
            "Review every **2-4 weeks** while titrating, then 3-6 monthly.",
            "Refer to pain clinic after **two failed first-line drugs**.",
            "**RZV** two doses at 50 or older prevents zoster and PHN.",
            "**NeuPSIG 2025** moved opioids and botulinum toxin to third line.",
          ],
        },
      ],
      tables: [
        {
          heading: "Neuropathic pain drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pregabalin", "75 mg oral bd, up to 300 mg bd", "Titrate every 3-7 days; review at 2-4 weeks", "Dizziness, weight gain, oedema; renal dose; misuse"],
            ["Gabapentin", "300 mg oral, up to 1800-3600 mg/day in 3 doses", "Titrate over 1-3 weeks; trial up to 8 weeks", "Sedation, ataxia; renal dose"],
            ["Duloxetine", "30 mg oral daily, then 60 mg", "Review at 4 weeks", "Nausea, raised BP, hyponatraemia; avoid CrCl under 30, liver disease"],
            ["Amitriptyline", "10 mg oral at night, up to 75 mg", "Increase weekly; trial 6-8 weeks", "Anticholinergic, QT, falls; avoid elderly, cardiac"],
            ["Lidocaine 5% plaster", "Up to 3 plasters topically", "12 h on, 12 h off", "Local irritation only"],
            ["Capsaicin 8% patch", "Topical, 30-60 min in clinic", "Every 3 months", "Burning at site, transient BP rise"],
            ["Carbamazepine (TN)", "100 mg oral bd, up to 1200 mg/day", "Titrate to effect", "Hyponatraemia, SJS (HLA-B*1502), marrow"],
          ],
        },
        {
          heading: "Neuropathic pain syndromes",
          columns: ["Syndrome", "Pattern", "Clue", "First choice"],
          rows: [
            ["PDPN", "Symmetrical feet", "Night burning", "Gabapentinoid, SNRI or TCA"],
            ["PHN", "One dermatome", "Zoster scar", "Lidocaine plaster or gabapentinoid"],
            ["Radicular", "One root", "Positive SLR", "NSAID, physiotherapy"],
            ["Trigeminal neuralgia", "V2/V3", "Trigger zones", "Carbamazepine"],
            ["Central post-stroke", "Hemibody", "Thalamic stroke", "Amitriptyline or pregabalin"],
          ],
        },
        {
          heading: "Screening tools",
          columns: ["Tool", "Items", "Positive cut-off"],
          rows: [
            ["DN4", "7 symptoms + 3 signs", "4 or more of 10"],
            ["LANSS", "5 symptoms + 2 signs", "12 or more of 24"],
            ["painDETECT", "Self-report", "19 or more"],
            ["NeuPSIG grading", "History, signs, test", "Possible, probable, definite"],
          ],
        },
      ],
      remember: [
        "First line **GAS**: Gabapentinoids, Antidepressants (TCA), SNRIs.",
        "Pregabalin acts on **alpha-2-delta**, not GABA receptors.",
        "Gabapentin works only at **1800-3600 mg/day**.",
        "**Add, don't switch** for partial response (OPTION-DM).",
        "**TN = carbamazepine**.",
        "Frail elderly with PHN: **lidocaine plaster** first.",
        "Gabapentinoids do **not** help acute sciatica (PRECISE 2017).",
      ],
    },
  },
  "neurology-neurological-examination": {
    checked: "2026-10",
    updated: [
      "GBD 2021 (Lancet Neurology 2024): neurological conditions are the leading cause of ill-health worldwide, about 3.4 billion people.",
      "IWGDF 2023: Ipswich touch test acceptable when a 10 g monofilament is unavailable.",
      "ADA Standards of Care 2025: annual foot exam with monofilament plus one other modality.",
      "NICE NG234 (2023): examination findings that trigger MRI within 24 hours for suspected cord compression.",
      "GIRFT national suspected cauda equina pathway 2023: perianal sensation and bladder scan at first contact.",
    ],
    master: {
      heading: "Master revision table - neurological examination in primary care",
      columns: ["Heading", "What to write"],
      rows: [
        ["Purpose", "**Where is the lesion** (anatomical) before **what is the lesion** (aetiological)"],
        ["Burden", "**GBD 2021**: about **3.4 billion** (43%) live with a neurological condition; India: neuro DALY share **doubled 1990-2019**"],
        ["Screening exam", "Mental status, cranial nerves with **fundi**, **pronator drift**, tone, MRC power, reflexes + **plantar**, pinprick and vibration, finger-nose, **gait and Romberg**"],
        ["MRC power", "**0** nil, **1** flicker, **2** gravity eliminated, **3** against gravity, **4** some resistance, **5** normal"],
        ["Reflex grades", "**0** absent, **1** reduced, **2** normal, **3** brisk, **4** clonus; clonus over **3 beats** abnormal"],
        ["Reflex roots", "**Biceps C5-6, supinator C5-6, triceps C7, knee L3-4, ankle S1**"],
        ["UMN", "Pyramidal weakness, **spasticity**, brisk reflexes, **Babinski**, no wasting; **acute = flaccid**"],
        ["LMN", "**Wasting, fasciculations**, hypotonia, areflexia, flexor plantar"],
        ["Levels", "Cortex (aphasia, neglect), brainstem (**crossed signs**), cord (**sensory level**, bladder), root, nerve, NMJ (fatigable), muscle (proximal, CK)"],
        ["Key signs", "**Romberg** = proprioception; **DANISH** cerebellar; **Hoffmann** cervical cord; **Hoover** functional"],
        ["GCS", "E4 V5 M6; report **components**; **8 or less** protect airway; **GCS-P** subtracts pupil score"],
        ["Documentation", "System order, left/right, reflex stick figure, sensory chart, **localisation statement**"],
        ["Red flags", "Papilloedema, sensory level, saddle anaesthesia, ascending areflexic weakness, fatigable bulbar weakness"],
        ["Latest updates", "**GBD 2021 (2024)**, **IWGDF 2023** Ipswich touch test, **ADA 2025** foot exam, **NICE NG234 2023**"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Localising weakness at the bedside",
        steps: [
          { label: "Confirm true weakness", detail: "Exclude pain-limited, functional (Hoover), fatigue", tone: "neutral" },
          { label: "UMN or LMN signs?", detail: "Tone, reflexes, plantar, wasting, fasciculations", tone: "decision" },
          { label: "UMN: cortex, brainstem or cord?", detail: "Cortical signs, crossed signs, sensory level", tone: "decision" },
          { label: "LMN: horn cell, root, plexus, nerve?", detail: "Dermatome, myotome, nerve territory", tone: "decision" },
          { label: "No sensory loss, normal reflexes?", detail: "NMJ (fatigable) or muscle (proximal, CK)", tone: "neutral" },
          { label: "Image or study the level", detail: "CT/MRI brain, MRI spine, NCS/EMG, CK, AChR antibodies", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Where is the lesion?",
        root: "Weakness with localising signs",
        arms: [
          { label: "Brain", tone: "warn", steps: ["Face-arm-leg one side", "Aphasia, neglect, field defect", "Crossed signs = brainstem"] },
          { label: "Spinal cord", tone: "warn", steps: ["Both legs or all four limbs", "Sensory level", "Bladder involved"] },
          { label: "Root or nerve", tone: "neutral", steps: ["Dermatomal or nerve-territory loss", "Reflex lost", "Wasting"] },
          { label: "NMJ or muscle", tone: "decision", steps: ["No sensory loss", "Fatigable or proximal", "AChR antibodies or CK"] },
        ],
      },
      {
        kind: "compare",
        heading: "UMN versus LMN",
        columns: ["Feature", "UMN", "LMN"],
        rows: [
          ["Tone", "Spastic", "Flaccid"],
          ["Reflexes", "Brisk, clonus", "Reduced or absent"],
          ["Plantar", "Extensor", "Flexor"],
          ["Wasting", "Minimal", "Marked"],
          ["Fasciculations", "Absent", "Present"],
          ["Face", "Forehead spared", "Whole half face"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Examination answers **where** the lesion is; history suggests **what** it is.",
            "**Screen** in 5-10 minutes; expand when the history points to a level.",
            "Neurological conditions are the **leading cause of ill-health** worldwide (GBD 2021).",
            "Compare **left with right** and **proximal with distal** at every step.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Mental status**: orientation, attention, speech, MoCA (normal 26 or more).",
            "**Cranial nerves**: pupils, fundi, fields, eye movements, face, palate, tongue.",
            "**Pronator drift**: most sensitive sign of a mild UMN lesion.",
            "**Reflexes** with plantar; **sensation** with pinprick and 128 Hz fork.",
            "**Gait, tandem and Romberg** finish every screen.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**MRC power** 0-5; grade 3 means movement against gravity only.",
            "**Reflexes** 0-4; more than 3 beats of clonus is abnormal.",
            "**GCS** 3-15 as E, V, M; 8 or less means protect the airway.",
            "**Modified Ashworth** 0-4 grades spasticity.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**UMN**: corticospinal tract above the anterior horn; spasticity, brisk reflexes, Babinski.",
            "**LMN**: anterior horn, root or nerve; wasting, fasciculations, areflexia.",
            "**Acute UMN** lesions are flaccid in the shock phase.",
            "**Upper face** has bilateral cortical supply, so UMN facial palsy spares the forehead.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Cortex**: aphasia, neglect, hemianopia with face-arm weakness.",
            "**Brainstem**: crossed signs, diplopia, dysarthria, vertigo.",
            "**Cord**: sensory level, bilateral signs, bladder; Brown-Sequard pattern.",
            "**NMJ**: fatigable ptosis and bulbar weakness; **muscle**: proximal symmetrical weakness.",
            "**Romberg positive**: proprioceptive loss, not cerebellar disease.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Foot drop**: peroneal palsy spares inversion; L5 root weakens inversion and hip abduction.",
            "**Extensor plantar with absent ankle jerks**: B12 deficiency, MND, Friedreich, conus lesion.",
            "**Hoover sign** supports functional weakness as a positive diagnosis.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Brain**: CT for acute bleed or stroke; MRI for posterior fossa and demyelination.",
            "**Cord**: urgent MRI whole spine.",
            "**Root or nerve**: NCS and EMG after 3 weeks.",
            "**NMJ**: AChR antibodies; **muscle**: CK.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Papilloedema** or falling GCS: raised intracranial pressure.",
            "**Sensory level** with weak legs: cord compression, MRI within 24 hours.",
            "**Saddle anaesthesia**: cauda equina, emergency referral.",
            "**Ascending areflexic weakness**: GBS, check vital capacity.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Document in **system order** with left and right columns.",
            "End with a **localisation statement**, then the differential.",
            "Repeat and compare **serial examinations** against the baseline.",
            "Annual **monofilament** foot check for diabetics under NP-NCD.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs relevant to the neurological examination",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tropicamide 1% eye drops", "1 drop each eye", "Once, before fundoscopy", "Angle-closure risk; record dilation before pupil checks"],
            ["Ice pack (bedside test)", "Over closed eyelid", "2 minutes", "Ptosis improves in myasthenia"],
            ["Edrophonium (historical)", "IV test dose", "Single test", "Bradycardia; largely replaced by antibodies"],
          ],
        },
        {
          heading: "Reflex root values",
          columns: ["Reflex", "Root", "Lost in"],
          rows: [
            ["Biceps", "C5-6", "C5/C6 radiculopathy"],
            ["Supinator", "C5-6", "C6 radiculopathy"],
            ["Triceps", "C7", "C7 radiculopathy"],
            ["Knee", "L3-4", "L4 root, femoral nerve"],
            ["Ankle", "S1", "S1 root, polyneuropathy"],
          ],
        },
        {
          heading: "Localisation by level",
          columns: ["Level", "Key sign", "Test"],
          rows: [
            ["Cortex", "Aphasia, neglect", "CT/MRI brain"],
            ["Brainstem", "Crossed signs", "MRI brain"],
            ["Cord", "Sensory level, bladder", "MRI spine"],
            ["Root", "Dermatome, reflex loss", "MRI spine, EMG"],
            ["Nerve", "Territory loss", "NCS"],
            ["NMJ", "Fatigability", "AChR antibodies"],
            ["Muscle", "Proximal weakness", "CK, EMG"],
          ],
        },
      ],
      remember: [
        "**History says what; examination says where.**",
        "Reflexes: **1-2 shoe (S1-2 ankle), 3-4 door (L3-4 knee), 5-6 sticks (C5-6 biceps), 7-8 straight (C7-8 triceps).**",
        "Cerebellar signs: **DANISH**, ipsilateral.",
        "**Crossed signs = brainstem; sensory level = cord.**",
        "Romberg tests **proprioception**.",
        "**Acute UMN = flaccid** at first.",
        "Report GCS as **E, V, M**.",
      ],
    },
  },
  "neurology-headache-red-flags-imaging": {
    checked: "2026-10",
    updated: [
      "AHA/ASA aneurysmal SAH guideline 2023: CT within 6 h; LP or CTA if later; nimodipine; no routine tranexamic acid.",
      "AHA scientific statement on cerebral venous thrombosis 2024: MRI/MRV preferred; dabigatran reasonable after heparin.",
      "ACR/EULAR 2022 GCA classification criteria: age 50 or more plus 6 or more points.",
      "EULAR 2023 imaging recommendations: temporal and axillary ultrasound first line for GCA.",
      "Upadacitinib approved for GCA in 2025 (SELECT-GCA).",
      "ESH 2023: hypertensive emergency defined by acute organ damage.",
    ],
    master: {
      heading: "Master revision table - secondary headache red flags and imaging",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Headache **caused by another disorder** in close temporal relation (ICHD-3)"],
        ["Burden", "India: headache 1-year prevalence **63.9%**, migraine **25.2%** (Karnataka); serious cause in **1-5%** of ED headaches"],
        ["Red flags", "**SNNOOP10**: Systemic, Neoplasm, Neuro deficit, Onset sudden, Older over 50, Pattern, Positional, Precipitated, Papilloedema, Progressive, Pregnancy, Painful eye, Post-traumatic, immune Pathology, Painkiller overuse"],
        ["Thunderclap", "Peak in **under 1 minute**; SAH, RCVS, CVT, dissection, apoplexy; secondary until proved otherwise"],
        ["SAH work-up", "**CT within 6 h ~100% sensitive**; later: **LP at 12 h or more** (xanthochromia) or CTA"],
        ["Ottawa SAH rule", "Age **40+**, neck pain, LOC, **exertion**, instant peak, limited neck flexion"],
        ["MRI for", "**CVT (MRV)**, dissection (fat-sat T1), **SIH** (pachymeningeal enhancement), posterior fossa, pituitary, IIH"],
        ["GCA", "Over 50, **jaw claudication**, scalp tenderness, visual loss; **ESR + CRP**; **ultrasound halo sign**; biopsy 1 cm"],
        ["GCA treatment", "**Prednisolone 40-60 mg today**; IV methylprednisolone 500-1000 mg x 3 days if vision; tocilizumab, upadacitinib"],
        ["IIH", "Obese young woman, papilloedema; MRI/MRV then **opening pressure over 25 cm H2O**; acetazolamide, weight loss"],
        ["CVT", "Puerperium, OCP; **anticoagulate even if haemorrhagic**; LMWH then warfarin or dabigatran"],
        ["SAH treatment", "**Nimodipine 60 mg 4-hourly x 21 days**, SBP under 160, early coiling or clipping"],
        ["Pregnancy", "Pre-eclampsia, CVT, PRES, RCVS; **MRI without gadolinium**"],
        ["Latest updates", "**AHA/ASA SAH 2023**, **AHA CVT 2024**, **ACR/EULAR GCA 2022**, **EULAR imaging 2023**, upadacitinib 2025"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Thunderclap headache work-up",
        steps: [
          { label: "Severe headache peaking within 1 minute", detail: "Treat as SAH until proved otherwise", tone: "warn" },
          { label: "Non-contrast CT head", detail: "Within 6 h of onset: about 100% sensitive", tone: "decision" },
          { label: "CT shows blood", detail: "CTA, nimodipine, neurosurgery", tone: "warn" },
          { label: "CT negative, over 6 h", detail: "LP 12 h or more after onset for xanthochromia, or CTA", tone: "decision" },
          { label: "All negative but suspicion persists", detail: "MRI with MRV, CTA/MRA for RCVS, dissection, CVT", tone: "neutral" },
          { label: "All normal", detail: "Primary thunderclap headache (exclusion)", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Suspected giant cell arteritis",
        steps: [
          { label: "Age 50 or more with new headache", detail: "Jaw claudication, scalp tenderness, PMR, visual symptoms", tone: "neutral" },
          { label: "ESR and CRP today", detail: "Both normal makes GCA unlikely", tone: "decision" },
          { label: "Visual symptoms?", detail: "IV methylprednisolone 500-1000 mg x 3 days", tone: "warn" },
          { label: "No visual symptoms", detail: "Prednisolone 40-60 mg orally today", tone: "good" },
          { label: "Fast-track referral", detail: "Temporal and axillary ultrasound or biopsy within 2 weeks", tone: "neutral" },
          { label: "Taper and protect", detail: "15-20 mg by 3 months; bone protection; tocilizumab if relapse", tone: "neutral" },
        ],
      },
      {
        kind: "branch",
        heading: "Which scan?",
        root: "Headache with a red flag",
        arms: [
          { label: "CT first", tone: "warn", steps: ["Thunderclap", "Trauma or anticoagulated", "Reduced GCS", "Suspected haemorrhage"] },
          { label: "MRI first", tone: "decision", steps: ["CVT (with MRV)", "Dissection", "Orthostatic headache (SIH)", "Pituitary or posterior fossa"] },
          { label: "Blood tests first", tone: "neutral", steps: ["Over 50: ESR, CRP for GCA", "Fever: cultures, LP after CT if indicated"] },
          { label: "No imaging", tone: "good", steps: ["Typical migraine or tension-type", "Normal examination", "No red flags"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Secondary headache**: caused by another disorder in close time relation (ICHD-3).",
            "Serious causes are **1-5%** of ED headaches and fewer in OPD.",
            "**Thunderclap**: peak within one minute; SAH until proved otherwise.",
            "**GCA** almost only after age 50.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Vascular**: SAH, RCVS, CVT, dissection, apoplexy, PRES, hypertensive emergency.",
            "**Infective**: bacterial, TB or cryptococcal meningitis, abscess, neurocysticercosis.",
            "**Pressure**: tumour, subdural, IIH (high); CSF leak (low).",
            "**Toxic**: carbon monoxide from closed-room heaters, medication overuse.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**SNNOOP10**: Systemic, Neoplasm, Neurological deficit, Onset sudden, Older age.",
            "Ten **Ps**: pattern, positional, precipitated, papilloedema, progressive, pregnancy, painful eye, post-traumatic, immune pathology, painkiller overuse.",
            "**High-risk** flags: thunderclap, papilloedema, deficit, reduced GCS, fever with meningism.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**SAH**: worst-ever instant headache, vomiting, neck stiffness, collapse.",
            "**RCVS**: recurrent thunderclaps over 1-2 weeks, postpartum or vasoactive drugs.",
            "**CVT**: progressive headache, seizures, papilloedema, puerperium.",
            "**GCA**: jaw claudication, scalp tenderness, visual loss, shoulder stiffness.",
            "**SIH**: headache on standing, relief lying flat.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**CT within 6 hours** is about 100% sensitive for SAH.",
            "Later or negative CT: **LP at 12 hours** for xanthochromia, or CTA.",
            "**MRI with MRV** for CVT; gadolinium MRI for SIH.",
            "**ESR and CRP** plus temporal ultrasound halo sign for GCA.",
            "**Opening pressure** over 25 cm water in adult IIH.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**GCA**: prednisolone 40-60 mg today; do not wait for biopsy.",
            "**GCA with vision loss**: IV methylprednisolone 500-1000 mg for 3 days.",
            "**CO poisoning**: 100% oxygen and remove the source.",
            "Low-risk headache: diary, review in 2-4 weeks, written safety-net.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**SAH**: nimodipine 60 mg four-hourly for 21 days; SBP under 160; secure aneurysm.",
            "**CVT**: LMWH even with haemorrhage, then warfarin or dabigatran.",
            "**Apoplexy**: IV hydrocortisone 100 mg; neurosurgery if vision worsens.",
            "**Meningitis**: ceftriaxone and dexamethasone without waiting for CT.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: pre-eclampsia, CVT, PRES, RCVS; MRI without gadolinium.",
            "**Elderly**: GCA and chronic subdural haematoma.",
            "**HIV**: cryptococcal antigen, MRI and LP early.",
            "**Anticoagulated**: CT for any new severe headache or head injury.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: thunderclap, papilloedema, deficit, meningism, GCA with visual symptoms.",
            "**GCA taper**: 15-20 mg by 2-3 months; aim to stop at 12-18 months.",
            "**IIH**: weight loss 5-10%, acetazolamide, regular visual fields.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AHA/ASA 2023** SAH; **AHA 2024** CVT statement allows dabigatran.",
            "**ACR/EULAR 2022** GCA criteria; **EULAR 2023** ultrasound first.",
            "**Upadacitinib** approved for GCA in 2025.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in secondary headache",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Prednisolone (GCA)", "40-60 mg oral daily", "Taper over 12-18 months", "Diabetes, osteoporosis, infection; bone protection"],
            ["Methylprednisolone (GCA, vision)", "500-1000 mg IV daily", "3 days", "Hyperglycaemia, psychosis"],
            ["Tocilizumab (GCA)", "162 mg SC weekly", "About 12 months", "Infection; masks CRP"],
            ["Nimodipine (SAH)", "60 mg oral 4-hourly", "21 days", "Hypotension"],
            ["Enoxaparin (CVT)", "1 mg/kg SC twice daily", "Then oral anticoagulant 3-12 months", "Bleeding; renal dosing"],
            ["Acetazolamide (IIH)", "250-500 mg oral twice daily, titrate", "Months", "Paraesthesia, stones, acidosis"],
          ],
        },
        {
          heading: "Thunderclap causes",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["SAH", "Single explosive headache, meningism", "CT, LP or CTA"],
            ["RCVS", "Recurrent thunderclaps, postpartum", "CTA/MRA beading"],
            ["CVT", "Seizures, papilloedema", "MRI with MRV"],
            ["Dissection", "Neck pain, Horner", "CTA/MRA neck"],
            ["Pituitary apoplexy", "Visual loss, ophthalmoplegia", "MRI pituitary"],
          ],
        },
        {
          heading: "CT versus MRI",
          columns: ["Use CT first", "Use MRI first"],
          rows: [
            ["Thunderclap headache", "Suspected CVT (with MRV)"],
            ["Head trauma", "Dissection"],
            ["Anticoagulated", "Orthostatic headache (SIH)"],
            ["Reduced GCS", "Pituitary and posterior fossa"],
            ["Before LP if deficit or papilloedema", "Pregnancy (no gadolinium)"],
          ],
        },
      ],
      remember: [
        "**SNNOOP10** for red flags.",
        "**CT by 6 hours, LP after 12 hours.**",
        "**Ottawa**: 40+, neck pain, LOC, exertion, instant peak, stiff neck.",
        "**GCA: steroids today, biopsy within two weeks.**",
        "**Standing worse = low pressure; lying worse = high pressure.**",
        "**CVT gets heparin even when it bleeds.**",
        "Pupil-involving third nerve palsy with headache = **PCOM aneurysm**.",
      ],
    },
  },
  "neurology-radiculopathy": {
    checked: "2026-10",
    updated: [
      "WHO guideline on chronic primary low back pain 2023: education, exercise, manipulation, NSAIDs; against routine opioids, antidepressants and anticonvulsants.",
      "OPAL trial (Lancet 2023): opioids no better than placebo for acute back and neck pain.",
      "GIRFT National Suspected Cauda Equina Syndrome Pathway 2023: emergency MRI, bladder scan, written safety-netting.",
      "NERVES trial 2021: transforaminal epidural injection non-inferior to microdiscectomy for sciatica under 1 year.",
      "GBD 2021 (Lancet Rheumatology 2023): 619 million with low back pain, 843 million projected by 2050.",
      "NICE NG59 (updated 2020) still current: no gabapentinoids, oral steroids or benzodiazepines for sciatica.",
    ],
    master: {
      heading: "Master revision table - cervical and lumbar radiculopathy",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Dysfunction of a **spinal nerve root**: dermatomal pain and sensory loss, myotomal weakness, reflex loss"],
        ["Burden", "Cervical **83/100,000/year**, peak 50-54; commonest **C7, C6**; lumbar **L5, S1** (over 90% of discs at L4-5, L5-S1)"],
        ["Causes", "**Disc herniation** (under 50), **foraminal spondylosis** (over 50), stenosis; zoster, diabetes; **TB, abscess, metastasis**"],
        ["Anatomy", "**Cervical roots exit above** (C5-6 disc hits C6); **lumbar traversing root** hit (L4-5 disc hits L5; far-lateral hits L4)"],
        ["Mechanism", "Compression plus **chemical radiculitis** (TNF-alpha, PLA2); disc **resorbs in two-thirds**"],
        ["Roots", "**C5** deltoid/biceps; **C6** thumb, supinator; **C7** middle finger, triceps; **L4** knee jerk; **L5** EHL, inversion; **S1** ankle jerk"],
        ["Tests", "**Spurling, crossed SLR** specific; **SLR, ULTT** sensitive; femoral stretch L2-4"],
        ["Imaging", "**No MRI before 6 weeks** without red flags; MRI if persistent and surgical candidate; bulges common when asymptomatic"],
        ["NCS/EMG", "After 3 weeks; **SNAPs normal** (lesion proximal to DRG)"],
        ["Conservative", "Education, **stay active**, short NSAID, physiotherapy; **no pregabalin, oral steroids, opioids**"],
        ["Injection", "**Epidural steroid** for acute severe sciatica; NERVES 2021 non-inferior to surgery"],
        ["Surgery", "**Cauda equina** (emergency), **progressive deficit**, myelopathy, pain over **6-12 weeks**; microdiscectomy, ACDF"],
        ["Red flags", "Saddle anaesthesia, retention, foot drop, myelopathy, fever, cancer, **TB**, trauma"],
        ["Latest updates", "**WHO LBP 2023**, **OPAL 2023**, **GIRFT CES 2023**, NERVES 2021, GBD 2021"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to radicular pain",
        steps: [
          { label: "Dermatomal arm or leg pain", detail: "Below elbow or knee, worse with cough or neck movement", tone: "neutral" },
          { label: "Screen red flags", detail: "Cauda equina, myelopathy, deficit, fever, cancer, TB", tone: "warn" },
          { label: "Localise the root", detail: "Dermatome, myotome, reflex; Spurling or SLR", tone: "decision" },
          { label: "No red flags: conservative care 6-12 weeks", detail: "Stay active, NSAID, physiotherapy, safety-net", tone: "good" },
          { label: "Persistent or worsening", detail: "MRI; consider epidural steroid injection", tone: "decision" },
          { label: "Spinal surgery referral", detail: "Microdiscectomy, ACDF, foraminotomy", tone: "neutral" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for sciatica and brachialgia",
        steps: [
          { label: "Education and staying active", detail: "Most recover in 6-12 weeks", tone: "good" },
          { label: "Short NSAID course and physiotherapy", detail: "Ibuprofen 400 mg tds or naproxen 500 mg bd", tone: "good" },
          { label: "Neuropathic agent if persistent", detail: "Amitriptyline or duloxetine; not pregabalin", tone: "neutral" },
          { label: "Epidural steroid injection", detail: "Acute severe sciatica, short-term relief", tone: "decision" },
          { label: "Surgery", detail: "Pain over 6-12 weeks or progressive deficit", tone: "warn" },
          { label: "Emergency decompression", detail: "Cauda equina or rapidly progressive myelopathy", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "L5 radiculopathy versus common peroneal palsy",
        columns: ["Feature", "L5 radiculopathy", "Common peroneal palsy"],
        rows: [
          ["Pain", "Back and leg pain", "Usually painless"],
          ["Inversion", "Weak", "Normal"],
          ["Hip abduction", "Weak", "Normal"],
          ["Sensory loss", "Lateral leg, dorsum of foot", "Lateral leg, dorsum of foot"],
          ["Tinel at fibular head", "Absent", "Often present"],
          ["Test", "MRI lumbar spine", "NCS across fibular head"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Radiculopathy**: nerve root dysfunction with dermatomal pain, sensory loss, weakness and reflex change.",
            "Commonest roots: **C7 and C6** in the neck, **L5 and S1** in the back.",
            "Over 90% of lumbar discs herniate at **L4-L5 and L5-S1**.",
            "Most recover in **6-12 weeks** without surgery.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Disc herniation** under 50; **foraminal spondylosis** over 50.",
            "Non-compressive: **zoster**, diabetic radiculoplexus neuropathy.",
            "Serious: **spinal TB**, epidural abscess, metastasis, fracture.",
            "Risks: heavy lifting with twisting, driving, smoking, obesity.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Cervical roots exit above** their vertebra; C5-C6 disc hits C6.",
            "Posterolateral L4-L5 disc hits **traversing L5**; far-lateral hits exiting L4.",
            "**Chemical radiculitis** from TNF-alpha explains pain with small discs.",
            "Herniated discs **regress** in about two-thirds.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Sciatica**: leg pain below the knee, worse than back pain.",
            "**Brachialgia**: arm pain below the elbow; hand on head eases it.",
            "**Spurling** and **crossed SLR** are specific; **SLR** is sensitive.",
            "Always ask about **bladder, bowel and saddle** sensation.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Carpal tunnel**: nocturnal, forearm spared, reflexes normal.",
            "**Peroneal palsy**: foot drop with normal inversion.",
            "**Hip or shoulder** disease: painful joint movement, no deficit.",
            "**Neurogenic claudication**: relieved by sitting or bending forward.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No MRI in first 6 weeks** without red flags.",
            "**MRI** if persistent and a surgical or injection candidate, or red flags.",
            "Disc bulges are common in **asymptomatic** people; match the clinical level.",
            "**NCS/EMG** after 3 weeks; SNAPs normal in radiculopathy.",
            "**ESR, CRP, X-ray** if infection, TB or cancer suspected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stay active**; avoid bed rest beyond 1-2 days.",
            "**Short NSAID course** with PPI if GI risk.",
            "**Exercise physiotherapy**; short-term soft collar only for severe neck pain.",
            "**Avoid** pregabalin, oral steroids, benzodiazepines and opioids.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Epidural steroid injection** for acute severe sciatica.",
            "**Microdiscectomy** gives faster relief; outcomes similar at 1-2 years.",
            "**ACDF or foraminotomy** for persistent cervical radiculopathy.",
            "**Spinal TB**: ATT 9-12 months, surgery for compression.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Cauda equina**: saddle anaesthesia, retention; emergency MRI.",
            "**Progressive weakness** such as new foot drop: urgent surgery.",
            "**Myelopathy**: Hoffmann, clonus, gait change; urgent referral.",
            "Fever, weight loss, TB contact: infection or malignancy.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **2-4 weeks**; re-grade power objectively.",
            "Refer if pain persists after **6-12 weeks** of good conservative care.",
            "Give **written cauda equina safety-net** to all sciatica patients.",
            "**WHO 2023** and **OPAL 2023** argue against opioids.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and interventions",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ibuprofen", "400 mg oral three times daily", "1-2 weeks", "GI bleed, renal injury, BP; avoid late pregnancy"],
            ["Naproxen", "500 mg oral twice daily", "1-2 weeks", "As ibuprofen; add PPI if GI risk"],
            ["Paracetamol", "500 mg-1 g oral 6-hourly", "Short-term", "Max 4 g a day; liver"],
            ["Amitriptyline", "10-25 mg oral at night", "If persistent neuropathic leg pain", "Anticholinergic, QT, falls"],
            ["Epidural steroid", "Triamcinolone 40-80 mg with local anaesthetic, image-guided", "Single, may repeat", "Dural puncture, infection, rare cord infarction"],
            ["Pregabalin", "Not recommended for sciatica", "-", "No benefit (PRECISE 2017); dizziness"],
          ],
        },
        {
          heading: "Root localisation",
          columns: ["Root", "Sensory", "Motor", "Reflex"],
          rows: [
            ["C5", "Lateral arm", "Deltoid, elbow flexion", "Biceps"],
            ["C6", "Thumb, index", "Wrist extension", "Supinator"],
            ["C7", "Middle finger", "Triceps", "Triceps"],
            ["C8", "Little finger", "Finger flexion", "None"],
            ["L4", "Medial leg", "Knee extension, dorsiflexion", "Knee"],
            ["L5", "Dorsum of foot, great toe", "EHL, inversion, hip abduction", "None"],
            ["S1", "Lateral foot, sole", "Plantarflexion, eversion", "Ankle"],
          ],
        },
        {
          heading: "Surgical referral",
          columns: ["Indication", "Urgency"],
          rows: [
            ["Cauda equina syndrome", "Emergency"],
            ["Progressive or severe motor deficit", "Urgent"],
            ["Cervical myelopathy", "Urgent"],
            ["Disabling pain over 6-12 weeks", "Elective"],
          ],
        },
      ],
      remember: [
        "**Neck roots exit above, lumbar roots below.**",
        "**C7 and L5/S1** are the commonest roots.",
        "**Spurling and crossed SLR rule in; SLR and ULTT rule out.**",
        "**S1 ankle, L4 knee, C7 triceps, C6 supinator, C5 biceps.**",
        "**Weak inversion = L5, not peroneal.**",
        "**SNAPs normal** in radiculopathy.",
        "**No MRI before 6 weeks** unless red flags.",
      ],
    },
  },
};

export default revision;
