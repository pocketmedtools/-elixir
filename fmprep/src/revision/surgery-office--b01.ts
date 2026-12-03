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
};

export default revision;
