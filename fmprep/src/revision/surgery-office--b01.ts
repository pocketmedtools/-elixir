import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-lactational-mastitis-breast-abscess": {
    checked: "2026-10",
    updated: [
      "ABM Clinical Protocol #36 (2022): mastitis spectrum replaces the 'blocked duct' model; ductal narrowing from oedema.",
      "ABM 2022: ice, NSAIDs and lymphatic drainage advised; deep massage, heat and overpumping discouraged.",
      "ABM 2022: lecithin optional for recurrent ductal narrowing; probiotics not routinely recommended.",
      "Ultrasound-guided needle aspiration confirmed as first-line for lactational abscess (ABM 2022, Bailey and Love 28e 2023).",
    ],
    master: {
      heading: "Lactational mastitis and breast abscess - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Breast inflammation in a nursing mother from milk stasis, often with S. aureus infection; abscess = localised pus"],
        ["Burden", "Mastitis about 10% (2-33%) of breastfeeding women; abscess in 3-11% of mastitis; peak 2-6 weeks postpartum"],
        ["Causes", "Poor latch, missed feeds, abrupt weaning, tight bra, oversupply, nipple cracks; S. aureus including MRSA"],
        ["Pathophysiology", "Stasis, raised intraductal pressure, open paracellular pathways, cytokine inflammation, infection, phlegmon, abscess"],
        ["Spectrum (ABM 2022)", "Ductal narrowing, inflammatory, bacterial, phlegmon, abscess, subacute mastitis, galactocele"],
        ["Clinical", "Red hot tender wedge, upper outer quadrant, fever over 38.3 deg C; abscess = persistent lump, late fluctuation"],
        ["Differentials", "Engorgement, galactocele, inflammatory carcinoma, granulomatous, periductal, tuberculous mastitis"],
        ["Investigations", "Clinical; milk culture if no response in 48 h; ultrasound for abscess; pus culture; biopsy persistent mass"],
        ["OPD treatment", "Continue feeding, ice, ibuprofen; cloxacillin or cephalexin 500 mg 6-hourly 10-14 days; clindamycin if allergic"],
        ["Abscess", "US-guided aspiration every 2-3 days; I&D if over 5 cm, multiloculated, skin necrosis or failed aspiration"],
        ["Admit", "Sepsis, spreading cellulitis, failed oral therapy; IV cloxacillin or cefazolin, vancomycin for MRSA"],
        ["Complications", "Abscess, recurrence, milk fistula, sepsis, missed inflammatory carcinoma"],
        ["Follow-up", "Review 48 h; triple assessment for residual mass at 6 weeks; lactation support via ASHA, MAA programme"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Painful red breast in a lactating mother",
        caption: "From symptom to the right stage of the mastitis spectrum",
        steps: [
          { label: "Painful red breast, fever, 2-6 weeks postpartum", detail: "Check vitals: sepsis needs admission", tone: "neutral" },
          { label: "Bilateral diffuse firm breasts day 3-5?", detail: "Engorgement: frequent feeds, cold packs", tone: "decision" },
          { label: "Unilateral red wedge: mastitis", detail: "Continue feeding, ice, ibuprofen 400 mg 6-8 hourly", tone: "neutral" },
          { label: "Not better in 12-24 h or unwell", detail: "Cloxacillin or cephalexin 500 mg 6-hourly, 10-14 days", tone: "decision" },
          { label: "No response in 48 h or lump persists", detail: "Milk culture and breast ultrasound", tone: "warn" },
          { label: "Collection on ultrasound: abscess", detail: "Aspirate or drain; culture pus", tone: "warn" },
          { label: "Resolves; feeding continues", detail: "Triple assessment if a mass remains", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for the mastitis spectrum",
        steps: [
          { label: "Feed on demand, correct latch, no overpumping", detail: "Ice 10-15 min, lymphatic drainage, supportive bra", tone: "good" },
          { label: "Analgesia", detail: "Ibuprofen 400 mg 6-8 hourly, paracetamol 1 g 6-hourly", tone: "neutral" },
          { label: "Oral anti-staphylococcal antibiotic", detail: "Cloxacillin or cephalexin 500 mg QID 10-14 days; clindamycin 300 mg QID if allergic", tone: "neutral" },
          { label: "Culture-guided change", detail: "MRSA: clindamycin or cotrimoxazole 960 mg BD", tone: "decision" },
          { label: "US-guided needle aspiration", detail: "Repeat every 2-3 days until dry", tone: "warn" },
          { label: "Incision and drainage or catheter drain", detail: "Over 5 cm, multiloculated, skin necrosis, failed aspiration", tone: "warn" },
          { label: "Admission and IV antibiotics", detail: "Cloxacillin 2 g 6-hourly or vancomycin for MRSA sepsis", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Engorgement vs mastitis vs abscess",
        columns: ["Feature", "Engorgement", "Mastitis", "Abscess"],
        rows: [
          ["Timing", "Day 3-5", "2-6 weeks", "After untreated mastitis"],
          ["Side", "Bilateral, diffuse", "Unilateral wedge", "Localised lump"],
          ["Fever", "Low grade or none", "Over 38.3 deg C", "Swinging"],
          ["Key test", "None", "Clinical; culture if no response", "Ultrasound"],
          ["Treatment", "Frequent feeds, cold packs", "Feed, NSAID, cloxacillin", "Aspiration or I&D plus antibiotic"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Lactational mastitis** is breast inflammation in a nursing mother, with or without infection.",
            "It affects about **10%** of breastfeeding women, mostly in the **first 6 weeks**.",
            "A **breast abscess** complicates **3-11%** of mastitis cases.",
            "NFHS-5: early breastfeeding initiation only **41.8%**; poor latch drives nipple cracks and stasis.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Milk stasis** from poor latch, missed feeds, abrupt weaning or a tight bra starts it.",
            "**Oversupply** from overpumping is a major cause of recurrent mastitis.",
            "**Staphylococcus aureus** is the commonest organism; MRSA is rising in hospital cases.",
            "Stopping feeds on the affected side and delayed antibiotics lead to **abscess**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Stasis raises duct pressure and opens **tight junctions**, so milk leaks into tissue.",
            "**Cytokines** cause fever and redness even without bacteria.",
            "Untreated, infection forms a **phlegmon**, then a walled-off pus collection.",
            "Breast septa make abscesses **multiloculated**; deep pus makes fluctuation a late sign.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "ABM 2022 **spectrum**: ductal narrowing, inflammatory mastitis, bacterial mastitis, phlegmon, abscess.",
            "Also **subacute mastitis** (biofilm, chronic burning pain) and **galactocele** (milk cyst).",
            "Abscess sites: **subareolar, intramammary and retromammary**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Red, hot, tender wedge**, usually in the upper outer quadrant.",
            "Fever over **38.3 deg C**, chills and flu-like body ache.",
            "Abscess: a **persistent tender lump** despite 48 hours of antibiotics.",
            "Neglected abscess: thinned, shiny or necrotic skin and a tender axillary node.",
            "Always observe a feed and check the baby's mouth for thrush and tongue-tie.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Mastitis is a **clinical diagnosis**; uncomplicated cases need no tests.",
            "**Milk culture** if no response in 48 hours, recurrent, severe or hospital-acquired.",
            "**Ultrasound** separates phlegmon from abscess and guides aspiration.",
            "Culture every aspirate; **biopsy** any mass that does not settle.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Continue breastfeeding** from both breasts; the milk is safe for a healthy baby.",
            "Use **ice, ibuprofen** and gentle lymphatic drainage; avoid heat, deep massage and overpumping.",
            "Antibiotic if no better in 12-24 hours: **cloxacillin or cephalexin 500 mg 6-hourly**, 10-14 days.",
            "Penicillin allergy: **clindamycin 300 mg 6-hourly**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Abscess: **ultrasound-guided needle aspiration**, repeated every 2-3 days, plus antibiotics.",
            "**Incision and drainage** if over 5 cm, multiloculated, skin necrosis or aspiration fails.",
            "Admit for sepsis: IV cloxacillin or cefazolin; **vancomycin** for MRSA.",
            "After drainage keep feeding; express if the wound is near the areola.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Complications: abscess, recurrence, **milk fistula**, sepsis, early weaning.",
            "Red flags: sepsis, skin necrosis, spreading cellulitis or crepitus.",
            "Inflammation not settling after one course means **biopsy for inflammatory carcinoma**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer the **same day** for abscess, persistent lump or failure of 48 hours of antibiotics.",
            "Review at **48 hours**, then until resolution; triple assessment for any residual mass.",
            "Lactation support through **ASHA and ANM** under the MAA programme.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for mastitis and abscess",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cloxacillin or flucloxacillin", "500 mg oral 6-hourly before food", "10-14 days", "Penicillin allergy; rare cholestasis"],
            ["Cephalexin", "500 mg oral 6-hourly", "10-14 days", "Avoid if penicillin anaphylaxis"],
            ["Amoxicillin-clavulanate", "625 mg oral TDS", "10-14 days", "Diarrhoea; infant loose stools"],
            ["Clindamycin", "300 mg oral 6-hourly", "10-14 days", "C. difficile colitis"],
            ["Cotrimoxazole", "960 mg oral BD", "10-14 days", "Avoid with jaundiced, preterm or G6PD-deficient newborn"],
            ["Vancomycin", "15-20 mg/kg IV 8-12 hourly", "Until afebrile, then oral", "Nephrotoxicity; monitor trough"],
            ["Ibuprofen", "400 mg oral 6-8 hourly", "While painful", "Safe in breastfeeding; avoid in peptic ulcer"],
          ],
        },
        {
          heading: "Aspiration vs incision and drainage",
          columns: ["Feature", "Aspiration", "Incision and drainage"],
          rows: [
            ["Size", "Under 5 cm", "Over 5 cm"],
            ["Loculation", "Unilocular", "Multiloculated"],
            ["Skin", "Healthy", "Thinned or necrotic"],
            ["Anaesthesia", "Local", "General or regional"],
            ["Scar", "Minimal", "Visible"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Engorgement", "Bilateral, day 3-5", "Clinical"],
            ["Galactocele", "Painless milk cyst", "Ultrasound"],
            ["Inflammatory carcinoma", "Peau d'orange, no response", "Core biopsy"],
            ["Granulomatous mastitis", "Mass and sinuses after lactation", "Core biopsy"],
            ["Tuberculous mastitis", "Chronic lump, sinus, nodes", "Biopsy, CBNAAT"],
          ],
        },
      ],
      remember: [
        "**Never stop breastfeeding** in mastitis.",
        "**Staph, upper outer quadrant, first 6 weeks** - the three commonest.",
        "ABM 2022: **ice not heat, NSAID not massage, feed not pump**.",
        "**Fluctuation is late** - use ultrasound early.",
        "Abscess: **aspirate first**; I&D if over 5 cm, loculated or skin necrosis.",
        "No response to one course = **biopsy** to exclude inflammatory carcinoma.",
        "Culture milk if no response in **48 hours** - think MRSA.",
      ],
    },
  },
  "surgery-office-carcinoma-breast": {
    checked: "2026-10",
    updated: [
      "USPSTF 2024: biennial screening mammography from age 40 to 74.",
      "ASCO-SSO 2024: germline BRCA1/2 testing for all newly diagnosed patients aged 65 or younger.",
      "NCCN 2025: trastuzumab deruxtecan for HER2-low and HER2-ultralow metastatic disease (DESTINY-Breast04 and 06).",
      "NCCN 2025: adjuvant abemaciclib or ribociclib (NATALEE, 2024) for high-risk HR-positive early cancer; olaparib for gBRCA.",
      "ESMO 2024: pembrolizumab with neoadjuvant chemotherapy for stage II-III triple-negative cancer (KEYNOTE-522 survival benefit).",
      "POSITIVE trial 2023: endocrine therapy may be paused to attempt pregnancy.",
      "NP-NCD 2023 (renamed from NPCDCS): clinical breast examination every 5 years from 30 at Ayushman Arogya Mandirs.",
    ],
    master: {
      heading: "Carcinoma breast - risk, diagnosis and follow-up in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Malignant tumour of ductal or lobular epithelium; IDC-NST 75-80%, lobular 10-15%"],
        ["Burden", "GLOBOCAN 2022: 2.3 million worldwide; India about 1.9 lakh cases, 1 lakh deaths; 1 in 29 lifetime risk (ICMR-NCRP)"],
        ["Indian pattern", "A decade younger, over half stage III-IV, more triple-negative; 5-year survival about 66%"],
        ["Risk factors", "Age, family history, BRCA1/2, early menarche, late menopause, nulliparity, late first birth, HRT, obesity, alcohol, atypia, chest RT"],
        ["Pathophysiology", "Oestrogen-ER drive, HER2 amplification, BRCA repair defect; lymphatic spread to axilla, blood to bone, lung, liver, brain"],
        ["Clinical", "Hard irregular painless lump, upper outer quadrant; dimpling, peau d'orange, retraction, Paget's, nodes"],
        ["Staging", "AJCC 8th TNM plus prognostic stage; molecular subtypes; NPI = 0.2 x size + grade + node stage"],
        ["Diagnosis", "Triple assessment: clinical, mammogram or ultrasound (BI-RADS), core biopsy with ER, PR, HER2, Ki-67"],
        ["Metastatic work-up", "None routine in asymptomatic I-II; stage III: CT CAP plus bone scan or PET-CT; symptom-directed tests"],
        ["Treatment outline", "MDT: BCS plus RT or mastectomy, SLNB; chemo; trastuzumab 1 year; tamoxifen or AI 5-10 years"],
        ["Chemo counselling", "Plan, alopecia, nausea, neuropathy; febrile neutropenia emergency; fertility, contraception, inactivated vaccines"],
        ["Survivorship", "Risk-based (ASCO 2026): 6-12 monthly in most, 3-6 monthly if high risk; older schedule 3-6 monthly to 3 years; yearly mammogram at first; no markers or routine scans"],
        ["Drug monitoring", "Tamoxifen: bleeding, VTE, no paroxetine; AI: DEXA 1-2 yearly; trastuzumab: LVEF 3-monthly"],
        ["Prevention", "NP-NCD CBE 5-yearly from 30; BRCA: MRI, risk-reducing surgery; tamoxifen, raloxifene or AI for high risk"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From breast lump to staging",
        caption: "What the family physician starts and what the cancer centre completes",
        steps: [
          { label: "Breast lump, nipple or skin change", detail: "History, risk profile, examine both breasts and all node groups", tone: "neutral" },
          { label: "Urgent referral for triple assessment", detail: "Within 2 weeks if suspicious", tone: "warn" },
          { label: "Imaging", detail: "Mammogram plus ultrasound over 35-40; ultrasound first under 35; BI-RADS", tone: "neutral" },
          { label: "Core needle biopsy", detail: "Histology, grade, ER, PR, HER2, Ki-67; FNAC of nodes", tone: "neutral" },
          { label: "Clinical stage I-II and no symptoms?", detail: "Baseline bloods and echo only - no staging scans", tone: "decision" },
          { label: "Stage III, inflammatory or symptoms", detail: "CT chest, abdomen, pelvis plus bone scan, or PET-CT", tone: "warn" },
          { label: "Tumour board plan", detail: "Surgery, chemotherapy, radiotherapy, endocrine and anti-HER2 therapy", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Risk-based prevention and screening ladder",
        steps: [
          { label: "Average risk woman", detail: "Breast awareness; NP-NCD CBE every 5 years from 30; healthy weight, no alcohol, breastfeed", tone: "good" },
          { label: "Opportunistic mammography", detail: "Biennial 40-74 where available (USPSTF 2024)", tone: "neutral" },
          { label: "Raised risk (Gail 5-year 1.67% or more, atypia, LCIS)", detail: "Tamoxifen 20 mg 5 years, low-dose 5 mg 3 years, raloxifene 60 mg or AI", tone: "decision" },
          { label: "Strong family history", detail: "Genetic counselling and testing; Tyrer-Cuzick risk", tone: "decision" },
          { label: "BRCA carrier or lifetime risk 20% or more", detail: "Annual MRI from 25 plus mammogram from 30", tone: "warn" },
          { label: "Risk-reducing surgery", detail: "Bilateral mastectomy; salpingo-oophorectomy at 35-40 (BRCA1) or 40-45 (BRCA2)", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Survivorship care by the family physician",
        root: "Breast cancer survivor after primary treatment",
        arms: [
          { label: "Surveillance", tone: "neutral", steps: ["Risk-based review: 6-12 monthly in most, 3-6 monthly if high risk", "Annual mammogram at first", "No markers or routine scans"] },
          { label: "Drug monitoring", tone: "decision", steps: ["Tamoxifen: bleeding, VTE, avoid paroxetine", "AI: DEXA every 1-2 years, calcium, vitamin D", "Endocrine adherence 5-10 years"] },
          { label: "Late effects", tone: "warn", steps: ["Cardiac: BP, lipids, glucose, echo if high risk", "Lymphoedema: compression, exercise", "Hot flushes: venlafaxine or gabapentin"] },
          { label: "Whole person", tone: "good", steps: ["Depression, fear of recurrence, body image", "Non-hormonal contraception, fertility", "Genetic counselling for family"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Carcinoma breast** is a malignant tumour of breast duct or lobule epithelium.",
            "It is the **commonest cancer in Indian women**: about 1.9 lakh cases a year (GLOBOCAN 2022).",
            "Indian women present **a decade younger**, and over half at stage III-IV.",
            "**Invasive ductal carcinoma (NST)** is 75-80%; lobular is 10-15%.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Age and family history**; one first-degree relative doubles the risk.",
            "**BRCA1** (about 72% lifetime, triple-negative) and **BRCA2** (about 69%, male breast cancer).",
            "Long **oestrogen exposure**: early menarche, late menopause, nulliparity, first birth after 30.",
            "Combined HRT, postmenopausal **obesity**, alcohol, atypia, LCIS and chest radiation before 30.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Oestrogen** drives ER-positive cells, so tamoxifen and aromatase inhibitors work.",
            "**HER2 amplification** (15-20%) is aggressive but targeted by trastuzumab.",
            "Lymphatic spread to **axillary nodes** first; blood spread to **bone**, lung, liver and brain.",
            "Dimpling from **Cooper's ligaments**; peau d'orange from blocked **subdermal lymphatics**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**AJCC 8th TNM**: T1 up to 2 cm, T2 2-5 cm, T3 over 5 cm, T4 chest wall or skin.",
            "**N3** means infraclavicular, supraclavicular, or internal mammary plus axillary nodes.",
            "Molecular: **luminal A, luminal B, HER2-enriched, triple-negative**; HER2-low is now treatable.",
            "**NPI** = 0.2 x size (cm) + grade + nodal stage.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Hard, irregular, painless lump**, often in the upper outer quadrant.",
            "Nipple retraction, bloody discharge, skin dimpling, **peau d'orange** and axillary nodes.",
            "**Paget's disease** starts on the nipple; eczema starts on the areola and is bilateral.",
            "**Inflammatory carcinoma** mimics mastitis; biopsy if antibiotics fail.",
            "Ask about bone pain, cough, jaundice and headache for metastasis.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Triple assessment**: examination, mammogram or ultrasound, and core needle biopsy.",
            "**Core biopsy** gives histology, grade and ER, PR, HER2 status before treatment.",
            "No staging scans in **asymptomatic stage I-II**; baseline bloods and echo only.",
            "**Stage III**: CT chest, abdomen and pelvis plus bone scan, or PET-CT.",
            "Offer **germline testing** to all patients aged 65 or younger (ASCO-SSO 2024).",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Decided by a **tumour board**; family physician refers early and counsels.",
            "**Breast conservation plus radiotherapy** equals mastectomy for survival in suitable tumours.",
            "ER-positive: **tamoxifen 20 mg** or an **aromatase inhibitor** for 5-10 years.",
            "HER2-positive: **trastuzumab for 1 year** with chemotherapy.",
            "Before chemo: explain alopecia, nausea, neuropathy, fertility, contraception and vaccines.",
            "**Fever 38.3 once or 38 for an hour** on chemo means same-day hospital.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: biopsy and surgery are safe; chemo after the first trimester; no tamoxifen or trastuzumab.",
            "**BRCA carriers**: annual MRI from 25, risk-reducing mastectomy and salpingo-oophorectomy.",
            "**Men**: subareolar lump in an older man; test for BRCA2.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Risk-based review (ASCO 2026)**: 6-12 monthly in most, 3-6 monthly if high risk.",
            "Older schedule: 3-6 monthly for 3 years, 6-12 monthly to 5, then yearly.",
            "**Annual mammography**; no routine tumour markers, CT or bone scans when well.",
            "Tamoxifen: ask about **vaginal bleeding** and VTE; avoid paroxetine and fluoxetine.",
            "Aromatase inhibitor: **DEXA every 1-2 years**, calcium and vitamin D.",
            "Manage hot flushes, lymphoedema, cardiac risk, mood and fear of recurrence.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**USPSTF 2024**: biennial mammography from 40 to 74.",
            "**NP-NCD 2023**: clinical breast examination every 5 years from 30 by trained health workers.",
            "Adjuvant **ribociclib or abemaciclib** for high-risk HR-positive early cancer.",
            "**Trastuzumab deruxtecan** for HER2-low metastatic disease; pembrolizumab for early triple-negative.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in breast cancer care",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tamoxifen", "20 mg oral daily", "5-10 years", "Endometrial cancer, VTE, hot flushes; avoid paroxetine"],
            ["Letrozole", "2.5 mg oral daily", "5-10 years", "Arthralgia, osteoporosis; postmenopausal only"],
            ["Anastrozole", "1 mg oral daily", "5-10 years", "Bone loss, joint pain, vaginal dryness"],
            ["Raloxifene", "60 mg oral daily", "5 years (prevention)", "VTE, leg cramps; no endometrial risk"],
            ["Trastuzumab", "8 then 6 mg/kg IV 3-weekly", "1 year", "Cardiomyopathy; LVEF every 3 months"],
            ["Zoledronic acid", "4 mg IV 6-monthly", "3 years adjuvant", "Jaw osteonecrosis, hypocalcaemia"],
            ["Venlafaxine", "37.5-75 mg oral daily", "As needed", "Nausea, BP rise; safe with tamoxifen"],
          ],
        },
        {
          heading: "AJCC 8th stage groups",
          columns: ["Stage", "TNM"],
          rows: [
            ["I", "T1 N0"],
            ["IIA", "T0-1 N1 or T2 N0"],
            ["IIB", "T2 N1 or T3 N0"],
            ["IIIA", "T0-2 N2 or T3 N1-2"],
            ["IIIB", "T4 N0-2"],
            ["IIIC", "Any T N3"],
            ["IV", "Any M1"],
          ],
        },
        {
          heading: "Differential diagnosis of a breast lump",
          columns: ["Condition", "Age", "Clue"],
          rows: [
            ["Carcinoma", "Over 35", "Hard, irregular, fixed, nodes"],
            ["Fibroadenoma", "15-35", "Smooth, very mobile"],
            ["Cyst", "35-50", "Fluctuant, anechoic on ultrasound"],
            ["Fat necrosis", "Any, after trauma", "Hard, may tether skin"],
            ["Phyllodes", "40-50", "Large, fast-growing"],
          ],
        },
      ],
      remember: [
        "**BRCA1 = triple-negative and ovary; BRCA2 = ER-positive, men, prostate, pancreas**.",
        "**Dimpling = Cooper's; peau d'orange = lymphatics; retraction = duct fibrosis**.",
        "**Core biopsy beats FNAC**: grade and receptors before treatment.",
        "**No scans in well stage I-II**; CT plus bone scan or PET-CT from stage III.",
        "Follow-up is **risk-based**, plus yearly mammogram at first; no tumour markers.",
        "Tamoxifen: **no paroxetine**; AI: **DEXA**.",
        "**Fever on chemo** = febrile neutropenia; antibiotics within 1 hour.",
        "NP-NCD: **CBE every 5 years from 30**.",
      ],
    },
  },
};

export default revision;
