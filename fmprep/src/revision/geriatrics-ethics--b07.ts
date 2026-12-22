import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-palliative-emergencies": {
    checked: "2026-10",
    updated: [
      "NICE NG234 (2023) replaced CG75: MRI whole spine within 24 hours for suspected MSCC with neurology, within 1 week for pain alone.",
      "NICE NG234 (2023): dexamethasone 16 mg only when neurological symptoms or signs are present; SINS used to judge spinal stability.",
      "Endocrine Society hypercalcaemia of malignancy guideline (2023): denosumab or IV bisphosphonate first line; denosumab for refractory HCM; steroids for calcitriol-mediated HCM.",
      "Endocrine Society (2023): loop diuretics not routine in hypercalcaemia; only for fluid overload after rehydration.",
      "SCORAD III (2019): single 8 Gy radiotherapy fraction acceptable for most MSCC not having surgery.",
    ],
    master: {
      heading: "Palliative care emergencies - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acute, often reversible complication of advanced illness threatening life or function within hours to days; classic three - HCM, SVCO, MSCC"],
        ["Burden", "HCM historically up to 20-30% of advanced cancer; MSCC 3-5% of cancers (20% first presentation); SVCO 60-85% malignant; India about 15 lakh new cancers a year (ICMR-NCRP)"],
        ["HCM mechanism", "PTHrP humoral 80%; local osteolytic 20%; calcitriol (lymphoma) 1%; ectopic PTH rare; PTH suppressed"],
        ["HCM features and grade", "Thirst, polyuria, constipation, drowsiness, delirium, short QT; mild under 12, moderate 12-14, severe over 14 mg/dL corrected"],
        ["HCM treatment", "Stop calcium, vitamin D, thiazides; IV saline to urine 100-150 mL/h; zoledronic acid 4 mg IV; calcitonin 4 IU/kg 12-hourly if severe; denosumab 120 mg SC if refractory; prednisolone for lymphoma"],
        ["SVCO causes", "Lung cancer 70-75%, lymphoma 10-15%, thymoma, germ cell; catheter or pacemaker thrombosis; TB mediastinitis"],
        ["SVCO features and grade", "Facial swelling, dyspnoea, plethora, chest wall collaterals, Pemberton's sign; Yu grade 4 = stridor, confusion, syncope"],
        ["SVCO management", "CECT thorax; biopsy before steroids; grade 4 immediate stent; chemo for SCLC/lymphoma, RT for NSCLC; anticoagulate catheter clot"],
        ["MSCC features", "Back pain first in 95% - night, lying flat, band-like; weakness, sensory level, bladder and bowel late; thoracic 60-70%"],
        ["MSCC investigation", "MRI whole spine within 24 h if neurology, 1 week if pain only (NICE NG234 2023); CT if MRI not possible"],
        ["MSCC management", "Dexamethasone 16 mg + PPI + glucose check; neutral spine; surgery + RT (fit, single level, unstable, over 3 months) or RT 8 Gy; within 24 h"],
        ["Prognosis", "HCM median survival weeks-months; MSCC 3-6 months; walking at diagnosis predicts walking after"],
        ["Goals of care", "Decide with patient and family; in last days of life comfort over correction; advance care plan; NPPC under NP-NCD"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected MSCC - back pain to treatment",
        caption: "NICE NG234 2023",
        steps: [
          { label: "Cancer patient with new back pain", detail: "Night pain, worse lying flat, band-like, coughing", tone: "neutral" },
          { label: "Neurological symptoms or signs?", detail: "Weakness, sensory level, bladder or bowel change", tone: "decision" },
          { label: "No - pain only", detail: "MRI whole spine within 1 week; safety-net advice", tone: "neutral" },
          { label: "Yes - suspected MSCC", detail: "Dexamethasone 16 mg stat + PPI; neutral spine, log-roll", tone: "warn" },
          { label: "MRI whole spine within 24 hours", detail: "CT or CT myelography if MRI not possible", tone: "warn" },
          { label: "SINS and Bilsky grade; MDT decision", detail: "SINS 7 or more: spinal surgeon", tone: "decision" },
          { label: "Surgery + RT, or RT alone within 24 hours", detail: "RT 8 Gy single or 20 Gy in 5; taper steroids 5-7 days", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Hypercalcaemia of malignancy - treatment ladder",
        caption: "Endocrine Society 2023",
        steps: [
          { label: "Stop calcium, vitamin D, thiazides, lithium", detail: "Encourage oral fluids; check goals of care", tone: "neutral" },
          { label: "IV 0.9% saline", detail: "200-300 mL/h to urine 100-150 mL/h; caution in elderly and heart failure", tone: "neutral" },
          { label: "Zoledronic acid 4 mg IV over 15 min", detail: "Or pamidronate 60-90 mg IV; works in 2-4 days", tone: "good" },
          { label: "Severe (over 14 mg/dL): add calcitonin", detail: "4 IU/kg SC or IM 12-hourly for 48-72 hours", tone: "warn" },
          { label: "Refractory or severe CKD: denosumab", detail: "120 mg SC days 1, 8, 15, 29; watch hypocalcaemia", tone: "warn" },
          { label: "Lymphoma (calcitriol): prednisolone", detail: "40-60 mg/day; dialysis if renal failure", tone: "decision" },
        ],
      },
      {
        kind: "branch",
        heading: "SVCO - decide by Yu grade",
        root: "SVCO confirmed on CECT thorax",
        arms: [
          { label: "Grade 4 - life-threatening", tone: "warn", steps: ["Stridor, confusion, syncope, hypotension", "Airway, oxygen, head up", "Immediate endovascular stent"] },
          { label: "Grades 1-3 - stable", tone: "decision", steps: ["Tissue diagnosis before steroids", "SCLC, lymphoma, germ cell: chemotherapy", "NSCLC: radiotherapy or stent"] },
          { label: "Catheter or device thrombosis", tone: "neutral", steps: ["Doppler or venography", "LMWH for at least 3 months", "Remove catheter if not needed"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Palliative emergency**: acute, often reversible problem in advanced illness that threatens life or function within hours to days.",
            "Classic three: **hypercalcaemia of malignancy**, **SVC obstruction** and **metastatic spinal cord compression**.",
            "**MSCC** affects 3-5% of cancer patients; in 20% it is the first sign of cancer.",
            "**SVCO** is malignant in 60-85%, mostly lung cancer and lymphoma.",
            "India has about **15 lakh** new cancers a year (ICMR-NCRP); most present late.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**PTHrP** causes about 80% of hypercalcaemia; bone metastases cause about 20%; lymphoma calcitriol about 1%.",
            "**PTH is suppressed** in HCM by negative feedback.",
            "High calcium causes **nephrogenic diabetes insipidus** and vomiting, so dehydration worsens calcium - hence saline first.",
            "SVCO danger is **laryngeal or cerebral oedema** and tracheal compression, not the vein itself.",
            "MSCC damages the cord by **venous congestion and oedema** first, which steroids reduce; later infarction is permanent.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**HCM**: thirst, polyuria, nausea, constipation, drowsiness and **delirium**; short QT on ECG.",
            "**SVCO**: facial swelling, breathlessness, plethora, dilated chest wall veins, **Pemberton's sign**.",
            "**MSCC**: **back pain** first in 95%, worse at night and lying flat; weakness and bladder change come late.",
            "Sensory level lies **below** the lesion, so image the whole spine.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Corrected calcium** = measured + 0.8 x (4.0 - albumin g/dL); severe over 14 mg/dL.",
            "Check **PTH**: low in HCM; normal or high means hyperparathyroidism too.",
            "**CECT thorax** is the key SVCO test; get tissue from the easiest site.",
            "**MRI whole spine** within 24 hours if neurology, within 1 week if pain only.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "HCM: **IV saline** to urine 100-150 mL/hour, then **zoledronic acid 4 mg IV** over 15 minutes.",
            "MSCC: **dexamethasone 16 mg** at once with a PPI and glucose checks.",
            "SVCO: sit up, oxygen, no arm drips, **biopsy before steroids**.",
            "Always agree **goals of care** first; comfort care may be right in the last days.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Severe HCM: add **calcitonin 4 IU/kg** 12-hourly to bridge for 48-72 hours.",
            "Refractory HCM or severe CKD: **denosumab 120 mg SC**; watch for hypocalcaemia.",
            "Lymphoma HCM: **prednisolone 40-60 mg/day**.",
            "SVCO grade 4: **immediate stent**; otherwise chemotherapy, radiotherapy or stent by histology.",
            "MSCC: **surgery plus radiotherapy** if fit and single level, else radiotherapy 8 Gy, within 24 hours.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: cautious saline, daily weight, watch for prolonged delirium.",
            "**CKD**: zoledronic acid unchanged if creatinine under 4.5 mg/dL; denosumab risks severe hypocalcaemia.",
            "**Diabetes**: dexamethasone causes high sugars; monitor and add morning insulin.",
            "**Young mediastinal mass**: avoid sedation and general anaesthesia until the airway is assessed.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Stridor, confusion or syncope** with facial swelling means grade 4 SVCO.",
            "**New weakness or urinary retention** with back pain means MSCC now.",
            "Bisphosphonates: **acute-phase reaction**, renal impairment, osteonecrosis of jaw.",
            "Walking at diagnosis predicts walking after; **paraplegic** patients rarely recover.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **same day**: calcium over 12 mg/dL or symptomatic, any SVCO, any suspected MSCC.",
            "Recheck calcium at **48-72 hours** and 1 week; relapse usually by 2-4 weeks.",
            "Taper dexamethasone over **5-7 days** after definitive MSCC treatment.",
            "Plan rehabilitation, pressure care, bladder and bowel care before home.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE NG234 (2023)** replaced CG75 and set the 24-hour and 1-week MRI targets.",
            "**Endocrine Society 2023**: denosumab or IV bisphosphonate first; no routine loop diuretics.",
            "**SCORAD III**: single 8 Gy radiotherapy fraction suits most MSCC not having surgery.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in palliative emergencies",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["0.9% saline", "IV 200-300 mL/hour after deficit", "24-72 hours, to urine 100-150 mL/hour", "Fluid overload in elderly and heart failure"],
            ["Zoledronic acid", "4 mg IV over at least 15 minutes", "Single dose; repeat no sooner than 7 days", "Acute-phase reaction, nephrotoxicity, jaw osteonecrosis"],
            ["Pamidronate", "60-90 mg IV over 2-4 hours", "Single dose", "As zoledronic acid; less potent"],
            ["Denosumab", "120 mg SC days 1, 8, 15, 29 then 4-weekly", "Refractory HCM or severe CKD", "Severe hypocalcaemia; avoid in pregnancy"],
            ["Calcitonin", "4 IU/kg SC or IM 12-hourly", "48-72 hours", "Tachyphylaxis, nausea, flushing"],
            ["Prednisolone", "40-60 mg/day oral", "About 10 days", "Only calcitriol-mediated HCM; hyperglycaemia"],
            ["Dexamethasone", "16 mg stat then 8 mg BD oral or IV", "Until definitive treatment; taper 5-7 days", "Hyperglycaemia, GI bleed (add PPI), psychosis"],
          ],
        },
        {
          heading: "Grading that matters",
          columns: ["Emergency", "Scale", "Grades", "Action"],
          rows: [
            ["Hypercalcaemia", "Corrected calcium", "Under 12, 12-14, over 14 mg/dL", "Severe: admit, saline, bisphosphonate, calcitonin"],
            ["SVCO", "Yu 2008", "0-5; grade 4 life-threatening", "Grade 4: stent; 1-3: biopsy first"],
            ["MSCC", "Bilsky ESCC", "0, 1a-c, 2, 3", "2-3: urgent surgery or RT"],
            ["Spinal stability", "SINS", "0-6, 7-12, 13-18", "7 or more: surgical opinion"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Presentation", "Condition", "Clue", "Test"],
          rows: [
            ["Confusion", "Hypercalcaemia", "Thirst, polyuria, constipation", "Corrected calcium"],
            ["Confusion", "Opioid toxicity", "Pinpoint pupils, myoclonus", "Drug chart, creatinine"],
            ["Facial swelling", "SVCO", "Non-pulsatile neck veins, chest collaterals", "CECT thorax"],
            ["Facial swelling", "Right heart failure", "Pulsatile JVP, hepatomegaly", "Echocardiography"],
            ["Back pain, weakness", "MSCC", "Known cancer, disc spared", "MRI whole spine"],
            ["Back pain, weakness", "Pott's spine", "Fever, gibbus, disc destroyed", "MRI, biopsy CBNAAT"],
          ],
        },
      ],
      remember: [
        "HCM order: **saline, bisphosphonate, calcitonin bridge, steroids only for lymphoma**.",
        "**PTH low** in HCM; high PTH means hyperparathyroidism.",
        "**No furosemide** before rehydration in hypercalcaemia.",
        "**Biopsy before steroids** in a mediastinal mass.",
        "**Back pain in cancer is MSCC until proven otherwise**.",
        "MSCC before MRI: **dexamethasone 16 mg, PPI, glucose check**.",
        "**Walk in, walk out**: ambulatory status at diagnosis predicts outcome.",
      ],
    },
  },
};

export default revision;
