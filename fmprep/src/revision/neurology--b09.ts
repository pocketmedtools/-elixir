import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-compressive-myelopathy": {
    checked: "2026-10",
    updated: [
      "NICE NG234 (September 2023): MRI within 24 h for suspected MSCC, within 1 week for pain alone; dexamethasone 16 mg if neurological signs; single 8 Gy fraction",
      "AO Spine recommendations 2025: surgery is a valid option in mild DCM; anterior and posterior approaches give equivalent outcomes",
      "NTEP extrapulmonary TB training module 2023: spinal TB 2HRZE + 10HRE, 12 months, extendable to 18",
      "CSM-S trial 2021 (ventral or dorsal surgery similar) and CSM-Protect 2021 (riluzole no benefit) reflected",
    ],
    master: {
      heading: "Master revision table - compressive myelopathy",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Cord dysfunction from external pressure**: LMN signs at the level, UMN signs, sensory level and sphincter loss below it."],
        ["Key facts", "**DCM is the commonest adult cord disorder**; diagnosis delayed about 2 years; MSCC in 3-5% of cancer patients; Pott's spine is half of bone TB."],
        ["Causes", "**Extradural**: spondylosis, OPLL, TB, metastasis, abscess, haematoma. **Intradural**: meningioma, neurofibroma. **Intramedullary**: glioma, ependymoma, syrinx."],
        ["Pathophysiology", "Static narrowing (canal under 13 mm relative, under 10 mm absolute) plus movement injury, ischaemia, demyelination, then infarction."],
        ["Grading", "**mJOA**: mild 15-17, moderate 12-14, severe 0-11. Nurick 0-5 for gait. **SINS 7 or more**: surgeon's opinion."],
        ["Clinical features", "Clumsy hands, buttons, unsteady gait, Lhermitte. MSCC: night and lying-down pain. TB: fever, weight loss, gibbus."],
        ["Examination", "**Hoffmann, inverted supinator jerk (C5-C6)**, clonus, Babinski, finger escape, grip-and-release under 20 in 10 s, Romberg."],
        ["Differential", "Carpal tunnel, **MND (no sensory loss)**, B12 deficiency, transverse myelitis, MS, GBS, parasagittal meningioma."],
        ["Investigations", "**MRI** (whole spine for TB or cancer; within 24 h if neurological signs); CT for OPLL; CBNAAT and histology for TB; B12, PSA, myeloma screen."],
        ["DCM treatment", "**Moderate or severe: surgery.** Mild: surgery or supervised rehabilitation. No myelopathy: no prophylactic surgery."],
        ["MSCC treatment", "**Dexamethasone 16 mg**, then surgery plus radiotherapy if fit, or **single 8 Gy within 24 h**."],
        ["Pott's treatment", "**2HRZE + 10HRE**, brace, neurological chart; surgery if no recovery in 3-4 weeks, worsening, instability or doubt."],
        ["Prognosis", "20-62% of DCM worsens over 3-6 years. **Walking before treatment predicts walking after it.**"],
        ["Do not", "Manipulate or apply traction, rely on X-ray, scan only the lumbar spine, or do LP below a block."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected cord compression in the OPD",
        steps: [
          { label: "Limb stiffness, clumsy hands or band-like pain", detail: "Test gait, reflexes, plantars, sensory level, bladder" },
          { label: "UMN signs, sensory level or retention?", detail: "Yes: cord lesion. Areflexia may be spinal shock", tone: "decision" },
          { label: "Fast onset, cancer, fever or anticoagulant?", detail: "Yes: same-day transfer, whole-spine MRI within 24 h", tone: "warn" },
          { label: "Slow onset, stable, over 45 years", detail: "Urgent cervical MRI and spinal opinion; mJOA score" },
          { label: "No compression on MRI", detail: "Think B12, myelitis, MS, MND, HIV; MRI brain" },
          { label: "Compression confirmed: treat the cause", detail: "Surgery, ATT, radiotherapy or antibiotics", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Treatment by cause",
        root: "Compression confirmed on MRI",
        arms: [
          { label: "Degenerative (DCM)", steps: ["mJOA 14 or less: surgery", "mJOA 15-17: surgery or supervised rehabilitation", "No myelopathy: observe"] },
          { label: "Metastasis", tone: "warn", steps: ["Dexamethasone 16 mg if neurological signs", "Fit, single level: surgery plus radiotherapy", "Otherwise single 8 Gy within 24 h"] },
          { label: "Pott's spine", steps: ["2HRZE + 10HRE, up to 18 months", "Brace and neurological chart", "Surgery if no recovery in 3-4 weeks or worsening"] },
          { label: "Epidural abscess", tone: "warn", steps: ["Blood cultures", "Vancomycin plus ceftriaxone IV", "Urgent drainage if any deficit"] },
        ],
      },
      {
        kind: "compare",
        heading: "Extramedullary or intramedullary?",
        columns: ["Feature", "Extramedullary", "Intramedullary"],
        rows: [
          ["Root pain", "Early and common", "Rare; burning, poorly localised"],
          ["Sensory loss", "Ascends from below; early sacral loss", "Dissociated; sacral sparing"],
          ["Sphincters", "Late", "Early"],
          ["UMN signs", "Early, marked", "Later"],
          ["Muscle wasting", "One or two segments", "Many segments"],
          ["Examples", "Disc, TB, metastasis, meningioma", "Syrinx, ependymoma, astrocytoma"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Compressive myelopathy** is cord dysfunction from outside pressure; it is often reversible if found early.",
            "**DCM** (cervical spondylotic myelopathy) is the commonest cord disorder in adults over 50.",
            "Diagnosis is delayed by about **2 years**, often mislabelled as carpal tunnel syndrome.",
            "**MSCC** occurs in 3-5% of cancer patients; in about one in five it is the first sign.",
            "**Pott's spine** is about half of all bone and joint TB in India.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Extradural**: spondylosis, OPLL, TB, metastasis, abscess, haematoma, trauma.",
            "**Intradural extramedullary**: meningioma and neurofibroma, both very treatable.",
            "**Indian extras**: OPLL, atlantoaxial dislocation and skeletal fluorosis.",
            "MSCC primaries: **breast, lung, prostate**, then kidney, myeloma and lymphoma.",
            "Abscess risks: **diabetes**, injecting drugs, dialysis, recent spinal procedure.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Canal below **13 mm** is relative stenosis; below **10 mm** is absolute stenosis.",
            "Neck movement adds repeated injury to a narrow canal.",
            "Ischaemia causes demyelination and loss of anterior horn cells.",
            "**LMN signs at the level, UMN signs below it.**",
            "Dexamethasone works by reducing **vasogenic oedema** around metastasis.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**mJOA**: mild 15-17, moderate 12-14, severe 0-11.",
            "**Nurick** grades gait from 0 (root signs only) to 5 (chair-bound).",
            "**SINS**: 0-6 stable, 7-12 potentially unstable, 13-18 unstable.",
            "**Pott's paraplegia**: early onset recovers well; late onset recovers poorly.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Clumsy hands, trouble with **buttons and coins**, unsteady gait; neck pain may be absent.",
            "**Lhermitte**: electric shock down the spine on neck flexion.",
            "**MSCC pain** is worse lying flat, at night and on coughing; weakness follows.",
            "**Hoffmann and inverted supinator jerk** point to the cervical cord.",
            "**Babinski and clonus** are specific but often absent early.",
            "**Grip-and-release** under 20 in 10 seconds is abnormal.",
            "Find the **sensory level**: T4 nipple, T10 umbilicus.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Carpal tunnel**: normal reflexes and gait.",
            "**Motor neuron disease**: no sensory loss, tongue fasciculation.",
            "**B12 deficiency**: absent ankle jerks with extensor plantars.",
            "**Myelitis, MS, NMOSD**: hours to days, no compression on MRI.",
            "**Cauda equina**: flaccid legs and saddle numbness.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**MRI is the key test**; do not trust a normal X-ray.",
            "Suspected MSCC with neurological signs: whole-spine MRI **within 24 hours**.",
            "Pain alone in a cancer patient: MRI **within 1 week**.",
            "**TB destroys the disc**; metastasis spares it.",
            "Biopsy for **CBNAAT, culture and histology** before ATT where possible.",
            "Send B12, HIV, calcium, PSA and a myeloma screen as needed.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Moderate or severe DCM: surgery.** Mild DCM: surgery or supervised rehabilitation.",
            "Compression without symptoms: **no prophylactic surgery**.",
            "**MSCC**: dexamethasone 16 mg, then surgery plus radiotherapy or single 8 Gy.",
            "**Pott's spine**: 2HRZE + 10HRE, brace, neurological chart.",
            "Operate in Pott's if no recovery in **3-4 weeks**, worsening, instability or doubt.",
            "**Epidural abscess**: vancomycin plus ceftriaxone and urgent drainage.",
            "No manipulation or traction when cord signs are present.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Same-day referral**: new leg weakness, sensory level, retention, fever with back pain.",
            "Watch for pressure ulcers, urinary infection, DVT and spasticity.",
            "Lesions at or above T6 risk **autonomic dysreflexia**.",
            "**20-62%** of untreated DCM worsens over 3-6 years.",
            "Mild DCM: review every **3-6 months** with mJOA.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE NG234 (2023)**: 24-hour MRI, dexamethasone only with neurological signs, single 8 Gy fraction.",
            "**AO Spine 2025**: surgery is a valid option in mild DCM.",
            "**NTEP module 2023**: spinal TB for 12 months, up to 18.",
            "**Riluzole** added to surgery showed no benefit (CSM-Protect 2021).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in compressive myelopathy",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Dexamethasone", "16 mg oral or IV, then 16 mg daily", "Until surgery or radiotherapy, then taper", "High glucose, GI bleed; care if lymphoma likely"],
            ["HRZE then HRE", "Weight-band FDC once daily", "2 + 10 months, up to 18", "Hepatitis, optic neuritis, neuropathy"],
            ["Vancomycin + ceftriaxone", "15-20 mg/kg IV 8-12 hourly + 2 g IV 12 hourly", "At least 6 weeks", "Kidney injury, allergy"],
            ["Baclofen", "5 mg TDS, up to 30-60 mg/day", "Long term, review", "Sedation; never stop suddenly"],
            ["Pregabalin", "75-150 mg BD", "Review at 8 weeks", "Dizziness, falls; reduce in CKD"],
            ["Zoledronic acid", "4 mg IV over 15 min", "Every 4 weeks", "Low calcium, jaw necrosis; avoid CrCl under 30"],
          ],
        },
        {
          heading: "Which cause is it?",
          columns: ["Cause", "Tempo", "Clue", "Disc"],
          rows: [
            ["DCM", "Months to years", "Clumsy hands, Hoffmann", "Narrow"],
            ["Pott's spine", "Weeks to months", "Gibbus, evening fever", "Destroyed"],
            ["Metastasis", "Days to weeks", "Night pain, known cancer", "Spared"],
            ["Epidural abscess", "Hours to days", "Fever, diabetes", "Often infected"],
            ["Epidural haematoma", "Minutes to hours", "Anticoagulant, sudden pain", "Normal"],
          ],
        },
        {
          heading: "mJOA grade and action",
          columns: ["Grade", "mJOA", "Action"],
          rows: [
            ["No myelopathy", "18", "Observe, teach warning signs"],
            ["Mild", "15-17", "Surgery or supervised rehabilitation"],
            ["Moderate", "12-14", "Surgery"],
            ["Severe", "0-11", "Surgery without delay"],
          ],
        },
      ],
      remember: [
        "**Clumsy hands plus unsteady gait** is DCM until proved otherwise.",
        "**16-24-8** for MSCC: 16 mg dexamethasone, 24-hour MRI, 8 Gy.",
        "**TB destroys the disc; cancer respects the disc.**",
        "**Inverted supinator jerk** means C5-C6.",
        "**15-12-11**: mild from 15, moderate from 12, severe at 11 or below.",
        "Spastic legs need a **cervical and thoracic MRI**, not a lumbar one.",
        "**Walking in, walking out**: treat before walking is lost.",
      ],
    },
  },
};

export default revision;
