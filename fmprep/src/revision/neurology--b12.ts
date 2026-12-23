import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-autonomic-dysfunction": {
    checked: "2026-10",
    updated: [
      "AHA 2024 statement: in hypertension with OH, improve the regimen instead of withdrawing treatment",
      "ESC 2024 hypertension guideline: test for OH before treatment; switch drugs that worsen it",
      "MDS 2022 criteria for multiple system atrophy",
      "CYPRESS trial (topline March 2026): ampreloxetine missed its primary endpoint in MSA",
    ],
    master: {
      heading: "Autonomic dysfunction and OH: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Sustained fall of 20 systolic or 10 diastolic within 3 min of standing; 30 systolic if supine hypertension"],
        ["Commonest causes", "Drugs and volume loss first; then diabetes, Parkinson's disease, MSA"],
        ["Neurogenic test", "Pulse rise divided by systolic fall below 0.5"],
        ["Measure", "5 min lying, then 1 and 3 min standing; always note supine BP"],
        ["Diabetes", "Vagus first: resting tachycardia, gastroparesis; OH is late and severe"],
        ["PD versus MSA", "Late and levodopa-responsive versus early, severe, stridor, poor response"],
        ["Ewing tests", "Deep breathing, 30:15 ratio, Valsalva, postural BP, handgrip"],
        ["CAN stages", "One abnormal test early; two definite; plus OH severe"],
        ["Non-drug", "Stop culprits, water 2-2.5 L, 500 mL bolus, salt if safe, binder, bed head up"],
        ["Drugs", "Midodrine 2.5-10 mg TDS; fludrocortisone 0.05-0.2 mg; droxidopa; pyridostigmine"],
        ["Supine hypertension", "Head-up sleep; no evening pressor; bedtime losartan if severe"],
        ["Refer", "Acute onset, parkinsonism or ataxia, cardiac syncope, no response"],
        ["Screen", "Type 2 at diagnosis, type 1 after 5 years, then yearly"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Dizziness on standing",
        steps: [
          { label: "BP and pulse: 5 min lying, 1 and 3 min standing", detail: "Repeat in the morning or after a meal if normal" },
          { label: "Fall of 20 systolic or 10 diastolic?", detail: "No, but pulse up 30 or more: POTS. No change: BPPV, cardiac, other", tone: "decision" },
          { label: "Danger signs?", detail: "Bleeding, exertional syncope, abnormal ECG, weakness, adrenal features: admit", tone: "warn" },
          { label: "Review drugs and volume", detail: "Alpha-blocker, diuretic, nitrate, tricyclic; glucose, Hb, Na, K" },
          { label: "Pulse rise divided by systolic fall", detail: "Below 0.5: neurogenic. Above 0.5: drugs or volume", tone: "decision" },
          { label: "Look for the neurogenic cause", detail: "Diabetes, PD, MSA, amyloid, B12, leprosy, HIV" },
          { label: "Treat by the ladder and follow standing time", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treating neurogenic orthostatic hypotension",
        steps: [
          { label: "Remove culprit drugs", detail: "Change antihypertensives; do not simply stop them" },
          { label: "Water, salt and posture", detail: "2-2.5 L a day, 500 mL bolus before rising, salt if no heart failure or CKD" },
          { label: "Binder, counter-manoeuvres, bed head up", detail: "Raise more than 10 degrees; small meals" },
          { label: "One drug", detail: "Midodrine 2.5-10 mg TDS, or fludrocortisone 0.05-0.2 mg each morning" },
          { label: "Combine or change", detail: "Add pyridostigmine 30-60 mg; droxidopa where available" },
          { label: "Watch supine BP and potassium", detail: "Supine systolic 180 or more: cut pressor; bedtime losartan", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Where is the autonomic lesion?",
        root: "Neurogenic autonomic failure",
        arms: [
          { label: "Central, preganglionic", tone: "warn", steps: ["Multiple system atrophy: early, stridor, ataxia", "Spinal cord injury: autonomic dysreflexia", "MIBG near normal"] },
          { label: "Ganglionic", steps: ["Autoimmune ganglionopathy", "Paraneoplastic, small-cell lung cancer", "Subacute onset; refer"] },
          { label: "Peripheral, postganglionic", steps: ["Diabetes, amyloidosis, leprosy", "Parkinson's disease, pure autonomic failure", "MIBG low"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**OH** is a sustained fall of **20 systolic or 10 diastolic within 3 minutes** of standing.",
          "Use **30 mmHg systolic** if the patient has supine hypertension.",
          "About **1 in 5** people over 65 have OH.",
          "OH is found in about one-third of **PD** and three-quarters of **MSA**.",
          "**CAN** raises mortality two- to three-fold in diabetes.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Drugs** come first: alpha-blockers, diuretics, nitrates, tricyclics, antipsychotics, dopamine agonists.",
          "**Volume loss**: diarrhoea, bleeding, high glucose, adrenal insufficiency.",
          "**Neurogenic**: diabetes, PD, MSA, pure autonomic failure, amyloidosis, B12 deficiency, leprosy, HIV.",
          "**Acute**: Guillain-Barre syndrome, autoimmune ganglionopathy, botulism, paraneoplastic.",
        ] },
        { title: "Pathophysiology", points: [
          "Standing pools **500-1000 mL** of blood in the legs and gut.",
          "Normally the **baroreflex** constricts vessels and raises the pulse by 10-20 beats.",
          "In neurogenic OH, **noradrenaline release fails**, so pressure falls and pulse stays flat.",
          "In diabetes the long **vagus fails first**, sympathetic fibres later.",
          "**PD** damages postganglionic nerves; **MSA** damages central neurons.",
        ] },
        { title: "Classification that matters", points: [
          "**Initial**: within 15 seconds. **Classical**: within 3 minutes. **Delayed**: after 3 minutes.",
          "**Pulse rise divided by systolic fall** below 0.5 means neurogenic.",
          "**POTS**: pulse up 30 or more in 10 minutes without OH.",
          "**CAN**: one abnormal test early, two definite, plus OH severe.",
        ] },
        { title: "Clinical features", points: [
          "Light-headedness, blurred vision and **coat-hanger neck pain**, relieved by lying down.",
          "Worst in the **morning, after meals and in heat**.",
          "Diabetes: resting tachycardia, **silent ischaemia**, gastroparesis, night diarrhoea, erectile dysfunction.",
          "**Hypoglycaemia unawareness** and dry, cracked feet are dangerous clues.",
          "**Early** autonomic failure, stridor and poor levodopa response suggest **MSA**.",
        ] },
        { title: "Investigations", points: [
          "BP and pulse after **5 minutes lying, then 1 and 3 minutes standing**.",
          "Haemoglobin, glucose, HbA1c, electrolytes, creatinine, **B12**, ECG; cortisol if suspected.",
          "**Deep breathing**: normal 15 or more, abnormal 10 or less.",
          "**30:15 ratio**: abnormal 1.00 or less. **Valsalva ratio**: abnormal 1.10 or less.",
          "**Ambulatory BP** shows night-time hypertension and post-meal falls.",
        ] },
        { title: "Treatment - first line", points: [
          "**Stop or switch culprit drugs**; do not abandon BP treatment.",
          "**Water 2-2.5 L a day** and a 500 mL glass before rising.",
          "**Salt** only without heart failure, CKD or severe supine hypertension.",
          "**Abdominal binder**, leg crossing, staged rising, small meals.",
          "**Raise the bed head** to cut night pressure and salt loss.",
        ] },
        { title: "Treatment - next steps", points: [
          "**Midodrine 2.5-10 mg three times daily**; last dose 4 hours before lying down.",
          "**Fludrocortisone 0.05-0.2 mg** each morning; check potassium; avoid in heart failure.",
          "**Droxidopa** or pyridostigmine if these fail; acarbose for post-meal falls.",
          "**Gastroparesis**: small meals, short metoclopramide course, or domperidone with an ECG.",
          "**PD**: never metoclopramide; reduce dopamine agonist before levodopa.",
          "**Severe supine hypertension**: bedtime losartan or nitrate patch removed on waking.",
        ] },
        { title: "Complications and red flags", points: [
          "**Falls and fractures** are the immediate danger.",
          "Exertional or supine syncope is **cardiac** until proved otherwise.",
          "OH with new limb weakness suggests **Guillain-Barre syndrome**.",
          "Cord lesion at **T6 or above** with headache and high BP: sit up, unblock catheter.",
          "**Stridor in MSA** can cause sudden death.",
        ] },
        { title: "Referral and follow-up", points: [
          "Screen **type 2 at diagnosis, type 1 after 5 years**, then yearly.",
          "Review lying and standing BP every **2-4 weeks** while adjusting drugs.",
          "Refer if acute, progressive, parkinsonian or unresponsive.",
          "Teach: **water, sit, then stand**; lie down at once if faint.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs for neurogenic OH",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Midodrine", "2.5-10 mg oral TDS", "Long-term; last dose 4 h before lying", "Supine hypertension, urinary retention"],
            ["Fludrocortisone", "0.05-0.2 mg oral OD", "Long-term; potassium at 1-2 weeks", "Low potassium, oedema, heart failure"],
            ["Droxidopa", "100-600 mg oral TDS", "Titrate; limited availability in India", "Headache, supine hypertension"],
            ["Pyridostigmine", "30-60 mg oral BD-TDS", "Mild disease or add-on", "Cramps, diarrhoea, bradycardia"],
            ["Acarbose", "50-100 mg oral before meals", "For post-meal hypotension", "Flatulence"],
          ],
        },
        {
          heading: "Ewing test criteria",
          columns: ["Test", "Normal", "Abnormal"],
          rows: [
            ["Deep breathing difference", "15 or more", "10 or less"],
            ["30:15 ratio", "1.04 or more", "1.00 or less"],
            ["Valsalva ratio", "1.21 or more", "1.10 or less"],
            ["Postural systolic fall", "10 mmHg or less", "30 mmHg or more"],
            ["Handgrip diastolic rise", "16 mmHg or more", "10 mmHg or less"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Pulse on standing"],
          rows: [
            ["Neurogenic OH", "Supine BP often high; bowel and bladder symptoms", "Little change"],
            ["Drugs or volume loss", "New drug, illness, pallor", "Brisk rise"],
            ["POTS", "Young woman, normal BP", "Up 30 or more"],
            ["Vasovagal syncope", "Trigger, nausea, sweating", "Sudden slowing"],
            ["BPPV", "Spinning on turning in bed", "Normal"],
          ],
        },
      ],
      remember: [
        "**20/10 in 3** defines orthostatic hypotension.",
        "**Below 0.5 is nerve, above 0.5 is volume.**",
        "**Drugs first out, water first in.**",
        "**Bed head up; last midodrine 4 hours before bed.**",
        "**Vagus first, sympathetic later** in diabetes.",
        "**Early failure MSA, late failure PD.**",
        "**Domperidone, not metoclopramide**, in parkinsonism.",
      ],
    },
  },
};

export default revision;
