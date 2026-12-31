import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-facial-puffiness-generalised-oedema": {
    updated: ["KDIGO Nephrotic Syndrome in Children 2025: algorithm for biopsy, genetic testing and drug choice", "WAO hereditary angioedema guideline 2025: replaces the 2021 WAO/EAACI revision"],
    master: {
      heading: "Facial puffiness and generalised oedema on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Excess interstitial fluid; 2.5-3 L before pitting; anasarca = generalised with serous fluid"],
        ["Causes", "CHALK: Cardiac, Hepatic, Allergy and drugs, Low thyroid or protein, Kidney; plus SVC obstruction and argemone"],
        ["Mechanism", "Raised pressure, low oncotic pressure, leaky capillary, blocked lymph; kidney retains sodium"],
        ["Key history", "First site, worst time, frothy or cola urine, sore throat, orthopnoea, drugs, creams, pregnancy"],
        ["Key signs", "BP, JVP (pulsatile or fixed), pitting, sacrum, thyroid and liver signs"],
        ["First tests", "Dipstick, UPCR, albumin, creatinine, electrolytes, CBC, TSH"],
        ["Second tests", "C3/C4, ANA, anti-PLA2R, viral screen, NT-proBNP and echo, LFT and ultrasound, CT chest"],
        ["Nephrotic", "Over 3.5 g/day, albumin low; furosemide, salt restriction, biopsy in adults"],
        ["Nephritic", "Cola urine, BP up, low C3; salt restriction, furosemide, BP control"],
        ["Angioedema", "Airway; adrenaline 0.5 mg IM; icatibant 30 mg SC if bradykinin; stop ACE inhibitor for life"],
        ["Children", "Nephrotic: prednisolone 60 mg/m2 or 2 mg/kg; malnutrition: feed, no diuretic"],
        ["Admit", "Airway, pulmonary oedema, oliguria, BP crisis, pre-eclampsia, SVC obstruction, sepsis"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing the puffy face",
        steps: [
          {
            label: "Airway, voice or tongue involved?",
            detail: "Yes: adrenaline 0.5 mg IM and airway help",
            tone: "warn",
          },
          {
            label: "Check BP and JVP",
            detail: "Fixed non-pulsatile JVP: CT chest for SVC obstruction",
            tone: "decision",
          },
          {
            label: "Urine dipstick",
            detail: "2+ protein or blood: UPCR, albumin, creatinine, C3",
            tone: "decision",
          },
          {
            label: "Urine clean, albumin low",
            detail: "Liver tests, diet, chronic diarrhoea",
          },
          {
            label: "Urine clean, albumin normal",
            detail: "TSH, drug review, NT-proBNP if breathless",
          },
          {
            label: "All normal and clears by midday",
            detail: "Reassure; review in 4 weeks",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing nephrotic oedema",
        steps: [
          {
            label: "Salt under 5 g/day, stop NSAIDs",
            detail: "Weigh daily",
          },
          {
            label: "Furosemide 40 mg orally daily",
            detail: "Target loss 0.5-1 kg/day",
          },
          {
            label: "Furosemide up to 80 mg twice daily",
            detail: "Electrolytes at 1 week",
          },
          {
            label: "IV loop diuretic with metolazone or amiloride",
            detail: "Inpatient, daily electrolytes",
            tone: "decision",
          },
          {
            label: "Albumin only if clinically hypovolaemic",
            detail: "Risk of pulmonary oedema",
            tone: "warn",
          },
          {
            label: "Treat the glomerular disease",
            detail: "Biopsy in adults; steroid in a typical child",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Renal, cardiac and hepatic oedema",
        columns: ["Point", "Renal", "Cardiac", "Hepatic"],
        rows: [
          ["Starts", "Face", "Ankles", "Abdomen"],
          ["JVP", "Normal or raised", "Raised", "Normal"],
          ["Urine protein", "Heavy", "Trace", "Nil"],
          ["Key test", "UPCR", "Echo", "LFT, INR"],
          ["Diuretic", "Furosemide", "Furosemide", "Spironolactone first"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Oedema** is excess interstitial fluid; about **2.5-3 litres** collects before pitting shows.",
            "**Anasarca** is gross generalised oedema, often with ascites or pleural effusion.",
            "A full face may be water, **mucin, fat**, allergy or venous obstruction.",
            "**Mild morning puffiness** that clears by midday with normal tests is benign.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**CHALK**: Cardiac, Hepatic, Allergy and drugs, Low thyroid or protein, Kidney.",
            "**Drugs**: ACE inhibitors, NSAIDs, steroids, pioglitazone, pregabalin, minoxidil, imatinib.",
            "**Nutritional**: kwashiorkor, hookworm anaemia, wet beriberi, protein-losing gut disease.",
            "**SVC obstruction** follows lung cancer, lymphoma, TB nodes or central lines.",
            "**Epidemic dropsy** comes from argemone-contaminated mustard oil and affects whole families.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Eyelid tissue is **loose with low pressure**, so fluid gathers there overnight.",
            "**Nephrotic**: low albumin plus sodium retention through the ENaC channel.",
            "**Nephritic**: filtration falls, volume expands, and BP and JVP rise.",
            "**Myxoedema**: glycosaminoglycans bind water, so the skin does not pit.",
            "**Angioedema**: histamine gives itch and wheals; **bradykinin** gives neither.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Face on waking** suggests kidney; ankles by evening suggests heart.",
            "**Frothy urine** means protein; **cola urine** means nephritis.",
            "Nephritis follows sore throat by **1-3 weeks** and skin sepsis by 3-6 weeks.",
            "Cold intolerance, constipation and hoarse voice suggest **hypothyroidism**.",
            "Ask about **painkillers, creams and herbal powders** by name.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Measure **BP and JVP** before anything else.",
            "**Fixed, non-pulsatile JVP** means SVC obstruction.",
            "Press shin and **sacrum** for at least 10 seconds.",
            "Delayed ankle jerk with puffy lids means **myxoedema**.",
            "**Striae and bruising** with a round face mean steroid excess.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "All patients: **dipstick, creatinine, albumin, electrolytes, CBC, TSH**.",
            "**UPCR about 3-3.5 g/g** or more is nephrotic range in adults.",
            "**Low C3** suggests post-infectious or lupus nephritis.",
            "NT-proBNP **under 125 pg/mL** makes chronic heart failure unlikely.",
            "Adult nephrotic: **anti-PLA2R**, viral screen, HbA1c and usually biopsy.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Treat the cause**; dip the urine before giving a diuretic.",
            "Salt under **5 g a day** and daily morning weight.",
            "**Furosemide 40 mg daily**, aiming to lose 0.5-1 kg a day.",
            "Hypothyroid: levothyroxine **1.6 microgram/kg**, lower start if old or cardiac.",
            "Do not give an adult **blind steroids** for nephrotic syndrome.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Airway swelling: **adrenaline 0.5 mg IM**, repeat every 5 minutes if needed.",
            "ACE-inhibitor angioedema: secure airway; **icatibant 30 mg SC** or plasma.",
            "Nephritis with pulmonary oedema: **furosemide 40-80 mg IV** and BP control.",
            "Wet beriberi: **thiamine 100-200 mg** IV or IM daily.",
            "**Albumin infusion** only for clinical hypovolaemia.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Child nephrotic**: prednisolone 60 mg/m2 or 2 mg/kg daily, then alternate days.",
            "**Malnourished child**: feed cautiously and never give a diuretic.",
            "**Pregnancy**: BP 140/90 or more with facial swelling means assess for pre-eclampsia.",
            "**Diabetes** without retinopathy but heavy proteinuria needs biopsy thinking.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Nephrotic patients risk **peritonitis, clots and AKI**.",
            "Fever in a nephrotic patient needs **same-day** care.",
            "Puffy, cold, slow and drowsy means **myxoedema coma**.",
            "Refer oliguria, BP crisis, airway swelling and SVC signs **immediately**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Furosemide", "40 mg orally daily, up to 80 mg twice daily", "To dry weight", "Low potassium, AKI"],
            ["Prednisolone (child)", "60 mg/m2 or 2 mg/kg daily, maximum 60 mg", "4-6 weeks, then alternate days 4-6 weeks", "Infection, BP, growth"],
            ["Levothyroxine", "1.6 microgram/kg daily; 25-50 microgram if elderly", "Lifelong, TSH every 6-8 weeks", "Angina, AF"],
            ["Adrenaline", "0.5 mg IM", "Every 5 minutes if needed", "Palpitations"],
            ["Icatibant", "30 mg SC", "Repeat after 6 hours if needed", "Cost, local pain"],
            ["Thiamine", "100-200 mg IV or IM", "Daily until better", "Give before glucose"],
          ],
        },
        {
          heading: "Differential at the bedside",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["Nephrotic", "Morning lids, froth", "UPCR, albumin"],
            ["Nephritic", "Cola urine, high BP", "Microscopy, C3"],
            ["Cardiac", "Orthopnoea, raised JVP", "NT-proBNP, echo"],
            ["Hepatic", "Ascites first", "LFT, INR"],
            ["Hypothyroid", "Non-pitting, slow reflexes", "TSH"],
            ["Angioedema", "Sudden lips and tongue", "C4 if no wheals"],
            ["SVC obstruction", "Chest veins, fixed JVP", "CT chest"],
          ],
        },
        {
          heading: "Nephrotic versus nephritic",
          columns: ["Point", "Nephrotic", "Nephritic"],
          rows: [
            ["Onset", "Weeks", "Days"],
            ["Urine", "Heavy protein", "Blood and casts"],
            ["BP", "Often normal", "High"],
            ["Albumin", "Low", "Near normal"],
            ["C3", "Usually normal", "Often low"],
          ],
        },
      ],
      remember: [
        "**CHALK** for causes.",
        "Dip the urine **before** the diuretic.",
        "**Froth** is nephrotic, **cola** is nephritic.",
        "Pits is water; no pit is **mucin, allergy or fat**.",
        "Fixed JVP is **SVC obstruction**.",
        "ACE-inhibitor angioedema can start **years** later.",
        "Whole family swollen: **argemone oil**.",
      ],
    },
    checked: "2026-12",
  },
  "symptom-approach-memory-complaints": {
    updated: ["Lancet Commission 2024: 14 modifiable dementia risk factors, about 45% of cases", "Alzheimer's Association 2025: blood biomarkers for objective impairment in specialist care only"],
    master: {
      heading: "The memory complaint on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Reported forgetting: subjective decline, MCI, dementia, or delirium"],
        ["Burden", "India 60+: dementia 7.4% (LASI-DAD)"],
        ["Causes", "FORGETS: Function, Onset, Relative, Grief, Endocrine/B12, Tablets/alcohol, Sleep"],
        ["First exclude", "Delirium (4AT 4 or more) and red flags"],
        ["History", "Recent example, function, mood, sleep, drugs, alcohol, safety"],
        ["Collateral", "Separate talk; AD8 2 or more"],
        ["Test", "Mini-Cog 0-2; MoCA under 26; HMSE 23 or less, adjusted for schooling"],
        ["Bloods", "CBC, B12, TSH, glucose, sodium, calcium, creatinine, LFT"],
        ["Imaging", "Once in objective decline; urgent if under 3 months, trauma, focal, anticoagulant"],
        ["Treat", "Deprescribe; SSRI; B12 1000 microgram IM; levothyroxine; CPAP; thiamine"],
        ["MCI", "No drug; exercise, vascular care; review 6-12 monthly"],
        ["Follow-up", "Same test at 8-12 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From complaint to diagnosis",
        steps: [
          {
            label: "Is attention poor or onset acute?",
            detail: "4AT 4 or more: treat as delirium",
            tone: "warn",
          },
          {
            label: "Red flags?",
            detail: "Trauma, fever, focal sign, rapid decline: urgent CT and referral",
            tone: "warn",
          },
          {
            label: "Collateral history and function",
            detail: "AD8; money, medicines, travel",
            tone: "decision",
          },
          {
            label: "Mood, sleep, drugs and alcohol",
            detail: "PHQ-9 or GDS-15, STOP-BANG",
          },
          {
            label: "Brief test valid for schooling",
            detail: "Mini-Cog, MoCA or HMSE",
            tone: "decision",
          },
          {
            label: "Normal test and function",
            detail: "Explain, reduce risk, planned review",
            tone: "good",
          },
          {
            label: "Low test, function intact: MCI",
            detail: "Bloods, imaging, review 6-12 monthly",
          },
          {
            label: "Low test, function impaired: dementia",
            detail: "Subtype, plan care, refer as needed",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treating the contributors",
        steps: [
          {
            label: "Correct hearing, vision and sleep",
            detail: "Fixed wake time; CPAP if apnoea confirmed",
          },
          {
            label: "Stop anticholinergics, taper sedatives",
            detail: "10-25% every 2 weeks",
          },
          {
            label: "Treat depression",
            detail: "Sertraline 25-50 mg daily",
          },
          {
            label: "Replace B12 or thyroxine",
            detail: "1000 microgram IM; 1.6 microgram/kg",
          },
          {
            label: "Retest at 8-12 weeks",
            detail: "Same tool and language",
            tone: "decision",
          },
          {
            label: "Persistent decline: image and refer",
            detail: "Memory clinic or neurology",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Depression or Alzheimer disease?",
        columns: ["Point", "Depression", "Alzheimer"],
        rows: [
          ["Onset", "Weeks, datable", "Years, vague"],
          ["Who worries", "Patient", "Family"],
          ["Answers", "I don't know", "Near miss"],
          ["Cue", "Helps", "Fails"],
          ["Next step", "Treat and retest", "Work up and plan"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Subjective decline**: complaint with normal tests and function.",
            "**MCI**: objective decline with independence preserved.",
            "**Dementia**: decline that affects daily function.",
            "In India about **7.4%** of people aged 60 and over have dementia (LASI-DAD).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Mood, anxiety and poor sleep** explain most complaints below 60.",
            "**Drugs**: antihistamines, amitriptyline, benzodiazepines, pregabalin, tramadol and topiramate.",
            "**Metabolic**: B12 deficiency, hypothyroidism, hypoglycaemia, low sodium, high calcium.",
            "**Alcohol** harms through intoxication, falls and thiamine deficiency.",
            "**Structural**: subdural haematoma, tumour, stroke and normal pressure hydrocephalus.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Memory needs **encoding, storage and retrieval**.",
            "Depression and sedation impair **encoding**; Alzheimer disease impairs **storage**.",
            "**Cues** help retrieval failure but not storage failure.",
            "B12 deficiency damages myelin, sometimes with a **normal blood count**.",
            "Thiamine lack injures the **mammillary bodies** and causes amnesia.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask for **one recent example** and its consequence.",
            "Check **money, medicines, cooking, phone and travel**.",
            "**Head-turning** to the relative for answers suggests real impairment.",
            "Take a **collateral history** separately, with consent.",
            "**AD8 of 2 or more** suggests impairment.",
            "Ask about driving, gas stove, wandering, abuse and suicide.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Test **attention first**; 4AT of 4 or more suggests delirium.",
            "**Mini-Cog 0-2 of 5** is positive.",
            "**MoCA under 26** over-calls impairment when schooling is low.",
            "**HMSE 23 or less** is the usual cut-off; 17 was proposed for illiterate people.",
            "Check gait, focal signs, thyroid, vibration sense and hearing.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Depression**: weeks, distressed, says 'I don't know'.",
            "**Alzheimer**: gradual, repeats questions, gets lost.",
            "**Lewy body**: visual hallucinations, fluctuation, parkinsonism; avoid haloperidol.",
            "**Normal pressure hydrocephalus**: gait first, then bladder and thinking.",
            "**Transient global amnesia** clears within 24 hours.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Send **CBC, B12, TSH, glucose, sodium, calcium, creatinine and LFT**.",
            "B12 **under 200 pg/mL** supports deficiency; 200-300 is borderline.",
            "Image **once** in objective decline; MRI is preferred, CT is acceptable.",
            "Scan urgently for **trauma, anticoagulants, focal signs or decline under 3 months**.",
            "**Blood biomarkers** are for specialist care, not screening.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop culprit drugs**; taper benzodiazepines slowly.",
            "Depression: **sertraline 25-50 mg** or escitalopram 5-10 mg; check sodium.",
            "B12 with neurological signs: **1000 microgram IM** on alternate days.",
            "Treat apnoea, thyroid disease, hearing loss and alcohol use.",
            "**No drug** is established for MCI.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Check **glucose** at once in acute confusion.",
            "Suspected Wernicke: **thiamine 500 mg IV three times daily**.",
            "Fever with amnesia: **aciclovir 10 mg/kg IV** every 8 hours.",
            "Drowsy after a fall: **CT head** for subdural haematoma.",
            "Suicidal patients need **same-day** psychiatric care.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Retest at 8-12 weeks** using the same tool and language.",
            "Review MCI every **6-12 months**.",
            "Refer rapid, young-onset, focal or atypical decline.",
            "Record **schooling and informant** beside the score.",
            "Helplines: Tele-MANAS **14416**, Elderline **14567**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["B12", "1000 microgram IM alternate days", "Until no further gain, then every 2 months", "Low potassium early"],
            ["Levothyroxine", "1.6 microgram/kg daily; elderly 25-50 microgram", "TSH every 6-8 weeks", "Angina, AF"],
            ["Sertraline", "25-50 mg orally daily", "At least 6 months after recovery", "Low sodium, bleeding"],
            ["Escitalopram", "5 mg daily, maximum 10 mg in elderly", "At least 6 months after recovery", "Long QT, low sodium"],
            ["Thiamine", "500 mg IV three times daily", "2-3 days, then 250 mg daily", "Rare anaphylaxis"],
            ["Aciclovir", "10 mg/kg IV every 8 hours", "14-21 days if confirmed", "Kidney injury"],
          ],
        },
        {
          heading: "Differential",
          columns: ["Condition", "Onset", "Clue"],
          rows: [
            ["Normal ageing", "Years", "Recalls later, independent"],
            ["Depression", "Weeks", "Distress, cues help"],
            ["Delirium", "Hours to days", "Inattentive, fluctuating"],
            ["Alzheimer", "Years", "Repeats, cues fail"],
            ["Vascular", "Stepwise", "Focal signs, slow thinking"],
            ["Subdural", "Weeks", "Fall, headache, drowsy"],
          ],
        },
        {
          heading: "Test cut-offs",
          columns: ["Tool", "Positive"],
          rows: [
            ["Mini-Cog", "0-2 of 5"],
            ["MoCA", "Under 26 of 30"],
            ["HMSE", "23 or less; 17 proposed if illiterate"],
            ["AD8", "2 or more"],
            ["4AT", "4 or more"],
            ["GDS-15", "5 or more"],
          ],
        },
      ],
      remember: [
        "**FORGETS**: Function, Onset, Relative, Grief, Endocrine/B12, Tablets/alcohol, Sleep.",
        "Patient complains: **mood**. Family complains: **dementia**.",
        "MCI versus dementia: **function**.",
        "**Attention before memory.**",
        "Schooling goes **beside every score**.",
        "Treat Wernicke on **one sign**.",
        "No donepezil without a **diagnosis**.",
      ],
    },
    checked: "2026-12",
  },
  "symptom-approach-haemolytic-anaemia-g6pd": {
    updated: ["WHO G6PD variant classes A, B, C and U: endorsed 2022, published 2024", "CPIC 2022: drug risk levels extended to 47 drugs"],
    master: {
      heading: "Haemolytic anaemia and G6PD deficiency on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Red cells destroyed faster than marrow replaces them; normal life 120 days"],
        ["Markers", "Reticulocytes, LDH, unconjugated bilirubin up; haptoglobin under 25 mg/dL"],
        ["Next step", "Film and DAT"],
        ["DAT positive", "IgG: warm (SLE, CLL, drugs). C3: cold (Mycoplasma, B-cell clone)"],
        ["DAT negative", "G6PD, spherocytosis, malaria, TTP, PNH, Wilson disease"],
        ["G6PD mechanism", "No NADPH, low glutathione, Heinz bodies, bite cells; X-linked"],
        ["G6PD tests", "Qualitative under 30%; quantitative for females; repeat at 3 months"],
        ["Avoid", "Dapsone, rasburicase, pegloticase, methylene blue, tafenoquine, daily primaquine"],
        ["G6PD crisis", "Stop trigger, fluids; transfuse under 7, or 7-9 g/dL with haemoglobinuria"],
        ["Warm AIHA", "Prednisolone 1-1.5 mg/kg; early rituximab; folic acid"],
        ["Cold disease", "Warmth; rituximab with or without bendamustine; not steroids"],
        ["Emergency", "TTP: plasma exchange, avoid platelets"],
        ["Prevention", "Drug card, stop signals, family testing"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing haemolytic anaemia",
        steps: [
          {
            label: "Anaemia with jaundice or dark urine",
            detail: "CBC, film, reticulocytes, LDH, bilirubin, haptoglobin",
          },
          {
            label: "Schistocytes and low platelets?",
            detail: "TTP until excluded: urgent transfer",
            tone: "warn",
          },
          {
            label: "Haemolysis proven: do DAT",
            detail: "IgG, C3 or negative",
            tone: "decision",
          },
          {
            label: "IgG positive: warm AIHA",
            detail: "ANA, HIV, CLL and drug review",
          },
          {
            label: "C3 only: cold agglutinin disease",
            detail: "Mycoplasma, electrophoresis",
          },
          {
            label: "DAT negative",
            detail: "Malaria test, G6PD, EMA binding, PNH flow, ceruloplasmin",
          },
        ],
      },
      {
        kind: "flow",
        heading: "G6PD crisis: first 48 hours",
        steps: [
          {
            label: "Stop the oxidant drug",
            detail: "Treat infection with a safe drug",
            tone: "warn",
          },
          {
            label: "Hb, creatinine, potassium, urine colour",
            detail: "Repeat every 12-24 hours",
          },
          {
            label: "IV fluids if not overloaded",
            detail: "Urine over 0.5-1 mL/kg/hour",
          },
          {
            label: "Need blood?",
            detail: "Hb under 7, or 7-9 g/dL with haemoglobinuria",
            tone: "decision",
          },
          {
            label: "Cyanosis, SpO2 near 85%",
            detail: "Methaemoglobinaemia: no methylene blue",
            tone: "warn",
          },
          {
            label: "Recovery in 2-6 weeks",
            detail: "Drug card; enzyme test at 3 months",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "What the DAT tells you",
        root: "Haemolysis proven",
        arms: [
          {
            label: "IgG positive",
            tone: "decision",
            steps: ["Warm AIHA", "Prednisolone 1-1.5 mg/kg", "Early rituximab if severe"],
          },
          {
            label: "C3 only",
            steps: ["Cold agglutinin disease", "Keep warm", "Rituximab with or without bendamustine"],
          },
          {
            label: "Negative",
            tone: "warn",
            steps: ["Bite cells: G6PD", "Schistocytes: TTP", "Spherocytes: hereditary", "Parasites: malaria"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Red cells normally live **120 days**; marrow can raise output 6-8 fold.",
            "**Haemolytic anaemia** appears when destruction exceeds this reserve.",
            "**G6PD deficiency** affects over 400 million people worldwide.",
            "Indian tribal groups show **2.3-27%** prevalence, overall 7.7%.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Inherited**: spherocytosis, G6PD deficiency, thalassaemia and sickle disease.",
            "**Immune**: SLE, CLL, lymphoma, Mycoplasma and drugs such as ceftriaxone.",
            "**Mechanical**: TTP, HUS, DIC, HELLP and leaking valves.",
            "**Infection and toxins**: malaria, snakebite and copper sulphate.",
            "G6PD triggers, **FIND**: Fava beans, Infection, Naphthalene, Drugs.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "G6PD makes **NADPH**, which keeps glutathione reduced.",
            "Without it, haemoglobin forms **Heinz bodies** and the spleen leaves bite cells.",
            "**Old cells lyse first**, so mild variants stop haemolysing by themselves.",
            "Warm IgG makes **spherocytes**; cold IgM leaves **C3** on cells.",
            "Intravascular lysis causes **haemoglobinuria** and kidney injury.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**WHO class A**: under 20% activity with chronic haemolysis.",
            "**Class B**: under 45% activity with acute triggered haemolysis.",
            "**Class C**: over 60% activity and no haemolysis; **U** is uncertain.",
            "For treatment: under **30%** deficient, 30-70% intermediate, 70% or more normal.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Pallor, lemon jaundice and dark urine**, without itching.",
            "G6PD crisis begins **24-72 hours** after the trigger.",
            "**Blue fingers in cold** suggest cold agglutinins.",
            "Bleeding, confusion or fever suggests **TTP**.",
            "Long mild jaundice with early gallstones suggests an **inherited** defect.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Prove it: **reticulocytes, LDH, unconjugated bilirubin, haptoglobin**.",
            "**DAT IgG** is warm; **C3 alone** is cold; negative means read the film.",
            "**Bite cells** suggest G6PD; **schistocytes** suggest TTP.",
            "G6PD may be **falsely normal** in a crisis; repeat at 3 months.",
            "**HbA1c** reads falsely low.",
            "Low reticulocytes with high LDH suggests **B12 deficiency**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop the trigger** and record a drug alert.",
            "G6PD crisis: fluids; transfuse **under 7 g/dL**, or 7-9 with haemoglobinuria.",
            "Warm AIHA: **prednisolone 1-1.5 mg/kg/day**, taper over 4-6 months.",
            "Chronic haemolysis: **folic acid 5 mg** daily.",
            "Cold disease: **warmth**; steroids work poorly.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Never withhold life-saving blood** because of an incompatible cross-match in AIHA.",
            "TTP: **plasma exchange**; avoid platelets.",
            "**Rituximab early** in severe or slow-responding warm AIHA.",
            "Give **heparin prophylaxis** to AIHA inpatients unless bleeding risk is high.",
            "**No methylene blue** in G6PD deficiency.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Newborn** jaundice in 24 hours: groups, DAT and G6PD.",
            "**Pregnancy**: no primaquine or tafenoquine.",
            "**Vivax with deficiency**: primaquine 0.75 mg/kg weekly for 8 weeks, supervised.",
            "**Leprosy with deficiency**: arrange a dapsone-free regimen.",
            "After artesunate, check Hb **weekly for 4 weeks**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Transfer for **Hb under 7 g/dL**, low urine output or schistocytes.",
            "After a crisis check Hb on **days 2, 7 and 28**.",
            "Before rituximab test **HBsAg and anti-HBc**.",
            "Give a **G6PD card** and test the family.",
            "Stop signals: **dark urine, yellow eyes, breathlessness**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Prednisolone", "1-1.5 mg/kg orally daily", "2-3 weeks, then taper over 4-6 months", "Glucose, infection, bones"],
            ["Rituximab", "375 mg/m2 IV weekly", "4 doses", "HBV reactivation"],
            ["Folic acid", "5 mg orally daily", "While haemolysis continues", "Exclude B12 deficiency"],
            ["Primaquine (deficient)", "0.75 mg/kg orally weekly", "8 weeks, supervised", "Haemolysis, not in pregnancy"],
            ["Enoxaparin", "40 mg SC daily", "During admission", "Bleeding, low eGFR"],
          ],
        },
        {
          heading: "Three patterns",
          columns: ["Point", "Warm AIHA", "Cold disease", "G6PD crisis"],
          rows: [
            ["DAT", "IgG", "C3", "Negative"],
            ["Film", "Spherocytes", "Clumps", "Bite cells"],
            ["Trigger", "SLE, CLL, drugs", "Mycoplasma, cold", "Drug, infection, fava"],
            ["Treatment", "Prednisolone", "Warmth, rituximab", "Stop trigger, fluids"],
          ],
        },
        {
          heading: "G6PD: safe and unsafe drugs",
          columns: ["Avoid", "Caution", "Usually safe"],
          rows: [
            ["Dapsone", "Nitrofurantoin", "Paracetamol"],
            ["Rasburicase, pegloticase", "Sulfadiazine", "Low-dose aspirin"],
            ["Methylene blue", "Cotrimoxazole", "Chloroquine, artemisinins"],
            ["Tafenoquine, daily primaquine", "Phenazopyridine", "Ciprofloxacin, amoxicillin"],
          ],
        },
      ],
      remember: [
        "**FIND** the trigger: Fava beans, Infection, Naphthalene, Drugs.",
        "Four markers, then **film and DAT**.",
        "**Bite** is G6PD; **fragment** is TTP; **sphere** is AIHA or hereditary.",
        "Normal G6PD in a crisis: **repeat at 3 months**.",
        "Pink plasma is **haemoglobin**; clear plasma is **myoglobin**.",
        "Affected father: **all daughters carry, no sons**.",
        "No **platelets** in TTP; no **methylene blue** in G6PD deficiency.",
      ],
    },
    checked: "2026-12",
  },
};

export default revision;
