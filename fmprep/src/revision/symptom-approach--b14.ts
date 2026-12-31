import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// BEGIN symptom-approach-eosinophilia
  "symptom-approach-eosinophilia": {
    checked: "2026-12",
    updated: [
      "British Infection Association eosinophilia guideline 2025: new sections on investigating and empirically treating asymptomatic eosinophilia",
      "US FDA label 2025: mepolizumab 300 mg SC every 4 weeks for HES from age 12",
      "NATRON trial: benralizumab reduced first flares in PDGFRA-negative HES",
    ],
    master: {
      heading: "Eosinophilia on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "AEC over 500/microlitre; AEC = white count x eosinophil % / 100"],
        ["Grades", "Mild 500-1500; moderate 1500-5000; severe over 5000"],
        ["Causes", "CHINA: connective tissue disease, helminths, idiopathic, neoplasia, allergy and drugs"],
        ["Mechanism", "IL-5 drives production; granule proteins injure heart, nerve and vessels"],
        ["History", "Organ symptoms, drugs in 8 weeks, atopy, barefoot work, steroids planned"],
        ["Tests for all", "Repeat CBC and smear, stool on 3 days, ALT, creatinine, urine"],
        ["AEC 1500 or more", "Troponin, ECG, echo, chest X-ray, Strongyloides serology"],
        ["Empirical treatment", "Albendazole 400 mg daily for 3 days; ivermectin 200 microgram/kg for 1-2 days"],
        ["HES", "Prednisolone 1 mg/kg after ivermectin; imatinib if PDGFRA positive; anti-IL-5 if negative"],
        ["Review", "Repeat AEC at about 3 months; investigate if not falling"],
        ["Refer now", "Heart, nerve or brain signs, DRESS, blasts, AEC over 5000"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Raised eosinophils: what to do",
        steps: [
          { label: "Calculate the absolute count", detail: "White count x eosinophil % / 100; abnormal over 500" },
          { label: "Any organ damage, DRESS or blasts?", detail: "Yes: admit the same day", tone: "warn" },
          { label: "Drug in the last 8 weeks?", detail: "Stop it and repeat the count", tone: "decision" },
          { label: "Is the AEC 1500 or more?", detail: "Troponin, ECG, echo, chest X-ray, LFT, urine", tone: "decision" },
          { label: "Look for worms", detail: "Stool on 3 days, Strongyloides serology, filarial test if endemic" },
          { label: "Treat once, correctly", detail: "Albendazole 400 mg x 3 days, with ivermectin if Strongyloides possible", tone: "good" },
          { label: "Repeat AEC at about 3 months", detail: "Not falling: refer" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treating hypereosinophilic syndrome",
        steps: [
          { label: "Cover Strongyloides", detail: "Ivermectin 200 microgram/kg/day for 2 days", tone: "warn" },
          { label: "Prednisolone 1 mg/kg/day", detail: "Methylprednisolone 500-1000 mg IV if life-threatening" },
          { label: "PDGFRA positive: imatinib", detail: "100 mg daily; steroid cover if the heart is involved", tone: "good" },
          { label: "PDGFRA negative: steroid-sparing drug", detail: "Mepolizumab 300 mg SC every 4 weeks" },
          { label: "Watch the heart", detail: "Troponin and echo; anticoagulate if thrombus" },
        ],
      },
      {
        kind: "branch",
        heading: "Three kinds of eosinophilia",
        root: "Persistent AEC over 500",
        arms: [
          { label: "Reactive", tone: "good", steps: ["Worms, allergy, drugs, EGPA, tumour", "Remove the cause"] },
          { label: "Clonal", tone: "warn", steps: ["Big spleen, high B12, high tryptase", "FIP1L1::PDGFRA: imatinib"] },
          { label: "Idiopathic HES", tone: "decision", steps: ["All other causes excluded", "Steroid, then anti-IL-5"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Eosinophilia** is an absolute count over 500/microlitre; the percentage alone means little.", "AEC equals white count multiplied by eosinophil percentage, divided by 100.", "**Hypereosinophilia** is 1500 or more on two tests at least 2 weeks apart.", "**HES** is hypereosinophilia with organ damage and no other cause."] },
        { title: "Causes and risk factors", points: ["Use **CHINA**: connective tissue disease, helminths, idiopathic, neoplasia, allergy.", "**Tissue-invading worms** raise it most: hookworm, Strongyloides, Toxocara, filaria.", "**Protozoa** such as Giardia and amoeba do not raise eosinophils.", "Drugs: antibiotics, sulfonamides, allopurinol, phenytoin, carbamazepine.", "Allergy usually keeps the count **below 1500**."] },
        { title: "Pathophysiology", points: ["**IL-5** makes eosinophils grow; anti-IL-5 antibodies block this.", "Toxic granule proteins damage endothelium, heart muscle and nerves.", "Heart stages: **necrosis, thrombosis, fibrosis**.", "Steroids lower the count, so a normal AEC can hide Strongyloides."] },
        { title: "Classification that matters", points: ["**Mild 500-1500, moderate 1500-5000, severe over 5000**.", "Reactive disease is by far the commonest type in the OPD.", "Clonal clues: **splenomegaly, high B12, high tryptase**, low platelets.", "Do not wait 6 months to diagnose HES when organs are damaged."] },
        { title: "Clinical features", points: ["Ask first about breathlessness, oedema, foot drop, stroke and visual loss.", "Ask about drugs in the **last 8 weeks** and planned steroids.", "**Larva currens** and years of urticaria suggest Strongyloides.", "New adult asthma with sinusitis and neuropathy suggests **EGPA**.", "Fever, rash and facial swelling after a new drug suggests **DRESS**."] },
        { title: "Investigations", points: ["Repeat CBC with smear; send stool on **three separate days**.", "Stool often misses **Strongyloides**; use serology or agar plate culture.", "At **1500 or more**: troponin, ECG, echo, chest X-ray, LFT, creatinine and urine.", "Specialist tests: FIP1L1::PDGFRA, tryptase, T-cell studies, ANCA and marrow."] },
        { title: "Treatment - first line", points: ["Treat the clear cause and stop the likely drug.", "**Albendazole 400 mg daily for 3 days** covers common intestinal worms.", "Add **ivermectin 200 microgram/kg for 1-2 days** if Strongyloides is possible.", "Repeat the count at **about 3 months**, not in the first 2 weeks.", "Do not repeat blind deworming courses."] },
        { title: "Inpatient / emergency care", points: ["Give **ivermectin before or with steroids** in anyone with soil exposure.", "HES: prednisolone 1 mg/kg/day; IV methylprednisolone if life-threatening.", "PDGFRA positive: **imatinib 100 mg daily** with steroid cover if the heart is involved.", "Anticoagulate for intracardiac thrombus."] },
        { title: "Special groups", points: ["Pregnancy: no albendazole in the first trimester; defer ivermectin.", "Children: think of **Toxocara** with pica, puppies, wheeze and large liver.", "Before immunosuppression, test for or treat Strongyloides whatever the count."] },
        { title: "Latest updates", points: ["The UK 2025 guideline now covers **asymptomatic eosinophilia** and its empirical treatment.", "Mepolizumab 300 mg SC every 4 weeks is licensed for HES.", "**Benralizumab** reduced HES flares in the NATRON trial."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Albendazole", "400 mg oral once daily", "3 days", "Avoid in first trimester; seizures if neurocysticercosis"],
            ["Ivermectin", "200 microgram/kg oral once daily", "1-2 days", "Avoid in pregnancy and under 15 kg"],
            ["Prednisolone", "1 mg/kg oral once daily", "Taper by response", "Cover Strongyloides; sugar, infection"],
            ["Imatinib", "100 mg oral once daily", "Long term", "PDGFRA positive only; early cardiac shock"],
            ["Mepolizumab", "300 mg SC every 4 weeks", "Long term", "PDGFRA-negative HES; treat worms first"],
          ],
        },
        {
          heading: "Grade and action",
          columns: ["Grade", "AEC", "Action"],
          rows: [["Mild", "500-1500", "Treat cause, repeat at 3 months"], ["Moderate", "1500-5000", "Organ screen, worm tests"], ["Severe", "Over 5000", "Urgent screen and referral"], ["Organ damage", "Usually 1500 or more", "Admit"]],
        },
        {
          heading: "Look-alikes",
          columns: ["Diagnosis", "Clue", "Test"],
          rows: [["Strongyloidiasis", "Urticaria, larva currens", "Serology"], ["DRESS", "Drug 2-8 weeks ago, rash, hepatitis", "LFT, drug history"], ["EGPA", "Adult asthma, neuropathy", "ANCA, biopsy"], ["Clonal", "Splenomegaly, high B12", "FIP1L1::PDGFRA"], ["Addison disease", "Low sodium, high potassium", "Morning cortisol"]],
        },
      ],
      remember: [
        "**CHINA** lists the causes.",
        "**Percent misleads; the absolute count decides.**",
        "**Ivermectin before prednisolone.**",
        "**1500** starts the organ screen.",
        "Heart: **necrosis, thrombus, fibrosis**.",
        "Protozoa do not raise eosinophils, except Cystoisospora.",
        "One correct course, one repeat count, then investigate.",
      ],
    },
  },
// END symptom-approach-eosinophilia
// BEGIN symptom-approach-burning-feet
  "symptom-approach-burning-feet": {
    checked: "2026-12",
    updated: [
      "NeuPSIG 2025: tricyclics, SNRIs and gabapentinoids first line; opioids third line",
      "ADA Standards 2026: assess B12 in neuropathy with long-term metformin; screen type 2 at diagnosis and type 1 from 5 years",
      "ADA Standards 2027 (December 2026): revised neuropathy section announced; confirm wording in Section 12",
    ],
    master: {
      heading: "Burning feet on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Burning or heat in the soles, worse at night; a symptom that needs a cause"],
        ["Main causes", "Diabetes, B12 deficiency, alcohol, isoniazid, hypothyroidism, CKD"],
        ["One foot", "Tarsal tunnel, S1 root, leprosy, Morton neuroma"],
        ["Red hot feet", "Erythromelalgia: cold relieves; check platelets"],
        ["Mechanism", "Damaged C fibres fire on their own; longest nerves fail first"],
        ["Small-fibre tests", "Pinprick and cold; nerve conduction is normal"],
        ["Large-fibre tests", "128 Hz fork, ankle jerk, position sense"],
        ["First panel", "CBC, HbA1c, B12, TSH, creatinine, ALT, urine protein"],
        ["Cause treatment", "B12 1000 microgram IM; pyridoxine 50-100 mg; thiamine 100 mg; levothyroxine"],
        ["Symptom relief", "One of duloxetine, amitriptyline or a gabapentinoid for 4 weeks"],
        ["Protect", "Daily foot check, footwear, no ice or hot water"],
        ["Refer", "Weakness, asymmetry, fast course, ulcer, patch or thick nerve"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Working up burning feet",
        steps: [
          { label: "Remove shoes and socks", detail: "Skin, colour, ulcers, pulses, nerves" },
          { label: "Weakness, ulcer, cord signs or absent pulses?", detail: "Yes: refer the same day", tone: "warn" },
          { label: "Both feet, one foot, or red attacks?", detail: "Polyneuropathy, compression or erythromelalgia", tone: "decision" },
          { label: "Test small and large fibres", detail: "Pinprick, cold, 128 Hz fork, ankle jerk, monofilament" },
          { label: "First blood panel", detail: "CBC, HbA1c, B12, TSH, creatinine, ALT, urine protein" },
          { label: "Cause found: treat it", detail: "Add one pain drug if sleep is lost", tone: "good" },
          { label: "No cause: second panel", detail: "Glucose tolerance test, HIV, protein electrophoresis; then skin biopsy" },
        ],
      },
      {
        kind: "ladder",
        heading: "First-line relief",
        steps: [
          { label: "Foot measures and sleep", detail: "Cotton socks, bed cradle, cool water up to 10 minutes" },
          { label: "Correct the deficiency or toxin", detail: "B12, pyridoxine, thiamine; stop alcohol", tone: "good" },
          { label: "One first-line drug for 4 weeks", detail: "Duloxetine 60 mg, amitriptyline 10-75 mg or pregabalin" },
          { label: "Switch or combine classes", detail: "Capsaicin cream if tablets fail" },
          { label: "Pain clinic or neurology", detail: "Opioids are third line", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Three causes that look alike",
        columns: ["Feature", "Small-fibre neuropathy", "Tarsal tunnel", "Erythromelalgia"],
        rows: [
          ["Side", "Both", "Usually one", "Usually both"],
          ["Trigger", "Night", "Standing", "Heat, exercise"],
          ["Sign", "Pinprick loss", "Tinel at ankle", "Red, hot foot"],
          ["Test", "Skin biopsy", "Nerve conduction", "CBC, JAK2"],
          ["Relief", "Pain drug, treat cause", "Footwear, injection", "Cooling, aspirin"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Burning feet** is a symptom; always name the cause.", "It is usually worse at night and starts in both soles.", "**Diabetes** is the leading identifiable cause.", "**Grierson-Gopalan syndrome** is the old name for the nutritional form."] },
        { title: "Causes and risk factors", points: ["Use **DATIVE**: diabetes, alcohol, thyroid and toxins, isoniazid and infection, vitamins, erythromelalgia and entrapment.", "**Metformin and vegetarian diet** both lower B12.", "Drugs: isoniazid, linezolid, metronidazole and chemotherapy.", "**Too much vitamin B6** also causes neuropathy.", "Always look for **leprosy** in India."] },
        { title: "Pathophysiology", points: ["**C fibres** carry burning pain and warmth; damaged ones fire on their own.", "The longest nerves fail first, so symptoms climb from the toes.", "Isoniazid depletes **pyridoxal phosphate**.", "B12 deficiency damages both nerve and dorsal columns."] },
        { title: "Clinical features", points: ["**Both feet**: metabolic or toxic neuropathy.", "**One foot**: tarsal tunnel, S1 root or leprosy.", "**Red, hot attacks** relieved by cold: erythromelalgia.", "**Cold foot, weak pulses**: arterial disease.", "Pain from bedsheets is allodynia, a neuropathic sign."] },
        { title: "Examination", points: ["Small fibres: **pinprick and cold**.", "Large fibres: **128 Hz tuning fork and ankle jerk**.", "The **10 g monofilament** shows ulcer risk, not small-fibre loss.", "**Tinel sign** behind the medial malleolus suggests tarsal tunnel.", "Absent ankle jerk with extensor plantar means **B12 deficiency** until excluded."] },
        { title: "Investigations", points: ["First panel: **CBC, HbA1c, B12, TSH, creatinine, ALT, urine protein**.", "Nerve conduction is **normal in small-fibre neuropathy**.", "Do nerve conduction for weakness, asymmetry or a rapid course.", "**Skin biopsy** confirms small-fibre neuropathy."] },
        { title: "Treatment - first line", points: ["B12 with neuropathy: **1000 microgram IM on alternate days**.", "Isoniazid neuropathy: **pyridoxine 50-100 mg daily** and continue TB treatment.", "Alcohol: stop drinking, improve diet, thiamine 100 mg daily.", "Avoid a very fast fall in HbA1c.", "Never give folic acid alone when B12 is low."] },
        { title: "Treatment - next steps", points: ["Pick **one drug by comorbidity** and try it for 4 weeks.", "Avoid **amitriptyline** in heart block and frail older people.", "Avoid **duloxetine** if eGFR is under 30 or the liver is diseased.", "Never put ice or hot water on numb feet.", "Aspirin helps erythromelalgia linked to **high platelets**."] },
        { title: "Complications and red flags", points: ["Weakness, fast spread or bladder symptoms need same-day referral.", "A hot swollen neuropathic foot may be **acute Charcot foot**.", "**Pain gone may mean nerve gone**; repeat the monofilament test.", "Confusion or eye signs in a drinker: IV **thiamine before glucose**."] },
        { title: "Referral and follow-up", points: ["Review at 4 weeks, then every 3 months.", "Screen type 2 diabetes at diagnosis and **type 1 from 5 years**, then yearly.", "High-risk feet need review every 1-3 months."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Vitamin B12", "1000 microgram IM alternate days", "Until no further gain, then maintenance", "Early low potassium"],
            ["Pyridoxine", "50-100 mg oral daily", "Until settled, then 10-25 mg with isoniazid", "Excess causes neuropathy"],
            ["Thiamine", "100 mg oral daily", "While at risk", "IV before glucose if confused"],
            ["Duloxetine", "30 mg for 1 week, then 60 mg oral daily", "Judge at 4 weeks", "Nausea, low sodium; avoid eGFR under 30"],
            ["Amitriptyline", "10 mg oral at night, up to 75 mg", "Judge at 4 weeks", "Falls, retention; avoid in heart block"],
            ["Pregabalin", "75 mg oral at night, then twice daily", "Judge at 4 weeks", "Sedation, oedema; reduce in CKD"],
          ],
        },
        {
          heading: "Cause and clue",
          columns: ["Cause", "Clue", "Test"],
          rows: [["Diabetes", "Symmetrical, night", "HbA1c"], ["B12 deficiency", "Unsteady, extensor plantar", "B12"], ["Alcohol", "Calf tenderness", "GGT, MCV"], ["Isoniazid", "TB treatment without pyridoxine", "Response to pyridoxine"], ["Tarsal tunnel", "One sole, Tinel sign", "Nerve conduction"], ["Erythromelalgia", "Red, hot, better with cold", "CBC, JAK2"], ["Leprosy", "Patch, thick nerve", "Slit-skin smear"]],
        },
        {
          heading: "Bedside tests",
          columns: ["Test", "Tests what", "Abnormal means"],
          rows: [["Pinprick, cold", "Small fibres", "Small-fibre neuropathy"], ["128 Hz fork, ankle jerk", "Large fibres", "Polyneuropathy"], ["10 g monofilament", "Protective sensation", "Ulcer risk"], ["Tinel at ankle", "Posterior tibial nerve", "Tarsal tunnel"], ["Plantar response", "Spinal cord", "B12 myelopathy or cord lesion"]],
        },
      ],
      remember: [
        "**DATIVE** lists the causes.",
        "**Metformin plus burning feet equals check B12.**",
        "Both feet metabolic, one foot mechanical, red feet erythromelalgia, cold feet arterial.",
        "Normal nerve conduction does not exclude neuropathy.",
        "**Pain gone may mean nerve gone.**",
        "Shoes off before the prescription.",
        "B6 protects with isoniazid, but excess B6 harms.",
      ],
    },
  },
// END symptom-approach-burning-feet
// BEGIN symptom-approach-anaemia-older-adult
  "symptom-approach-anaemia-older-adult": {
    checked: "2026-12",
    updated: [
      "KDIGO 2026: new iron-starting limits in CKD; ESA before HIF-PHI; do not maintain Hb at 11.5 g/dL or above",
      "AABB 2025: liberal transfusion (below 10 g/dL) suggested in acute myocardial infarction",
      "BSG/ACPGBI 2025: clarified the role of FIT in iron deficiency anaemia",
      "LASI-DAD wave 2 (2025): 49.9% of Indians aged 60 and over are anaemic",
    ],
    master: {
      heading: "Anaemia in the older adult on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Hb below 13 g/dL in men, 12 g/dL in women; age is not a cause"],
        ["India", "49.9% of adults aged 60 and over (LASI-DAD wave 2)"],
        ["Causes", "Iron or B12 lack, CKD, inflammation, occult loss, drugs, myelodysplasia, myeloma"],
        ["Mechanism", "High hepcidin, low erythropoietin, poor marrow reserve"],
        ["Presentation", "Falls, confusion, angina, breathlessness, slowing down"],
        ["Panel", "CBC, smear, reticulocytes, ferritin, TSAT, CRP, B12, folate, eGFR, LFT, TSH"],
        ["Iron deficiency", "Ferritin below 30; up to 100 or TSAT below 20% with inflammation"],
        ["Myelodysplasia clue", "High MCV, normal B12, another low count"],
        ["Frailty", "Blood panel for all; invasive tests only if they change care"],
        ["Treatment", "Iron 60 mg daily or alternate days, B12, stop NSAID, ESA in CKD"],
        ["Transfusion", "Below 7; 8 with heart disease; 10 in acute MI; one unit slowly"],
        ["Review", "Hb at 4 weeks; no rise means look again"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Low haemoglobin after 60",
        steps: [
          { label: "Bleeding, angina, heart failure or Hb below 7?", detail: "Admit; one unit at a time", tone: "warn" },
          { label: "Review drugs, diet, bleeding and frailty", detail: "NSAID, aspirin, anticoagulant, metformin" },
          { label: "Send the full panel together", detail: "Before iron, B12 or blood is given" },
          { label: "Ferritin or TSAT low?", detail: "Iron deficiency: look for gut loss", tone: "decision" },
          { label: "eGFR low or CRP high?", detail: "CKD or inflammation; iron lack may coexist", tone: "decision" },
          { label: "MCV high or other counts low?", detail: "B12, alcohol, drugs, then myelodysplasia", tone: "decision" },
          { label: "Treat every cause and check at 4 weeks", detail: "Aim for a rise of 1-2 g/dL", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "How far to investigate iron deficiency",
        root: "Clinical Frailty Scale",
        arms: [
          { label: "1-5: fit to mild frailty", tone: "good", steps: ["Gastroscopy and colonoscopy", "Age alone is no bar"] },
          { label: "6: moderate frailty", tone: "decision", steps: ["CT or CT colonography", "Endoscopy if treatable"] },
          { label: "7-9: severe or terminal", tone: "warn", steps: ["Iron and drug review", "No invasive tests"] },
        ],
      },
      {
        kind: "ladder",
        heading: "Safe transfusion in an older adult",
        steps: [
          { label: "Is it needed?", detail: "Below 7; 8 with heart disease; 10 in acute MI", tone: "decision" },
          { label: "Take samples and weigh", detail: "Ferritin, B12, folate; check for heart failure" },
          { label: "Give one unit over 3-4 hours", detail: "Observe every 30 minutes" },
          { label: "High risk of overload", detail: "Furosemide 20-40 mg IV", tone: "warn" },
          { label: "Reassess before a second unit", detail: "Symptoms and Hb", tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Hb **below 13 g/dL in men, 12 g/dL in women**; age is never the cause.", "**49.9% of Indians aged 60 and over** are anaemic in LASI-DAD wave 2.", "Two or three causes often coexist.", "Even mild anaemia is linked with falls, frailty and death."] },
        { title: "Causes and risk factors", points: ["**Iron loss**: NSAID, aspirin, anticoagulant, ulcer, cancer, angiodysplasia.", "**B12 lack**: vegetarian diet, metformin, atrophic gastritis.", "**CKD and inflammation** lower red cell production.", "**Marrow**: myelodysplasia and myeloma.", "Poor teeth, living alone and depression reduce food intake."] },
        { title: "Pathophysiology", points: ["IL-6 raises **hepcidin**, which traps iron in macrophages.", "CKD lowers **erythropoietin**.", "In **myelodysplasia** cells die inside a full marrow.", "Heyde syndrome links aortic stenosis with bleeding angiodysplasia."] },
        { title: "Clinical features", points: ["Look for **falls, confusion, angina and breathlessness**, not only tiredness.", "Ask about black stool, weight loss and all painkillers.", "Do a **rectal examination** and listen for aortic stenosis.", "Record the **Clinical Frailty Scale** from 2 weeks before the illness."] },
        { title: "Investigations", points: ["Send **one full panel** before giving iron, B12 or blood.", "**Ferritin below 30** proves iron deficiency.", "With inflammation, use **ferritin up to 100 or TSAT below 20%**.", "High MCV with normal B12 and another low count suggests **myelodysplasia**.", "Bone pain, renal failure or high ESR: test for **myeloma**."] },
        { title: "Treatment - first line", points: ["**One iron tablet** (about 60 mg elemental) daily or on alternate days.", "Over age 80, **low doses** worked as well as high doses.", "Give B12 before or with folic acid.", "**Stop NSAIDs** and review aspirin.", "Check Hb at **4 weeks** and expect a rise of 1-2 g/dL."] },
        { title: "Treatment - next steps", points: ["CKD: start iron if **ferritin is below 100 with TSAT below 40%**.", "Or start if ferritin is 100-300 with TSAT below 25%.", "ESA only after iron is corrected; keep Hb **below 11.5 g/dL**.", "Lower-risk myelodysplasia: ESA or **luspatercept**."] },
        { title: "Inpatient / emergency care", points: ["Transfuse below **7 g/dL**; use **8 with heart disease or orthopaedic surgery**.", "Acute myocardial infarction: transfuse below **10 g/dL**.", "Give **one unit over 3-4 hours**, then reassess.", "Breathless with high BP after blood means **overload**: stop, oxygen, furosemide."] },
        { title: "Special groups", points: ["**Frailty scale 1-5**: investigate the gut fully.", "**Scale 7-9**: treat with iron and avoid invasive tests.", "An anticoagulant often uncovers a lesion; still investigate.", "Heart failure with iron deficiency: use **IV iron**."] },
        { title: "Referral and follow-up", points: ["Refer urgently for unexplained iron deficiency, weight loss, mass or two low counts.", "Check Hb monthly until normal, then every 3 months for a year.", "Use **NPHCE** clinics and home visits for housebound patients."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oral iron", "60 mg elemental daily or alternate days", "3 months after Hb is normal", "Constipation; separate from levothyroxine"],
            ["Ferric carboxymaltose", "20 mg/kg IV, maximum 1000 mg", "Repeat after 1 week if needed", "Low phosphate, hypersensitivity"],
            ["Vitamin B12", "1000 microgram IM alternate days", "2 weeks, then maintenance", "Early low potassium"],
            ["Darbepoetin", "0.45 microgram/kg SC weekly", "Adjust monthly", "BP, stroke, clots; Hb below 11.5"],
            ["Luspatercept", "1 mg/kg SC every 3 weeks", "Specialist", "Fatigue, hypertension"],
          ],
        },
        {
          heading: "Pattern and cause",
          columns: ["Cause", "MCV", "Ferritin", "Clue"],
          rows: [["Iron deficiency", "Low", "Below 30", "High RDW"], ["Inflammation", "Normal", "Normal or high", "CRP high, TIBC low"], ["CKD", "Normal", "Varies", "eGFR low"], ["B12 deficiency", "High", "Normal", "Hypersegmented neutrophils"], ["Myelodysplasia", "High", "Normal or high", "Other counts low"]],
        },
        {
          heading: "Transfusion thresholds",
          columns: ["Situation", "Hb threshold"],
          rows: [["Stable inpatient", "Below 7 g/dL"], ["Heart disease or orthopaedic surgery", "Below 8 g/dL"], ["Cardiac surgery", "Below 7.5 g/dL"], ["Acute myocardial infarction", "Below 10 g/dL"], ["Major bleeding", "Do not wait for Hb"]],
        },
      ],
      remember: [
        "**Age is never the cause.**",
        "Find the **second cause** too.",
        "**AGED BLOOD** lists the causes.",
        "**7 for most, 8 for heart and hip, 10 for acute MI.**",
        "Iron deficiency after 60 is gut loss until excluded.",
        "Frailty decides the endoscopy, not the birth date.",
        "High MCV with normal B12: think marrow.",
      ],
    },
  },
// END symptom-approach-anaemia-older-adult
// BEGIN symptom-approach-muscle-cramps
  "symptom-approach-muscle-cramps": {
    checked: "2026-12",
    updated: [
      "JAMA Internal Medicine 2024: vitamin K2 180 microgram daily reduced night cramps in adults 65 and over",
      "Cochrane 2020: magnesium unlikely to help cramps in older adults",
      "PICCLES 2022: pickle juice at onset eased cramps in cirrhosis but did not reduce their number",
    ],
    master: {
      heading: "Muscle cramps on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Sudden painful contraction, hard muscle, relieved by stretching"],
        ["Commonest", "Idiopathic nocturnal calf cramps in older adults"],
        ["Causes", "CRAMPS: cirrhosis, renal dialysis, alcohol, medicines, pregnancy, salts"],
        ["Drugs", "Long-acting beta agonist, diuretic, statin, raloxifene, teriparatide"],
        ["Mechanism", "Motor nerve endings fire fast; low calcium or magnesium lowers the threshold"],
        ["Look-alikes", "Restless legs, claudication, deep vein thrombosis, statin myopathy"],
        ["Tests", "None if typical; otherwise electrolytes, calcium, magnesium, creatinine, TSH, CK"],
        ["Attack", "Straight knee, toes to shin"],
        ["Prevention", "Nightly calf and hamstring stretch; review drugs"],
        ["Drug option", "Vitamin K2 180 microgram daily; not with warfarin"],
        ["Avoid", "Quinine: thrombocytopenia, haemolytic uraemic syndrome, arrhythmia"],
        ["Refer", "Weakness, wasting, fasciculation, cramps outside the legs"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Painful leg cramps: what to do",
        steps: [
          { label: "Does the muscle go hard and ease with stretch?", detail: "No: restless legs, claudication, clot, myopathy", tone: "decision" },
          { label: "Weakness, wasting, twitching or arm cramps?", detail: "Yes: EMG and neurology", tone: "warn" },
          { label: "Review drugs and disease", detail: "Inhaler, diuretic, statin; liver, dialysis, pregnancy" },
          { label: "Atypical or frequent?", detail: "Electrolytes, calcium, magnesium, creatinine, TSH, CK", tone: "decision" },
          { label: "Teach stretching", detail: "Calf and hamstring, every night", tone: "good" },
          { label: "Review at 4-6 weeks", detail: "Cramp diary; consider vitamin K2 if still troublesome" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for night cramps",
        steps: [
          { label: "Explain and reassure", detail: "Teach straight knee, toes to shin" },
          { label: "Nightly stretching", detail: "10-30 seconds, 3 times each leg", tone: "good" },
          { label: "Change the offending drug", detail: "Correct low potassium, calcium or magnesium" },
          { label: "Vitamin K2 180 microgram daily", detail: "8-week trial; not with warfarin" },
          { label: "Never quinine for cramps", detail: "Rare fatal blood and heart reactions", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Cramp, restless legs or claudication",
        columns: ["Feature", "Cramp", "Restless legs", "Claudication"],
        rows: [
          ["When", "Night, sudden", "Evening, at rest", "Walking"],
          ["Feeling", "Severe pain", "Urge to move", "Tight ache"],
          ["Hard muscle", "Yes", "No", "No"],
          ["Relief", "Stretching", "Walking", "Standing still"],
          ["Test", "None if typical", "Ferritin", "Ankle-brachial index"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["A **cramp** is a sudden painful contraction with a hard muscle.", "**Stretching relieves it**; this is the key clue.", "Most are harmless night cramps of the calf in older adults.", "Up to half of pregnant women have them."] },
        { title: "Causes and risk factors", points: ["Use **CRAMPS**: cirrhosis, renal dialysis, alcohol, medicines, pregnancy, salts.", "**Long-acting beta agonists, diuretics and statins** are linked with new cramps.", "Low calcium, magnesium, potassium or sodium.", "Hypothyroidism, diabetes and motor neurone disease."] },
        { title: "Pathophysiology", points: ["The problem starts in the **motor nerve ending**, not the muscle.", "The calf is already short at night because the foot points down.", "Stretch excites **Golgi tendon organs**, which quieten the motor neurone.", "Low calcium or magnesium makes nerves fire on their own."] },
        { title: "Clinical features", points: ["Ask which muscle, how sudden, whether it hardens and what ends it.", "**Tingling around the mouth** suggests low calcium.", "Look for **wasting and fasciculation** with the legs uncovered.", "One swollen painful calf is a **clot** until excluded."] },
        { title: "Differential diagnosis", points: ["**Restless legs**: urge to move, eased by walking.", "**Claudication**: fixed walking distance, weak pulses.", "**Statin myopathy**: proximal ache, weakness, raised CK.", "**Tetany**: carpopedal spasm with tingling."] },
        { title: "Investigations", points: ["**Typical night cramps need no test.**", "Otherwise check electrolytes, calcium, magnesium, creatinine, glucose, TSH and LFT.", "Add **CK** for weakness, tenderness, statin use or dark urine.", "**EMG** for weakness, wasting or cramps outside the legs."] },
        { title: "Treatment - first line", points: ["Attack: **straight knee, toes to shin**.", "**Stretch calves and hamstrings every night.**", "Review the inhaler, diuretic and statin.", "Correct **magnesium first** if potassium stays low."] },
        { title: "Treatment - next steps", points: ["**Never use quinine for cramps**: thrombocytopenia, haemolytic uraemic syndrome and arrhythmia.", "Magnesium is **unlikely to help** older adults with normal levels.", "**Vitamin K2 180 microgram daily** helped in one trial; avoid with warfarin."] },
        { title: "Special groups", points: ["**Pregnancy**: stretch, massage and fluids; Doppler if one-sided swelling.", "**Cirrhosis**: check salts and diuretics; a small sip of pickle juice stops attacks.", "Avoid **baclofen** after encephalopathy.", "**Dialysis**: slow fluid removal, small saline bolus, review dry weight."] },
        { title: "Complications and red flags", points: ["Lost sleep and **night falls** are the main harms.", "Refer for weakness, wasting, twitching, or speech and swallowing trouble.", "Refer if CK is above **10 times** the upper limit or urine is dark.", "Review with a cramp diary at 4-6 weeks."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Vitamin K2", "180 microgram oral daily", "8 weeks in trial", "Not with warfarin"],
            ["Magnesium", "Oral, only if low", "Until corrected", "Diarrhoea; caution in CKD"],
            ["Baclofen (cirrhosis)", "5-10 mg oral up to three times daily", "Start low, taper off", "Sedation; avoid in encephalopathy"],
            ["Calcium gluconate 10%", "10-20 mL IV over 10 minutes", "Tetany only", "ECG monitor; caution with digoxin"],
            ["Quinine", "Do not use", "-", "Low platelets, arrhythmia, death"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Condition", "Clue", "Test"],
          rows: [["Restless legs", "Urge to move", "Ferritin"], ["Claudication", "Fixed distance", "Ankle-brachial index"], ["Deep vein thrombosis", "One swollen calf", "Doppler"], ["Statin myopathy", "Proximal weakness", "CK"], ["Motor neurone disease", "Wasting, twitching", "EMG"]],
        },
        {
          heading: "Evidence in one look",
          columns: ["Treatment", "Finding", "Use"],
          rows: [["Stretching", "May reduce severity", "First for all"], ["Quinine", "Small benefit, serious harm", "No"], ["Magnesium", "Unlikely to help", "If deficient"], ["Vitamin K2", "0.96 against 3.63 a week", "Consider"], ["Pickle juice", "Stops the attack", "Cirrhosis"]],
        },
      ],
      remember: [
        "**CRAMPS** lists the causes.",
        "**Straight knee, toes to shin.**",
        "**Quinine: small gain, rare death.**",
        "Potassium will not correct until magnesium does.",
        "Cramps above the waist: look for nerve or metabolic disease.",
        "Pickle juice stops a cramp; it does not prevent one.",
        "Hard and stretchable is cramp; restless and walkable is restless legs.",
      ],
    },
  },
// END symptom-approach-muscle-cramps
};

export default revision;
