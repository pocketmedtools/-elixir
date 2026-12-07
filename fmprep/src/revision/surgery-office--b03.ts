import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-pilonidal-sinus": {
    checked: "2026-10",
    updated: [
      "ASCRS Clinical Practice Guideline for Pilonidal Disease 2019 (current): off-midline drainage, no routine antibiotics, avoid midline closure",
      "German S3 guideline on pilonidal disease 2020 update: minimally invasive pit excision for limited disease, off-midline flaps for extensive or recurrent disease",
      "Laser hair removal added as a post-operative adjunct (ASCRS 2019, low-moderate evidence)",
    ],
    master: {
      heading: "Pilonidal sinus on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acquired hair-containing sinus of the natal cleft, lined by granulation tissue, opening through midline pits"],
        ["Epidemiology", "About 26/100,000; male:female 3-4:1; age 15-30; 'jeep driver's disease'"],
        ["Risk factors", "Hirsute, obese, deep cleft, prolonged sitting, poor hygiene, family history"],
        ["Pathogenesis", "Karydakis triad: hair, force, vulnerability; foreign-body granuloma; secondary infection"],
        ["Classification", "Tezel I pits, II abscess, III limited, IV extensive, V recurrent"],
        ["Clinical features", "Abscess at upper cleft or chronic discharge; midline pits with hair; lateral cephalad opening"],
        ["Must examine", "DRE and proctoscopy to exclude fistula-in-ano"],
        ["Differentials", "Fistula-in-ano, hidradenitis, furuncle, Crohn's, TB sinus, sacral dimple in infants"],
        ["Investigations", "Clinical; glucose; culture if complicated; USG/MRI if complex; histology if long-standing"],
        ["Abscess", "Off-midline I&D under LA; antibiotics only for cellulitis, sepsis, diabetes, immunosuppression"],
        ["Chronic limited", "Pit picking, Gips trephine, EPSiT, laser"],
        ["Extensive or recurrent", "Off-midline flap: Karydakis, Bascom cleft lift, Limberg; avoid midline closure"],
        ["Prevention", "Hair removal (shave or laser), hygiene, weight loss, breaks from sitting"],
        ["Complications", "Recurrence, wound breakdown, rarely squamous cell carcinoma"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Natal cleft swelling or discharge",
        caption: "From presentation to the right treatment",
        steps: [
          { label: "Young man with pain or discharge at the upper cleft", detail: "Look for midline pits with hair tufts", tone: "neutral" },
          { label: "DRE and proctoscopy", detail: "Internal opening means fistula-in-ano, not pilonidal", tone: "decision" },
          { label: "Asymptomatic pits only?", detail: "Observe; hair removal and hygiene", tone: "good" },
          { label: "Fluctuant tender swelling: abscess", detail: "Off-midline I&D under LA", tone: "warn" },
          { label: "Chronic discharging sinus", detail: "Refer for definitive surgery after 4-6 weeks", tone: "decision" },
          { label: "Hard, ulcerated, bleeding long-standing sinus", detail: "Biopsy for squamous cell carcinoma", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder by extent of disease",
        steps: [
          { label: "Hair removal, hygiene, weight loss", detail: "All patients, including asymptomatic pits", tone: "good" },
          { label: "Off-midline incision and drainage", detail: "Acute abscess; antibiotics only if cellulitis or sepsis", tone: "neutral" },
          { label: "Pit picking or Gips trephine", detail: "Limited disease; day care under LA", tone: "neutral" },
          { label: "EPSiT or laser ablation", detail: "Minimally invasive; long-term data limited", tone: "decision" },
          { label: "Laying open or excision, secondary healing", detail: "Low recurrence; 6-8 weeks to heal", tone: "neutral" },
          { label: "Off-midline flap", detail: "Karydakis, Bascom cleft lift, Limberg: extensive or recurrent", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Pilonidal sinus vs fistula-in-ano vs hidradenitis",
        columns: ["Feature", "Pilonidal sinus", "Fistula-in-ano", "Hidradenitis"],
        rows: [
          ["Site", "Natal cleft, 4-8 cm above anus", "Within 5 cm of anal verge", "Axilla, groin, perineum"],
          ["Key sign", "Midline pits with hair", "Internal opening in anal canal", "Bridged scars, multiple nodules"],
          ["Tract direction", "Cephalad", "Toward anal canal", "Interconnected sinuses"],
          ["Test", "Clinical", "Proctoscopy, MRI", "Clinical, Hurley stage"],
          ["Treatment", "Drainage, pit excision, flap", "Fistulotomy, seton", "Medical, then excision"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pilonidal sinus** is an acquired hair-containing sinus in the natal cleft.",
            "It opens through **midline pits** 4-8 cm above the anus.",
            "Commonest in **young hirsute men** aged 15-30; male:female about 3-4:1.",
            "Called **jeep driver's disease** after World War II soldiers.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Karydakis triad**: loose hair, force that inserts it, and vulnerable skin.",
            "Risks: **obesity**, deep cleft, hirsutism, prolonged sitting, poor hygiene, family history.",
            "Interdigital sinus is the **barber's** occupational disease.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Hair enters **root first** into enlarged follicles and cannot back out.",
            "It causes a **foreign-body granuloma**, then infection forms an abscess.",
            "Pus tracks **cephalad in 90%** and opens laterally.",
            "Midline wounds heal badly from **friction, moisture and tension**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Tezel I** asymptomatic pits; **II** acute abscess; **III** limited disease.",
            "**Tezel IV** extensive disease; **V** recurrent disease.",
            "Complex disease needs an **off-midline flap**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Abscess: painful swelling at the upper cleft, worse on **sitting**.",
            "Chronic sinus: intermittent **discharge** staining clothes.",
            "Sign: midline pits with a **tuft of hair**; lateral secondary opening.",
            "Always do **DRE and proctoscopy** to exclude fistula-in-ano.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; check blood glucose.",
            "Pus culture only for complicated or recurrent abscess.",
            "**Ultrasound or MRI** for complex disease or suspected fistula.",
            "Send histology of long-standing tracts to exclude **carcinoma**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Asymptomatic pits: **no surgery**, only hair removal and hygiene.",
            "Abscess: **off-midline incision and drainage** under local anaesthesia.",
            "Antibiotics only for **cellulitis, sepsis, diabetes or immunosuppression**.",
            "Shave or use depilatory cream around the wound **weekly**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Limited chronic disease: **pit picking**, Gips trephine, EPSiT or laser.",
            "Extensive or recurrent: **Karydakis, Bascom cleft lift or Limberg** flap.",
            "**Avoid primary midline closure**; it has the highest recurrence.",
            "Laying open heals in **6-8 weeks** but recurs rarely.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Recurrence, wound breakdown, seroma and flap necrosis.",
            "Hard ulcerated chronic sinus may be **squamous cell carcinoma**.",
            "Crepitus or skin necrosis suggests **necrotising infection**.",
            "Sacral dimple in an infant is **dysraphism**; never probe it.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer chronic, recurrent or suspicious sinuses for **definitive surgery**.",
            "Review drained abscess at **48-72 hours**, then weekly.",
            "Continue **hair removal** after healing; laser epilation helps.",
            "Follow for **5 years**, when most recurrences appear.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for pilonidal disease",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1-2%", "Max 3 mg/kg plain, 7 mg/kg with adrenaline", "Single procedure", "Toxicity; field block around pus"],
            ["Amoxicillin-clavulanate", "625 mg oral TDS", "5-7 days if cellulitis", "Diarrhoea, rash, cholestasis"],
            ["Cephalexin plus metronidazole", "500 mg QID plus 400 mg TDS oral", "5-7 days", "GI upset; avoid alcohol"],
            ["Clindamycin", "300-450 mg oral QID", "5-7 days", "C. difficile colitis"],
            ["Ceftriaxone plus metronidazole", "1-2 g IV daily plus 500 mg IV 8-hourly", "Until sepsis settles", "Allergy"],
            ["Ibuprofen", "400 mg oral 8-hourly", "3-5 days", "Gastritis, avoid in CKD"],
          ],
        },
        {
          heading: "Tezel classification",
          columns: ["Type", "Description", "Treatment"],
          rows: [
            ["I", "Asymptomatic pits", "Observe"],
            ["II", "Acute abscess", "Off-midline I&D"],
            ["III", "Pits plus one lateral opening", "Pit picking, trephine, EPSiT"],
            ["IV", "Extensive, many openings", "Off-midline flap or laying open"],
            ["V", "Recurrent", "Off-midline flap"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Fistula-in-ano", "Opening near anus, internal opening", "Proctoscopy, MRI"],
            ["Hidradenitis suppurativa", "Axilla and groin, bridged scars", "Clinical"],
            ["Furuncle", "Single follicle, necrotic core", "Clinical"],
            ["Perianal Crohn's", "Multiple fistulae, diarrhoea", "Colonoscopy"],
            ["Squamous cell carcinoma", "Hard ulcerated chronic sinus", "Biopsy"],
          ],
        },
      ],
      remember: [
        "**Acquired**, not congenital: hair roots point inward.",
        "**Hair, force, vulnerability** - Karydakis triad.",
        "Midline pits, **lateral cephalad** secondary opening.",
        "Drain **off the midline**; never close in the midline.",
        "Flaps to name: **Karydakis, Bascom, Limberg**.",
        "**DRE first** - exclude fistula-in-ano.",
        "Asymptomatic pits: **leave alone**.",
      ],
    },
  },
  "surgery-office-lumps-bumps-ganglion": {
    checked: "2026-10",
    updated: [
      "WHO Classification of Soft Tissue and Bone Tumours 5th edition 2020: atypical lipomatous tumour defined by MDM2 amplification",
      "NICE NG12 (current version): urgent ultrasound within 2 weeks for an unexplained enlarging lump",
      "ESMO-EURACAN-GENTURIS sarcoma guideline 2021: MRI then core biopsy before surgery for lumps over 5 cm or deep",
      "ACR Appropriateness Criteria Soft-Tissue Masses 2022: ultrasound or radiograph first, MRI for indeterminate masses",
    ],
    master: {
      heading: "Lipoma, epidermoid cyst and ganglion on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Lipoma - definition", "Benign encapsulated tumour of mature fat; the universal tumour"],
        ["Lipoma - signs", "Soft, lobulated, slip sign, skin free, pseudofluctuant, not transilluminant"],
        ["Epidermoid cyst - definition", "Keratin-filled squamous-lined cyst; 'sebaceous cyst' is a misnomer"],
        ["Epidermoid cyst - signs", "Punctum, fixed to skin, mobile on deep tissue, indents on pressure"],
        ["Ganglion - definition", "Mucin-filled pseudocyst with a stalk to joint capsule or tendon sheath"],
        ["Ganglion - signs", "Tense, smooth, transilluminant, fixed deep, firmer on wrist flexion"],
        ["Ganglion sites", "Dorsal wrist 60-70% (scapholunate), volar 18-20%, seed 10-12%, mucous cyst at DIP"],
        ["Sarcoma red flags", "Over 5 cm, deep to fascia, growing, painful, recurrent"],
        ["Investigations", "Clinical; ultrasound if unsure; MRI if deep or large; core biopsy at sarcoma centre"],
        ["Lipoma treatment", "Reassure or excise with intact capsule under LA; large or deep to theatre"],
        ["Cyst treatment", "Excise with punctum and intact wall; inflamed - drain now, excise in 4-6 weeks"],
        ["Ganglion treatment", "Observe (half resolve); aspirate (50-60% recur); excise stalk (10-20% recur)"],
        ["Complications", "Recurrence, haematoma, Cock's peculiar tumour, radial artery injury"],
        ["Referral", "Red-flag lumps, volar or recurrent ganglion, infected lump with sepsis"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to a subcutaneous lump in the OPD",
        caption: "Decide office treatment or referral",
        steps: [
          { label: "History and examination of the lump", detail: "Size, depth, growth, pain, punctum, slip sign, transillumination", tone: "neutral" },
          { label: "Any sarcoma red flag?", detail: "Over 5 cm, deep, growing, painful, recurrent", tone: "decision" },
          { label: "Red flag present", detail: "Ultrasound within 2 weeks, MRI, refer to sarcoma service", tone: "warn" },
          { label: "No red flag, typical lipoma or cyst", detail: "Reassure or office excision with histology", tone: "good" },
          { label: "Diagnosis uncertain", detail: "Ultrasound before any excision", tone: "decision" },
          { label: "Suspicious imaging", detail: "Core biopsy at sarcoma centre, never office excision", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Ganglion treatment ladder",
        steps: [
          { label: "Reassurance and observation", detail: "About half resolve over a few years", tone: "good" },
          { label: "Splint for symptomatic flare", detail: "Short-term only; does not cure", tone: "neutral" },
          { label: "Aspiration with 18-19 G needle", detail: "Recurrence 50-60%; no steroid; not volar blind", tone: "neutral" },
          { label: "Open or arthroscopic excision", detail: "Remove stalk with capsular cuff; recurrence 10-20%", tone: "decision" },
          { label: "Revision surgery for recurrence", detail: "Hand surgeon; image for occult or atypical lesion", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Lipoma vs epidermoid cyst vs ganglion",
        columns: ["Feature", "Lipoma", "Epidermoid cyst", "Ganglion"],
        rows: [
          ["Skin", "Free", "Fixed at punctum", "Free"],
          ["Deep attachment", "Mobile", "Mobile", "Fixed"],
          ["Consistency", "Soft, lobulated", "Firm, putty-like", "Tense, rubbery"],
          ["Special sign", "Slip sign", "Punctum", "Transillumination"],
          ["Treatment", "Excise with capsule", "Excise with wall", "Observe or aspirate"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Lipoma**: benign encapsulated tumour of mature fat, the commonest soft-tissue tumour.",
            "**Epidermoid cyst**: keratin-filled squamous-lined cyst; 'sebaceous cyst' is a misnomer.",
            "**Pilar cyst**: scalp cyst from the hair sheath, no punctum, often familial.",
            "**Ganglion**: mucin-filled pseudocyst attached to joint capsule or tendon sheath.",
            "Benign soft-tissue lumps outnumber sarcomas about **100 to 1**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Lipoma sites: subcutaneous, subfascial, intermuscular, intramuscular and retroperitoneal.",
            "**Atypical lipomatous tumour** is MDM2-amplified and locally aggressive.",
            "Ganglia: **dorsal wrist 60-70%**, volar 18-20%, seed 10-12%, mucous cyst at DIP.",
            "Multiple lipomas: familial lipomatosis, **Dercum** (painful), **Madelung** (alcohol).",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Lipoma: soft, lobulated, **slip sign**, skin free, not transilluminant.",
            "Epidermoid cyst: **punctum**, fixed to skin, mobile on deep tissue.",
            "Ganglion: tense, smooth, **transilluminant**, firmer on wrist flexion.",
            "Seed ganglion: pea-sized tender lump at the palmar finger crease.",
            "Volar ganglion: check **radial pulse and Allen test** first.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Liposarcoma**: deep, large, growing or painful.",
            "Neurofibroma: moves side to side, not along the nerve.",
            "Dermoid: childhood, at lines of fusion, outer eyebrow.",
            "Ganglion mimics: giant cell tumour of sheath, aneurysm, carpal boss.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Typical small superficial lumps need **no test**.",
            "**Ultrasound** first for uncertain lumps; within 2 weeks if enlarging.",
            "**MRI** for deep or over 5 cm lumps.",
            "**Core biopsy** at a sarcoma centre, never office excision biopsy.",
            "Send **every specimen** for histopathology.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Lipoma: reassure, or excise under LA with **capsule intact**.",
            "Epidermoid cyst: excise with an ellipse including the **punctum** and whole wall.",
            "Inflamed cyst: **drain now**, excise wall after 4-6 weeks.",
            "Antibiotics only for **surrounding cellulitis**.",
            "Ganglion: **observe**; about half disappear.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Ganglion aspiration with 18-19 G needle; **recurs in 50-60%**.",
            "No benefit from steroid; never use **book rupture**.",
            "Excision of ganglion stalk in theatre; **recurs in 10-20%**.",
            "Large or deep lipomas go to theatre; suspected sarcoma to an MDT.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Recurrence if lipoma capsule or cyst wall is left behind.",
            "**Cock's peculiar tumour**: ulcerated cyst that mimics squamous carcinoma.",
            "Red flags: **over 5 cm, deep, growing, painful, recurrent**.",
            "Pulsatile volar wrist lump is an **aneurysm**, not a ganglion.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Child with outer-eyebrow lump: **external angular dermoid**.",
            "Midline nasal or neck dermoid may go intracranial; image first.",
            "Multiple cysts with osteomas: **Gardner syndrome**, arrange colonoscopy.",
            "Pregnancy: defer elective excision; drain infected cysts under LA.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for office lump management",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1% with adrenaline", "Max 7 mg/kg infiltration (3 mg/kg plain)", "Single procedure", "LA toxicity"],
            ["Cephalexin", "500 mg oral QID", "5-7 days if cellulitis", "GI upset"],
            ["Amoxicillin-clavulanate", "625 mg oral TDS", "5-7 days", "Diarrhoea, rash"],
            ["Clindamycin", "300 mg oral QID", "5-7 days", "C. difficile colitis"],
            ["Ibuprofen", "400 mg oral 8-hourly", "2-3 days", "Gastritis, avoid in CKD"],
          ],
        },
        {
          heading: "Ganglion by site",
          columns: ["Type", "Frequency", "Key point"],
          rows: [
            ["Dorsal wrist", "60-70%", "From scapholunate ligament"],
            ["Volar wrist", "18-20%", "Near radial artery"],
            ["Seed ganglion", "10-12%", "Needle rupture often cures"],
            ["Mucous cyst", "Older adults", "DIP osteoarthritis; do not aspirate"],
          ],
        },
        {
          heading: "Sarcoma red flags",
          columns: ["Flag", "Action"],
          rows: [
            ["Over 5 cm", "Ultrasound, MRI, refer"],
            ["Deep to fascia", "MRI before surgery"],
            ["Growing", "Ultrasound within 2 weeks"],
            ["Painful", "Image and refer"],
            ["Recurrent after excision", "Sarcoma centre"],
          ],
        },
      ],
      remember: [
        "**Slip sign** lipoma, **punctum** cyst, **light** ganglion.",
        "Lipoma: skin free; cyst: **skin fixed**.",
        "Sarcoma: **5 cm, deep, growing, painful, recurrent**.",
        "**Never enucleate** a deep thigh lump without MRI.",
        "Inflamed cyst: **drain first**, excise later.",
        "Half of ganglia **vanish** on their own.",
        "Volar ganglion: **feel the pulse** first.",
      ],
    },
  },
  "surgery-office-necrotising-soft-tissue-infection": {
    checked: "2026-10",
    updated: [
      "WSES/GAIS/WSIS/SIS-E/AAST global SSTI pathways 2022: clinical diagnosis, LRINEC not to rule out, early debridement with re-look",
      "Surviving Sepsis Campaign 2021: antibiotics within 1 hour, early source control, noradrenaline first-line",
      "ASHP/IDSA 2020 vancomycin consensus: AUC-guided dosing (400-600)",
      "UKHSA 2023 iGAS contact guidance after the 2022-2023 rise in invasive group A streptococcus",
    ],
    master: {
      heading: "Necrotising soft-tissue infections on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Rapidly spreading infection with necrosis of fat, fascia or muscle and systemic toxicity"],
        ["Types", "I polymicrobial (70-80%), II group A strep, III clostridial/Vibrio, IV fungal"],
        ["Fournier's", "Type I necrotising fasciitis of perineum and genitalia; diabetic men 50-70; mortality 20-40%"],
        ["Gas gangrene", "Clostridial myonecrosis; C. perfringens alpha toxin; after crush or contaminated wounds"],
        ["Risk factors", "Diabetes, alcohol, obesity, immunosuppression, IM injections, SGLT2 inhibitors"],
        ["Pathophysiology", "Spread along fascia, thrombosis of perforators, late skin signs; superantigens cause shock"],
        ["Earliest sign", "Pain out of proportion; tenderness beyond erythema; woody induration"],
        ["Late signs", "Haemorrhagic bullae, anaesthesia, necrosis, crepitus, dishwater discharge"],
        ["Investigations", "Lactate, cultures, LRINEC (6 or more), CT if stable, finger test; never delay surgery"],
        ["Antibiotics", "Pip-taz or meropenem plus vancomycin or linezolid plus clindamycin, within 1 hour"],
        ["Surgery", "Radical debridement within hours, re-look at 24-48 h; 3-4 operations usual"],
        ["Fournier's extras", "Testes spared (thigh pockets), suprapubic catheter, colostomy or faecal system"],
        ["Adjuncts", "NPWT, grafts; IVIG in strep TSS; hyperbaric oxygen never delays surgery"],
        ["Prognosis", "Mortality 20-30%; worse with delay, age, shock, AKI"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected necrotising soft-tissue infection",
        caption: "Recognise, resuscitate, refer, debride",
        steps: [
          { label: "Painful red swelling", detail: "Pain out of proportion, rapid spread, bullae, crepitus?", tone: "decision" },
          { label: "Mark the margin and check vitals", detail: "qSOFA or NEWS2, glucose, lactate", tone: "neutral" },
          { label: "Resuscitate", detail: "Oxygen, 2 IV lines, 30 mL/kg crystalloid if shock or lactate 4 or more", tone: "warn" },
          { label: "Cultures and antibiotics within 1 hour", detail: "Pip-taz or meropenem plus vancomycin plus clindamycin", tone: "warn" },
          { label: "Same-hour surgical referral", detail: "CT only if stable and doubtful; finger test", tone: "decision" },
          { label: "Radical debridement", detail: "To bleeding tissue; tissue culture", tone: "warn" },
          { label: "Re-look at 24-48 h, then NPWT and grafts", detail: "Antibiotics until no debridement needed and afebrile 48-72 h", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "NSTI types and their treatment",
        root: "Necrotising soft-tissue infection",
        arms: [
          { label: "Type I polymicrobial", tone: "neutral", steps: ["Diabetes, perineum, post-surgery", "Fournier's gangrene", "Pip-taz or meropenem plus clindamycin"] },
          { label: "Type II group A strep", tone: "warn", steps: ["Healthy young, minor trauma, varicella", "Toxic shock", "Penicillin plus clindamycin; consider IVIG"] },
          { label: "Type III clostridial / Vibrio", tone: "warn", steps: ["Crush wound, colon cancer, seawater", "Gas gangrene", "Penicillin plus clindamycin; doxycycline for Vibrio"] },
          { label: "Type IV fungal", tone: "decision", steps: ["Immunocompromised, burns", "Mucor, Candida", "Amphotericin plus debridement"] },
        ],
      },
      {
        kind: "compare",
        heading: "Cellulitis vs necrotising fasciitis vs gas gangrene",
        columns: ["Feature", "Cellulitis", "Necrotising fasciitis", "Gas gangrene"],
        rows: [
          ["Layer", "Skin and fat", "Fascia", "Muscle"],
          ["Pain", "Proportionate", "Out of proportion", "Sudden, severe"],
          ["Skin", "Red, demarcated", "Dusky, bullae, anaesthesia", "Bronze, haemorrhagic bullae"],
          ["Crepitus", "Absent", "Sometimes", "Common"],
          ["Treatment", "Antibiotics", "Debridement plus antibiotics", "Radical debridement or amputation"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**NSTI**: rapidly spreading necrosis of fat, fascia or muscle with systemic toxicity.",
            "**Fournier's gangrene**: necrotising fasciitis of perineum and genitalia.",
            "**Gas gangrene**: clostridial myonecrosis after deep contaminated wounds.",
            "Mortality is about **20-30%**, higher with delayed surgery.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Type I** polymicrobial (70-80%); Fournier's is almost always type I.",
            "**Type II** group A streptococcus, can hit healthy young people.",
            "**Type III** Clostridium perfringens or Vibrio; type IV fungal.",
            "Risks: **diabetes**, alcohol, obesity, immunosuppression, IM injections, SGLT2 inhibitors.",
            "Fournier's sources: **anorectal** 30-50%, urogenital 20-40%, skin.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Spread along fascia with **thrombosis of perforating vessels**; skin signs come late.",
            "Strep superantigens cause **toxic shock**.",
            "**Alpha toxin (lecithinase)** of C. perfringens causes myonecrosis and haemolysis.",
            "Testes spared in Fournier's: **separate testicular artery** supply.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Earliest: **pain out of proportion** and tenderness beyond the erythema.",
            "Then woody induration, **bullae**, dusky skin, anaesthesia and necrosis.",
            "**Crepitus** is late and absent in most; never wait for it.",
            "Gas gangrene: bronze skin, thin brown sweet-smelling discharge, early shock.",
            "Fournier's: perineal pain, black scrotal patches; always do a **DRE**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "NSTI is a **clinical and surgical** diagnosis; tests never delay surgery.",
            "Lactate, cultures, CK and **LRINEC** (6 or more suspicious).",
            "A **low LRINEC does not exclude** NSTI.",
            "**CT** shows fascial fluid and gas if the patient is stable.",
            "**Finger test**: no bleeding, dishwater fluid, easy fascial dissection.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Family physician: **recognise, resuscitate, give first antibiotic, transfer**.",
            "Oxygen, two IV lines, **30 mL/kg crystalloid** if shock.",
            "Antibiotics within **1 hour**: pip-taz or meropenem plus vancomycin plus clindamycin.",
            "**Clindamycin** suppresses toxin; linezolid is an alternative.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Radical debridement** within hours, to bleeding healthy tissue.",
            "**Re-look at 24-48 hours**; most need 3-4 operations.",
            "Fournier's: suprapubic catheter, **colostomy** or faecal system if sphincter involved.",
            "Noradrenaline to MAP 65, insulin infusion, high-protein nutrition.",
            "IVIG for strep toxic shock; hyperbaric oxygen only if it causes no delay.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Post-caesarean or episiotomy GAS fasciitis in the **puerperium**.",
            "Children: NSTI after **varicella**; avoid NSAIDs in chickenpox.",
            "Cirrhosis plus seawater: **Vibrio**, add doxycycline.",
            "Spontaneous C. septicum gangrene: look for **colon cancer**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Septic shock, AKI, ARDS, DIC and death.",
            "Amputation, large defects, contractures and lymphoedema.",
            "Fournier's: **urethral stricture**, erectile dysfunction, incontinence.",
            "Death predicted by **delay**, age, shock, AKI and FGSI over 9.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WSES SSTI pathways 2022**: LRINEC must not rule out NSTI.",
            "**SSC 2021**: antibiotics within 1 hour and early source control.",
            "Vancomycin now dosed by **AUC 400-600** (ASHP/IDSA 2020).",
            "**iGAS rise since 2022**; contact prophylaxis guidance updated in 2023.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in NSTI",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Piperacillin-tazobactam", "4.5 g IV 6-hourly", "Until no debridement needed, afebrile 48-72 h", "AKI with vancomycin, hypokalaemia"],
            ["Meropenem", "1 g IV 8-hourly", "Same", "Seizures, C. difficile"],
            ["Vancomycin", "25-30 mg/kg load, then 15-20 mg/kg 8-12 hourly IV", "AUC-guided", "Nephrotoxicity, red man syndrome"],
            ["Linezolid", "600 mg IV 12-hourly", "Alternative to vancomycin", "Thrombocytopenia, serotonin syndrome"],
            ["Clindamycin", "600-900 mg IV 8-hourly", "With beta-lactam", "C. difficile colitis"],
            ["Benzylpenicillin", "2-4 million units IV 4-6 hourly", "GAS and clostridia", "Anaphylaxis"],
            ["Noradrenaline", "0.05-0.5 microgram/kg/min IV", "To MAP 65 mmHg", "Ischaemia, arrhythmia"],
          ],
        },
        {
          heading: "LRINEC score",
          columns: ["Variable", "Cut-off", "Points"],
          rows: [
            ["CRP", "150 mg/L or more", "4"],
            ["WBC", "15-25 / over 25", "1 / 2"],
            ["Hb", "11-13.5 / under 11 g/dL", "1 / 2"],
            ["Sodium", "Under 135", "2"],
            ["Creatinine", "Over 1.6 mg/dL", "2"],
            ["Glucose", "Over 180 mg/dL", "1"],
          ],
        },
        {
          heading: "NSTI classification",
          columns: ["Type", "Organism", "Setting"],
          rows: [
            ["I", "Polymicrobial", "Diabetes, perineum, Fournier's"],
            ["II", "Group A strep ± S. aureus", "Healthy young, varicella"],
            ["III", "C. perfringens, Vibrio", "Crush wounds, seawater"],
            ["IV", "Fungal", "Immunocompromised"],
          ],
        },
      ],
      remember: [
        "**Pain out of proportion** = NSTI until proved otherwise.",
        "**Cut early, cut wide, come back** in 24-48 hours.",
        "**Clindamycin** turns off the toxin factory.",
        "LRINEC: **CRP, WBC, Hb, Na, creatinine, glucose**; 6 or more.",
        "Fournier's spares the **testes**.",
        "Gas gangrene: **alpha toxin**, rods without pus cells.",
        "**C. septicum** means check the colon.",
      ],
    },
  },
  "surgery-office-antiseptics-sterilisation": {
    checked: "2026-10",
    updated: [
      "SHEA/IDSA/APIC SSI Compendium 2022 update (published 2023): alcohol-containing skin prep, vaginal prep before caesarean and hysterectomy",
      "WHO SSI guideline 2nd edition 2018 (current): alcoholic chlorhexidine, clip don't shave, surgical hand rub equals scrub",
      "NICE NG125 2020: alcoholic chlorhexidine first-line, aqueous agents for mucosa, dry before diathermy",
      "NCDC National IPC Guidelines 2020: routine formalin fumigation of theatres discontinued",
      "CDC Disinfection and Sterilization guideline 2008 (updated 2019) remains the reference for Spaulding and indicators",
    ],
    master: {
      heading: "Antiseptics, sterilisation and asepsis on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Sterilisation", "Kills all microbes including spores; SAL 10^-6"],
        ["Disinfection", "Kills most pathogens except spores; high, intermediate, low level"],
        ["Antisepsis vs asepsis", "Antisepsis on living tissue; asepsis prevents microbes reaching sterile sites"],
        ["Spaulding", "Critical - sterilise; semi-critical - HLD; non-critical - clean or LLD"],
        ["Resistance ladder", "Prions > spores > mycobacteria > non-enveloped viruses > fungi > bacteria > enveloped viruses"],
        ["Autoclave", "121 deg C, 15 psi, 15 min or 134 deg C, 30 psi, 3-4 min"],
        ["Hot air oven", "160 deg C 2 h, 170 deg C 1 h, 180 deg C 30 min"],
        ["Low-temperature methods", "Ethylene oxide (aerate 8-12 h), H2O2 plasma, glutaraldehyde 10 h"],
        ["Indicators", "Physical, chemical (tape, Bowie-Dick daily), biological (G. stearothermophilus weekly)"],
        ["Hand hygiene", "WHO 5 moments; rub 20-30 s, wash 40-60 s; surgical scrub 2-5 min or alcohol rub"],
        ["Skin prep", "Shower, clip don't shave, alcoholic chlorhexidine, dry 3 min before diathermy"],
        ["Antiseptics", "Alcohol 70%, chlorhexidine 2%/4%, povidone-iodine 10%/7.5%/5%, hypochlorite 0.5%/1%"],
        ["Waste", "BMW Rules 2016: yellow, red, white sharps, blue glass"],
        ["Key hazards", "SSI, surgical fire, chlorhexidine anaphylaxis, glutaraldehyde asthma, needle-stick"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Reprocessing a reusable office instrument",
        caption: "Cleaning first, then the method that fits the Spaulding class",
        steps: [
          { label: "Point-of-use pre-cleaning", detail: "Wipe off blood; keep moist; open hinges", tone: "neutral" },
          { label: "Decontaminate and clean", detail: "Detergent and brush under water; rinse and dry", tone: "neutral" },
          { label: "Inspect and pack", detail: "Check for residue and damage; internal chemical indicator", tone: "neutral" },
          { label: "Which Spaulding class?", detail: "Critical, semi-critical or non-critical", tone: "decision" },
          { label: "Critical: sterilise", detail: "Autoclave 121 deg C 15 min or 134 deg C 3-4 min", tone: "good" },
          { label: "Semi-critical: high-level disinfection", detail: "Glutaraldehyde 2% 20 min or boil 20 min", tone: "neutral" },
          { label: "Store and record", detail: "Event-related shelf life; log load and indicators", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Levels of microbial killing",
        steps: [
          { label: "Cleaning", detail: "Removes soil and about 99% of bioburden", tone: "neutral" },
          { label: "Low-level disinfection", detail: "Quaternary ammonium, hypochlorite 100-500 ppm: non-critical items", tone: "neutral" },
          { label: "Intermediate-level disinfection", detail: "Alcohol 70-90%, hypochlorite 1000-5000 ppm: kills TB", tone: "neutral" },
          { label: "High-level disinfection", detail: "Glutaraldehyde 20 min, OPA 12 min, boiling 20 min", tone: "decision" },
          { label: "Sterilisation", detail: "Autoclave, hot air, EtO, plasma, radiation: kills spores", tone: "good" },
          { label: "Prion reprocessing", detail: "Sodium hydroxide plus 134 deg C for 18 min", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Chlorhexidine vs povidone-iodine vs alcohol",
        columns: ["Feature", "Chlorhexidine", "Povidone-iodine", "Alcohol"],
        rows: [
          ["Mechanism", "Membrane disruption", "Oxidation", "Protein denaturation"],
          ["Residual action", "6 h or more", "Minimal", "None"],
          ["Blood or pus", "Little effect", "Inactivated", "Reduced"],
          ["Avoid in", "Eyes, ears, meninges, preterm", "Iodine allergy, neonatal thyroid", "Open wounds, near diathermy wet"],
          ["Best use", "Skin prep with alcohol", "Mucosa, eye 5%", "Hand rub"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Sterilisation** kills all microbes including spores, to SAL 10^-6.",
            "**Disinfection** kills most pathogens but not reliably spores.",
            "**Antisepsis** is disinfection of living tissue; **asepsis** keeps microbes out.",
            "**Cleaning** is the most important step; organic matter shields microbes.",
            "SSI affects about **11%** of operated patients in low- and middle-income countries.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Critical** items enter sterile tissue: sterilise.",
            "**Semi-critical** items touch mucosa: high-level disinfection at least.",
            "**Non-critical** items touch intact skin: clean or low-level disinfection.",
            "Resistance: **prions, spores, mycobacteria**, non-enveloped viruses, fungi, bacteria, enveloped viruses.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Moist heat** coagulates proteins; latent heat makes steam efficient.",
            "**Dry heat** kills by oxidation and needs higher temperatures.",
            "**70% alcohol** works better than absolute; water helps denature proteins.",
            "**Chlorhexidine** binds skin keratin for residual action; iodine is inactivated by blood.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Autoclave** 121 deg C, 15 psi, 15 min, or 134 deg C for 3-4 min.",
            "**Hot air oven** 160 deg C for 2 hours for glass, powders and oils.",
            "**Ethylene oxide** or plasma for heat-sensitive items.",
            "**Glutaraldehyde 2%**: 20 minutes for HLD, 10 hours to sterilise.",
            "**Boiling** for 20 minutes is HLD, not sterilisation.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Physical indicators: record **time, temperature and pressure** each cycle.",
            "Chemical indicators: tape outside, integrators inside; **Bowie-Dick** daily.",
            "Biological: **G. stearothermophilus** for steam; B. atrophaeus for dry heat and EtO.",
            "Run biological indicators **weekly** and with every implant load.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Hand hygiene: **WHO 5 moments**; rub 20-30 seconds, wash 40-60 seconds.",
            "Surgical scrub **2-5 minutes**, or alcohol surgical hand rub.",
            "Shower before surgery; **clip, never shave**.",
            "Prep with **alcoholic chlorhexidine**; aqueous povidone-iodine on mucosa.",
            "Let alcohol prep **dry 3 minutes** before draping and diathermy.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Preterm neonates**: chlorhexidine burns, iodine hypothyroidism; minimal amounts.",
            "**Eyes and ears**: chlorhexidine is toxic; use 5% povidone-iodine for eyes.",
            "**Blood spills**: 1% hypochlorite for 10-20 minutes.",
            "**Prion risk**: sodium hydroxide plus 134 deg C for 18 minutes.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Surgical fire** from wet alcohol prep under drapes.",
            "**Chlorhexidine anaphylaxis**; iodine contact dermatitis.",
            "**Glutaraldehyde** causes asthma and dermatitis; ethylene oxide is carcinogenic.",
            "Contaminated Savlon or cetrimide stock can spread **Pseudomonas**.",
            "Needle-stick: wash, report, **PEP within 72 hours**, ideally 2.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO SSI 2018**: alcoholic chlorhexidine, no razor, rub equals scrub.",
            "**SHEA/IDSA/APIC 2023**: vaginal prep before caesarean and hysterectomy.",
            "**NCDC IPC 2020**: stop routine formalin fumigation of theatres.",
            "**BMW Rules 2016**: yellow, red, white sharps and blue glass segregation.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antiseptics and disinfectants",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Chlorhexidine 2% in 70% alcohol", "Topical skin prep", "Dry at least 3 minutes", "Flammable; avoid eyes, ears, preterm skin"],
            ["Chlorhexidine 4% aqueous", "Surgical scrub, pre-op bath", "Scrub 2-5 minutes", "Dermatitis"],
            ["Povidone-iodine 10%", "Skin and mucosa; 5% for eye", "Leave 2 minutes to dry", "Thyroid effects, allergy"],
            ["Alcohol hand rub 60-80%", "Hands", "20-30 seconds", "Not sporicidal"],
            ["Sodium hypochlorite", "0.5% surfaces, 1% spills", "10 minutes contact", "Corrosive, fresh daily"],
            ["Glutaraldehyde 2%", "Immersion of semi-critical items", "20 min HLD, 10 h sterile", "Asthma, dermatitis"],
          ],
        },
        {
          heading: "Spaulding classification",
          columns: ["Category", "Example", "Method"],
          rows: [
            ["Critical", "Suture set, needles, catheters", "Sterilisation"],
            ["Semi-critical", "Speculum, proctoscope, endoscope", "High-level disinfection"],
            ["Non-critical", "BP cuff, stethoscope, couch", "Low-level disinfection"],
          ],
        },
        {
          heading: "Sterilisation methods",
          columns: ["Method", "Parameters", "Indicator"],
          rows: [
            ["Autoclave", "121 deg C 15 min; 134 deg C 3-4 min", "G. stearothermophilus"],
            ["Hot air oven", "160 deg C 2 h", "B. atrophaeus"],
            ["Ethylene oxide", "37-63 deg C, aerate 8-12 h", "B. atrophaeus"],
            ["H2O2 plasma", "45-55 deg C, under 1 h", "G. stearothermophilus"],
            ["Gamma radiation", "Cobalt-60", "B. pumilus"],
          ],
        },
      ],
      remember: [
        "**Clean before you sterilise.**",
        "Autoclave **121-15-15**; hot air **160 for 2 hours**.",
        "**Stearo for steam**, atrophaeus for dry heat and EtO, pumilus for radiation.",
        "Spaulding: **critical sterilise, semi-critical HLD, non-critical clean**.",
        "**70% alcohol** beats absolute alcohol.",
        "**Clip, don't shave; let it dry** before diathermy.",
        "**Boiling is not sterilisation.**",
      ],
    },
  },
};

export default revision;
