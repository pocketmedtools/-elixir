import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-umbilical-cord-care": {
    checked: "2026-10",
    updated: [
      "WHO postnatal care guideline 2022: dry cord care for all; chlorhexidine only where harmful traditional substances are used (replaces the 2014 advice).",
      "NNF India Care of Normal Newborn 2023: clean dry cord; chlorhexidine is a conditional option in high-mortality, unhygienic settings.",
      "WHO safety alert 2020: chlorhexidine 7.1% mistaken for eye drops caused serious eye injury.",
      "CDC STI guideline 2021: neonatal gonococcal ceftriaxone 25-50 mg/kg, maximum now 250 mg (older books say 125 mg).",
    ],
    master: {
      heading: "Master revision table - Cord care and common newborn concerns",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Clean, dry cord care**: sterile cut, nothing applied, stump open and above nappy; separates at **1-2 weeks**."],
        ["Danger signs first", "Not feeding, convulsions, RR **60 or more**, severe indrawing, no movement, temperature **38 C or more or under 35.5 C**: refer."],
        ["Organisms", "**S. aureus**, streptococci, **E. coli, Klebsiella**; anaerobes if foul or necrotic."],
        ["Why dangerous", "Umbilical vein leads to **portal vein and liver**: sepsis, abscess, later **portal hypertension**."],
        ["Local infection", "Redness limited to stump, well baby: **amoxicillin 50 mg/kg twice daily 5 days**, review in **2 days**."],
        ["Serious omphalitis", "Skin spread or unwell: admit, **cloxacillin or ampicillin plus gentamicin 7-10 days**; metronidazole and surgery if necrotic."],
        ["Wet umbilicus", "Granuloma (silver nitrate), polyp or faeces (**vitelline duct**), urine (**urachus**), pus (omphalitis)."],
        ["Sticky eye", "White eye: blocked duct, **Crigler massage**, 90% open by 12 months. Red eye with pus: swab and treat systemically."],
        ["Eye by day", "Chemical **1**, gonococcal **2-5**, chlamydial **5-14**, HSV first 2 weeks."],
        ["Eye drugs", "**Ceftriaxone 25-50 mg/kg once (max 250 mg)**; cefotaxime if jaundiced; **erythromycin 14 days or azithromycin 3 days** for chlamydia."],
        ["Vomiting", "Milky and effortless: reassure. **Green: volvulus until proved otherwise**. Projectile at 2-8 weeks: pyloric stenosis."],
        ["Normal findings", "Weight loss to 7-10%, erythema toxicum, milia, breast swelling, pseudomenses, sneezing, loose yellow stools."],
        ["Prevention", "Six cleans, maternal Td, delayed clamping, **HBNC days 3, 7, 14, 21, 28, 42** (plus day 1 for home birth)."],
        ["Latest", "**WHO 2022** narrowed chlorhexidine; **CDC 2021** raised ceftriaxone ceiling to 250 mg."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Newborn with a cord, eye or vomiting complaint",
        steps: [
          { label: "Any danger sign?", tone: "decision", detail: "Poor feeding, convulsions, RR 60+, indrawing, temp 38+ or under 35.5 C, little movement" },
          { label: "Yes: first dose and refer", tone: "warn", detail: "Warmth, glucose, ampicillin 50 mg/kg + gentamicin 5 mg/kg IM" },
          { label: "Green vomit?", tone: "decision", detail: "Nil by mouth, NG tube, surgical transfer within the hour" },
          { label: "Redness on abdominal skin?", tone: "decision", detail: "Serious omphalitis: admit for IV antibiotics" },
          { label: "Red eye with pus?", tone: "decision", detail: "Swab; systemic treatment for gonococcus and chlamydia" },
          { label: "None of these: reassure and teach", tone: "good", detail: "Dry cord, duct massage, feeding technique, review in 2 days if treated" },
        ],
      },
      {
        kind: "branch",
        heading: "The umbilicus that stays wet",
        root: "Wet umbilicus after the cord falls",
        arms: [
          { label: "Pale pink soft nodule", tone: "good", steps: ["Granuloma", "Silver nitrate weekly up to 3 times", "Refer if it persists"] },
          { label: "Pus and redness", tone: "warn", steps: ["Omphalitis", "Stump only: oral amoxicillin", "Skin spread: admit"] },
          { label: "Bright red mucosa, mucus or stool", tone: "decision", steps: ["Vitelline duct remnant", "Do not cauterise", "Surgery"] },
          { label: "Clear urine on straining", tone: "decision", steps: ["Patent urachus", "Ultrasound and MCUG", "Surgery"] },
        ],
      },
      {
        kind: "ladder",
        heading: "Cord infection - step up by spread",
        steps: [
          { label: "Normal stump", tone: "good", detail: "Dry care, nothing applied" },
          { label: "Redness limited to stump", detail: "Amoxicillin 50 mg/kg twice daily 5 days; review in 2 days" },
          { label: "Spread to skin or unwell", tone: "warn", detail: "Cloxacillin or ampicillin 50 mg/kg/dose + gentamicin 5 mg/kg/day, 7-10 days" },
          { label: "Foul, purple or crepitus", tone: "warn", detail: "Add metronidazole; urgent debridement" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "The cord has **two arteries and one vein**; the stump falls off at about 1-2 weeks.",
            "**Dry cord care** means nothing is applied: no spirit, powder, oil, ash or dung.",
            "**Omphalitis** is infection of the umbilicus and the tissue around it.",
            "**Neonatal conjunctivitis** is eye inflammation with discharge in the first 28 days.",
            "Neonatal mortality in India is about **19 per 1000** (SRS 2021); sepsis is a leading cause.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Omphalitis: **S. aureus, streptococci, E. coli, Klebsiella**.",
            "Risks: home birth, dirty blade, substances on the cord, low birth weight, umbilical catheter.",
            "Late cord separation with infection and no pus suggests **LAD-1**.",
            "Stump bleeding: loose clamp, vitamin K deficiency, sepsis, **factor XIII deficiency**.",
            "Sticky eye: blocked duct, chlamydia, gonococcus, other bacteria, herpes simplex.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The stump is dead moist tissue; **drying starves bacteria of water**.",
            "The umbilical vein carries infection to the **portal vein and liver**.",
            "Years later this can cause **extrahepatic portal hypertension**.",
            "Tetanus spores on the stump cause loss of suck at **3-14 days**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "First ask: **is the baby feeding as well as before?**",
            "A mild smell and a few blood spots at separation are normal.",
            "Redness on the **abdominal skin** is serious omphalitis.",
            "White eye with mucus on sac pressure is a **blocked tear duct**.",
            "Red eye, swollen lids and refilling pus is **gonococcal** until disproved.",
            "**Green vomit** is volvulus until proved otherwise, even with a soft abdomen.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Granuloma is **pale pink** and shrinks with silver nitrate; a polyp is cherry red and does not.",
            "Urine from the umbilicus means **patent urachus**; stool means patent vitelline duct.",
            "Watering with photophobia and a large cornea is **glaucoma**, not a blocked duct.",
            "Erythema toxicum pustules contain **eosinophils** and the baby is well.",
            "Blood in vomit on day 1-2: swallowed maternal blood or **vitamin K deficiency**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "A well baby with a normal stump, granuloma or blocked duct needs **no tests**.",
            "Omphalitis: pus swab, **blood culture**, blood count, CRP, glucose; lumbar puncture if unwell.",
            "Purulent eye: Gram stain and culture, plus **NAAT from the everted lid**.",
            "Bilious vomiting: **urgent upper GI contrast**, without waiting for plain films.",
            "LAD-1: flow cytometry for **CD18**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Keep the cord clean, dry and above the nappy; sponge until it falls off.",
            "Chlorhexidine 7.1% daily in week 1 **only to replace harmful substances**.",
            "Stump-only infection: **amoxicillin 50 mg/kg twice daily for 5 days**, review in 2 days.",
            "Granuloma: silver nitrate 75% weekly, protecting the skin with petroleum jelly.",
            "Blocked duct: Crigler massage; refer for probing if present at **12 months**.",
            "Possetting: correct feeding technique; no PPI, antiemetic or gripe water.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Serious omphalitis: **cloxacillin or ampicillin plus gentamicin** IV for 7-10 days.",
            "Necrosis or crepitus: add **metronidazole** and call the surgeon.",
            "Gonococcal eye: **ceftriaxone 25-50 mg/kg once, maximum 250 mg**, with saline irrigation.",
            "Jaundiced or preterm: use **cefotaxime 100 mg/kg** instead.",
            "Chlamydial eye: erythromycin for 14 days or azithromycin for 3 days, by mouth.",
            "Green vomit: nil by mouth, nasogastric tube, fluids, surgery within the hour.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "HBNC visits: days **3, 7, 14, 21, 28, 42**; add day 1 after home birth.",
            "Refer if the umbilicus is still wet after 2-3 granuloma treatments.",
            "Refer if no meconium by **48 hours** or bleeding restarts after re-clamping.",
            "Treat mother **and partner** in gonococcal or chlamydial eye disease.",
            "Screen the mother's mood when visits repeat for normal findings.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2022** limits chlorhexidine to places where harmful substances are used.",
            "Chlorhexidine in the eye causes **corneal injury**; store it separately.",
            "**CDC 2021** ceftriaxone ceiling is 250 mg, not 125 mg.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Chlorhexidine 7.1%", "On stump once daily", "Week 1, selected settings", "Never near eyes"],
            ["Amoxicillin", "50 mg/kg/dose oral twice daily", "5 days", "Only if redness limited to stump"],
            ["Cloxacillin or ampicillin", "50 mg/kg/dose IV 12-hourly (8-hourly after week 1)", "7-10 days", "MRSA not covered"],
            ["Gentamicin", "5 mg/kg IV once daily", "7-10 days", "Kidney and ear toxicity"],
            ["Ceftriaxone", "25-50 mg/kg IV/IM, max 250 mg", "Single dose", "Avoid in jaundice, preterm, IV calcium"],
            ["Erythromycin", "50 mg/kg/day oral in 4 doses", "14 days", "Pyloric stenosis"],
            ["Azithromycin", "20 mg/kg oral once daily", "3 days", "Pyloric stenosis reported"],
            ["Silver nitrate 75%", "Touch granuloma", "Weekly up to 3 times", "Burns normal skin"],
          ],
        },
        {
          heading: "Sticky eye - tell them apart",
          columns: ["Cause", "Onset", "Clue", "Treatment"],
          rows: [
            ["Blocked duct", "Weeks 1-4", "White eye, reflux of mucus", "Massage"],
            ["Chemical", "Day 1", "After prophylaxis", "None"],
            ["Gonococcal", "Days 2-5", "Profuse pus, tense lids", "Ceftriaxone, irrigation"],
            ["Chlamydial", "Days 5-14", "Lid swelling, later cough", "Oral macrolide"],
            ["Herpes simplex", "First 2 weeks", "Vesicles, dendrite", "IV aciclovir"],
          ],
        },
        {
          heading: "Reassure or act",
          columns: ["Concern", "Reassure", "Act"],
          rows: [
            ["Cord", "Dry, mild smell", "Skin redness, pus, bleeding"],
            ["Vomit", "Milky, effortless", "Green, blood, projectile"],
            ["Weight", "Loss up to 7-10%", "Over 10% or not regained by 2 weeks"],
            ["Rash", "Erythema toxicum, milia", "Vesicles, petechiae, erosions"],
            ["Breathing", "Pauses under 10 seconds", "Pause 20 seconds or more, RR 60 or more"],
          ],
        },
      ],
      remember: [
        "**Cord care in one word: nothing.**",
        "Red **stump** goes home; red **skin** goes to hospital.",
        "Eye days: **1 chemical, 2-5 gonococcal, 5-14 chlamydial**.",
        "**Green is surgical** until proved otherwise.",
        "Late cord, high count, no pus: **LAD-1**.",
        "Stump bleed with normal PT, aPTT and platelets: **factor XIII**.",
        "Child with haematemesis and splenomegaly: ask about **umbilical sepsis**.",
      ],
    },
  },
};

export default revision;
