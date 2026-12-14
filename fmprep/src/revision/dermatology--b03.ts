import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-pigmentation-melasma": {
    checked: "2026-10",
    updated: [
      "Visible-light protection with iron oxide tinted sunscreen added as standard care (Bolognia 5e 2024)",
      "Oral tranexamic acid 250 mg twice daily as adjunct for resistant melasma with thrombotic screening (Bolognia 5e 2024)",
      "mMASI adopted as preferred severity score (Bolognia 5e 2024)",
      "US hydroquinone moved off over-the-counter sale under the CARES Act (US FDA 2020)",
    ],
    master: {
      heading: "Melasma and hyperpigmentation - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acquired chronic relapsing symmetrical brown facial hypermelanosis in women of reproductive age"],
        ["Epidemiology", "Female:male about 9:1 (men about one-fifth in Indian series); onset 20-40 years; skin types III-V"],
        ["Causes", "UV and visible light, pregnancy, OCP/HRT, family history 40-60%, cosmetics, heat, phenytoin"],
        ["Pathophysiology", "Hyperfunctional melanocytes (MITF, tyrosinase), photo-damaged dermis, VEGF vascularity, plasmin"],
        ["Patterns", "Centrofacial, malar, mandibular; extrafacial forearms"],
        ["Depth", "Wood's lamp: epidermal (enhances), dermal (no), mixed, indeterminate in types V-VI"],
        ["Scores", "MASI 0-48 weights 30-30-30-10; mMASI 0-24; MELASQOL 7-70"],
        ["Differentials", "PIH, Hori naevus, LPP, Riehl melanosis, ochronosis, TSDF, Addison"],
        ["First line", "Tinted sunscreen SPF 30+, stop triggers, HQ 2-4% at night 8-12 weeks"],
        ["Triple combination", "HQ 4% + tretinoin 0.05% + fluocinolone 0.01% at night, max 8 weeks, then taper"],
        ["Maintenance", "Azelaic acid 20%, niacinamide, kojic acid, cysteamine, thiamidol"],
        ["Resistant", "Oral TXA 250 mg twice daily 8-12 weeks; peels; cautious lasers"],
        ["Pregnancy", "Sunscreen and azelaic acid only; no HQ, retinoid or oral TXA"],
        ["Steroid misuse", "TSDF: telangiectasia, atrophy, steroid rosacea, rebound - stop steroid, tacrolimus, doxycycline"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Facial hyperpigmentation - diagnostic flow",
        steps: [
          { label: "History: onset, triggers, creams used", detail: "Pregnancy, OCP, sun, heat, steroid or fairness creams" },
          { label: "Is it symmetrical, non-inflamed, photo-exposed?", tone: "decision", detail: "Yes suggests melasma; prior lesions suggest PIH" },
          { label: "Look for steroid damage", tone: "warn", detail: "Telangiectasia, atrophy, papulopustules = TSDF" },
          { label: "Wood's lamp and dermoscopy", detail: "Epidermal, dermal, mixed; brown network vs grey granules" },
          { label: "Atypical? Biopsy", tone: "warn", detail: "Unilateral, itchy, raised, changing, post-menopausal onset" },
          { label: "Grade with mMASI and photograph", tone: "good", detail: "Baseline for follow-up at 8-12 weeks" },
        ],
      },
      {
        kind: "ladder",
        heading: "Melasma treatment ladder",
        steps: [
          { label: "Sun protection and trigger removal", detail: "Tinted SPF 30+ PA+++, hat, stop OCP and steroid creams", tone: "good" },
          { label: "Hydroquinone 2-4% at night", detail: "8-12 weeks; avoid beyond 3-4 months" },
          { label: "Triple combination cream", detail: "Max 8 weeks then taper; maintenance with azelaic acid or thiamidol" },
          { label: "Oral tranexamic acid", detail: "250 mg twice daily 8-12 weeks; screen VTE risk", tone: "decision" },
          { label: "Peels then cautious lasers", detail: "Glycolic 20-70%; laser risk of rebound and hypopigmentation", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Melasma vs PIH vs lichen planus pigmentosus",
        columns: ["Feature", "Melasma", "PIH", "LPP"],
        rows: [
          ["Trigger", "Sun, hormones", "Prior inflammation", "Unknown, oils, dyes"],
          ["Colour", "Brown", "Brown or grey", "Slate-grey"],
          ["Site", "Malar, centrofacial", "Where lesions were", "Face, neck, flexures"],
          ["Itch", "No", "No", "Sometimes"],
          ["Histology", "Epidermal melanin, elastosis", "Epidermal or dermal melanin", "Interface dermatitis"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Melasma** is symmetrical, relapsing brown pigmentation of sun-exposed face.",
            "Mostly **women aged 20-45**; men form about one-fifth of Indian cases.",
            "Commonest cause of facial pigmentation in adult Indian women.",
            "It is **chronic**; the aim is control, not permanent cure.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**UV and visible light** are the main triggers; worse in summer.",
            "**Pregnancy, OCP and HRT** start or worsen it.",
            "**Family history** in 40-60% of patients.",
            "Heat exposure, perfumed cosmetics and phenytoin aggravate it.",
            "Steroid creams used for fairness cause **rebound pigmentation**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Melanocytes are **overactive**, not much increased in number.",
            "**MITF** switches on tyrosinase, the target of hydroquinone and azelaic acid.",
            "A **photo-damaged dermis** with high VEGF keeps stimulating melanocytes.",
            "**Plasmin** raises alpha-MSH; tranexamic acid blocks it.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Patterns: **centrofacial, malar, mandibular**; extrafacial on forearms.",
            "**Wood's lamp**: epidermal enhances, dermal does not, mixed patchy.",
            "Wood's lamp is **indeterminate in skin types V-VI**.",
            "**MASI 0-48** with weights 30-30-30-10; **mMASI 0-24** is preferred now.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "**Symmetrical brown macules** without redness, scale or itch.",
            "Always take a **cream history**: name, duration, who prescribed.",
            "**Telangiectasia, atrophy, acne** point to topical steroid damaged face.",
            "**Blue-black caviar papules** on hydroquinone mean exogenous ochronosis.",
            "Check neck, mucosa and knuckles for systemic pigmentation.",
          ],
        },
        {
          title: "Differential diagnosis and investigations",
          points: [
            "**PIH** follows earlier lesions; **LPP** is slate-grey and may itch.",
            "**Riehl melanosis** follows cosmetics or kumkum; confirm by patch test.",
            "**Hori naevus** is speckled blue-grey on malar area and eyelids.",
            "Diagnosis is clinical; biopsy only **atypical or changing** lesions.",
            "Screen **thrombotic risk** before oral tranexamic acid.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Tinted sunscreen SPF 30+ PA+++** with iron oxide, reapplied every 2-3 hours.",
            "**Hydroquinone 2-4%** at night for 8-12 weeks.",
            "**Triple combination** cream up to 8 weeks, then taper.",
            "**Azelaic acid 15-20%** twice daily is safe in pregnancy.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Oral tranexamic acid 250 mg twice daily** for 8-12 weeks.",
            "**Chemical peels** every 2-4 weeks after priming.",
            "**Lasers** are third line; rebound and hypopigmentation are common in Indian skin.",
            "**TSDF**: stop steroid, warn of rebound, use tacrolimus and doxycycline.",
          ],
        },
        {
          title: "Special groups and follow-up",
          points: [
            "**Pregnancy**: sunscreen and azelaic acid only.",
            "Avoid oral TXA with **VTE history, OCP, smoking or pregnancy**.",
            "Review at **8-12 weeks** with mMASI and photographs.",
            "Refer any **changing or asymmetric** pigmented lesion urgently.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Visible-light protection** with tinted sunscreen is now standard (Bolognia 2024).",
            "**Thiamidol** offers hydroquinone-like efficacy without ochronosis.",
            "Hydroquinone became **prescription-only in the USA** in 2020.",
            "**ITATSA** campaigns against steroid combination misuse in India.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for melasma",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tinted sunscreen", "SPF 30+ PA+++, two-finger amount, reapply 2-3 hourly", "Lifelong", "Under-application"],
            ["Hydroquinone", "2-4% cream at night", "8-12 weeks", "Irritation, ochronosis; avoid in pregnancy"],
            ["Triple combination", "HQ 4% + tretinoin 0.05% + fluocinolone 0.01% at night", "Max 8 weeks, then taper", "Steroid atrophy, telangiectasia"],
            ["Azelaic acid", "15-20% twice daily", "3-6 months", "Burning; pregnancy safe"],
            ["Tranexamic acid", "250 mg oral twice daily", "8-12 weeks", "VTE risk; avoid with OCP, pregnancy"],
            ["Thiamidol", "0.2% cream twice daily", "12 weeks or more", "Well tolerated"],
          ],
        },
        {
          heading: "Wood's lamp classification",
          columns: ["Type", "Wood's lamp", "Colour", "Response"],
          rows: [
            ["Epidermal", "Enhanced", "Light brown", "Good"],
            ["Dermal", "Not enhanced", "Blue-grey", "Poor"],
            ["Mixed", "Patchy", "Brown-grey", "Partial"],
            ["Indeterminate", "Not assessable", "Types V-VI skin", "Use dermoscopy"],
          ],
        },
        {
          heading: "Differential of facial pigmentation",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["PIH", "Prior acne or eczema", "Clinical"],
            ["LPP", "Slate-grey, flexures, itch", "Biopsy"],
            ["Riehl melanosis", "Cosmetics, kumkum", "Patch test"],
            ["Exogenous ochronosis", "Worse on hydroquinone", "Dermoscopy"],
            ["TSDF", "Telangiectasia, rebound", "History"],
            ["Addison", "Mucosa, creases, hypotension", "Cortisol, ACTH"],
          ],
        },
      ],
      remember: [
        "**Sun protection is the treatment**; everything else is an add-on.",
        "**Tinted beats untinted** - iron oxide blocks visible light.",
        "Triple combination: **4 - 0.05 - 0.01**, maximum 8 weeks.",
        "Ochronosis: pigmentation that **worsens with hydroquinone**.",
        "MASI weights **30-30-30-10**.",
        "Oral TXA: **250 mg twice daily**, never with VTE history.",
        "Every pigmentation case: **which cream, how long, who prescribed**.",
      ],
    },
  },

  "dermatology-hair-loss": {
    checked: "2026-10",
    updated: [
      "Baricitinib approved for severe alopecia areata, SALT 50 or more (US FDA and EMA 2022)",
      "Ritlecitinib approved for severe AA from age 12 (US FDA 2023); deuruxolitinib approved (US FDA 2024)",
      "Alopecia Areata Scale with mild, moderate, severe categories (JAAD 2022)",
      "Low-dose oral minoxidil accepted as mainstream AGA therapy (Bolognia 5e 2024)",
      "Suicidal ideation confirmed as finasteride adverse effect with patient card (EMA PRAC 2025)",
    ],
    master: {
      heading: "Hair loss - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Approach", "Scarring or non-scarring, then patchy or diffuse, then shedding or thinning"],
        ["Hair cycle", "Anagen 85-90% (2-6 y), catagen 1-2%, telogen 10-15% (3 months); 100 hairs/day normal"],
        ["Alopecia areata - mechanism", "CD8 T cells attack anagen bulb; IFN-gamma, IL-15, JAK-STAT; bulge spared so non-scarring"],
        ["AA - features", "Smooth round patches, exclamation-mark hairs, nail pitting; ophiasis, totalis, universalis"],
        ["AA - severity", "SALT score; 50 or more = severe; AA Scale 2022 mild 20% or less, moderate 21-49%, severe 50%+"],
        ["AA - treatment", "IL triamcinolone 5 mg/mL every 4-6 weeks; clobetasol; OMP 5 mg twice weekly; MTX; baricitinib, ritlecitinib"],
        ["Telogen effluvium", "Diffuse club-hair shedding 2-3 months after fever, childbirth, surgery, diet; pull test positive"],
        ["TE - treatment", "Remove trigger, correct ferritin, thyroid, protein; reassure; recovery 3-6 months"],
        ["AGA - mechanism", "DHT via 5-alpha reductase type 2 miniaturises follicles"],
        ["AGA - grading", "Hamilton-Norwood I-VII men; Ludwig I-III women (frontal line spared)"],
        ["AGA - treatment", "Minoxidil 5% men, 2%/5% foam women; LDOM; finasteride 1 mg; spironolactone in women"],
        ["Investigations", "Pull test, trichoscopy, CBC, ferritin, TSH, vitamin D; KOH for scaly patch; biopsy if scarring"],
        ["Red flags", "Scarring, virilisation, poisoning, kerion, severe distress"],
        ["Updates", "JAK inhibitors for AA 2022-2024; LDOM; finasteride suicidal ideation warning 2025"],
      ],
    },
    flows: [
      {
        kind: "branch",
        heading: "Approach to hair loss",
        root: "Hair loss",
        arms: [
          { label: "Non-scarring patchy", steps: ["Alopecia areata", "Tinea capitis", "Trichotillomania", "Traction", "Secondary syphilis"] },
          { label: "Non-scarring diffuse", steps: ["Telogen effluvium", "Androgenetic alopecia", "Diffuse AA", "Anagen effluvium"] },
          { label: "Scarring", tone: "warn", steps: ["Lichen planopilaris", "Frontal fibrosing alopecia", "Discoid lupus", "Folliculitis decalvans", "Refer early"] },
        ],
      },
      {
        kind: "ladder",
        heading: "Alopecia areata treatment ladder",
        steps: [
          { label: "Counsel, observe small patches", detail: "Up to half regrow within a year", tone: "good" },
          { label: "Intralesional triamcinolone or potent topical", detail: "5 mg/mL, 0.1 mL per site, every 4-6 weeks; clobetasol in children" },
          { label: "Topical minoxidil, contact immunotherapy", detail: "Minoxidil 5% adjunct; DPCP weekly in specialist centre" },
          { label: "Oral mini-pulse or methotrexate", detail: "Betamethasone 5 mg two days a week; MTX 15-25 mg weekly", tone: "decision" },
          { label: "JAK inhibitor for SALT 50 or more", detail: "Baricitinib 2-4 mg; ritlecitinib 50 mg; screen TB, HBV", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "AA vs TE vs AGA",
        columns: ["Feature", "Alopecia areata", "Telogen effluvium", "Androgenetic alopecia"],
        rows: [
          ["Onset", "Sudden patches", "Sudden diffuse shedding", "Gradual thinning"],
          ["Trigger", "Autoimmune", "Fever, delivery, diet 3 months ago", "Androgens, genes"],
          ["Pull test", "Positive at active edge", "Positive (club hairs)", "Usually negative"],
          ["Trichoscopy", "Exclamation hairs, yellow and black dots", "Empty follicles, regrowing hairs", "Diameter variability over 20%"],
          ["Treatment", "Steroids, JAK inhibitors", "Remove trigger, reassure", "Minoxidil, finasteride"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Divide hair loss into **scarring** (permanent) and **non-scarring** (reversible).",
            "**AGA** affects about 58% of Indian men aged 30-50.",
            "**Alopecia areata** has a lifetime risk of about 2%.",
            "**Telogen effluvium** is the commonest acute diffuse hair loss.",
            "Losing up to **100 hairs a day** is normal.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Normal: **anagen 85-90%**, telogen 10-15% lasting about 3 months.",
            "**TE**: stress pushes hairs into telogen; shedding follows 2-3 months later.",
            "**AGA**: DHT miniaturises follicles; finasteride blocks type 2 5-alpha reductase.",
            "**AA**: CD8 T cells attack the bulb via **IFN-gamma and JAK-STAT**.",
            "AA spares the **bulge stem cells**, so it never scars.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "AA types: **patchy, ophiasis, totalis, universalis**, diffuse.",
            "**SALT 50 or more** is severe AA.",
            "Men: **Hamilton-Norwood I-VII**; women: **Ludwig I-III**.",
            "TE: **acute under 6 months**, chronic over 6 months.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "**Exclamation-mark hairs** at the edge of a smooth patch mean active AA.",
            "AA nails show **fine regular pitting** and trachyonychia.",
            "**Pull test**: more than 6 of 50-60 hairs is positive.",
            "Women with AGA keep the **frontal hairline**; the central part widens.",
            "Look for **hirsutism, acne, acanthosis** in women with thinning.",
          ],
        },
        {
          title: "Differential diagnosis and investigations",
          points: [
            "Scaly patch in a child is **tinea capitis** until KOH says otherwise.",
            "**Trichotillomania**: broken hairs of different lengths, pull test negative.",
            "**Trichoscopy**: yellow and black dots in AA; diameter variability in AGA.",
            "Diffuse loss: **CBC, ferritin, TSH**, vitamin D.",
            "**Ferritin under 30 ng/mL** means iron deficiency; replace it.",
            "Biopsy all **scarring alopecia**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "AA: **intralesional triamcinolone 5 mg/mL**, 0.1 mL per site, every 4-6 weeks.",
            "AA in children: **potent topical steroid**; avoid injections.",
            "TE: remove trigger, correct deficiency, **reassure**.",
            "Male AGA: **minoxidil 5%** plus **finasteride 1 mg** daily.",
            "Female AGA: **minoxidil 2% or 5% foam**; spironolactone if hyperandrogenic.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "AA: **oral mini-pulse** 5 mg betamethasone two days a week.",
            "AA: **methotrexate** 15-25 mg weekly as steroid sparing.",
            "Severe AA: **baricitinib 2-4 mg** or **ritlecitinib 50 mg** daily.",
            "AGA: **low-dose oral minoxidil**, dutasteride, PRP, hair transplant.",
            "Warn about **minoxidil shedding** in the first 2-8 weeks.",
          ],
        },
        {
          title: "Special groups and red flags",
          points: [
            "**Pregnancy**: no finasteride, dutasteride or spironolactone.",
            "Finasteride **halves PSA**; double the value.",
            "**Virilisation** with hair loss needs tumour exclusion.",
            "Rapid total loss with GI or nerve symptoms suggests **thallium poisoning**.",
            "Screen **TB and hepatitis B** before JAK inhibitors.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **scarring alopecia** and severe AA early.",
            "Judge AGA response at **6-12 months** with photographs.",
            "Review TE at **3 months**; chronic TE needs re-evaluation.",
            "Check **BP and pulse** on oral minoxidil.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Baricitinib** approved for severe AA in 2022.",
            "**Ritlecitinib** approved from age 12 in 2023; deuruxolitinib in 2024.",
            "**AA Scale 2022** grades mild, moderate and severe.",
            "**EMA 2025** confirmed suicidal ideation with finasteride.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for hair loss",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Triamcinolone (intralesional)", "5 mg/mL scalp, 0.1 mL per site", "Every 4-6 weeks, up to 6 months", "Atrophy, hypopigmentation"],
            ["Oral mini-pulse", "Betamethasone 5 mg orally, 2 days a week", "3-6 months", "Weight gain, glucose, mood"],
            ["Baricitinib", "2-4 mg orally daily", "Long term", "Infection, zoster, thrombosis, lipids"],
            ["Ritlecitinib", "50 mg orally daily", "Long term", "Infection, acne, headache"],
            ["Minoxidil topical", "5% twice daily men; 2% twice daily or 5% foam women", "Continuous", "Irritation, early shedding, hypertrichosis"],
            ["Minoxidil oral (LDOM)", "0.25-2.5 mg women; 1.25-5 mg men daily", "Continuous", "Hypertrichosis, tachycardia, oedema"],
            ["Finasteride", "1 mg orally daily", "Continuous", "Sexual dysfunction, mood; teratogenic"],
            ["Spironolactone", "50-200 mg orally daily", "Continuous", "Hyperkalaemia; needs contraception"],
          ],
        },
        {
          heading: "Hair loss differential",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Alopecia areata", "Exclamation-mark hairs, nail pits", "Trichoscopy"],
            ["Telogen effluvium", "Trigger 3 months ago, club hairs", "Pull test, ferritin, TSH"],
            ["AGA", "Patterned thinning, miniaturisation", "Trichoscopy"],
            ["Tinea capitis", "Scaly patch, black dots, child", "KOH"],
            ["Trichotillomania", "Broken hairs, bizarre shape", "Trichoscopy"],
            ["Scarring alopecia", "Loss of follicular openings", "Biopsy"],
          ],
        },
        {
          heading: "Severity scales",
          columns: ["Condition", "Scale", "Key grades"],
          rows: [
            ["Alopecia areata", "SALT", "50 or more = severe"],
            ["Alopecia areata", "AA Scale 2022", "Mild 20% or less, moderate 21-49%, severe 50%+"],
            ["Male AGA", "Hamilton-Norwood", "I-VII"],
            ["Female AGA", "Ludwig", "I-III"],
          ],
        },
      ],
      remember: [
        "**Scarring or not, patchy or diffuse** - the two first questions.",
        "**Exclamation-mark hair** = active alopecia areata.",
        "TE comes **3 months after the fever**.",
        "Pull test: **more than 6 hairs** is positive.",
        "**SALT 50** opens the door to JAK inhibitors.",
        "Finasteride: **halves PSA**, never in pregnancy.",
        "Scaly patch in a child: **KOH before steroid**.",
      ],
    },
  },

  "dermatology-impetigo-pyoderma": {
    checked: "2026-10",
    updated: [
      "Hydrogen peroxide 1% cream first line for localised impetigo; 5-day courses; no topical plus oral (NICE NG153 2020)",
      "Cefalexin and cloxacillin as Access-group first choices for skin infection (WHO AWaRe Antibiotic Book 2022)",
      "High MRSA rates in Indian surveillance support pus culture and MRSA cover in severe or recurrent cases (ICMR AMRSN 2023)",
      "Adding cotrimoxazole or clindamycin after I&D improves abscess cure (trials 2016-2017, Harrison 22e)",
    ],
    master: {
      heading: "Impetigo, folliculitis and furunculosis - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Pyoderma = pus-forming bacterial skin infection by S. aureus and GAS; primary or secondary"],
        ["Epidemiology", "162 million children with impetigo worldwide; Indian peak in monsoon; 30% nasal S. aureus carriage"],
        ["Non-bullous impetigo", "Vesicles to honey-coloured crusts around nose and mouth; S. aureus with or without GAS"],
        ["Bullous impetigo", "S. aureus exfoliative toxin cleaves desmoglein 1; flaccid bullae, collarette"],
        ["Ecthyma", "GAS; punched-out ulcer with adherent crust; scars"],
        ["Folliculitis", "Pustule pierced by hair; hot tub (Pseudomonas), Malassezia, Gram-negative, eosinophilic types"],
        ["Furuncle and carbuncle", "Deep follicular abscess; carbuncle has multiple sinuses, nape, diabetics"],
        ["Investigations", "Clinical; culture for extensive, recurrent, failed; glucose, HIV, nasal swab, PVL for recurrent"],
        ["Topical", "H2O2 1% or fusidic acid/mupirocin three times daily, retapamulin/ozenoxacin twice daily, 5 days"],
        ["Oral", "Cloxacillin 500 mg four times daily or cephalexin 500 mg 3-4 times daily, 5-7 days; MRSA: cotrimoxazole, doxycycline, clindamycin"],
        ["Boil", "Warm compresses; I&D if fluctuant; antibiotic if SIRS, face, diabetes, cellulitis"],
        ["Admit", "Carbuncle with SIRS, facial furuncle with eye signs, SSSS, neonate, necrotising infection"],
        ["Recurrent boils", "Nasal mupirocin plus chlorhexidine wash 5 days for whole household; clindamycin 150 mg daily 3 months if persistent"],
        ["Complications", "PSGN (3-6 weeks, anti-DNase B), cellulitis, sepsis, cavernous sinus thrombosis, SSSS"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Impetigo - choosing treatment",
        steps: [
          { label: "Confirm impetigo; look for scabies or eczema", detail: "Honey-coloured crusts; bullae with collarette" },
          { label: "Localised and child well?", tone: "decision", detail: "Few lesions, no fever, not bullous" },
          { label: "Yes: topical for 5 days", tone: "good", detail: "H2O2 1% or fusidic acid/mupirocin three times daily" },
          { label: "No: oral antibiotic 5-7 days", detail: "Cloxacillin 500 mg four times daily or cephalexin; clarithromycin if allergic" },
          { label: "Not better at 5-7 days: swab and culture", tone: "warn", detail: "Cover MRSA per sensitivity" },
          { label: "Treat cause, exclude from school", detail: "Until crusted or 48 h on antibiotics" },
        ],
      },
      {
        kind: "ladder",
        heading: "Boil and abscess management ladder",
        steps: [
          { label: "Small furuncle: warm compresses", detail: "3-4 times daily; never squeeze", tone: "good" },
          { label: "Fluctuant: incision and drainage", detail: "Culture pus" },
          { label: "I&D plus oral antibiotic", detail: "SIRS, cellulitis, face, diabetes; cloxacillin or MRSA cover", tone: "decision" },
          { label: "Admit and IV antibiotics", detail: "Carbuncle with sepsis, facial complications; cloxacillin 2 g 6-hourly or vancomycin", tone: "warn" },
          { label: "Recurrent: decolonise household", detail: "Nasal mupirocin + chlorhexidine wash 5 days; check HbA1c" },
        ],
      },
      {
        kind: "compare",
        heading: "Bullous impetigo vs SSSS vs TEN",
        columns: ["Feature", "Bullous impetigo", "SSSS", "TEN"],
        rows: [
          ["Age", "Infants, children", "Under 5 years", "Adults mostly"],
          ["Cause", "Local S. aureus toxin", "Circulating S. aureus toxin", "Drugs"],
          ["Split level", "Granular layer", "Granular layer", "Full-thickness necrosis"],
          ["Mucosa", "Spared", "Spared", "Involved"],
          ["Nikolsky", "Negative", "Positive", "Positive"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pyoderma** is a pus-forming bacterial skin infection by S. aureus or GAS.",
            "**Impetigo** affects children aged 2-5 most; it is highly contagious.",
            "**Furuncle** is a deep follicular abscess; **carbuncle** is several joined furuncles.",
            "About **30% of people** carry S. aureus in the nose.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "Non-bullous impetigo: **S. aureus with or without GAS**.",
            "Bullous impetigo: **exfoliative toxin cleaves desmoglein 1**.",
            "Mucosa lacks desmoglein 1, so **SSSS spares mucosa**.",
            "**PVL toxin** causes necrotic, recurrent boils.",
            "Risk: heat, scabies, eczema, **diabetes**, obesity, HIV.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "**Honey-coloured crusts** around nose and mouth.",
            "Bullous: **flaccid bullae** leaving a collarette of scale.",
            "**Ecthyma**: punched-out ulcer with adherent crust; scars.",
            "Folliculitis: **pustule pierced by a hair**.",
            "Facial boil in the **danger triangle** can cause cavernous sinus thrombosis.",
          ],
        },
        {
          title: "Differential diagnosis and investigations",
          points: [
            "**Herpes simplex**: grouped vesicles, Tzanck positive.",
            "**Hidradenitis**: sinus tracts in axilla and groin, sterile culture.",
            "Culture pus when **extensive, recurrent or failing**.",
            "Recurrent boils: **HbA1c, CBC, HIV, nasal swab**, PVL test.",
            "After skin infection, **anti-DNase B** beats ASO.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Remove crusts, keep covered, **school exclusion** until crusted or 48 hours on antibiotics.",
            "Localised: **H2O2 1%** or fusidic acid three times daily for **5 days**.",
            "Widespread or bullous: **oral cloxacillin or cephalexin** for 5-7 days.",
            "**Never combine** topical and oral antibiotics.",
            "No **steroid-antibiotic combination creams**.",
          ],
        },
        {
          title: "Treatment - boils and next steps",
          points: [
            "Fluctuant boil: **incision and drainage** with culture.",
            "Add antibiotic for **SIRS, cellulitis, face, diabetes**.",
            "MRSA: **cotrimoxazole, doxycycline or clindamycin**.",
            "Admit carbuncle with sepsis for **IV cloxacillin or vancomycin**.",
          ],
        },
        {
          title: "Recurrent boils",
          points: [
            "Rule out **diabetes** and hidradenitis first.",
            "**Mupirocin nasal** 2-3 times daily plus **chlorhexidine wash** daily for 5 days.",
            "Decolonise the **whole household** at the same time.",
            "Persistent: **clindamycin 150 mg daily** for 3 months.",
          ],
        },
        {
          title: "Complications, special groups and follow-up",
          points: [
            "**PSGN** 3-6 weeks after streptococcal impetigo.",
            "**SSSS**: admit, IV cloxacillin with clindamycin.",
            "Pregnancy: **cloxacillin, cephalexin, erythromycin** are safe; avoid doxycycline.",
            "Review at **5-7 days**; culture if not better.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE NG153 2020**: hydrogen peroxide 1% first for localised impetigo.",
            "**WHO AWaRe 2022**: cefalexin and cloxacillin are Access-group first choices.",
            "**ICMR AMRSN 2023**: high MRSA rates; culture pus.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antibiotics for pyoderma",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Hydrogen peroxide 1%", "Topical 2-3 times daily", "5 days", "Irritation"],
            ["Fusidic acid 2%", "Topical three times daily", "5 days", "Resistance with overuse"],
            ["Mupirocin 2%", "Topical or nasal 2-3 times daily", "5 days", "Reserve for MRSA, decolonisation"],
            ["Cloxacillin", "500 mg orally four times daily", "5-7 days", "Penicillin allergy"],
            ["Cephalexin", "500 mg orally 3-4 times daily", "5-7 days", "GI upset"],
            ["Cotrimoxazole DS", "1-2 tablets twice daily", "5-10 days", "Rash, SJS, hyperkalaemia"],
            ["Clindamycin", "300-450 mg three times daily", "5-10 days", "C. difficile diarrhoea"],
            ["Vancomycin", "15-20 mg/kg IV 8-12 hourly", "As needed", "Nephrotoxicity; monitor levels"],
          ],
        },
        {
          heading: "Pyoderma classification",
          columns: ["Type", "Organism", "Key sign"],
          rows: [
            ["Non-bullous impetigo", "S. aureus, GAS", "Honey-coloured crust"],
            ["Bullous impetigo", "S. aureus toxin", "Flaccid bulla, collarette"],
            ["Ecthyma", "GAS", "Punched-out ulcer"],
            ["Folliculitis", "S. aureus", "Pustule with hair"],
            ["Furuncle", "S. aureus", "Painful nodule, necrotic core"],
            ["Carbuncle", "S. aureus", "Multiple sinuses, fever"],
          ],
        },
        {
          heading: "Topical vs systemic",
          columns: ["Situation", "Choice"],
          rows: [
            ["Few lesions, well child", "Topical 5 days"],
            ["Widespread, bullous, unwell", "Oral 5-7 days"],
            ["Fluctuant boil", "Incision and drainage"],
            ["Boil with SIRS or diabetes", "I&D plus oral antibiotic"],
            ["Carbuncle with sepsis", "Admit, IV antibiotics"],
          ],
        },
      ],
      remember: [
        "**Honey crust** = impetigo; **collarette** = bullous impetigo.",
        "**Desmoglein 1** is cut, so mucosa is spared.",
        "**Topical for few, oral for many, never both**.",
        "Impetigo causes **PSGN, not rheumatic fever** classically.",
        "Fluctuant boil needs a **knife, not just a pill**.",
        "Recurrent boils: **sugar, swab, decolonise the family**.",
        "Do not squeeze the **danger triangle**.",
      ],
    },
  },

  "dermatology-topical-steroids": {
    checked: "2026-10",
    updated: [
      "TCS, TCI, crisaborole and ruxolitinib recommended; proactive twice-weekly TCS for maintenance (AAD atopic dermatitis topical guideline 2023)",
      "Topical steroid withdrawal reactions recognised; potency on packaging (MHRA 2021)",
      "Non-steroid topicals: roflumilast and tapinarof for AD (US FDA 2024), delgocitinib for chronic hand eczema (EMA 2024, US FDA 2025)",
      "Further 156 irrational FDCs banned in India (MoHFW 2024)",
    ],
    master: {
      heading: "Topical corticosteroids - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Synthetic glucocorticoids for skin; anti-inflammatory, immunosuppressive, antiproliferative, vasoconstrictive"],
        ["Mechanism", "GR binding; transrepression of NF-kB and AP-1; lipocortin inhibits phospholipase A2"],
        ["Potency measure", "McKenzie-Stoughton vasoconstrictor assay; not the percentage"],
        ["Classes", "US I-VII; UK very potent, potent, moderate, mild"],
        ["Examples", "Clobetasol 0.05% (I), mometasone 0.1% ointment (II), betamethasone valerate 0.1% (III-V), hydrocortisone 1% (VII)"],
        ["Vehicle", "Ointment for dry thick, cream for moist and flexures, lotion or foam for scalp"],
        ["Site", "Scrotum about 42x forearm, face about 6x, sole 0.14x; mild steroid on face, flexures, infants"],
        ["FTU", "0.5 g covers two adult palms (2% BSA); adult whole body about 40 FTU"],
        ["Limits", "Very potent max 2 weeks continuous, under 50 g/week; taper; proactive twice weekly"],
        ["Local adverse effects", "Atrophy, striae, telangiectasia, steroid rosacea, acne, hypertrichosis, tinea incognito, glaucoma"],
        ["Systemic adverse effects", "HPA suppression, Cushing, growth retardation; over 300 g potent in pregnancy linked to low birth weight"],
        ["Indian abuse", "OTC clobetasol FDCs with antifungal and antibiotic; TSDF; recalcitrant tinea"],
        ["Managing abuse", "Stop or taper, warn rebound, tacrolimus, doxycycline, antifungal, morning cortisol"],
        ["Regulation", "Schedule H; FDC bans 2016, 2018, 2024; ITATSA advocacy"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Prescribing a topical steroid rationally",
        steps: [
          { label: "Make a diagnosis first", tone: "decision", detail: "KOH for any scaly rash; exclude scabies, impetigo, acne" },
          { label: "Choose potency by disease, site and age", detail: "Mild on face, flexures, infants; potent on palms, soles" },
          { label: "Choose vehicle", detail: "Ointment dry, cream moist, lotion or foam on scalp" },
          { label: "Prescribe by FTU with stop date", detail: "0.5 g covers two palms; very potent max 2 weeks" },
          { label: "Review at 2-4 weeks and taper", tone: "good", detail: "Step down potency or frequency; proactive twice weekly" },
          { label: "Not better? Rethink diagnosis", tone: "warn", detail: "Infection, steroid allergy, non-adherence" },
        ],
      },
      {
        kind: "ladder",
        heading: "Potency ladder",
        steps: [
          { label: "Mild - class VI-VII", detail: "Hydrocortisone 1%, desonide; face, eyelids, infants", tone: "good" },
          { label: "Moderate - class IV-V", detail: "Mometasone cream, betamethasone valerate cream" },
          { label: "Potent - class II-III", detail: "Mometasone ointment, betamethasone dipropionate" },
          { label: "Very potent - class I", detail: "Clobetasol 0.05%; max 2 weeks, under 50 g a week", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Consequences of topical steroid abuse",
        root: "Steroid misuse",
        arms: [
          { label: "Face", tone: "warn", steps: ["TSDF", "Steroid rosacea", "Telangiectasia", "Dependence and rebound"] },
          { label: "Infections", tone: "warn", steps: ["Tinea incognito", "Scabies incognito", "Spread of impetigo and herpes"] },
          { label: "Skin structure", steps: ["Atrophy", "Permanent striae", "Purpura"] },
          { label: "Systemic", tone: "warn", steps: ["HPA suppression", "Cushing", "Growth failure", "Adrenal crisis"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Topical corticosteroids** are the most prescribed drugs in dermatology.",
            "**Potency** is measured by the vasoconstrictor assay, not percentage.",
            "India has an **epidemic of OTC steroid misuse**.",
            "Misuse drives the **recalcitrant tinea** epidemic.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Steroid binds the **glucocorticoid receptor** and blocks NF-kB and AP-1.",
            "**Lipocortin** inhibits phospholipase A2, cutting prostaglandins.",
            "**Antiproliferative** action on fibroblasts causes atrophy and striae.",
            "**Immunosuppression** lets tinea and scabies spread.",
            "Scrotum absorbs **about 42 times** more than the forearm.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Class I**: clobetasol 0.05%, halobetasol 0.05%.",
            "**Potent**: mometasone ointment, betamethasone dipropionate.",
            "**Moderate**: mometasone cream, betamethasone valerate cream.",
            "**Mild**: hydrocortisone 1%, desonide.",
            "An **ointment** is usually one class stronger than the cream.",
          ],
        },
        {
          title: "Treatment - rational use",
          points: [
            "**Diagnose first**; do KOH for any scaly rash.",
            "Use **mild steroids** on face, flexures, genitals and infants.",
            "**FTU** is 0.5 g and covers two adult palms.",
            "Very potent: **max 2 weeks**, under 50 g a week.",
            "**Once daily** is usually enough; taper, do not stop abruptly.",
            "Write **potency, grams, site, frequency and stop date**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Local: **atrophy, striae, telangiectasia**, steroid rosacea, acne.",
            "**Tinea incognito**: lost scaly edge, extensive, pustular.",
            "**TSDF**: red, telangiectatic, atrophic face with rebound and dependence.",
            "Systemic: **HPA suppression**, Cushing, growth failure in children.",
            "**Topical steroid withdrawal**: burning red skin after stopping long use.",
          ],
        },
        {
          title: "Treatment - managing misuse",
          points: [
            "**Stop or taper** the steroid; warn of 1-3 weeks rebound.",
            "Use **tacrolimus** as steroid-sparing cover.",
            "**Doxycycline 100 mg daily** for steroid rosacea, 6-8 weeks.",
            "Tinea incognito: stop steroid and give **oral antifungal**.",
            "Check **morning cortisol** after heavy extensive use.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Infants**: nappy acts as occlusion; mild steroids only.",
            "**Pregnancy**: mild-moderate preferred; over 300 g potent linked to low birth weight.",
            "**Elderly**: thin skin; lowest potency, shortest time.",
            "Periocular use risks **glaucoma and cataract**.",
          ],
        },
        {
          title: "Referral, follow-up and prevention",
          points: [
            "Review potent steroid users at **2-4 weeks**.",
            "Refer **TSDF, TSW and recalcitrant tinea** to dermatology.",
            "Topical steroids are **Schedule H**; no OTC sale.",
            "Never prescribe **steroid-antifungal-antibiotic combinations**.",
            "Also counter **steroid phobia** that causes under-treatment.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AAD 2023**: proactive twice-weekly TCS; TCI, crisaborole, ruxolitinib endorsed.",
            "**MHRA 2021**: recognised topical steroid withdrawal reactions.",
            "New non-steroids: **roflumilast, tapinarof, delgocitinib**.",
            "**MoHFW 2024** banned 156 more FDCs.",
          ],
        },
      ],
      tables: [
        {
          heading: "Topical steroids and alternatives",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Clobetasol 0.05%", "Topical once or twice daily by FTU", "Max 2 weeks, under 50 g/week", "Atrophy, striae, HPA suppression"],
            ["Mometasone 0.1%", "Topical once daily", "2-4 weeks; then twice weekly", "Lower systemic risk; atrophy"],
            ["Betamethasone valerate 0.1%", "Topical once or twice daily", "2-4 weeks", "Atrophy with long use"],
            ["Hydrocortisone 1%", "Topical twice daily", "1-2 weeks on face", "Least atrophogenic"],
            ["Tacrolimus 0.03-0.1%", "Topical twice daily", "Until clear, then twice weekly", "Burning; avoid in infection"],
            ["Doxycycline", "100 mg oral once daily", "6-8 weeks", "Photosensitivity; not in pregnancy"],
          ],
        },
        {
          heading: "Potency classes",
          columns: ["US class", "UK group", "Example"],
          rows: [
            ["I", "Very potent", "Clobetasol propionate 0.05%"],
            ["II-III", "Potent", "Mometasone ointment, betamethasone dipropionate"],
            ["IV-V", "Moderate", "Mometasone cream, betamethasone valerate cream"],
            ["VI-VII", "Mild", "Desonide, hydrocortisone 1%"],
          ],
        },
        {
          heading: "Fingertip units in adults",
          columns: ["Area", "FTU", "Grams"],
          rows: [
            ["Face and neck", "2.5", "1.25"],
            ["One arm", "3", "1.5"],
            ["One hand", "1", "0.5"],
            ["One leg", "6", "3"],
            ["One foot", "2", "1"],
            ["Front of trunk", "7", "3.5"],
            ["Back and buttocks", "7", "3.5"],
          ],
        },
      ],
      remember: [
        "**FTU = 0.5 g = two palms = 2% BSA**.",
        "**Clobetasol is class I, hydrocortisone class VII**.",
        "Potency by **vasoconstrictor assay**, not by percentage.",
        "**Scrotum 42, face 6, sole 0.14** - absorption relative to forearm.",
        "Very potent: **2 weeks, 50 g a week** ceiling.",
        "Indian abuse triad: **TSDF, tinea incognito, striae**.",
        "Prescription must say **what, where, how much, how long**.",
      ],
    },
  },
};

export default revision;
