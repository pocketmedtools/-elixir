import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"eye-ent-tinnitus": {
    checked: "2026-10",
    updated: [
      "AAO-HNSF Tinnitus Update (October 2026): audiogram for every patient, ask about self-harm, CBT recommended, bimodal neuromodulation is an option, no drugs, supplements or rTMS",
      "VA/DoD 2024: suggests against betahistine, antidepressants, anticonvulsants, ginkgo and intratympanic steroid for tinnitus",
      "US FDA: bimodal tinnitus device authorised March 2023; device type placed in class II in June 2026",
    ],
    master: {
      heading: "Tinnitus on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Sound in the ear or head without an external source; persistent if 6 months or more"],
        ["Burden", "About 14.4% of adults, severe in 2.3%; rises with age"],
        ["Mechanism", "Cochlear damage, less input, raised central gain, limbic distress"],
        ["Classify", "Subjective or objective; pulsatile or not; one or both ears; bothersome or not"],
        ["Causes", "Wax, noise, presbycusis, Meniere, otosclerosis, drugs, schwannoma, vascular, IIH, TMJ"],
        ["Examine", "Otoscopy, 512 Hz fork, cranial nerves, bruit, jugular pressure, BP, fundus"],
        ["Tests", "Audiogram for all; image only if unilateral, pulsatile, asymmetric or neurological signs"],
        ["Grade", "THI 0-16 slight, 18-36 mild, 38-56 moderate, 58-76 severe, 78-100 catastrophic"],
        ["Treat", "Cause, education, hearing aid if loss, sound enrichment, CBT"],
        ["Do not give", "Betahistine, ginkgo, zinc, gabapentin, benzodiazepines, rTMS"],
        ["Refer", "Immediate: suicide risk, stroke signs. 24 h: sudden loss. 2 weeks: rapid loss or severe distress"],
        ["Prevent", "Noise below 85 dB(A) over 8 h, ear protection, 60/60 earphone rule, avoid ototoxic drugs"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Evaluating a patient with tinnitus",
        steps: [
          { label: "Ask sound, side, pulse, hearing, drugs, mood", detail: "Ask about self-harm in every bothersome case" },
          { label: "Emergency feature?", detail: "Suicide risk, stroke signs: now. Sudden loss within 30 days: 24 hours", tone: "warn" },
          { label: "Otoscopy and tuning forks", detail: "Remove wax, treat infection; red mass means glomus - do not touch" },
          { label: "Pulsatile?", detail: "Yes: bruit, jugular pressure, fundus, then CT or MR angiography", tone: "decision" },
          { label: "Audiogram for everyone", detail: "Look for asymmetry of 15 dB or more at 2 adjacent frequencies" },
          { label: "Unilateral or asymmetric?", detail: "Yes: contrast MRI of the internal auditory meatus", tone: "decision" },
          { label: "Bilateral, symmetrical, normal examination", detail: "No imaging; grade with THI and start step care", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Step care for persistent bothersome tinnitus",
        steps: [
          { label: "Remove the cause", detail: "Wax, infection, ototoxic drug, anaemia, thyroid" },
          { label: "Education", detail: "Common, rarely dangerous, habituation is usual" },
          { label: "Hearing aid evaluation", detail: "If any hearing difficulty; both ears if both affected" },
          { label: "Sound enrichment and sleep plan", detail: "Fan, soft music or app just below the tinnitus" },
          { label: "CBT", detail: "Digital, then group, then individual; lowers distress", tone: "good" },
          { label: "Specialist choices", detail: "Bimodal neuromodulation; cochlear implant if criteria met" },
          { label: "Not recommended", detail: "Betahistine, supplements, rTMS, benzodiazepines", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Pulsatile tinnitus: four groups",
        root: "Sound in time with the pulse",
        arms: [
          { label: "Arterial", tone: "warn", steps: ["Carotid stenosis, dural fistula", "Bruit; no change on jugular pressure", "CT or MR angiography"] },
          { label: "Venous", steps: ["Venous hum, IIH, sigmoid sinus anomaly", "Stops on jugular pressure", "Fundus, MRI with venography"] },
          { label: "Tumour", tone: "warn", steps: ["Glomus tympanicum or jugulare", "Red mass, Brown sign", "CT temporal bone and MRI; no biopsy"] },
          { label: "High output", steps: ["Anaemia, pregnancy, thyrotoxicosis", "Usually bilateral", "Haemoglobin, TSH, BP"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Tinnitus is sound heard **without an external source**; it is a symptom, not a disease.",
            "It is **persistent** when present for 6 months or longer.",
            "About **14.4% of adults** have it; about 2.3% have it severely.",
            "Most cases go with **sensorineural hearing loss**.",
            "**Distress, not loudness**, decides who needs treatment.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Outer and middle ear: **wax**, otitis, effusion, CSOM, otosclerosis.",
            "Inner ear: **presbycusis, noise**, Meniere disease, sudden hearing loss.",
            "Drugs: aspirin, aminoglycosides, cisplatin, loop diuretics, quinine.",
            "One-sided: think **vestibular schwannoma**.",
            "Pulsatile: glomus tumour, fistula, carotid stenosis, **IIH**, anaemia.",
            "Changes with jaw or neck movement: **somatosensory** tinnitus.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Hair cell loss reduces input from the **cochlea**.",
            "The brain raises its **central gain**, and neurones fire without sound.",
            "Pitch matches the frequency of the hearing loss.",
            "Links to the **limbic system** turn sound into distress.",
            "Hearing aids restore input; **CBT** breaks the distress loop.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Subjective** (patient only) or **objective** (examiner hears it too).",
            "**Pulsatile** or non-pulsatile; one ear or both.",
            "**Bothersome** or not; this split is a strong recommendation.",
            "**THI**: moderate 38-56, severe 58-76, catastrophic 78-100.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Do **otoscopy first**; wax is the quickest cure.",
            "A red pulsating mass that blanches with pressure is a **glomus tumour (Brown sign)**.",
            "Use a **512 Hz fork** for Rinne and Weber.",
            "**Jugular pressure** stops venous tinnitus but not arterial tinnitus.",
            "Listen for a **bruit** over the neck, mastoid and orbit.",
            "Look at the **fundus** if tinnitus is pulsatile with headache.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Audiogram for every patient** with tinnitus.",
            "**No imaging** if bilateral, non-pulsatile, symmetrical and normal on examination.",
            "**MRI of the internal auditory meatus** for one-sided tinnitus or asymmetric loss.",
            "Asymmetry means **15 dB or more at 2 adjacent frequencies**.",
            "Pulsatile: CT temporal bone with angiography, or MRI with angiography and venography.",
            "Blood tests only when the history points there.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Treat the cause and **stop ototoxic drugs**.",
            "**Educate**: common, rarely dangerous, usually fades with habituation.",
            "Refer for **hearing aids** when there is hearing difficulty.",
            "**Sound enrichment**: avoid silence, especially at bedtime.",
            "**CBT** lowers distress; it does not lower loudness.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**No drug** is proven for tinnitus.",
            "**Betahistine** is only for Meniere vertigo.",
            "Avoid ginkgo, zinc, anticonvulsants and **benzodiazepines**.",
            "Treat depression or anxiety on its own merit.",
            "**Bimodal neuromodulation** may be offered; rTMS is not recommended.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Immediate**: suicide risk, stroke signs, acute severe vertigo.",
            "**24 hours**: sudden hearing loss in the last 30 days.",
            "**2 weeks**: loss worsening over 4-90 days, or severe distress.",
            "Routine ENT: persistent one-sided or pulsatile tinnitus.",
            "Review at 4-6 weeks; repeat **THI** at 3 months.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AAO-HNSF October 2026** replaces the 2014 guideline.",
            "New: ask about **self-harm**, test hearing in all, record outcomes.",
            "**VA/DoD 2024** suggests against betahistine and supplements.",
            "The two differ on **rTMS**: AAO is against; VA/DoD found evidence insufficient.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around tinnitus",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Betahistine (Meniere vertigo only)", "16 mg oral three times daily", "Review at 3 months", "Dyspepsia, headache; avoid in phaeochromocytoma"],
            ["Escitalopram (depression or anxiety)", "5-10 mg oral once daily", "6 months or more after recovery", "Hyponatraemia, QT prolongation"],
            ["Acetazolamide (IIH, specialist)", "250-500 mg oral twice daily", "Guided by visual fields", "Paraesthesia, acidosis, stones"],
            ["Ginkgo, zinc, melatonin", "Not recommended", "-", "Ginkgo raises bleeding risk"],
            ["Alprazolam, clonazepam", "Avoid", "-", "Dependence, falls, rebound tinnitus"],
          ],
        },
        {
          heading: "Type of sound and likely cause",
          columns: ["Sound", "Think of", "Do"],
          rows: [
            ["Both ears, high-pitched", "Presbycusis, noise, drugs", "Audiogram"],
            ["One ear", "Schwannoma, sudden loss, wax", "Audiogram and MRI"],
            ["Low roaring with vertigo", "Meniere disease", "ENT"],
            ["With the pulse", "Glomus, fistula, stenosis, IIH", "Angiography or venography"],
            ["Clicking", "Palatal myoclonus", "Look at the palate"],
            ["Changes with jaw", "TMJ or neck", "Dental or physiotherapy care"],
          ],
        },
        {
          heading: "Referral clock (NICE NG155)",
          columns: ["When", "Who"],
          rows: [
            ["Immediately", "High suicide risk; sudden neurological signs; acute uncontrolled vertigo"],
            ["Within 24 hours", "Hearing loss over 3 days or less, in the past 30 days"],
            ["Within 2 weeks", "Sudden loss over 30 days ago; loss worsening over 4-90 days; severe distress"],
            ["Routine", "Persistent unilateral, pulsatile or objective tinnitus"],
          ],
        },
      ],
      remember: [
        "**U-PAN needs a scan**: Unilateral, Pulsatile, Asymmetric, Neurological.",
        "Every tinnitus gets an audiogram; few get an MRI.",
        "Jugular pressure stops it: venous. Does not stop it: arterial.",
        "CBT changes the reaction, not the loudness.",
        "Betahistine is for Meniere vertigo, not tinnitus.",
        "Young obese woman with whooshing: look at the discs.",
        "Rising sun behind the drum is a glomus tumour; never biopsy.",
      ],
    },
  },
"eye-ent-sudden-snhl": {
    checked: "2026-10",
    updated: [
      "HODOKORT (NEJM Evidence 2023): 250 mg IV prednisolone or 40 mg dexamethasone daily is not better than 60 mg oral prednisolone and causes more adverse events",
      "AAO-HNSF 2019 remains the reference guideline: steroid within 2 weeks (option), intratympanic salvage at 2-6 weeks (recommended), MRI for all",
      "NICE NG98 limits kept: ENT within 24 hours if onset within 30 days; within 2 weeks if later or progressive over 4-90 days",
    ],
    master: {
      heading: "Sudden sensorineural hearing loss on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Loss of 30 dB or more at 3 consecutive frequencies within 72 hours; emergency"],
        ["Cause", "Idiopathic 90%; zoster, syphilis, AICA stroke, schwannoma, autoimmune, trauma, drugs"],
        ["Mechanism", "End-artery cochlea; stria failure; hair cells do not regenerate"],
        ["History", "Exact hour of onset, fullness, tinnitus, vertigo, neurological symptoms, trauma, drugs"],
        ["Examination", "Normal drum; Weber to the good ear; hum test; facial nerve; HINTS-plus"],
        ["Tests", "Audiogram within 14 days; MRI for all; no routine CT or blood panel"],
        ["First treatment", "Prednisolone 1 mg/kg, maximum 60 mg, 7-14 days then taper; start within 2 weeks"],
        ["Salvage", "Intratympanic dexamethasone 10-24 mg/mL at 2-6 weeks; hyperbaric oxygen is an option"],
        ["Avoid", "Antivirals, vasodilators, thrombolytics, betahistine, 250 mg steroid pulses"],
        ["Diabetes", "Glucose 2-4 times daily; intratympanic route if uncontrolled"],
        ["Prognosis", "32-65% recover some hearing; worse with vertigo, profound or high-tone loss, old age"],
        ["Follow-up", "Audiogram at end of treatment and within 6 months; aid, CROS or implant"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Sudden deafness in the OPD",
        steps: [
          { label: "Deafness within 72 hours", detail: "Write the exact date and hour of onset" },
          { label: "Otoscopy", detail: "Wax, fluid or perforation: treat as conductive", tone: "decision" },
          { label: "Weber test or hum test", detail: "To the good ear means SSNHL", tone: "decision" },
          { label: "Neurological signs, vesicles, trauma?", detail: "Stroke pathway, Ramsay Hunt treatment or emergency ENT", tone: "warn" },
          { label: "Prednisolone 1 mg/kg, maximum 60 mg", detail: "Check glucose and BP; do not wait for the audiogram", tone: "good" },
          { label: "ENT within 24 hours and urgent audiogram", detail: "30 dB or more at 3 consecutive frequencies" },
          { label: "MRI of the internal auditory meatus", detail: "For all, even if hearing recovers" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment by time from onset",
        steps: [
          { label: "0-2 weeks: oral prednisolone", detail: "60 mg maximum daily for 7-14 days, then taper", tone: "good" },
          { label: "0-2 weeks: hyperbaric oxygen", detail: "Option, only together with steroid" },
          { label: "Systemic steroid unsafe", detail: "Intratympanic steroid as first treatment", tone: "decision" },
          { label: "2-6 weeks: incomplete recovery", detail: "Intratympanic dexamethasone 10-24 mg/mL, 0.4-0.8 mL, up to 4 injections" },
          { label: "After 6 weeks: rehabilitation", detail: "Hearing aid, CROS, bone-conduction device, cochlear implant" },
          { label: "At any time: do not give", detail: "Antiviral, vasodilator, thrombolytic, dextran", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Conductive or sensorineural in two minutes",
        columns: ["Feature", "Conductive", "SSNHL"],
        rows: [
          ["Canal and drum", "Blocked or abnormal", "Normal"],
          ["Weber", "To the bad ear", "To the good ear"],
          ["Rinne", "Negative", "Positive"],
          ["Tympanogram", "B or C", "A"],
          ["Urgency", "Treat in OPD", "ENT within 24 hours"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Rule of 3s**: 30 dB, 3 consecutive frequencies, 3 days.",
            "It is an **otological emergency**.",
            "About **90% are idiopathic**.",
            "It is one-sided in more than 95%.",
            "The other ear serves as the **baseline** when no old audiogram exists.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Infective: **zoster**, mumps, syphilis, HIV, meningitis.",
            "Vascular: **AICA infarct** through the labyrinthine artery.",
            "Tumour: **vestibular schwannoma**, which can present suddenly.",
            "Autoimmune: Cogan syndrome, lupus, GPA.",
            "Trauma, diving or straining: **perilymph fistula**.",
            "Drugs: aminoglycosides, cisplatin, loop diuretics.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The cochlea has an **end-artery** supply with no collaterals.",
            "Failure of the **stria vascularis** stops hair cell amplification.",
            "Hair cells **do not regenerate**, so treatment must be early.",
            "Vertigo means wider labyrinth damage and a worse outlook.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "The patient **wakes with one deaf ear** or hears a pop.",
            "**Aural fullness** misleads doctors into treating wax or a cold.",
            "Tinnitus is present in most patients.",
            "Vertigo occurs in roughly a third to a half.",
            "Always record the **exact hour of onset**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Normal drum with sudden deafness is **SSNHL until proved otherwise**.",
            "**Weber goes to the good ear.**",
            "A dead ear can give a **false-negative Rinne**.",
            "No fork: use the **hum test**.",
            "Check vesicles, facial nerve, gait and cerebellar signs.",
            "New deafness with continuous vertigo favours **stroke** (HINTS-plus).",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Audiogram** as soon as possible, within 14 days.",
            "**MRI of the internal auditory meatus** for every confirmed case.",
            "**No routine CT head** and no routine blood panel.",
            "Test for syphilis, HIV or autoimmunity only if suspected.",
            "Check **glucose and BP** before steroid.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Prednisolone 1 mg/kg**, maximum 60 mg, once each morning.",
            "Give for **7-14 days**, then taper over a similar time.",
            "Start within **2 weeks** of onset, the earlier the better.",
            "**HODOKORT**: 250 mg is no better and has more side effects.",
            "Do not give antivirals, vasodilators or betahistine.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Incomplete recovery at **2-6 weeks**: intratympanic steroid.",
            "**Hyperbaric oxygen** is an option only with steroid.",
            "Ramsay Hunt: **valaciclovir 1 g** three times daily for 7 days plus steroid.",
            "Otosyphilis: **IV penicillin G** for 10-14 days.",
            "Uncontrolled diabetes or pregnancy: prefer the **intratympanic** route.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**ENT within 24 hours** if onset was within the past 30 days.",
            "**Within 2 weeks** if older, or worsening over 4-90 days.",
            "Audiogram at the end of treatment and **within 6 months**.",
            "Do the **MRI even if hearing recovers**.",
            "Residual loss: hearing aid, **CROS** or cochlear implant.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AAO-HNSF 2019** is still the reference guideline.",
            "**HODOKORT 2023** supports 60 mg over high-dose steroid.",
            "The trial had **no placebo arm**, so steroid benefit is still unproven.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in SSNHL",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Prednisolone", "1 mg/kg/day oral, maximum 60 mg", "7-14 days, then taper", "High glucose, BP, insomnia, gastritis"],
            ["Dexamethasone intratympanic", "10-24 mg/mL, 0.4-0.8 mL", "Up to 4 injections over 2 weeks", "Pain, vertigo, perforation"],
            ["Hyperbaric oxygen", "2-2.5 atmospheres, 90-120 minutes", "10-20 sessions with steroid", "Barotrauma; not in pneumothorax"],
            ["Valaciclovir (Ramsay Hunt only)", "1 g oral three times daily", "7 days", "Reduce dose in CKD"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Wax", "Blocked canal", "Weber to the bad ear"],
            ["Meniere disease", "Attacks of vertigo, fluctuating loss", "Low-tone audiogram"],
            ["AICA stroke", "Facial palsy, ataxia, vertigo", "Diffusion MRI"],
            ["Ramsay Hunt", "Vesicles, facial palsy", "Clinical"],
            ["Autoimmune", "Both ears over weeks", "ANA, ESR, steroid response"],
            ["Schwannoma", "Poor speech score", "Contrast MRI"],
          ],
        },
        {
          heading: "Siegel recovery criteria",
          columns: ["Grade", "Gain", "Final level"],
          rows: [
            ["Complete", "Any", "Better than 25 dB"],
            ["Partial", "Over 15 dB", "25-45 dB"],
            ["Slight", "Over 15 dB", "Worse than 45 dB"],
            ["None", "Under 15 dB", "No useful change"],
          ],
        },
      ],
      remember: [
        "30 dB, 3 frequencies, 3 days.",
        "Normal drum plus sudden deafness is an emergency.",
        "Weber runs to the good ear.",
        "60 mg is enough; 250 mg only adds harm.",
        "2-6-6: steroid in 2 weeks, salvage to 6 weeks, last audiogram by 6 months.",
        "No CT, no lab panel, no antiviral, no vasodilator.",
        "MRI for all, even after recovery.",
        "Neuritis spares hearing; labyrinthitis and AICA stroke do not.",
      ],
    },
  },
};

export default revision;
