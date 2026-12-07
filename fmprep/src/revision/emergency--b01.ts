import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-chest-trauma": {
    checked: "2026-10",
    updated: [
      "ATLS 10th edition (kept in 11th edition, 2025): adult needle decompression at 4th-5th ICS anterior to mid-axillary line; 2nd ICS MCL in children.",
      "ERC 2025 traumatic cardiac arrest: reversible causes before compressions; bilateral thoracostomy for suspected tension.",
      "EAST 2021: 14 Fr pigtail acceptable for traumatic haemothorax in stable patients.",
      "BTS 2023 pleural guideline: triangle of safety, blunt dissection, never a trocar.",
      "MoRTH Cashless Treatment of Road Accident Victims Scheme 2025: up to Rs 1.5 lakh for 7 days.",
    ],
    master: {
      heading: "Chest trauma on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Injury to chest wall, pleura, lung, heart, great vessels; 20-25% of trauma deaths; over 85% need only ICD, oxygen, analgesia"],
        ["Indian burden", "MoRTH 2022: 4.61 lakh road accidents, 1.68 lakh deaths; falls, assault, bull gore"],
        ["Lethal six (primary survey)", "Airway obstruction, tension pneumothorax, open pneumothorax, massive haemothorax, tamponade, traumatic arrest"],
        ["Tension pneumothorax", "Clinical diagnosis: distress, hypotension, silent hyper-resonant side, distended neck veins, late tracheal shift"],
        ["Needle decompression", "14 G, 8 cm, 4th-5th ICS anterior to mid-axillary line (adult); 2nd ICS MCL in children; then ICD"],
        ["Open pneumothorax", "Three-sided dressing or vented seal; ICD away from wound"],
        ["Massive haemothorax", "Over 1500 mL; shock, flat neck veins, dull; blood, TXA, ICD 28-32 Fr"],
        ["Thoracotomy criteria", "1500 mL at once, 200 mL/h for 2-4 h, persistent transfusion need"],
        ["Flail chest", "2 or more adjacent ribs broken in 2 or more places; hypoxia from contusion and pain; analgesia, NIV, SSRF"],
        ["ICD technique", "Triangle of safety, over upper border of rib, blunt dissection, finger sweep, no trocar, 2 cm under water"],
        ["Transfer", "Drain below chest, never clamp a bubbling drain, ICD before air transfer, SBAR/MIST"],
        ["Special groups", "Pregnancy: ICD 1-2 spaces higher; children: contusion without fractures; elderly: 3+ ribs admit"],
        ["Latest", "ATLS lateral needle site; ERC 2025 bilateral thoracostomy in arrest; EAST 2021 small-bore pigtail"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Chest trauma with breathlessness and shock: bedside diagnosis",
        steps: [
          { label: "xABCDE, oxygen 15 L/min, expose chest", detail: "Two large-bore cannulas, call 108, eFAST" },
          { label: "One side silent?", tone: "decision", detail: "Percuss and check neck veins" },
          { label: "Hyper-resonant + distended neck veins", tone: "warn", detail: "Tension pneumothorax: decompress now" },
          { label: "Dull + flat neck veins", tone: "warn", detail: "Massive haemothorax: blood, TXA, ICD" },
          { label: "Both sides equal + muffled heart sounds", tone: "warn", detail: "Tamponade: eFAST, pericardiocentesis, theatre" },
          { label: "Paradoxical segment, hypoxia", detail: "Flail chest: analgesia, oxygen, NIV" },
        ],
      },
      {
        kind: "ladder",
        heading: "Tension pneumothorax: from needle to definitive drain",
        steps: [
          { label: "Recognise clinically", detail: "Do not wait for X-ray", tone: "warn" },
          { label: "Needle decompression", detail: "14 G, at least 8 cm, 4th-5th ICS anterior to mid-axillary line" },
          { label: "Finger thoracostomy", detail: "If needle fails, ventilated patient or arrest" },
          { label: "Intercostal drain", detail: "Triangle of safety, underwater seal, chest X-ray" },
          { label: "Refer if persistent leak or bleeding", detail: "Bronchoscopy, thoracotomy", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Silent hemithorax and obstructive shock",
        columns: ["Feature", "Tension pneumothorax", "Massive haemothorax", "Tamponade"],
        rows: [
          ["Breath sounds", "Absent one side", "Absent one side", "Equal"],
          ["Percussion", "Hyper-resonant", "Dull", "Normal"],
          ["Neck veins", "Distended", "Flat", "Distended"],
          ["Heart sounds", "Normal", "Normal", "Muffled"],
          ["First action", "Decompress", "ICD and blood", "Pericardiocentesis, theatre"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Chest trauma** causes about 20-25% of trauma deaths.",
            "Over **85%** need only oxygen, analgesia and an intercostal drain.",
            "India 2022: **1.68 lakh** road crash deaths, the main source of blunt chest injury.",
            "**Tension pneumothorax** is the commonest preventable death in chest trauma.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Primary survey killers**: airway, tension, open pneumothorax, massive haemothorax, tamponade, traumatic arrest.",
            "**Secondary survey**: simple pneumothorax, haemothorax, flail chest, contusion, aortic, diaphragm, oesophagus.",
            "**Flail chest**: two or more adjacent ribs each broken in two or more places.",
            "**Massive haemothorax**: over 1500 mL, or one-third of blood volume in children.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Tension: one-way valve, mediastinal shift, kinked venae cavae, **obstructive shock**.",
            "Neck veins may be **flat** in tension if the patient is also bleeding.",
            "Open wound over two-thirds of tracheal width steals the airflow.",
            "Flail hypoxia comes from **pulmonary contusion** and pain, not the moving segment.",
            "Contusion worsens over **24-72 hours**; avoid fluid overload.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Tension: distress, hypotension, **silent hyper-resonant side**, distended neck veins.",
            "Tracheal deviation away from the affected side is a **late** sign.",
            "Haemothorax: shock, flat neck veins, **stony dull** silent side.",
            "Tamponade: **Beck triad** of hypotension, raised JVP, muffled heart sounds.",
            "Ventilated patient: rising airway pressure, falling SpO2 and BP.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Tension is a **clinical diagnosis**; never wait for an X-ray.",
            "**eFAST**: absent lung sliding, barcode sign, lung point; also blood and pericardial fluid.",
            "Supine X-ray: deep sulcus sign; haemothorax gives diffuse haziness, not a meniscus.",
            "Widened mediastinum over 8 cm: suspect aortic injury, get CT angiography.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Oxygen 15 L/min, two large-bore cannulas, call **108**.",
            "**Needle**: 14 G, at least 8 cm, 4th-5th ICS anterior to mid-axillary line.",
            "Children: needle at the **2nd ICS mid-clavicular line**.",
            "**Finger thoracostomy** is more reliable than a needle; always follow with an ICD.",
            "Open wound: **three-sided dressing** or vented seal, then ICD elsewhere.",
            "Rib fractures: paracetamol, titrated morphine, regional block; never strap the chest.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "ICD in the **triangle of safety**: latissimus dorsi, pectoralis major, 5th ICS line.",
            "Go **over the upper border** of the rib; the neurovascular bundle runs below.",
            "Blunt dissection, finger sweep, **no trocar**; tube tip 2 cm under water.",
            "**Thoracotomy**: 1500 mL at once or 200 mL/hour for 2-4 hours.",
            "Massive haemothorax: blood, **tranexamic acid** 1 g within 3 hours, then 1 g over 8 hours.",
            "Flail chest failing: NIV, ventilation, surgical rib fixation in selected cases.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Traumatic arrest: fix hypovolaemia, hypoxia, tension, tamponade before compressions.",
            "Pregnancy: place the ICD **1-2 spaces higher**; displace the uterus left.",
            "Children: severe contusion without rib fractures; fractures suggest non-accidental injury.",
            "Elderly with **3 or more rib fractures**: admit, analgesia, physiotherapy.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "ICD problems: malposition, intercostal artery bleed, surgical emphysema, empyema.",
            "Retained haemothorax: **VATS within 3-7 days** to prevent empyema and fibrothorax.",
            "Persistent air leak with collapsed lung suggests **bronchial injury**.",
            "Pneumonia and ARDS are the late killers after contusion.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer for bleeding, tamponade, cardiac box wound, widened mediastinum, persistent leak.",
            "Keep the bottle **below the chest**; never clamp a bubbling drain.",
            "Place an ICD before any **air transfer**.",
            "Remove the drain after 24 hours without leak and low output; repeat X-ray.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in chest trauma",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oxygen", "15 L/min non-rebreather", "Titrate to SpO2 94-98%", "88-92% in CO2 retainers"],
            ["Paracetamol", "1 g oral/IV 6-hourly", "Max 4 g/day, 1-2 weeks", "Liver toxicity"],
            ["Morphine", "0.05-0.1 mg/kg IV titrated", "Repeat every 5-10 min", "Respiratory depression; naloxone ready"],
            ["Ketamine", "0.1-0.3 mg/kg IV", "As needed", "Emergence reactions"],
            ["Lidocaine 1%", "Up to 3 mg/kg local", "Single infiltration", "Seizures, arrhythmia if toxic"],
            ["Tranexamic acid", "1 g IV over 10 min, then 1 g over 8 h", "Within 3 h of injury", "Not after 3 h; thrombosis"],
            ["Td vaccine", "0.5 mL IM", "Single dose", "Add TIG for dirty wounds if unimmunised"],
          ],
        },
        {
          heading: "Differential of the silent hemithorax",
          columns: ["Condition", "Percussion", "Neck veins", "Clue"],
          rows: [
            ["Tension pneumothorax", "Hyper-resonant", "Distended", "Hypotension, late tracheal shift"],
            ["Massive haemothorax", "Dull", "Flat", "Shock, ICD blood"],
            ["Tamponade", "Normal (equal sounds)", "Distended", "Muffled heart sounds"],
            ["Right bronchus intubation", "Normal", "Normal", "Tube too deep"],
            ["Diaphragm rupture", "Variable", "Normal", "NG tube coiled in chest"],
          ],
        },
        {
          heading: "Chest injury classification",
          columns: ["Group", "Injuries", "When found"],
          rows: [
            ["Immediately life-threatening", "Airway, tension, open pneumothorax, massive haemothorax, tamponade, arrest", "Primary survey"],
            ["Potentially life-threatening", "Simple pneumothorax, haemothorax, flail, contusion, cardiac, aortic, diaphragm, oesophagus", "Secondary survey"],
            ["Haemothorax size", "Minimal under 350 mL; moderate 350-1500 mL; massive over 1500 mL", "X-ray or ICD output"],
          ],
        },
      ],
      remember: [
        "**Eyes, ears and hands, not X-ray** diagnose tension pneumothorax.",
        "**Needle then tube**: decompression always leads to an ICD.",
        "**1500 or 200 for 2-4 hours** means thoracotomy.",
        "**Three sides taped** on an open chest wound.",
        "**VAN under the rib**: go over the upper border.",
        "**Flail kills by contusion and pain**.",
        "**Never clamp a bubbling drain**.",
      ],
    },
  },
};

export default revision;
