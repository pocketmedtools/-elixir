import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-childhood-tuberculosis": {
    checked: "2026-10",
    updated: [
      "WHO Module 5 (2022): 4-month 2HRZ(E)/2HR for non-severe TB at 3 months-16 years; 6HRZEto alternative for TB meningitis; bedaquiline and delamanid at all ages.",
      "WHO Module 3 diagnosis (2024): stool for Xpert Ultra in children, LF-LAM in HIV, TB antigen-based skin tests as alternative to TST and IGRA.",
      "WHO TPT update (2024): 6 months levofloxacin for household contacts of MDR/RR-TB; 3HP from 2 years, 1HP from 13 years.",
      "NTEP TPT guidelines (2021): TPT for all household contacts after ruling out TB; under-5s without a test; 3HP introduced.",
      "NTEP (2022 paediatric guidance): 2HRZE + 4HRE daily with paediatric FDC; 2HRZE + 10HRE for TBM and osteoarticular TB; upfront NAAT for all.",
      "Ni-kshay Poshan Yojana (November 2024): nutrition DBT raised from Rs 500 to Rs 1000 per month.",
      "India TB Report 2024 and WHO Global TB Report 2024: incidence 195 per lakh in 2023, down 17.7% from 2015.",
    ],
    master: {
      heading: "Tuberculosis in children - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "TB disease in a child under 15 years; paucibacillary; usually from an infectious adult household contact (sentinel event)"],
        ["Epidemiology", "1.25 million children (12%) of 10.8 million global cases in 2023; India 26-27% of world TB; children about 6% of Indian notifications"],
        ["Risk of disease after infection", "30-50% under 1 year, 10-20% at 1-2 years, 5% at 2-5, 2% at 5-10, 10-20% adolescents; HIV, SAM, measles add risk"],
        ["Pathology", "Ghon focus + lymphangitis + hilar node = primary complex; node compression causes collapse or hyperinflation; Wallgren timetable"],
        ["Presumptive TB (NTEP)", "Fever and/or cough 2 weeks or more, weight loss or no gain, contact with pulmonary TB"],
        ["Contact history", "Household contact over the 3 months before index treatment; source sputum and DST status; adherence"],
        ["Specimens", "Gastric aspirate 2 consecutive mornings, induced sputum, NPA, stool, FNAC, CSF"],
        ["Tests", "Upfront NAAT (CBNAAT/Truenat) for all; chest X-ray; Mantoux 10 mm (5 mm HIV/SAM) or IGRA; HIV test; serology banned"],
        ["Classification", "Microbiologically confirmed vs clinically diagnosed; pulmonary vs EP; severe vs non-severe; DS vs DR"],
        ["NTEP regimen", "Daily 2HRZE + 4HRE with paediatric FDC by weight band; TBM and spinal TB 2HRZE + 10HRE"],
        ["Doses", "H 10, R 15, Z 35, E 20 mg/kg/day; pyridoxine in SAM and HIV; re-weigh monthly"],
        ["TBM", "Start ATT on suspicion; prednisolone 2 mg/kg/day for 4 weeks then taper; manage hydrocephalus"],
        ["TPT", "Under-5 contacts after ruling out TB, no test; 5 years and over with TST/IGRA where available; 6H or 3HP; MDR contacts 6Lfx"],
        ["Follow-up and programme", "Monthly weight and adherence; Ni-kshay, Ni-kshay Poshan Rs 1000/month, Ni-kshay Mitra; post-treatment review 6-24 months"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing TB in a child",
        steps: [
          { label: "Presumptive paediatric TB", detail: "Fever or cough 2 weeks or more, weight loss or no gain, TB contact", tone: "neutral" },
          { label: "History, contact details, growth chart, examination", detail: "Source case sputum and DST; nodes, chest, fundus, spine, HIV signs", tone: "neutral" },
          { label: "Collect specimen for upfront NAAT", detail: "Gastric aspirate x2, induced sputum, NPA or stool; FNAC or CSF for EPTB", tone: "decision" },
          { label: "MTB detected", detail: "Microbiologically confirmed; check rifampicin resistance, send LPA and culture", tone: "good" },
          { label: "NAAT negative but X-ray, TST and contact suggestive", detail: "Clinically diagnosed TB - treat; do not wait", tone: "decision" },
          { label: "Rifampicin resistance or seriously ill", detail: "Refer to DR-TB centre or admit (TBM, miliary, spinal)", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "NTEP treatment ladder for childhood TB",
        steps: [
          { label: "Drug-susceptible pulmonary or node TB", detail: "2HRZE + 4HRE daily, paediatric FDC by weight band", tone: "good" },
          { label: "TB meningitis, spinal or osteoarticular TB", detail: "2HRZE + 10HRE; prednisolone 2 mg/kg/day 4 weeks then taper in TBM", tone: "decision" },
          { label: "Isoniazid-resistant TB", detail: "6 months rifampicin, pyrazinamide, ethambutol, levofloxacin", tone: "decision" },
          { label: "Rifampicin-resistant or MDR-TB", detail: "Nodal DR-TB centre; all-oral bedaquiline regimen; BPaLM from 14 years", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Child household contact of a pulmonary TB case",
        root: "Screen: cough, fever, poor weight gain, lethargy; chest X-ray if available",
        arms: [
          { label: "Symptomatic or abnormal X-ray", tone: "warn", steps: ["Evaluate for TB with NAAT", "Treat if TB; no TPT"] },
          { label: "Asymptomatic, under 5 years", tone: "good", steps: ["TPT without infection test", "6H any age or 3HP from 2 years"] },
          { label: "Asymptomatic, 5 years and above", tone: "decision", steps: ["TST or IGRA where available", "TPT: 6H or 3HP"] },
          { label: "Source is MDR/RR-TB", tone: "warn", steps: ["Rule out TB", "Levofloxacin daily for 6 months"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Childhood TB** is TB disease in a child under 15 years, usually caught from an infectious adult at home.",
            "Children form about **12%** of global cases; about **6%** of Indian notifications, reflecting under-diagnosis.",
            "India carries about **26-27%** of the world's TB; incidence 195 per lakh in 2023.",
            "Childhood TB is **paucibacillary**; only 30-40% are ever microbiologically confirmed.",
            "A child with TB is a **sentinel event** pointing to a recent adult source case.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Household contact** with a sputum-positive adult is the strongest risk factor.",
            "Risk of disease after infection is **30-50% under 1 year** and 10-20% at 1-2 years.",
            "**HIV, severe acute malnutrition**, recent measles and steroids raise the risk.",
            "Contacts of **MDR-TB** cases carry the same resistant strain.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Primary complex**: Ghon focus plus lymphangitis plus enlarged hilar nodes; calcified, it is the Ranke complex.",
            "Enlarged **nodes compress bronchi**, causing collapse-consolidation or obstructive hyperinflation.",
            "**Th1 cells and interferon-gamma** build the granuloma; TNF-alpha holds it together.",
            "**Wallgren timetable**: TBM and miliary in 2-6 months, pleural 3-7 months, bone 1-3 years.",
            "Adolescents get **adult-type cavitary** disease and become infectious.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Presumptive TB**: fever or cough for 2 weeks or more, weight loss or no gain, TB contact.",
            "Ask the source case's **sputum result, drug resistance** and treatment status.",
            "Commonest extrapulmonary form is **cervical lymphadenitis**: matted, painless, may form a cold abscess.",
            "**TBM**: subacute headache, vomiting, irritability, cranial nerve palsy, altered sensorium.",
            "Look for **choroid tubercles** in miliary TB and gibbus in spinal TB.",
            "Signs of **phlyctenular conjunctivitis** and erythema nodosum mark recent primary infection.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Upfront NAAT** (CBNAAT or Truenat) for every presumptive child; also shows rifampicin resistance.",
            "Specimens: **gastric aspirate** on 2 mornings, induced sputum, nasopharyngeal aspirate or **stool**.",
            "**Chest X-ray**: hilar or paratracheal nodes, miliary mottling, effusion, collapse.",
            "**Mantoux** positive at 10 mm, or 5 mm in HIV and SAM; shows infection, not disease.",
            "**IGRA** and antigen skin tests are alternatives, unaffected by BCG.",
            "**Serological tests are banned** in India; ESR and CRP do not diagnose TB.",
            "Test **HIV** in every child with TB.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "NTEP regimen: daily **2HRZE + 4HRE** with paediatric FDC by weight band.",
            "TB meningitis and spinal TB: **2HRZE + 10HRE** (12 months).",
            "Doses: **H 10, R 15, Z 35, E 20** mg/kg/day; re-weigh every month.",
            "Give **pyridoxine** 5-10 mg daily in malnourished and HIV-infected children.",
            "Register on **Ni-kshay**; family DOT; Ni-kshay Poshan **Rs 1000 per month**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit **TBM, miliary with distress, spinal TB with deficit**, airway compression and complicated SAM.",
            "In TBM start ATT on suspicion and add **prednisolone 2 mg/kg/day** for 4 weeks, then taper.",
            "Steroids also for **pericarditis**, node airway compression, hypoxic miliary TB and severe IRIS.",
            "Stop hepatotoxic drugs if **ALT over 5 times** normal, or over 3 times with jaundice.",
            "Reintroduce **rifampicin, then isoniazid, then pyrazinamide** once ALT falls.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**HIV**: start ART within 2 weeks of ATT, but wait 4-8 weeks in TBM.",
            "Double **dolutegravir** to twice daily while on rifampicin.",
            "**Newborn of infectious mother**: rule out congenital TB, give 6 months isoniazid, then BCG.",
            "Continue **breastfeeding**; the mother wears a mask until non-infectious.",
            "**Isoniazid-resistant TB**: 6 months rifampicin, pyrazinamide, ethambutol and levofloxacin.",
            "**MDR-TB**: refer to the DR-TB centre; BPaLM from 14 years.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer infants under 3 months or 4 kg, TBM, spinal TB, HIV, **rifampicin resistance** and non-responders.",
            "Review **monthly**: weight, adherence, side effects, symptoms.",
            "Poor response at 2 months: check adherence, repeat NAAT and LPA, rethink diagnosis.",
            "**Node shadows resolve slowly**; that alone is no reason to extend treatment.",
            "Post-treatment follow-up at **6, 12, 18 and 24 months**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**TPT** for all household contacts: under-5s without a test; 6H or 3HP (NTEP 2021).",
            "WHO 2024: **6 months levofloxacin** for contacts of MDR-TB.",
            "WHO 2022: **4-month regimen** for non-severe TB; NTEP still uses 6 months.",
            "WHO 2024: **stool Xpert Ultra** and antigen-based skin tests endorsed.",
            "Ni-kshay Poshan raised to **Rs 1000 per month** in November 2024.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for childhood TB and TPT",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Isoniazid", "10 mg/kg/day oral (7-15), max 300 mg", "6 months (12 in TBM, spine); 6 months as TPT", "Hepatitis, neuropathy - give pyridoxine"],
            ["Rifampicin", "15 mg/kg/day oral (10-20), max 600 mg", "Whole course", "Orange urine, hepatitis, drug interactions (ART, antiepileptics)"],
            ["Pyrazinamide", "35 mg/kg/day oral (30-40)", "First 2 months", "Hepatitis, arthralgia, hyperuricaemia"],
            ["Ethambutol", "20 mg/kg/day oral (15-25)", "Both phases in NTEP", "Optic neuritis, rare at this dose"],
            ["Prednisolone (TBM)", "2 mg/kg/day oral, max 60 mg", "4 weeks, then taper over 4 weeks", "Hyperglycaemia, infection; rifampicin lowers levels"],
            ["Isoniazid + rifapentine (3HP)", "Weekly oral, weight-banded", "12 weekly doses", "Only from 2 years; flu-like reaction"],
            ["Levofloxacin (MDR contact TPT)", "15-20 mg/kg/day oral", "6 months", "Tendinopathy, QT prolongation; rule out TB first"],
          ],
        },
        {
          heading: "NTEP paediatric FDC weight bands",
          columns: ["Weight band", "Intensive phase", "Continuation phase"],
          rows: [
            ["4-7 kg", "1 HRZ 50/75/150 + 1 E 100", "1 HR 50/75 + 1 E 100"],
            ["8-11 kg", "2 HRZ + 2 E 100", "2 HR + 2 E 100"],
            ["12-15 kg", "3 HRZ + 3 E 100", "3 HR + 3 E 100"],
            ["16-24 kg", "4 HRZ + 4 E 100", "4 HR + 4 E 100"],
            ["25 kg and above", "Adult HRZE FDC by band", "Adult HRE FDC by band"],
          ],
        },
        {
          heading: "Differential diagnosis of childhood TB",
          columns: ["Condition", "Clue", "How to tell"],
          rows: [
            ["Bacterial pneumonia", "Acute fever, fast breathing", "Responds to antibiotics in 48-72 hours"],
            ["Asthma", "Episodic wheeze, atopy", "Bronchodilator response, no weight loss"],
            ["Foreign body", "Sudden choking", "Unilateral hyperinflation; bronchoscopy"],
            ["Lymphoma", "Progressive rubbery nodes, mediastinal mass", "Biopsy before ATT"],
            ["NTM lymphadenitis", "Under-5, unilateral submandibular node, no contact", "Culture of excised node"],
            ["Bacterial meningitis", "Acute onset", "Neutrophilic CSF, Gram stain"],
          ],
        },
      ],
      remember: [
        "Child with TB means an **adult source at home** - always trace it.",
        "**Paucibacillary**: a negative NAAT does not rule out TB; clinical diagnosis is valid.",
        "NTEP: **2HRZE + 4HRE**; TBM and spine **2HRZE + 10HRE**, daily.",
        "Doses **10-15-35-20** mg/kg for H, R, Z, E.",
        "Mantoux **10 mm**, or **5 mm** in HIV and SAM - infection, not disease.",
        "Under-5 household contact: **rule out TB, then TPT** - no test needed.",
        "Newborn of infectious mother: **6H, then BCG**, keep breastfeeding.",
        "TB serology is **banned** in India; notification is mandatory.",
      ],
    },
  },
};

export default revision;
