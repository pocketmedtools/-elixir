import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-stroke-secondary-prevention": {
    checked: "2026-10",
    updated: [
      "INSPIRES 2023: DAPT window extended to 72 hours for mild atherosclerotic stroke or high-risk TIA",
      "ELAN 2023 and OPTIMAS 2024: early DOAC start after AF-related stroke; ESC AF 2024 endorses early initiation",
      "ESC AF 2024: AF-CARE pathway and CHA2DS2-VA score; no antiplatelet added to anticoagulant",
      "ARCADIA 2024: apixaban not better than aspirin in atrial cardiopathy; ESUS stays on antiplatelet",
      "ESVS 2023 carotid guideline: CEA within 14 days for symptomatic 50-99%; CEA preferred over 70 years",
      "AHA/ACC 2025 hypertension guideline: BP target below 130/80 mmHg",
      "CREST-2 2025: stenting plus intensive medical therapy helped asymptomatic severe carotid stenosis",
      "LAI 2023: atherosclerotic stroke is very high risk with LDL goal below 50 mg/dL",
    ],
    master: {
      heading: "Secondary prevention after stroke and TIA in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Mechanism-directed measures after stroke/TIA to prevent recurrence; up to 80% risk reduction combined"],
        ["Burden", "1 in 4 strokes recurrent; 5% stroke at 1 year after TIA, half in first 2 days; India 1.3 million strokes/year"],
        ["Classify mechanism", "TOAST: large artery, cardioembolic, small vessel, other determined, undetermined (ESUS)"],
        ["Work-up", "MRI DWI, carotid Doppler/CTA within 24 h, ECG + 72 h to 30 days monitoring, echo, lipids, HbA1c, eGFR"],
        ["Non-cardioembolic", "Single antiplatelet lifelong: aspirin 75-150 mg or clopidogrel 75 mg or aspirin-dipyridamole"],
        ["Minor stroke / high-risk TIA", "DAPT within 24 h (to 72 h INSPIRES): clopidogrel load + aspirin 21 days, or ticagrelor + aspirin 30 days"],
        ["Atrial fibrillation", "DOAC preferred, start early (ELAN); warfarin INR 2-3 for rheumatic MS or mechanical valve"],
        ["Lipids", "Atorvastatin 40-80 mg; LDL below 70 mg/dL (LAI below 50); add ezetimibe then PCSK9i"],
        ["Blood pressure", "Below 130/80; ACE-I/ARB + thiazide-like (PROGRESS cut recurrence 28%)"],
        ["Carotid", "Symptomatic 70-99%: CEA within 14 days; 50-69% consider; under 50% medical; CAS if under 70"],
        ["Special causes", "PFO closure age 18-60 embolic stroke; dissection antiplatelet 3-6 months; APS warfarin"],
        ["Lifestyle", "Stop tobacco, 150 min exercise, salt under 5 g, Mediterranean diet, weight loss, stop combined OCP/HRT"],
        ["Follow-up", "2 weeks, 3 months, then 3-6 monthly; lipids at 4-12 weeks; DOAC renal check yearly"],
        ["Latest", "INSPIRES 2023, ELAN 2023, OPTIMAS 2024, ESC AF 2024, ARCADIA 2024, ESVS 2023, AHA/ACC 2025"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up after stroke or TIA: find the mechanism",
        steps: [
          { label: "Stroke or TIA confirmed; mimics excluded", detail: "Check glucose; CT or MRI excludes haemorrhage" },
          { label: "MRI with DWI", detail: "Infarct on DWI turns a TIA into a minor stroke" },
          { label: "Neck vessel imaging within 24 hours", detail: "Carotid Doppler, CTA or MRA; NASCET grading", tone: "decision" },
          { label: "ECG and rhythm monitoring", detail: "At least 72 hours; 30 days or loop recorder if cryptogenic" },
          { label: "Echo; bubble study if young", detail: "LV thrombus, valve disease, PFO" },
          { label: "Assign TOAST subtype", detail: "Plan prevention to match mechanism", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Antithrombotic choice by mechanism",
        root: "Ischaemic stroke or TIA",
        arms: [
          { label: "Minor stroke / high-risk TIA", tone: "decision", steps: ["NIHSS 3 or less or ABCD2 4+", "Clopidogrel + aspirin 21 days", "Then single antiplatelet lifelong"] },
          { label: "Non-cardioembolic, not minor", steps: ["Aspirin 75-150 mg or clopidogrel 75 mg", "Lifelong", "No long-term DAPT"] },
          { label: "Atrial fibrillation", tone: "warn", steps: ["DOAC started early (ELAN)", "Warfarin if rheumatic MS or mechanical valve", "No added aspirin"] },
          { label: "ESUS", steps: ["Antiplatelet", "Prolonged rhythm monitoring", "PFO closure if 18-60 and PFO causal"] },
        ],
      },
      {
        kind: "ladder",
        heading: "LDL lowering ladder after ischaemic stroke",
        steps: [
          { label: "Lifestyle and diet", detail: "Salt and saturated fat down, exercise 150 min/week" },
          { label: "High-intensity statin", detail: "Atorvastatin 40-80 mg or rosuvastatin 20-40 mg" },
          { label: "Recheck LDL at 4-12 weeks", detail: "Target below 70 mg/dL; LAI below 50", tone: "decision" },
          { label: "Add ezetimibe 10 mg", detail: "If above target on maximal statin" },
          { label: "Add PCSK9 inhibitor", detail: "Atherosclerotic stroke still above target", tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Secondary prevention** means everything done after a stroke or TIA to stop the next event.",
            "About **1 in 4 strokes** is a recurrent stroke.",
            "Risk is **front-loaded**: half of early strokes after TIA occur within 2 days.",
            "Combining all measures cuts recurrence by up to **80%**.",
            "India has about **1.3 million strokes** a year, a decade younger than the West.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Hypertension** is the biggest modifiable risk factor (INTERSTROKE).",
            "Classify the stroke by **TOAST**: large artery, cardioembolic, small vessel, other, undetermined.",
            "**Rheumatic mitral stenosis with AF** is a key Indian cardioembolic source.",
            "In the young, think **dissection, PFO, APS, vasculitis**, TB and syphilis.",
            "**ESUS** is an embolic-looking stroke with no source after standard work-up.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Arterial plaque forms **platelet-rich** clot, so use **antiplatelets**.",
            "AF forms **fibrin-rich** clot in the atrial appendage, so use **anticoagulants**.",
            "**Clopidogrel** needs CYP2C19 activation; many Asians are poor activators.",
            "Lacunar stroke comes from hypertensive small-vessel disease, so **BP control** matters most.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**MRI with DWI** shows infarct in about a third of TIAs.",
            "**Carotid Doppler** within 24 hours for anterior circulation events.",
            "**Rhythm monitoring** at least 72 hours; 30 days if cryptogenic.",
            "**Echo**; add a bubble study in young cryptogenic stroke.",
            "Bloods: **lipids, HbA1c, eGFR**, CBC; APLA and VDRL in the young.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Non-cardioembolic: **aspirin 75-150 mg or clopidogrel 75 mg** lifelong.",
            "Minor stroke or high-risk TIA: **clopidogrel plus aspirin for 21 days**, then one drug.",
            "AF: **DOAC** such as apixaban 5 mg twice daily, started early.",
            "**Atorvastatin 40-80 mg**, aiming for LDL below 70 mg/dL.",
            "BP target **below 130/80**, using ACE inhibitor plus thiazide-like diuretic.",
            "Stop all **tobacco**; exercise 150 minutes a week; salt under 5 g.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "LDL still high: add **ezetimibe**, then a **PCSK9 inhibitor**.",
            "**Ticagrelor plus aspirin** suits CYP2C19 poor metabolisers.",
            "Intracranial stenosis 70-99%: **DAPT for 90 days**, no stenting first.",
            "**PFO closure** for age 18-60 with embolic stroke and no other cause.",
            "**Warfarin** for rheumatic MS, mechanical valves and antiphospholipid syndrome.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Symptomatic carotid **70-99%**: endarterectomy within **14 days**.",
            "Carotid **50-69%**: consider surgery; under 50%: medical therapy only.",
            "**Stenting** suits under 70 years or a hostile neck.",
            "Start DOAC early: within 48 hours for minor stroke, day 6-7 for major (ELAN).",
            "Give aspirin as a **bridge** until the DOAC starts.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Elderly: **apixaban 2.5 mg** only if 2 of age 80+, weight 60 kg or less, creatinine 1.5+.",
            "CKD: avoid **dabigatran** below CrCl 30; prefer apixaban.",
            "Pregnancy: **low-dose aspirin** or LMWH; avoid statins, DOACs and warfarin.",
            "Endocarditis with stroke: **no anticoagulant**; antibiotics and surgery.",
            "Stop **combined pill and HRT** after ischaemic stroke.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Bleeding** is the main harm of DAPT and anticoagulants.",
            "Use **pantoprazole**, not omeprazole, with clopidogrel.",
            "New headache or drowsiness on antithrombotics needs **urgent CT**.",
            "**Crescendo TIA** despite treatment needs same-day review.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **2 weeks, 3 months**, then every 3-6 months.",
            "Check **lipids at 4-12 weeks** after any statin change.",
            "On a DOAC, check **renal function** at least yearly.",
            "No car driving for **1 month** after TIA or stroke.",
            "Link to the **NP-NCD clinic** for BP, diabetes and drug supply.",
          ],
        },
      ],
      tables: [
        {
          heading: "Secondary prevention drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Aspirin", "75-150 mg oral OD (load 150-325 mg)", "Lifelong", "GI bleed, dyspepsia"],
            ["Clopidogrel", "Load 300-600 mg, then 75 mg oral OD", "DAPT 21 days, then lifelong alone", "Bleeding; avoid omeprazole"],
            ["Ticagrelor", "Load 180 mg, then 90 mg oral BD", "With aspirin 30 days", "Dyspnoea, bleeding"],
            ["Apixaban", "5 mg oral BD (2.5 mg if 2 criteria)", "Lifelong in AF", "Bleeding; not in MS or mechanical valve"],
            ["Warfarin", "Titrate to INR 2-3", "Lifelong; INR monthly", "Bleeding, interactions, teratogenic"],
            ["Atorvastatin", "40-80 mg oral OD", "Lifelong", "Myalgia, raised enzymes"],
            ["Ezetimibe", "10 mg oral OD", "Add-on, lifelong", "Mild GI upset"],
            ["Perindopril + indapamide", "4 mg + 2.5 mg oral OD", "Lifelong", "Cough, hyperkalaemia, hyponatraemia"],
          ],
        },
        {
          heading: "TOAST subtype and plan",
          columns: ["Subtype", "Clue", "Prevention"],
          rows: [
            ["Large artery", "Stenosis 50% or more", "DAPT short term, statin, CEA if 70-99%"],
            ["Cardioembolic", "AF, MS, LV thrombus", "DOAC or warfarin"],
            ["Small vessel", "Lacune under 15 mm", "BP control, antiplatelet, statin"],
            ["Other determined", "Dissection, APS, PFO", "Treat the cause"],
            ["Undetermined / ESUS", "No source found", "Antiplatelet, long rhythm monitoring"],
          ],
        },
        {
          heading: "Carotid stenosis decisions",
          columns: ["NASCET stenosis", "Symptomatic", "Asymptomatic"],
          rows: [
            ["Under 50%", "Medical therapy", "Medical therapy"],
            ["50-69%", "Consider CEA within 14 days", "Medical therapy"],
            ["70-99%", "CEA within 14 days", "Medical therapy; selected stenting"],
            ["Occlusion", "No surgery", "No surgery"],
          ],
        },
      ],
      remember: [
        "**Platelets for arteries, fibrin for atria**: antiplatelet versus anticoagulant.",
        "**DAPT 21 days**; 90 days only for intracranial stenosis.",
        "**AF plus stroke means anticoagulate**; no need to calculate CHA2DS2-VASc.",
        "**Rheumatic MS means warfarin**, never a DOAC.",
        "**CEA within 2 weeks** for symptomatic 70-99% stenosis.",
        "**LDL below 70, BP below 130/80**.",
        "**ESUS gets aspirin**: three anticoagulant trials failed.",
        "ABCDE: Antithrombotic, BP, Cholesterol and Cigarettes, Diabetes and Diet, Exercise.",
      ],
    },
  },
  "neurology-acute-weakness-paraplegia": {
    checked: "2026-10",
    updated: [
      "NICE NG234 2023: whole-spine MRI within 24 hours and dexamethasone 16 mg for suspected MSCC; SINS for stability",
      "MOGAD international panel criteria 2023: MOG-IgG by cell-based assay separates MOGAD from NMOSD",
      "McDonald 2024 revision: optic nerve as a fifth site; central vein sign and kappa free light chains",
      "AO Spine-Praxis 2024: early decompression within 24 hours; MAP 75-80 to 90-95 mmHg for 3-7 days",
      "MoHFW NAP-SE 2024: national action plan for snakebite envenoming",
      "India TB Report 2024: about 2.8 million TB cases; spinal TB ATT is 12 months under NTEP, extendable to 18",
    ],
    master: {
      heading: "Acute weakness and paraplegia in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Loss of power over minutes to 4 weeks; paraplegia both legs, quadriplegia all four limbs"],
        ["Step 1", "True weakness? Then pattern: hemi, para, quadri, proximal, ocular-bulbar"],
        ["Step 2: level", "UMN vs LMN; sensory level and early bladder mean cord; spinal shock looks LMN"],
        ["Step 3: tempo", "Minutes vascular; hours-days inflammatory, infective, metabolic; weeks compressive"],
        ["Compressive causes", "Trauma, metastasis (MSCC), Pott's spine, epidural abscess or haematoma, disc, tumour"],
        ["Non-compressive", "Transverse myelitis (MS, NMOSD, MOGAD), cord infarction, B12, HIV, syphilis"],
        ["Mimics", "GBS, hypokalaemia, myasthenic crisis, krait bite, organophosphate, cerebral paraplegia"],
        ["First tests", "Glucose, K, Ca, Mg, CK, ECG, ABG, FVC; urgent whole-spine MRI with gadolinium"],
        ["MSCC", "Dexamethasone 16 mg, MRI within 24 h, surgery plus RT or RT 8 Gy single fraction"],
        ["Pott's spine", "CT-guided biopsy with CBNAAT; ATT 12 months; Tuli middle path, surgery if no recovery in 3-4 weeks"],
        ["Transverse myelitis", "IV methylprednisolone 1 g x 5 days; plasma exchange if no response; AQP4/MOG tests"],
        ["Hypokalaemic paralysis", "KCl oral 20-30 mmol every 30-60 min or IV 10 mmol/h in saline; propranolol for TPP"],
        ["General care", "Respiratory watch (20-30-40 rule), catheter, 2-hourly turns, LMWH, autonomic dysreflexia"],
        ["Latest", "NICE NG234 2023, MOGAD 2023, McDonald 2024, AO Spine 2024, NAP-SE 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute paraplegia: bedside to diagnosis",
        steps: [
          { label: "Airway, breathing, bulbar check", detail: "Single-breath count, neck flexion; FVC under 20 mL/kg means ICU", tone: "warn" },
          { label: "Glucose, potassium, ECG", detail: "K under 3.0 with U waves points to hypokalaemic paralysis" },
          { label: "UMN or LMN? Sensory level? Bladder?", detail: "Level plus bladder means cord, even if flaccid (spinal shock)", tone: "decision" },
          { label: "Urgent whole-spine MRI with gadolinium", detail: "Within 24 hours; CT myelogram if MRI unavailable" },
          { label: "Compressive lesion", detail: "MSCC, Pott's spine, abscess: decompress or treat cause", tone: "warn" },
          { label: "No compression", detail: "CSF, AQP4/MOG IgG, B12, HIV, VDRL; NCS for GBS", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Compressive versus non-compressive myelopathy",
        root: "Cord lesion on MRI",
        arms: [
          { label: "Compressive", tone: "warn", steps: ["Metastasis: dexamethasone, surgery or radiotherapy", "Pott's spine: ATT, surgery if no recovery in 3-4 weeks", "Epidural abscess: drain plus IV antibiotics"] },
          { label: "Inflammatory", tone: "decision", steps: ["Transverse myelitis: methylprednisolone 1 g x 5 days", "Plasma exchange if no response", "LETM: test AQP4 and MOG"] },
          { label: "Vascular or metabolic", steps: ["Cord infarction: antiplatelet, BP support", "B12 deficiency: IM hydroxocobalamin", "HIV, syphilis: specific therapy"] },
        ],
      },
      {
        kind: "compare",
        heading: "Cord compression vs GBS vs hypokalaemic paralysis",
        columns: ["Feature", "Cord compression", "GBS", "Hypokalaemic paralysis"],
        rows: [
          ["Onset", "Days to weeks, back pain first", "Days, ascending", "Hours, often on waking"],
          ["Sensory", "Sensory level", "Glove-stocking, no level", "Normal"],
          ["Bladder", "Early retention", "Usually spared", "Spared"],
          ["Reflexes", "Brisk later; absent in spinal shock", "Absent", "Reduced"],
          ["Key test", "Whole-spine MRI", "NCS, CSF protein", "Serum K, ECG"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Acute weakness** develops over minutes to 4 weeks.",
            "**Paraplegia** affects both legs; quadriplegia affects all four limbs.",
            "**AFP surveillance** covers every child under 15 with floppy weakness.",
            "**MSCC** affects 3-5% of cancer patients and is the first sign in 20%.",
            "**Pott's spine** is a leading non-traumatic cause of paraplegia in India.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Compressive**: trauma, metastasis, TB spine, epidural abscess, haematoma, disc.",
            "**Non-compressive**: transverse myelitis, NMOSD, MOGAD, cord infarction, B12 deficiency.",
            "**Nerve, junction, muscle**: GBS, myasthenic crisis, krait bite, hypokalaemia.",
            "Indian endemic causes: **lathyrism and fluorosis**, both slowly progressive.",
            "**Thyrotoxic periodic paralysis** affects young Asian men.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**UMN lesions** give spasticity, brisk reflexes and an upgoing plantar.",
            "**LMN lesions** give flaccidity, areflexia, wasting and fasciculations.",
            "**Spinal shock**: acute cord lesion is flaccid and areflexic for days to weeks.",
            "Sensory level sits **1-2 segments below** the true lesion.",
            "Low potassium **hyperpolarises** muscle and makes it inexcitable.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Tempo**: minutes vascular, hours-days inflammatory or metabolic, weeks compressive.",
            "**Back pain before weakness** suggests metastasis or TB.",
            "Fever with severe back pain suggests **epidural abscess**.",
            "Hiccups or visual loss with myelitis suggests **NMOSD**.",
            "Waking weak after a carbohydrate meal suggests **periodic paralysis**.",
            "Ptosis first after a night bite suggests **krait envenoming**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Check **single-breath count** and neck flexion power first.",
            "Map a **sensory level**: T4 nipple, T10 umbilicus, L1 groin.",
            "Feel for a **full bladder** and test anal tone.",
            "Inspect the spine for **gibbus and cold abscess**.",
            "**Anterior spinal artery** syndrome spares vibration and position sense.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Bedside: **glucose, potassium, ECG**, CK, ABG.",
            "**Whole-spine MRI with gadolinium** within 24 hours.",
            "TB spine: **CT-guided biopsy** with CBNAAT and culture.",
            "Myelitis: CSF, **AQP4 and MOG antibodies**, B12, HIV, VDRL.",
            "Hypokalaemia: **TSH**, urine K to creatinine ratio, ABG.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Suspected MSCC: **dexamethasone 16 mg** at once, then MRI.",
            "Hypokalaemia: **oral KCl** if swallowing; IV 10 mmol/h in saline.",
            "In periodic paralysis give **modest potassium** and recheck often.",
            "TPP: **propranolol 3 mg/kg** oral, then treat the thyroid.",
            "Myelitis: **methylprednisolone 1 g IV** daily for 5 days.",
            "Catheterise retention and **turn every 2 hours**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Intubate by the **20-30-40 rule**: FVC, inspiratory and expiratory pressures.",
            "MSCC: **surgery plus radiotherapy**, or radiotherapy alone, within 24 hours.",
            "Pott's spine: **ATT 12 months** (up to 18); surgery if no recovery after 3-4 weeks.",
            "Epidural abscess: **drainage plus vancomycin and ceftriaxone** for 6-8 weeks.",
            "Myelitis not improving: **plasma exchange**, 5-7 sessions.",
            "Lesion above T6: watch for **autonomic dysreflexia**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Children: notify **every AFP case** and send two stool samples.",
            "Elderly fall: think **central cord syndrome** in a spondylotic neck.",
            "Diabetics on dexamethasone need **glucose monitoring**.",
            "CKD: replace potassium **slowly** with frequent checks.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **same day** for any sensory level, sphincter change or breathing difficulty.",
            "Spinal TB: **monthly review** of weight, neurology and drug toxicity.",
            "After myelitis: brain MRI and antibody tests to judge **MS or NMOSD** risk.",
            "Cord injury: yearly **renal ultrasound**, skin and bone checks.",
          ],
        },
      ],
      tables: [
        {
          heading: "Acute weakness drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Dexamethasone", "16 mg oral or IV, then 16 mg daily", "Until definitive treatment", "Hyperglycaemia, GI bleed; hold if lymphoma suspected"],
            ["Methylprednisolone", "1 g IV daily", "5 days", "Hyperglycaemia, infection, mood change"],
            ["Potassium chloride", "Oral 20-30 mmol every 30-60 min; IV 10 mmol/h in saline", "Until K above 3.0-3.5", "Rebound hyperkalaemia, phlebitis"],
            ["Propranolol", "3 mg/kg oral in TPP attack", "Until euthyroid", "Bronchospasm, bradycardia"],
            ["Acetazolamide", "125-1000 mg/day oral", "Long term", "Paraesthesia, kidney stones"],
            ["ATT (HRZE then HRE)", "Weight-band FDC oral daily", "12 months for spinal TB (up to 18)", "Hepatitis, optic neuritis, gout"],
            ["Baclofen", "5 mg TDS up to 20 mg QID oral", "Long term", "Drowsiness; do not stop abruptly"],
            ["Enoxaparin", "40 mg SC once daily", "Until mobile", "Bleeding; adjust in CKD"],
          ],
        },
        {
          heading: "UMN versus LMN",
          columns: ["Feature", "UMN", "LMN"],
          rows: [
            ["Tone", "Spastic", "Flaccid"],
            ["Reflexes", "Brisk, clonus", "Absent"],
            ["Plantar", "Extensor", "Flexor or mute"],
            ["Wasting", "Little", "Marked"],
            ["Fasciculations", "None", "Present"],
          ],
        },
        {
          heading: "Spinal cord syndromes",
          columns: ["Syndrome", "Lost", "Spared", "Cause"],
          rows: [
            ["Brown-Sequard", "Same-side power and position; opposite-side pain", "Other modalities on each side", "Stab, eccentric tumour"],
            ["Anterior cord", "Power, pain, temperature", "Vibration, position", "Aortic surgery"],
            ["Central cord", "Arms more than legs; cape pain loss", "Legs relatively", "Hyperextension, syrinx"],
            ["Posterior cord", "Vibration, position", "Power, pain", "B12 deficiency, tabes"],
          ],
        },
      ],
      remember: [
        "**Sensory level plus bladder means cord** until MRI says otherwise.",
        "**Spinal shock** is flaccid, not GBS.",
        "**Back pain plus cancer** means MSCC until proved otherwise.",
        "**Anterior spinal artery spares the dorsal columns**.",
        "**Tuli middle path**: ATT first, surgery if no recovery in 3-4 weeks.",
        "**LETM 3 or more segments**: think NMOSD.",
        "**Potassium in saline, never dextrose**.",
        "**20-30-40 rule** for intubation in neuromuscular weakness.",
      ],
    },
  },
};

export default revision;
