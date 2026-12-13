import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-seborrhoeic-dermatitis": {
    checked: "2026-10",
    updated: [
      "FDA 2023: roflumilast 0.3% foam approved for seborrhoeic dermatitis from age 9 (STRATUM trial)",
      "Cochrane 2015 (still current): topical ketoconazole and ciclopirox first line, steroids and calcineurin inhibitors short term",
      "EMA/FDA 2013 restriction kept: no oral ketoconazole for skin disease - itraconazole or fluconazole instead",
      "WHO consolidated HIV guidelines 2021: seborrhoeic dermatitis remains a WHO clinical stage 2 condition",
      "Rook 10e 2024: SD framed as barrier and immune reaction to Malassezia in susceptible hosts",
    ],
    master: {
      heading: "Seborrhoeic dermatitis and dandruff - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Chronic relapsing dermatitis of sebum-rich skin from an abnormal response to Malassezia; greasy yellow scale"],
        ["Burden", "Adults 1-3%, dandruff about 50%, infants common in first 3 months, HIV 30-80%, Parkinson disease up to half"],
        ["Cause", "Malassezia globosa and restricta; host barrier and immune susceptibility; HIV, neuroleptics, lithium, stress"],
        ["Mechanism", "Lipases release oleic acid; barrier damage; TLR2 and Th17 inflammation; parakeratotic scale"],
        ["Forms", "Dandruff, scalp, face, blepharitis, petaloid, pityriasiform, flexural, infantile, erythrodermic (Leiner)"],
        ["Signs", "Ill-defined erythema, greasy scale; nasolabial folds, eyebrows, ears, hairline, presternum"],
        ["Differentials", "Psoriasis, tinea capitis, infant atopic dermatitis, rosacea, lupus malar rash, contact dermatitis, LCH"],
        ["Tests", "Clinical; KOH if tinea; HIV test if severe; biopsy if erythroderma or doubt"],
        ["Scalp treatment", "Ketoconazole 2% shampoo twice weekly 2-4 weeks, then every 1-2 weeks; short scalp steroid if inflamed"],
        ["Face treatment", "Ketoconazole 2% cream 2-4 weeks; hydrocortisone 1% bursts; tacrolimus or pimecrolimus; roflumilast foam"],
        ["Severe", "Itraconazole 200 mg/day 7 days or fluconazole 50 mg/day 2 weeks; never oral ketoconazole"],
        ["Infants", "Oil and soft brush, mild shampoo, ketoconazole cream; no salicylic acid, no potent steroid"],
        ["Refer", "Erythroderma, no response at 4-6 weeks, sick infant, suspected HIV, eye symptoms"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Scaly red face or scalp - is it seborrhoeic dermatitis?",
        steps: [
          { label: "Greasy scale on scalp, brows, nasolabial folds, ears?", detail: "Typical sebaceous distribution", tone: "decision" },
          { label: "Exclude mimics at the bedside", detail: "Psoriasis edge and nails; tinea KOH; malar rash spares folds" },
          { label: "Severe, sudden or extensive in an adult?", detail: "Look for thrush, zoster, weight loss", tone: "decision" },
          { label: "Offer HIV test at ICTC", detail: "SD is WHO clinical stage 2", tone: "warn" },
          { label: "Typical disease: treat clinically", detail: "No routine investigations needed", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Seborrhoeic dermatitis treatment ladder",
        steps: [
          { label: "Antifungal shampoo or cream", detail: "Ketoconazole 2% twice weekly 2-4 weeks; leave 3-5 minutes" },
          { label: "Add short anti-inflammatory", detail: "Hydrocortisone 1% face; scalp steroid lotion 1-2 weeks" },
          { label: "Steroid-sparing topical", detail: "Tacrolimus 0.1% or pimecrolimus 1%; roflumilast 0.3% foam" },
          { label: "Oral azole for severe disease", detail: "Itraconazole 200 mg/day 7 days or fluconazole 50 mg/day 2 weeks", tone: "decision" },
          { label: "Maintenance", detail: "Antifungal shampoo every 1-2 weeks indefinitely", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Infant seborrhoeic dermatitis versus infant atopic dermatitis",
        columns: ["Feature", "Seborrhoeic dermatitis", "Atopic dermatitis"],
        rows: [
          ["Onset", "2-10 weeks", "After 2-3 months"],
          ["Itch", "Little or none", "Intense, sleep disturbed"],
          ["Scale", "Greasy yellow", "Dry, with oozing and crusting"],
          ["Sites", "Scalp vertex, folds, napkin area", "Cheeks, extensors, spares napkin area"],
          ["Course", "Clears by 6-12 months", "Chronic relapsing, often into childhood"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Seborrhoeic dermatitis** is a chronic relapsing dermatitis of sebum-rich skin with greasy yellow scale.",
            "**Dandruff** is the mildest, non-inflamed scalp form; about half of adults have it.",
            "Adult SD affects **1-3%**; men more than women.",
            "**Cradle cap** starts at 2-10 weeks and clears by 6-12 months.",
            "**HIV**: seen in 30-80%; a WHO clinical stage 2 condition.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Malassezia globosa and restricta** are the yeasts involved.",
            "**Susceptible hosts** react; yeast counts alone do not explain disease.",
            "**HIV, Parkinson disease**, stroke and immunosuppression worsen it.",
            "**Drugs**: neuroleptics, lithium, interferon, EGFR inhibitors.",
            "**Stress**, alcohol, cold or humid weather, infrequent washing.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Malassezia **lipases** split sebum triglycerides.",
            "Leftover **oleic acid** breaks the barrier and causes inflammation.",
            "**TLR2, IL-8 and Th17** signalling drive redness and itch.",
            "Fast turnover gives **parakeratotic** flakes; shoulder parakeratosis on biopsy.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ill-defined redness with **greasy yellow scale**, mild itch.",
            "Sites: scalp, hairline, eyebrows, **nasolabial folds**, ears, presternum, flexures.",
            "Variants: **petaloid**, pityriasiform, flexural, blepharitis, erythrodermic.",
            "Infant: non-itchy, well baby, crusted vertex, napkin folds.",
            "**Leiner phenotype**: generalised SD, diarrhoea, failure to thrive.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Psoriasis**: sharp edge, silvery scale, crosses hairline, nail pits.",
            "**Tinea capitis**: child, broken hairs, KOH positive.",
            "**Lupus malar rash** spares the nasolabial folds.",
            "**Infant atopic dermatitis** is itchy and spares the nappy area.",
            "Infant must-not-miss: **LCH**, zinc deficiency, immunodeficiency.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Clinical diagnosis** in typical cases.",
            "**KOH mount** if tinea possible.",
            "**HIV test** for severe, sudden or refractory adult disease.",
            "**Biopsy** for erythroderma or doubt; trichoscopy separates psoriasis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Ketoconazole 2% shampoo** twice weekly for 2-4 weeks; leave on 3-5 minutes.",
            "**Ketoconazole 2% cream** once or twice daily for face and body.",
            "**Hydrocortisone 1%** short bursts for inflamed face.",
            "**Maintenance** shampoo every 1-2 weeks prevents relapse.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Tacrolimus 0.1% or pimecrolimus 1%** for face without atrophy risk.",
            "**Roflumilast 0.3% foam** once daily from age 9 (FDA 2023).",
            "**Itraconazole 200 mg/day** for 7 days or fluconazole for severe disease.",
            "**Never oral ketoconazole** for skin disease - liver injury.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Infants**: oil, soft brush, mild shampoo; no salicylic acid.",
            "**Pregnancy**: topical azoles fine; avoid oral azoles.",
            "**HIV**: ART improves SD; may flare with IRIS.",
            "**Elderly with Parkinson disease**: simple caregiver maintenance plan.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Steroid misuse** gives atrophy, rosacea-like dermatitis and rebound.",
            "**Erythroderma** needs admission and a search for HIV or lymphoma.",
            "**Sick infant** with generalised rash needs urgent paediatric review.",
            "Refer if **no response at 4-6 weeks** of correct therapy.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for seborrhoeic dermatitis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ketoconazole 2% shampoo", "Scalp, leave 3-5 min, twice weekly", "2-4 weeks, then every 1-2 weeks", "Irritation, dry hair"],
            ["Ketoconazole 2% cream", "Face or body once or twice daily", "2-4 weeks", "Mild burning"],
            ["Ciclopirox 1% / selenium sulfide 2.5% / zinc pyrithione", "Shampoo 2-3 times weekly", "2-4 weeks, then weekly", "Selenium discolours dyed hair"],
            ["Hydrocortisone 1% cream", "Face, folds, infants once or twice daily", "Up to 1-2 weeks", "Atrophy if overused"],
            ["Tacrolimus 0.1% / pimecrolimus 1%", "Twice daily, face and folds", "2-4 weeks, then intermittent", "Burning, alcohol flushing"],
            ["Roflumilast 0.3% foam", "Once daily, age 9 and above", "As needed", "Diarrhoea, headache"],
            ["Itraconazole", "200 mg oral once daily", "7 days", "Liver injury, CYP3A4 interactions"],
          ],
        },
        {
          heading: "SD versus scalp psoriasis",
          columns: ["Feature", "Seborrhoeic dermatitis", "Psoriasis"],
          rows: [
            ["Edge", "Ill-defined", "Sharp"],
            ["Scale", "Greasy yellow, loose", "Thick silvery, adherent"],
            ["Hairline", "Rarely crossed", "Often crossed"],
            ["Other sites", "Face, ears, presternum", "Elbows, knees, sacrum, nails"],
            ["Trichoscopy", "Arborising vessels, yellow scale", "Red dots and globules"],
          ],
        },
        {
          heading: "Clinical forms",
          columns: ["Form", "Who", "Key feature"],
          rows: [
            ["Dandruff", "Adults", "Fine white scale, no redness"],
            ["Facial SD", "Adults", "Nasolabial folds, brows, blepharitis"],
            ["Petaloid trunk", "Adults", "Annular presternal patches"],
            ["Cradle cap", "Infants 2-10 weeks", "Yellow crusts, non-itchy"],
            ["Erythrodermic / Leiner", "Immunosuppressed, infants", "Generalised; admit"],
          ],
        },
      ],
      remember: [
        "Malassezia lipase makes **oleic acid** - oleic acid makes dandruff.",
        "**Folds in SD, folds spared in lupus** - the nasolabial fold test.",
        "Severe SD in a young adult = **test for HIV** (WHO stage 2).",
        "Shampoo stays on **3-5 minutes**, maintenance every 1-2 weeks.",
        "**No potent steroid, no combination cream** on the face.",
        "**Leiner disease** = generalised SD + diarrhoea + failure to thrive (C5).",
        "Infant SD is **non-itchy**; infant atopic dermatitis is itchy and spares the nappy.",
      ],
    },
  },
  "dermatology-contact-dermatitis": {
    checked: "2026-10",
    updated: [
      "ESCD hand eczema guideline 2022: chronic = over 3 months or 2+ relapses a year; patch test all chronic hand eczema",
      "EMA 2024 (FDA 2025): delgocitinib 20 mg/g cream approved for moderate-severe chronic hand eczema in adults",
      "ESCD patch test guideline 2015 (current): read at D2, D3/4 and about D7",
      "EU ban of methylisothiazolinone in leave-on cosmetics reflected in allergen counselling",
      "India: OSH Code 2020 replaces the Factories Act framework for occupational disease notification",
    ],
    master: {
      heading: "Contact dermatitis - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Eczema from an external agent: irritant (80%, non-immune) or allergic (20%, type IV)"],
        ["Burden", "Contact allergy in about 20% of people; hand eczema 1-year prevalence about 10%; 90% of occupational skin disease"],
        ["Indian allergens", "Parthenium, nickel, chromate (cement), PPD hair dye, fragrance, rubber, bindi adhesive"],
        ["ICD mechanism", "Direct barrier and keratinocyte damage; no memory; dose-dependent; wet work"],
        ["ACD mechanism", "Hapten - dendritic cell - lymph node T-cell priming (10-15 days); re-exposure gives eczema in 24-72 h"],
        ["Clinical", "ICD burns, dry and fissured, sharp edge; ACD itches, vesicular, spreads; site names the allergen"],
        ["Airborne vs photo", "Airborne involves eyelids, behind ears, under chin; photodermatitis spares them"],
        ["Differentials", "Atopic hand eczema, tinea (KOH), palmar psoriasis, scabies, angioedema, cellulitis"],
        ["Patch test", "D0 apply, D2 remove and read, D3/4 and D7 read; ICDRG ?+, +, ++, +++, IR"],
        ["Treatment", "Avoid, emollients, gloves; potent steroid hands, mild face; tacrolimus; prednisolone taper 2-3 weeks if extensive"],
        ["Chronic hand eczema", "Alitretinoin 30 mg 12-24 weeks, delgocitinib cream, phototherapy, azathioprine, methotrexate"],
        ["Occupational", "Mathias criteria (4 of 7); notify; compensation; substitution and protective equipment"],
        ["Refer", "Patch testing, erythroderma, facial swelling, occupational cases, failure at 3 months"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hand or face dermatitis - finding the cause",
        steps: [
          { label: "Eczema at a contact-exposed site?", detail: "Map the pattern: hands, face, feet, airborne", tone: "decision" },
          { label: "KOH mount first", detail: "Exclude tinea before any steroid", tone: "warn" },
          { label: "Detailed exposure history", detail: "Job tasks, gloves, cosmetics, hair dye, jewellery, plants, medicaments" },
          { label: "Burning, dry, wet-work exposure?", detail: "Likely irritant: reduce exposure, emollients", tone: "decision" },
          { label: "Itchy, vesicular, spreading, chronic?", detail: "Likely allergic: patch test with Indian standard series" },
          { label: "Relevant positive allergen", detail: "Avoidance list, substitutes, occupational report", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Contact and hand dermatitis treatment ladder",
        steps: [
          { label: "Avoid cause, emollients, gloves", detail: "Nitrile with cotton liners; alcohol rub over soap" },
          { label: "Topical steroid by site", detail: "Clobetasol or mometasone hands 2-4 weeks; mild steroid face" },
          { label: "Steroid-sparing topical", detail: "Tacrolimus 0.1% face; delgocitinib cream for chronic hand eczema" },
          { label: "Short systemic steroid for extensive ACD", detail: "Prednisolone 0.5-1 mg/kg tapered over 2-3 weeks", tone: "decision" },
          { label: "Specialist systemic therapy", detail: "Alitretinoin 30 mg, phototherapy, azathioprine, methotrexate, ciclosporin", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Irritant versus allergic contact dermatitis",
        columns: ["Feature", "Irritant", "Allergic"],
        rows: [
          ["Mechanism", "Direct damage", "Type IV hypersensitivity"],
          ["Who", "Anyone", "Sensitised only"],
          ["Onset", "Minutes to weeks", "24-72 hours after re-exposure"],
          ["Symptom", "Burning", "Itch"],
          ["Edge", "Sharp, at contact site", "Ill-defined, spreads"],
          ["Patch test", "Negative", "Positive and relevant"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Contact dermatitis** is eczema caused by an external agent.",
            "**Irritant** is about 80%; **allergic** is about 20%.",
            "About **20%** of people have a contact allergy; **nickel** is commonest worldwide.",
            "Hand eczema affects about **10%** of adults each year.",
            "In India, **parthenium**, chromate, nickel, PPD and fragrance lead.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Wet work**: hands wet over 2 hours a day or over 20 washes.",
            "**Irritants**: soap, detergent, solvents, cement, cutting oils, friction.",
            "**Allergens**: nickel, chromate, hair dye PPD, fragrance, rubber, preservatives, medicaments.",
            "**Atopic dermatitis** strongly predisposes to irritant hand eczema.",
            "Indian exposures: **bindi adhesive**, black henna, rubber chappals, toe rings.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**ICD**: direct barrier damage, no memory, dose-dependent.",
            "**ACD sensitisation**: hapten carried by dendritic cells primes T cells in 10-15 days.",
            "**ACD elicitation**: memory T cells cause eczema **24-72 hours** after re-exposure.",
            "**Contact urticaria** is type I, within minutes - different disease.",
            "**Phototoxic** is dose-dependent; **photoallergic** is type IV to a UV-altered hapten.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "ICD **burns**; dry, glazed, fissured with sharp edge.",
            "ACD **itches**; vesicular, ill-defined, spreads beyond contact site.",
            "**Site names the allergen**: earlobes nickel, scalp margins PPD, feet rubber.",
            "**Airborne** pattern involves eyelids, behind ears, under chin.",
            "**Photodermatitis** spares those shaded areas.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Tinea manuum**: one hand, two feet, KOH positive.",
            "**Atopic hand eczema**: childhood atopy, flexural history.",
            "**Palmar psoriasis**: sharp plaques, nail pits.",
            "**Angioedema** after hair dye: non-pitting, no vesicles, resolves in 72 hours.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**KOH** before steroids on hands or feet.",
            "**Patch test**: apply D0, remove D2, read D2, D3/4 and D7.",
            "**ICDRG**: ?+ doubtful, + weak, ++ strong, +++ extreme, IR irritant.",
            "Stop potent back steroids 1 week; **avoid tan** 4 weeks before.",
            "**Photopatch** for suspected photoallergy; prick test for latex.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Avoid** the cause; give a written allergen list.",
            "**Emollients** after each wash; nitrile gloves with cotton liners.",
            "**Potent steroid** on hands 2-4 weeks, then twice weekly.",
            "**Mild steroid or tacrolimus** for face and eyelids.",
            "**Permanganate soaks** for oozing acute dermatitis.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Extensive ACD: **prednisolone** 0.5-1 mg/kg, tapered over 2-3 weeks.",
            "**Alitretinoin** 30 mg daily 12-24 weeks; strictly teratogenic.",
            "**Delgocitinib cream** for chronic hand eczema (EMA 2024).",
            "Specialist: phototherapy, **azathioprine**, methotrexate, ciclosporin.",
          ],
        },
        {
          title: "Special groups and occupation",
          points: [
            "**Healthcare workers**: alcohol rub irritates less than soap.",
            "**Construction**: chromate in cement; ferrous sulphate lowers it.",
            "**Mathias criteria**: 4 of 7 yes suggests occupational cause.",
            "**Pregnancy**: postpone patch testing; no alitretinoin or methotrexate.",
            "Notify under **OSH Code 2020**; compensation under Employees' Compensation Act.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Chronic hand eczema** persists in about half; job loss.",
            "**Erythroderma** or massive facial oedema needs admission.",
            "**Hair dye ingestion** is a poisoning emergency, not dermatitis.",
            "**Eczema herpeticum** and staphylococcal infection complicate it.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for contact dermatitis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Clobetasol 0.05% / mometasone 0.1%", "Topical once or twice daily to hands", "2-4 weeks, then twice weekly", "Atrophy; not on face"],
            ["Hydrocortisone 1%", "Topical to face, flexures", "Up to 1-2 weeks", "Atrophy if prolonged"],
            ["Tacrolimus 0.1% ointment", "Topical twice daily", "2-4 weeks, then intermittent", "Burning"],
            ["Prednisolone", "Oral 0.5-1 mg/kg/day", "Taper over 2-3 weeks", "Hyperglycaemia, rebound if short"],
            ["Alitretinoin", "Oral 30 mg daily with food", "12-24 weeks", "Teratogenic, lipids, thyroid"],
            ["Delgocitinib 20 mg/g cream", "Topical twice daily", "Until clear", "Application-site reactions"],
            ["Azathioprine", "Oral 1-2.5 mg/kg/day", "Months, specialist", "Marrow suppression; check TPMT"],
          ],
        },
        {
          heading: "Allergen and site clues",
          columns: ["Allergen", "Source", "Site"],
          rows: [
            ["Nickel", "Jewellery, buckles, toe rings", "Earlobes, umbilicus, wrists"],
            ["Chromate", "Cement, leather", "Hands, feet"],
            ["PPD", "Black hair dye, black henna", "Scalp margins, face, ears"],
            ["Parthenium", "Congress grass", "Face, neck, forearms, eyelids"],
            ["Rubber chemicals", "Gloves, chappals", "Hands, feet"],
            ["Neomycin", "Topical antibiotics", "Leg ulcers, ears"],
          ],
        },
        {
          heading: "ICDRG patch test reading",
          columns: ["Grade", "Appearance", "Meaning"],
          rows: [
            ["?+", "Faint erythema", "Doubtful"],
            ["+", "Erythema, infiltration", "Weak positive"],
            ["++", "Papules and vesicles", "Strong positive"],
            ["+++", "Bullae or ulceration", "Extreme positive"],
            ["IR", "Glazed, sharp, fading", "Irritant reaction"],
          ],
        },
      ],
      remember: [
        "**ICD burns, ACD itches**; 80:20.",
        "ACD is **type IV**: 10-15 days to sensitise, 24-72 hours to react.",
        "Patch test **D0, D2, D3/4, D7**.",
        "**Airborne involves eyelids and behind ears**; photo spares them.",
        "**Parthenium** is the Indian signature allergen.",
        "**KOH before steroid** on any hand or foot eczema.",
        "**Mathias**: 7 questions, 4 yes = occupational.",
        "Prednisolone for ACD: **taper 2-3 weeks** or it rebounds.",
      ],
    },
  },
  "dermatology-vitiligo": {
    checked: "2026-10",
    updated: [
      "BAD vitiligo guideline 2021 (BJD 2022): potent steroid or TCI first line, NB-UVB for extensive disease, mini-pulse for rapid spread, TSH screening",
      "FDA 2022 and EMA 2023: ruxolitinib 1.5% cream approved for non-segmental vitiligo from age 12",
      "German S1 vitiligo guideline 2022: VGICC classification, activity assessment, combination therapy",
      "Oral JAK inhibitors in phase 3 trials 2023-2026: specialist and off-label only",
      "VGICC 2012 classification and VWG 2017 NB-UVB recommendations remain the reference",
    ],
    master: {
      heading: "Vitiligo - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acquired autoimmune loss of melanocytes; chalk-white, non-scaly, sharp patches with normal sensation"],
        ["Burden", "0.5-2% worldwide; Indian hospital studies 0.25-2.5%; half start before 20; thyroid disease in 15-20%"],
        ["Cause", "Polygenic; oxidative stress; triggers trauma, sunburn, stress, phenolic chemicals"],
        ["Mechanism", "CD8+ T cells, IFN-gamma - JAK1/2 - STAT1 - CXCL10 - CXCR3 loop; resident memory T cells cause relapse"],
        ["Classification", "VGICC 2012: non-segmental (generalised, acrofacial, mucosal, universal), segmental, mixed, unclassified"],
        ["Activity", "Trichrome, inflammatory border, confetti, Koebner; VIDA +4 to -1"],
        ["Diagnosis", "Clinical, Wood's lamp chalk-white, sensation normal; TSH and anti-TPO"],
        ["Differentials", "Leprosy, pityriasis versicolor, pityriasis alba, naevus depigmentosus, piebaldism, chemical leukoderma, MF"],
        ["Limited disease", "Potent steroid intermittent 3-6 months; tacrolimus 0.1% face; ruxolitinib 1.5% cream"],
        ["Active disease", "Oral mini-pulse betamethasone or dexamethasone 5 mg 2 days a week for 3-6 months"],
        ["Extensive disease", "NB-UVB 2-3 times weekly, raise 10-20% per session, judge at 3-6 months"],
        ["Stable disease", "Surgery after 1 year stable: punch, suction blister, cell suspension grafts"],
        ["Over 50-80%", "Depigmentation with monobenzone 20%; camouflage and sunscreen for all"],
        ["Counsel", "Not contagious, not leprosy, not diet; slow response; face best; maintenance tacrolimus"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "White patch in OPD - working it out",
        steps: [
          { label: "Test sensation and palpate nerves", detail: "Loss of sensation or thick nerve = leprosy pathway", tone: "warn" },
          { label: "Scale present?", detail: "KOH for pityriasis versicolor; faint scale on child's face = pityriasis alba", tone: "decision" },
          { label: "Present since birth and stable?", detail: "Naevus depigmentosus, piebaldism, ash-leaf macule", tone: "decision" },
          { label: "Wood's lamp chalk-white, sharp border?", detail: "Depigmentation supports vitiligo" },
          { label: "Vitiligo: classify and grade activity", detail: "VGICC type, VIDA, TICK signs; check TSH", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Vitiligo treatment ladder",
        steps: [
          { label: "Counsel, sunscreen, camouflage", detail: "For every patient" },
          { label: "Topical anti-inflammatory", detail: "Potent steroid body; tacrolimus 0.1% face; ruxolitinib 1.5% cream" },
          { label: "Stabilise active disease", detail: "Oral mini-pulse 5 mg on 2 consecutive days weekly, 3-6 months", tone: "decision" },
          { label: "Phototherapy", detail: "NB-UVB 2-3 times weekly; excimer for small patches" },
          { label: "Surgery when stable 1 year", detail: "Punch, suction blister or cell suspension grafts", tone: "good" },
          { label: "Depigmentation if over 50-80%", detail: "Monobenzone 20%, irreversible", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Vitiligo versus leprosy patch",
        columns: ["Feature", "Vitiligo", "Leprosy"],
        rows: [
          ["Colour", "Depigmented, milky white", "Hypopigmented, off-white"],
          ["Sensation", "Normal", "Reduced or lost"],
          ["Texture", "Normal", "Dry, hairless, reduced sweating"],
          ["Nerves", "Normal", "Thickened"],
          ["Wood's lamp", "Chalk-white accentuation", "No sharp accentuation"],
          ["Treatment", "Topical, phototherapy, surgery", "MDT under NLEP"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Vitiligo** is autoimmune loss of melanocytes giving milky-white patches.",
            "Affects **0.5-2%** worldwide; half start before age 20.",
            "**Autoimmune thyroid disease** in about 15-20% of adults.",
            "Risk to a first-degree relative is about **6%**.",
            "In India, heavy **stigma** and confusion with leprosy.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "**Polygenic**: HLA, PTPN22, NLRP1, tyrosinase genes.",
            "**Oxidative stress** in melanocytes alerts innate immunity.",
            "**CD8+ T cells** release IFN-gamma acting through JAK1/2 and STAT1.",
            "Keratinocyte **CXCL10** recruits more CXCR3+ T cells.",
            "**Resident memory T cells** explain relapse at the same sites.",
            "Repigmentation comes from **hair follicle** melanocyte stem cells.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**VGICC 2012**: non-segmental, segmental, mixed, unclassified.",
            "**Non-segmental**: generalised, acrofacial, mucosal, universal.",
            "**Segmental**: unilateral, early onset, stabilises in 1-2 years.",
            "**Activity signs (TICK)**: trichrome, inflammatory border, confetti, Koebner.",
            "**VIDA** +4 means activity within 6 weeks; 0 means stable 1 year.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Asymptomatic **chalk-white**, non-scaly patches with sharp borders.",
            "Face, hands, feet, genitals and **friction sites**.",
            "**Sensation normal** - the key difference from leprosy.",
            "**Wood's lamp** shows bright chalk-white accentuation.",
            "**Leukotrichia** predicts poor medical response.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Leprosy**: hypopigmented, anaesthetic, thick nerves.",
            "**Pityriasis versicolor**: fine scale, KOH positive.",
            "**Pityriasis alba**: atopic child's face, faint scale.",
            "**Naevus depigmentosus** and **piebaldism**: present from birth, stable.",
            "**Chemical leukoderma** at bindi or footwear sites.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Clinical diagnosis** with Wood's lamp.",
            "**TSH and anti-TPO** at baseline in adults.",
            "**Slit-skin smear** if leprosy possible; KOH if scaly.",
            "**Biopsy** only if atypical, to exclude mycosis fungoides.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Potent topical steroid** once daily, intermittent, up to 3-6 months.",
            "**Tacrolimus 0.1%** twice daily for face and flexures.",
            "**Ruxolitinib 1.5% cream** twice daily, up to 10% BSA, age 12+.",
            "**Sunscreen and camouflage** for everyone.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Oral mini-pulse** 5 mg on 2 consecutive days weekly to halt spread.",
            "**NB-UVB** 2-3 times weekly; increase dose 10-20% per session.",
            "**Excimer 308 nm** for small stable patches.",
            "**Grafting** when stable 1 year; segmental vitiligo responds best.",
            "**Monobenzone 20%** depigmentation if over 50-80% involved.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: tacrolimus or short steroid courses; ruxolitinib from 12.",
            "**Pregnancy**: topical steroid and NB-UVB with folic acid; no PUVA or JAK.",
            "**Checkpoint inhibitor** depigmentation in melanoma is a good sign.",
            "**Diabetes**: monitor glucose with steroid pulses.",
          ],
        },
        {
          title: "Complications, referral and follow-up",
          points: [
            "**Relapse** in about 40% within a year; maintain tacrolimus twice weekly.",
            "**Depression** and social stigma are the main burden.",
            "**Eye pain or hearing loss** suggests VKH; refer urgently.",
            "Review every **3 months** with photographs; stop failed treatment at 3-6 months.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for vitiligo",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Mometasone 0.1% / clobetasol 0.05%", "Topical once daily, intermittent", "Up to 3-6 months", "Atrophy, striae; avoid long use on face"],
            ["Tacrolimus 0.1% ointment", "Topical twice daily; maintenance twice weekly", "6 months or more", "Burning, flushing with alcohol"],
            ["Ruxolitinib 1.5% cream", "Topical twice daily, max 10% BSA", "24-52 weeks", "Acne, itch; not in pregnancy"],
            ["Betamethasone / dexamethasone mini-pulse", "Oral 5 mg on 2 consecutive days weekly", "3-6 months", "Weight gain, insomnia, glucose and BP rise"],
            ["NB-UVB 311 nm", "2-3 sessions weekly, raise 10-20% each", "3-6 months to judge; up to 1-2 years", "Erythema, burning; eye protection"],
            ["Monobenzone 20%", "Topical twice daily to remaining skin", "Months; irreversible", "Irritation; permanent depigmentation"],
          ],
        },
        {
          heading: "Non-segmental versus segmental vitiligo",
          columns: ["Feature", "Non-segmental", "Segmental"],
          rows: [
            ["Distribution", "Symmetrical, bilateral", "Unilateral, dermatomal or blaschkoid"],
            ["Onset", "Any age", "Childhood"],
            ["Course", "Chronic, flares", "Rapid spread, stable in 1-2 years"],
            ["Leukotrichia", "Late", "Early"],
            ["Autoimmunity", "Common", "Uncommon"],
            ["Best treatment", "Topical and NB-UVB", "Surgery"],
          ],
        },
        {
          heading: "White patch differentials",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Vitiligo", "Chalk-white, sharp, normal sensation", "Wood's lamp"],
            ["Leprosy", "Hypopigmented, anaesthetic, thick nerves", "Sensation, slit-skin smear"],
            ["Pityriasis versicolor", "Fine scale, upper trunk", "KOH"],
            ["Naevus depigmentosus", "From birth, stable, serrated edge", "History"],
            ["Naevus anaemicus", "Vanishes on pressure", "Diascopy"],
            ["Hypopigmented MF", "Persistent trunk patches, young adult", "Biopsy"],
          ],
        },
      ],
      remember: [
        "**Vitiligo: no colour, full sensation; leprosy: less colour, less sensation.**",
        "Activity is **TICK**: trichrome, inflammatory border, confetti, Koebner.",
        "**IFN-gamma - JAK - STAT - CXCL10** is the vitiligo axis.",
        "**No follicle, no repigmentation**: lips, fingertips and white hairs respond poorly.",
        "**Segmental = surgical**; stable 1 year before grafting.",
        "**Mini-pulse**: 5 mg on 2 consecutive days a week.",
        "Check **TSH** - thyroid disease in 1 in 5.",
      ],
    },
  },
};

export default revision;
