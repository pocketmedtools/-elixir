import type { RevisionSet } from "./index";

const revision: RevisionSet = {
};

revision["gastro-hepatology-h-pylori"] = {
  checked: "2026-10",
  updated: [
    "Maastricht VI/Florence 2022: 14-day bismuth quadruple empirical first line where clarithromycin resistance is over 15% or unknown; susceptibility testing encouraged.",
    "ACG 2024: bismuth quadruple preferred; vonoprazan-amoxicillin dual and rifabutin triple as alternatives; clarithromycin triple only if susceptible.",
    "ACG 2024: test of cure for every treated patient, penicillin allergy de-labelling, testing of household members.",
    "US FDA 2022: vonoprazan dual and triple packs approved for H. pylori.",
    "ESPGHAN/NASPGHAN 2023: endoscopy-based diagnosis and susceptibility-guided therapy in children; no test-and-treat.",
    "EU Council 2022 and Taipei 2020: screen-and-treat for gastric cancer prevention in high-incidence regions.",
  ],
  master: {
    heading: "H. pylori in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Urease-producing spiral Gram-negative rod; chronic active gastritis in all infected; IARC Group 1 carcinogen"],
      ["Epidemiology", "About 44% of adults worldwide; 60-80% of Indian adults; childhood oral-oral and faeco-oral spread"],
      ["Pathogenesis", "Urease, flagella, BabA; CagA (type IV secretion), VacA; antral gastritis gives DU, corpus gastritis gives GU and cancer"],
      ["Outcomes", "PUD 10-20%, gastric cancer 1-2%, MALT lymphoma under 1%; IDA, B12 deficiency, ITP"],
      ["Who to test", "PUD, MALT, early gastric cancer resected, atrophy/IM, dyspepsia, before NSAIDs, IDA, ITP, family history, household"],
      ["Tests", "UBT and monoclonal stool antigen (active); RUT, histology, culture/PCR at endoscopy; serology exposure only"],
      ["Washout", "PPI 2 weeks; antibiotics and bismuth 4 weeks; H2RA and antacids allowed"],
      ["First line India", "Bismuth quadruple 14 days: PPI BD + CBS 120 mg QID + tetracycline 500 mg QID + metronidazole 400-500 mg TDS-QID"],
      ["Alternatives", "Vonoprazan 20 mg BD + amoxicillin 1 g TDS 14 days; clarithromycin triple only if susceptible"],
      ["Test of cure", "UBT or stool antigen at least 4 weeks after antibiotics and 2 weeks off PPI; never serology"],
      ["Salvage", "After BQT: levofloxacin-amoxicillin (+ bismuth) if susceptible, high-dose dual; rifabutin triple reserved in India (TB)"],
      ["Refractory", "Two failures: endoscopy, culture or PCR, susceptibility-guided therapy"],
      ["Special groups", "Pregnancy defer; children endoscopy-based, no tetracycline under 8; CKD avoid BQT if eGFR under 30"],
      ["Viva traps", "Testing on PPI, serology for cure, 7-day courses, repeating clarithromycin, rifabutin in TB-endemic India"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Testing for H. pylori",
      steps: [
        { label: "Indication present and you intend to treat?", detail: "PUD, dyspepsia, MALT, IDA, ITP, NSAID start, family history", tone: "decision" },
        { label: "Alarm features or age over 45?", detail: "Endoscopy with RUT and Sydney biopsies", tone: "warn" },
        { label: "Washout before non-invasive test", detail: "PPI 2 weeks; antibiotics and bismuth 4 weeks" },
        { label: "13C-UBT or monoclonal stool antigen", detail: "Serology only if PPI cannot stop, bleeding, atrophy" },
        { label: "Positive: treat every positive", detail: "Ask prior antibiotics, allergy, pregnancy", tone: "good" },
      ],
    },
    {
      kind: "ladder",
      heading: "Eradication ladder in India",
      steps: [
        { label: "First line: bismuth quadruple 14 days", detail: "PPI BD + CBS 120 mg QID + tetracycline 500 mg QID + metronidazole 400-500 mg TDS-QID", tone: "good" },
        { label: "Alternative first line: vonoprazan-amoxicillin", detail: "Vonoprazan 20 mg BD + amoxicillin 1 g TDS, 14 days" },
        { label: "Test of cure", detail: "At least 4 weeks after antibiotics, 2 weeks off PPI", tone: "decision" },
        { label: "Second line after BQT", detail: "PPI + levofloxacin 500 mg OD + amoxicillin 1 g BD (+ bismuth) if susceptible; or high-dose dual" },
        { label: "Second line after non-BQT failure", detail: "Bismuth quadruple 14 days" },
        { label: "Two failures: refer", detail: "Culture or PCR-guided therapy; rifabutin only after TB excluded", tone: "warn" },
      ],
    },
    {
      kind: "compare",
      heading: "Antral vs corpus-predominant gastritis",
      columns: ["Feature", "Antral-predominant", "Corpus-predominant"],
      rows: [
        ["Acid output", "High", "Low"],
        ["Hormones", "Low somatostatin, high gastrin", "Parietal cell loss, high gastrin"],
        ["Histology", "Duodenal gastric metaplasia", "Atrophy, intestinal metaplasia"],
        ["Disease", "Duodenal ulcer", "Gastric ulcer, adenocarcinoma"],
        ["Cancer risk", "Low", "High (Correa cascade)"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**H. pylori** is a urease-producing, spiral, microaerophilic Gram-negative rod living in gastric mucus.",
          "**60-80% of Indian adults** are infected, mostly acquired in childhood within families.",
          "Every infected person has **chronic active gastritis**; most remain symptomless.",
          "Lifetime risk: **peptic ulcer 10-20%**, gastric cancer 1-2%, MALT lymphoma under 1%.",
          "**IARC Group 1 carcinogen**; causes about 90% of non-cardia gastric cancer.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "**Urease** makes ammonia, buffering acid; this is the basis of breath and rapid urease tests.",
          "**CagA** and **VacA** drive inflammation, IL-8 release and lifelong persistence.",
          "**Antral gastritis** raises gastrin and acid, causing duodenal ulcer.",
          "**Corpus gastritis** causes atrophy, low acid, gastric ulcer and cancer via the Correa cascade.",
          "Antigen-driven B-cell clones cause **MALT lymphoma**, which often regresses after eradication.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "Usually **asymptomatic**; presents with dyspepsia, ulcer, bleeding, anaemia or ITP.",
          "**Duodenal ulcer pain** comes 2-3 hours after meals and at night, relieved by food.",
          "Ask about **prior eradication**, macrolide or quinolone use, penicillin allergy and pregnancy.",
          "**Alarm features** (weight loss, dysphagia, bleeding, anaemia, mass, age over 45) need endoscopy first.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "**13C-UBT** and **monoclonal stool antigen** detect active infection and confirm cure.",
          "**Serology** shows exposure only; never use it as a test of cure.",
          "At endoscopy: **rapid urease test**, Sydney 5-biopsy histology, culture or PCR for resistance.",
          "**Washout**: stop PPI 2 weeks, antibiotics and bismuth 4 weeks before testing.",
          "In a **bleeding ulcer**, repeat a negative biopsy test later off PPI.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "**India: bismuth quadruple for 14 days** because clarithromycin resistance is over 15%.",
          "PPI twice daily, **CBS 120 mg QID**, tetracycline 500 mg QID, metronidazole 400-500 mg TDS-QID.",
          "**Vonoprazan 20 mg BD with amoxicillin 1 g TDS** for 14 days is an ACG alternative.",
          "**Clarithromycin triple** only when susceptibility is proven; never 7-day courses.",
          "Counsel: **black stools**, no alcohol with metronidazole, tetracycline not with milk or iron.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Test of cure** in everyone: UBT or stool antigen 4 weeks after antibiotics, 2 weeks off PPI.",
          "After failure, check **adherence** and get susceptibility testing where possible.",
          "After BQT failure: **levofloxacin-amoxicillin** with or without bismuth if susceptible, or high-dose dual.",
          "**Rifabutin triple** is ACG salvage, but reserve it in India because of TB.",
          "**Two failures**: refer for culture or PCR-guided therapy.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Pregnancy**: defer eradication; tetracycline is contraindicated; 13C-UBT is safe if needed.",
          "**Children**: no test-and-treat; endoscopy-based diagnosis; no tetracycline under 8 years.",
          "**CKD**: avoid bismuth quadruple if eGFR under 30; adjust amoxicillin dose.",
          "**Elderly**: watch QT prolongation and statin or warfarin interactions with clarithromycin.",
        ],
      },
      {
        title: "Complications and red flags",
        points: [
          "**Bleeding, perforation, outlet obstruction**: admit; eradicate once eating.",
          "Eradication cuts **duodenal ulcer recurrence** from about 60-80% a year to under 10%.",
          "Eradication roughly **halves gastric cancer** risk in relatives and after early cancer resection.",
          "**Extensive intestinal metaplasia** needs endoscopy every 3 years even after cure.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**Maastricht VI 2022**: 14-day BQT empirically; susceptibility testing; screen-and-treat in high-risk populations.",
          "**ACG 2024**: treat all positives, test all treated, penicillin de-labelling, VA dual alternative.",
          "**ESPGHAN/NASPGHAN 2023**: susceptibility-tailored therapy in children.",
          "Probiotics: **Maastricht VI** supports them for side effects; ACG 2024 does not recommend routinely.",
        ],
      },
    ],
    tables: [
      {
        heading: "Eradication drugs",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["PPI (omeprazole, esomeprazole, pantoprazole, rabeprazole)", "Standard or double dose orally twice daily, 30 min before meals", "14 days", "Stop 2 weeks before test of cure"],
          ["Vonoprazan", "20 mg orally twice daily", "14 days", "Potent; not affected by CYP2C19"],
          ["Colloidal bismuth subcitrate", "120 mg orally four times daily", "14 days", "Black stool and tongue; avoid in pregnancy, eGFR under 30"],
          ["Tetracycline", "500 mg orally four times daily", "14 days", "Not with milk, iron, antacids; avoid in pregnancy, under 8 years"],
          ["Metronidazole", "400-500 mg orally three to four times daily", "14 days", "Metallic taste; no alcohol; warfarin interaction"],
          ["Amoxicillin", "1 g orally twice (triple) or three times daily (dual)", "14 days", "Rash; check true penicillin allergy"],
          ["Clarithromycin", "500 mg orally twice daily", "14 days", "Only if susceptible; QT, statin and warfarin interactions"],
          ["Levofloxacin", "500 mg orally once daily", "14 days", "Tendinopathy, QT, dysglycaemia; masks TB"],
        ],
      },
      {
        heading: "Tests for H. pylori",
        columns: ["Test", "Detects", "Test of cure?", "Pitfall"],
        rows: [
          ["13C-UBT", "Active infection", "Yes", "False negative on PPI or antibiotics"],
          ["Monoclonal stool antigen", "Active infection", "Yes", "Same washout as UBT"],
          ["Serology", "Exposure", "No", "Positive for years after cure"],
          ["Rapid urease test", "Active infection", "Yes (biopsy)", "False negative in bleeding"],
          ["Histology", "Organism and gastritis grade", "Yes (biopsy)", "Needs 5 Sydney biopsies"],
          ["Culture or PCR", "Organism and resistance", "Yes", "Needs endoscopy or stool PCR"],
        ],
      },
      {
        heading: "Choosing the regimen",
        columns: ["Situation", "Regimen", "Reason"],
        rows: [
          ["Treatment-naive, India", "Bismuth quadruple 14 days", "Clarithromycin resistance over 15%"],
          ["Bismuth or tetracycline unavailable", "Vonoprazan-amoxicillin dual 14 days", "No clarithromycin; amoxicillin resistance rare"],
          ["Clarithromycin susceptible", "Clarithromycin triple 14 days", "Acceptable only with proven susceptibility"],
          ["Penicillin allergy", "Bismuth quadruple", "Contains no penicillin"],
          ["Failed BQT", "Levofloxacin-based if susceptible, or high-dose dual", "Avoid repeating failed antibiotics"],
          ["Failed clarithromycin triple or dual", "Bismuth quadruple", "Different antibiotic classes"],
        ],
      },
    ],
    remember: [
      "**No PPI 2 weeks, no antibiotics or bismuth 4 weeks** before testing.",
      "**Serology is never a test of cure.**",
      "**Test to treat, treat all positives, test all treated** (ACG 2024).",
      "**India: BQT 14 days first**; clarithromycin triple only if susceptible.",
      "**Reuse amoxicillin and tetracycline; never reuse clarithromycin or levofloxacin.**",
      "**Antral gastritis gives DU; corpus gastritis gives GU and cancer.**",
      "**MALT lymphoma** regresses with eradication unless t(11;18) is present.",
      "**Rifabutin in India**: exclude TB first.",
    ],
  },
};

export default revision;
