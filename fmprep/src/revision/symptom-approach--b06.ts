import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-fever-prolonged": {
    checked: "2026-10",
    updated: [
      "Duke-ISCVID 2023 criteria for infective endocarditis (PET-CT and cardiac CT added as imaging criteria).",
      "INTREST trial, NEJM 2025: IV doxycycline plus azithromycin for severe scrub typhus.",
      "WHO Malaria Guidelines 2024: ACT allowed in first trimester; primaquine 0.25 mg/kg versus NCVBDC 0.75 mg/kg noted.",
      "NTEP 2024: upfront NAAT for all presumptive TB including fever over 2 weeks; Ni-kshay Poshan Yojana Rs 1000 per month.",
      "WHO arboviral disease clinical management guideline 2025: paracetamol, avoid NSAIDs, warning signs.",
      "ACR/EULAR 2022 GCA classification criteria (age 50 or more, ultrasound halo and PET-CT weighted).",
      "Harrison 22e (2025): Durack-Street categories retained; FDG PET-CT early in classic PUO after negative CT.",
    ],
    master: {
      heading: "Prolonged fever in primary care - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Fever 38.0 C or more beyond 7 days without diagnosis; PUO is over 38.3 C, over 3 weeks, undiagnosed after 3 OPD visits, 3 inpatient days or 1 week work-up"],
        ["Classification", "Acute up to 7 days, prolonged 7 days to 3 weeks, PUO over 3 weeks; Durack-Street: classic, nosocomial, neutropenic, HIV"],
        ["Indian burden", "Infection 40-60% (TB, enteric, scrub typhus, malaria, abscess, brucella, kala-azar), NIID 10-25%, neoplasm 10-20%, undiagnosed 10-20%"],
        ["Pathophysiology", "PAMPs on TLRs release IL-1, IL-6, TNF; OVLT COX-2 makes PGE2; EP3 raises set point; hyperthermia has normal set point"],
        ["Fever patterns", "Continuous, remittent, intermittent, step-ladder (enteric), Pel-Ebstein (Hodgkin), double quotidian (kala-azar), quotidian with rash (Still)"],
        ["History", "Confirm with thermometer and chart; timeline, rigors, sweats, weight loss, every drug with days, exposures, past illness"],
        ["Examination", "Pulse-temperature relation, eschar, rash, nodes, thyroid, teeth, spleen and liver, murmur, fundus, spine, temporal arteries, rectal"],
        ["First-line panel", "CBC with smear, ESR, CRP, malaria smear and RDT, LFT, RFT, urine and culture, 2-3 blood cultures, chest X-ray, USG, HIV, HBsAg, HCV"],
        ["Targeted tests", "NAAT, scrub IgM after day 5, Brucella SAT 1:160, rK39, TSH, ANA, ferritin, echocardiography"],
        ["PUO work-up", "Contrast CT, bone marrow with culture, node or liver biopsy, temporal artery US or biopsy, FDG PET-CT"],
        ["OPD management", "Paracetamol 500 mg-1 g 6-hourly when needed (max 4 g); fluids; fever diary; no blind antibiotics or steroids if stable"],
        ["Specific treatment", "Enteric: azithromycin 7 days or ceftriaxone; scrub: doxycycline 7 days; malaria per NCVBDC; TB per NTEP; kala-azar L-AmB 10 mg/kg once"],
        ["Admit / refer", "Sepsis, altered sensorium, bleeding, pancytopenia, new murmur, jaundice with oliguria, neutropenia, fever over 3 weeks undiagnosed"],
        ["Prognosis", "Most diagnosed with simple tests; undiagnosed PUO after full work-up has low mortality (about 3% at 5 years)"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Stepwise evaluation of prolonged fever",
        caption: "Confirm, chart, re-examine, test before treating.",
        steps: [
          { label: "Fever over 7 days", detail: "Check red flags first: sepsis, sensorium, bleeding, neutropenia", tone: "decision" },
          { label: "Confirm the fever", detail: "Thermometer at fixed times; 4-hourly chart off antipyretics" },
          { label: "Repeat history", detail: "Drugs with days, exposures, weight loss, night sweats, rigors" },
          { label: "Repeat full examination", detail: "Eschar, nodes, spleen, murmur, fundus, spine, temporal arteries" },
          { label: "First-line panel together", detail: "CBC smear, ESR, CRP, malaria, LFT, RFT, urine, 2-3 blood cultures, CXR, USG, HIV" },
          { label: "Targeted tests by clue", detail: "NAAT, scrub IgM, Brucella SAT, rK39, echo, TSH, ANA, ferritin", tone: "decision" },
          { label: "Over 3 weeks: classic PUO", detail: "Refer for CT, marrow, biopsy, PET-CT", tone: "warn" },
          { label: "Treat the cause or watch", detail: "Specific therapy; watchful waiting if stable and undiagnosed", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder in prolonged fever",
        steps: [
          { label: "Symptom care", detail: "Paracetamol 500 mg-1 g 6-hourly when needed, max 4 g; fluids 2.5-3 L", tone: "neutral" },
          { label: "Withhold blind antibiotics and steroids", detail: "Until cultures and panel are sent, if stable", tone: "warn" },
          { label: "Specific oral treatment", detail: "Azithromycin 20 mg/kg/day 7 days (enteric); doxycycline 100 mg BD 7 days (scrub)" },
          { label: "Programme regimens", detail: "NTEP 2HRZE/4HRE; NCVBDC ACT or chloroquine plus primaquine" },
          { label: "Admit and IV therapy", detail: "Ceftriaxone 2 g OD; IV doxycycline plus azithromycin in severe scrub" },
          { label: "Sepsis bundle", detail: "Antibiotics within 1 h, 30 mL/kg crystalloid, MAP 65 mmHg or more", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Fever versus hyperthermia",
        columns: ["Feature", "Fever", "Hyperthermia"],
        rows: [
          ["Set point", "Raised by PGE2", "Normal"],
          ["Mechanism", "Cytokines, COX-2", "Heat gain exceeds loss"],
          ["Examples", "Infection, Still, lymphoma", "Heat stroke, NMS, thyroid storm"],
          ["Antipyretics", "Work", "Do not work"],
          ["Treatment", "Treat cause, paracetamol", "Active cooling, stop drug"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Prolonged fever** is fever of 38.0 C or more lasting beyond 7 days without a diagnosis.",
            "**Classic PUO**: over 38.3 C, over 3 weeks, undiagnosed after 3 OPD visits or 3 inpatient days.",
            "**Durack-Street** groups: classic, nosocomial, neutropenic and HIV-associated.",
            "Fever over **2 weeks** is presumptive TB under NTEP and needs NAAT.",
            "In India **infection causes 40-60%**, led by TB, enteric fever, scrub typhus, malaria and abscess.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Infection**: TB, enteric, scrub typhus, malaria, brucellosis, kala-azar, liver abscess, endocarditis, UTI, HIV.",
            "**Neoplasm**: lymphoma, leukaemia, renal cell and hepatocellular carcinoma.",
            "**NIID**: adult-onset Still disease, SLE, giant cell arteritis, vasculitis.",
            "**Miscellaneous**: drug fever, thyroiditis, DVT, HLH and factitious fever.",
            "**Partial self-medication** with antibiotics is why many Indian fevers become prolonged.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Cytokines **IL-1, IL-6 and TNF** act on the OVLT to make PGE2 via COX-2.",
            "PGE2 on **EP3 receptors** raises the hypothalamic set point; shivering then sweating follow.",
            "**Hyperthermia** has a normal set point, so antipyretics fail and cooling works.",
            "**Relative bradycardia**: pulse rises less than 8-10 per 1 C; typhoid, rickettsia, drug fever.",
            "Very high **ferritin** reflects macrophage activation in Still disease and HLH.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Confirm** the fever with a thermometer and a 4-hourly chart off antipyretics.",
            "Take every **drug with dose and days**, including steroid injections and powders.",
            "Ask **exposures**: fields, flood water, raw milk, animals, travel, TB contact, sexual risk.",
            "Know patterns: **step-ladder** enteric, **Pel-Ebstein** Hodgkin, **double quotidian** kala-azar, salmon-rash spikes Still.",
            "Elderly may show only **confusion, falls or anorexia**; treat 37.8 C as fever.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Undress and search for an **eschar**: axilla, groin, under breasts, waist band, behind ear.",
            "Look for **splinter haemorrhages, Osler nodes, Roth spots** and a new murmur.",
            "Feel all **lymph nodes**, the thyroid, liver and spleen; massive spleen suggests kala-azar.",
            "Check **temporal arteries** over age 50, the spine, joints, teeth and sinuses.",
            "**Repeat the examination** each visit, because new signs appear over time.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Send the **first-line panel together**: CBC with smear, ESR, CRP, malaria, LFT, RFT, urine.",
            "Take **2-3 blood cultures before antibiotics**; enteric yield is 60-80% in week one.",
            "**Widal** alone is unreliable; a four-fold rise in paired sera is needed.",
            "Targeted: **NAAT**, scrub IgM after day 5, Brucella SAT, rK39, echo, ferritin, ANA.",
            "PUO work-up: **contrast CT, bone marrow, biopsy, PET-CT**; tissue is the issue.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Paracetamol** 500 mg-1 g 6-hourly when needed, maximum 4 g a day.",
            "Avoid **NSAIDs** until dengue is excluded; give fluids and keep a fever diary.",
            "**No blind antibiotics or steroids** in a stable patient before cultures are sent.",
            "Enteric fever: **azithromycin** 20 mg/kg/day for 7 days; avoid fluoroquinolones.",
            "Scrub typhus: **doxycycline** 100 mg twice daily for 7 days; azithromycin in pregnancy.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **sepsis, altered sensorium, bleeding, pancytopenia**, new murmur or neutropenia.",
            "Sepsis: **antibiotics within 1 hour**, 30 mL/kg crystalloid, MAP 65 mmHg or more.",
            "Severe enteric fever: **ceftriaxone 2 g IV daily** for 10-14 days.",
            "Severe scrub typhus: **IV doxycycline plus azithromycin** per INTREST 2025.",
            "Kala-azar: **liposomal amphotericin B 10 mg/kg** as a single infusion.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: avoid doxycycline and fluoroquinolones; use azithromycin or ceftriaxone.",
            "**Diabetes**: think melioidosis, TB and abscesses.",
            "**HIV**: disseminated TB, MAC, cryptococcus; check CD4, LF-LAM and CrAg.",
            "**Neutropenia**: 38.3 C once or 38.0 C for 1 h needs antipseudomonal cover within 1 hour.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review every **48-72 hours** while febrile, with full re-examination.",
            "Refer when fever passes **3 weeks** undiagnosed or tissue diagnosis is needed.",
            "Send a **referral summary** with fever chart, all drugs given and dated results.",
            "Undiagnosed but stable after full work-up: **watchful waiting** with a fever diary.",
            "Notify TB on **Ni-kshay** and report clusters through IDSP.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for the common treatable causes",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg-1 g oral 6-hourly when needed; child 15 mg/kg", "Symptomatic; max 4 g/day", "Liver toxicity in overdose; masks fever pattern"],
            ["Azithromycin (enteric)", "20 mg/kg/day oral, max 1 g", "7 days", "GI upset, QT prolongation"],
            ["Ceftriaxone (severe enteric)", "2 g IV once daily; child 75-100 mg/kg/day", "10-14 days", "Biliary sludge, allergy"],
            ["Doxycycline (scrub typhus)", "100 mg oral or IV twice daily", "7 days", "Oesophagitis, photosensitivity; avoid in pregnancy"],
            ["Azithromycin (scrub, pregnancy)", "500 mg oral once daily; child 10 mg/kg", "5 days", "Safe in pregnancy"],
            ["Chloroquine plus primaquine (vivax)", "CQ 25 mg/kg over 3 days; PQ 0.25 mg/kg daily", "3 days; PQ 14 days", "G6PD haemolysis; no PQ in pregnancy"],
            ["Liposomal amphotericin B (kala-azar)", "10 mg/kg IV", "Single dose", "Infusion reaction, hypokalaemia"],
            ["Doxycycline plus gentamicin (brucella)", "100 mg BD oral; gentamicin 5 mg/kg daily", "6 weeks; gentamicin 7 days", "Oto- and nephrotoxicity"],
          ],
        },
        {
          heading: "Differential diagnosis at a glance",
          columns: ["Cause", "Clue", "Key test"],
          rows: [
            ["Enteric fever", "Step-ladder fever, relative bradycardia, leucopenia", "Blood culture week 1"],
            ["Tuberculosis", "Evening fever, sweats, weight loss, cough", "NAAT, chest X-ray, FNAC"],
            ["Scrub typhus", "Field work, eschar, nodes", "IgM ELISA after day 5"],
            ["Brucellosis", "Raw milk, sweats, back pain", "Brucella SAT 1:160, culture"],
            ["Kala-azar", "Massive spleen, pancytopenia, dark skin", "rK39"],
            ["Liver abscess", "RUQ pain, tender liver", "Ultrasound abdomen"],
            ["Endocarditis", "Murmur, embolic signs", "3 blood cultures, echo"],
            ["Still disease", "Quotidian spikes, salmon rash, arthritis", "Ferritin over 3000"],
          ],
        },
        {
          heading: "Classification by duration",
          columns: ["Category", "Duration", "Main focus"],
          rows: [
            ["Acute fever", "Up to 7 days", "Day of illness, RDT, NS1, warning signs"],
            ["Prolonged fever", "Over 7 days to 3 weeks", "Chart, re-examine, first-line panel"],
            ["Classic PUO", "Over 3 weeks, failed work-up", "CT, marrow, biopsy, PET-CT"],
            ["Neutropenic", "Neutrophils under 500, 3 days", "Empirical cover within 1 hour"],
          ],
        },
      ],
      remember: [
        "**Chart before you treat**: the fever chart is the cheapest test.",
        "**Blood culture beats Widal** in the first week of enteric fever.",
        "**Undress to find the eschar** before calling a fever undiagnosed.",
        "**Fever over 2 weeks equals presumptive TB**: send NAAT.",
        "**No steroids without a diagnosis**: they hide TB, lymphoma and Still disease.",
        "**Tissue is the issue** in PUO: biopsy the most abnormal site.",
        "**Big spleen in Bihar with fever** is kala-azar until rK39 says otherwise.",
      ],
    },
  },
};

export default revision;
