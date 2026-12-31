import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-emergency-transport": {
    checked: "2026-12",
    updated: [
      "MoHFW Operational Guidelines on National Ambulance Services 2026: AIS-125 compliance, GPS dispatch, link with 112.",
      "PM RAHAT (2026 name of the 2025 cashless scheme): road accident victims, up to Rs 1.5 lakh for up to 7 days.",
      "ESC 2023 and AHA/ACC 2025: 120-minute limit for transfer to primary PCI.",
      "BNSS 2023 replaces the CrPC sections used for inquest and free emergency treatment.",
    ],
    master: {
      heading: "Patient transfer - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Planned movement of a resuscitated patient to higher care, with no fall in the level of care"],
        ["Types", "Primary (scene), secondary (hospital to hospital), tertiary, intra-hospital"],
        ["Services", "108 emergency; 102 mothers and infants; 112 unified; 1033 highways"],
        ["Norms", "One ALS per 5 lakh; one BLS per 1 lakh; AIS-125 Types A to D"],
        ["Physiology", "Acceleration drops BP; braking raises ICP; altitude lowers oxygen and expands gas by a third"],
        ["Decision", "Early, by a senior; do not wait for CT if it changes nothing locally"],
        ["Stabilise", "ABCDE: intubate if GCS 8 or less, drain chest, two lines, glucose, warmth"],
        ["Communicate", "Doctor-to-doctor SBAR; record the name, bed and time"],
        ["Escort and kit", "Two trained attendants, ventilator, monitor, suction, drugs, spare batteries"],
        ["Oxygen", "2 x minutes x flow"],
        ["Monitor", "ECG, SpO2, BP, EtCO2; chart every 15 minutes"],
        ["Handover", "ATMIST for trauma, SBAR for medical"],
        ["Documents", "Note with times, chart, images, consent, MLC copy"],
        ["Law", "Parmanand Katara 1989; Clinical Establishments Act; Good Samaritan 134A"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Safe transfer: from decision to handover",
        steps: [
          {
            label: "Need exceeds local care?",
            detail: "Decide in the primary survey",
            tone: "decision",
          },
          {
            label: "Resuscitate: ABCDE",
            detail: "Intubate if GCS 8 or less; drain the chest; stop bleeding",
            tone: "warn",
          },
          {
            label: "Call 108 or 112 and the receiving doctor",
            detail: "SBAR; record name, bed and time",
          },
          {
            label: "Give the dose that cannot wait",
            detail: "Aspirin, magnesium, antibiotic, antivenom, tranexamic acid",
          },
          {
            label: "Prepare escort, kit and oxygen",
            detail: "Litres = 2 x minutes x flow",
          },
          {
            label: "Travel smoothly, chart every 15 minutes",
            detail: "ECG, SpO2, BP, EtCO2",
          },
          {
            label: "Hand over face to face",
            detail: "ATMIST or SBAR with all papers",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Which vehicle and escort?",
        root: "Worst event likely on the way",
        arms: [
          {
            label: "Stable, no treatment needed",
            tone: "good",
            steps: ["Patient transport vehicle", "Attendant", "Note and reports"],
          },
          {
            label: "May need oxygen, splints or CPR",
            tone: "neutral",
            steps: ["BLS ambulance", "EMT", "AED and bag-mask"],
          },
          {
            label: "Airway, pressor or ventilator need",
            tone: "warn",
            steps: ["ALS ambulance", "Doctor or advanced EMT", "Capnography and pumps"],
          },
          {
            label: "Long distance or bad terrain",
            tone: "decision",
            steps: ["Consider air", "Drain pneumothorax", "Check cuff pressure"],
          },
        ],
      },
      {
        kind: "compare",
        heading: "108, 102 and 112 compared",
        columns: ["Feature", "108", "102", "112"],
        rows: [
          ["Main role", "Emergency response", "Mothers and sick infants", "Single emergency number"],
          ["Typical call", "Crash, chest pain, coma", "Labour, newborn, drop back", "Any police, fire or medical emergency"],
          ["Crew", "EMT, BLS or ALS vehicle", "Basic transport", "Routes the call"],
          ["Cost to patient", "Free", "Free under JSSK", "Free"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Transfer is planned movement of a **resuscitated** patient to a place with better care.",
            "The level of care on the way must **not fall below** the sending unit.",
            "**108** is for emergencies, **102** for mothers and infants, **112** joins all services.",
            "Norm: **one ALS per 5 lakh** and **one BLS per 1 lakh** population.",
            "Types: primary from the scene, secondary between hospitals, tertiary between specialist centres.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Transfer when surgery, PCI, ventilator, dialysis, blood or NICU is not available locally.",
            "High risk: **low GCS**, high oxygen need, vasopressors, bleeding, newborn, late pregnancy.",
            "System risk: untrained escort, no phone call, poor notes, unchecked equipment.",
            "Do not leave with an **undrained pneumothorax** or an unprotected airway.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Acceleration** pools blood in the legs and lowers blood pressure.",
            "**Braking** raises intracranial pressure; keep the head up 30 degrees.",
            "**Altitude** lowers oxygen and expands trapped gas by about one-third.",
            "Cold worsens clotting and acidosis, so keep the patient warm.",
            "Noise hides breath sounds; trust **capnography**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "AIS-125 **Type A** first responder, **Type B** patient transport.",
            "**Type C** basic life support, **Type D** advanced life support.",
            "ALS adds ventilator, monitor-defibrillator, pumps, intubation kit and drugs.",
            "Patient levels 0 to 3; levels 2 and 3 need two trained attendants.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**A**: intubate before departure if GCS is 8 or less.",
            "**B**: SpO2 94-98%; drain the chest; confirm the tube with EtCO2.",
            "**C**: two working lines, bleeding controlled, blood ready.",
            "**D**: glucose, pupils, seizures stopped.",
            "**E**: warm, splinted, everything strapped.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Call **108 or 112** and the receiving doctor while resuscitating.",
            "Give the urgent first dose: aspirin, magnesium, antibiotic, antivenom or tranexamic acid.",
            "Pre-referral magnesium sulphate at PHC is **10 g deep IM**, 5 g in each buttock.",
            "Calculate oxygen: **2 x minutes x flow**.",
            "Write the note with drug doses and clock times.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Monitor ECG, SpO2, BP and EtCO2; chart every **15 minutes**.",
            "Desaturation: think **DOPE** and hand-ventilate first.",
            "STEMI: PCI if wire crossing is possible within **120 minutes**, otherwise lyse and transfer.",
            "Stroke after lysis: keep BP below **180/105 mmHg**.",
            "Hand over with **ATMIST** or **SBAR**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Newborn: keep **temperature, oxygen, perfusion and sugar** right; use kangaroo care.",
            "Late pregnancy: left tilt, delivery kit, and steroid before 34 weeks.",
            "Child: weight-based doses and a proper restraint, never on a lap.",
            "Amputated part: saline gauze, plastic bag, then on ice.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "The note needs findings, treatment times, reason, accepting doctor and signature.",
            "Every doctor must give immediate aid (**Parmanand Katara 1989**).",
            "A **Good Samaritan** cannot be detained.",
            "Phone after arrival and ask for a back-referral summary.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NAS Operational Guidelines 2026** set national standards for ambulances.",
            "They require **AIS-125** vehicles, GPS dispatch and a link with **112**.",
            "Cashless crash care covers up to **Rs 1.5 lakh for 7 days** (2025).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs during transfer",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adrenaline", "1 mg IV in arrest; 0.5 mg IM in anaphylaxis", "Every 3-5 min; IM repeat at 5 min", "Arrhythmia"],
            ["Noradrenaline", "0.05-0.5 microgram/kg/min IV", "Titrate to MAP 65", "Extravasation"],
            ["Ketamine", "1-2 mg/kg IV induction", "Small repeat doses", "Emergence reaction"],
            ["Mannitol", "0.5-1 g/kg IV", "Over 15-20 min", "Avoid in hypotension"],
            ["Tranexamic acid", "1 g IV over 10 min", "Then 1 g over 8 h; start within 3 h", "Seizures at high dose"],
            ["Magnesium sulphate", "10 g deep IM pre-referral", "Then hospital regimen", "Check knee jerk and breathing"],
          ],
        },
        {
          heading: "BLS and ALS ambulance",
          columns: ["Feature", "BLS", "ALS"],
          rows: [
            ["AIS-125 type", "C", "D"],
            ["Airway", "Bag-mask, adjuncts, suction", "Plus intubation and ventilator"],
            ["Heart", "AED", "Monitor-defibrillator"],
            ["Drugs", "Few", "Full resuscitation set and pumps"],
            ["Norm", "One per 1 lakh", "One per 5 lakh"],
          ],
        },
        {
          heading: "Sudden deterioration on the way",
          columns: ["Problem", "Think of", "Do"],
          rows: [
            ["Low SpO2", "DOPE", "Disconnect, bag with oxygen"],
            ["No EtCO2 trace", "Displaced tube or arrest", "Check pulse, re-secure airway"],
            ["Low BP", "Bleeding, tension pneumothorax, sedation", "Control source, decompress, fluid or pressor"],
            ["Falling GCS", "Raised ICP, low glucose", "Head-up, glucose, mannitol"],
          ],
        },
      ],
      remember: [
        "**ACCEPT**: Assess, Control, Communicate, Evaluate, Prepare, Transport.",
        "**DOPE**: Displaced, Obstructed, Pneumothorax, Equipment.",
        "**ATMIST**: Age, Time, Mechanism, Injuries, Signs, Treatment.",
        "**TOPS** for newborns: Temperature, Oxygenation, Perfusion, Sugar.",
        "No drain, no plane.",
        "Fill before you wheel.",
        "Oxygen: twice the time, times the flow.",
      ],
    },
  },
  "emergency-acute-drug-overdose": {
    checked: "2026-12",
    updated: [
      "AHA 2025: revised opioid emergency algorithm with public-access naloxone; CPR is never delayed for it.",
      "AHA 2023 toxicology update: early high-dose insulin in beta-blocker and calcium-channel blocker shock; flumazenil restricted.",
      "EXTRIP: dialysis in methanol poisoning is decided by clinical state, pH and anion gap.",
      "Synthetic opioids (nitazenes): standard naloxone doses, repeat dosing and longer observation.",
    ],
    master: {
      heading: "Alcohol and drug overdose - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Toxic dose of alcohol or drug causing depression or over-excitation of brain, breathing or circulation"],
        ["Burden", "Alcohol 14.6%, opioids 2.1%, sedatives 1.1% of Indians aged 10-75 (2019 survey); methanol outbreaks"],
        ["Mechanism", "Ethanol and sedatives: GABA-A; opioids: mu receptor; methanol: formic acid; tricyclic: sodium channel"],
        ["Toxidromes", "Opioid, sedative, sympathomimetic, anticholinergic, cholinergic, serotonergic"],
        ["First minutes", "Airway, bag-mask, glucose, ECG, temperature"],
        ["Tests", "Glucose, gas, anion and osmolar gap, paracetamol level, CK, CT head if not improving"],
        ["Opioid", "Ventilate; naloxone 0.4 mg, or 0.04-0.1 mg steps if dependent; aim RR 12"],
        ["Sedative", "Supportive; flumazenil only for a pure, non-dependent case"],
        ["Methanol", "Fomepizole 15 mg/kg or ethanol 0.8 g/kg, folinic acid, bicarbonate, dialysis"],
        ["Tricyclic", "Sodium bicarbonate 1-2 mEq/kg if QRS over 100 ms"],
        ["Dialysis in methanol", "Coma, seizure, visual loss, pH 7.15 or less, anion gap over 24, renal failure"],
        ["Observation", "4-6 h after naloxone; up to 24 h for long-acting opioid"],
        ["After-care", "Suicide-risk assessment, safety plan, MHCA 115, buprenorphine, take-home naloxone"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Unconscious patient with suspected overdose",
        steps: [
          {
            label: "Airway, bag-mask, oxygen",
            detail: "Ventilate if RR under 10-12/min",
            tone: "warn",
          },
          {
            label: "Glucose, ECG, temperature",
            detail: "Dextrose if below 70 mg/dL, with thiamine",
          },
          {
            label: "Pinpoint pupils and slow breathing?",
            detail: "Naloxone 0.4 mg IV or IM",
            tone: "decision",
          },
          {
            label: "QRS over 100 ms?",
            detail: "Sodium bicarbonate 1-2 mEq/kg",
            tone: "decision",
          },
          {
            label: "Acidosis or visual blur after liquor?",
            detail: "Fomepizole or ethanol; call for dialysis",
            tone: "warn",
          },
          {
            label: "Not improving or head wound?",
            detail: "CT head; look again for sepsis",
            tone: "warn",
          },
          {
            label: "Awake, safe and assessed",
            detail: "Suicide-risk and addiction plan before discharge",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Opioid overdose: step by step",
        steps: [
          {
            label: "Ventilate",
            detail: "Bag-mask with oxygen; CPR if no pulse",
            tone: "warn",
          },
          {
            label: "Naloxone first dose",
            detail: "0.4 mg IV or IM, or 4 mg nasal; 0.04-0.1 mg if dependent",
          },
          {
            label: "Repeat",
            detail: "Every 2-3 min to RR 12 or more; rethink at about 10 mg",
          },
          {
            label: "Infusion",
            detail: "Two-thirds of the effective dose per hour",
          },
          {
            label: "Observe",
            detail: "4-6 h; up to 24 h if long-acting",
          },
          {
            label: "Prevent the next one",
            detail: "Buprenorphine, take-home naloxone, family training",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Opioid, sedative and methanol toxicity",
        columns: ["Feature", "Opioid", "Benzodiazepine", "Methanol"],
        rows: [
          ["Pupils", "Pinpoint", "Normal", "Dilated, sluggish"],
          ["Breathing", "Slow", "Near normal", "Deep and fast"],
          ["Key test", "Clinical response", "Clinical", "Blood gas, gaps"],
          ["Antidote", "Naloxone", "Flumazenil (rarely)", "Fomepizole or ethanol"],
          ["Main danger", "Apnoea", "Aspiration, mixed drugs", "Blindness, acidosis"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Overdose is intake of a drug in a dose that causes toxicity, by intent or accident.",
            "Most deaths come from **respiratory depression and aspiration**.",
            "**Mixed overdose** is common; alcohol makes sedatives and opioids more dangerous.",
            "About **14.6%** of Indians aged 10-75 use alcohol and 2.1% use opioids (2019 survey).",
            "Hooch outbreaks are usually **methanol** poisoning.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Alcohols: ethanol, methanol, ethylene glycol and hand rub.",
            "Sedatives: benzodiazepines, Z-drugs, barbiturates, baclofen and pregabalin.",
            "Opioids: heroin, codeine, tramadol, tapentadol, methadone and fentanyl.",
            "Risk rises after **loss of tolerance**, with injection use, and in lung or kidney disease.",
            "In children, one or two tablets can be fatal.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Benzodiazepines raise the **frequency** and barbiturates the **duration** of GABA channel opening.",
            "Opioids blunt the brainstem response to carbon dioxide through **mu receptors**.",
            "Methanol becomes **formic acid**, which damages the optic nerve and putamen.",
            "In toxic alcohol poisoning the **osmolar gap is early** and the **anion gap late**.",
            "Tricyclics block sodium channels and widen the QRS.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Opioid**: coma, pinpoint pupils, slow breathing.",
            "**Sedative**: coma with normal pupils and near-normal vital signs.",
            "**Sympathomimetic**: hot, sweaty, agitated, dilated pupils.",
            "**Anticholinergic**: hot, dry, delirious, dilated pupils, urinary retention.",
            "**Serotonergic**: clonus, sweating, fever.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask what, how much, when, with what else, and why.",
            "Count the respiratory rate for a **full minute**.",
            "Methanol: a gap of 12-24 hours, then vomiting, **snowfield vision** and deep breathing.",
            "Remove any opioid **skin patch**.",
            "A smell of alcohol does not explain coma until other causes are excluded.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Every patient: **glucose, ECG, temperature** and SpO2.",
            "QRS over **100 ms** needs bicarbonate; QTc over **500 ms** risks torsades.",
            "Osmolar gap over **10** suggests a toxic alcohol.",
            "Check a paracetamol level at 4 hours or later in deliberate overdose.",
            "Urine screens can miss tramadol, tapentadol, fentanyl and methadone.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Open the airway and **ventilate first**.",
            "Dextrose for low glucose, with **thiamine** in a drinker.",
            "Naloxone **0.4 mg IV or IM**; use 0.04-0.1 mg steps if dependent.",
            "Aim for a respiratory rate of **12 or more**, not full waking.",
            "Benzodiazepine for seizures; phenytoin does not help.",
            "Charcoal 50 g within 1 hour (up to 6 hours for selected poisons) and with a safe airway.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Methanol: **fomepizole 15 mg/kg** or ethanol 0.8 g/kg, folinic acid 50 mg 6-hourly, bicarbonate.",
            "Dialyse for visual loss, coma, **pH 7.15 or less** or anion gap over 24.",
            "Tricyclic: **sodium bicarbonate 1-2 mEq/kg**.",
            "Avoid flumazenil in mixed overdose, long-term use, epilepsy or wide QRS.",
            "Beta-blocker or calcium-channel blocker shock: early high-dose insulin.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Child: naloxone **0.1 mg/kg**, maximum 2 mg; watch glucose after alcohol.",
            "Newborn of a dependent mother: ventilate and avoid naloxone.",
            "Pregnancy: do not withhold antidotes; displace the uterus.",
            "Palliative patient: tiny naloxone doses to avoid a pain crisis.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Observe **4-6 hours** after naloxone and up to **24 hours** for long-acting opioids.",
            "Do a **suicide-risk assessment** and safety plan before discharge.",
            "MHCA 2017 Section 115 presumes severe stress after an attempt.",
            "Offer buprenorphine and **take-home naloxone**.",
            "Helplines: Tele-MANAS **14416**, de-addiction **14446**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antidotes",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Naloxone", "0.4 mg IV/IM or 4 mg nasal", "Every 2-3 min; infusion if long-acting", "Withdrawal, re-sedation"],
            ["Flumazenil", "0.2 mg IV steps to about 1 mg", "Lasts about 1 h", "Seizures in mixed or chronic use"],
            ["Fomepizole", "15 mg/kg IV", "Then 10 mg/kg 12-hourly", "Limited stock"],
            ["Ethanol", "0.8 g/kg NG or IV", "0.1 g/kg/h to 100-150 mg/dL", "Low glucose, sedation"],
            ["Sodium bicarbonate", "1-2 mEq/kg IV", "Repeat till QRS narrows", "Low potassium"],
            ["Octreotide", "50 microgram SC", "6-hourly for 24 h", "Bradycardia"],
            ["Pyridoxine", "5 g IV if dose unknown", "Repeat once", "Neuropathy at high dose"],
          ],
        },
        {
          heading: "Toxidromes at a glance",
          columns: ["Toxidrome", "Pupils", "Skin", "Treatment"],
          rows: [
            ["Opioid", "Pinpoint", "Cool", "Ventilate, naloxone"],
            ["Sedative", "Normal", "Cool", "Support airway"],
            ["Sympathomimetic", "Dilated", "Sweaty", "Benzodiazepine, cooling"],
            ["Anticholinergic", "Dilated", "Dry", "Benzodiazepine, catheter"],
            ["Serotonergic", "Dilated", "Sweaty, clonus", "Stop drug, cyproheptadine"],
          ],
        },
        {
          heading: "Cut-offs",
          columns: ["Test", "Value", "Action"],
          rows: [
            ["Glucose", "Below 70 mg/dL", "Dextrose"],
            ["QRS", "Over 100 ms", "Bicarbonate"],
            ["QTc", "Over 500 ms", "Magnesium 2 g IV"],
            ["Osmolar gap", "Over 10", "Block alcohol dehydrogenase"],
            ["pH in methanol poisoning", "7.15 or less", "Haemodialysis"],
          ],
        },
      ],
      remember: [
        "Airway before antidote.",
        "Aim for breathing, not waking.",
        "**Frequency** for benzodiazepines, **Duration** for barbiturates.",
        "Osmolar gap early, anion gap late.",
        "Wet and wild is sympathomimetic; dry and wild is anticholinergic.",
        "Wide QRS: give sodium bicarbonate.",
        "Never discharge an overdose without a paracetamol check and a suicide-risk assessment.",
      ],
    },
  },
  "emergency-acute-pain-ed": {
    checked: "2026-12",
    updated: [
      "RCEM 2024: adult acute pain guideline - early score, multimodal therapy, reassessment.",
      "RCEM October 2025: fascia iliaca block should be available in every ED for hip fracture.",
      "American Headache Society 2025: occipital nerve block and prochlorperazine first line; avoid IV hydromorphone.",
      "FDA January 2025: suzetrigine, a NaV1.8 blocker, approved for acute pain; check Indian availability.",
    ],
    master: {
      heading: "Acute pain in the ED - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Recent pain, under 3 months, usually with a cause; under-treatment is oligoanalgesia"],
        ["Assess", "SOCRATES plus score: NRS, FACES, FLACC, PAINAD, CPOT"],
        ["Severity", "Mild 1-3, moderate 4-6, severe 7-10"],
        ["Rule", "Treat before the diagnosis; rescore about 15 minutes after an IV dose"],
        ["Non-drug", "Explain, splint, elevate, cool"],
        ["Mild to moderate", "Paracetamol 1 g plus ibuprofen 400 mg; diclofenac 75 mg IM for colic"],
        ["Severe", "Morphine 0.1 mg/kg IV in 2-3 mg steps; fentanyl in shock or CKD"],
        ["Child", "Intranasal fentanyl 1.5 microgram/kg; no codeine or tramadol under 12"],
        ["Ketamine", "0.1-0.3 mg/kg IV over 10-15 min for pain; 1-1.5 mg/kg for procedures"],
        ["Blocks", "Digital, haematoma, fascia iliaca, femoral, serratus anterior"],
        ["Maximum doses", "Lignocaine 3 or 7 mg/kg; bupivacaine 2 mg/kg; ropivacaine 3 mg/kg"],
        ["LAST", "20% lipid 1.5 mL/kg, then 0.25 mL/kg/min"],
        ["Hidden emergency", "Pain out of proportion: ischaemia, compartment syndrome, necrotising infection"],
        ["Discharge", "Non-opioid base; opioid for 3 days or less; danger signs written"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute pain: score, treat, rescore",
        steps: [
          {
            label: "Score at triage, rest and movement",
            detail: "NRS, FACES, FLACC or PAINAD",
          },
          {
            label: "Splint, position, explain",
            detail: "Check pulse and nerves first",
          },
          {
            label: "Dangerous cause?",
            detail: "Out of proportion, shock, neurology: call the specialist",
            tone: "decision",
          },
          {
            label: "Mild to moderate, 1-6",
            detail: "Paracetamol 1 g plus ibuprofen 400 mg",
          },
          {
            label: "Severe, 7-10",
            detail: "Morphine 2-3 mg IV every 5 min, or fentanyl",
            tone: "warn",
          },
          {
            label: "Rescore at 15 minutes",
            detail: "Add ketamine 0.1-0.3 mg/kg or a nerve block",
            tone: "decision",
          },
          {
            label: "Comfortable: treat the cause",
            detail: "Written discharge plan with a stop date",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "The emergency analgesic ladder",
        steps: [
          {
            label: "Non-drug care",
            detail: "Splint, ice, elevation, reassurance",
          },
          {
            label: "Paracetamol and NSAID",
            detail: "1 g and 400 mg oral; ketorolac 10-15 mg IV",
          },
          {
            label: "Weak opioid",
            detail: "Tramadol 50 mg; short course only",
          },
          {
            label: "Strong opioid",
            detail: "Morphine 0.1 mg/kg IV titrated; fentanyl 0.5-1 microgram/kg",
            tone: "warn",
          },
          {
            label: "Ketamine",
            detail: "0.1-0.3 mg/kg IV over 10-15 min",
            tone: "warn",
          },
          {
            label: "Nerve block",
            detail: "Fascia iliaca, digital, haematoma; can be used at any step",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Morphine, fentanyl and low-dose ketamine",
        columns: ["Feature", "Morphine", "Fentanyl", "Ketamine (low dose)"],
        rows: [
          ["Onset IV", "5-10 min", "1-2 min", "1-5 min"],
          ["Duration", "3-4 h", "30-60 min", "15-45 min"],
          ["Blood pressure", "May fall", "Usually stable", "Stable or rises"],
          ["Kidney disease", "Avoid or reduce", "Preferred", "Can be used"],
          ["Main problem", "Respiratory depression", "Respiratory depression", "Dizziness, unreality"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Acute pain lasts under **3 months** and usually has a clear cause.",
            "Pain is the commonest reason for an emergency visit.",
            "**Oligoanalgesia** means under-treated pain; children, the elderly and people with dementia suffer most.",
            "Analgesia does **not** hide the diagnosis in acute abdominal pain.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**NSAIDs** act on prostaglandins at the injury.",
            "**Nerve blocks** stop transmission along sodium channels.",
            "**Opioids** act on mu receptors in the cord and brain.",
            "**Ketamine** blocks NMDA receptors and reduces wind-up.",
            "Combining targets lets each dose be smaller.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Mild is **1-3**, moderate **4-6**, severe **7-10** on the NRS.",
            "The WHO ladder was made for cancer pain.",
            "In severe acute pain, start at the **top step** and come down.",
            "Nerve blocks can be used at any step.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Use **NRS** for adults and older children.",
            "Use **FACES** from about 3 years and **FLACC** for younger or non-verbal children.",
            "Use **PAINAD** in dementia and **CPOT** if ventilated.",
            "Check pulse, sensation and compartments before and after a splint or block.",
            "Rescore about **15 minutes** after an IV dose.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Pain out of proportion**: mesenteric or limb ischaemia, compartment syndrome, necrotising fasciitis.",
            "First renal colic after 60 years: scan the **aorta**.",
            "Back pain with retention: **cauda equina**.",
            "Pain persisting after two good opioid doses needs a fresh look.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Explain, splint, elevate and cool.",
            "**Paracetamol 1 g** plus **ibuprofen 400 mg** works for most limb pain.",
            "Renal colic: **diclofenac 75 mg IM** or ketorolac 10-15 mg IV.",
            "Avoid NSAIDs in CKD, ulcer, heart failure and late pregnancy.",
            "Tramadol only for a few days; avoid in epilepsy and with SSRIs.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Morphine 0.1 mg/kg IV**, in 2-3 mg steps every 5 minutes.",
            "**Fentanyl 0.5-1 microgram/kg** suits shock and kidney disease.",
            "**Ketamine 0.1-0.3 mg/kg IV** over 10-15 minutes for pain.",
            "**Fascia iliaca block** for hip fracture: 30-40 mL dilute agent, within the maximum dose.",
            "Watch respiratory rate and sedation; avoid IM opioids and pethidine.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Child: paracetamol 15 mg/kg, ibuprofen 10 mg/kg, intranasal fentanyl 1.5 microgram/kg.",
            "No codeine or tramadol under **12 years**.",
            "Elderly: half-dose opioid and an early block.",
            "Pregnancy: paracetamol; avoid NSAIDs from **20 weeks**.",
            "Migraine: prochlorperazine or metoclopramide 10 mg IV, not opioids.",
            "Sickle crisis: strong analgesic within **1 hour**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Slow breathing after opioid: ventilate, then naloxone **0.04-0.1 mg IV** steps.",
            "**LAST**: tingling lips, tinnitus, seizure, arrhythmia.",
            "Treat LAST with **20% lipid 1.5 mL/kg**, then 0.25 mL/kg/min.",
            "NSAID with ACE inhibitor and diuretic is the **triple whammy** for the kidney.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Admit if pain is uncontrolled or a surgical or vascular cause is likely.",
            "Discharge opioids, if any, for **3 days or less**.",
            "Write the dose, maximum, stop date and danger signs.",
            "No driving for **24 hours** after sedation.",
            "**RCEM 2025**: fascia iliaca block should be routine in hip fracture.",
          ],
        },
      ],
      tables: [
        {
          heading: "Analgesic drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g oral or IV", "6-hourly, max 4 g/day", "Liver disease: 2 g/day"],
            ["Ibuprofen", "400 mg oral", "8-hourly, 3-5 days", "Ulcer, AKI, asthma"],
            ["Diclofenac", "75 mg IM", "Max 150 mg/day", "Avoid in heart disease and CKD"],
            ["Morphine", "0.1 mg/kg IV titrated", "Lasts 3-4 h", "Slow breathing; CKD"],
            ["Fentanyl", "0.5-1 microgram/kg IV", "Lasts 30-60 min", "Slow breathing"],
            ["Ketamine", "0.1-0.3 mg/kg IV over 10-15 min", "Repeat or infuse", "Dizziness, raised BP"],
            ["Lipid emulsion 20%", "1.5 mL/kg IV", "Then 0.25 mL/kg/min", "For LAST"],
          ],
        },
        {
          heading: "Local anaesthetic limits",
          columns: ["Agent", "Maximum", "Lasts"],
          rows: [
            ["Lignocaine plain", "3 mg/kg", "1-2 h"],
            ["Lignocaine with adrenaline", "7 mg/kg", "2-4 h"],
            ["Bupivacaine", "2 mg/kg", "4-8 h"],
            ["Ropivacaine", "3 mg/kg", "4-8 h"],
          ],
        },
        {
          heading: "Hidden emergencies",
          columns: ["Pain", "Think of", "Clue"],
          rows: [
            ["Tight cast or tense limb", "Compartment syndrome", "Pain on passive stretch"],
            ["Cold pale limb", "Acute ischaemia", "No pulse"],
            ["Abdomen with few signs", "Mesenteric ischaemia", "AF, raised lactate"],
            ["Loin, over 60 years", "Aortic aneurysm", "Syncope"],
            ["Low back", "Cauda equina", "Retention, saddle numbness"],
          ],
        },
      ],
      remember: [
        "Score it, treat it, find the cause, score it again.",
        "A splint is an analgesic.",
        "Ketamine: 0.1-0.3 for pain, 1-1.5 for procedures (mg/kg IV).",
        "1% means 10 mg per mL.",
        "Fascia iliaca: lateral third, 1 cm down, two pops.",
        "LAST needs lipid.",
        "NSAIDs have a ceiling; more is not better.",
      ],
    },
  },
  "emergency-sexual-assault-ed": {
    checked: "2026-12",
    updated: [
      "BNS and BNSS 2023 in force from 1 July 2024: Sections 184, 397 and 200 replace the old CrPC and IPC sections.",
      "IS 18757:2024: national standard protocol for medico-legal examination of survivors.",
      "CDC 2025 and WHO 2024 PEP guidance: integrase-inhibitor regimen, first dose without waiting for tests.",
      "Supreme Court 2022: two-finger test is misconduct; minor's identity may be withheld in the POCSO report when seeking abortion.",
    ],
    master: {
      heading: "Sexual assault care - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Principle", "Free, immediate, private, survivor-centred; treatment first, evidence second, consent throughout"],
        ["Definition", "Rape is a legal term (BNS 63); the doctor writes 'consistent with'"],
        ["Consent", "12 years or older: survivor; under 12: parent or guardian; separate consent for each step"],
        ["First contact", "Private room, LIVES, no FIR or payment, no blame"],
        ["History", "Once, in her own words: time, contact, force, drugs, washing, LMP"],
        ["Examination", "Head to toe, neck, then genital; body chart; no two-finger test"],
        ["Evidence", "By history; swabs to 96 h; paper bags; seal, label, chain of custody"],
        ["Pregnancy", "Levonorgestrel 1.5 mg at once; copper IUD within 5 days"],
        ["HIV", "TLD once daily for 28 days, within 72 h"],
        ["STI", "CDC: ceftriaxone 500 mg IM, doxycycline and metronidazole for 7 days; Indian oral: azithromycin 1 g + cefixime 800 mg + metronidazole 2 g"],
        ["Other", "Hepatitis B vaccine, HBIG if source positive, Td, HPV"],
        ["Mind", "Psychological first aid, suicide check; PTSD care after 1 month"],
        ["Law", "BNSS 184, 397; BNS 72, 200; POCSO 19, 21, 27"],
        ["Follow-up", "2-3 days, 2 weeks, 3-4 weeks, 6 weeks, 3 and 6 months"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Survivor arrives: what to do in order",
        steps: [
          {
            label: "Private room, support person, kind words",
            detail: "No FIR, no payment, no queue",
          },
          {
            label: "Life-threatening injury?",
            detail: "Bleeding, head injury, strangulation: treat first",
            tone: "decision",
          },
          {
            label: "Take consent for each step",
            detail: "12 years or older consents; refusal is respected",
          },
          {
            label: "First doses now",
            detail: "TLD, levonorgestrel 1.5 mg, antiemetic",
            tone: "warn",
          },
          {
            label: "History once, head-to-toe examination",
            detail: "Body chart; no two-finger test",
          },
          {
            label: "Evidence by history",
            detail: "Air-dry, paper, seal, label, sign",
          },
          {
            label: "STI, hepatitis B, tetanus cover",
            detail: "Ceftriaxone, doxycycline, metronidazole, vaccines",
          },
          {
            label: "Safety plan and follow-up",
            detail: "One Stop Centre, 181; review in 48-72 h",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "What can still be done?",
        root: "Time since the assault",
        arms: [
          {
            label: "Under 72 hours",
            tone: "warn",
            steps: ["HIV PEP now", "Emergency contraception", "Full evidence by history"],
          },
          {
            label: "72 to 96 hours",
            tone: "decision",
            steps: ["No PEP", "Copper IUD or pill", "Swabs still useful"],
          },
          {
            label: "Up to 5 days",
            tone: "neutral",
            steps: ["Copper IUD or ulipristal", "Injury record", "STI and hepatitis B cover"],
          },
          {
            label: "Over 5 days",
            tone: "neutral",
            steps: ["Pregnancy and HIV tests", "Treat and vaccinate", "Counselling and referral"],
          },
        ],
      },
      {
        kind: "compare",
        heading: "Adult and child survivor",
        columns: ["Point", "Adult", "Child under 18"],
        rows: [
          ["Consent", "Survivor", "12 or older: child; under 12: guardian"],
          ["Police", "Inform; may decline to take part", "Report is mandatory (POCSO 19)"],
          ["Examiner", "Any doctor; woman preferred", "Woman doctor for a girl"],
          ["Who is present", "Person of her choice", "Parent or trusted person"],
          ["Speculum", "Only if needed", "Avoid; under anaesthesia if needed"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Sexual assault is a **medical emergency**; care is free in every hospital.",
            "**Rape is a legal term**, not a medical diagnosis.",
            "Any sexual act with a person **under 18** is an offence.",
            "Most assailants are **known** to the survivor.",
            "Men, boys and transgender people need the same care.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Freezing** is an involuntary fear response, not consent.",
            "Injury is often absent, and small tears heal within days.",
            "Sperm are seldom found after **72 hours**.",
            "HIV PEP works only if started before infection is established.",
            "Neck compression can cause late airway swelling or **stroke**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**BNSS 397**: free treatment by every hospital. **BNS 200**: penalty for refusal.",
            "**BNSS 184**: examination with consent; report within **7 days**.",
            "**POCSO 19**: report is mandatory for a child; **27**: how to examine.",
            "**BNS 72**: do not disclose identity.",
            "Survivors can have a legal abortion up to **24 weeks**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "See the survivor alone in a **private room** and use LIVES.",
            "Take separate consent for care, examination, evidence, photographs and police.",
            "Aged **12 or older** consents; under 12 the guardian consents.",
            "Record the history **once**, in the survivor's own words.",
            "Ask about contact, force, drugs, washing, periods and vaccination.",
            "Never ask about past sexual life.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Treat bleeding, head injury and strangulation first.",
            "Examine head to toe and mark injuries on a **body chart**.",
            "**Look at the neck** and ask about voice change and blackout.",
            "Use a speculum only for bleeding or suspected internal injury.",
            "The **two-finger test is prohibited**; do not comment on the hymen.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Tests: pregnancy, HIV, HBsAg, syphilis, HCV and creatinine.",
            "Collect swabs by history up to **96 hours**.",
            "Air-dry and pack in **paper**, never plastic.",
            "Seal, label and sign: this keeps the **chain of custody**.",
            "Send products of conception in **saline**, not formalin.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Levonorgestrel 1.5 mg** at once; copper IUD works up to 5 days.",
            "**TLD once daily for 28 days**, started within **72 hours**.",
            "**Ceftriaxone 500 mg IM**, doxycycline 100 mg twice daily and metronidazole for 7 days.",
            "Hepatitis B vaccine; add HBIG if the source is positive.",
            "Give Td vaccine and pain relief.",
            "In pregnancy use **azithromycin 1 g** in place of doxycycline.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Girl child: **woman doctor**, trusted person present, no speculum.",
            "A minor seeking abortion may ask to keep her **name out** of the report.",
            "Male survivors: erection does not mean consent.",
            "Disability: allow time and use a neutral interpreter.",
            "The accused is examined by a different doctor.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Admit for heavy bleeding, strangulation signs, head injury or suicidal thoughts.",
            "Admit if there is **no safe place** to go.",
            "Late problems: **PTSD**, depression, pelvic pain and STI.",
            "Avoid forced debriefing and routine benzodiazepines.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **2-3 days**, 2 weeks, 3-4 weeks, 6 weeks, 3 months and 6 months.",
            "Repeat the pregnancy test at **3-4 weeks**.",
            "PTSD beyond **1 month**: trauma-focused CBT or EMDR.",
            "Link to **One Stop Centre**, 181, 1098 and Tele-MANAS 14416.",
            "New standard: **IS 18757:2024** for medico-legal examination.",
          ],
        },
      ],
      tables: [
        {
          heading: "Prophylaxis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Levonorgestrel", "1.5 mg oral", "Single dose, up to 120 h", "Repeat if vomited within 3 h"],
            ["TLD", "One tablet daily", "28 days, start within 72 h", "Check creatinine; separate from iron"],
            ["Ceftriaxone", "500 mg IM", "Single dose", "Allergy"],
            ["Doxycycline", "100 mg oral twice daily", "7 days", "Not in pregnancy"],
            ["Metronidazole", "500 mg (or 400 mg) twice daily", "7 days", "Nausea"],
            ["Hepatitis B vaccine", "1 mL IM", "0, 1, 6 months", "HBIG 0.06 mL/kg if source positive"],
          ],
        },
        {
          heading: "Time limits",
          columns: ["Care", "Limit"],
          rows: [
            ["HIV PEP", "72 hours"],
            ["Levonorgestrel", "Best within 72 hours, up to 120 hours"],
            ["Copper IUD", "5 days"],
            ["Swabs", "96 hours; sperm unlikely after 72 hours"],
            ["Medical report to police", "7 days"],
          ],
        },
        {
          heading: "Write this, not that",
          columns: ["Avoid", "Write instead"],
          rows: [
            ["Rape confirmed", "Findings are consistent with recent force"],
            ["No rape", "No injury seen; does not rule out assault"],
            ["Habituated to sex", "Nothing on past sexual history"],
            ["Alleged victim refused", "Informed refusal recorded, treatment given"],
          ],
        },
      ],
      remember: [
        "Treatment first, evidence second, consent throughout.",
        "**72 - 96 - 120**: PEP, swabs, emergency contraception (hours).",
        "Paper, not plastic.",
        "12 to consent to examination, 18 to consent to sex.",
        "**LIVES**: Listen, Inquire, Validate, Enhance safety, Support.",
        "BNSS 184 examines, 397 treats, 396 compensates.",
        "No injury does not mean no assault.",
      ],
    },
  },
};

export default revision;
