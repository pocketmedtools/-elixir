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
};

export default revision;
