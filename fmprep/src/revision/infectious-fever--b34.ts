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
};

export default revision;
