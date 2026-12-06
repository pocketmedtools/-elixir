import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-foreign-body-aspiration": {
    checked: "2026-10",
    updated: [
      "AHA 2025 BLS/PALS: alternate 5 back blows and 5 abdominal thrusts for choking children over 1 year",
      "AHA 2025: infants keep 5 back blows plus 5 chest thrusts; two-finger CPR compression technique dropped",
      "ERC 2025: medical review after any successful back blows or thrusts",
      "NCPC button battery guideline (current): honey before hospital, sucralfate in hospital, removal within 2 hours",
    ],
    master: {
      heading: "Foreign body aspiration - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Inhalation of an object below the vocal cords; peak 1-3 years; boys twice as often"],
        ["Common objects", "Groundnut, gram, seeds, corn, popcorn, grapes (organic, radiolucent); toy parts, coins, pins, batteries"],
        ["Site", "Bronchial about 80%, right slightly more; laryngotracheal 10-15% but most lethal"],
        ["Mechanism", "Ball-valve gives hyperinflation; stop-valve gives collapse; bypass gives wheeze; groundnut causes vegetal bronchitis"],
        ["History", "Witnessed choking (sensitivity 80-90%), silent interval, then chronic cough or recurrent same-lobe pneumonia"],
        ["Signs", "Triad: cough, wheeze, reduced breath sounds on one side; stridor if laryngotracheal; may be normal"],
        ["Differentials", "Asthma, croup, bronchiolitis, pneumonia, TB collapse, oesophageal foreign body, anaphylaxis"],
        ["Investigations", "CXR, inspiratory-expiratory or decubitus films (normal in up to a third), low-dose CT if equivocal"],
        ["First aid", "Infant: 5 back blows + 5 chest thrusts; child: alternate 5 back blows + 5 abdominal thrusts; no blind sweep"],
        ["Definitive care", "Rigid bronchoscopy under GA within 24 h; immediately if distress, stridor, battery or magnet"],
        ["Do not", "Chest physiotherapy, postural drainage, induced vomiting, relying on normal X-ray"],
        ["Complications", "Pneumonia, collapse, emphysema, bronchiectasis, abscess, death"],
        ["Prevention", "No nuts, seeds, popcorn, whole grapes under 4-5 years; sit to eat; BIS-certified toys; teach first aid"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected foreign body aspiration - diagnostic path",
        steps: [
          { label: "Choking episode or sudden cough while eating/playing", tone: "neutral" },
          { label: "Severe obstruction? Cannot cry, speak or cough", detail: "Yes: first aid now and call 108/112", tone: "decision" },
          { label: "Stable: examine for unilateral wheeze or reduced air entry", tone: "neutral" },
          { label: "Chest X-ray with expiratory or decubitus films", detail: "Normal film does not exclude", tone: "warn" },
          { label: "History convincing or signs or X-ray positive", detail: "Refer for rigid bronchoscopy within 24 h", tone: "good" },
          { label: "Equivocal and stable", detail: "Low-dose CT or flexible bronchoscopy", tone: "decision" },
        ],
      },
      {
        kind: "branch",
        heading: "Choking first aid by age (AHA 2025)",
        root: "Severe choking, conscious",
        arms: [
          { label: "Infant under 1 year", tone: "neutral", steps: ["Face-down, head low", "5 back blows", "Turn face-up, 5 chest thrusts", "Repeat; never abdominal thrusts"] },
          { label: "Child over 1 year", tone: "neutral", steps: ["Lean forward", "5 back blows", "5 abdominal thrusts", "Alternate until cleared"] },
          { label: "Becomes unresponsive", tone: "warn", steps: ["Call 108/112", "Start CPR", "Look in mouth when opening airway", "No blind finger sweep"] },
        ],
      },
      {
        kind: "compare",
        heading: "Ball-valve versus stop-valve obstruction",
        columns: ["Feature", "Ball-valve", "Stop-valve"],
        rows: [
          ["Air flow", "In, but not out", "Neither in nor out"],
          ["Lung", "Hyperinflated (obstructive emphysema)", "Collapsed (atelectasis)"],
          ["Mediastinum on expiration", "Shifts away", "Shifts towards"],
          ["Percussion", "Hyper-resonant", "Dull"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Foreign body aspiration** is inhalation of an object below the vocal cords.",
            "Peak age is **1-3 years**; boys are affected about twice as often.",
            "In India, **groundnuts, gram and seeds** are the commonest inhaled objects.",
            "About **80-90%** of objects are organic and **radiolucent**.",
            "About 80% lodge in a **bronchus**, slightly more often on the right.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Toddlers have **no molars** and explore objects with the mouth.",
            "Running, laughing or crying while eating triggers a sudden inhalation.",
            "**Older siblings** feeding nuts and small toy parts are common causes.",
            "Adolescent girls may aspirate **scarf pins** held between the lips.",
            "Neurological impairment causes **silent aspiration** and recurrent pneumonia.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Ball-valve**: air enters but is trapped, causing hyperinflation.",
            "**Stop-valve**: complete block, so distal air is absorbed and the lobe collapses.",
            "**Bypass-valve**: partial block causing localised monophonic wheeze.",
            "Groundnut oil causes **vegetal bronchitis** and granulation tissue.",
            "Retained objects lead to pneumonia, then **bronchiectasis** and abscess.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "A **witnessed choking episode** is the most important clue.",
            "Three phases: **choking**, then a **silent interval**, then complications.",
            "Classic triad: **cough, wheeze, reduced breath sounds** on one side.",
            "Triad is specific but found in **under half** of children.",
            "Laryngotracheal object gives **stridor**, hoarseness and distress.",
            "Examination may be **normal** in up to a third.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Asthma**: bilateral polyphonic wheeze with good bronchodilator response.",
            "**Croup**: coryza prodrome, barking cough, low fever.",
            "**Pneumonia in the same lobe** again and again suggests a retained object.",
            "**TB collapse** mimics a foreign body; ask about sudden onset.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Chest X-ray** is normal in up to a third of proven cases.",
            "**Expiratory film**: affected side stays hyperlucent; mediastinum shifts away.",
            "**Decubitus films** in toddlers: the dependent lung fails to deflate.",
            "Coin seen **as a disc** on AP film is in the oesophagus.",
            "**Low-dose CT** helps a stable child with an equivocal picture.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Effective cough**: encourage coughing and do nothing else.",
            "**Infant**: 5 back blows then 5 chest thrusts, repeated.",
            "**Child over 1 year**: alternate 5 back blows and 5 abdominal thrusts.",
            "**Unresponsive**: call 108/112, start CPR, remove only a visible object.",
            "**Never** a blind finger sweep or abdominal thrusts in infants.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Rigid bronchoscopy** under general anaesthesia is the gold standard.",
            "Do it **within 24 hours**, or immediately for distress, battery or magnet.",
            "Re-inspect for fragments; give steroids for oedema, antibiotics for pneumonia.",
            "**No chest physiotherapy**: it can push the object into the trachea.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer on **history alone**, even with a normal chest and X-ray.",
            "Review at **1-2 weeks** after removal; image again if signs persist.",
            "Teach parents **choking first aid** and food safety at every visit.",
            "No whole nuts, seeds, popcorn or grapes **under 4-5 years**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AHA 2025** added back blows before abdominal thrusts for choking children.",
            "**AHA 2025** dropped the two-finger technique for infant compressions.",
            "**Button battery**: honey 10 mL every 10 minutes, up to 6 doses, if over 1 year.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around foreign body aspiration",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oxygen", "Mask or prongs to SpO2 94% or more", "Until airway secured", "Do not distress the child"],
            ["Dexamethasone", "0.15-0.6 mg/kg IV/IM/oral", "Single dose for airway oedema", "Hyperglycaemia; does not remove the object"],
            ["Nebulised adrenaline 1:1000", "0.5 mL/kg, maximum 5 mL", "Repeat after 15-20 min; watch 2-4 h", "Tachycardia, rebound stridor"],
            ["Amoxicillin-clavulanate", "45 mg/kg/day oral in 2 doses", "5-7 days for pneumonia", "Diarrhoea, rash, penicillin allergy"],
            ["Honey (battery ingestion)", "10 mL oral every 10 min", "Up to 6 doses within 12 h", "Not under 1 year or if airway at risk"],
          ],
        },
        {
          heading: "Differential of sudden wheeze or stridor in a toddler",
          columns: ["Condition", "Clue", "Discriminator"],
          rows: [
            ["Foreign body aspiration", "Choking while eating", "Unilateral signs, afebrile at onset"],
            ["Croup", "Coryza 1-2 days", "Barking cough, low fever"],
            ["Asthma", "Recurrent, atopy", "Bilateral wheeze, bronchodilator response"],
            ["Bronchiolitis", "Under 2 years, coryza", "Bilateral crackles"],
            ["Oesophageal foreign body", "Swallowed coin", "Drooling, coin en face on AP"],
          ],
        },
        {
          heading: "Classification by degree of obstruction",
          columns: ["Severity", "Signs", "Action"],
          rows: [
            ["Mild", "Effective cough, crying, speaking", "Encourage cough, observe, take to hospital"],
            ["Severe, conscious", "Silent cough, cannot speak, cyanosis", "Back blows with chest or abdominal thrusts"],
            ["Severe, unresponsive", "Not breathing normally", "CPR, look in mouth, call 108/112"],
          ],
        },
      ],
      remember: [
        "**History beats X-ray** - refer for bronchoscopy on history alone.",
        "**Infant: back blows + chest thrusts; child: back blows + abdominal thrusts.**",
        "**Ball-valve = blown up; stop-valve = collapsed.**",
        "**Coin as a disc = oesophagus; edge-on = trachea.**",
        "**Groundnut** is the commonest inhaled object in Indian toddlers.",
        "**No blind finger sweep, no chest physiotherapy.**",
        "**Rigid bronchoscopy under GA** is the gold standard.",
      ],
    },
  },
  "pediatrics-childhood-obesity": {
    checked: "2026-10",
    updated: [
      "AAP Clinical Practice Guideline 2023: no watchful waiting; IHBLT, drugs from 12 years, bariatric evaluation from 13 years",
      "IAP revised childhood obesity guidelines 2023: adult-equivalent BMI 23/27 and waist-to-height ratio above 0.5",
      "Lancet Diabetes and Endocrinology Commission 2025: clinical versus preclinical obesity",
      "MASLD replaces NAFLD (multisociety nomenclature 2023)",
      "ICMR-NIN Dietary Guidelines for Indians 2024 and CBSE 2025 sugar boards in schools",
    ],
    master: {
      heading: "Childhood obesity - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "WHO 5-19 y: BMI-for-age above +2 SD (overweight +1 SD); under 5: weight-for-height above +3 SD"],
        ["Indian cut-offs", "IAP 2015 charts: adult-equivalent 23 (overweight) and 27 (obesity); waist-to-height above 0.5"],
        ["Burden", "NFHS-5 under-5 overweight 3.4%; CNNS 4% (5-9 y), 5% (10-19 y); double burden of malnutrition"],
        ["Primary causes", "Over 95%: HFSS foods, sugary drinks, screens over 2 h, under 60 min activity, short sleep, family obesity"],
        ["Secondary causes", "Hypothyroid, Cushing, GH deficiency, hypothalamic, drugs; MC4R, leptin, Prader-Willi, Bardet-Biedl"],
        ["Mechanism", "Leptin resistance, visceral fat causes insulin resistance; thin-fat Indian phenotype"],
        ["Key discriminator", "Tall with advanced bone age = exogenous; short with delayed bone age = endocrine"],
        ["Examination", "BMI, waist, BP with correct cuff, acanthosis, striae, Tanner, dysmorphism, hip movements"],
        ["Screening tests", "From 10 y: lipids, HbA1c/FPG, ALT; BP every visit; targeted TSH/cortisol only if short"],
        ["OPD treatment", "Family-based behaviour change, 5-2-1-0, 60 min activity, sleep, IHBLT 26+ hours"],
        ["Drugs (specialist)", "From 12 y: orlistat, liraglutide 3 mg, semaglutide 2.4 mg; metformin off-label"],
        ["Future risks", "T2DM, hypertension, dyslipidaemia, MASLD, OSA, SCFE, PCOS, IIH, depression; 80% persist into adulthood"],
        ["School prevention", "FSSAI 2020 HFSS ban within 50 m, PM POSHAN, daily PE, Fit India, SHWP ambassadors, BMI screening"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Evaluating the obese child in OPD",
        steps: [
          { label: "Plot BMI on IAP chart; measure waist and BP", detail: "Above 27 line = obesity; waist-to-height above 0.5", tone: "neutral" },
          { label: "Height and height velocity normal or tall?", tone: "decision" },
          { label: "Short or slowing: endocrine or genetic work-up", detail: "TSH, cortisol tests, karyotype; refer", tone: "warn" },
          { label: "Tall: exogenous obesity", detail: "History of diet, screens, sleep, family", tone: "good" },
          { label: "Screen comorbidities from 10 years", detail: "Lipids, HbA1c, ALT; BP every visit", tone: "neutral" },
          { label: "Look for red flags", detail: "Limp (SCFE), headache (IIH), snoring (OSA), polyuria", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for childhood obesity",
        steps: [
          { label: "Prevention and family counselling", detail: "Breastfeeding, 5-2-1-0, family meals, sleep", tone: "neutral" },
          { label: "Structured family-based behaviour treatment", detail: "Monthly visits, goals, self-monitoring", tone: "neutral" },
          { label: "Intensive lifestyle treatment (IHBLT)", detail: "26 or more contact hours over 3-12 months", tone: "neutral" },
          { label: "Anti-obesity drugs from 12 years", detail: "Orlistat, liraglutide, semaglutide (specialist)", tone: "decision" },
          { label: "Bariatric surgery from 13 years", detail: "Class 2 with comorbidity or class 3 obesity", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Exogenous versus endocrine obesity",
        columns: ["Feature", "Exogenous", "Endocrine"],
        rows: [
          ["Share", "Over 95%", "Under 5%"],
          ["Height", "Tall", "Short, slowing"],
          ["Bone age", "Advanced", "Delayed"],
          ["Clues", "Family obesity, diet, screens", "Goitre, purple striae, hypertension"],
          ["Tests", "Comorbidity screen", "TSH, cortisol, IGF-1"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**WHO 5-19 years**: overweight above +1 SD, obesity above +2 SD BMI-for-age.",
            "**Under 5 years**: overweight above +2 SD, obesity above +3 SD weight-for-height.",
            "**IAP charts**: adult-equivalent **23** for overweight and **27** for obesity.",
            "**Waist-to-height ratio above 0.5** means central obesity.",
            "NFHS-5: under-5 overweight rose to **3.4%**; CNNS: 4-5% in school-age children.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Primary obesity** is over 95%: diet, screens, inactivity, short sleep.",
            "**Sugary drinks and HFSS snacks** are the main dietary drivers.",
            "**LBW with rapid catch-up** and early adiposity rebound raise risk.",
            "**Endocrine**: hypothyroidism, Cushing syndrome, growth hormone deficiency.",
            "**Genetic**: MC4R mutation, leptin deficiency, Prader-Willi, Bardet-Biedl.",
            "**Drugs**: steroids, valproate, risperidone, olanzapine.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Leptin is high but the brain is **leptin-resistant**, so satiety fails.",
            "Visceral fat releases fatty acids and cytokines, causing **insulin resistance**.",
            "High insulin causes **acanthosis**, PCOS and fatty liver.",
            "**Thin-fat Indian** children carry more visceral fat at any BMI.",
            "Primary obesity speeds growth, so the child is **tall** for age.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Take a **24-hour diet recall**, screen hours, activity and sleep history.",
            "Ask about **snoring**, headache, limp, polyuria and irregular periods.",
            "Measure BMI, waist and **BP with the right cuff**.",
            "Look for **acanthosis nigricans**, striae, goitre and dysmorphism.",
            "**Short and obese** means an endocrine or genetic cause until proved otherwise.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "From **10 years** with obesity: lipid profile, HbA1c or fasting glucose, ALT.",
            "**HbA1c 5.7-6.4%** is prediabetes; 6.5% or more is diabetes.",
            "**ALT above twice the upper limit** for over 3 months needs liver work-up.",
            "TSH and cortisol tests **only if short** or clinical clues exist.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **non-blaming language** and treat the whole family.",
            "**5-2-1-0**: 5 fruit and vegetables, under 2 h screens, 1 h activity, 0 sugary drinks.",
            "**60 minutes** of moderate-to-vigorous activity daily (WHO 2020).",
            "Aim for **weight maintenance** while height grows; no crash diets.",
            "**IHBLT**: 26 or more contact hours over 3-12 months (AAP 2023).",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Drugs from 12 years** as an adjunct: orlistat, liraglutide, semaglutide.",
            "**Metformin** is off-label with modest effect; first line if T2DM.",
            "**Bariatric surgery** from 13 years for class 2 with comorbidity or class 3.",
            "In India these drugs are approved **for adults only**; specialist use in children.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "About **80%** of obese adolescents remain obese as adults.",
            "**Cardiometabolic**: hypertension, dyslipidaemia, type 2 diabetes.",
            "**MASLD**, OSA, PCOS and idiopathic intracranial hypertension.",
            "**Limp or knee pain** in an obese child means SCFE until proved otherwise.",
            "**Psychosocial** harm - bullying and depression - is often the first.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer if **short**, dysmorphic, onset under 5 years, or severe obesity.",
            "Review **monthly** at first, then 3-monthly; BP every visit.",
            "**FSSAI 2020**: no HFSS foods in school canteens or within 50 metres.",
            "**Schools**: daily PE, healthy PM POSHAN meals, BMI screening, sugar boards.",
            "**SHWP ambassadors** teach nutrition and healthy lifestyle in schools.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AAP 2023** dropped watchful waiting for early intensive treatment.",
            "**Lancet Commission 2025** separates clinical from preclinical obesity.",
            "**MASLD** is the new name for NAFLD (2023).",
          ],
        },
      ],
      tables: [
        {
          heading: "Anti-obesity drugs in adolescents",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Orlistat", "120 mg oral three times a day with meals", "Long-term with lifestyle", "Oily stools, vitamin A, D, E, K loss"],
            ["Liraglutide", "0.6 mg SC daily, up weekly to 3 mg", "Stop if under 4% BMI fall at 12 weeks", "Nausea, gallstones, pancreatitis"],
            ["Semaglutide", "0.25 mg SC weekly, up 4-weekly to 2.4 mg", "Long-term; regain on stopping", "GI upset, gallstones; avoid if MEN2"],
            ["Metformin", "500 mg oral daily, up to 1 g twice daily", "Review at 6 months", "GI upset, B12 deficiency"],
          ],
        },
        {
          heading: "Cut-offs for overweight and obesity",
          columns: ["System", "Age", "Overweight", "Obesity"],
          rows: [
            ["WHO", "Under 5 years", "Above +2 SD weight-for-height", "Above +3 SD"],
            ["WHO", "5-19 years", "Above +1 SD BMI-for-age", "Above +2 SD"],
            ["IAP 2015", "5-18 years", "Adult-equivalent 23", "Adult-equivalent 27"],
            ["AAP 2023", "2-18 years", "85th-94th percentile", "95th percentile or more"],
          ],
        },
        {
          heading: "Comorbidity screen",
          columns: ["Comorbidity", "Test", "Abnormal"],
          rows: [
            ["Hypertension", "BP, correct cuff", "95th centile or more; 130/80 from 13 years"],
            ["Dyslipidaemia", "Lipid profile", "LDL 130 or more, TG 130 or more, HDL under 40"],
            ["Prediabetes", "HbA1c", "5.7-6.4%"],
            ["MASLD", "ALT", "Above 2 times ULN (girls 22, boys 26)"],
            ["OSA", "Polysomnography", "AHI above 1 per hour"],
          ],
        },
      ],
      remember: [
        "**Tall and fat = exogenous; short and fat = endocrine.**",
        "**IAP 23 and 27**; WHO +1 and +2 SD for 5-19 years.",
        "**5-2-1-0** for every family.",
        "**Acanthosis nigricans** = insulin resistance.",
        "**Obese child with a limp = SCFE.**",
        "**FSSAI 2020: no HFSS within 50 metres of school.**",
        "**AAP 2023: drugs from 12, surgery from 13.**",
      ],
    },
  },
  "pediatrics-adhd-behaviour": {
    checked: "2026-10",
    updated: [
      "DSM-5-TR 2022: ADHD criteria retained (6 symptoms, 5 from 17 years, onset before 12); ODD and CD wording refined",
      "AAP ADHD Clinical Practice Guideline 2019 (current): ages 4-18, PTBM first under 6",
      "World Federation of ADHD International Consensus Statement 2021",
      "US FDA 2023: stimulant boxed warning updated for misuse, abuse, addiction and diversion",
      "WHO mhGAP Intervention Guide 2023 update: caregiver skills training for child behaviour problems",
    ],
    master: {
      heading: "ADHD and disruptive behaviour - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Neurodevelopmental disorder: inattention and/or hyperactivity-impulsivity, before 12 y, 2+ settings, 6 months, impairment"],
        ["Burden", "About 5-7% of school children; boys 2-3 times; two thirds persist into adulthood"],
        ["Causes", "Heritability 70-80%; prematurity, LBW, prenatal alcohol and tobacco, lead, brain injury"],
        ["Mechanism", "Fronto-striatal dopamine and noradrenaline hypofunction; prefrontal maturation delayed about 3 years"],
        ["Criteria", "6 of 9 inattention and/or 6 of 9 hyperactivity-impulsivity (5 from 17 y); three presentations"],
        ["ODD vs CD", "ODD: 4+ anger/defiance symptoms, 6 months; CD: 3+ of 15 rights-violating behaviours, 12 months"],
        ["Differentials", "Hearing loss, absence seizures, learning disorder, ID, OSA, anxiety, abuse, hypothyroid, iron deficiency"],
        ["Assessment", "Clinical; parent and teacher scales (Vanderbilt, Conners, INDT-ADHD); no routine EEG or imaging"],
        ["Behaviour therapy", "PTBM: praise, token economy, planned ignoring, time-out; classroom seating, breaks, daily report card"],
        ["Medication by age", "Under 6: behaviour therapy first; 6 and over: medication plus behaviour therapy (AAP 2019)"],
        ["Drugs", "Methylphenidate 5 mg OD-BD to max 60 mg/day; atomoxetine 0.5 then 1.2 mg/kg/day; clonidine, guanfacine"],
        ["Monitoring", "Height, weight 6-monthly; HR and BP at dose change and 6-monthly; appetite, sleep, mood, tics"],
        ["Referral", "Confirm diagnosis and start drugs; preschool; comorbid ASD, tics, mood, CD; risk of harm; RBSK DEIC"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing a child with school behaviour complaints",
        steps: [
          { label: "Complaint of inattention, overactivity or defiance", tone: "neutral" },
          { label: "Collect parent and teacher rating scales", detail: "Vanderbilt, Conners or INDT-ADHD", tone: "neutral" },
          { label: "DSM-5-TR met? 6 of 9, 6 months, before 12, two settings", tone: "decision" },
          { label: "Exclude mimics", detail: "Hearing, vision, absences, learning disorder, OSA, abuse", tone: "warn" },
          { label: "Screen comorbidity", detail: "ODD, CD, anxiety, depression, tics, ASD", tone: "neutral" },
          { label: "Diagnosis: ADHD presentation and severity", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "ADHD management ladder",
        steps: [
          { label: "Psychoeducation for family, child and teacher", tone: "neutral" },
          { label: "Parent training and classroom interventions", detail: "First line under 6 years and for ODD", tone: "neutral" },
          { label: "Methylphenidate from 6 years (specialist start)", detail: "5 mg OD-BD, up to 60 mg/day", tone: "decision" },
          { label: "Atomoxetine if tics, anxiety or misuse risk", detail: "0.5 then 1.2 mg/kg/day", tone: "decision" },
          { label: "Alpha-2 agonists or combined treatment", detail: "Clonidine, guanfacine; child psychiatry", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "ADHD versus ODD versus conduct disorder",
        columns: ["Feature", "ADHD", "ODD", "Conduct disorder"],
        rows: [
          ["Core", "Cannot attend or sit still", "Angry, argues, defies", "Violates rights and rules"],
          ["Criteria", "6 of 9, 6 months", "4 symptoms, 6 months", "3 of 15, 12 months"],
          ["Intent", "Not deliberate", "Deliberately annoys", "Aggression, theft, destruction"],
          ["Treatment", "Behaviour therapy plus drugs", "Parent training", "Parent training, MST"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**ADHD** is a neurodevelopmental disorder of inattention and/or hyperactivity-impulsivity.",
            "Needs **6 of 9 symptoms**, 6 months, onset before 12, two settings, impairment.",
            "Affects about **5-7%** of school children; boys 2-3 times more.",
            "About **two thirds** still have symptoms as adults.",
            "Three presentations: **combined, inattentive, hyperactive-impulsive**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Heritability is 70-80%**, among the highest in psychiatry.",
            "**Prematurity, LBW**, prenatal alcohol and tobacco raise risk.",
            "**Lead**, brain injury and severe deprivation contribute.",
            "**Harsh parenting** drives ODD and CD but does not cause ADHD.",
            "**Sugar** and food additives are not proven causes.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Low **dopamine and noradrenaline** in fronto-striatal circuits impair executive function.",
            "**Prefrontal maturation** is delayed by about 3 years.",
            "**Delay aversion** explains why immediate rewards work in therapy.",
            "Methylphenidate blocks **DAT and NET**; atomoxetine blocks NET only.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Inattention**: careless errors, unfinished work, loses things, forgetful.",
            "**Hyperactivity**: fidgets, leaves seat, runs about, talks excessively.",
            "**Impulsivity**: blurts out, cannot wait, interrupts, frequent injuries.",
            "**ODD**: angry, argumentative, defiant, vindictive for 6 months.",
            "**Conduct disorder**: aggression, cruelty, theft, destruction, truancy.",
            "A **calm child in clinic** does not exclude ADHD.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Hearing or vision loss** mimics inattention; always screen.",
            "**Absence seizures**: brief stares, abrupt onset and offset, EEG 3 Hz spike-wave.",
            "**Learning disorder** coexists in 25-40%; inattention only in academic tasks.",
            "**OSA, anxiety, abuse, hypothyroidism, iron deficiency** also mimic ADHD.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**, with parent and **teacher** rating scales.",
            "**INDT-ADHD** is validated for Indian children.",
            "No routine **EEG, scan or blood tests**; only targeted ones.",
            "**ECG** only if cardiac symptoms or family sudden death under 40.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Psychoeducation**: a brain-based condition, not bad parenting.",
            "**Parent training**: praise, star charts, planned ignoring, time-out, clear commands.",
            "**Classroom**: front seat, short instructions, breaks, daily report card.",
            "**Under 6 years**, behaviour therapy comes before medication.",
            "**No corporal punishment** - it worsens defiance and is banned in schools.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**From 6 years**: medication plus behaviour therapy (AAP 2019).",
            "**Methylphenidate** is first line; Schedule X drug in India.",
            "**Atomoxetine** suits tics, anxiety or misuse risk; takes 6-12 weeks.",
            "**Clonidine or guanfacine** help tics, sleep and aggression.",
            "**Risperidone** only short-term for severe aggression in CD.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer to a **child psychiatrist** to confirm and start medication.",
            "Refer **preschoolers**, comorbid ASD, tics, mood disorder or CD.",
            "Plot **height and weight 6-monthly**; check pulse and BP.",
            "Review **yearly** whether medication is still needed.",
            "**RBSK** screens for ADHD and refers to DEIC.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**DSM-5-TR 2022** keeps the 6-symptom, before-12 criteria.",
            "**FDA 2023** strengthened stimulant warnings on misuse and diversion.",
            "**WHO mhGAP 2023** backs caregiver skills training in primary care.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for ADHD",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Methylphenidate IR", "5 mg oral once or twice daily", "Increase weekly; max 60 mg/day", "Appetite loss, insomnia, raised HR/BP, growth slowing"],
            ["Methylphenidate ER", "18 mg oral each morning", "Max 54 mg children, 72 mg teens", "As above; swallow whole"],
            ["Atomoxetine", "0.5 mg/kg/day, then 1.2 mg/kg/day oral", "Effect in 6-12 weeks", "Nausea, sedation, suicidal thoughts, liver injury"],
            ["Clonidine", "0.05 mg oral at bedtime", "Titrate to 0.1-0.3 mg/day", "Sedation, hypotension; rebound if stopped suddenly"],
            ["Guanfacine ER", "1 mg oral daily", "Up 1 mg weekly, max 4 mg", "Sedation, bradycardia; taper"],
          ],
        },
        {
          heading: "ODD versus conduct disorder",
          columns: ["Feature", "ODD", "Conduct disorder"],
          rows: [
            ["Criteria", "4 symptoms, 6 months", "3 of 15 behaviours, 12 months"],
            ["Behaviour", "Angry, argues, defies, vindictive", "Aggression, cruelty, theft, destruction"],
            ["Others' rights", "Not violated", "Violated"],
            ["Outcome", "May progress to CD", "Antisocial personality, substance use"],
            ["Treatment", "Parent management training", "Parent training, MST, CBT"],
          ],
        },
        {
          heading: "Mimics of ADHD",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Hearing loss", "Does not respond to sounds", "Audiometry"],
            ["Absence epilepsy", "Brief stares, many a day", "Hyperventilation, EEG"],
            ["Learning disorder", "Only academic tasks affected", "Psychoeducational testing"],
            ["OSA", "Snoring, daytime sleepiness", "Polysomnography"],
            ["Anxiety or abuse", "Onset after stressor", "Psychosocial history"],
          ],
        },
      ],
      remember: [
        "**6-6-12-2**: 6 symptoms, 6 months, before 12, 2 settings.",
        "**Under 6: parent training first.**",
        "**Methylphenidate first; atomoxetine for tics or misuse risk.**",
        "**ODD argues; CD violates.**",
        "**Plot growth and check BP** on stimulants.",
        "**Get the teacher's report** - one setting is not enough.",
        "**Exclude hearing loss and absences** before labelling ADHD.",
      ],
    },
  },
  "pediatrics-epilepsy-children": {
    checked: "2026-10",
    updated: [
      "ILAE 2022 childhood syndrome classification: SeLECTS, SeLEAS, infantile epileptic spasms syndrome",
      "ILAE 2025 updated seizure classification refining 2017 terms",
      "NICE NG217 (2022): ethosuximide first for absences; lamotrigine or levetiracetam first for focal seizures",
      "MHRA 2024: valproate not started under 55 unless two specialists agree; male precautions added",
      "ESETT and ConSEPT/EcLiPSE 2019: levetiracetam equals phenytoin and valproate as second line in status",
    ],
    master: {
      heading: "Epilepsy in children and absence seizures - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "2 unprovoked seizures over 24 h apart, or 1 with 60% recurrence risk, or a syndrome (ILAE 2014)"],
        ["Burden", "50 million worldwide; India 10-12 million, treatment gap 50-70%; NCC commonest acquired cause"],
        ["Aetiology", "Structural, genetic, infectious, metabolic, immune, unknown (ILAE 2017)"],
        ["Absence mechanism", "Thalamic T-type calcium channels drive 3 Hz thalamocortical oscillation"],
        ["Classification", "Focal, generalised, unknown onset; syndromes by age (ILAE 2022)"],
        ["CAE history", "Girls 4-10 y, 3-20 s stares, many a day, abrupt on/off, eyelid flutter, no post-ictal"],
        ["Bedside test", "Hyperventilation for 3 minutes reproduces the absence"],
        ["Differentials", "Daydreaming (interruptible), focal impaired-awareness seizure, syncope, breath-holding, ADHD"],
        ["EEG", "Generalised 3 Hz spike-and-wave on normal background; MRI not needed for typical CAE"],
        ["Drug choice", "CAE: ethosuximide, then valproate or lamotrigine; focal: lamotrigine or levetiracetam"],
        ["Drugs to avoid in absence", "Carbamazepine, oxcarbazepine, phenytoin, vigabatrin, gabapentin, tiagabine"],
        ["Status epilepticus", "5 min: buccal midazolam 0.3 mg/kg; then levetiracetam 40-60 mg/kg or phenytoin 20 mg/kg"],
        ["School advice", "Care plan, repeat instructions, supervised swimming, helmet, regular sleep, rescue midazolam"],
        ["Prognosis", "70% seizure-free; CAE remits in 60-70%; stop after 2 years seizure-free"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with staring spells - diagnostic path",
        steps: [
          { label: "Teacher or parent reports staring spells", tone: "neutral" },
          { label: "Interruptible by touch or voice?", detail: "Yes: likely daydreaming", tone: "decision" },
          { label: "Hyperventilation test for 3 minutes", detail: "Reproduces brief stare with eyelid flutter", tone: "neutral" },
          { label: "EEG with hyperventilation", detail: "Generalised 3 Hz spike-and-wave", tone: "neutral" },
          { label: "Focal features, aura, post-ictal confusion?", detail: "Yes: focal seizure, MRI", tone: "warn" },
          { label: "Diagnosis: childhood absence epilepsy", detail: "Start ethosuximide", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Status epilepticus ladder in children",
        steps: [
          { label: "0-5 min: ABC, oxygen, glucose, IV access", detail: "10% dextrose 2 mL/kg if low", tone: "neutral" },
          { label: "5 min: first benzodiazepine", detail: "Buccal midazolam 0.3 mg/kg or IV lorazepam 0.1 mg/kg", tone: "decision" },
          { label: "10-20 min: repeat benzodiazepine once", tone: "neutral" },
          { label: "20-40 min: second-line drug", detail: "Levetiracetam 40-60 mg/kg, phenytoin 20 mg/kg or valproate 40 mg/kg", tone: "decision" },
          { label: "Over 40 min: refractory - PICU", detail: "Midazolam infusion, intubation, EEG", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Absence versus focal impaired-awareness seizure versus daydreaming",
        columns: ["Feature", "Absence", "Focal impaired awareness", "Daydreaming"],
        rows: [
          ["Duration", "3-20 s", "30 s to 2 min", "Variable"],
          ["Frequency", "Many a day", "Few", "When bored"],
          ["Interruptible", "No", "No", "Yes"],
          ["Post-ictal", "None", "Confusion", "None"],
          ["EEG", "3 Hz spike-wave", "Focal discharges", "Normal"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Epilepsy**: 2 unprovoked seizures over 24 hours apart, or 1 with 60% risk, or a syndrome.",
            "India has about **10-12 million** people with epilepsy; treatment gap 50-70%.",
            "**Neurocysticercosis** is the commonest acquired cause in Indian children.",
            "**CAE** affects girls more, with onset at 4-10 years.",
            "Febrile and other **provoked seizures** are not epilepsy.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Seizures: **focal, generalised or unknown** onset (ILAE 2017).",
            "**Idiopathic generalised**: CAE, JAE, JME, GTCS alone.",
            "**Self-limited focal**: SeLECTS (rolandic), SeLEAS (Panayiotopoulos).",
            "**DEE**: infantile spasms (West), Dravet, Lennox-Gastaut.",
            "**Drug-resistant**: failure of two appropriate tolerated drugs.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Seizures reflect too much **glutamate excitation** or too little GABA inhibition.",
            "Absences arise from **thalamic T-type calcium channels** firing at 3 Hz.",
            "**Ethosuximide** blocks T-type channels, so it treats absences.",
            "**Carbamazepine and phenytoin** enhance thalamic oscillation and worsen absences.",
            "**Hyperventilation** lowers CO2 and provokes absences.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Get an **eyewitness account** and a phone video.",
            "**Absence**: blank stare 3-20 seconds, eyelid flutter, instant recovery.",
            "Absences occur **many times a day** and look like daydreaming.",
            "**JME**: morning jerks, dropping objects, GTCS after sleep loss.",
            "**SeLECTS**: night-time face twitching, drooling, speech arrest.",
            "Look for **neurocutaneous markers** and focal deficits.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Daydreaming** is interruptible and not provoked by hyperventilation.",
            "**Focal seizures** last longer, have aura and post-ictal confusion.",
            "**Syncope** has a trigger and pallor; ECG if exercise-triggered.",
            "**Breath-holding spells** start with crying or pain.",
            "Absences are often **mistaken for ADHD**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; a normal EEG does not exclude epilepsy.",
            "**CAE EEG**: generalised 3 Hz spike-and-wave on normal background.",
            "**MRI** for focal seizures, under 2 years, delay or drug resistance.",
            "**CT with contrast** shows neurocysticercosis in district hospitals.",
            "**ECG** for seizures with exercise, startle or water.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Start after a **second unprovoked seizure**, or first if high risk.",
            "**Monotherapy**, start low, titrate slowly.",
            "**CAE**: ethosuximide first; valproate if GTCS too; lamotrigine alternative.",
            "**Focal**: lamotrigine or levetiracetam first line (NICE 2022).",
            "**Avoid** carbamazepine, oxcarbazepine and phenytoin in absences.",
            "**NCC**: albendazole 15 mg/kg/day with prednisolone plus an antiseizure drug.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Status** is a seizure lasting 5 minutes or more.",
            "**Buccal midazolam 0.3 mg/kg** (max 10 mg) at 5 minutes.",
            "Second line: **levetiracetam 40-60 mg/kg**, phenytoin 20 mg/kg or valproate 40 mg/kg.",
            "Refractory status needs **PICU** and midazolam infusion.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**No valproate** for girls who may become pregnant unless nothing else works.",
            "Give **folic acid** to adolescent girls on antiseizure drugs.",
            "**HLA-B*15:02** carriers risk SJS with carbamazepine.",
            "Valproate under 2 years risks **fatal liver failure**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **infantile spasms**, regression, focal deficits and drug resistance.",
            "**School care plan**: first aid, rescue midazolam, call 108 after 5 minutes.",
            "**Supervised swimming**, cycling helmet, regular sleep, normal sport.",
            "Review **3-6 monthly**; stop after 2 years seizure-free, tapering over 2-3 months.",
            "**CAE remits** in 60-70% by adolescence.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antiseizure drugs in children",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ethosuximide", "250-500 mg/day oral, up to 20-30 mg/kg/day", "Until 2 years seizure-free", "GI upset, hiccups; no GTCS cover"],
            ["Sodium valproate", "10-15 mg/kg/day, up to 20-30 mg/kg/day oral", "Until 2 years seizure-free", "Weight gain, tremor, liver injury, teratogenic"],
            ["Lamotrigine", "0.3 mg/kg/day, slow increase to 1-15 mg/kg/day", "Long-term", "Rash, SJS if fast titration"],
            ["Levetiracetam", "10 mg/kg twice daily, up to 30 mg/kg twice daily", "Long-term", "Irritability, mood change"],
            ["Buccal midazolam", "0.3 mg/kg, max 10 mg", "At 5 minutes; repeat once", "Respiratory depression"],
          ],
        },
        {
          heading: "Childhood epilepsy syndromes",
          columns: ["Syndrome", "Age", "Key feature", "EEG"],
          rows: [
            ["West (infantile spasms)", "3-12 months", "Spasms in clusters, regression", "Hypsarrhythmia"],
            ["Lennox-Gastaut", "1-8 years", "Tonic, atonic, atypical absences", "Slow spike-wave under 2.5 Hz"],
            ["Childhood absence epilepsy", "4-10 years", "Many brief stares", "3 Hz spike-wave"],
            ["SeLECTS", "4-10 years", "Night-time face seizures", "Centrotemporal spikes"],
            ["JME", "10-20 years", "Morning myoclonic jerks", "4-6 Hz polyspike-wave"],
          ],
        },
        {
          heading: "Absence versus focal seizure versus daydreaming",
          columns: ["Feature", "Absence", "Focal impaired awareness", "Daydreaming"],
          rows: [
            ["Duration", "3-20 s", "30 s to 2 min", "Variable"],
            ["Aura", "None", "Often", "None"],
            ["Interruptible", "No", "No", "Yes"],
            ["Post-ictal", "None", "Confusion", "None"],
            ["Hyperventilation", "Provokes", "Rarely", "No effect"],
          ],
        },
      ],
      remember: [
        "**Absence: brief, many, abrupt, no post-ictal, 3 Hz.**",
        "**Hyperventilate for 3 minutes** in the OPD.",
        "**Ethosuximide for absence; valproate if GTCS too.**",
        "**CBZ, OXC, PHT worsen absences.**",
        "**Status = 5 minutes; buccal midazolam 0.3 mg/kg.**",
        "**NCC** is the commonest acquired cause in India.",
        "**Two years seizure-free** before tapering.",
      ],
    },
  },
};

export default revision;
