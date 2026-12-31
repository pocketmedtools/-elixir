import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-chest-trauma": {
    checked: "2026-10",
    updated: [
      "ATLS 10th edition (kept in 11th edition, 2025): adult needle decompression at 4th-5th ICS anterior to mid-axillary line; 2nd ICS MCL in children.",
      "ERC 2025 traumatic cardiac arrest: reversible causes before compressions; bilateral thoracostomy for suspected tension.",
      "EAST 2021: 14 Fr pigtail acceptable for traumatic haemothorax in stable patients.",
      "BTS 2023 pleural guideline: triangle of safety, blunt dissection, never a trocar.",
      "MoRTH Cashless Treatment of Road Accident Victims Scheme 2025 (PM RAHAT since February 2026): up to Rs 1.5 lakh for 7 days.",
    ],
    master: {
      heading: "Chest trauma on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Injury to chest wall, pleura, lung, heart, great vessels; 20-25% of trauma deaths; over 85% need only ICD, oxygen, analgesia"],
        ["Indian burden", "MoRTH 2022: 4.61 lakh road accidents, 1.68 lakh deaths (1.85 lakh in 2025); falls, assault, bull gore"],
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
            "India 2022: **1.68 lakh** road crash deaths (1.85 lakh in 2025), the main source of blunt chest injury.",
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
  "emergency-spinal-injury": {
    checked: "2026-10",
    updated: [
      "ACS-COT/ACEP/NAEMSP 2018: spinal motion restriction; long board for extrication only.",
      "ERC First Aid 2025: no routine cervical collar by lay first aiders.",
      "AO Spine-Praxis 2024: MAP floor 75-80 mmHg (up to 90-95) for 3-7 days, versus AANS/CNS 2013 85-90 mmHg.",
      "AO Spine 2024: early decompression within 24 hours of acute SCI.",
      "PECARN 2024 paediatric cervical spine rule to reduce CT in children.",
      "Steroids: AANS/CNS 2013 against; AO Spine 2017 optional 24-hour course within 8 hours.",
    ],
    master: {
      heading: "Spinal injury on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Vertebral fracture, dislocation or ligament injury, with or without cord injury"],
        ["Burden", "Over 15 million live with SCI (WHO 2024); India: falls from height lead, then road crashes"],
        ["Commonest levels", "C5-C6, C1-C2, thoracolumbar junction T11-L2"],
        ["Primary vs secondary", "Primary at impact; secondary from hypoxia, hypotension, movement - preventable"],
        ["First aid", "Scene safety, xABCDE, jaw thrust, MILS, oxygen SpO2 94-98%, call 108"],
        ["Immobilisation", "Spinal motion restriction: scoop or vacuum mattress, head blocks; board for extrication only"],
        ["Log-roll", "Four people, head person commands, body turns as one unit"],
        ["Clearance", "NEXUS five criteria; Canadian rule: high risk, low risk, rotate 45 degrees"],
        ["Imaging", "CT first line in adults; three-view X-ray if no CT; MRI for deficit or SCIWORA"],
        ["Neurogenic shock", "Above T6: hypotension, bradycardia, warm skin; exclude bleeding, noradrenaline, atropine"],
        ["BP target", "MAP 75-80 floor (AO Spine 2024) or 85-90 (AANS/CNS 2013) for 3-7 days"],
        ["Classification", "ASIA A-E; central, anterior, Brown-Sequard syndromes"],
        ["Special groups", "Children: shoulder padding, SCIWORA; elderly odontoid; AS: position found"],
        ["Transfer", "Spinal centre, catheter, NG, documented level, escort, MIST; surgery within 24 h"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected cervical spine injury: first aid to transfer",
        steps: [
          { label: "Scene safety, call 108", detail: "Approach from the front so the patient does not turn the head" },
          { label: "Jaw thrust with manual in-line stabilisation", detail: "Oxygen to SpO2 94-98%", tone: "warn" },
          { label: "Circulation: exclude bleeding", tone: "decision", detail: "Bradycardia with warm skin suggests neurogenic shock" },
          { label: "Spinal motion restriction", detail: "Collar (trained staff), head blocks, scoop or vacuum mattress" },
          { label: "Log-roll and neurological examination", detail: "Record level, AIS grade and time" },
          { label: "Clearance rule or imaging", tone: "decision", detail: "NEXUS or Canadian rule; CT if not cleared" },
          { label: "Transfer to spinal injury centre", tone: "good", detail: "Catheter, BP target, escort, MIST handover" },
        ],
      },
      {
        kind: "flow",
        heading: "Canadian C-spine rule (alert, stable adult)",
        steps: [
          { label: "Any high-risk factor?", tone: "decision", detail: "Age 65+, dangerous mechanism, limb paraesthesia" },
          { label: "Yes: image (CT)", tone: "warn" },
          { label: "Any low-risk factor allowing range of motion?", tone: "decision", detail: "Rear-end crash, sitting, ambulatory, delayed pain, no midline tenderness" },
          { label: "No: image (CT)", tone: "warn" },
          { label: "Can actively rotate 45 degrees left and right?", tone: "decision" },
          { label: "Yes: no imaging, clear the spine", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Neurogenic shock vs haemorrhagic shock vs spinal shock",
        columns: ["Feature", "Neurogenic shock", "Haemorrhagic shock", "Spinal shock"],
        rows: [
          ["Nature", "Haemodynamic", "Haemodynamic", "Neurological"],
          ["Heart rate", "Slow", "Fast", "Not defining"],
          ["Skin", "Warm, dry", "Cold, clammy", "Not defining"],
          ["Key sign", "Hypotension with bradycardia", "Hypotension with tachycardia", "Areflexia, flaccidity"],
          ["Treatment", "Fluids, noradrenaline, atropine", "Stop bleeding, blood", "Supportive"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Spinal injury**: fracture, dislocation or ligament injury, with or without cord damage.",
            "Over **15 million** people live with spinal cord injury worldwide (WHO 2024).",
            "In India, **falls from height** cause most injuries, then road crashes.",
            "Commonest levels: **C5-C6**, C1-C2 and the thoracolumbar junction.",
            "Assume a spinal injury in every unconscious trauma patient.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Primary injury** happens at impact and cannot be reversed.",
            "**Secondary injury** follows hypoxia, hypotension and movement, so first aid prevents it.",
            "Injury above T6 causes **neurogenic shock**: vasodilatation and bradycardia.",
            "**C3, 4, 5** supply the diaphragm; high injuries threaten breathing.",
            "**Spinal shock** is temporary areflexia; it ends when the bulbocavernosus reflex returns.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**ASIA A** is complete: no motor or sensory function at S4-S5.",
            "Any **sacral sparing** means incomplete injury and better recovery.",
            "**Central cord**: arms weaker than legs; elderly hyperextension; commonest.",
            "**Anterior cord**: motor and pain loss, dorsal columns spared; worst prognosis.",
            "**Brown-Sequard**: ipsilateral weakness, contralateral pain loss; best prognosis.",
            "Named fractures: **Jefferson** C1, **hangman** C2, odontoid type II commonest.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Midline neck pain, limb tingling, weakness and urinary retention after trauma.",
            "**Diaphragmatic breathing** and weak cough mean high cervical injury.",
            "Neurogenic shock: **hypotension, bradycardia, warm skin**.",
            "Log-roll to palpate for **midline tenderness** and step-off.",
            "Record motor and sensory level with time; repeat to catch an ascending level.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**NEXUS**: no midline tenderness, deficit, altered alertness, intoxication or distracting injury.",
            "**Canadian rule**: high risk? low risk? can rotate 45 degrees each way?",
            "Canadian rule is more sensitive: **99.4% vs 90.7%** for NEXUS.",
            "**CT** is first-line imaging in adults; MRI for any neurological deficit.",
            "No CT: lateral (showing C7-T1), AP and open-mouth odontoid views.",
            "One fracture found: **image the whole spine**; 10% are non-contiguous.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Open the airway with **jaw thrust**, never head tilt.",
            "**Manual in-line stabilisation**: hold the head neutral, no traction.",
            "Do not force neutral if it causes pain, resistance or new symptoms.",
            "**Spinal motion restriction** with scoop or vacuum mattress and head blocks.",
            "Long board is for **extrication only**; remove the patient early.",
            "**Log-roll** with four people; the head holder gives commands.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Intubate with MILS and video laryngoscope; atropine ready for bradycardia.",
            "Neurogenic shock: exclude bleeding, cautious fluids, then **noradrenaline**.",
            "Keep **MAP 75-80 mmHg or more** for 3-7 days (AO Spine 2024).",
            "Methylprednisolone is **not routine**; guidelines conflict.",
            "Catheter, NG tube, pressure care, enoxaparin within 72 hours.",
            "Early **decompression within 24 hours** in a spinal centre.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Children: **pad under the shoulders** to offset the large occiput.",
            "Children: **SCIWORA** needs MRI; PECARN 2024 rule limits CT.",
            "Elderly: low falls cause **type II odontoid** fractures.",
            "Ankylosing spondylitis: **immobilise in the position found**.",
            "Penetrating trauma without deficit: **no board immobilisation**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Respiratory failure and pneumonia are the main early killers.",
            "**Pressure sores** can start within 2-6 hours on a hard board.",
            "**Autonomic dysreflexia** above T6: sit up, remove trigger such as full bladder.",
            "Also VTE, neurogenic bladder and bowel, spasticity and depression.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer every suspected cord injury to a **spinal injury centre**.",
            "Before transfer: airway, oxygen, BP target, catheter, documented level, escort.",
            "Hand over with **MIST**: mechanism, injuries, signs, treatment.",
            "Long-term rehabilitation, UDID disability card under RPwD Act 2016.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in acute spinal injury",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Noradrenaline", "0.05-0.5 microgram/kg/min IV", "Titrate to MAP target, 3-7 days", "Extravasation, arrhythmia"],
            ["Atropine", "0.5-1 mg IV", "Repeat every 3-5 min, max 3 mg", "Tachycardia"],
            ["Crystalloid", "500 mL bolus", "Reassess after each bolus", "Pulmonary oedema if overloaded"],
            ["Morphine", "0.05-0.1 mg/kg IV titrated", "To effect", "Respiratory depression, ileus"],
            ["Enoxaparin", "40 mg SC daily", "Start within 72 h; 8-12 weeks", "Bleeding; delay if haematoma"],
            ["Methylprednisolone (optional)", "30 mg/kg IV, then 5.4 mg/kg/h", "23 h, only within 8 h", "Infection, GI bleed; not routine"],
          ],
        },
        {
          heading: "NEXUS vs Canadian C-spine rule",
          columns: ["Feature", "NEXUS", "Canadian C-spine rule"],
          rows: [
            ["Content", "Five low-risk criteria", "High risk, low risk, rotate 45 degrees"],
            ["High-risk items", "Any criterion absent", "Age 65+, dangerous mechanism, paraesthesia"],
            ["Sensitivity", "90.7%", "99.4%"],
            ["Use", "Simple, all ages", "Alert, stable adults only"],
          ],
        },
        {
          heading: "Incomplete cord syndromes",
          columns: ["Syndrome", "Findings", "Cause", "Prognosis"],
          rows: [
            ["Central cord", "Arms weaker than legs", "Hyperextension, elderly", "Good for legs"],
            ["Anterior cord", "Motor and pain loss, dorsal columns spared", "Flexion, anterior spinal artery", "Worst"],
            ["Brown-Sequard", "Ipsilateral motor, contralateral pain loss", "Penetrating", "Best"],
            ["Cauda equina", "Saddle anaesthesia, retention, flaccid legs", "L1 and below", "Variable; urgent surgery"],
          ],
        },
      ],
      remember: [
        "**Jaw thrust plus MILS**: airway first, spine protected.",
        "**Board to extricate, not to transport**.",
        "**NSAID** for NEXUS: Neuro deficit, Spinal tenderness, Altered mentation, Intoxication, Distracting injury.",
        "**C3, 4, 5 keeps the diaphragm alive**.",
        "**Slow pulse, warm skin, low BP**: neurogenic shock, after excluding bleeding.",
        "**Brown-Sequard best, anterior cord worst, central cord commonest**.",
        "**AS spine: position found**, never force neutral.",
        "**One fracture, whole spine imaged**.",
      ],
    },
  },
};

export default revision;
