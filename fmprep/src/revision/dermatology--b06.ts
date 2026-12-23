import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-cutaneous-adverse-drug-reactions": {
    checked: "2026-10",
    updated: [
      "International Delphi consensus on DRESS (JAMA Dermatology 2024): severity-graded treatment, steroid taper over 6 weeks to 3 months, anti-IL-5 for refractory disease",
      "ICMR Standard Treatment Workflows for cutaneous adverse drug reactions, Parts A and B (2022)",
      "PvPI: ADRMS QR code in pharmacies and the ADR PvPI 2.0 app relaunched in February 2026",
    ],
    master: {
      heading: "Master revision table - Fixed drug eruption and common drug rashes",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "CADR = unwanted change in skin, mucosa, hair or nail from a drug at usual dose. **FDE** = round dusky plaque recurring at the **same site** with each exposure, healing dark."],
        ["Burden", "2-3% of inpatients. India: maculopapular **32.4%**, FDE **20.1%**, urticaria 17.5%, SJS/TEN 6.8%. Culprits: antimicrobials, NSAIDs, antiepileptics."],
        ["Causes of FDE", "Cotrimoxazole, tetracycline, fluoroquinolone-nitroimidazole combinations, NSAIDs, paracetamol, fluconazole, dapsone."],
        ["Mechanism", "Delayed type IV. FDE: **resident CD8 memory T cells** in the basal epidermis; pigment incontinence. DRESS: Th2, IL-5, eosinophils, HHV-6."],
        ["Latency", "Urticaria minutes-hours; **FDE 30 min-8 h**; AGEP 1-4 days; **morbilliform 4-14 days**; SJS/TEN 4-28 days; **DRESS 2-8 weeks**."],
        ["Clinical - FDE", "Lips, glans, hands, sacrum; dusky plaque with or without blister; slate-brown stain; more lesions each time."],
        ["Clinical - morbilliform", "Trunk first, symmetrical, itchy, mild fever, **mucosa spared**; clears in 7-14 days."],
        ["Clinical - DRESS", "Fever 38.5 C or more, **facial oedema**, two node groups, rash over 50%, eosinophils 700/uL or more, raised ALT."],
        ["Differential", "Viral exanthem, dengue, secondary syphilis, genital herpes, erythema multiforme, urticaria, TEN (versus bullous FDE)."],
        ["Investigations", "None if mild and well. Otherwise CBC with eosinophils, smear, LFT, creatinine, urine. DRESS: ECG, troponin, hepatitis serology. **Patch test on old FDE lesion.**"],
        ["Treatment", "**Stop the drug.** Mometasone 0.1% once daily 5-7 days, cetirizine 10 mg daily, saline compresses. Extensive FDE: prednisolone 0.5 mg/kg/day for 5-7 days."],
        ["DRESS treatment", "Mild: potent topical steroid. Moderate-severe: prednisolone **0.5-1 mg/kg/day**, taper **6 weeks to 3 months**. Refractory: ciclosporin, anti-IL-5, IVIG."],
        ["Prevention", "Drug card with salt name, avoid cross-reacting drugs, warn relatives, report to **PvPI 1800-180-3024**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Rash after a drug - first visit",
        steps: [
          { label: "Draw the 8-week drug time line", detail: "Name, start, stop, first day of rash; OTC and herbal products too" },
          { label: "Any red flag?", tone: "decision", detail: "Fever over 38.5 C, facial oedema, skin pain, blisters, mucosal erosions, jaundice, stridor" },
          { label: "Red flag present: stop all non-essential drugs, refer", tone: "warn", detail: "SJS/TEN, DRESS, AGEP, bullous FDE or anaphylaxis" },
          { label: "No red flag: name the pattern", tone: "decision", detail: "Same-site plaque = FDE; symmetrical trunk rash = morbilliform; wheals under 24 h = urticaria" },
          { label: "Stop the drug and treat symptoms", detail: "Mometasone 0.1% once daily, cetirizine 10 mg daily, 5-7 days" },
          { label: "Drug card, PvPI report, review in 48-72 hours", tone: "good", detail: "Name the salt, not the brand" },
        ],
      },
      {
        kind: "ladder",
        heading: "DRESS - treatment by severity",
        caption: "International Delphi consensus, JAMA Dermatology 2024",
        steps: [
          { label: "All patients: stop the culprit, admit or watch closely", detail: "CBC, LFT, creatinine, urine, ECG, troponin, hepatitis serology" },
          { label: "Mild: high-potency topical steroid", detail: "Clobetasol 0.05% twice daily, emollient, repeat bloods" },
          { label: "Moderate: topical, add systemic steroid if needed", detail: "Prednisolone 0.5-1 mg/kg/day" },
          { label: "Severe: systemic steroid in every patient", tone: "warn", detail: "Taper over 6 weeks to 3 months; relapse 10-15%" },
          { label: "Refractory: ciclosporin, anti-IL-5 or IVIG", tone: "warn", detail: "Tertiary centre" },
          { label: "Follow-up: TSH and glucose at 3 months", tone: "good", detail: "Then over 1-2 years for late autoimmunity" },
        ],
      },
      {
        kind: "compare",
        heading: "Generalised bullous FDE or TEN?",
        columns: ["Feature", "Bullous FDE", "SJS/TEN"],
        rows: [
          ["Latency", "Hours to 3 days", "4-28 days"],
          ["Past episode", "Common", "Rare"],
          ["Lesions", "Few, large, sharp edge", "Many small dusky macules that merge"],
          ["Skin between", "Normal", "Red, tender"],
          ["Mucosa", "Mild or none", "Severe, two or more sites"],
          ["Mortality", "About 20% reported", "High; use SCORTEN"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Fixed drug eruption** is a round dusky plaque that returns at the same site after each dose.",
            "**Morbilliform eruption** is the commonest drug rash; it starts on the trunk at 4-14 days.",
            "In India **FDE is about 20%** of reported drug rashes, second to maculopapular rash.",
            "**Antimicrobials, NSAIDs and antiepileptics** cause most Indian cases.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**FDE**: cotrimoxazole, tetracyclines, ofloxacin-ornidazole, NSAIDs, paracetamol, fluconazole.",
            "**DRESS**: phenytoin, carbamazepine, lamotrigine, allopurinol, dapsone, sulfasalazine.",
            "**EBV infection** makes an ampicillin rash likely; it is not proof of penicillin allergy.",
            "**HIV** raises the risk with cotrimoxazole and nevirapine.",
            "HLA links: **B*15:02** carbamazepine, **B*58:01** allopurinol, **B*13:01** dapsone.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Most drug rashes are **delayed T-cell (type IV)** reactions, so they need days to appear.",
            "In FDE, **CD8 memory T cells stay in the old lesion** and fire within hours.",
            "Basal cell damage drops melanin into the dermis, leaving a **slate-brown stain**.",
            "DRESS is driven by **IL-5 and eosinophils**, with HHV-6 reactivation causing flares.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Benign**: morbilliform, FDE, urticaria, lichenoid, photosensitivity.",
            "**Severe (SCAR)**: SJS/TEN, DRESS, AGEP, generalised bullous FDE.",
            "**Naranjo score**: 9 or more definite, 5-8 probable, 1-4 possible.",
            "**RegiSCAR score** for DRESS: 4-5 probable, over 5 definite.",
            "**Bullous FDE is generalised** when over 10% body surface and three or more regions are involved.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask: **'Has the same spot turned dark before after a tablet?'**",
            "FDE favours **lips, glans, hands and sacrum**; genital lesions mimic an STI.",
            "Morbilliform rash is symmetrical and itchy, with **mucosa spared** and the patient well.",
            "DRESS shows **fever, facial oedema, nodes** and rash over half the body.",
            "**Skin pain, dusky targets and Nikolsky sign** mean SJS/TEN.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Viral exanthem**: contacts and coryza; itch and eosinophilia favour a drug.",
            "**Secondary syphilis**: palms and soles, not itchy; send RPR or VDRL.",
            "**Genital herpes**: grouped vesicles, unlike the single round FDE erosion.",
            "**Urticaria**: each wheal goes within 24 hours.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "A **classic FDE or mild exanthem** needs no test.",
            "With fever or facial swelling send **CBC, eosinophils, smear, LFT, creatinine and urine**.",
            "For DRESS add **ECG, troponin**, chest X-ray, viral hepatitis serology and cultures.",
            "**Repeat liver tests in 2-3 days**; they may be normal at first.",
            "**Patch test FDE on the old lesion**, never on normal back skin.",
            "Oral challenge is **contraindicated after a severe reaction**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop the drug today**; this matters more than any cream.",
            "**Mometasone 0.1%** once daily for 5-7 days; hydrocortisone 1% for face and genitals.",
            "**Cetirizine 10 mg** once daily for itch; 5 mg in CKD and the elderly.",
            "**Saline compresses** and paraffin gauze for a blistered lesion.",
            "Extensive FDE: **prednisolone 0.5 mg/kg/day** for 5-7 days.",
            "Pigment **fades over months**; no bleaching cream is needed.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Drug anaphylaxis: **adrenaline 0.5 mg IM** in the outer thigh, repeat every 5 minutes if needed.",
            "Mild DRESS: **potent topical steroid** and close blood tests.",
            "Moderate or severe DRESS: **prednisolone 0.5-1 mg/kg/day**, tapered over 6 weeks to 3 months.",
            "Use **levetiracetam** in place of a guilty aromatic antiepileptic.",
            "**Generalised bullous FDE** needs admission; mortality near 20% is reported in older patients.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review a mild rash at **48-72 hours**; it may worsen briefly after stopping.",
            "After DRESS check **TSH and glucose at about 3 months**, then over 1-2 years.",
            "Give a **drug card with the salt name**; warn about other brands and combinations.",
            "**Report to PvPI** on form 1.4, ADRMS or 1800-180-3024; suspicion is enough.",
            "Never desensitise after **SJS/TEN or DRESS**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for common drug rashes",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Mometasone 0.1%", "Topical once daily", "5-7 days, up to 2 weeks", "Skin atrophy; not for long use on face"],
            ["Hydrocortisone 1%", "Topical twice daily, face and genitals", "5-7 days", "Minimal"],
            ["Cetirizine", "10 mg oral once daily; 5 mg in CKD", "5-7 days", "Drowsiness"],
            ["Prednisolone for extensive FDE", "0.5 mg/kg/day oral", "5-7 days", "Raised sugar and BP"],
            ["Prednisolone for DRESS", "0.5-1 mg/kg/day oral", "Taper 6 weeks to 3 months", "Relapse if tapered fast; infection"],
            ["Adrenaline 1:1000", "0.5 mg IM outer thigh", "Repeat every 5 min if needed", "Palpitations; first drug in anaphylaxis"],
          ],
        },
        {
          heading: "Latency and look of drug rashes",
          columns: ["Pattern", "Latency", "Key sign", "Usual drugs"],
          rows: [
            ["Urticaria", "Minutes to hours", "Wheals under 24 h", "Penicillin, NSAID"],
            ["FDE", "30 min-8 h on re-exposure", "Same site, dark stain", "Cotrimoxazole, ornidazole, NSAID"],
            ["AGEP", "1-4 days", "Sterile pinhead pustules", "Aminopenicillin, macrolide"],
            ["Morbilliform", "4-14 days", "Trunk first, mucosa clear", "Aminopenicillin, sulfa"],
            ["SJS/TEN", "4-28 days", "Skin pain, mucosal erosions", "Antiepileptic, allopurinol"],
            ["DRESS", "2-8 weeks", "Facial oedema, eosinophils, ALT", "Antiepileptic, allopurinol, dapsone"],
          ],
        },
        {
          heading: "Morbilliform eruption versus DRESS",
          columns: ["Feature", "Morbilliform", "DRESS"],
          rows: [
            ["Fever", "None or mild", "38.5 C or more"],
            ["Face", "Normal", "Oedema of face and ears"],
            ["Nodes", "None", "Two or more groups"],
            ["Eosinophils", "Normal or mild rise", "700/uL or more"],
            ["Liver and kidney", "Normal", "Often abnormal"],
            ["Care", "OPD, 1-2 weeks", "Admit, steroid for weeks"],
          ],
        },
      ],
      remember: [
        "**FDE = Fixed site, Few hours, Fades dark.**",
        "The best treatment is a **pen**: strike the drug off the chart.",
        "Latency ladder: **hours FDE, days AGEP, 1-2 weeks exanthem, 2-8 weeks DRESS**.",
        "**Mucosa clear and patient well** = simple exanthem.",
        "Penile erosion after an antibiotic: **ask about tablets before partners**.",
        "**Swollen face plus eosinophils** = DRESS until disproved.",
        "Reaction to one aromatic antiepileptic: **avoid the whole family**.",
      ],
    },
  },
  "dermatology-nail-disorders": {
    checked: "2026-10",
    updated: [
      "BAD onychomycosis guideline 2026 (replaces 2014): terbinafine first line, itraconazole second, no griseofulvin or ketoconazole, observation is acceptable",
      "Nail Society of India 2023: first Indian drug guideline for onychomycosis",
      "Nail Society of India 2024: advice for children, elderly, pregnancy, liver, kidney disease and diabetes",
    ],
    master: {
      heading: "Master revision table - Nail disorders",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Onychomycosis** = fungal infection of the nail unit. **Paronychia** = nail fold inflammation, acute under 6 weeks, chronic 6 weeks or more."],
        ["Key fact", "Only **half of dystrophic nails are fungal** - confirm before tablets."],
        ["Growth", "Fingernail **3 mm a month**, toenail **1 mm a month**; matrix makes the plate."],
        ["Types", "**DLSO** (commonest), white superficial, **proximal subungual (HIV)**, endonyx, candidal, total dystrophic."],
        ["Organisms", "T. rubrum, T. interdigitale; Candida in wet-work fingernails; moulds in one injured toenail."],
        ["Differential", "Psoriasis (pits, oil drop), lichen planus (pterygium), trauma, onychogryphosis, **melanoma** for a dark band."],
        ["Tests", "KOH 20-40%, culture, **PAS clipping (most sensitive, about 90%)**; ALT, glucose; foot pulses and sensation."],
        ["Oral treatment", "**Terbinafine 250 mg daily, 6 weeks fingers, 12 weeks toes.** Itraconazole 200 mg twice daily, 1 week a month, 2 or 3 pulses. Fluconazole 150 mg weekly."],
        ["Topical and mechanical", "Amorolfine 5% weekly if under 50% of plate and matrix clear; urea 40%, trimming."],
        ["Special groups", "Pregnancy: ciclopirox. Heart failure: no itraconazole. Liver disease: topical. Diabetes: topical plus oral."],
        ["Paronychia", "Acute: soaks, **drain pus**, cephalexin 500 mg four times daily if cellulitis. Chronic: **dry hands, betamethasone 0.1% or tacrolimus 0.1%**."],
        ["Systemic signs", "Clubbing, koilonychia (iron), Terry (cirrhosis), Lindsay (CKD), Muehrcke (albumin), Mees (arsenic), splinters (endocarditis)."],
        ["Red flag", "One nail, widening band 3 mm or more, **Hutchinson sign** - matrix biopsy."],
        ["Follow-up", "Clear toenail takes 12-18 months; relapse common; stop drug if ALT over 3 times normal."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Thick or yellow nail - how to proceed",
        steps: [
          { label: "Look at all 20 nails, skin, scalp, joints and foot pulses", detail: "Single dark band or destroyed nail: go to biopsy" },
          { label: "Clip and take proximal subungual debris", detail: "KOH 20-40%, culture; PAS on the clipping if KOH negative" },
          { label: "Fungus confirmed?", tone: "decision", detail: "If two samples are negative, treat as psoriasis, trauma or lichen planus" },
          { label: "Under 50% of plate and matrix clear", detail: "Amorolfine 5% weekly, 6 months fingers, 9-12 months toes" },
          { label: "Matrix or several nails: oral terbinafine", detail: "250 mg daily, 6 weeks fingers, 12 weeks toes; ALT if liver risk" },
          { label: "Review 4-6 weeks, then 3 and 6 months", tone: "good", detail: "Clear nail growing at the base means success" },
        ],
      },
      {
        kind: "branch",
        heading: "Paronychia - acute or chronic",
        root: "Swollen nail fold",
        arms: [
          { label: "Acute, no pus", steps: ["Warm saline soaks 3-4 times daily", "Mupirocin 2% three times daily", "Cephalexin 500 mg four times daily if cellulitis"] },
          { label: "Acute with pus", tone: "warn", steps: ["Digital block", "Lift fold and drain", "Sausage finger: refer same day"] },
          { label: "Grouped vesicles", tone: "warn", steps: ["Herpetic whitlow", "Do not incise", "Aciclovir 400 mg three times daily"] },
          { label: "Chronic, 6 weeks or more", tone: "good", steps: ["Stop wet work, cotton-lined gloves", "Betamethasone 0.1% or tacrolimus 0.1% twice daily", "One digit not healing: biopsy"] },
        ],
      },
      {
        kind: "compare",
        heading: "White nails: which one is it?",
        columns: ["Sign", "Look", "Blanches", "Moves with growth", "Think of"],
        rows: [
          ["Terry", "White, thin pink tip band", "Yes", "No", "Cirrhosis"],
          ["Lindsay", "Half white, half brown", "Partly", "No", "CKD"],
          ["Muehrcke", "Paired bands", "Yes", "No", "Low albumin"],
          ["Mees", "Single band", "No", "Yes", "Arsenic, chemotherapy"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Onychomycosis** is fungal infection of the nail unit; it causes about half of nail disease.",
            "**Paronychia** is nail fold inflammation: acute under 6 weeks, chronic 6 weeks or more.",
            "Fingernails grow **3 mm a month**, toenails **1 mm a month**.",
            "**Matrix damage scars for life**; nail bed disease can recover.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Trichophyton rubrum** is the leading cause; Candida follows wet work.",
            "**Risks**: age, diabetes, poor circulation, HIV, tinea pedis, closed shoes, nail trauma.",
            "Acute paronychia is mostly **Staphylococcus aureus** after nail biting or manicure.",
            "Chronic paronychia comes from **water, soap and a lost cuticle**; Candida only colonises.",
            "Drugs: **isotretinoin, EGFR inhibitors**, taxanes, indinavir.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**DLSO** starts under the free edge and is the commonest type.",
            "**White superficial** type scrapes off and suits topical treatment.",
            "**Proximal subungual** type near the lunula: test for HIV.",
            "**Candidal** type has a boggy fold and a lifted fingernail.",
            "**Total dystrophic** is the end stage.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Clubbing**: angle over 180 degrees, spongy bed, Schamroth window lost.",
            "**Koilonychia**: spoon nail of iron deficiency.",
            "**Pits and oil drop** mean psoriasis; **dorsal pterygium** means lichen planus.",
            "**Hutchinson sign** is pigment on the fold; think melanoma.",
            "**Love pin test** finds a glomus tumour.",
            "Feel **foot pulses** and test sensation before cutting a toenail.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Trauma**: matching toes, no debris, KOH negative.",
            "**Psoriasis** may coexist with fungus, so look at scalp and joints.",
            "**Haematoma** grows out with clear nail behind; a melanoma streak stays attached.",
            "**Racial bands** are many and stable; a melanoma band is single and widening.",
            "**COPD does not club**; look for lung cancer.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Take **debris from the most proximal part** of the lesion.",
            "**KOH 20-40%** is the PHC test; culture names the species.",
            "**PAS on a nail clipping** is most sensitive, about 90%.",
            "Check **glucose and ALT** before tablets; labels advise ALT for all patients.",
            "Match tests to signs: **ferritin, chest X-ray, albumin, creatinine, TSH**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Terbinafine 250 mg daily**: 6 weeks for fingernails, 12 weeks for toenails.",
            "**Amorolfine 5% weekly** alone if under half the plate and matrix is clear.",
            "Trim, file and use **urea 40%** on thick nails.",
            "Acute paronychia: warm soaks; **drain any pus**; cephalexin 500 mg four times daily for cellulitis.",
            "Chronic paronychia: **dry hands** and betamethasone 0.1% or tacrolimus 0.1% twice daily.",
            "**Never incise** a herpetic whitlow.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Itraconazole 200 mg twice daily**, one week a month: 2 pulses fingers, 3 pulses toes.",
            "Itraconazole is **first line for moulds and Candida**.",
            "**Fluconazole 150 mg weekly** for 6-12 months is the third choice.",
            "Failure: repeat mycology, look for a **dermatophytoma**, ask about missed doses.",
            "**Griseofulvin and ketoconazole** tablets are no longer advised.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: ciclopirox lacquer, or amorolfine; no tablets.",
            "**Children**: terbinafine 62.5, 125 or 250 mg daily by weight.",
            "**Heart failure**: never itraconazole.",
            "**Diabetes**: topical plus oral plus trimming, with foot check.",
            "**Liver disease**: topical only. **CKD**: topical first.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **one dark widening band**, a destroyed nail or a non-healing fold for biopsy.",
            "Clear toenail needs **12-18 months**; tell the patient on day one.",
            "Stop terbinafine for **jaundice, rash or ALT over 3 times normal**.",
            "**Relapse is common**; treat tinea pedis, shoes and family.",
            "**BAD 2026** accepts no treatment when risk is greater than benefit.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for nail disease",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Terbinafine", "250 mg oral once daily", "6 weeks fingers, 12 weeks toes", "Taste loss, rash, liver injury"],
            ["Itraconazole", "200 mg oral twice daily, 1 week a month", "2 pulses fingers, 3 toes", "Heart failure, statin and rifampicin interaction"],
            ["Fluconazole", "150 mg oral weekly", "6-12 months", "Liver enzymes, warfarin interaction"],
            ["Amorolfine 5%", "Lacquer once weekly", "6 months fingers, 9-12 toes", "Local burning"],
            ["Ciclopirox 8%", "Lacquer once daily", "Up to 48 weeks", "Low cure rate; use in pregnancy"],
            ["Betamethasone 0.1% or tacrolimus 0.1%", "Topical twice daily to fold", "2-3 weeks or more", "Exclude pus and herpes"],
          ],
        },
        {
          heading: "Nail signs of systemic disease",
          columns: ["Sign", "Look", "Think of"],
          rows: [
            ["Clubbing", "Angle over 180 degrees", "Lung cancer, bronchiectasis, endocarditis, cirrhosis"],
            ["Koilonychia", "Spoon", "Iron deficiency"],
            ["Terry", "White, pink tip band", "Cirrhosis"],
            ["Lindsay", "Half and half", "CKD"],
            ["Muehrcke", "Paired bands, blanch", "Albumin under 2.2 g/dL"],
            ["Mees", "Single band, grows out", "Arsenic, thallium"],
            ["Splinters", "Thin red lines", "Trauma, endocarditis"],
            ["Azure lunula", "Blue base", "Wilson disease"],
          ],
        },
        {
          heading: "Fungus, psoriasis or lichen planus",
          columns: ["Feature", "Onychomycosis", "Psoriasis", "Lichen planus"],
          rows: [
            ["Nails", "Few, toes", "Many", "Many, fingers"],
            ["Plate", "Yellow, crumbly", "Pits", "Thin, ridged"],
            ["Special sign", "Subungual debris", "Oil drop", "Dorsal pterygium"],
            ["Elsewhere", "Tinea pedis", "Scalp, joints", "Mouth, wrists"],
            ["KOH", "Positive", "Usually negative", "Negative"],
          ],
        },
      ],
      remember: [
        "**No mycology, no tablets.**",
        "Terbinafine: **6 weeks fingers, 12 weeks toes**.",
        "**Muehrcke stays, Mees moves.**",
        "Acute paronychia: **blade**. Chronic paronychia: **gloves and steroid**.",
        "Proximal white nail: **HIV test**.",
        "Melanoma **ABCDEF**: Age, Band, Change, Digit, Extension, Family.",
        "Clubbing in a smoker with COPD is **lung cancer until disproved**.",
      ],
    },
  },
};

export default revision;
