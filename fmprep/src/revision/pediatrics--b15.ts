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
            "Blocked duct: Crigler massage; refer for probing if present at **9-12 months**.",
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
  "pediatrics-recurrent-abdominal-pain-child": {
    checked: "2026-10",
    updated: [
      "ESPGHAN/NASPGHAN 2025: first joint guideline for IBS and FAP-NOS at 4-18 years; hypnotherapy and CBT strongly recommended.",
      "Rome V 2026: disorders of gut-brain interaction; FAP-NOS becomes APS-NOS (intermittent pain); continuous pain is centrally mediated.",
      "ESPGHAN/NASPGHAN 2023: no Helicobacter pylori testing in functional abdominal pain.",
      "ESPGHAN 2020: coeliac disease without biopsy if tTG-IgA is 10 times the upper limit or more plus positive EMA.",
    ],
    master: {
      heading: "Master revision table - Recurrent abdominal pain in children",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Apley**: 3 or more episodes over 3 or more months, affecting activity. Modern: disorder of **gut-brain interaction**."],
        ["Size", "About **1 in 10** school-age children; organic cause in a minority (about 5-10%)."],
        ["Functional types", "**IBS, functional dyspepsia, abdominal migraine, FAP-NOS** (APS-NOS in Rome V)."],
        ["Organic causes", "**Constipation**, worms, giardiasis, UTI, coeliac, TB, IBD, PUJ obstruction, gallstones, pancreatitis, lead."],
        ["Mechanism", "**Visceral hypersensitivity** plus central amplification; triggers: gastroenteritis, stress, abuse."],
        ["Red flags", "**Weight loss, falling height**, delayed puberty, fever, bilious vomit, blood, nocturnal diarrhoea, arthritis, RUQ or RLQ pain, mass."],
        ["Examination", "**Growth chart**, faecal mass, perianal area, **Carnett sign**, BP, urine dipstick."],
        ["Limited screen", "Blood count, CRP or ESR, urine, stool microscopy, **tTG-IgA with total IgA**. Say they should be normal."],
        ["Only with red flags", "Calprotectin, ultrasound, endoscopy, TB work-up, lead. **No H. pylori test**."],
        ["Explain", "Sensitive alarm: **pain is real, no dangerous disease**. Return to **full school**; parents stop checking pain."],
        ["Best evidence", "**Gut-directed hypnotherapy and CBT** (strong recommendation, 2025)."],
        ["Drugs (usual doses, not guideline doses)", "Psyllium or L. rhamnosus GG (IBS), peppermint oil, amitriptyline 10-20 mg after ECG, cyproheptadine. **Not drotaverine or mebeverine**."],
        ["Follow-up", "Review in **2-4 weeks**; re-plot growth. About **30%** still have pain at 5 years."],
        ["Refer", "Any red flag, positive tTG, high calprotectin, school refusal, no response in 3 months."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with recurrent abdominal pain - the approach",
        steps: [
          { label: "History, growth chart, full examination", detail: "Pain, stool chart, school, stress, diet, family fears; see older child alone" },
          { label: "Any red flag?", tone: "decision", detail: "Weight or height loss, fever, bilious vomit, blood, night diarrhoea, mass" },
          { label: "Yes: targeted tests and referral", tone: "warn", detail: "Calprotectin, ultrasound, TB work-up, endoscopy" },
          { label: "No: constipation or worms?", tone: "decision", detail: "PEG for constipation; albendazole 400 mg if due" },
          { label: "Limited screen, once", detail: "Blood count, CRP, urine, stool, tTG-IgA with total IgA" },
          { label: "Positive functional diagnosis", tone: "good", detail: "Name it, explain it, school return, review in 2-4 weeks" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment of functional abdominal pain",
        caption: "Choice of treatment follows ESPGHAN/NASPGHAN 2025; drug doses are usual textbook doses.",
        steps: [
          { label: "Explain and restore function", tone: "good", detail: "Full school, sleep, meals, play; coach the parents" },
          { label: "Simple aids", detail: "Psyllium 6-12 g/day or L. rhamnosus GG in IBS; slow breathing" },
          { label: "Hypnotherapy or CBT", tone: "good", detail: "Strongest evidence; home audio if no therapist" },
          { label: "Peppermint oil 187 mg capsules", detail: "1-2 capsules three times daily for 2 weeks" },
          { label: "Specialist drugs", tone: "warn", detail: "Amitriptyline 10-20 mg at night after ECG, or cyproheptadine 0.25-0.5 mg/kg/day" },
        ],
      },
      {
        kind: "compare",
        heading: "Functional versus organic pain",
        columns: ["Feature", "Functional", "Organic"],
        rows: [
          ["Site", "Around umbilicus", "Away from umbilicus"],
          ["Night", "Sleeps through", "Wakes with pain"],
          ["Growth", "Normal", "Falling centiles"],
          ["Associated", "Headache, school worry", "Fever, blood, vomiting, arthritis"],
          ["Tests", "Normal screen", "Anaemia, high CRP, positive tTG"],
          ["Plan", "Explain, school, CBT", "Investigate and refer"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Apley**: 3 or more episodes over 3 or more months, enough to affect activity.",
            "Most cases are **functional**, now called disorders of gut-brain interaction.",
            "About **1 in 10** school-age children are affected; girls more than boys.",
            "It is a **positive clinical diagnosis**, not a diagnosis of exclusion.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Functional: **IBS, dyspepsia, abdominal migraine, FAP-NOS**.",
            "Commonest treatable organic cause: **constipation**.",
            "In India also think of worms, giardiasis, UTI, coeliac disease and TB.",
            "Triggers: gastroenteritis, exams, bullying, family conflict, **abuse**.",
            "Parental worry and missed school keep the pain going.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Visceral hypersensitivity**: normal gas and stool are felt as pain.",
            "The brain amplifies signals when the child is anxious or sleeps badly.",
            "Midgut nerves enter at **T10**, so functional pain is felt around the umbilicus.",
            "The pain is **real**, even when every test is normal.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**IBS**: pain 4 or more days a month, linked to defecation or stool change.",
            "**Dyspepsia**: early fullness or epigastric pain, 4 or more days a month.",
            "**Abdominal migraine**: 2 or more identical attacks in 6 months, 1 hour or longer, well between.",
            "**FAP-NOS**: pain 4 or more times a month that fits none of these.",
            "Rome V: **intermittent pain is APS-NOS**; continuous pain is centrally mediated.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Functional: vague pain around the umbilicus on **school mornings**, well at weekends.",
            "Ask about stools, diet, school days missed and **what the family fears**.",
            "See the older child **alone** for bullying, mood and abuse.",
            "**Plot height and weight**; falling height means organic disease until proved otherwise.",
            "**Carnett sign**: pain worse on tensing the wall means abdominal wall pain.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Limited screen: blood count, CRP, urine, stool microscopy, **tTG-IgA with total IgA**.",
            "Tell the family first that you **expect normal results**.",
            "Calprotectin **under 50** makes IBD unlikely; **over 250** needs endoscopy.",
            "Ultrasound only for red flags; small mesenteric nodes are usually incidental.",
            "Do **not** test for H. pylori in functional pain.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Name the diagnosis and explain the **sensitive alarm**.",
            "Return to **full school**; write to the teacher.",
            "Parents praise normal activity and stop asking about pain.",
            "**Hypnotherapy and CBT** have the strongest evidence.",
            "Treat constipation, worms and giardiasis when present.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "IBS: psyllium **6 g/day at 7-11 years, 12 g/day at 12-18 years**.",
            "Peppermint oil capsules for 2 weeks in older children.",
            "**Amitriptyline 10 mg under 35 kg, 20 mg over 35 kg** at night, after ECG.",
            "Cyproheptadine for dyspepsia or abdominal migraine.",
            "Avoid **drotaverine, mebeverine, citalopram and opioids**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Weight loss, poor height gain, delayed puberty, fever.**",
            "**Bilious vomiting, GI bleeding, nocturnal diarrhoea.**",
            "Joint pain, mouth ulcers, perianal disease, jaundice, dysphagia.",
            "Pain in the right upper or right lower quadrant, or a mass.",
            "Onset under **4 years**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review in **2-4 weeks**; re-plot growth and re-ask red flags each time.",
            "Refer for red flags, positive tTG, school refusal or no response in 3 months.",
            "About **30%** still have pain after 5 years.",
            "Suspected sexual abuse must be reported under the **POCSO Act**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs (usual textbook doses, not from the 2025 guideline)",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Psyllium", "6 g/day (7-11 y), 12 g/day (12-18 y) oral", "6-week trial", "Bloating; take with water"],
            ["Peppermint oil 187 mg", "1 capsule TDS (30-45 kg), 2 TDS (over 45 kg)", "2 weeks", "Heartburn; do not chew"],
            ["Amitriptyline", "10 mg (under 35 kg) or 20 mg oral at night", "Review 4-8 weeks", "ECG; drowsiness, overdose risk"],
            ["Cyproheptadine", "0.25-0.5 mg/kg/day oral in 2-3 doses", "2-3 months", "Sleepiness, weight gain"],
            ["Omeprazole", "1 mg/kg oral once daily, max 40 mg", "4 weeks", "Dyspepsia only"],
            ["Paracetamol", "15 mg/kg oral 6-hourly if needed", "Attacks only", "Liver toxicity in overdose"],
          ],
        },
        {
          heading: "Rome IV criteria in one look",
          columns: ["Disorder", "Key feature", "Frequency"],
          rows: [
            ["IBS", "Linked to defecation or stool change", "4 days a month, 2 months"],
            ["Functional dyspepsia", "Fullness, early satiety, epigastric pain", "4 days a month, 2 months"],
            ["Abdominal migraine", "Stereotyped attacks, well between", "2 attacks in 6 months"],
            ["FAP-NOS", "Fits none of the above", "4 times a month, 2 months"],
          ],
        },
        {
          heading: "Organic cause by clue",
          columns: ["Clue", "Think of", "Test"],
          rows: [
            ["Large hard stools, soiling", "Constipation", "Clinical, trial of PEG"],
            ["Anaemia, distension, short", "Coeliac disease", "tTG-IgA, total IgA"],
            ["Foul greasy stools", "Giardiasis", "Stool microscopy or antigen"],
            ["Blood, perianal disease", "IBD", "Calprotectin, endoscopy"],
            ["Contact, fever, ascites", "Abdominal TB", "Ultrasound, CBNAAT"],
            ["Flank attacks with vomiting", "PUJ obstruction", "Ultrasound during pain"],
          ],
        },
      ],
      remember: [
        "**Apley's 3-3-A**: 3 episodes, 3 months, Affects activity.",
        "The **further from the umbilicus**, the more likely organic.",
        "The **growth chart** is the best test in the room.",
        "**Treat constipation first**, then talk about IBS.",
        "**School return is treatment**, not a reward for recovery.",
        "Test for coeliac disease **before** stopping wheat.",
        "**Hypnotherapy and CBT in; drotaverine out** (2025).",
      ],
    },
  },
};

export default revision;
