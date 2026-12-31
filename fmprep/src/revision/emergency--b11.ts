import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-poisoning-general-approach": {
    checked: "2026-12",
    updated: [
      "Clinical Toxicology Recommendations Collaborative 2026: charcoal may be given up to 6 hours for selected poisons; adult dose 50 g.",
      "AHA 2023 focused update: dedicated advice for cardiac arrest and life-threatening poisoning.",
      "AACT/EAPCCT 2013: gastric lavage is still not a routine treatment.",
    ],
    master: {
      heading: "Unknown poisoning in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Suspected exposure with uncertain substance, dose, time or number of agents"],
        ["Principle", "Treat the patient before the poison"],
        ["Safety", "PPE, ventilation, remove contaminated clothing"],
        ["ABCDE", "Suction, oxygen, ventilation, IV access, ECG, glucose, temperature"],
        ["History", "What, how much, when, route, why; bring containers"],
        ["Toxidrome", "Pupils, axillae, bowel sounds, breathing, pulse, tone and clonus"],
        ["Mimics", "Hypoglycaemia, sepsis, stroke, head injury, heat stroke, neurotoxic bite"],
        ["Tests", "Glucose, ECG, gas, electrolytes, liver tests, INR, paracetamol level"],
        ["Decontamination", "Skin and eyes; selective charcoal 50 g; no routine lavage or vomiting"],
        ["Early drugs", "Dextrose, naloxone, benzodiazepine, bicarbonate by findings"],
        ["Elimination", "Multiple-dose charcoal, urine alkalinisation or dialysis for selected poisons"],
        ["Help", "NPIC 1800 116 117; ambulance 108 or 112"],
        ["Aftercare", "Medico-legal record, observation, safety plan and follow-up"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "First hour of an unknown poisoning",
        steps: [
          { label: "Protect staff", detail: "Gloves, gown, eye protection, open air", tone: "warn" },
          { label: "ABCDE and glucose", detail: "Suction, oxygen, ventilation, IV access, temperature" },
          { label: "Read the toxidrome", detail: "Pupils, axillae, bowel sounds, breathing, clonus", tone: "decision" },
          { label: "ECG, gas and paracetamol level", detail: "QRS over 100 ms or QTc over 500 ms needs action" },
          { label: "Is charcoal useful and safe?", detail: "50 g adult; 1 g/kg child; airway must be safe", tone: "decision" },
          { label: "Antidote and poison centre", detail: "1800 116 117" },
          { label: "Monitor, refer and assess safety", detail: "Repeat examination every 15-30 minutes at first", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Reading pupils and breathing",
        root: "Altered patient with suspected poisoning",
        arms: [
          { label: "Small pupils, slow breathing", tone: "warn", steps: ["Dry chest: opioid", "Ventilate", "Titrate naloxone"] },
          { label: "Small pupils, wet chest", tone: "warn", steps: ["Cholinergic", "Atropine to clear chest", "Early airway"] },
          { label: "Large pupils, dry skin", tone: "decision", steps: ["Anticholinergic", "Cool and catheterise", "Benzodiazepine; check QRS"] },
          { label: "Large pupils, sweaty skin", tone: "decision", steps: ["Look for clonus: serotonin toxicity", "No clonus: sympathomimetic", "Cool and sedate"] },
        ],
      },
      {
        kind: "compare",
        heading: "Anticholinergic or sympathomimetic?",
        columns: ["Sign", "Anticholinergic", "Sympathomimetic"],
        rows: [
          ["Skin", "Hot and dry", "Hot and sweaty"],
          ["Bowel sounds", "Reduced or absent", "Present"],
          ["Bladder", "Retention", "Usually normal"],
          ["Pupils", "Large", "Large"],
          ["First treatment", "Benzodiazepine, cooling, catheter", "Benzodiazepine, cooling, fluids"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Treat the **patient first** and the poison second.", "A **toxidrome** is a group of signs that points to a mechanism and antidote.", "About **one quarter** of Indian suicides in 2023 were by poisoning.", "Most patients recover with good **supportive care**."] },
        { title: "Causes and risk factors", points: ["Indian adults mostly take **pesticides or medicines** deliberately.", "Toddlers swallow **kerosene or family tablets** by accident.", "Older adults accumulate drugs when **kidney function falls**.", "Many people ill together suggests **food, gas or illicit liquor**."] },
        { title: "Clinical features", points: ["Ask **what, how much, when, route and why**.", "Ask family to bring **every container and strip**.", "Always ask about **alcohol and paracetamol**.", "Record drugs or lavage already given elsewhere."] },
        { title: "Examination", points: ["Check vital signs, pupils, **axillae**, bowel sounds, bladder, tone and smell.", "**Dry axilla** means anticholinergic.", "**Slow breathing** is the best opioid sign.", "**Clonus** supports serotonin toxicity.", "Repeat the examination every 15-30 minutes at first."] },
        { title: "Differential diagnosis", points: ["Exclude **low glucose, low oxygen, sepsis, head injury and stroke**.", "**Focal signs** need urgent brain imaging.", "Morning ptosis with awareness may be **krait bite**.", "Alcohol smell never explains coma by itself."] },
        { title: "Investigations", points: ["Do **glucose, ECG, temperature and saturation** in everyone.", "**QRS over 100 ms** suggests sodium-channel block.", "**QTc over 500 ms** risks torsades.", "Send **paracetamol level** at 4 hours or later.", "A urine drug screen should not override bedside findings."] },
        { title: "Treatment - first line", points: ["Protect staff, clear the airway, give oxygen and **ventilate**.", "Correct low glucose at once.", "Titrate **naloxone** to breathing, not waking.", "Use a **benzodiazepine** for seizures and severe agitation.", "Give **bicarbonate 1-2 mmol/kg** for toxic QRS widening."] },
        { title: "Treatment - next steps", points: ["Charcoal is **50 g for adults** and 1 g/kg for children.", "Give charcoal only with a **safe airway**.", "Do not use charcoal for corrosives, hydrocarbons, iron, lithium or toxic alcohols.", "**Lavage is not routine** and vomiting is never induced.", "Dialysis helps methanol, lithium and severe salicylate poisoning."] },
        { title: "Referral and follow-up", points: ["Call the poison centre on **1800 116 117**.", "Send containers, doses and clock times with a trained escort.", "Do not delay treatment for **medico-legal** paperwork.", "Assess suicide risk and agree a **safety plan** before discharge."] },
        { title: "Latest updates", points: ["2026 advice allows **charcoal up to 6 hours** for selected poisons; classic teaching is 1 hour.", "The 2013 paper still advises **against routine lavage**.", "Quote the **AHA 2023** update for toxic cardiac arrest."] },
      ],
      tables: [
        {
          heading: "Early drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Dextrose", "100 mL of 25% IV; child 2-5 mL/kg of 10%", "Recheck in 15 min", "Vein injury"],
            ["Naloxone", "0.04-0.4 mg IV, titrated", "Repeat every 2-3 min; infusion if needed", "Withdrawal, vomiting"],
            ["Sodium bicarbonate", "1-2 mmol/kg IV", "Repeat by QRS and pH", "Low potassium, alkalosis"],
            ["Activated charcoal", "Adult 50 g; child 1 g/kg orally", "Usually one dose", "Aspiration"],
            ["Magnesium sulphate", "2 g IV for torsades", "Repeat by rhythm and level", "Low BP, weakness"],
          ],
        },
        {
          heading: "Toxidromes",
          columns: ["Type", "Pupils", "Skin", "Key sign", "Action"],
          rows: [
            ["Cholinergic", "Small", "Wet", "Wet chest, fasciculations", "Atropine"],
            ["Anticholinergic", "Large", "Dry", "Ileus, retention", "Cool, sedate"],
            ["Sympathomimetic", "Large", "Wet", "Agitation, high BP", "Benzodiazepine"],
            ["Opioid", "Usually small", "Normal", "Slow breathing", "Ventilate, naloxone"],
            ["Serotonergic", "Large", "Wet", "Clonus", "Stop drug, cool"],
          ],
        },
        {
          heading: "Tests that change care",
          columns: ["Test", "Cut-off", "Meaning"],
          rows: [
            ["QRS", "Over 100 ms", "Sodium-channel block"],
            ["QTc", "Over 500 ms", "Torsades risk"],
            ["Osmolal gap", "Over 10-15 mOsm/kg", "Possible toxic alcohol; normal does not exclude it"],
            ["Paracetamol", "Sample at 4 h or later", "Decides acetylcysteine"],
          ],
        },
      ],
      remember: [
        "Seven Rs: resuscitate, recognise, reduce, reverse, remove, refer, record.",
        "Dry is anticholinergic; wet is sympathomimetic or cholinergic.",
        "Glucose, ECG and paracetamol for every unknown overdose.",
        "Never intubate only to give charcoal.",
        "Naloxone treats breathing, not sleep.",
        "Poison centre: 1800 116 117.",
      ],
    },
  },

  "emergency-organophosphate-carbamate": {
    checked: "2026-12",
    updated: [
      "AHA 2023 focused update: atropine is class 1; pralidoxime is class 2a for organophosphate poisoning.",
      "2025 systematic review: magnesium may help, but evidence is from small studies; calcium-channel blockers are unsupported.",
    ],
    master: {
      heading: "Organophosphate and carbamate poisoning in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Cholinesterase inhibition with muscarinic, nicotinic and central signs"],
        ["Enzyme bond", "OP phosphorylates and may age; carbamate reverses and does not age"],
        ["Muscarinic", "DUMBELS: wet chest is the main danger"],
        ["Nicotinic", "Fasciculations, weakness, fast pulse, high BP"],
        ["Central", "Agitation, seizures, coma, apnoea"],
        ["Tests", "Clinical diagnosis; cholinesterase confirms; gas, ECG, chest X-ray"],
        ["Safety", "Gloves, gown, eye protection, ventilation; wash after life support begins"],
        ["Atropine", "1.8-3 mg IV, double every 5 min; child 0.02-0.05 mg/kg"],
        ["Targets", "Clear chest, HR over 80, SBP over 80, dry axillae, pupils not pinpoint"],
        ["Infusion", "10-20% of total loading dose each hour"],
        ["Oxime", "30 mg/kg over 15-30 min, then 8 mg/kg/h; mixed evidence"],
        ["Intermediate syndrome", "24-96 h; neck and breathing weakness; ventilate"],
        ["Delayed neuropathy", "1-3 weeks; tingling, distal weakness, foot drop"],
        ["Aftercare", "Mental-health care, safe storage, review at 1 and 2-4 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Atropinisation",
        steps: [
          { label: "Wet chest or other muscarinic signs", detail: "PPE, suction, oxygen, airway", tone: "warn" },
          { label: "Atropine 1.8-3 mg IV", detail: "Child 0.02-0.05 mg/kg" },
          { label: "Check five targets at 5 minutes", detail: "Chest, HR over 80, SBP over 80, axillae, pupils", tone: "decision" },
          { label: "Not reached: double the dose", detail: "Repeat every 5 minutes", tone: "warn" },
          { label: "Reached: start infusion", detail: "10-20% of total loading dose per hour" },
          { label: "Check for relapse or toxicity", detail: "Every 15 minutes at first, then hourly", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Problem during atropine infusion",
        root: "Patient changes on infusion",
        arms: [
          { label: "Wet chest or wheeze returns", tone: "warn", steps: ["Under-atropinised", "Repeat bolus", "Increase infusion"] },
          { label: "Fever, delirium, silent bowel", tone: "warn", steps: ["Excess atropine", "Stop and cool", "Restart at 70-80% when settled"] },
          { label: "Weak neck, dry chest", tone: "decision", steps: ["Intermediate syndrome", "Do not raise atropine", "Move to ventilation"] },
        ],
      },
      {
        kind: "compare",
        heading: "Intermediate syndrome or delayed neuropathy?",
        columns: ["Feature", "Intermediate syndrome", "Delayed neuropathy"],
        rows: [
          ["Time", "24-96 hours", "1-3 weeks"],
          ["Muscles", "Neck, proximal, breathing", "Distal legs and hands"],
          ["Sensation", "Normal", "Tingling or loss"],
          ["Main risk", "Respiratory failure", "Disability"],
          ["Treatment", "Ventilation", "Rehabilitation"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["These poisons block **acetylcholinesterase**.", "OPs phosphorylate the enzyme and may **age**.", "Carbamates reverse within about **24-48 hours** and do not age.", "Early death is mainly from **respiratory failure**."] },
        { title: "Pathophysiology", points: ["**Muscarinic excess** gives secretions, wheeze and slow pulse.", "**Nicotinic excess** gives fasciculations and weakness.", "**Central excess** gives seizures, coma and apnoea.", "Atropine treats muscarinic signs, **not muscle weakness**.", "Dimethyl compounds age faster than diethyl compounds."] },
        { title: "Clinical features", points: ["Remember **DUMBELS** for muscarinic signs.", "Fast pulse and large pupils can be **nicotinic**.", "Children may show mainly drowsiness, floppiness or seizures.", "Skin exposure and fat-soluble agents may act **late**."] },
        { title: "Examination", points: ["Listen for a **wet, wheezy chest**.", "Look for sweating, tears, small pupils and fasciculations.", "Test **neck lift** and single-breath count repeatedly.", "The POP scale runs from **0 to 11**; 8-11 is severe."] },
        { title: "Differential diagnosis", points: ["**Opioid** poisoning is dry with slow breathing.", "**Pontine bleed** has no secretions or fasciculations.", "**Krait bite** gives ptosis and paralysis without secretions.", "Check the label because some pesticides are not cholinesterase inhibitors."] },
        { title: "Investigations", points: ["Do not wait for **cholinesterase** results.", "Send gas, glucose, potassium, magnesium, creatinine, ECG and chest X-ray.", "Plasma cholinesterase confirms exposure but predicts severity poorly.", "Look for **long QT** and aspiration."] },
        { title: "Treatment - first line", points: ["Wear PPE, clear the airway and give oxygen.", "Give atropine **1.8-3 mg IV** and double every 5 minutes.", "Aim for a **clear chest**, pulse over 80 and systolic BP over 80.", "Then infuse **10-20%** of the total loading dose each hour.", "Wash skin with soap and water without delaying life support."] },
        { title: "Treatment - next steps", points: ["Use **diazepam** for seizures and agitation.", "Pralidoxime is an **adjunct**; mortality evidence conflicts.", "Intubate early and avoid **suxamethonium**.", "Fever, delirium and silent bowel mean **atropine excess**.", "Magnesium is still unproven."] },
        { title: "Complications and red flags", points: ["**Intermediate syndrome** comes at 24-96 hours and needs ventilation.", "**Delayed neuropathy** comes at 1-3 weeks with foot drop.", "Watch for aspiration, arrhythmia, ARDS and pancreatitis.", "Return of secretions means atropine is too low."] },
        { title: "Referral and follow-up", points: ["Send symptomatic patients to a **ventilator-equipped unit**.", "Continue atropine during transfer and write the total dose.", "Observe at least **24 hours** after stopping atropine.", "Review at 1 week and **2-4 weeks**.", "Arrange mental-health care and safe pesticide storage."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Atropine", "1.8-3 mg IV; child 0.02-0.05 mg/kg", "Double every 5 min; then infusion", "Fever, delirium, ileus, retention"],
            ["Atropine infusion", "10-20% of loading dose per hour", "Adjust to targets", "Relapse if low; toxicity if high"],
            ["Pralidoxime", "30 mg/kg over 15-30 min, then 8 mg/kg/h", "By protocol", "Never push fast; kidney disease"],
            ["Diazepam", "5-10 mg IV; child 0.1-0.3 mg/kg", "Repeat by response", "Low breathing"],
          ],
        },
        {
          heading: "Three phases",
          columns: ["Phase", "Time", "Key sign", "Treatment"],
          rows: [
            ["Cholinergic crisis", "Minutes to 24 h", "Wet chest", "Atropine and airway"],
            ["Intermediate syndrome", "24-96 h", "Weak neck flexion", "Ventilation"],
            ["Delayed neuropathy", "1-3 weeks", "Foot drop", "Rehabilitation"],
          ],
        },
        {
          heading: "OP versus carbamate",
          columns: ["Feature", "Organophosphate", "Carbamate"],
          rows: [
            ["Ageing", "Yes", "No"],
            ["Duration", "Days or longer", "Often 24-48 h"],
            ["Atropine", "Needed", "Needed"],
            ["Oxime", "Adjunct", "Usually not needed"],
          ],
        },
      ],
      remember: [
        "Atropinise the chest, not the pupil.",
        "Three, six, twelve, twenty-four: double every 5 minutes.",
        "Atropine dries; the ventilator breathes.",
        "Head off the pillow, four-hourly, for four days.",
        "Dimethyl ages faster than diethyl.",
        "Hot, confused and silent bowel: stop atropine.",
      ],
    },
  },

  "emergency-antivenom-in-practice": {
    checked: "2026-12",
    updated: [
      "NAPSE 2024 and Indian protocols: start with 8-10 vials; 5-10 vials (reportedly 6 in NAPSE) 6-hourly for haemotoxic illness; neurotoxic maximum 20; rethink at 30 vials.",
      "MoHFW STG 2017: low-dose SC adrenaline before ASV except in hypertension or suspected heart disease.",
      "Sagar 2020 trial: a lower-dose haemotoxic protocol had similar mortality and morbidity.",
    ],
    master: {
      heading: "Giving antivenom in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Purpose", "Neutralises circulating venom; does not repair damaged tissue"],
        ["Indication", "Non-clotting blood, bleeding, paralysis, shock, AKI, severe spreading swelling"],
        ["No indication", "Fang marks, pain or fear alone"],
        ["20WBCT", "2 mL, new dry glass tube, 20 min, tilt once"],
        ["Preparation", "ABC, IV lines, monitor, adrenaline and airway kit; no skin test"],
        ["Prevention", "Adrenaline 0.25 mg SC by protocol; avoid in hypertension or heart disease"],
        ["Start", "10 vials IV over 30-90 min, usually about 1 h; same in children"],
        ["Reaction", "Stop, adrenaline 0.5 mg IM, oxygen, fluids, restart slowly"],
        ["Haemotoxic repeat", "20WBCT at 6 h; 5-10 vials (6 in some protocols) 6-hourly until clotting"],
        ["Neurotoxic repeat", "Second 10 vials if no improvement at 1-2 h; maximum 20"],
        ["Neostigmine", "1.5 mg IV after atropine 0.6 mg; stop if no response after 3 doses"],
        ["Transfer", "After first dose for ventilation, dialysis, shock or severe bleeding"],
        ["Late reaction", "Serum sickness at 5-24 days; antihistamine or prednisolone"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Should I give antivenom?",
        steps: [
          { label: "ABC and brief neurological check", detail: "Breathing, ptosis, neck lift, breath count" },
          { label: "Do the 20WBCT", detail: "New glass tube, 2 mL, 20 minutes" },
          { label: "Any sign of envenoming?", detail: "Non-clotting blood, paralysis, shock, AKI or severe swelling", tone: "decision" },
          { label: "No: observe for 24 hours", detail: "Test hourly for 3 h, then 4-6 hourly" },
          { label: "Yes: prepare and give 10 vials", detail: "IV over 30-90 min; adrenaline drawn up", tone: "warn" },
          { label: "Review by syndrome", detail: "Blood at 6 h; nerves at 1-2 h", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Reaction during antivenom",
        steps: [
          { label: "Rash, wheeze, vomiting or collapse", tone: "warn" },
          { label: "Stop ASV and keep the line", detail: "Lie flat, call for help" },
          { label: "Adrenaline IM", detail: "0.5 mg adult; 0.01 mg/kg child, maximum 0.5 mg", tone: "warn" },
          { label: "Oxygen and fluid", detail: "500-1000 mL adult; 10 mL/kg child" },
          { label: "Better at 5 minutes?", detail: "No: repeat IM dose; after two doses plan infusion", tone: "decision" },
          { label: "Restart ASV slowly", detail: "10-15 minutes, then planned rate", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Repeat decision after 10 vials",
        root: "First 10 vials completed",
        arms: [
          { label: "Haemotoxic", tone: "decision", steps: ["20WBCT at 6 hours", "Not clotted: 5-10 vials", "Repeat 6-hourly", "Rethink at 30 vials"] },
          { label: "Neurotoxic", tone: "decision", steps: ["Check at 1-2 hours", "No improvement: 10 vials", "Maximum 20 vials", "Ventilate"] },
          { label: "Improving", tone: "good", steps: ["No more ASV", "Keep monitoring for 24 hours", "Warn about serum sickness"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Antivenom binds **circulating venom** but does not repair tissue.", "Indian polyvalent ASV covers the **big four** snakes.", "Give it for **envenoming**, not for the bite alone.", "Children receive the **same number of vials**."] },
        { title: "Pathophysiology", points: ["After venom is neutralised, the liver needs about **6 hours** to restore clotting.", "**Cobra** paralysis may respond to neostigmine.", "**Krait** damages nerve endings, so recovery takes days.", "Late venom absorption can bring coagulopathy back."] },
        { title: "Clinical features", points: ["Give ASV for **bleeding, paralysis, shock or kidney injury** due to venom.", "Swelling beyond half the bitten limb is a local indication.", "Fang marks and fear alone need observation.", "Late arrival is not a reason to refuse ASV."] },
        { title: "Differential diagnosis", points: ["**Panic** causes tingling but not true ptosis.", "Early collapse with rash or wheeze is **anaphylaxis**.", "Rigors and fever at 1-2 hours suggest a **pyrogenic reaction**.", "Weak breathing with ptosis is **venom paralysis**."] },
        { title: "Investigations", points: ["Use 2 mL blood in a **new, dry glass tube**.", "Leave still for **20 minutes**, then tilt once.", "If clotted, repeat hourly for 3 hours, then 4-6 hourly.", "After ASV, retest at **6 hours**.", "Normal clotting does not exclude cobra or krait bite."] },
        { title: "Treatment - first line", points: ["Do not do a **skin test**.", "Draw up **adrenaline** and prepare airway equipment.", "Preventive adrenaline is **0.25 mg SC (0.25 mL of 1:1000)**, avoided in hypertension or heart disease.", "Start **8-10 vials IV**, usually over about 1 hour.", "Watch closely during the first 30 minutes."] },
        { title: "Inpatient / emergency care", points: ["For a reaction, **stop ASV** and give adrenaline 0.5 mg IM.", "Child dose is **0.01 mg/kg**, up to 0.5 mg.", "Repeat every 5 minutes if needed, with oxygen and fluid.", "Restart slowly when signs settle.", "Antihistamine and steroid are **secondary**."] },
        { title: "Treatment - next steps", points: ["Haemotoxic: **5-10 vials 6-hourly** (6 in some protocols) until blood clots.", "Neurotoxic: second **10 vials**, with a maximum of 20.", "Rethink more ASV at **30 vials**.", "Neostigmine is **1.5 mg IV** after atropine 0.6 mg.", "No response after 3 doses suggests **krait**."] },
        { title: "Referral and follow-up", points: ["Give the **first dose before transfer** when possible.", "Transfer for weak breathing, shock, low urine output or serious bleeding.", "Record vials, batch, reactions and test times.", "Warn about **serum sickness** at 5-24 days.", "Review wound, creatinine and strength at 1-2 weeks."] },
        { title: "Latest updates", points: ["**NAPSE 2024** aims to halve snakebite deaths by 2030.", "Trials suggest **lower doses** may be enough, but national advice still starts with 8-10 vials.", "Repeat-dose numbers differ, so use **one protocol** throughout."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Polyvalent ASV", "8-10 vials IV", "30-90 min", "Anaphylaxis, fever, serum sickness"],
            ["Preventive adrenaline", "0.25 mg SC; child 0.005 mg/kg", "Once before ASV", "Avoid in hypertension or heart disease"],
            ["Treatment adrenaline", "0.5 mg IM; child 0.01 mg/kg", "Repeat every 5 min if needed", "Fast pulse, tremor"],
            ["Neostigmine", "1.5 mg IV after atropine 0.6 mg", "0.5 mg every 30 min for 5 doses if response", "Slow pulse, secretions; not for krait"],
          ],
        },
        {
          heading: "Repeat rules",
          columns: ["Type", "Check", "Repeat", "Limit"],
          rows: [
            ["Haemotoxic", "20WBCT at 6 h", "5-10 vials 6-hourly", "Rethink at 30 vials"],
            ["Neurotoxic", "Power at 1-2 h", "10 vials once", "20 vials"],
            ["AKI alone", "Urine and potassium", "None", "Dialysis assessment"],
          ],
        },
        {
          heading: "Reactions",
          columns: ["Reaction", "Time", "Sign", "Treatment"],
          rows: [
            ["Anaphylactic", "10-180 min", "Rash, wheeze, shock", "IM adrenaline"],
            ["Pyrogenic", "1-2 h", "Rigors, fever", "Pause, fluids, paracetamol"],
            ["Serum sickness", "5-24 days", "Fever, rash, joint pain", "Antihistamine or prednisolone"],
          ],
        },
      ],
      remember: [
        "Treat envenoming, not fang marks.",
        "Blood at 6 hours; nerves at 1-2 hours.",
        "Stop, adrenaline, support, restart.",
        "New glass, 2 mL, 20 minutes, one tilt.",
        "Same vials for a child; less fluid.",
        "Twenty vials for nerves, then ventilate.",
        "Three failed neostigmine doses suggest krait.",
      ],
    },
  },

};

export default revision;
