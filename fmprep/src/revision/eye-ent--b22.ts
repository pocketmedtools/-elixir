import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-otomycosis": {
    checked: "2026-12",
    updated: [
      "Cochrane 2021: clotrimazole and other topical azoles perform alike; no placebo trials exist",
      "No dedicated otomycosis guideline found for 2023-2026; AAO-HNSF 2014 covers bacterial disease only",
      "Royal Victorian Eye and Ear Hospital 2017: no topical antifungal licensed for a perforated drum",
    ],
    master: {
      heading: "Master revision table - Otomycosis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Superficial fungal infection of the external ear canal**; 9-27% of otitis externa presentations"],
        ["Organisms", "**Aspergillus niger** (black dots), fumigatus, flavus; **Candida** (white curd)"],
        ["Risk factors", "Water, ear buds, oil, **antibiotic-steroid drops**, hearing aids, diabetes, HIV, mastoid cavity"],
        ["Mechanism", "Wax lost, pH rises, skin softens, spores settle; hyphae stay in the horny layer; debris blocks sound and drug"],
        ["Symptoms", "**Itch** first, then blockage, dull hearing, scanty discharge, mild pain"],
        ["Signs", "Wet-newspaper mat, raw red canal, little tragal tenderness; **see the drum after cleaning**"],
        ["Tests", "Clinical; KOH mount; culture if failure or low immunity; **HbA1c** if recurrent"],
        ["Treatment", "**Clean, stop antibiotic drops, clotrimazole 1% 3-4 drops 3-4 times daily for 2-3 weeks, keep dry**"],
        ["Perforated drum", "No licensed antifungal drop; dry clean, keep dry, ENT; no spirit, acid or aminoglycoside"],
        ["Invasive disease", "Diabetic with night pain, granulation, facial palsy: admit, CT, biopsy, voriconazole"],
        ["Recurrence", "Incomplete cleaning, short course, wet ear, oil, steroid drops, HbA1c 6.5% or more"],
        ["Follow-up", "1 week (clean again), 2-3 weeks (clear canal, normal drum), 6-12 weeks if perforated"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Itchy, blocked ear in the OPD",
        steps: [
          {
            label: "Ask water, picking, oil, drops used, diabetes",
          },
          {
            label: "Otoscopy: black-dotted or white mat",
            detail: "KOH mount if in doubt",
          },
          {
            label: "Red flag present?",
            detail: "Night pain, granulation, facial palsy: same-day ENT",
            tone: "warn",
          },
          {
            label: "Dry mop or suction until the drum is seen",
            detail: "No syringing",
          },
          {
            label: "Is the drum intact?",
            detail: "Decides which drop is safe",
            tone: "decision",
          },
          {
            label: "Intact: clotrimazole 1% for 2-3 weeks",
            detail: "3-4 drops, 3-4 times daily",
            tone: "good",
          },
          {
            label: "Perforated: keep dry and refer to ENT",
            detail: "No spirit, acid or aminoglycoside",
            tone: "warn",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          {
            label: "Step 1: clean, stop antibiotic drops, keep dry",
            detail: "Repeat cleaning every 2-7 days",
          },
          {
            label: "Step 2: clotrimazole 1% drops",
            detail: "2-3 weeks, a week past clearing",
          },
          {
            label: "Step 3: clean again, check use, glucose and drum",
            detail: "If no better at 2-3 weeks",
            tone: "decision",
          },
          {
            label: "Step 4: ENT suction, culture, change drug class",
            detail: "Cream filling or another azole",
          },
          {
            label: "Step 5: oral antifungal on specialist advice",
            detail: "Fluconazole for Candida; itraconazole for Aspergillus",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Fungal versus bacterial otitis externa",
        columns: ["Feature", "Otomycosis", "Bacterial"],
        rows: [
          ["Lead symptom", "Itch", "Pain"],
          ["Onset", "Slow, after drops or damp", "Rapid, within 48 hours"],
          ["Tragal tenderness", "Little", "Marked"],
          ["Canal", "Mat with black or white spots", "Swollen with pus"],
          ["Drops", "Clotrimazole 2-3 weeks", "Antibiotic about 7 days"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Otomycosis** is a superficial fungal infection of the external ear canal.",
            "It forms about **9-27%** of otitis externa presentations.",
            "Humid weather and monsoon increase it in India.",
            "It is usually **one-sided**; both ears suggest skin disease or low immunity.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Aspergillus niger** is common in Indian series; Candida is next.",
            "Local causes: water, ear buds, **oil**, hearing aids and earphones.",
            "Drug causes: long use of **antibiotic-steroid drops**.",
            "Host causes: diabetes, HIV, chemotherapy and eczema.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Water and picking remove acidic **wax**, so the pH rises.",
            "Spores settle in the warm inner canal.",
            "Hyphae stay in the **dead horny layer**, so drops usually cure.",
            "Debris blocks both sound and drug, so **cleaning is treatment**.",
            "Antibacterial drops kill the bacteria that keep fungus in check.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Itch** is the leading symptom, then blockage and dull hearing.",
            "Pain is mild; severe pain means bacteria or invasive disease.",
            "**Black dots on wet newspaper** mean Aspergillus niger.",
            "**White curd** with a red moist canal means Candida.",
            "Always see the **whole drum** after cleaning.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Bacterial otitis externa: **tragal pain** and a swollen canal.",
            "Eczema: dry scale in both ears, with scalp or face disease.",
            "Drop allergy: rash spreads onto the ear lobe.",
            "Chronic middle ear disease: perforation with mucoid or foul discharge.",
            "Malignant otitis externa: **night pain** and granulation in a diabetic.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical** in a first simple episode.",
            "**KOH mount**: septate hyphae mean mould; budding yeast means Candida.",
            "Culture if there is failure at 2-3 weeks or low immunity.",
            "Check **HbA1c** in recurrent or Candida disease.",
            "CT and biopsy only for suspected invasive disease.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Dry mop or suction** all debris; repeat every 2-7 days.",
            "Do not syringe; stop antibiotic-steroid drops.",
            "**Clotrimazole 1%**: 3-4 drops, three to four times daily, 2-3 weeks.",
            "Press the tragus and keep the ear up for 5 minutes.",
            "Keep the ear dry for 3-4 weeks.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "No response: clean again, check drop use, water exposure and glucose.",
            "One filling with **clotrimazole cream** suits poor drop users; intact drum only.",
            "Oral antifungals are for resistant or invasive disease on specialist advice.",
            "Fluconazole and nystatin **do not treat Aspergillus**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Perforated drum**: no antifungal drop is licensed; dry clean and refer.",
            "Avoid spirit, acids and gentamicin in an open ear.",
            "Pregnancy: cleaning plus topical clotrimazole; avoid oral azoles.",
            "**Diabetes**: HbA1c of 6.5% or more predicted recurrence in an Indian study.",
            "Children: exclude a foreign body first.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "The drum may **perforate**; small holes often close after clearing.",
            "Night pain, granulation or **facial palsy** needs same-day ENT care.",
            "Recurrence follows poor cleaning, a short course or a wet ear.",
            "Review at 1 week and at 2-3 weeks.",
            "Advise no buds, no oil and no leftover drops.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in otomycosis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Clotrimazole 1% drops", "3-4 drops, 3-4 times daily", "2-3 weeks", "Mild burning; not licensed with a perforation"],
            ["Clotrimazole 1% cream", "One filling by a trained doctor", "Single, review 1-2 weeks", "Blocked feeling; intact drum only"],
            ["Acetic acid 2% drops", "3-5 drops three times daily", "1-2 weeks or prevention", "Stings; never with a perforation"],
            ["Fluconazole", "150-200 mg oral once daily", "1-2 weeks, specialist", "Candida only; INR, liver, QT; not in pregnancy"],
            ["Itraconazole", "200 mg oral once or twice daily", "2-4 weeks, specialist", "Avoid in heart failure and pregnancy"],
          ],
        },
        {
          heading: "What separates the itchy or painful ear",
          columns: ["Condition", "Lead symptom", "Key sign", "First step"],
          rows: [
            ["Otomycosis", "Itch", "Black or white mat", "Clean, clotrimazole"],
            ["Bacterial otitis externa", "Pain", "Tragal tenderness, pus", "Clean, antibiotic drop"],
            ["Eczema", "Itch, both ears", "Dry scale", "Emollient, short steroid"],
            ["Malignant otitis externa", "Night pain", "Granulation, facial palsy", "Admit, CT, biopsy"],
          ],
        },
        {
          heading: "Fungus by appearance",
          columns: ["Organism", "Look", "KOH"],
          rows: [
            ["Aspergillus niger", "Black dots on a grey mat", "Septate hyphae"],
            ["Aspergillus fumigatus", "Blue-green mat", "Septate hyphae"],
            ["Candida", "White curd", "Budding yeast, pseudohyphae"],
          ],
        },
      ],
      remember: [
        "**Itch = fungus; pain = bacteria**.",
        "**CLEAN**: Clear debris, Leave out antibiotic drops, Eardrum check, Antifungal 2-3 weeks, No water.",
        "Worse on antibiotic drops? Think fungus.",
        "No syringing in a fungal ear.",
        "See the drum before the drop.",
        "Recurrent disease: check **HbA1c**, culture, scalp and nails.",
        "Diabetic with night pain is malignant otitis externa until proved otherwise.",
      ],
    },
  },
  "eye-ent-oral-submucous-fibrosis": {
    checked: "2026-12",
    updated: [
      "Cochrane 2024: antioxidants give a small gain in opening; injections and physiotherapy very uncertain",
      "IARC Handbook 19 (2023): stopping areca nut lowers the risk of oral cancer and precancer",
      "PeerJ 2024: pooled prevalence 3.0% overall, 4.0% in Indian studies",
      "India: Health Security cess on pan masala from 1 February 2026",
    ],
    master: {
      heading: "Master revision table - Oral submucous fibrosis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Chronic, progressive, potentially malignant scarring** of the oral mucosa, caused by areca nut"],
        ["Burden", "About **4%** in Indian studies; young men and teenagers; areca used by 23.9% of adults"],
        ["Cause", "**Supari, gutkha, pan masala, mawa**; tobacco not needed; iron and vitamin deficiency, genes"],
        ["Mechanism", "Arecoline stimulates fibroblasts; **copper raises lysyl oxidase**; tannins protect collagen; TGF-beta"],
        ["Symptoms", "**Burning** with spices, ulcers, then stiffness, poor speech, blocked ears"],
        ["Signs", "Marble-like pallor, **vertical bands**, stiff tongue, shrunken uvula, sunken cheeks"],
        ["Stage", "**M1 35 mm or more, M2 25-35, M3 15-25, M4 below 15**; S4a precancer, S4b cancer"],
        ["Tests", "Hb, ferritin, B12, glucose; **biopsy only suspicious areas**"],
        ["Treatment core", "**Stop areca, bland diet, iron, exercises 4-5 times daily**, dental care"],
        ["Drugs", "Lycopene 8 mg twice daily; dexamethasone 4 mg with hyaluronidase 1500 IU into bands"],
        ["Surgery", "Opening below about 20-25 mm despite care; release with flap; **difficult airway**"],
        ["Cancer risk", "**4-6% overall, 8% Indian studies, about 0.7% a year**; lifelong 6-monthly review"],
        ["Self-examination", "Monthly, mirror, 8 steps; report changes over **2 weeks**; sensitivity 18%, specificity 99.9%"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Burning mouth or limited opening in a chewer",
        steps: [
          {
            label: "Ask for supari, gutkha, pan masala and mawa by name",
          },
          {
            label: "Look for blanching; feel for vertical bands",
          },
          {
            label: "Measure interincisal opening in mm",
            detail: "Three readings, record the best",
          },
          {
            label: "Any ulcer, red patch, hard area, node or rapid change?",
            detail: "Refer urgently for biopsy",
            tone: "warn",
          },
          {
            label: "Stage M1 to M4",
            detail: "35, 25 and 15 mm are the cut-offs",
            tone: "decision",
          },
          {
            label: "Check Hb, ferritin, B12 and glucose",
          },
          {
            label: "Stop areca, start exercises, plan review",
            detail: "Every 3 months for a year, then 6-monthly for life",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder",
        steps: [
          {
            label: "All stages: stop areca and tobacco",
            detail: "Quitline 1800-11-2356",
            tone: "good",
          },
          {
            label: "All stages: diet, iron, dental care, exercises",
            detail: "4-5 sessions a day",
          },
          {
            label: "Early: antioxidant",
            detail: "Lycopene 8 mg twice daily for 2-3 months",
          },
          {
            label: "15-35 mm: specialist injections with exercises",
            detail: "Dexamethasone 4 mg + hyaluronidase 1500 IU, 6-10 weeks",
          },
          {
            label: "Below 20-25 mm and no response: surgery",
            detail: "Release, flap cover, planned airway",
            tone: "warn",
          },
          {
            label: "For life: cancer checks",
            detail: "Monthly self-check, 6-monthly clinic visit",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Why areca nut scars the mouth",
        root: "Areca nut in the cheek",
        arms: [
          {
            label: "More collagen made",
            steps: ["Arecoline stimulates fibroblasts", "TGF-beta released by inflammation"],
          },
          {
            label: "Tougher collagen",
            steps: ["Copper raises lysyl oxidase", "Tannins protect fibres"],
          },
          {
            label: "Less collagen removed",
            steps: ["Collagenase falls", "Blood supply falls, mucosa thins"],
          },
          {
            label: "Cancer",
            tone: "warn",
            steps: ["Nitrosamines damage DNA", "Risk about 0.7% a year"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**OSMF** is chronic, progressive, potentially malignant scarring of the oral lining.",
            "Pooled prevalence is about **4%** in Indian studies.",
            "Young men are affected most; teenagers are now seen.",
            "About **23.9%** of Indian adults use areca nut.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Areca nut** is the main cause: supari, gutkha, pan masala, mawa.",
            "Tobacco is not needed for scarring but adds cancer risk.",
            "**Tobacco-free pan masala** is not safe.",
            "Risk rises with daily number, years and overnight use.",
            "Iron and vitamin deficiency add to the damage.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Arecoline makes **fibroblasts** produce more collagen.",
            "Copper raises **lysyl oxidase**, which cross-links collagen.",
            "Tannins protect collagen from breakdown.",
            "Poor blood supply makes the lining pale, thin and sore.",
            "Late muscle scarring explains why drugs fail in advanced disease.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**M1**: 35 mm or more.",
            "**M2**: 25-35 mm.",
            "**M3**: 15-25 mm.",
            "**M4**: below 15 mm.",
            "S4a means another precancer is present; **S4b** means cancer.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Burning with spicy food** comes first.",
            "Later: tight cheeks, poor opening, unclear speech and blocked ears.",
            "Marble-like pallor with **vertical cheek bands** is typical.",
            "Tongue is stiff and the uvula shrunken.",
            "Measure between front teeth in mm; normal is about **35-55 mm**.",
            "Quick test: **three of the patient's own fingers**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**.",
            "Check haemoglobin, ferritin, B12 and glucose.",
            "**Biopsy** red, ulcerated, thick or hard areas, not plain bands.",
            "The report must say whether **dysplasia** is present.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop areca and tobacco together**; Quitline 1800-11-2356.",
            "Bland, nourishing diet; correct anaemia; treat teeth early.",
            "**Exercises**: 10 stretches held 10 seconds, 4-5 sessions daily.",
            "Add one flat wooden stick every few days.",
            "**Lycopene 8 mg twice daily** gives a small gain only.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Specialist injections: **dexamethasone 4 mg with hyaluronidase 1500 IU** for 6-10 weeks.",
            "Exclude cancer and uncontrolled diabetes before injecting.",
            "Surgery if opening stays below about **20-25 mm**.",
            "Exercises must continue for at least 6 months after surgery.",
            "Limited opening is a **difficult airway**; write the mm on referrals.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Cancer develops in about **4-6%**, and 8% in Indian studies.",
            "Yearly risk is about **0.7%**.",
            "Warning: ulcer, red patch, hard area, node, ear pain, numb lip.",
            "A **rapid fall in opening** suggests cancer or infection.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review 3-monthly for a year, then **6-monthly for life**.",
            "Teach monthly **mouth self-examination** with a mirror and light.",
            "Any change over **2 weeks** needs a professional check.",
            "Self-checks: sensitivity 18%, specificity 99.9%, so never rely on a normal one.",
            "NP-NCD offers a mouth check from age 30, every 5 years.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in OSMF",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lycopene", "8 mg oral twice daily", "2-3 months", "Mild stomach upset"],
            ["Pentoxifylline", "400 mg oral 2-3 times daily", "3-6 months", "Nausea, flushing; not after recent brain bleed"],
            [
              "Dexamethasone + hyaluronidase",
              "4 mg + 1500 IU into bands",
              "Weekly or twice weekly, 6-10 weeks",
              "Specialist only; exclude cancer; glucose rises",
            ],
            ["Triamcinolone 0.1% paste", "Sore areas 2-3 times daily", "1-2 weeks", "Thrush; not on suspicious ulcers"],
            ["Iron with folic acid", "60-100 mg elemental, daily", "3 months after correction", "Constipation, dark stools"],
          ],
        },
        {
          heading: "Stage and action",
          columns: ["Stage", "Opening", "Action"],
          rows: [
            ["M1", "35 mm or more", "Stop areca, diet, exercises"],
            ["M2", "25-35 mm", "Supervised physiotherapy"],
            ["M3", "15-25 mm", "Injections, consider surgery"],
            ["M4", "Below 15 mm", "Surgery, planned airway"],
            ["S4", "Any", "Biopsy, cancer pathway"],
          ],
        },
        {
          heading: "Mouth that will not open",
          columns: ["Cause", "Course", "Clue"],
          rows: [
            ["OSMF", "Months to years", "Areca, bands"],
            ["Dental infection", "Days", "Fever, swelling"],
            ["Jaw joint disorder", "Varies", "Click, normal mucosa"],
            ["Oral cancer", "Weeks", "Ulcer, node, ear pain"],
            ["Tetanus", "Hours to days", "Wound, spasms"],
          ],
        },
      ],
      remember: [
        "**ARECA**: Ask supari, Record opening, Exercises, Cancer check, Abstain for life.",
        "Cut-offs: **35, 25, 15 mm**.",
        "Areca makes the bands; tobacco adds the cancer.",
        "Copper and **lysyl oxidase** is the favourite viva.",
        "Bands do not reverse.",
        "Self-examination: trust a positive, not a negative.",
        "Write the mouth opening on every anaesthetic referral.",
      ],
    },
  },
  "eye-ent-tooth-abscess-avulsion": {
    checked: "2026-12",
    updated: [
      "ADA 2024: NSAID with or without paracetamol first for acute dental pain; opioids only if these fail",
      "SDCEP 2022: DOAC not interrupted for 1-3 simple extractions; edoxaban now included",
      "Cochrane 2022: chlorhexidine probably prevents dry socket; treatment evidence very uncertain",
      "IADT 2020 remains the avulsion guideline; no newer edition found",
    ],
    master: {
      heading: "Master revision table - Dental abscess, avulsion and extraction problems",
      columns: ["Heading", "What to write"],
      rows: [
        ["Abscess: definition", "Pus from a **dead tooth or gum pocket**; mixed streptococci and anaerobes"],
        ["Abscess: cure", "**Drainage, root treatment or extraction**; dead pulp has no blood supply for drugs"],
        ["Antibiotic: when", "Fever, spread, trismus, low immunity or delayed dental care"],
        ["Antibiotic: which", "**Amoxicillin 500 mg three times daily 3-7 days**; add metronidazole; cephalexin or azithromycin in allergy"],
        ["Pain", "**Ibuprofen 400 mg with paracetamol 500 mg-1 g**; opioids last"],
        ["Danger signs", "Drooling, raised floor of mouth, trismus, neck swelling, bulging eye, sepsis"],
        ["Avulsion: first aid", "Permanent tooth: **hold crown, rinse, replant now**; never replant a baby tooth"],
        ["Avulsion: storage", "**Milk, HBSS, saliva, saline**; water only better than air; dry limit 60 minutes"],
        ["Avulsion: clinic", "**Splint 2 weeks**, tetanus, antibiotic; closed apex root canal within 2 weeks"],
        ["Dry socket", "**Days 2-4**, bare bone, no fever: rinse, dressing, analgesic; **no antibiotic**"],
        ["Bleeding", "Bite on gauze 20-30 minutes, suture, pack, **tranexamic acid 5% mouthwash**"],
        ["Warfarin", "Do not stop if **INR below 4**; check within 24 hours, or 72 hours if stable"],
        ["DOAC", "1-3 simple extractions: continue. Higher risk: **miss** apixaban, dabigatran; **delay** rivaroxaban, edoxaban"],
        ["Follow-up", "Abscess 48-72 hours; dry socket 1-3 days; replanted tooth up to 5 years"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Dental swelling: who needs what",
        steps: [
          {
            label: "Check airway, swallowing, mouth opening, tongue",
          },
          {
            label: "Drooling, raised floor, trismus, eye signs or sepsis?",
            detail: "Admit: airway team, IV antibiotics, CT, drainage",
            tone: "warn",
          },
          {
            label: "Localised abscess in a healthy adult",
            detail: "Drain or treat the tooth today; no antibiotic",
            tone: "good",
          },
          {
            label: "Fever, spread, low immunity or no dentist soon?",
            detail: "Amoxicillin 500 mg three times daily, 3-7 days",
            tone: "decision",
          },
          {
            label: "Ibuprofen with paracetamol",
            detail: "Avoid ibuprofen in CKD, ulcer, anticoagulant use",
          },
          {
            label: "Review at 48-72 hours",
            detail: "Worse: re-check drainage, add metronidazole or admit",
          },
        ],
      },
      {
        kind: "flow",
        heading: "Knocked-out tooth: first hour",
        steps: [
          {
            label: "Head injury, airway and bleeding first",
          },
          {
            label: "Baby tooth or permanent tooth?",
            detail: "Baby tooth: do not replant",
            tone: "decision",
          },
          {
            label: "Hold the crown and rinse for about 10 seconds",
            detail: "Milk, saline or saliva",
          },
          {
            label: "Replant at once and bite on a cloth",
            detail: "Best outcome",
            tone: "good",
          },
          {
            label: "Cannot replant: store in milk",
            detail: "HBSS, saliva or saline also suit; never dry",
            tone: "warn",
          },
          {
            label: "Dentist: X-ray and flexible splint for 2 weeks",
            detail: "Tetanus check, antibiotic",
          },
          {
            label: "Closed apex: root canal within 2 weeks",
            detail: "Open apex: watch for blood supply",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Bleeding after extraction",
        steps: [
          {
            label: "Step 1: bite on damp gauze",
            detail: "20-30 minutes, sitting up, no peeping",
          },
          {
            label: "Step 2: lignocaine with adrenaline, then suture",
          },
          {
            label: "Step 3: pack the socket",
            detail: "Oxidised cellulose or gelatin sponge",
          },
          {
            label: "Step 4: tranexamic acid 5% mouthwash",
            detail: "10 mL for 2 minutes, four times daily, 2 days",
          },
          {
            label: "Step 5: tests and transfer",
            detail: "CBC, INR, IV access if bleeding over 30-60 minutes",
            tone: "warn",
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Dental abscess**: pus from a dead tooth or a gum pocket.",
            "**Avulsion**: the whole tooth is out of its socket.",
            "**Dry socket**: clot lost, bare bone, not an infection.",
            "Dry socket follows **1-5%** of routine extractions and far more wisdom teeth.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Abscess: caries, failed root canal, gum disease, trauma.",
            "Avulsion: falls, sport, crashes; usually an **upper front tooth**.",
            "Dry socket: **smoking**, lower wisdom tooth, difficult extraction, contraceptive pill.",
            "Bleeding: warfarin, DOACs, antiplatelets, liver disease, low platelets.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Dead pulp has **no blood supply**, so antibiotics cannot reach the source.",
            "Lower molar roots lie below the **mylohyoid**, so pus enters the neck.",
            "Upper canine infection can reach the **cavernous sinus**.",
            "Root **ligament cells** die after about 60 minutes dry.",
            "Dead ligament lets bone fuse to the root and replace it.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Abscess: constant pain, tooth tender on tapping, swelling.",
            "Dry socket: pain returns on **days 2-4**, bad taste, no fever.",
            "Always check mouth opening, swallowing, voice and **floor of mouth**.",
            "Trismus with little swelling suggests a deep space infection.",
            "With avulsion, look for head injury and missing tooth pieces.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "No test is needed before first aid.",
            "Dental X-ray or OPG shows the source tooth.",
            "Check glucose in every facial infection.",
            "**CT with contrast** for trismus, neck swelling or no response.",
            "Warfarin: INR within 24 hours, or **72 hours if stable**.",
            "INR does not measure DOAC effect.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Drain or treat the tooth**; this is the cure.",
            "Pain: **ibuprofen 400 mg with paracetamol** 500 mg to 1 g.",
            "Antibiotic only for fever, spread, low immunity or delayed drainage.",
            "**Amoxicillin 500 mg three times daily for 3-7 days**.",
            "Avulsed permanent tooth: **replant now**, or carry it in milk.",
            "Dry socket: rinse, medicated dressing, analgesic; **no antibiotic**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "No response: check drainage, then add **metronidazole** 400-500 mg three times daily.",
            "Penicillin allergy: cephalexin if mild, **azithromycin** if severe.",
            "Replanted tooth: flexible splint for **2 weeks**.",
            "Closed apex: root canal within 2 weeks.",
            "Bleeding: gauze pressure, suture, pack, **tranexamic acid 5%** mouthwash.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Warfarin: go ahead if **INR is below 4**.",
            "DOAC: do not interrupt for 1-3 simple extractions.",
            "Higher risk: **miss** apixaban or dabigatran; **delay** rivaroxaban or edoxaban.",
            "Do not stop aspirin or clopidogrel.",
            "Pregnancy: amoxicillin and paracetamol are suitable; no NSAID from 20 weeks.",
            "Bisphosphonate, denosumab or jaw radiotherapy: hospital dental care first.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Drooling with a raised floor of mouth means **Ludwig's angina**.",
            "Bulging eye and headache mean **cavernous sinus** spread.",
            "Chest pain after neck infection suggests mediastinitis.",
            "A socket not healed by **3-4 weeks** needs a biopsy.",
            "A missing tooth with cough may have been inhaled.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Avulsed tooth: dentist **within the hour**.",
            "Abscess: review at 48-72 hours.",
            "Dry socket: redress every 1-3 days until pain settles.",
            "Replanted tooth: 2 and 4 weeks, 3, 6, 12 months, then yearly.",
            "Teach schools about **milk and mouthguards**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Key drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amoxicillin", "500 mg oral three times daily", "3-7 days", "Rash; penicillin allergy"],
            ["Metronidazole", "400-500 mg oral three times daily", "5-7 days", "No alcohol; raises INR"],
            ["Azithromycin", "500 mg day 1, then 250 mg daily", "5 days", "QT prolongation; severe penicillin allergy only"],
            ["Ibuprofen + paracetamol", "400 mg + 500 mg-1 g, 6-8 hourly", "3 days", "No ibuprofen in CKD, ulcer, anticoagulant use"],
            ["Tranexamic acid 5% mouthwash", "10 mL, hold 2 minutes, four times daily", "2 days", "Spit out, do not swallow"],
          ],
        },
        {
          heading: "Blood thinners and extraction",
          columns: ["Drug", "1-3 simple teeth", "Higher-risk work"],
          rows: [
            ["Warfarin", "Go ahead if INR below 4", "Same, limit area, pack and suture"],
            ["Apixaban, dabigatran", "Continue", "Miss the morning dose"],
            ["Rivaroxaban, edoxaban", "Continue", "Delay until 4 hours after bleeding stops"],
            ["Aspirin, clopidogrel", "Continue", "Continue, expect oozing"],
          ],
        },
        {
          heading: "After extraction: which problem?",
          columns: ["Problem", "Timing", "Clue", "Treatment"],
          rows: [
            ["Normal pain", "Day 1", "Clot present, easing", "Analgesic"],
            ["Dry socket", "Days 2-4", "Bare bone, no fever", "Rinse, dressing"],
            ["Infection", "Day 3 onwards", "Pus, fever", "Drain, antibiotic"],
            ["Bleeding", "First 48 hours", "Fresh ooze", "Pressure, suture, pack"],
          ],
        },
      ],
      remember: [
        "**Drain, do not just prescribe**.",
        "**MILK**: Mind the crown, Immediately replant, Liquid storage in milk, Keep under 60 minutes.",
        "The best storage medium is the tooth's own socket.",
        "Baby tooth: never replant.",
        "Dry socket: days 2-4, no fever, no antibiotic.",
        "**INR below 4**: go ahead with local measures.",
        "Trismus plus fever means look for a deep space infection.",
      ],
    },
  },
};

export default revision;
