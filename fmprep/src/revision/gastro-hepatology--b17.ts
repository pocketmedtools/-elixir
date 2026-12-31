import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gastro-hepatology-acute-pancreatitis": {
    checked: "2026-12",
    updated: [
      "ACG 2024: moderate Ringer lactate, low-fat solids within 24-48 hours in mild disease, no prophylactic antibiotics",
      "IAP/APA/EPC/IPC/JPS 2025: revised international guideline replaces the 2013 version and adds follow-up",
      "ACC/AHA 2026: triglyceride lowering to prevent pancreatitis, especially at 1000 mg/dL or higher",
    ],
    master: {
      heading: "Acute pancreatitis on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acute pancreatic inflammation; any 2 of 3: typical pain, lipase or amylase 3 times ULN, typical imaging"],
        ["Causes", "Gallstones, alcohol, triglyceride over 1000 mg/dL, calcium, drugs, ERCP, trauma, tumour"],
        ["Severity", "Mild: no organ failure. Moderately severe: 48 hours or less, or complication. Severe: over 48 hours"],
        ["Prediction", "BISAP 3 or more; SIRS beyond 48 hours; rising urea; CRP over 150 mg/L at 48 hours"],
        ["Tests", "Lipase, CBC, urea, creatinine, calcium, glucose, LFT, triglyceride, ECG, ultrasound"],
        ["CT", "After 72-96 hours unless diagnosis is doubtful"],
        ["Fluids", "Ringer lactate 10 mL/kg if hypovolaemic, then 1.5 mL/kg/hour; reassess often"],
        ["Feeding", "Low-fat oral food in 24-48 hours if mild; NG or NJ if unable; parenteral last"],
        ["Antibiotics", "Only for infection, never as prophylaxis"],
        ["ERCP", "Within 24 hours for cholangitis; not for pancreatitis alone"],
        ["Collections", "Fluid or pseudocyst without necrosis; necrotic collection or walled-off necrosis; 4-week line"],
        ["Prevention", "Same-admission cholecystectomy, repeated alcohol advice, fenofibrate"],
        ["Follow-up", "1-2 weeks, 4-6 weeks, 3 months; HbA1c yearly; faecal elastase if symptoms"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected acute pancreatitis",
        steps: [
          { label: "Severe constant epigastric pain", detail: "ECG, vitals, SpO2, erect chest X-ray" },
          { label: "Lipase 3 times ULN or more?", detail: "Yes with typical pain: diagnosis made", tone: "decision" },
          { label: "Doubtful pain or enzyme", detail: "CECT now", tone: "warn" },
          { label: "Find the cause", detail: "Ultrasound, LFT, calcium, triglyceride, alcohol and drug history" },
          { label: "Predict severity", detail: "BISAP, SIRS, urea and haematocrit at 0, 24 and 48 hours", tone: "decision" },
          { label: "Grade at 48 hours", detail: "Persistent organ failure is severe disease", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment from admission to discharge",
        steps: [
          { label: "Resuscitate", detail: "Ringer lactate 10 mL/kg if dry, then 1.5 mL/kg/hour; oxygen" },
          { label: "Relieve pain", detail: "Paracetamol 1 g IV, then opioid" },
          { label: "Feed early", detail: "Low-fat solids in 24-48 hours if mild; tube if unable", tone: "good" },
          { label: "Look for infection", detail: "Antibiotics only if proven or strongly suspected", tone: "decision" },
          { label: "Drain only when needed", detail: "ERCP for cholangitis; step-up for infected necrosis", tone: "warn" },
          { label: "Remove the cause", detail: "Cholecystectomy, alcohol plan, fenofibrate", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Name the collection",
        root: "Collection on CT",
        arms: [
          { label: "No necrosis", tone: "good", steps: ["Under 4 weeks: acute fluid collection", "Over 4 weeks: pseudocyst", "Usually observe"] },
          { label: "Necrosis present", tone: "warn", steps: ["Under 4 weeks: acute necrotic collection", "Over 4 weeks: walled-off necrosis", "Infected: antibiotics and step-up drainage"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Diagnosis needs **two of three**: typical pain, lipase or amylase 3 times normal, typical imaging.", "About **80% are mild** and recover within a week.", "**Persistent organ failure** carries the highest mortality.", "Early deaths are from SIRS; late deaths are from **infected necrosis**."] },
        { title: "Causes and risk factors", points: ["**Gallstones** and **alcohol** cause most attacks.", "**Triglyceride above 1000 mg/dL** is a cause; send the sample at admission.", "**ALT above 150 U/L** suggests gallstones.", "Others: hypercalcaemia, drugs, ERCP, trauma, mumps, scorpion sting.", "Over 40 with no cause: look for a **pancreatic tumour**."] },
        { title: "Classification that matters", points: ["**Mild**: no organ failure and no complication.", "**Moderately severe**: organ failure lasting 48 hours or less, or a local complication.", "**Severe**: organ failure lasting more than 48 hours.", "Organ failure means **modified Marshall score 2 or more**: lung, circulation or kidney."] },
        { title: "Clinical features", points: ["Sudden, constant **epigastric pain** goes to the back and eases on leaning forward.", "Vomiting does not relieve the pain.", "**Cullen and Grey Turner signs** are late and rare.", "**Eruptive xanthomas** and milky serum suggest very high triglyceride.", "Fever with jaundice suggests **cholangitis**."] },
        { title: "Investigations", points: ["**Lipase** is better than amylase but does not show severity.", "Do an **ECG** and an **ultrasound** in every patient.", "Follow **urea, haematocrit and SIRS** over 48 hours.", "Delay **CECT** to 72-96 hours unless the diagnosis is doubtful.", "Use **MRCP or EUS** for a suspected duct stone or unexplained attack."] },
        { title: "Treatment - first line", points: ["Use **Ringer lactate**: 10 mL/kg if hypovolaemic, then 1.5 mL/kg/hour.", "Reassess often; too much fluid causes **overload**.", "Give IV **paracetamol**, then an opioid; morphine is allowed.", "Start **low-fat solid food within 24-48 hours** in mild disease.", "Do **not** give prophylactic antibiotics."] },
        { title: "Treatment - next steps", points: ["Unable to eat by about 72 hours: use an **NG or NJ tube**.", "**ERCP within 24 hours** is for cholangitis only.", "High triglyceride with high glucose: **insulin 0.1 unit/kg/hour** with close monitoring.", "Infected necrosis: antibiotics, delay if stable, then **step-up drainage**."] },
        { title: "Complications and red flags", points: ["Low SpO2, low BP or low urine output: **ICU transfer**.", "New fever after the first week suggests **infected necrosis**.", "Sudden bleeding suggests a **pseudoaneurysm**; do CT angiography.", "A **pseudocyst** is over 4 weeks old and has no solid necrosis."] },
        { title: "Referral and follow-up", points: ["Mild gallstone disease: **cholecystectomy before discharge**.", "Repeat **alcohol and tobacco advice** at every visit.", "Use **fenofibrate** and a very low-fat diet for high triglyceride.", "Check **HbA1c** at 3 months, then yearly.", "Oily stool or weight loss: test **faecal elastase**."] },
        { title: "Latest updates", points: ["**ACG 2024** supports moderate Ringer lactate and early solid food.", "The **2025 international guideline** adds advice on discharge and follow-up.", "**Olezarsen** reduced pancreatitis in severe hypertriglyceridaemia trials."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ringer lactate", "10 mL/kg IV if dry, then 1.5 mL/kg/hour", "Until eating; reassess often", "Overload; avoid in hypercalcaemia"],
            ["Paracetamol", "1 g IV every 6-8 hours", "Until pain settles", "Liver injury; maximum 4 g/day"],
            ["Morphine", "2-5 mg IV slowly", "Short term", "Respiratory depression"],
            ["Meropenem", "1 g IV every 8 hours", "Infected necrosis, by culture", "Seizures; lowers valproate"],
            ["Regular insulin", "0.1 unit/kg/hour IV", "Until triglyceride is under 500 mg/dL", "Low glucose, low potassium"],
            ["Fenofibrate", "145-160 mg orally daily", "Long term", "Myopathy, gallstones, CKD"],
          ],
        },
        {
          heading: "Atlanta severity",
          columns: ["Grade", "Organ failure", "Complication"],
          rows: [["Mild", "None", "None"], ["Moderately severe", "48 hours or less", "May be present"], ["Severe", "Over 48 hours", "Usually present"]],
        },
        {
          heading: "Collections",
          columns: ["Time", "Without necrosis", "With necrosis"],
          rows: [["Under 4 weeks", "Acute peripancreatic fluid collection", "Acute necrotic collection"], ["Over 4 weeks", "Pseudocyst", "Walled-off necrosis"]],
        },
      ],
      remember: [
        "**2-48-4**: two of three criteria, 48 hours for severity, 4 weeks for collections.",
        "**BISAP**: BUN, Impaired mind, SIRS, Age over 60, Pleural effusion.",
        "**Eat early, scan late.**",
        "Lipase makes the diagnosis; organs make the severity.",
        "Fever in week 1 is usually SIRS; fever after week 1 may be infected necrosis.",
        "Milky blood plus belly pain: check triglyceride.",
        "ERCP for cholangitis, cholecystectomy for the gall bladder.",
      ],
    },
  },
};

export default revision;
