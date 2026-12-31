import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-lichen-simplex-prurigo": {
    checked: "2026-12",
    updated: [
      "FDA September 2022: dupilumab, first approved drug for adult prurigo nodularis",
      "FDA August 2024: nemolizumab, IL-31 receptor blocker, approved for adult prurigo nodularis",
      "Delphi consensus 2026: baseline work-up includes HIV and hepatitis B and C serology",
      "December 2026: povorcitinib met phase 3 endpoints in company topline results; not yet standard treatment",
    ],
    master: {
      heading: "Lichen simplex and prurigo in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "LSC: lichenified plaque from rubbing. PN: many nodules, itch 6 weeks or more, repeated scratching"],
        ["Mechanism", "Itch, scratch, barrier damage, IL-4/13/31, nerve change, thickening"],
        ["Causes", "Skin, systemic, neuropathic, psychological, mixed"],
        ["LSC signs", "Thick plaque, criss-cross lines; nape, ankle, forearm, genitals"],
        ["PN signs", "Crusted firm nodules, symmetrical, butterfly sign"],
        ["Severity", "Itch 0-10; nodules 6-19 mild, 20-100 moderate, over 100 severe"],
        ["Tests for PN", "CBC, glucose, creatinine, liver enzymes, TSH, urine, HIV, HBV, HCV"],
        ["Exclude first", "Scabies and tinea; biopsy a single atypical nodule"],
        ["First line", "Emollient, cover, clobetasol 0.05% for 2-4 weeks"],
        ["Injection", "Triamcinolone 5-10 mg/mL LSC; 10-20 mg/mL PN, every 4 weeks"],
        ["Neuropathic itch", "Capsaicin or lidocaine; gabapentin from 100-300 mg at night"],
        ["Severe PN", "UVB, methotrexate weekly, dupilumab or nemolizumab"],
        ["Refer", "Doubt, over 20 nodules, no response in 4-8 weeks, systemic signs"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up of a scratched plaque or nodule",
        steps: [
          { label: "Confirm chronic itch and scratching", detail: "6 weeks or more; itch score 0-10" },
          { label: "Look for scabies and tinea", detail: "Burrows, contacts, active edge; scraping and KOH", tone: "decision" },
          { label: "Fixed burning patch?", detail: "T2-T6 back or C5-C6 forearm suggests neuropathic itch", tone: "decision" },
          { label: "Many nodules or widespread itch", detail: "CBC, glucose, creatinine, liver, TSH, urine, HIV, HBV, HCV" },
          { label: "Single growing, ulcerated or blistered lesion", detail: "Biopsy; add immunofluorescence for blisters", tone: "warn" },
          { label: "Name the cause and break the cycle", detail: "Treat itch, cause and lesion together", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          { label: "Step 1: cover and moisturise", detail: "Emollient, dressing, short nails, habit reversal" },
          { label: "Step 2: potent topical steroid", detail: "Clobetasol 0.05% for 2-4 weeks, with occlusion on limited areas" },
          { label: "Step 3: inject thick lesions", detail: "Triamcinolone 5-20 mg/mL every 4 weeks; at most 40 mg a session" },
          { label: "Step 4: treat nerves", detail: "Gabapentin 100-300 mg at night, raised slowly; reduce in CKD", tone: "decision" },
          { label: "Step 5: UVB or immunosuppressant", detail: "Methotrexate 7.5-15 mg once weekly with tests", tone: "warn" },
          { label: "Step 6: biologic", detail: "Dupilumab every 2 weeks or nemolizumab every 4 weeks", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Plaque or nodule?",
        columns: ["Feature", "Lichen simplex", "Prurigo nodularis"],
        rows: [
          ["Hand action", "Rubbing", "Digging"],
          ["Lesion", "Lichenified plaque", "Firm crusted nodule"],
          ["Number", "One or a few", "Many"],
          ["Blood tests", "If clues", "Usually"],
          ["Steroid injection", "5-10 mg/mL", "10-20 mg/mL"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Lichen simplex** is a thickened plaque caused by repeated rubbing.",
            "**Prurigo nodularis** has many firm nodules and itch for 6 weeks or more.",
            "Both are kept going by the **itch-scratch cycle**.",
            "A fall of **4 points** in itch score is a meaningful response.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Skin**: eczema, dry skin, scabies, bites and contact allergy.",
            "**Systemic**: CKD, liver disease, thyroid disease, HIV, hepatitis and lymphoma.",
            "**Neuropathic**: nerve root disease, zoster and diabetes.",
            "**Anxiety and depression** often maintain scratching but are seldom the only cause.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Scratching damages the barrier and releases **IL-4, IL-13 and IL-31**.",
            "**IL-31** acts directly on itch nerves.",
            "Repeated trauma causes **thick epidermis and dermal fibrosis**.",
            "Most chronic itch is **not due to histamine**, so antihistamines often fail.",
          ],
        },
        {
          title: "Examination",
          points: [
            "LSC shows **exaggerated skin markings** on nape, ankle, forearm or genitals.",
            "PN shows symmetrical, crusted nodules on **reachable skin**.",
            "**Butterfly sign** is sparing of the mid-upper back.",
            "A patch beside the shoulder blade is **notalgia paraesthetica**, T2-T6.",
            "Itchy outer forearms relieved by ice suggest **brachioradial pruritus**, C5-C6.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "A single LSC plaque with a clear cause needs **no blood tests**.",
            "For PN send **CBC, glucose, creatinine, liver enzymes, TSH** and urinalysis.",
            "Add **HIV and hepatitis B and C** tests.",
            "Do **KOH** or scraping if tinea or scabies is possible.",
            "**Biopsy** an atypical, single, ulcerated, blistering or resistant lesion.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **emollient, cover and habit reversal** for everyone.",
            "**Clobetasol 0.05%** ointment for 2-4 weeks, then taper.",
            "**Occlusion** increases steroid entry and blocks scratching.",
            "Inject **triamcinolone** 5-10 mg/mL for LSC, 10-20 mg/mL for nodules.",
            "Use **tacrolimus 0.1%** on the face, flexures and for maintenance.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Gabapentin** starts at 100-300 mg at night for neuropathic itch.",
            "**Narrowband UVB** is given 2-3 times a week.",
            "**Methotrexate** is 7.5-15 mg once weekly with folic acid and tests.",
            "**Dupilumab** is 600 mg, then 300 mg every 2 weeks.",
            "**Nemolizumab** is injected every 4 weeks.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "In dialysis, start gabapentin at **100 mg after dialysis**.",
            "In **HIV**, optimise antiretroviral therapy and prefer phototherapy.",
            "Itch without rash in pregnancy needs **bile acids**.",
            "Avoid **sedating antihistamines** in older people.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Fever, sweats, weight loss or nodes** need urgent investigation.",
            "A **single growing ulcerated nodule** needs biopsy.",
            "**Weakness or a sensory level** needs emergency spinal care.",
            "Refer if there is **no response in 4-8 weeks** or the disease is widespread.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Dupilumab** was approved by the FDA for PN in 2022.",
            "**Nemolizumab** followed in August 2024.",
            "**Povorcitinib** reported positive phase 3 topline results in December 2026.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Clobetasol 0.05%", "Topical once or twice daily", "2-4 weeks, then taper", "Atrophy; avoid face"],
            ["Triamcinolone", "5-20 mg/mL into lesion", "Every 4 weeks", "Dents, pale skin, glucose rise"],
            ["Tacrolimus 0.1%", "Topical twice daily", "Weeks to months", "Burning"],
            ["Gabapentin", "100-300 mg at night, then raise", "Weeks to months", "Sedation; reduce in CKD"],
            ["Methotrexate", "7.5-15 mg once weekly oral", "Months", "Marrow, liver; not in pregnancy"],
            ["Dupilumab", "600 mg SC, then 300 mg every 2 weeks", "Assess at 24 weeks", "Conjunctivitis"],
            ["Nemolizumab", "60 mg SC, then 30 mg every 4 weeks below 90 kg", "Assess at 16 weeks", "Headache, eczema"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Tinea", "Active edge", "KOH"],
            ["Scabies", "Burrows, itchy family", "Dermoscopy or scraping"],
            ["Hypertrophic lichen planus", "Violet shins, oral lace", "Biopsy"],
            ["Pemphigoid nodularis", "Older, blisters", "Immunofluorescence"],
            ["Squamous cell carcinoma", "Single growing ulcer", "Biopsy"],
          ],
        },
        {
          heading: "Prurigo severity by nodule count",
          columns: ["Stage", "Nodules"],
          rows: [
            ["Clear", "0"],
            ["Almost clear", "1-5"],
            ["Mild", "6-19"],
            ["Moderate", "20-100"],
            ["Severe", "More than 100"],
          ],
        },
      ],
      remember: [
        "**Rub makes a plaque; dig makes a nodule.**",
        "**Butterfly sign** means that the hand made the lesion.",
        "**KOH before clobetasol.**",
        "**T2-T6 back, C5-C6 forearm** for neuropathic itch.",
        "**IL-31** is the itch cytokine.",
        "**Treat until flat**, not just until comfortable.",
        "**Methotrexate is weekly**, never daily.",
      ],
    },
  },
  "dermatology-annular-granuloma-lesions": {
    checked: "2026-12",
    updated: [
      "MoHFW 1 April 2025: three-drug MDT for both paucibacillary and multibacillary leprosy",
      "Systematic review 2025: hydroxychloroquine and phototherapy proposed first for generalised granuloma annulare",
      "ACR/AAD/RDS/AAO 2020 statement: hydroxychloroquine at or below 5 mg/kg/day, annual eye screening by year 5",
    ],
    master: {
      heading: "Ring-shaped rashes in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Ring with active edge and clearer centre; a pattern, not a diagnosis"],
        ["First two to exclude", "Tinea by KOH; leprosy by sensation and nerves"],
        ["Scaly rings", "Tinea, pityriasis rosea, eczema, psoriasis, subacute lupus, syphilis"],
        ["Smooth rings", "GA, leprosy, sarcoidosis, urticaria, erythema marginatum"],
        ["History", "Duration, itch, numbness, creams, contacts, joints, sexual risk"],
        ["Examination", "Edge, scale, centre, site, sensation, nerves, palms and mouth"],
        ["Bedside tests", "KOH from edge, touch and temperature, pen mark, diascopy"],
        ["Further tests", "Smear, syphilis and HIV, ANA with anti-Ro, edge biopsy"],
        ["GA picture", "Smooth beaded ring on hand or foot, normal sensation"],
        ["GA treatment", "Reassure; clobetasol; triamcinolone 2.5-5 mg/mL"],
        ["Generalised GA", "HbA1c, lipids; phototherapy or hydroxychloroquine"],
        ["Leprosy", "Three-drug MDT; prednisolone for reaction"],
        ["Emergency rings", "Rheumatic fever, neonatal lupus, severe drug reaction, anaphylaxis"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Bedside approach to a ring",
        steps: [
          { label: "Is the patient unwell?", detail: "Fever, joints, airway, mucosa or newborn: act the same day", tone: "warn" },
          { label: "Is there scale?", detail: "Yes: scrape the active edge for KOH", tone: "decision" },
          { label: "Is sensation reduced or a nerve thick?", detail: "Yes: leprosy; register and start MDT", tone: "decision" },
          { label: "Does it move within 24 hours?", detail: "Yes: urticaria; mark with a pen", tone: "decision" },
          { label: "Smooth, beaded and normal sensation?", detail: "Granuloma annulare; reassure" },
          { label: "Still unclear", detail: "Syphilis test, ANA with anti-Ro, edge biopsy" },
          { label: "Treat the named diagnosis", detail: "No steroid mixture as a trial", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Granuloma annulare treatment",
        steps: [
          { label: "Few painless rings", detail: "Reassure; about half clear within 2 years", tone: "good" },
          { label: "Treatment wanted", detail: "Clobetasol 0.05% to the edge for 2-4 weeks, or tacrolimus 0.1%" },
          { label: "Persistent ring", detail: "Triamcinolone 2.5-5 mg/mL every 4-6 weeks" },
          { label: "Generalised disease", detail: "Check HbA1c and lipids; refer", tone: "decision" },
          { label: "Specialist treatment", detail: "Phototherapy or hydroxychloroquine up to 5 mg/kg/day", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Three rings, three plans",
        columns: ["Feature", "Tinea", "Granuloma annulare", "Leprosy"],
        rows: [
          ["Scale", "Outer edge", "None", "Dry, little scale"],
          ["Sensation", "Normal", "Normal", "Reduced"],
          ["Itch", "Marked", "Mild", "Usually none"],
          ["Test", "KOH", "Clinical or biopsy", "Sensation and nerves"],
          ["Treatment", "Antifungal", "Reassure or local steroid", "MDT"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Annular** means a ring with an active edge and clearer centre.",
            "It is a **pattern**, not a diagnosis.",
            "In India exclude **tinea and leprosy** first.",
            "**Granuloma annulare** is a benign smooth ring, usually on hands or feet.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Scaly**: tinea, pityriasis rosea, eczema, psoriasis, lupus and syphilis.",
            "**Smooth**: GA, leprosy, sarcoidosis and urticaria.",
            "**Blistering**: impetigo and linear IgA disease.",
            "**Generalised GA** means more than about 10 lesions.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Dermatophytes grow outwards, so living fungus is at the **edge**.",
            "Leprosy and sarcoidosis have **granulomas** at the advancing border.",
            "GA shows altered collagen, histiocytes and **mucin**.",
            "Subacute lupus combines sunlight with **anti-Ro** antibody.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about duration, itch, **numbness**, creams, contacts and joint pain.",
            "A **herald patch** before a trunk rash suggests pityriasis rosea.",
            "**Steroid mixtures** blur tinea and cause tinea incognito.",
            "Fading rings with fever and arthritis suggest **rheumatic fever**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Check **edge, scale, centre, site and sensation** in order.",
            "Tinea scales at the **outer edge**; pityriasis rosea has an inner collar.",
            "Feel the **ulnar, great auricular and common peroneal nerves**.",
            "GA feels like **firm beads** under normal skin.",
            "Look at **palms, soles, mouth and genitals** for syphilis.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Do **KOH from the edge** of every scaly ring.",
            "**Pen marking** separates urticaria from a fixed rash.",
            "**Diascopy** showing apple-jelly colour suggests a granuloma.",
            "Test **syphilis and HIV** when palms, soles or mucosa are involved.",
            "Biopsy the **active edge** if the cause stays unclear.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**No steroid** before tinea is excluded.",
            "Limited tinea needs a **topical antifungal** 2 cm beyond the edge.",
            "Leprosy needs **three-drug MDT** in both groups.",
            "Localised GA often needs only **reassurance**.",
            "Eczema needs emollient and a **potent topical steroid**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Inject GA edge with **triamcinolone 2.5-5 mg/mL** if treatment is wanted.",
            "Generalised GA: **phototherapy or hydroxychloroquine**.",
            "Keep hydroxychloroquine at or below **5 mg/kg/day** and screen eyes.",
            "Extensive tinea: **itraconazole 200 mg daily** for 4-8 weeks.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "New nerve loss in leprosy needs **prednisolone 40 mg daily** and referral.",
            "Rings in a newborn need an **ECG** for heart block.",
            "Mucosal erosions with targets mean **admission**.",
            "Wood-grain rings need a **cancer search**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "From **1 April 2025** India gives three-drug MDT to all leprosy groups.",
            "A **2025 review** proposes hydroxychloroquine and phototherapy first for generalised GA.",
            "**JAK inhibitors** for GA have only small studies.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Terbinafine 1% cream", "Topical twice daily", "2-4 weeks after clearing", "Irritation"],
            ["Itraconazole", "200 mg daily oral after food", "4-8 weeks", "Heart failure, liver, interactions"],
            ["Clobetasol 0.05%", "Topical to GA edge", "2-4 weeks", "Atrophy; exclude tinea"],
            ["Triamcinolone", "2.5-5 mg/mL into edge", "Every 4-6 weeks", "Dents, pale skin"],
            ["Hydroxychloroquine", "200-400 mg daily, up to 5 mg/kg/day", "Judge at 3-6 months", "Retina, QT interval"],
            ["Benzathine penicillin G", "2.4 million units IM", "Once for early syphilis", "Allergy"],
          ],
        },
        {
          heading: "Ring decision table",
          columns: ["Diagnosis", "Best clue", "Test"],
          rows: [
            ["Tinea", "Itchy scaly edge", "KOH"],
            ["GA", "Smooth beaded ring", "Clinical or biopsy"],
            ["Leprosy", "Numb dry patch, thick nerve", "Sensory test, smear"],
            ["Pityriasis rosea", "Herald patch, inner collar", "Clinical"],
            ["Subacute lupus", "Sun-exposed scaly rings", "Anti-Ro"],
            ["Syphilis", "Palms, soles, mouth", "VDRL or RPR and treponemal test"],
            ["Urticaria", "Gone within 24 hours", "Pen mark"],
          ],
        },
        {
          heading: "Rings that need urgent action",
          columns: ["Picture", "Think of", "Do now"],
          rows: [
            ["Fever, arthritis, fading rings", "Rheumatic fever", "Admit, ECG and echo"],
            ["Newborn facial rings", "Neonatal lupus", "ECG"],
            ["Targets and mucosal erosions", "Severe drug reaction", "Stop drug, admit"],
            ["Swollen old patches, weak hand", "Leprosy type 1 reaction", "Prednisolone and MDT"],
          ],
        },
      ],
      remember: [
        "**Scale: scrape it. Smooth: feel it. Moving: mark it.**",
        "**Edge** for KOH and edge for biopsy.",
        "**GA**: no scale, normal feeling.",
        "**Numb ring** means leprosy.",
        "**Palms and soles** mean syphilis testing.",
        "**Anti-Ro**: rings in the mother, heart block in the baby.",
        "**Half of localised GA** clears in 2 years.",
      ],
    },
  },
  "dermatology-adult-female-acne-scars": {
    checked: "2026-12",
    updated: [
      "AAD 2024: conditional recommendations for combined pills, spironolactone, clascoterone and azelaic acid",
      "SAFA (BMJ 2023): spironolactone better than placebo, with a larger benefit at week 24",
      "FASCE 2024: spironolactone outperformed a doxycycline-first plan at 6 months",
      "International PCOS Guideline 2023: AMH may replace ultrasound in adults",
      "PRACT-India 2025: Indian acne consensus with 36 final statements",
    ],
    master: {
      heading: "Adult female acne, marks and scars in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acne at 25 years or later: persistent, recurrent or late-onset"],
        ["Pattern", "Lower face, premenstrual flare, marks; hormones usually normal"],
        ["Hormonal clues", "Irregular cycles, hirsutism, hair thinning, virilisation"],
        ["Tests if clues", "Testosterone, SHBG, DHEAS, 17-OHP, TSH, prolactin, pregnancy test"],
        ["Triggers", "Cosmetics, steroid creams, progestogens, friction"],
        ["Topical base", "Adapalene, benzoyl peroxide, azelaic acid, sunscreen"],
        ["Spironolactone", "50 mg, then 100 mg daily; contraception; judge at 3-6 months"],
        ["Combined pill", "If contraception wanted and no clot, aura or smoking risk"],
        ["Pregnancy", "Azelaic acid, benzoyl peroxide; no retinoid, tetracycline or spironolactone"],
        ["Marks", "Brown: sunscreen and azelaic acid. Red: time or vascular laser"],
        ["Ice-pick scar", "Under 2 mm: TCA CROSS or punch"],
        ["Rolling scar", "Fibrous bands: subcision"],
        ["Boxcar scar", "Laser or microneedling; punch if deep"],
        ["Refer", "Virilisation, nodules, scarring, failed treatment, severe distress"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Does this woman need hormone tests?",
        steps: [
          { label: "Acne at 25 years or later", detail: "Confirm comedones; exclude rosacea and steroid acne" },
          { label: "Rapid virilisation?", detail: "Yes: urgent testosterone, DHEAS and imaging", tone: "warn" },
          { label: "Irregular periods, hirsutism or hair loss?", detail: "No: treat without routine tests", tone: "decision" },
          { label: "Send the first panel", detail: "Testosterone, SHBG, DHEAS, 17-OHP, TSH, prolactin, pregnancy test" },
          { label: "Apply PCOS criteria", detail: "Two of three; ultrasound or AMH in adults" },
          { label: "Treat skin and cause together", detail: "Check glucose, lipids and BP in PCOS", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for adult female acne",
        steps: [
          { label: "Step 1: skin care", detail: "Gentle cleanser, light moisturiser, sunscreen; stop steroid cream" },
          { label: "Step 2: topical treatment", detail: "Adapalene 0.1% with benzoyl peroxide 2.5%, or azelaic acid 15-20%" },
          { label: "Step 3: ask about pregnancy and clot risk", detail: "Smoking, aura, BP, thrombosis and contraception", tone: "decision" },
          { label: "Step 4: hormonal treatment", detail: "Combined pill, or spironolactone 50 mg then 100 mg daily" },
          { label: "Step 5: isotretinoin referral", detail: "Nodules, scars or failure; strict pregnancy prevention", tone: "warn" },
          { label: "Step 6: maintain, then treat scars", detail: "Topical retinoid; procedures after control", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Choose treatment by scar type",
        root: "Mark or scar after acne",
        arms: [
          {
            label: "Flat colour mark",
            tone: "good",
            steps: ["Brown: sunscreen and azelaic acid", "Red: wait; vascular laser if persistent"],
          },
          {
            label: "Ice-pick",
            steps: ["Narrow pit under 2 mm", "TCA CROSS or punch excision"],
          },
          {
            label: "Rolling",
            steps: ["Improves on stretching", "Subcision with microneedling or filler"],
          },
          {
            label: "Boxcar",
            steps: ["Steep sides, flat base", "Shallow: laser or needling; deep: punch"],
          },
          {
            label: "Raised",
            tone: "warn",
            steps: ["Within or beyond wound", "Silicone and triamcinolone; avoid simple excision"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Adult female acne** occurs at 25 years or later.",
            "About **80%** is persistent from the teens.",
            "A **scar** changes contour; a **mark** changes only colour.",
            "Most women have **normal hormone levels**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Oil glands are **over-sensitive** to normal androgens.",
            "**PCOS** is the commonest endocrine cause.",
            "**Progestogen-only** methods may worsen acne.",
            "Heavy **cosmetics, hair oil and steroid creams** are avoidable triggers.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Ice-pick**: narrow deep pit under 2 mm.",
            "**Boxcar**: steep sides and flat base.",
            "**Rolling**: wide waves caused by fibrous bands.",
            "**Goodman and Baron grade 4** scars do not flatten on stretching.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Typical acne affects the **jawline** and flares before periods.",
            "Ask about **cycles, hair growth, contraception and pregnancy plans**.",
            "Ask about **smoking, migraine with aura and clots** before a pill.",
            "**No comedones** means think of rosacea or perioral dermatitis.",
            "**Side lighting and stretching** show the scar type.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No routine hormone tests** if cycles are regular and no androgen signs exist.",
            "With clues, send **testosterone, SHBG, DHEAS, 17-OHP, TSH and prolactin**.",
            "**17-OHP above 200 ng/dL** needs ACTH testing.",
            "**AMH** may replace ultrasound for PCOS in adults only.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use gentle cleanser, moisturiser and **SPF 30 or more**.",
            "**Adapalene 0.1%** at night with benzoyl peroxide 2.5%.",
            "**Azelaic acid 15-20%** treats both spots and brown marks.",
            "**Doxycycline 100 mg daily** is limited to about 3 months.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Spironolactone** starts at 50 mg and rises to 100 mg daily.",
            "**Contraception** is needed with spironolactone.",
            "A **combined pill** suits women who want contraception and have no clot risk.",
            "**Isotretinoin** is for nodular, scarring or resistant acne.",
            "Scars: **CROSS** for ice-pick, **subcision** for rolling, punch for deep boxcar.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "In pregnancy use **azelaic acid** and limited benzoyl peroxide.",
            "Avoid **retinoids, tetracyclines and spironolactone** in pregnancy.",
            "Avoid the combined pill for **6 weeks** after birth if breastfeeding.",
            "Test **potassium** in CKD, age over 45 or with ACE inhibitors.",
            "Indian skin has a higher risk of **pigment change** after laser.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Rapid virilisation** needs an urgent tumour search.",
            "**Suicidal thoughts** need same-day help.",
            "**Leg swelling or chest pain** on a pill means possible clot.",
            "Refer **nodules, scarring or two failed regimens**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AAD 2024** conditionally recommends spironolactone and combined pills.",
            "**SAFA 2023** showed greater benefit at 24 weeks than at 12 weeks.",
            "**FASCE 2024** favoured spironolactone over a doxycycline-first plan.",
            "**PRACT-India 2025** gives Indian consensus statements.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adapalene 0.1%", "Topical at night", "12 weeks, then maintain", "Dryness; avoid in pregnancy"],
            ["Azelaic acid 15-20%", "Topical once or twice daily", "3-6 months", "Stinging; usable in pregnancy"],
            ["Spironolactone", "50 mg, then 100 mg daily oral", "Judge at 3-6 months", "Bleeding, headache, potassium; contraception"],
            ["Combined pill", "One tablet daily", "Judge after 3-6 cycles", "Clots; not with aura or heavy smoking at 35 or over"],
            ["Doxycycline", "100 mg daily oral", "Up to 3 months", "Sun reaction, oesophagitis; not in pregnancy"],
            ["Hydroquinone 2-4%", "At night to dark marks", "Up to about 3 months", "Ochronosis"],
          ],
        },
        {
          heading: "Scars and procedures",
          columns: ["Scar", "Clue", "Treatment"],
          rows: [
            ["Ice-pick", "Pit under 2 mm", "TCA CROSS or punch"],
            ["Boxcar", "Steep sides", "Laser, needling or punch"],
            ["Rolling", "Waves, better on stretch", "Subcision"],
            ["Hypertrophic or keloid", "Raised", "Silicone and triamcinolone"],
          ],
        },
        {
          heading: "Mark or scar?",
          columns: ["Feature", "Brown mark", "Red mark", "Scar"],
          rows: [
            ["Surface", "Flat", "Flat", "Pitted or raised"],
            ["Pressure", "No blanching", "Blanches", "Shape stays"],
            ["Course", "Months or longer", "Weeks to months", "Permanent"],
          ],
        },
      ],
      remember: [
        "**25 years** marks adult acne.",
        "**Flat fades, dent stays.**",
        "**Ice-pick: CROSS. Rolling: release. Deep boxcar: punch.**",
        "**Aura or heavy smoking at 35 or over**: no oestrogen.",
        "**Spironolactone**: ask about pregnancy, potassium and other pills.",
        "**Azelaic acid** works for spots, marks and pregnancy.",
        "**Control acne first**, then treat scars.",
      ],
    },
  },
};

export default revision;
