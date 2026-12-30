import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-physiology-ageing-atypical": {
    checked: "2026-12",
    updated: [
      "AHA 2022 statement on acute coronary syndrome in older adults: look for breathlessness, fainting or sudden confusion",
      "ADJUST-PE 2014: D-dimer cut-off is age x 10 from 50 years",
      "Surks 2007 data: TSH upper limit about 7.5 mIU/L at 80 or over",
    ],
    master: {
      heading: "Normal ageing and atypical illness in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Loss of reserve with preserved resting function = homeostenosis"],
        ["Heart", "Stiff arteries, slow filling, low maximal rate, blunted baroreflex"],
        ["Lung", "PaO2 falls, residual volume rises, PaCO2 unchanged"],
        ["Kidney", "GFR falls about 1 mL/min a year; creatinine looks normal"],
        ["Immune and temperature", "Less fever, weaker vaccine response, heat stroke and hypothermia"],
        ["Four patterns", "Non-specific decline, altered symptom, weakest link, hidden illness"],
        ["Infarction", "Breathlessness, syncope, confusion; chest pain in only 40% at 85 or over"],
        ["Infection", "Oral temperature above 37.8 C once, or 1.1 C above baseline; count respiratory rate"],
        ["Other masks", "Soft acute abdomen, apathetic thyrotoxicosis, depression as pain"],
        ["Labs that change", "ESR, D-dimer, TSH, NT-proBNP, PaO2"],
        ["Labs that do not", "Haemoglobin, electrolytes, bilirubin, INR, PaCO2"],
        ["Drugs", "Less water, more fat, less phase I, lower renal clearance, more sensitivity"],
        ["Action", "Baseline, vital signs, glucose, ECG, bloods, X-ray; stop culprit drug; admit if delirium"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Sudden functional decline in an older person",
        steps: [
          { label: "Ask the family for the baseline two weeks ago", detail: "Tempo, new drugs, falls, intake, bowels, urine" },
          { label: "Full vital signs and glucose", detail: "Respiratory rate for 1 minute, SpO2, standing BP, temperature" },
          { label: "Any red flag?", detail: "New delirium, rate 25 or more, SpO2 below 92%, systolic below 100", tone: "decision" },
          { label: "Yes: admit and treat", detail: "ECG within 10 minutes, cultures, lactate, fluids 250-500 mL", tone: "warn" },
          { label: "No: basic screen", detail: "ECG, CBC, creatinine, electrolytes, calcium, CRP, chest X-ray" },
          { label: "Stop culprit drugs and treat the cause" },
          { label: "Review in 48-72 hours against the baseline", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Four patterns of atypical presentation",
        root: "Atypical illness in the old",
        arms: [
          { label: "Non-specific decline", tone: "warn", steps: ["Delirium, fall, immobility", "Incontinence, poor intake"] },
          { label: "Altered or absent symptom", steps: ["Painless infarction", "Pneumonia without fever"] },
          { label: "Weakest link", steps: ["UTI causing heart failure or delirium"] },
          { label: "Hidden illness", tone: "decision", steps: ["Depression, abuse, sensory loss", "Found only by asking"] },
        ],
      },
      {
        kind: "ladder",
        heading: "Safe prescribing steps in the old",
        steps: [
          { label: "Is the symptom caused by a drug?", tone: "decision" },
          { label: "Try non-drug treatment first" },
          { label: "Calculate creatinine clearance", detail: "(140 - age) x weight / (72 x creatinine); x 0.85 in women" },
          { label: "Start low", detail: "One-third to half the adult dose for risky drugs" },
          { label: "Change one drug at a time and review", tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Homeostenosis**: resting function is kept but reserve is lost.", "A small stress makes the **weakest system** fail first.", "**Atypical presentation** means missing, faint or misplaced symptoms.", "Highest risk: over 85, frail, dementia, many diseases, many drugs."] },
        { title: "Pathophysiology", points: ["**Heart**: stiff arteries, slow filling, lower maximal heart rate, weak baroreflex.", "**Lung**: residual volume rises, PaO2 falls, PaCO2 stays normal.", "**Kidney**: GFR falls about 1 mL/min a year; creatinine misleads.", "**Water**: weak thirst and poor concentration cause quick dehydration.", "**Immune**: less fever, more zoster and TB.", "**Body**: less muscle and water, more fat.", "**Skin and temperature**: unreliable turgor, heat stroke, hypothermia."] },
        { title: "Classification that matters", points: ["**Non-specific decline**: delirium, fall, immobility, incontinence, poor intake.", "**Altered symptom**: painless infarction, soft acute abdomen.", "**Weakest link**: UTI causing heart failure or confusion.", "**Hidden illness**: depression, abuse, falls, sensory loss."] },
        { title: "Clinical features", points: ["**Infarction**: breathlessness, syncope or confusion; only 40% have chest pain at 85 or over.", "**Pneumonia**: tachypnoea, hypoxia and a fall without fever or cough.", "**Acute abdomen**: mild pain and no rigidity.", "**Apathetic thyrotoxicosis**: weight loss, AF and apathy.", "**Depression**: body pains and poor memory.", "**Hypoglycaemia**: confusion or a stroke-like deficit."] },
        { title: "Examination", points: ["Get the **baseline** from the family first.", "Count **respiratory rate** for one full minute.", "Compare **BP with usual BP**; 110 systolic may be shock.", "Fever: single oral reading **above 37.8 C**, or 1.1 C above baseline.", "Look at the **sacrum, heels, feet, bladder and rectum**."] },
        { title: "Investigations", points: ["Screen: glucose, ECG, CBC, creatinine, electrolytes, calcium, CRP, chest X-ray.", "**ESR limit**: age/2 in men, (age + 10)/2 in women.", "**D-dimer**: age x 10 micrograms/L from 50.", "**TSH**: upper limit about 7.5 mIU/L at 80.", "**Haemoglobin, electrolytes, liver tests** do not change with age.", "**Troponin**: look for a rise or fall, not one value.", "Treat **bacteriuria** only with symptoms or sepsis."] },
        { title: "Treatment - first line", points: ["**Stop culprit drugs** and treat the cause.", "Calculate **Cockcroft-Gault** clearance before dosing.", "Start low, go slow, one change at a time.", "Choose **lorazepam** over diazepam if a benzodiazepine is unavoidable.", "Keep glasses, hearing aid, fluids, food and walking going."] },
        { title: "Inpatient / emergency care", points: ["**Sepsis**: cultures, lactate, early antibiotic, fluid boluses of 250-500 mL with rechecks.", "**Infarction**: aspirin 300-325 mg chewed and transfer for primary PCI.", "**Fibrinolysis at 75 or over**: half-dose tenecteplase, no enoxaparin bolus.", "Avoid needless catheters, cannulas and bed rest."] },
        { title: "Complications and red flags", points: ["**New delirium**, rate 25 or more, or SpO2 below 92%: admit.", "**Hypothermia in sepsis** is worse than fever.", "Sudden inability to stand: think fracture, stroke, cord or sepsis.", "Late diagnosis raises mortality; bed rest costs independence."] },
      ],
      tables: [
        {
          heading: "Safer starting doses",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500-650 mg oral 6-8 hourly; maximum 3 g/day, 2 g if frail", "Shortest need", "Liver injury"],
            ["Morphine", "2.5 mg oral 4-6 hourly", "Titrate on review", "Constipation, delirium, CKD build-up"],
            ["Digoxin", "0.0625-0.125 mg oral daily", "Long term with checks", "Toxic with low potassium or CKD"],
            ["Levothyroxine", "12.5-25 micrograms oral daily", "Increase every 6-8 weeks", "Angina, AF"],
            ["Sertraline", "25 mg oral daily", "50 mg after 1-2 weeks", "Hyponatraemia, falls"],
            ["Haloperidol", "0.25-0.5 mg oral or IM", "Single doses", "QT prolongation; avoid in Parkinson disease"],
          ],
        },
        {
          heading: "Classic versus old-age picture",
          columns: ["Illness", "In the old", "First test"],
          rows: [
            ["Infarction", "Breathlessness, syncope, confusion", "ECG, repeat troponin"],
            ["Pneumonia", "Tachypnoea, fall, no fever", "SpO2, chest X-ray"],
            ["Perforation", "Mild pain, distension", "Erect X-ray, CT"],
            ["Thyrotoxicosis", "Apathy, weight loss, AF", "TSH, free T4"],
            ["Pulmonary embolism", "Syncope, hypoxia", "Age-adjusted D-dimer, CT angiogram"],
          ],
        },
        {
          heading: "Lab tests: changes or not",
          columns: ["Test", "With age", "Cut-off to use"],
          rows: [
            ["Haemoglobin", "No change", "13 men, 12 g/dL women"],
            ["ESR", "Rises", "Age/2 or (age + 10)/2"],
            ["D-dimer", "Rises", "Age x 10 from 50"],
            ["PaO2", "Falls", "About 100 minus age/3"],
            ["PaCO2", "No change", "Above 45 is disease"],
          ],
        },
      ],
      remember: [
        "**Normal at rest, no reserve in stress.**",
        "**Weakest link fails first.**",
        "**LOT** benzodiazepines skip phase I: lorazepam, oxazepam, temazepam.",
        "A normal creatinine can hide a clearance of 33 mL/min.",
        "**Confusion plus fast breathing** is pneumonia until proved otherwise.",
        "Anaemia, incontinence and weight loss are never due to age alone.",
      ],
    },
  },
};

export default revision;
