import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "respiratory-pneumoconiosis-compensation": {
    checked: "2026-12",
    updated: [
      "Labour Codes in force from 21 November 2025: OSH Code for notification, Code on Social Security for compensation",
      "OSH Central Rules notified on 8 May 2026",
      "Supreme Court 2024 INSC 582: NGT to oversee silicosis-prone industries",
      "Haryana Pneumoconiosis Rehabilitation Policy (April 2026)",
      "ILO classification revised in 2022 with digital standard images",
    ],
    master: {
      heading: "Silicosis: diagnosis and compensation in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Fibrotic lung disease from respirable crystalline silica; incurable, notifiable, compensable"],
        ["At risk", "Mines, crushers, quartz grinding, sandblasting, foundry, engineered stone"],
        ["Diagnosis", "Exposure, compatible X-ray, no better explanation"],
        ["ILO", "p, q, r rounded; profusion 0/- to 3/+; large opacity over 10 mm (A, B, C)"],
        ["Mimics", "TB, sarcoidosis, coal workers' pneumoconiosis, asbestosis, cancer"],
        ["Treatment", "Stop dust, treat or prevent TB, bronchodilator, vaccines, rehabilitation, oxygen"],
        ["Notify", "OSH Code Section 12: written report to Chief Inspector-cum-Facilitator"],
        ["ESI route", "Medical care, disablement benefit, dependants' benefit"],
        ["Employer route", "Section 74; death 50% and total disablement 60% of wage times age factor"],
        ["State route", "Relief on board certificate; amount varies by state"],
        ["Time limit", "2 years from first detection"],
        ["Court", "Supreme Court 2024: NGT oversight; ESIC and states to work with NHRC"],
        ["Prevention", "Substitute, wet, enclose, extract, respirator last"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From dusty worker to claim",
        steps: [
          { label: "Dusty job with cough or breathlessness", detail: "Full job history and proof of work" },
          { label: "PA chest X-ray with ILO grade", detail: "HRCT if doubtful; spirometry and SpO2" },
          { label: "Is there TB?", detail: "Molecular test and culture; treat if positive", tone: "decision" },
          { label: "Silicosis confirmed: stop exposure", detail: "Write exposure, ILO grade and TB status", tone: "warn" },
          { label: "Notify in writing without delay", detail: "OSH Code 2020, Section 12", tone: "warn" },
          { label: "Certify and claim within 2 years", detail: "ESI, employer or state scheme", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which compensation route?",
        root: "Certified silicosis",
        arms: [
          { label: "Insured under ESI", tone: "good", steps: ["ESI branch office", "Disablement benefit", "Dependants' benefit on death"] },
          { label: "Employer known, no ESI", steps: ["Claim under Section 74", "Wage, age and disablement decide the amount", "File within 2 years"] },
          { label: "No employer on paper", tone: "decision", steps: ["State pneumoconiosis board", "Fixed relief and pension", "Legal aid or NHRC if delayed"] },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder",
        steps: [
          { label: "Stop exposure", detail: "Letter for dust-free work" },
          { label: "Exclude and treat TB", detail: "Then preventive treatment: 6H or 3HP" },
          { label: "Relieve symptoms", detail: "Bronchodilator, rehabilitation, vaccines, stop smoking" },
          { label: "Specialist care", detail: "PMF, progressive fibrosis, cancer suspicion", tone: "decision" },
          { label: "Advanced disease", detail: "Long-term oxygen, transplant referral, palliative care", tone: "warn" },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Silicosis** is lung fibrosis from respirable crystalline silica.",
          "It is **incurable, preventable, notifiable and compensable**.",
          "Rajasthan screening found about **12%** affected among those screened.",
          "Many patients get **repeated TB treatment** before the right diagnosis.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Mines, quarries and crushers** lead the list.",
          "Also quartz grinding, sandblasting, foundry, glass and **engineered stone**.",
          "Risk rises with **dust level, silica content and years**.",
          "Contract workers often have **no job record**.",
        ] },
        { title: "Pathophysiology", points: [
          "Silica kills macrophages and is **released again**, so damage continues.",
          "IL-1 and TGF-beta lead to the **whorled hyaline nodule**.",
          "Nodules merge into **progressive massive fibrosis**.",
          "Weak macrophages raise TB risk about **3-4 times**.",
        ] },
        { title: "Classification that matters", points: [
          "**Chronic**: 10 or more years; **accelerated**: 5-10 years; **acute**: weeks to 5 years.",
          "**Simple**: small opacities; **complicated**: opacity over 10 mm.",
          "ILO **profusion** runs from 0/- to 3/+; 1/0 or more is usually positive.",
          "**Disablement** is temporary, permanent partial or permanent total.",
        ] },
        { title: "Clinical features", points: [
          "**Breathlessness and dry cough**; early disease may be silent.",
          "Fever, weight loss or haemoptysis suggests **TB or cancer**.",
          "Take a **lifetime job history** and collect proof of work.",
          "Chest signs may be **absent**; clubbing is unusual.",
        ] },
        { title: "Investigations", points: [
          "**Three needs**: exposure, compatible X-ray, no better explanation.",
          "Look for **upper-zone nodules** and eggshell hilar nodes.",
          "Use **HRCT** when the X-ray is doubtful.",
          "**Normal spirometry** does not exclude silicosis.",
          "Do a **molecular TB test** when symptoms or X-ray change.",
        ] },
        { title: "Treatment - first line", points: [
          "**Stop exposure**; no drug reverses the fibrosis.",
          "Treat TB, or give **preventive treatment** after excluding active TB.",
          "Give bronchodilators, vaccines and **pulmonary rehabilitation**.",
          "Give **long-term oxygen** when PaO2 is 55 mmHg or below.",
        ] },
        { title: "Complications and red flags", points: [
          "**TB, pneumothorax, cor pulmonale**, cancer and kidney disease.",
          "Admit for **SpO2 under 90%**, major haemoptysis or sudden breathlessness.",
          "Rapid onset after heavy dust suggests **acute silicoproteinosis**.",
          "On death, write **silicosis** in the certificate.",
        ] },
        { title: "Referral and follow-up", points: [
          "**Notify** in writing without delay: OSH Code, Section 12.",
          "**ESI** if insured; **employer** if not; **state scheme** if no employer on paper.",
          "Claim within **2 years** of first detection.",
          "Review every **3-6 months** with a TB screen.",
          "One case means **co-workers need screening**.",
        ] },
        { title: "Latest updates", points: [
          "**21 November 2025**: Labour Codes replaced the older Acts.",
          "**8 May 2026**: OSH Central Rules notified.",
          "**August 2024**: Supreme Court gave NGT oversight of silica industries.",
          "**April 2026**: Haryana policy with a Rs 4,000 monthly pension.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs in silicosis care",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Isoniazid (6H)", "5 mg/kg oral daily, max 300 mg", "6 months", "Hepatitis, neuropathy; add pyridoxine"],
            ["3HP (50 kg or more)", "Isoniazid 900 mg + rifapentine 900 mg oral weekly", "12 doses", "Hepatitis, flu-like reaction, interactions"],
            ["Tiotropium", "18 microgram inhaled daily", "Long term", "Dry mouth, urinary retention"],
            ["Salbutamol", "100-200 microgram inhaled", "As needed", "Tremor, tachycardia"],
            ["Nintedanib", "150 mg oral twice daily", "Long term, specialist", "Diarrhoea, liver enzymes; avoid in pregnancy"],
          ],
        },
        {
          heading: "Compensation routes",
          columns: ["Route", "Who", "Benefit"],
          rows: [
            ["ESI", "Insured worker", "Medical care, disablement and dependants' benefit"],
            ["Employer (Section 74)", "Not under ESI", "Lump sum: 50% death, 60% total disablement formula"],
            ["State scheme", "Certified patient", "Fixed relief and pension; varies"],
            ["Legal aid, NHRC", "Delay or refusal", "Directions to pay"],
          ],
        },
        {
          heading: "Nodules in a dusty worker",
          columns: ["Condition", "Clue"],
          rows: [
            ["Silicosis", "Upper zones, stable, afebrile"],
            ["TB", "Fever, cavity, molecular test positive"],
            ["Sarcoidosis", "Hilar nodes, skin or eye disease"],
            ["Asbestosis", "Lower zones, crackles, plaques"],
            ["Cancer", "Single growing mass"],
          ],
        },
      ],
      remember: [
        "DNCC: Diagnose, Notify, Certify, Claim.",
        "OSH Code to notify; Social Security Code to pay.",
        "Insured, employer, state: try the routes in that order.",
        "Two years from first detection.",
        "Smoking or old TB does not cancel the claim.",
        "Repeat TB drugs in a stone worker: think silicosis.",
        "One case means a sick workplace.",
      ],
    },
  },
};

export default revision;
