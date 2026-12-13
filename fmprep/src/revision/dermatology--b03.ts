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
};

export default revision;
