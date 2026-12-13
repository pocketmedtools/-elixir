import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-joint-pain-approach": {
    checked: "2026-10",
    updated: [
      "RA: methotrexate first, short glucocorticoid bridge under 3 months, JAK inhibitor caution after ORAL Surveillance (EULAR 2022)",
      "CPPD classification criteria with crowned dens and crystal-proven entry (ACR/EULAR 2023)",
      "OA: clinical diagnosis without imaging over 45; no routine paracetamol, weak opioids or glucosamine (NICE NG226 2022)",
      "Gout: treat-to-target urate under 6 mg/dL, low-dose allopurinol start, HLA-B*58:01 testing in high-risk groups (ACR 2020, still current)",
      "axSpA: NSAID then TNF, IL-17 or JAK inhibitor (ASAS-EULAR 2022)",
      "PsA: domain-based bDMARD choice (EULAR 2023, published 2024)",
    ],
    master: {
      heading: "Approach to joint pain - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Arthralgia = pain only; arthritis = pain plus synovitis (swelling, warmth, effusion)"],
        ["Count and time", "Mono 1, oligo 2-4, poly 5 or more; acute under 6 weeks, chronic over 6 weeks"],
        ["Epidemiology", "OA 595 million worldwide; India knee OA about 28.7%, RA 0.3-0.7% (COPCORD); post-chikungunya arthritis"],
        ["Three questions", "Articular or periarticular? Inflammatory or mechanical? Which joints and what pattern?"],
        ["Inflammatory", "Stiffness over 1 hour, better with use, soft swelling, raised ESR/CRP"],
        ["Mechanical", "Stiffness under 30 minutes, worse with use, bony swelling, normal ESR/CRP"],
        ["Patterns", "Symmetric small = RA, viral; asymmetric lower limb + enthesitis = SpA; DIP = OA, PsA; first MTP = gout; migratory = rheumatic fever"],
        ["Key test", "Aspirate the hot joint: cell count, Gram stain, culture, polarised microscopy"],
        ["Fluid cut-offs", "Under 2,000 non-inflammatory; 2,000-50,000 inflammatory; over 50,000 septic"],
        ["Crystals", "Urate = needles, strongly negative; CPP = rhomboids, weakly positive"],
        ["Gout treatment", "Colchicine 1 mg + 0.5 mg, naproxen or prednisolone 30-35 mg x 5 days; allopurinol to urate under 6"],
        ["RA treatment", "Early referral; methotrexate 15 mg to 25 mg weekly + folic acid; treat to target"],
        ["Septic arthritis", "Blood cultures, IV cloxacillin or cefazolin, drainage, 4-6 weeks total"],
        ["Updates", "EULAR 2022 RA, ACR/EULAR 2023 CPPD, NICE NG226 2022, ASAS-EULAR 2022"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Joint pain - OPD diagnostic flow",
        steps: [
          { label: "Articular or periarticular?", detail: "True joint: pain on active and passive movement in all planes", tone: "decision" },
          { label: "Red flags?", detail: "Fever with hot joint, prosthesis, child not weight-bearing, vasculitis features", tone: "warn" },
          { label: "Inflammatory or mechanical?", detail: "Stiffness over 1 hour, soft swelling, raised ESR/CRP = inflammatory", tone: "decision" },
          { label: "Count the joints", detail: "Mono 1, oligo 2-4, poly 5 or more; symmetric or asymmetric" },
          { label: "Monoarthritis: aspirate", detail: "Cell count, Gram, culture, crystals; blood cultures if febrile" },
          { label: "Polyarthritis: targeted tests", detail: "ESR, CRP, RF, anti-CCP; chikungunya or dengue serology in fever season" },
          { label: "Diagnosis and treat or refer", detail: "Early inflammatory arthritis to rheumatology within weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Gout - from flare to treat-to-target",
        steps: [
          { label: "Treat the flare within 24 hours", detail: "Colchicine 1 mg then 0.5 mg, or naproxen 500 mg BD, or prednisolone 30-35 mg x 5 days" },
          { label: "Lifestyle and drug review", detail: "Cut alcohol and sugary drinks; switch thiazide to losartan if possible" },
          { label: "Indication for ULT?", detail: "2 or more flares a year, tophi, erosions, CKD 3+, stones", tone: "decision" },
          { label: "Allopurinol low and slow", detail: "100 mg (50 mg in CKD 4+), up 100 mg every 2-4 weeks" },
          { label: "Prophylaxis", detail: "Colchicine 0.5 mg daily for 3-6 months" },
          { label: "Target urate under 6 mg/dL", detail: "Under 5 mg/dL with tophi; then lifelong ULT", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Inflammatory versus mechanical joint pain",
        columns: ["Feature", "Inflammatory", "Mechanical"],
        rows: [
          ["Morning stiffness", "Over 60 minutes", "Under 30 minutes"],
          ["Activity", "Improves", "Worsens"],
          ["Swelling", "Soft, warm", "Bony, cool"],
          ["ESR / CRP", "Raised", "Normal"],
          ["Fluid WBC", "2,000-50,000", "Under 2,000"],
          ["Examples", "RA, SpA, gout, SLE", "OA, AVN, meniscal tear"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Arthritis** means pain plus synovitis; **arthralgia** means pain alone.",
            "**Mono** is 1 joint, **oligo** 2-4, **poly** 5 or more.",
            "**Acute** under 6 weeks; **chronic** over 6 weeks.",
            "India: knee **OA** about 28.7%; **RA** 0.3-0.7% in COPCORD surveys.",
            "**Post-chikungunya arthritis** persists beyond 3 months in a quarter or more.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Acute mono: **sepsis, crystals, trauma**; chronic mono: OA, **TB**, PVNS.",
            "Acute poly: **viral** (chikungunya, parvovirus), rheumatic fever, gonococcal.",
            "Chronic poly: **RA**, SLE, PsA, post-chikungunya, polyarticular gout.",
            "Gout risk: **diuretics**, alcohol, obesity, CKD, pyrazinamide.",
            "Septic risk: **RA, diabetes**, prosthesis, age over 80, recent injection.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Cytokines** (TNF, IL-1, IL-6) cause rest pain and long morning stiffness.",
            "**OA** pain is mechanical: cartilage loss and subchondral bone stress.",
            "Urate crystallises above **6.8 mg/dL** and triggers the NLRP3 inflammasome.",
            "Bacteria destroy cartilage within **24-48 hours** in septic arthritis.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Time **morning stiffness**: over 1 hour inflammatory, under 30 minutes mechanical.",
            "**Podagra**: first MTP, peaks in 12-24 hours, wakes at night.",
            "Ask for **diarrhoea or urethritis** 1-4 weeks before: reactive arthritis.",
            "Ask for **sore throat** 2-3 weeks before: rheumatic fever.",
            "Look for **nail pitting**, dactylitis, tophi, Heberden and Bouchard nodes.",
            "RA deformities: **swan-neck**, boutonniere, ulnar deviation, Z-thumb.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Aspirate** every acute hot monoarthritis before antibiotics.",
            "Fluid WBC over **50,000** suggests sepsis; 2,000-50,000 inflammatory.",
            "**Urate** can be normal in up to 40% of acute flares.",
            "**Anti-CCP** specificity about 95%; RF only about 80%.",
            "X-ray: OA **osteophytes**; RA marginal erosions; gout punched-out erosions.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "OA: **exercise, weight loss**, topical NSAID; avoid routine paracetamol (NICE 2022).",
            "Gout flare: **colchicine 1 mg then 0.5 mg**, or naproxen, or prednisolone 30-35 mg.",
            "Chikungunya: **paracetamol**; no NSAIDs until dengue excluded.",
            "RA: **methotrexate** 15 mg weekly rising to 25 mg, with folic acid.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Allopurinol** 100 mg, raise 100 mg every 2-4 weeks to urate under 6 mg/dL.",
            "Give **colchicine prophylaxis** for 3-6 months when starting allopurinol.",
            "RA **treat-to-target**: change therapy if no response at 3 months.",
            "**JAK inhibitors** cautious over 65 or smokers (EULAR 2022).",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Septic joint: **cloxacillin 2 g IV 6-hourly** or cefazolin; vancomycin if MRSA.",
            "**Ceftriaxone 2 g IV daily** for gonococcal arthritis.",
            "Drain by **aspiration or washout**; hip needs surgery, especially in children.",
            "Total antibiotic course usually **4-6 weeks**, 2 weeks IV first.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Child with febrile painful hip: **Kocher criteria**; septic until proved otherwise.",
            "Pregnancy: **stop methotrexate**; HCQ, sulfasalazine, azathioprine are safe.",
            "CKD: avoid NSAIDs; **reduce colchicine**; allopurinol starts at 50 mg.",
            "Elderly: think **CPPD and PMR**; septic arthritis may lack fever.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Same day: **septic joint**, febrile child, vasculitis, giant cell arteritis.",
            "Early **inflammatory arthritis** to a rheumatologist within 3 weeks.",
            "Methotrexate bloods every **2-4 weeks** for 3 months, then every 8-12 weeks.",
            "HCQ: annual **eye screen** after 5 years; dose 5 mg/kg or less.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for joint pain",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Colchicine", "1 mg then 0.5 mg after 1 hour; prophylaxis 0.5 mg daily", "Flare 1 day; prophylaxis 3-6 months", "Diarrhoea; CKD and clarithromycin toxicity"],
            ["Naproxen", "500 mg orally twice daily", "5-7 days for a flare", "GI bleed, AKI, raised BP"],
            ["Prednisolone", "30-35 mg orally daily", "5 days for gout", "Hyperglycaemia, BP"],
            ["Allopurinol", "100 mg daily, up 100 mg every 2-4 weeks", "Lifelong at urate under 6", "SJS, DRESS (HLA-B*58:01)"],
            ["Methotrexate", "15 mg weekly, rising to 25 mg weekly", "Long term with folic acid 5 mg weekly", "Cytopenia, liver, lung; teratogenic"],
            ["Hydroxychloroquine", "200-400 mg daily", "Long term", "Retinopathy, QT prolongation"],
            ["Cloxacillin", "2 g IV 6-hourly", "4-6 weeks total", "Allergy; add vancomycin if MRSA"],
          ],
        },
        {
          heading: "Synovial fluid at a glance",
          columns: ["Type", "WBC per microL", "Neutrophils", "Examples"],
          rows: [
            ["Normal", "Under 200", "Under 25%", "-"],
            ["Non-inflammatory", "200-2,000", "Under 25%", "OA, trauma"],
            ["Inflammatory", "2,000-50,000", "Over 50%", "RA, gout, CPPD, SpA"],
            ["Septic", "Over 50,000", "Over 90%", "Staphylococcus, gonococcus"],
          ],
        },
        {
          heading: "Pattern and likely cause",
          columns: ["Pattern", "Likely cause", "Clue"],
          rows: [
            ["Acute hot monoarthritis", "Septic, gout, CPPD", "Aspirate"],
            ["Symmetric small-joint poly", "RA, viral, SLE", "Anti-CCP, IgM serology"],
            ["Asymmetric lower-limb oligo", "Reactive, PsA, SpA", "Enthesitis, back pain"],
            ["DIP joints", "OA, PsA", "Heberden nodes, nail pitting"],
            ["Migratory large joints", "Rheumatic fever, gonococcal", "ASO, pustules"],
          ],
        },
      ],
      remember: [
        "**Sepsis, Crystals, Trauma** - the three causes of acute monoarthritis.",
        "**Negative Needles, Positive Rhomboids** - gout versus CPPD crystals.",
        "A hot joint is **septic until aspirated**.",
        "RA spares the **DIP**; OA and PsA involve it.",
        "**Urate normal in a flare** does not exclude gout.",
        "Jones 2015: in India, **monoarthritis or polyarthralgia** is a major criterion.",
        "Chikungunya: **paracetamol only** until dengue is excluded.",
      ],
    },
  },
  "symptom-approach-leg-swelling": {
    checked: "2026-10",
    updated: [
      "Wells-guided DVT pathway with age-adjusted D-dimer, DOAC first line, no routine cancer screen (NICE NG158, updated 2023)",
      "Selective, not routine, thrombophilia testing (ASH 2023)",
      "DOAC or LMWH for cancer-associated VTE; prophylaxis for Khorana 2 or more (ASCO 2023)",
      "Early ambulation, no routine stockings, selective catheter-directed therapy (ESVS 2021)",
      "Lymphoedema staging and complete decongestive therapy (ISL 2023 consensus)",
      "Triple-drug IDA mass drug administration and LF elimination target 2027 (NCVBDC 2024)",
    ],
    master: {
      heading: "Unilateral leg swelling - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Opening line", "Unilateral = local cause; bilateral = systemic cause; exclude DVT first"],
        ["Epidemiology", "VTE 1-2 per 1,000 a year; India 40% of global filariasis; 30% of 'cellulitis' is a mimic"],
        ["Causes", "Venous (DVT, CVI, May-Thurner), infective (cellulitis, NF, snake bite), lymphatic (filarial), MSK (Baker's cyst, tear, haematoma)"],
        ["Mechanism", "Starling: high venous pressure, leaky capillaries, failed lymphatics"],
        ["History", "Onset, fever, surgery, immobility, cancer, pregnancy, oestrogen, endemic area, knee disease"],
        ["Examination", "Calf difference over 3 cm, pitting, Stemmer sign, portal of entry, crescent bruise, pulses, PE signs"],
        ["Wells score", "2 or more likely: ultrasound within 4 hours; 1 or less: D-dimer"],
        ["D-dimer", "Age-adjusted cut-off = age x 10 over 50 years"],
        ["DVT drugs", "Rivaroxaban 15 mg BD x 21 days then 20 mg OD; apixaban 10 mg BD x 7 days then 5 mg BD; LMWH in pregnancy"],
        ["DVT duration", "Provoked 3 months; unprovoked 3 months then consider extended; cancer 6 months or longer"],
        ["Cellulitis", "Cephalexin or cloxacillin 500 mg 6-hourly x 5-7 days; treat tinea pedis"],
        ["Lymphoedema", "Hygiene, elevation, compression, CDT; IDA MDA in community"],
        ["Admit", "PE, phlegmasia, NF, compartment syndrome, sepsis, high bleeding risk"],
        ["Updates", "NICE NG158 2023, ASH 2023 thrombophilia, ASCO 2023, ESVS 2021, ISL 2023, NCVBDC 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected DVT - diagnostic pathway",
        steps: [
          { label: "Signs of PE or phlegmasia?", detail: "Breathlessness, syncope, blue massively swollen leg: emergency", tone: "warn" },
          { label: "Calculate two-level Wells score", tone: "decision" },
          { label: "Wells 2 or more: ultrasound within 4 hours", detail: "If delayed, give interim DOAC or LMWH" },
          { label: "Wells 1 or less: D-dimer", detail: "Age-adjusted cut-off over 50 years; negative excludes DVT" },
          { label: "Scan negative but D-dimer positive", detail: "Repeat ultrasound in 6-8 days", tone: "decision" },
          { label: "DVT confirmed: treat", detail: "Baseline CBC, INR, creatinine, LFT; DOAC first line", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "DVT treatment - choosing drug and duration",
        steps: [
          { label: "Standard adult, normal kidneys", detail: "Rivaroxaban 15 mg BD x 21 days then 20 mg OD, or apixaban 10 mg BD x 7 days then 5 mg BD" },
          { label: "Pregnancy", detail: "Therapeutic LMWH to 6 weeks postpartum, minimum 3 months" },
          { label: "Severe CKD or triple-positive APS", detail: "Heparin then warfarin to INR 2-3", tone: "warn" },
          { label: "Provoked by transient factor", detail: "Stop at 3 months" },
          { label: "Unprovoked, low bleeding risk", detail: "Consider indefinite; apixaban 2.5 mg BD after 6 months", tone: "decision" },
          { label: "Active cancer", detail: "DOAC or LMWH for 6 months or longer while cancer active", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "DVT versus cellulitis versus lymphoedema",
        columns: ["Feature", "DVT", "Cellulitis", "Lymphoedema"],
        rows: [
          ["Onset", "Hours to days", "Hours to days", "Months to years"],
          ["Skin", "Mild redness, collaterals", "Hot, red, tender", "Thick, warty skin"],
          ["Fever", "Low-grade or none", "Common", "Only in ADLA attacks"],
          ["Foot and toes", "Spared", "Variable", "Involved, Stemmer positive"],
          ["Test", "Compression ultrasound", "Clinical", "FTS antigen, lymphoscintigraphy"],
          ["Treatment", "Anticoagulation", "Antibiotics 5-7 days", "Hygiene, compression, CDT"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Unilateral** swelling means a local cause; **bilateral** suggests heart, kidney, liver or drugs.",
            "Calf difference over **3 cm**, measured 10 cm below the tibial tuberosity, is significant.",
            "VTE affects about **1-2 per 1,000** adults a year.",
            "India carries about **40%** of global lymphatic filariasis.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Venous**: DVT, venous insufficiency, superficial thrombophlebitis, May-Thurner.",
            "**Infective**: cellulitis, abscess, necrotising fasciitis, snake bite.",
            "**Lymphatic**: filarial, post-surgical, malignant, Milroy disease.",
            "**Musculoskeletal**: ruptured Baker's cyst, muscle tear, haematoma, compartment syndrome.",
            "**Virchow triad**: stasis, endothelial injury, hypercoagulability.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "DVT raises **venous pressure**, giving pitting oedema and collaterals.",
            "**Proximal DVT** carries most of the embolic risk.",
            "Lymph is **protein-rich**, so lymphoedema becomes fibrotic and non-pitting.",
            "Filarial **ADLA attacks** from bacteria drive progression to elephantiasis.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Sudden** onset: muscle tear or ruptured cyst; **days**: DVT or cellulitis.",
            "Cellulitis: hot, red, tender, fever, **tinea pedis** portal of entry.",
            "Baker's cyst rupture: knee arthritis, **crescent bruise** below the malleolus.",
            "**Stemmer sign** positive in lymphoedema; feet spared in lipoedema.",
            "**Homans sign** is unreliable; do not use it.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Wells 2 or more**: compression ultrasound within 4 hours.",
            "**Wells 1 or less**: D-dimer first; negative excludes DVT.",
            "**Age-adjusted D-dimer**: age x 10 microgram/L over 50 years.",
            "Negative scan with positive D-dimer: **repeat scan** in 6-8 days.",
            "Filariasis: **FTS antigen test** any time; night smear 10 pm-2 am.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Rivaroxaban** 15 mg BD for 21 days, then 20 mg daily.",
            "**Apixaban** 10 mg BD for 7 days, then 5 mg BD.",
            "Provoked DVT: **3 months**; unprovoked: consider extended therapy.",
            "Cellulitis: **cephalexin or cloxacillin** 500 mg 6-hourly for 5-7 days.",
            "Lymphoedema: **wash, dry, elevate, exercise, compress**; diuretics do not help.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **PE**, phlegmasia, necrotising fasciitis, compartment syndrome or sepsis.",
            "Phlegmasia: **IV heparin** and urgent thrombolysis or thrombectomy.",
            "**IVC filter** only if anticoagulation is absolutely contraindicated.",
            "Necrotising fasciitis: **surgery** plus broad antibiotics with clindamycin.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: **LMWH** until 6 weeks postpartum; no DOAC or warfarin.",
            "Cancer: **DOAC or LMWH** for 6 months or longer.",
            "Severe CKD or **triple-positive APS**: warfarin, not DOAC.",
            "Diabetes: think **Charcot foot** and foot infection.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Pulmonary embolism**: breathlessness, chest pain, syncope.",
            "**Post-thrombotic syndrome** follows 20-50% of proximal DVTs.",
            "Recurrence after unprovoked DVT about **30% at 5 years**.",
            "Recurrent cellulitis damages lymphatics and causes **lymphoedema**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review anticoagulation at **3 months**; decide stop or extend.",
            "DOAC: **creatinine and CBC** at least yearly.",
            "Cellulitis: **mark the edge** and review at 48-72 hours.",
            "Filariasis: **MMDP** care at PHC; IDA mass drug administration yearly.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for unilateral leg swelling",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Rivaroxaban", "15 mg BD, then 20 mg OD orally with food", "21 days, then 3 months or longer", "Bleeding; not in pregnancy or CrCl under 15"],
            ["Apixaban", "10 mg BD, then 5 mg BD orally", "7 days, then 3 months or longer", "Bleeding; not in pregnancy"],
            ["Enoxaparin", "1 mg/kg SC BD", "5 days with warfarin; or whole pregnancy", "Bleeding, HIT"],
            ["Warfarin", "Start 5 mg, adjust to INR 2-3", "3 months or longer", "Interactions, teratogenic"],
            ["Cephalexin", "500 mg orally 6-hourly", "5-7 days", "Allergy"],
            ["Clindamycin", "300-450 mg orally 8-hourly", "5-7 days", "C. difficile colitis"],
            ["IDA (filariasis MDA)", "Ivermectin 200 microgram/kg + DEC 6 mg/kg + albendazole 400 mg", "Once a year", "Fever, aches; not in pregnancy"],
          ],
        },
        {
          heading: "Wells DVT score",
          columns: ["Item", "Points"],
          rows: [
            ["Active cancer; paralysis or plaster; bedridden over 3 days or surgery within 12 weeks", "1 each"],
            ["Tenderness along deep veins; entire leg swollen; calf over 3 cm bigger", "1 each"],
            ["Pitting oedema in symptomatic leg; collateral veins; previous DVT", "1 each"],
            ["Alternative diagnosis as likely", "-2"],
            ["Total 2 or more", "DVT likely"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["DVT", "Risk factors, diffuse pitting swelling", "Compression ultrasound"],
            ["Cellulitis", "Hot, red, fever, tinea pedis", "Clinical"],
            ["Ruptured Baker's cyst", "Knee arthritis, crescent bruise", "Ultrasound"],
            ["Filarial lymphoedema", "Endemic area, foot involved, ADLA", "FTS antigen test"],
            ["Venous insufficiency", "Varicose veins, pigmentation, foot spared", "Venous duplex"],
            ["Necrotising fasciitis", "Pain out of proportion, bullae, toxic", "Surgical exploration"],
          ],
        },
      ],
      remember: [
        "**Unilateral = local; bilateral = systemic.**",
        "**Wells likely: scan. Wells unlikely: D-dimer.**",
        "**Homans sign** is obsolete.",
        "**Bilateral cellulitis** is almost always stasis dermatitis.",
        "**Crescent sign** = ruptured Baker's cyst.",
        "**Stemmer positive** = lymphoedema.",
        "IDA = **Ivermectin, DEC, Albendazole**; LF elimination target 2027.",
        "Pregnancy DVT is usually **left-sided**; treat with LMWH.",
      ],
    },
  },
};

export default revision;
