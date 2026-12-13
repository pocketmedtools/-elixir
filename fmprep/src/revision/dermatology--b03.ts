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
};

export default revision;
