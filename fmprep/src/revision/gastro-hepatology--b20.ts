import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gastro-hepatology-gallbladder-cancer-polyps": {
    checked: "2026-12",
    updated: [
      "European joint polyp guideline 2022: Asian ethnicity is a risk factor; 2 mm growth prompts reassessment, not automatic surgery",
      "Canadian Association of Radiologists 2025: endorses the SRU 2022 shape-based approach",
      "ACTICCA-1 (ESMO 2026): capecitabine remains the reference adjuvant treatment",
      "POLCAGB (ASCO 2025): early signal for chemoradiation before chemotherapy in locally advanced disease",
    ],
    master: {
      heading: "Gallbladder polyps and cancer on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Polyp: fixed, no shadow. Cancer: adenocarcinoma in over 90%"],
        ["Indian burden", "Gangetic belt, Delhi, Assam; women of Kamrup Urban 16.2 per 100,000"],
        ["Risk factors", "Long-standing or > 3 cm stones, polyp 10 mm or more, patchy porcelain, typhoid carrier, anomalous duct junction, PSC"],
        ["Polyp surgery", "10 mm or more; or 6-9 mm with age > 60, PSC, Asian ethnicity or sessile shape"],
        ["Polyp follow-up", "Ultrasound at 6 months, 1 year, 2 years; none if 5 mm or less without risk factor"],
        ["Symptoms", "Constant pain, weight loss; jaundice is late"],
        ["Signs", "Hard irregular mass, nodular liver, ascites, Virchow node"],
        ["Tests", "Ultrasound, triphasic CT with chest, MRCP before stent, CA 19-9, INR"],
        ["Surgery by stage", "T1a simple; T1b and above radical re-resection (T1b debated)"],
        ["Chemotherapy", "Adjuvant capecitabine 6 months; advanced: gemcitabine-cisplatin plus durvalumab or pembrolizumab"],
        ["Palliation", "Drain for sepsis, itch or chemotherapy; morphine; bypass or stent for vomiting"],
        ["Prevention", "Operate on symptomatic stones, histology of every gallbladder"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Polyp found on ultrasound",
        steps: [
          { label: "Confirm it is a polyp", detail: "Fasting scan, turn the patient: fixed, no shadow" },
          { label: "Any cancer sign?", detail: "Mass, liver invasion, nodes: urgent CT and cancer centre", tone: "warn" },
          { label: "Largest polyp 10 mm or more?", detail: "Offer cholecystectomy", tone: "decision" },
          { label: "6-9 mm: any risk factor?", detail: "Age > 60, PSC, Asian ethnicity, sessile: offer cholecystectomy", tone: "decision" },
          { label: "6-9 mm without, or 5 mm or less with, risk", detail: "Ultrasound at 6 months, 1 year, 2 years" },
          { label: "5 mm or less without risk factor", detail: "Reassure, no follow-up", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Suspected gallbladder cancer",
        root: "Ultrasound mass: CT chest and abdomen, MRCP",
        arms: [
          { label: "Looks resectable", tone: "good", steps: ["No needle biopsy", "Staging laparoscopy if needed", "Radical cholecystectomy", "Capecitabine for 6 months"] },
          { label: "Unresectable or metastatic", tone: "warn", steps: ["Biopsy with HER2 test", "Drain if itch, sepsis or chemotherapy planned", "Gemcitabine-cisplatin plus immunotherapy", "Palliative care from day one"] },
          { label: "Found on histology", tone: "decision", steps: ["T1a with clear margin: follow-up", "T1b or deeper: restage", "Refer for radical re-resection"] },
        ],
      },
      {
        kind: "compare",
        heading: "Polyp, stone, sludge or cancer?",
        columns: ["Feature", "Polyp", "Stone", "Sludge", "Cancer"],
        rows: [
          ["Moves with posture", "No", "Yes", "Slowly", "No"],
          ["Shadow", "No", "Yes", "No", "Only from trapped stone"],
          ["Wall", "Normal", "Normal or thick", "Normal", "Focal thick, liver interface lost"],
          ["Doppler flow", "Little or some", "None", "None", "Often present"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A polyp is **fixed and casts no shadow**; a stone moves and shadows.",
            "Polyps are found in about **5%** of adults; most are cholesterol polyps.",
            "Gallbladder cancer is the **commonest biliary tract cancer**; over 90% are adenocarcinomas.",
            "India's hot spots are the **Gangetic belt, Delhi and Assam**.",
            "Women are affected 2-3 times as often as men.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Stones above 3 cm** or present for many years.",
            "Polyp of **10 mm or more**, sessile or growing.",
            "**Patchy mucosal calcification** in a porcelain gallbladder.",
            "Chronic **typhoid carriage** and anomalous pancreaticobiliary junction.",
            "Primary sclerosing cholangitis, obesity, smoking and family history.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Irritation causes metaplasia, dysplasia and then cancer over **10-15 years**.",
            "The gallbladder has **no submucosa**, and no serosa on the liver side.",
            "Tumour therefore reaches liver segments **IVb and V** early.",
            "Jaundice comes from invasion of the hepatic duct or nodes, so it is **late**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**T1a**: lamina propria. **T1b**: muscle layer.",
            "T2a is the peritoneal side; **T2b is the liver side** and is worse.",
            "T3 reaches the liver or one organ; T4 the main vessels or two organs.",
            "N1 is 1-3 nodes; N2 is 4 or more.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Polyps are silent.",
            "Suspect cancer when old colic becomes **constant pain with weight loss**.",
            "Jaundice, itching, vomiting and ascites are late features.",
            "A **hard irregular mass** suggests cancer; a smooth palpable gallbladder suggests a lower block.",
            "Look for Virchow node, Sister Mary Joseph nodule and Blumer shelf.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Fasting ultrasound** first: size, number, stalk, wall and ducts.",
            "**Triphasic CT with chest CT** decides resectability.",
            "Do **MRCP before any stent**.",
            "CA 19-9 rises falsely in cholangitis and obstruction.",
            "**Do not needle a resectable mass**; it can seed the tract.",
            "Biopsy unresectable disease and test for HER2.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Polyp **10 mm or more**: cholecystectomy.",
            "Polyp **6-9 mm with a risk factor**, including Asian ethnicity: cholecystectomy.",
            "Smaller polyp with a risk factor: scan at **6 months, 1 year and 2 years**.",
            "T1a: simple cholecystectomy is enough.",
            "T1b and above: restage and offer **radical re-resection**.",
            "After curative surgery: **capecitabine for 6 months**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Advanced disease: **gemcitabine-cisplatin plus durvalumab or pembrolizumab**.",
            "Drain bile for **sepsis, itch or planned chemotherapy**, not for the number alone.",
            "Metal stents last longer; plastic stents block at about **3 months**.",
            "Morphine 2.5-5 mg every 4 hours with a laxative; coeliac block if resistant.",
            "Vomiting: duodenal stent or gastrojejunostomy.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Fever with jaundice is **cholangitis**: antibiotics and urgent drainage.",
            "Returning jaundice after a stent means **blockage**.",
            "Raised INR in obstruction: vitamin K 10 mg slow IV.",
            "Focal wall thickening above 10 mm needs urgent CT.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer suspected cancer to a hepatobiliary centre **within days**.",
            "Do not send suspected cancer for routine laparoscopic surgery.",
            "Send **every gallbladder for histology** and read the report.",
            "After cure: review and imaging every 3-6 months for 2 years.",
            "There is no population screening for gallbladder cancer.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to know",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Capecitabine", "1250 mg/m2 oral twice daily, days 1-14 of 21", "8 cycles", "Hand-foot syndrome, diarrhoea; not in DPD deficiency"],
            ["Gemcitabine + cisplatin", "1000 + 25 mg/m2 IV, days 1 and 8 of 21", "Up to 8 cycles", "Low counts, kidney and nerve damage"],
            ["Durvalumab", "1500 mg IV every 3 weeks, then 4-weekly", "Until progression", "Immune colitis, hepatitis, thyroiditis"],
            ["Morphine", "2.5-5 mg oral every 4 hours", "Titrate", "Add laxative; care in kidney failure"],
            ["Cholestyramine", "4 g oral once or twice daily", "While itch lasts", "Useless in complete block; binds other drugs"],
            ["Vitamin K1", "10 mg slow IV daily", "Up to 3 days", "Rare anaphylaxis"],
          ],
        },
        {
          heading: "Polyp size rule",
          columns: ["Size", "No risk factor", "Risk factor present"],
          rows: [
            ["5 mm or less", "Nothing", "Scan at 6 months, 1 year, 2 years"],
            ["6-9 mm", "Scan at 6 months, 1 year, 2 years", "Cholecystectomy"],
            ["10 mm or more", "Cholecystectomy", "Cholecystectomy"],
          ],
        },
        {
          heading: "Stage and operation",
          columns: ["Stage", "Depth", "Treatment"],
          rows: [
            ["T1a", "Lamina propria", "Simple cholecystectomy"],
            ["T1b", "Muscle", "Radical re-resection usually advised"],
            ["T2-T3", "Beyond muscle; liver or one organ", "Radical surgery if resectable, then capecitabine"],
            ["T4 or M1", "Main vessels or distant spread", "Systemic treatment and palliation"],
          ],
        },
      ],
      remember: [
        "**10 for all, 6 for risk.**",
        "**PASS**: PSC, Age above 60, South Asian (any Asian) ethnicity, Sessile.",
        "**T1a stops, T1b goes on.**",
        "**Patchy calcium is worse than complete calcium.**",
        "**Image first, stent second.**",
        "Dilated liver ducts with a normal bile duct mean a **high block**.",
        "Every gallbladder goes to pathology.",
      ],
    },
  },
  "gastro-hepatology-asymptomatic-gallstones-postcholecystectomy": {
    checked: "2026-12",
    updated: [
      "C-GALL trial (BMJ 2023): conservative care gave the same pain scores as surgery at 18 months in uncomplicated symptomatic stones",
      "SAGES 2024: conditional advice favouring laparoscopic cholecystectomy in pregnancy; either approach in the third trimester for non-cholecystitis disease",
      "Liraglutide trial (2022): promising for bile acid diarrhoea, not standard treatment",
    ],
    master: {
      heading: "Silent stones and symptoms after cholecystectomy on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Silent stones", "Found by chance; no biliary pain or complication"],
        ["Natural history", "1-4% a year develop symptoms; first event is usually pain"],
        ["Default", "Reassure; no drug, no surgery, no routine rescans"],
        ["Surgery if", "Polyp meeting rule, suspicious wall, patchy calcification; consider stone > 3 cm or chronic haemolysis"],
        ["Diabetes", "Not an indication; refer early when symptoms start"],
        ["Pregnancy", "Silent: observe. Cholecystitis or duct stone: treat promptly"],
        ["Bile duct stone", "Offer clearance if fit, even without symptoms"],
        ["After surgery, first 2 weeks", "Leak, injury, collection"],
        ["After surgery, later", "Retained stone, stricture, bile acid diarrhoea, non-biliary disease"],
        ["Tests", "Liver tests, lipase, ultrasound; MRCP or EUS if abnormal; ERCP to treat only"],
        ["Bile acid diarrhoea", "SeHCAT below 15% or raised C4; cholestyramine 4 g daily and titrate"],
        ["Never miss", "Fever with jaundice; not improving after surgery; unread histology"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Gallstones found by chance",
        steps: [
          { label: "Any true biliary pain, jaundice or pancreatitis?", detail: "Yes: not silent, refer", tone: "decision" },
          { label: "Check liver tests and bile duct", detail: "Abnormal: MRCP or EUS for duct stone", tone: "decision" },
          { label: "Check gallbladder wall", detail: "Polyp meeting rule, mass, patchy calcium: surgery", tone: "warn" },
          { label: "Special risk?", detail: "Stone > 3 cm or chronic haemolysis: discuss surgery" },
          { label: "None of these: reassure", detail: "No drugs, no routine scans, written warning signs", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Symptoms after cholecystectomy",
        root: "Liver tests, lipase, ultrasound, histology report",
        arms: [
          { label: "Ill in the first 2 weeks", tone: "warn", steps: ["Same-day surgical referral", "CT or ultrasound for collection", "Drain and ERCP stent for leak"] },
          { label: "Abnormal liver tests or wide duct", tone: "decision", steps: ["MRCP or EUS", "Stone: ERCP extraction", "Stricture: hepatobiliary centre"] },
          { label: "Watery diarrhoea", steps: ["Exclude thyroid, coeliac, IBD, metformin", "SeHCAT or C4 if available", "Cholestyramine 4 g daily and titrate"] },
          { label: "Pain with normal tests", tone: "good", steps: ["Treat reflux, dyspepsia or IBS", "Check Carnett sign", "Avoid ERCP; low-dose amitriptyline"] },
        ],
      },
      {
        kind: "compare",
        heading: "Silent gallbladder stone or silent duct stone",
        columns: ["Point", "Gallbladder stone", "Bile duct stone"],
        rows: [
          ["Usual advice", "Reassure", "Offer clearance if fit"],
          ["Main risk", "Later biliary pain", "Cholangitis, pancreatitis"],
          ["Best test", "Ultrasound", "MRCP or EUS"],
          ["Procedure if needed", "Laparoscopic cholecystectomy", "ERCP or duct exploration"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Silent stones** cause no biliary pain and no complication.",
            "About **1-4% a year** develop symptoms, and the first event is usually pain.",
            "**Post-cholecystectomy syndrome** is a label, not a diagnosis; find the cause.",
            "Reported frequency after surgery is **5-47%**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Biliary pain** is steady, lasts 30 minutes to 6 hours and comes irregularly.",
            "Bloating, belching and heartburn are **not biliary** and persist after surgery.",
            "Ask whether the symptom is **the same as before surgery** or new.",
            "Watery urgent stools after meals suggest **bile acid diarrhoea**.",
            "Fingertip pain that worsens on tensing the abdomen is wall pain (**Carnett sign**).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "First 2 weeks: **bile leak**, duct injury, collection, infection.",
            "Up to 2 years: **retained stone**, stricture, diarrhoea.",
            "After 2 years: new duct stone, late stricture or tumour.",
            "Commonest of all: **non-biliary disease** present before surgery.",
            "Continuous bile flow to the colon causes the diarrhoea.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Silent stones: read the scan fully and do **liver tests once**.",
            "After surgery: CBC, liver tests, **lipase** and ultrasound.",
            "A duct up to about **10 mm** can be normal after cholecystectomy.",
            "**MRCP or EUS** if liver tests or duct are abnormal.",
            "**ERCP is for treatment only.**",
            "SeHCAT retention **below 15%** confirms bile acid diarrhoea.",
            "Always read the **histology report**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Silent stones: **reassure**, no drugs, no routine rescans.",
            "Operate for a polyp meeting the rule, a suspicious wall or patchy calcification.",
            "Consider surgery for a stone **above 3 cm** or chronic haemolysis.",
            "Bile duct stone: **offer clearance** if the patient is fit.",
            "Give written warning signs: long pain, fever, yellow eyes, vomiting.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Bile acid diarrhoea: **cholestyramine 4 g daily**, raised slowly.",
            "Take other medicines **1 hour before or 4-6 hours after** it.",
            "Alternatives are colesevelam and loperamide.",
            "Reflux: PPI for 4-8 weeks. Functional pain: amitriptyline 10 mg at night.",
            "**Sphincterotomy does not help** pain with normal tests (EPISOD).",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Diabetes alone is not an indication** for surgery; refer early when symptoms start.",
            "Pregnancy: observe silent stones; treat cholecystitis and duct stones promptly.",
            "Avoid NSAIDs from **20 weeks** of pregnancy.",
            "Bariatric surgery: ursodeoxycholic acid **500-600 mg daily for 6 months**.",
            "Sickle cell disease: many centres advise elective surgery.",
            "Cirrhosis: avoid surgery for silent stones.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Not improving daily after surgery** means bile leak until excluded.",
            "Fever with jaundice is cholangitis: admit and drain.",
            "Progressive jaundice suggests a stone, stricture or cancer.",
            "Bleeding, weight loss or anaemia with diarrhoea needs colonoscopy.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**C-GALL 2023**: conservative care equalled surgery for pain at 18 months.",
            "By then only **25%** of the conservative group had surgery.",
            "Indian surgeons surveyed in 2024 had **no consensus** on silent stones.",
            "SAGES 2024 conditionally favours laparoscopic surgery in pregnancy over non-operative care.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to know",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cholestyramine", "4 g oral once daily, usually 4-12 g/day", "Long term if it helps", "Constipation, binds drugs, raises triglycerides"],
            ["Colesevelam", "1.875 g oral twice daily or less", "Titrate", "Off-label; limited supply; not in bowel obstruction"],
            ["Loperamide", "2-4 mg oral, then 2 mg per loose stool", "Maximum 16 mg/day", "Not in dysentery"],
            ["Diclofenac", "75 mg IM once or 50 mg oral 8-hourly", "Shortest time", "Not in kidney disease, ulcer, late pregnancy"],
            ["Ursodeoxycholic acid", "500-600 mg/day oral", "6 months after bariatric surgery", "Not for ordinary silent stones"],
            ["Amitriptyline", "10 mg oral at night, up to 25-50 mg", "Review at 4-6 weeks", "Dry mouth, sedation, heart block"],
          ],
        },
        {
          heading: "Cause after cholecystectomy",
          columns: ["Cause", "Clue", "Action"],
          rows: [
            ["Bile leak", "Ill in first 10 days", "Drain and ERCP stent"],
            ["Retained stone", "Biliary pain, high ALP", "MRCP, then ERCP"],
            ["Stricture", "Progressive jaundice", "Hepatobiliary centre"],
            ["Bile acid diarrhoea", "Watery urgent stools", "Cholestyramine"],
            ["Reflux or IBS", "Same symptom as before", "Treat that disease"],
          ],
        },
        {
          heading: "Operate on silent stones?",
          columns: ["Situation", "Answer"],
          rows: [
            ["Normal wall and duct", "No"],
            ["Diabetes alone", "No"],
            ["Polyp meeting rule, patchy calcification, suspicious wall", "Yes"],
            ["Stone above 3 cm, chronic haemolysis", "Consider"],
            ["Bile duct stone", "Offer duct clearance"],
          ],
        },
      ],
      remember: [
        "**Silent gallbladder stone: leave. Silent duct stone: offer clearance.**",
        "**Three Ls after surgery**: Leak, Left-behind stone, Loose stools.",
        "**Bloating survives the operation.**",
        "**Same pain as before surgery** means the gallbladder was probably innocent.",
        "**ERCP is a treatment, not a test.**",
        "Two-year rule: before 2 years a retained stone, after 2 years a new one.",
      ],
    },
  },
};

export default revision;
