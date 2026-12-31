import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"dermatology-neonatal-infant-skin": {
    checked: "2026-10",
    updated: [
      "AAP 2019 infantile haemangioma guideline (still the main reference): risk-stratify and refer by 1 month, propranolol 2-3 mg/kg/day",
      "JAMA Otolaryngology 2021 trial: atenolol gave a similar response to propranolol with fewer adverse events",
    ],
    master: {
      heading: "Neonatal and infant skin: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Skin findings in the first 28 days: physiological, transient, infective, birthmarks, genetic or systemic"],
        ["Burden", "About 95-98% of Indian newborns have a skin finding; Mongolian spot commonest; haemangioma 4-5%"],
        ["Milia", "White keratin cysts on the face; Epstein pearls on palate; clear in weeks to months"],
        ["Erythema toxicum", "Day 1-3, term, palms and soles spared, eosinophils, clears in about 1 week"],
        ["Pustular melanosis", "At birth, no redness, neutrophils, leaves brown macules"],
        ["Miliaria", "Heat and over-wrapping; cool the baby"],
        ["Port-wine stain", "Flat, permanent, GNAQ; V1 site means Sturge-Weber; pulsed dye laser"],
        ["Haemangioma", "Appears by 4 weeks, 80% of size by 3 months, stops by 5 months, involutes by about 4 years"],
        ["High risk", "Life, function, ulcer, structural anomaly, disfigurement - refer by 1 month"],
        ["Tests", "Smear, KOH, PCR; liver ultrasound if five or more; MRI and echo for PHACE"],
        ["Propranolol", "1 mg/kg/day rising to 2-3 mg/kg/day in 2 doses with feeds, at least 6 months"],
        ["Must not miss", "Herpes, scalded skin, syphilis, candidiasis, purpura"],
        ["Counsel", "Document marks, no squeezing, stop propranolol when not feeding"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Newborn with pustules or blisters",
        steps: [
          { label: "Is the baby well, term and feeding?", detail: "Check temperature, tone, breathing", tone: "decision" },
          { label: "Unwell, preterm or grouped vesicles", detail: "Admit; culture, PCR; IV antibiotics and aciclovir 20 mg/kg every 8 hours", tone: "warn" },
          { label: "Well: when did it start?", detail: "Birth: pustular melanosis. Day 1-3: erythema toxicum. Week 2-3: cephalic pustulosis", tone: "decision" },
          { label: "Smear if in doubt", detail: "Eosinophils, neutrophils, cocci, yeast or giant cells" },
          { label: "Benign: reassure", detail: "No creams; review if feeding falls or fever appears", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Infantile haemangioma: what to do",
        steps: [
          { label: "Red mark growing after birth", detail: "Photograph, measure, count lesions" },
          { label: "Any of the five risks?", detail: "Life, function, ulcer, structural anomaly, disfigurement", tone: "decision" },
          { label: "No: observe or timolol 0.5%", detail: "1 drop twice daily if thin; review every 2-4 weeks to 3 months", tone: "good" },
          { label: "Yes: refer by 1 month of age", detail: "Liver ultrasound if five or more; MRI, MRA and echo if PHACE", tone: "warn" },
          { label: "Propranolol 1 mg/kg/day in 2 doses", detail: "Raise to 2-3 mg/kg/day; heart rate and BP at 1 and 2 hours" },
          { label: "Continue at least 6 months, then taper", detail: "Rebound in about 10-25%", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Haemangioma versus port-wine stain",
        columns: ["Feature", "Infantile haemangioma", "Port-wine stain"],
        rows: [
          ["Nature", "Benign tumour, GLUT-1 positive", "Capillary malformation, GNAQ"],
          ["At birth", "Absent or faint", "Fully present"],
          ["Surface", "Raised, bright red or blue", "Flat, pink to purple"],
          ["Course", "Grows, then involutes", "Permanent, thickens"],
          ["Syndrome", "PHACE, LUMBAR", "Sturge-Weber"],
          ["Treatment", "Propranolol", "Pulsed dye laser"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Neonatal skin conditions appear at birth or in the first **28 days**.",
            "About **95-98%** of Indian newborns show a skin finding; most are harmless.",
            "**Mongolian spot** is the commonest birthmark in Indian babies.",
            "**Infantile haemangioma** affects 4-5% of infants.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Milia** are keratin-filled follicular cysts.",
            "**Erythema toxicum** is follicle-centred, so palms and soles are spared.",
            "**Miliaria** is a blocked sweat duct; deeper block gives a redder rash.",
            "**Haemangioma** is GLUT-1 positive endothelium driven by hypoxia and VEGF.",
            "**Preterm skin** absorbs topical drugs and loses water and heat.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Five groups: physiological, transient, infective, birthmark, genetic or systemic.",
            "Vascular marks are **tumours** (haemangioma) or **malformations** (port-wine stain).",
            "Haemangioma: superficial, deep or mixed; localised, segmental or multifocal.",
            "Congenital naevus: small under **1.5 cm**, large over **20 cm**, giant over 40 cm.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Erythema toxicum**: day 1-3, blotchy redness with central pustule, well term baby.",
            "**Pustular melanosis**: at birth, no redness, leaves brown macules.",
            "**Cephalic pustulosis**: week 2-3, face only, no comedones.",
            "**Salmon patch**: pink, midline; the nape mark often persists.",
            "**Haemangioma**: appears by 4 weeks, reaches 80% of size by 3 months.",
            "**Port-wine stain**: flat, unilateral, permanent.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Grouped vesicles** in the first month are herpes until excluded.",
            "**Palm and sole blisters with snuffles** suggest congenital syphilis.",
            "**Annular rash around the eyes** suggests neonatal lupus; do an ECG.",
            "**Blueberry muffin lesions** suggest congenital infection, haemolysis or malignancy.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Most benign rashes need **no test**.",
            "**Smear**: eosinophils, neutrophils or cocci settles most pustules.",
            "**Liver ultrasound** if there are five or more haemangiomas.",
            "**MRI, MRA, echo and eye check** for suspected PHACE.",
            "**Spinal imaging** for a lumbosacral midline mark.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Reassure** for milia, erythema toxicum, pustular melanosis and Mongolian spots.",
            "**Miliaria**: light cotton clothes and a cool room.",
            "**Thin low-risk haemangioma**: observe, or timolol 0.5% one drop twice daily.",
            "**High-risk haemangioma**: propranolol, rising to 2-3 mg/kg/day in two doses.",
            "Give propranolol **with feeds**; stop if vomiting, wheezing or not feeding.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Rash plus poor feeding or fever**: admit as possible sepsis.",
            "**Neonatal herpes**: aciclovir 20 mg/kg IV every 8 hours for 14-21 days.",
            "**Scalded skin**: IV anti-staphylococcal drug, fluids, warmth, no steroids.",
            "Start propranolol in hospital if under **8 weeks corrected age** or preterm.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer a risky haemangioma **by 1 month of age**.",
            "Refer a **V1 port-wine stain** early for eye pressure and neurology review.",
            "**Document birthmarks** at the first examination.",
            "RBSK and HBNC visits are the public-programme routes for detection.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Propranolol", "1 mg/kg/day oral, raise to 2-3 mg/kg/day in 2 doses", "At least 6 months", "Hypoglycaemia, bradycardia, wheeze"],
            ["Timolol 0.5% gel solution", "1 drop twice daily on lesion", "Until about 6-9 months", "Absorbed; not on ulcers"],
            ["Atenolol", "1 mg/kg once daily oral", "About 6 months, specialist", "Bradycardia; off-label"],
            ["Ketoconazole 2% cream", "Thin layer once or twice daily", "1-2 weeks", "Irritation"],
            ["Aciclovir", "20 mg/kg IV every 8 hours", "14 or 21 days", "Kidney injury; hydrate"],
          ],
        },
        {
          heading: "Transient rashes compared",
          columns: ["Condition", "Onset", "Clue", "Clears"],
          rows: [
            ["Milia", "Birth", "White papules on face", "Weeks to months"],
            ["Erythema toxicum", "Day 1-3", "Eosinophils; palms and soles spared", "About 1 week"],
            ["Pustular melanosis", "Birth", "No redness; brown macules", "Weeks to months"],
            ["Miliaria rubra", "Hot weather", "Red papules in folds", "Days"],
            ["Cephalic pustulosis", "Week 2-3", "Face, no comedones", "By 3 months"],
          ],
        },
        {
          heading: "Birthmark and what to check",
          columns: ["Mark", "Think of", "Check"],
          rows: [
            ["V1 port-wine stain", "Sturge-Weber", "Eye pressure, brain"],
            ["Large facial segmental haemangioma", "PHACE", "MRI, MRA, echo, eyes"],
            ["Beard-area haemangioma", "Airway lesion", "Endoscopy"],
            ["Lumbosacral midline mark", "Spinal dysraphism, LUMBAR", "Spine ultrasound or MRI"],
            ["Six or more cafe-au-lait macules", "NF1", "Eyes, skin, family"],
            ["Five or more haemangiomas", "Liver haemangioma", "Liver ultrasound"],
          ],
        },
      ],
      remember: [
        "**PHACE**: Posterior fossa, Haemangioma, Arterial, Cardiac, Eye (plus Sternal).",
        "Haemangioma **grows then goes**; port-wine stain **stays and thickens**.",
        "**White is milia, yellow is sebaceous, red after heat is miliaria.**",
        "**Beard = airway, V1 = eye and brain, sacrum = spine.**",
        "Propranolol: **no feed, no dose.**",
        "Kasabach-Merritt is **never** from infantile haemangioma.",
      ],
    },
  },
"dermatology-keloid-scars": {
    checked: "2026-10",
    updated: [
      "KECORT international e-Delphi 2024: triamcinolone 40 mg/mL preferred, about 80 mg a month at most, 4-week intervals, blanching as endpoint",
      "AAFP review December 2024: start preventive steroid injection 10-14 days after surgery; botulinum toxin promising",
    ],
    master: {
      heading: "Keloid and hypertrophic scar: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Keloid grows beyond the wound; hypertrophic scar stays within it"],
        ["Who and where", "Age 10-30, darker skin; earlobe, chest, shoulder, upper back"],
        ["Causes", "Piercing, acne, surgery, burns, BCG; tension, infection, genes, pregnancy"],
        ["Mechanism", "Persistent reticular dermal inflammation, TGF-beta 1 and 2, excess collagen"],
        ["Histology", "Keloid: hyalinised haphazard collagen. Hypertrophic: parallel collagen, myofibroblast nodules"],
        ["Score", "Vancouver Scar Scale 0-13; POSAS adds symptoms"],
        ["Mimics", "Dermatofibrosarcoma, sarcoidosis, histoid leprosy, Marjolin ulcer"],
        ["First line", "Triamcinolone 10-40 mg/mL into the lesion every 3-6 weeks, plus silicone or pressure"],
        ["Second line", "5-FU with triamcinolone, cryotherapy, laser, botulinum toxin"],
        ["Surgery", "Never alone; add triamcinolone from 10-14 days, pressure or radiotherapy"],
        ["Prevention", "Avoid wounds, low tension, silicone 12 hours a day for 2-3 months"],
        ["Follow-up", "Every 3-6 weeks in treatment; 2 years after excision"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Raised scar: from diagnosis to treatment",
        steps: [
          { label: "Raised firm scar", detail: "Measure, photograph, score symptoms" },
          { label: "Odd features?", detail: "No injury, fixed, ulcer, rapid growth: biopsy", tone: "warn" },
          { label: "Beyond the wound margin?", detail: "No: hypertrophic scar. Yes: keloid", tone: "decision" },
          { label: "Hypertrophic: silicone, pressure, massage", detail: "12 hours a day for 2-3 months; steroid if symptomatic", tone: "good" },
          { label: "Keloid: triamcinolone 10-40 mg/mL", detail: "Every 3-6 weeks; check glucose, BP, pregnancy" },
          { label: "Not flat after 4-6 sessions: refer", detail: "5-FU mix, cryotherapy, or excision with radiotherapy", tone: "decision" },
        ],
      },
      {
        kind: "ladder",
        heading: "Keloid treatment ladder",
        steps: [
          { label: "Prevent", detail: "Avoid piercing; silicone and tape on fresh scars", tone: "good" },
          { label: "Intralesional triamcinolone", detail: "10-40 mg/mL every 3-6 weeks" },
          { label: "Add 5-FU or cryotherapy", detail: "5-FU 50 mg/mL 0.9 mL with triamcinolone 40 mg/mL 0.1 mL" },
          { label: "Excision with adjuvant", detail: "Triamcinolone from day 10-14, pressure clip" },
          { label: "Excision with radiotherapy", detail: "Within 24-48 hours; not in pregnancy or children", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Keloid versus hypertrophic scar",
        columns: ["Feature", "Keloid", "Hypertrophic scar"],
        rows: [
          ["Border", "Beyond the wound", "Within the wound"],
          ["Starts", "Months to years", "4-8 weeks"],
          ["Course", "Persists or grows", "Flattens in 1-2 years"],
          ["Sites", "Ear, chest, shoulder", "Joints, tension areas"],
          ["Excision alone", "Recurs 45-100%", "Low recurrence"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Keloid** grows beyond the wound and does not regress.",
            "**Hypertrophic scar** stays within the wound and often flattens.",
            "Peak age is **10-30 years**; darker skin has higher risk.",
            "Common sites: **earlobe, chest, shoulder, upper back**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Piercing, acne, surgery, burns and BCG vaccination are usual triggers.",
            "**Tension**, infection and healing beyond 3 weeks raise the risk.",
            "**Family history**, puberty and pregnancy also matter.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The driver is **persistent inflammation in the reticular dermis**.",
            "**TGF-beta 1 and 2** stimulate fibroblasts and collagen.",
            "**Keloid** shows thick, glassy, haphazard collagen.",
            "**Hypertrophic scar** shows parallel collagen and myofibroblast nodules.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Itch, pain and a red edge mean an **active lesion**.",
            "Keloid is firm, shiny and hairless with **claw-like extensions**.",
            "Test joint movement for **contracture**.",
            "Record size, height, symptoms and a photograph at each visit.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Dermatofibrosarcoma protuberans**: hard, fixed, no injury; biopsy.",
            "**Marjolin ulcer**: ulcer in an old burn scar; biopsy.",
            "**Histoid leprosy** and scar sarcoidosis can look like keloid.",
            "A **typical keloid is not biopsied**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Triamcinolone 10-40 mg/mL** into the lesion every 3-6 weeks.",
            "Use a 1 mL syringe and **25-27 gauge** needle.",
            "Inject **inside** the lesion until it blanches; never into fat.",
            "Expert limit is about **80 mg a month**.",
            "Check glucose, blood pressure and pregnancy first.",
            "Add silicone or pressure.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**5-FU with triamcinolone** if steroid alone fails; never in pregnancy.",
            "**Cryotherapy** suits small lesions but can lighten Indian skin.",
            "**Excision alone recurs in 45-100%**; always add adjuvant treatment.",
            "**Radiotherapy** starts within 24-48 hours of excision in selected adults.",
            "**Pressure clip** for months after earlobe surgery.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Steroid causes **atrophy, telangiectasia and colour loss**.",
            "Systemic effects: high glucose, irregular periods, Cushing features.",
            "Contracture over a joint needs early surgical referral.",
            "Ulceration or rapid growth needs a biopsy.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer if not better after **4-6 sessions**, or if large, facial or multiple.",
            "Follow for **2 years** after excision.",
            "Tell the patient the aim is a flat, painless scar, not normal skin.",
            "Prevention: **silicone 12 hours a day for 2-3 months** after wound closure.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**KECORT 2024**: triamcinolone 40 mg/mL, 4-week intervals, blanching endpoint.",
            "**AAFP 2024**: preventive injections work best from 10-14 days after surgery.",
            "Botulinum toxin looks promising but trials are small and it is costly.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Triamcinolone acetonide", "10-40 mg/mL into lesion", "Every 3-6 weeks until flat", "Atrophy, colour loss, high glucose"],
            ["5-FU with triamcinolone", "0.9 mL of 50 mg/mL with 0.1 mL of 40 mg/mL", "Every 1-4 weeks", "Ulcer, pigment; not in pregnancy"],
            ["Silicone gel or sheet", "On closed scar, 12 hours or more a day", "2-3 months", "Sweat rash"],
            ["Verapamil", "2.5 mg/mL into lesion", "Every 3-4 weeks", "Pain; heart block"],
          ],
        },
        {
          heading: "Keloid versus hypertrophic scar",
          columns: ["Feature", "Keloid", "Hypertrophic scar"],
          rows: [
            ["Margin", "Beyond the wound", "Within the wound"],
            ["Onset", "3 months to years", "4-8 weeks"],
            ["Course", "Persists", "Flattens"],
            ["Collagen", "Hyalinised, haphazard", "Parallel, myofibroblasts"],
            ["Excision alone", "Recurs 45-100%", "Low recurrence"],
          ],
        },
        {
          heading: "Do not miss",
          columns: ["Mimic", "Clue", "Test"],
          rows: [
            ["Dermatofibrosarcoma protuberans", "Fixed, no injury, grows on treatment", "Deep biopsy, CD34"],
            ["Marjolin ulcer", "Ulcer in burn scar", "Edge biopsy"],
            ["Histoid leprosy", "Shiny nodules, no injury", "Slit-skin smear"],
            ["Scar sarcoidosis", "Old scar turns red-purple", "Biopsy, chest X-ray"],
          ],
        },
      ],
      remember: [
        "**Keloid crosses the border; hypertrophic scar respects it.**",
        "**SICPR**: Silicone, Injection, Cryotherapy, Pressure, Radiotherapy after surgery.",
        "**In the lesion, not under it.**",
        "**Never excise alone.**",
        "**Ears respond, chests relapse.**",
        "Steroid after surgery: **day 10 to 14**.",
      ],
    },
  },
"dermatology-dermatology-procedures": {
    checked: "2026-10",
    updated: [
      "2025 advisory statement (Dermatologic Surgery): targeted antibiotic prophylaxis only; no routine cover for leg wounds healing by secondary intention",
      "CHEST 2022: continue aspirin, warfarin and usually DOACs for minor skin procedures",
    ],
    master: {
      heading: "Office dermatology procedures: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Two rules", "Scrape before you treat; diagnose before you destroy"],
        ["KOH mount", "Active edge; 10% skin, 20-40% nail; 10-20 minutes; 10x then 40x"],
        ["KOH findings", "Septate hyphae; spaghetti and meatballs; budding yeast with pseudohyphae"],
        ["Other tests", "Wood's lamp 365 nm, Tzanck smear, slit-skin smear, scabies scraping"],
        ["Biopsy types", "Shave for surface, punch 4 mm for rashes, incisional for deep, excisional for suspected melanoma"],
        ["Blister biopsy", "Histology from the edge; immunofluorescence from skin beside it in Michel medium"],
        ["Anaesthesia", "Lignocaine 3 mg/kg plain (US label 4.5), 7 mg/kg with adrenaline; 1% is 10 mg/mL"],
        ["Cryotherapy", "-196 degrees C, fast freeze, slow thaw, 1-2 mm rim, 5-15 seconds by lesion"],
        ["Electrocautery", "Hot wire, no current in the patient; lowest setting; send tissue"],
        ["Precautions", "Pacemaker, spirit fire, smoke, cold disease, keloid, brown skin"],
        ["Emergencies", "Faint: lie flat. Anaphylaxis: adrenaline 0.5 mg IM. Toxicity: 20% lipid 1.5 mL/kg"],
        ["Aftercare", "Petrolatum, sutures out: face 5-7 days, arms 7-10, trunk 7-14, legs 10-14"],
        ["Records", "Consent, settings, biopsy register, biomedical waste colours"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Which procedure for this lesion?",
        steps: [
          { label: "Look, feel, and use a dermatoscope if available", detail: "Ask: do I know what this is?" },
          { label: "Scaly rash: KOH mount first", detail: "10% skin, 20-40% nail", tone: "decision" },
          { label: "Changing, dark or ulcerated lesion", detail: "Excise with about a 2 mm margin or refer; do not destroy", tone: "warn" },
          { label: "Unexplained rash: 4 mm punch", detail: "Add immunofluorescence if blistering" },
          { label: "Certain benign lesion: treat", detail: "Cryotherapy, cautery, curettage or TCA", tone: "good" },
          { label: "Read the report and match it", detail: "Mismatch: call the pathologist or repeat", tone: "decision" },
        ],
      },
      {
        kind: "flow",
        heading: "Punch biopsy step by step",
        steps: [
          { label: "Consent, mark, photograph", detail: "Continue aspirin and warfarin" },
          { label: "Clean and inject 1% lignocaine", detail: "Maximum 3 mg/kg plain (US label 4.5); wait 7-10 minutes if adrenaline is added" },
          { label: "Stretch across tension lines, rotate into fat", detail: "4 mm punch held upright" },
          { label: "Lift without crushing, cut the base", tone: "warn" },
          { label: "Right container, label at bedside", detail: "Formalin, Michel medium or saline", tone: "decision" },
          { label: "Suture if 4 mm or more", detail: "Pressure, petrolatum, removal date", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Cryotherapy versus electrocautery",
        columns: ["Feature", "Cryotherapy", "Electrocautery"],
        rows: [
          ["Works by", "Ice crystals, vessel clotting", "Heat from a hot wire"],
          ["Anaesthesia", "Usually none", "Local or topical"],
          ["Best for", "Warts, keratoses", "Skin tags, filiform warts, bleeding"],
          ["Main harm", "Blister, pale marks", "Scar, dark marks, smoke"],
          ["Avoid in", "Cold urticaria, poor circulation", "Wet spirit on skin"],
          ["Specimen", "None", "Only if curetted"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "These are short clinic procedures for **diagnosis or treatment** under local anaesthesia.",
            "**Scrape before you treat** a scaly rash.",
            "**Never destroy a lesion** you have not diagnosed.",
            "Every tissue removed goes for **histology**.",
          ],
        },
        {
          title: "How the procedures work",
          points: [
            "**KOH** dissolves keratin but not the fungal wall.",
            "**Cryotherapy** kills by ice crystals and vessel clotting: fast freeze, slow thaw.",
            "**Melanocytes die at about -5 degrees C**, so brown skin turns pale.",
            "**Electrocautery** is a hot wire; no current enters the patient.",
            "**Electrosurgery** passes high-frequency current through tissue.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Scrape the **active edge**, not the centre.",
            "Use **10% KOH for skin** and 20-40% for nails.",
            "**Septate branching hyphae** mean dermatophyte infection.",
            "**Spaghetti and meatballs** means pityriasis versicolor.",
            "**Tzanck smear**: giant cells in herpes, acantholytic cells in pemphigus.",
            "**Wood's lamp**: coral-red erythrasma, blue-white vitiligo.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Shave** for raised surface lesions.",
            "**Punch 4 mm** for rashes, leprosy, lupus and hair loss.",
            "**Incisional** for panniculitis and large tumours.",
            "**Excisional** with about 2 mm margin for suspected melanoma.",
          ],
        },
        {
          title: "Anaesthesia and safety",
          points: [
            "**Lignocaine**: 3 mg/kg plain (US label 4.5), 7 mg/kg with adrenaline; 1% is 10 mg/mL.",
            "**Do not stop** aspirin, clopidogrel or warfarin for minor procedures.",
            "Antibiotic prophylaxis is **not routine**; reserve it for high-risk patients.",
            "Let spirit **dry before cautery** to prevent fire.",
            "**Pacemaker**: use hot-wire or bipolar cautery.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Liquid nitrogen** is at -196 degrees C; freeze to a 1-2 mm white rim.",
            "Freeze most benign lesions for **5-15 seconds**, counted from full white.",
            "Repeat **warts every 2-3 weeks**.",
            "**Cautery** suits skin tags, filiform warts and bleeding points; use the lowest setting.",
            "**TCA** is the cheap choice where liquid nitrogen is absent.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Faint**: slow pulse; lay flat and raise the legs.",
            "**Anaphylaxis**: adrenaline 0.5 mg IM in the outer thigh.",
            "**Lignocaine toxicity**: stop, oxygen, 20% lipid emulsion 1.5 mL/kg IV.",
            "**Needle-stick**: HIV prophylaxis within 2 hours, never after 72 hours.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Cryotherapy: **blister, pale marks**, nail and nerve injury.",
            "Cautery: **scar, keloid, dark marks**.",
            "Suspect infection if pain or redness increases after **day 3**.",
            "A nodule that returns after cautery needs histology.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer suspected **melanoma**, and lesions of eyelid, lip or nerve danger zones.",
            "Remove sutures: face **5-7 days**, arms 7-10, trunk 7-14, legs 10-14.",
            "Keep a **biopsy register** and give a date for the report.",
            "Waste: tissue yellow, gloves red, sharps white, glass blue.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1% plain", "Infiltrate, up to 3 mg/kg (US label 4.5)", "30-60 minutes", "Toxicity in excess"],
            ["Lignocaine with adrenaline", "Infiltrate, up to 7 mg/kg", "2-3 hours", "Poor digital circulation"],
            ["Lignocaine-prilocaine cream", "Under occlusion, 60 minutes before", "Single use", "Methaemoglobinaemia in infants"],
            ["Trichloroacetic acid", "Tiny amount on lesion", "Repeat in 1-2 weeks", "Burn, scar"],
            ["Amoxicillin", "2 g orally, only if indicated", "Once, 30-60 minutes before", "Penicillin allergy"],
          ],
        },
        {
          heading: "Biopsy choice and container",
          columns: ["Situation", "Biopsy", "Container"],
          rows: [
            ["Unexplained rash", "4 mm punch of a fresh lesion", "10% formalin"],
            ["Blistering disease, histology", "Edge of new blister", "10% formalin"],
            ["Blistering disease, immunofluorescence", "Normal skin beside blister", "Michel medium"],
            ["Suspected melanoma", "Excision with 2 mm margin", "10% formalin"],
            ["Chronic ulcer", "Edge, plus tissue for culture", "Formalin and sterile saline"],
          ],
        },
        {
          heading: "Reading the KOH mount",
          columns: ["Finding", "Meaning"],
          rows: [
            ["Long branching septate hyphae", "Dermatophyte"],
            ["Short hyphae with round spores", "Pityriasis versicolor"],
            ["Budding yeast with pseudohyphae", "Candida"],
            ["Mosaic lines along cell borders", "Artefact"],
          ],
        },
      ],
      remember: [
        "**KOH: edge, ten, wait, low, high.**",
        "**Fast freeze, slow thaw.**",
        "**Edge for histology, beside for immunofluorescence, never formalin.**",
        "**1% means 10 mg per mL.**",
        "**Hot wire is the pacemaker-friendly cautery.**",
        "**Slow pulse is a faint; fast pulse and wheeze is anaphylaxis.**",
      ],
    },
  },
};

export default revision;
