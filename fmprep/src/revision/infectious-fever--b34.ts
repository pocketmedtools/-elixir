import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "infectious-fever-monsoon-fever-test-timing": {
    checked: "2026-12",
    updated: [
      "WHO dengue laboratory interim guidance 2025: NS1 detectable up to 9 days in primary and about 6 days in secondary infection",
    ],
    master: {
      heading: "Monsoon fever clinic: tests by day of illness",
      columns: ["Heading", "What to write"],
      rows: [
        ["Principle", "Organism or antigen early; antibody from about day 5; review daily"],
        ["Day 1", "First calendar day of fever; write it on every slip"],
        ["Causes", "Malaria, dengue, scrub typhus, enteric fever, leptospirosis, chikungunya, influenza"],
        ["Days 1-3", "Malaria RDT + smear, CBC with haematocrit, dengue NS1"],
        ["Days 4-5", "NS1 + dengue IgM, repeat CBC and malaria test, blood culture if likely"],
        ["Days 6-10", "Dengue, scrub, leptospira IgM by exposure; culture, LFT, creatinine, urine"],
        ["Beyond 14 days", "TB, HIV, abscess, endocarditis, kala-azar"],
        ["CBC trend", "WBC falls first, then platelets; haematocrit rise of 20% means leak"],
        ["Co-infection", "Suspect if fever lasts beyond day 7 of dengue or 48 hours of malaria treatment"],
        ["OPD care", "Paracetamol, fluids, no NSAIDs, no blind antibiotic in days 1-3"],
        ["Admit", "Warning signs, shock, SpO2 under 94%, oliguria, drowsiness, pregnancy, infancy"],
        ["Public health", "IHIP reporting, cluster alert, source reduction"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Test by day of illness",
        steps: [
          { label: "Fever without a focus", detail: "Fix day 1; ask exposure and drugs taken" },
          { label: "Shock, bleeding, drowsy, breathless?", detail: "Yes: resuscitate, full panel, transfer", tone: "warn" },
          { label: "Malaria RDT and smear for everyone", detail: "Repeat every 12-24 hours if suspicion persists", tone: "decision" },
          { label: "Days 1-3: CBC and NS1", detail: "No IgM, no Widal" },
          { label: "Days 4-5: NS1 plus IgM", detail: "Repeat CBC; culture before antibiotic" },
          { label: "Days 6-10: IgM by exposure", detail: "Dengue, scrub typhus, leptospira" },
          { label: "Review within 24-48 hours", detail: "Dengue: until 48 hours after fever settles", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Clinic response by triage colour",
        steps: [
          { label: "Green: well, no risk factor", detail: "Stepwise tests, paracetamol, fever card", tone: "good" },
          { label: "Yellow: risk group or warning sign", detail: "Same-day CBC; observe or admit", tone: "decision" },
          { label: "Red: shock or organ dysfunction", detail: "Resuscitate, glucose, cultures, malaria test, transfer", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Antigen and organism tests versus IgM",
        columns: ["Feature", "Organism or antigen", "IgM antibody"],
        rows: [
          ["Best time", "Days 1-5", "Day 5 onwards"],
          ["Examples", "Smear, RDT, NS1, PCR, culture", "Dengue, scrub, leptospira ELISA"],
          ["Main false negative", "Late sample, prior drugs", "Early sample"],
          ["Main false positive", "HRP2 after cured malaria", "Past infection, cross-reaction"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "The **day of illness** chooses the test.",
          "**Day 1** is the first day of fever, not the day of the visit.",
          "A six-state Indian study found malaria 17%, dengue 16%, scrub typhus 10%, leptospirosis 7%.",
          "Peak season is roughly **July to November**.",
        ] },
        { title: "Causes and risk factors", points: [
          "Aedes exposure or a street cluster suggests **dengue** or chikungunya.",
          "Forest, mine or migrant work suggests **malaria**.",
          "Farm or scrub exposure suggests **scrub typhus**.",
          "Flood water and foot cuts suggest **leptospirosis**.",
        ] },
        { title: "Pathophysiology", points: [
          "Organisms and antigen peak in **days 1-5**.",
          "**IgM** appears from about day 5 as the organism clears.",
          "Dengue IgM may last up to **3 months**.",
          "In secondary dengue **NS1 clears sooner**.",
        ] },
        { title: "Examination", points: [
          "**Pulse pressure 20 mmHg or less** means shock.",
          "Undress and search for an **eschar**; its absence proves nothing.",
          "**Conjunctival suffusion** with calf pain suggests leptospirosis.",
          "A clear focus ends the undifferentiated fever work-up.",
        ] },
        { title: "Investigations", points: [
          "Days 1-3: **malaria RDT, smear, CBC and NS1**.",
          "Days 4-5: add **dengue IgM** and repeat the malaria test.",
          "Days 6-10: dengue, scrub and leptospira **IgM by exposure**.",
          "Take **blood culture before antibiotics**.",
          "Avoid a single **Widal** and dengue IgG alone.",
          "**HRP2** stays positive for weeks after cured malaria.",
        ] },
        { title: "Differential diagnosis", points: [
          "**White cells fall first** in dengue, then platelets.",
          "A **haematocrit rise of 20%** or more means plasma leak.",
          "Falling haematocrit with tachycardia means **bleeding**.",
          "Neutrophilia with jaundice and AKI suggests **leptospirosis**.",
          "Fever beyond day 7 of dengue suggests **co-infection**.",
        ] },
        { title: "Treatment - first line", points: [
          "Give **paracetamol** and oral fluids; avoid NSAIDs and IM injections.",
          "Give **no antibiotic** to a well patient in days 1-3 without a focus.",
          "Use **doxycycline** when scrub typhus or leptospirosis is likely.",
          "Give antimalarials **only after a test**, unless the patient is critically ill.",
        ] },
        { title: "Complications and red flags", points: [
          "Admit for **warning signs**, shock, breathlessness, drowsiness or oliguria.",
          "Lower the threshold in **pregnancy, infancy** and immunosuppression.",
          "The day fever falls is the **most dangerous day** in dengue.",
        ] },
        { title: "Referral and follow-up", points: [
          "Review suspected dengue **every 24 hours** until 48 hours after fever settles.",
          "Check pulse pressure, urine output, warning signs and CBC each time.",
          "Report cases on **IHIP** and alert the health team about clusters.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs while awaiting results",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "Adult 500-650 mg oral 6-hourly; child 10-15 mg/kg/dose", "As needed", "Maximum 3-4 g/day; less in liver disease"],
            ["Doxycycline", "100 mg oral twice daily", "Usually 7 days", "Oesophagitis; avoid in pregnancy if alternative exists"],
            ["Azithromycin", "500 mg oral once daily", "Usually 5 days for scrub typhus", "QT prolongation, nausea"],
            ["NSAIDs, aspirin", "Avoid", "Until dengue excluded", "Bleeding, AKI"],
          ],
        },
        {
          heading: "Test timing",
          columns: ["Infection", "Early test", "From day 5"],
          rows: [
            ["Malaria", "RDT + smear", "RDT + smear"],
            ["Dengue", "NS1", "IgM"],
            ["Scrub typhus", "Eschar, PCR", "IgM ELISA"],
            ["Leptospirosis", "Blood PCR", "IgM, then MAT"],
            ["Enteric fever", "Blood culture", "Blood culture"],
          ],
        },
        {
          heading: "Laboratory pattern",
          columns: ["Cause", "WBC", "Best clue"],
          rows: [
            ["Dengue", "Low", "Rising haematocrit"],
            ["Malaria", "Normal or low", "Falling Hb, indirect bilirubin"],
            ["Scrub typhus", "Normal or high", "Raised transaminases, eschar"],
            ["Leptospirosis", "High", "High bilirubin with AKI"],
          ],
        },
      ],
      remember: [
        "**Antigen early, antibody late.**",
        "**DATE**: Day of illness, Antigen or antibody, Trend in CBC, Early review.",
        "Malaria has no window; test on any day.",
        "Eschar outranks a negative IgM.",
        "Culture before antibiotic.",
        "White cells fall first and recover first in dengue.",
      ],
    },
  },
  "infectious-fever-severe-malaria": {
    checked: "2026-12",
    updated: [
      "WHO rectal artesunate field guide 2023: single pre-referral dose for young children, with assured onward care",
      "CDC severe malaria guidance: exchange transfusion no longer recommended; weekly haemolysis checks for up to 4 weeks",
    ],
    master: {
      heading: "Severe malaria on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Parasitaemia plus any one WHO severity feature"],
        ["At risk", "Children, pregnancy, non-immune, asplenia, delayed treatment"],
        ["Mechanism", "PfEMP1, cytoadherence, sequestration, lactic acidosis"],
        ["Criteria", "Coma, seizures, prostration, glucose under 40, acidosis, Hb under 7, creatinine over 3, jaundice, ARDS, shock, bleeding, count over 10%"],
        ["Tests", "Smear with count, RDT, glucose, gas, CBC, creatinine, bilirubin, cultures"],
        ["Pre-referral", "IM artesunate; rectal 10 mg/kg if under 6 years and no injection"],
        ["Definitive drug", "Artesunate 2.4 mg/kg at 0, 12, 24 h, then daily; 3 mg/kg under 20 kg"],
        ["Then", "Full 3-day oral ACT"],
        ["Support", "Dextrose, benzodiazepine, careful fluids, blood, dialysis, ventilation"],
        ["Avoid", "Steroids, mannitol, heparin, exchange transfusion"],
        ["Follow-up", "Hb weekly for 4 weeks; neurological review"],
        ["Programme", "Notify, fever survey, nets"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Is this severe malaria?",
        steps: [
          { label: "Fever with exposure or endemic area", detail: "RDT and smear now" },
          { label: "Check GCS, breathing, glucose, urine", detail: "Within minutes", tone: "decision" },
          { label: "Any one severity feature", detail: "Severe, even if count is low", tone: "warn" },
          { label: "Give artesunate now", detail: "Do not wait for the full laboratory report" },
          { label: "Look for a second cause", detail: "Meningitis, sepsis, dengue, leptospirosis" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder",
        steps: [
          { label: "Primary care: first dose and transfer", detail: "IM artesunate 2.4 mg/kg, or 3 mg/kg under 20 kg; correct glucose" },
          { label: "Hospital: artesunate at 0, 12, 24 h", detail: "Then once daily until able to take oral drugs", tone: "warn" },
          { label: "Organ support", detail: "Seizures, cautious fluid, transfusion, dialysis, ventilation" },
          { label: "Oral ACT, full 3 days", detail: "After at least 24 h of parenteral treatment", tone: "good" },
          { label: "Hb weekly for 4 weeks", detail: "Detect delayed haemolysis", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Pre-referral drug choice",
        root: "Severe malaria, transfer needed",
        arms: [
          { label: "Injection possible", tone: "good", steps: ["IM artesunate", "Artemether or quinine if unavailable", "Refer"] },
          { label: "No injection, under 6 years", tone: "decision", steps: ["Rectal artesunate 10 mg/kg once", "Refer immediately"] },
          { label: "No injection, 6 years or older", tone: "warn", steps: ["No rectal artesunate", "Fastest transport to a unit that can inject"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Severe malaria** is parasitaemia with any one WHO severity feature.",
          "Falciparum causes most cases, but **vivax can also kill**.",
          "Most deaths occur in the first **24-48 hours**.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Children, pregnant women and non-immune travellers** are at highest risk.",
          "**Delay in testing** is the most preventable cause.",
          "A **low count** does not exclude severe disease.",
        ] },
        { title: "Pathophysiology", points: [
          "**PfEMP1** makes infected cells stick to small vessels.",
          "**Sequestration** causes coma, acidosis and organ failure.",
          "**Hypoglycaemia** comes from low glycogen, high use and quinine-driven insulin.",
          "**Artesunate kills rings** before they sequester.",
        ] },
        { title: "Classification that matters", points: [
          "**Brain**: GCS under 11, more than two seizures, prostration.",
          "**Metabolic**: glucose under 40 mg/dL, bicarbonate under 15.",
          "**Blood**: Hb under 7 g/dL in adults, under 5 in children.",
          "**Organs**: creatinine over 3 mg/dL, jaundice, ARDS, shock.",
          "**Parasite**: falciparum over 10%.",
        ] },
        { title: "Clinical features", points: [
          "Adults show **jaundice, AKI and ARDS**.",
          "Children show **anaemia, seizures and coma**.",
          "**Deep breathing with a clear chest** suggests acidosis.",
          "**Retinopathy** supports cerebral malaria.",
        ] },
        { title: "Investigations", points: [
          "Send **smear with count**, RDT, glucose, gas, CBC, creatinine and bilirubin.",
          "Take **blood cultures**; do LP when safe in coma.",
          "Repeat the count every **12-24 hours**; an early rise can be normal.",
        ] },
        { title: "Treatment - first line", points: [
          "**Artesunate 2.4 mg/kg IV** at 0, 12 and 24 hours, then daily.",
          "Use **3 mg/kg** per dose if under 20 kg.",
          "Give at least 24 hours, then a **full oral ACT**.",
          "Give **IM artesunate before referral**.",
          "Use **rectal 10 mg/kg** only under 6 years when injection is impossible.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "Check **glucose** often and give dextrose promptly.",
          "Give **careful fluids**; boluses are for shock only.",
          "Transfuse at Hb **under 7 g/dL** in adults.",
          "Start **dialysis early** for AKI with acidosis or overload.",
          "Avoid **steroids, mannitol and exchange transfusion**.",
        ] },
        { title: "Special groups", points: [
          "Use artesunate in **every trimester**.",
          "**No renal or hepatic dose change** is needed.",
          "Severe vivax needs **radical cure** after G6PD assessment.",
        ] },
        { title: "Referral and follow-up", points: [
          "Check **Hb weekly for 4 weeks** after artesunate.",
          "**Delayed haemolysis** starts from day 7 with a negative smear.",
          "Review children for **seizures and learning problems**.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Artesunate", "2.4 mg/kg IV/IM; 3 mg/kg under 20 kg", "0, 12, 24 h, then daily; then ACT", "Delayed haemolysis"],
            ["Rectal artesunate", "10 mg/kg, under 6 years", "Once, before referral", "Not complete treatment"],
            ["Artemether", "3.2 mg/kg IM, then 1.6 mg/kg daily", "Until ACT possible", "Erratic absorption"],
            ["Quinine", "20 mg salt/kg over 4 h, then 10 mg/kg 8-hourly", "Until oral treatment", "Hypoglycaemia, QT prolongation"],
          ],
        },
        {
          heading: "Severity criteria",
          columns: ["System", "Cut-off"],
          rows: [
            ["Brain", "GCS under 11; more than 2 seizures in 24 h"],
            ["Glucose", "Under 40 mg/dL"],
            ["Acid-base", "Bicarbonate under 15 mmol/L; lactate about 5 or more"],
            ["Hb", "Under 7 g/dL adult; under 5 g/dL child"],
            ["Kidney", "Creatinine over 3 mg/dL"],
            ["Parasite", "Over 10%"],
          ],
        },
        {
          heading: "Late fall in haemoglobin",
          columns: ["Cause", "Smear", "Clue"],
          rows: [
            ["Delayed haemolysis", "Negative", "Day 7 onwards after artesunate"],
            ["Recrudescence", "Positive", "Fever returns"],
            ["Primaquine haemolysis", "Negative", "G6PD deficient, dark urine"],
          ],
        },
      ],
      remember: [
        "**0, 12, 24, then daily, then ACT.**",
        "One criterion is enough.",
        "**Glucose is a vital sign.**",
        "Dry lungs save lives.",
        "Rectal artesunate: under 6, one dose, then go.",
        "Exchange transfusion and steroids are wrong answers.",
        "Weekly Hb for 4 weeks.",
      ],
    },
  },
  "infectious-fever-vivax-radical-cure": {
    checked: "2026-12",
    updated: [
      "WHO malaria guidelines November 2024: high-dose primaquine (7 mg/kg total) options; lactation and infant limit eased to 1 month",
      "WHO malaria guidelines August 2025: 1 mg/kg for 7 days only if G6PD is 70% or more; tafenoquine conditional, South America only",
    ],
    master: {
      heading: "Vivax radical cure on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Clear blood stage and liver hypnozoites"],
        ["Why it returns", "Primaquine omitted, incomplete, underdosed or poorly activated"],
        ["Types", "Relapse, recrudescence, reinfection"],
        ["Before treating", "Weight, LMP, breastfeeding, dark urine history, Hb, G6PD"],
        ["Blood stage", "Chloroquine 10, 10, 5 mg base/kg"],
        ["Liver stage, India", "Primaquine 0.25 mg/kg daily for 14 days"],
        ["WHO options", "0.5 mg/kg for 7 days; or 7 mg/kg total over 7-14 days"],
        ["G6PD deficient", "0.75 mg/kg weekly for 8 weeks, supervised"],
        ["Tafenoquine", "300 mg once; G6PD 70% or more; with chloroquine only"],
        ["Pregnancy", "Chloroquine, weekly suppression, cure after delivery"],
        ["Stop signals", "Dark urine, jaundice, pallor, breathlessness"],
        ["Follow-up", "Days 3, 7, 14, 28; test any fever for a year"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Vivax has come back",
        steps: [
          { label: "Fever after treated vivax", detail: "Smear and RDT before any drug" },
          { label: "Smear negative", detail: "Search for dengue, typhoid, scrub typhus or haemolysis", tone: "warn" },
          { label: "Positive before day 28", detail: "Suspect recrudescence: dose, vomiting, resistance", tone: "decision" },
          { label: "Positive after day 28", detail: "Suspect relapse; ask about re-exposure", tone: "decision" },
          { label: "Treat and give supervised radical cure", detail: "Check weight, G6PD and pregnancy", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Radical cure by G6PD activity",
        root: "Vivax, not pregnant",
        arms: [
          { label: "70% or more", tone: "good", steps: ["Primaquine 0.25 mg/kg for 14 days (India)", "WHO shorter or high-dose courses possible", "Tafenoquine only where registered"] },
          { label: "30-70%", tone: "decision", steps: ["No tafenoquine", "Primaquine with precautions", "Hb check around day 7"] },
          { label: "Under 30%", tone: "warn", steps: ["No daily primaquine", "0.75 mg/kg weekly for 8 weeks", "Supervise and check Hb"] },
        ],
      },
      {
        kind: "compare",
        heading: "Primaquine versus tafenoquine",
        columns: ["Feature", "Primaquine", "Tafenoquine"],
        rows: [
          ["Course", "7-14 days", "Single dose"],
          ["Half-life", "About 6 hours", "About 2 weeks"],
          ["G6PD needed", "Over 30% for daily use", "70% or more, quantitative"],
          ["If haemolysis starts", "Stop the drug", "Drug persists"],
          ["Partner", "Chloroquine or ACT", "Chloroquine only"],
          ["Lactation", "WHO: infant 1 month or older", "Not recommended"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Radical cure** clears blood parasites and liver hypnozoites.",
          "Chloroquine alone gives only **clinical cure**.",
          "No blood test can detect **hypnozoites**.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Incomplete primaquine** is the commonest avoidable cause.",
          "Other causes are **underdosing** and low CYP2D6 activity.",
          "Falciparum malaria can **trigger** a vivax relapse.",
        ] },
        { title: "Pathophysiology", points: [
          "**Hypnozoites** sleep in the liver for weeks to months.",
          "Only **primaquine and tafenoquine** kill them.",
          "**Total dose** decides primaquine efficacy.",
          "Low **G6PD** leaves red cells open to oxidant damage.",
        ] },
        { title: "Classification that matters", points: [
          "**Relapse** comes from liver forms, usually after 3-4 weeks.",
          "**Recrudescence** comes from surviving blood parasites, usually within 28 days.",
          "**Reinfection** needs a new mosquito bite.",
        ] },
        { title: "Investigations", points: [
          "Confirm with **smear and RDT** each time.",
          "Check weight, Hb, pregnancy status and **G6PD**.",
          "Spot tests find activity **under 30%** and miss intermediate females.",
          "G6PD may be **falsely normal** soon after haemolysis.",
        ] },
        { title: "Treatment - first line", points: [
          "**Chloroquine** 10, 10 and 5 mg base/kg over three days.",
          "**Primaquine 0.25 mg/kg daily for 14 days** is the Indian standard.",
          "Give it **with food** and supervise doses.",
        ] },
        { title: "Treatment - next steps", points: [
          "WHO allows **0.5 mg/kg for 7 days** as a low-dose course.",
          "**1 mg/kg for 7 days** needs G6PD of 70% or more.",
          "G6PD deficient: **0.75 mg/kg weekly for 8 weeks**.",
          "**Tafenoquine** needs G6PD of 70% or more and chloroquine.",
        ] },
        { title: "Special groups", points: [
          "**Pregnancy**: no primaquine; use weekly chloroquine suppression.",
          "**Breastfeeding**: WHO allows primaquine once the infant is 1 month old.",
          "Indian teaching is more cautious, with **no primaquine under 1 year**.",
        ] },
        { title: "Complications and red flags", points: [
          "**Dark urine, jaundice or pallor** means stop primaquine.",
          "Avoid **methylene blue** in G6PD deficiency.",
          "Admit if Hb is **under 7 g/dL** or kidneys are affected.",
        ] },
        { title: "Referral and follow-up", points: [
          "Contact the patient on **days 3, 7, 14 and 28**.",
          "Test **any fever for the next year**.",
          "Give pregnant women a **dated postpartum plan**.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Chloroquine", "10, 10, 5 mg base/kg oral", "3 days", "Itching, QT prolongation"],
            ["Primaquine", "0.25 mg/kg oral daily", "14 days", "Haemolysis; not in pregnancy"],
            ["Primaquine weekly", "0.75 mg/kg oral weekly", "8 weeks", "G6PD deficient; supervise"],
            ["Tafenoquine", "300 mg oral once", "Single dose", "G6PD 70% or more; check Indian approval"],
          ],
        },
        {
          heading: "Three types of return",
          columns: ["Type", "Source", "Timing", "Prevention"],
          rows: [
            ["Relapse", "Hypnozoite", "3-4 weeks to months", "Primaquine"],
            ["Recrudescence", "Blood parasite", "Usually within 28 days", "Correct full dose"],
            ["Reinfection", "New bite", "Any time", "Nets, repellent"],
          ],
        },
        {
          heading: "G6PD and choice",
          columns: ["Activity", "Primaquine", "Tafenoquine"],
          rows: [
            ["Under 30%", "Weekly for 8 weeks", "No"],
            ["30-70%", "Yes, with precautions", "No"],
            ["70% or more", "Yes", "Where registered"],
          ],
        },
      ],
      remember: [
        "**Chloroquine cures the attack; primaquine cures the patient.**",
        "Before day 28 think recrudescence; after, think relapse.",
        "**3.5 mg/kg low, 7 mg/kg high.**",
        "Tafenoquine needs **70%**.",
        "Falciparum one dose; vivax fourteen days.",
        "**CURE**: Chloroquine, Understand G6PD, Regular primaquine, Ensure follow-up.",
      ],
    },
  },
};

export default revision;
