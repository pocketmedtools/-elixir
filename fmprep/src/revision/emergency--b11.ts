import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-poisoning-general-approach": {
    checked: "2026-12",
    updated: [
      "Clinical Toxicology Recommendations Collaborative 2025: charcoal may be given beyond 1 hour for selected poisons; adult dose 50 g.",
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
        { title: "Latest updates", points: ["2025 advice allows **charcoal after 1 hour** for selected poisons.", "The 2013 paper still advises **against routine lavage**.", "Quote the **AHA 2023** update for toxic cardiac arrest."] },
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

};

export default revision;
