import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-emergency-transport": {
    checked: "2026-12",
    updated: [
      "MoHFW Operational Guidelines on National Ambulance Services 2026: AIS-125 compliance, GPS dispatch, link with 112.",
      "MoRTH 2025: cashless treatment for road accident victims up to Rs 1.5 lakh for up to 7 days.",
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
            "Charcoal 50 g only within 1 hour and with a safe airway.",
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
};

export default revision;
