import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-vulval-disorders": {
    checked: "2026-10",
    updated: [
      "EuroGuiDerm guideline on lichen sclerosus 2024: ultrapotent steroid first line, proactive long-term maintenance.",
      "BAD lichen sclerosus guideline 2018: clobetasol 12-week taper, 30 g for 3 months, yearly lifelong review.",
      "CDC STI Treatment Guidelines 2021: RVVC is 3 or more episodes a year; weekly fluconazole for 6 months; boric acid 21 days.",
      "FDA 2022: oteseconazole for RVVC only in women not of reproductive potential; not available in India.",
      "European consensus statement on VIN (ESGO/ISSVD/EFC/ECSVD) 2022: HSIL vs dVIN, p16 and p53, excise dVIN.",
      "WHO Classification of Female Genital Tumours 2020: HPV-associated vs HPV-independent VIN and SCC.",
      "FIGO 2021 vulval cancer staging and ESGO vulvar cancer guidelines 2023 update.",
    ],
    master: {
      heading: "Vulval itching and vulval dermatoses in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Pruritus vulvae is a symptom; acute itch mostly Candida, chronic white scarred itch mostly lichen sclerosus"],
        ["Burden", "VVC: 75% of women once, 40-45% twice; LS 1 in 300-1000, 3% over 80; vulval cancer 3-5% of gynae cancers"],
        ["Causes", "Infective, dermatoses (LS, LSC, LP, contact, psoriasis), neoplastic (VIN, SCC, Paget), hormonal, systemic"],
        ["LS mechanism", "T-cell autoimmune, ECM1 antibodies in two-thirds, thyroid disease in 20%; dermal hyalinisation"],
        ["LS signs", "Porcelain-white plaques, purpura, figure-of-eight, loss of labia minora, clitoral phimosis, vagina spared"],
        ["Candida signs", "Curdy discharge, erythema, satellite pustules, pH 4.5 or below, KOH pseudohyphae"],
        ["Classification", "ISSVD 2011 clinical (by morphology); ISSVD 2015: LSIL, HSIL, dVIN; VVC uncomplicated vs complicated"],
        ["Investigations", "pH, KOH, culture if recurrent, FBS or HbA1c, 4 mm punch biopsy if atypical or lump, p16 and p53"],
        ["VVC treatment", "Fluconazole 150 mg once or clotrimazole 500 mg vaginal once; RVVC weekly fluconazole 6 months"],
        ["LS treatment", "Clobetasol 0.05% ointment 4-4-4 weeks, 30 g for 3 months, then 1-2 times weekly maintenance"],
        ["VIN treatment", "HSIL: excision, laser, or imiquimod 16 weeks; dVIN: excision only"],
        ["Complications", "Scarring, stenosis; SCC 2-5% in LS (0% adherent vs 4.7% not); dVIN progresses in one-third"],
        ["Follow-up", "LS at 3 and 6 months then yearly for life; urgent referral for lump, ulcer, bleeding"],
        ["Latest", "EuroGuiDerm LS 2024; CDC 2021 RVVC 3 episodes; VIN consensus 2022; WHO 2020; FIGO 2021"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to vulval itching",
        caption: "Duration and appearance decide the work-up",
        steps: [
          { label: "History: duration, products, discharge, diabetes", detail: "Ask about OTC steroid-antifungal creams, incontinence, smoking" },
          { label: "Examine vulva, perianal skin, vagina, mouth, nodes", detail: "Good light, chaperone, speculum" },
          { label: "Discharge present: pH and KOH mount", detail: "pH 4.5 or below with hyphae: Candida; above 4.5: BV or trichomonas", tone: "decision" },
          { label: "White, scarred, figure-of-eight skin", detail: "Lichen sclerosus: start clobetasol taper" },
          { label: "Thick leathery skin or eczematous rash", detail: "LSC or contact dermatitis: stop irritant, steroid, antihistamine" },
          { label: "Lump, ulcer, thickening, pigment or non-response", detail: "4 mm punch biopsy; p16 and p53", tone: "warn" },
          { label: "Treat cause, general vulval care, follow-up", detail: "LS reviewed yearly for life", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Lichen sclerosus treatment ladder",
        caption: "Steroid controls disease but does not reverse scarring",
        steps: [
          { label: "General care: soap substitute, emollient", detail: "Stop irritants, cotton underwear" },
          { label: "Clobetasol 0.05% ointment nightly", detail: "4 weeks", tone: "good" },
          { label: "Clobetasol alternate nights", detail: "4 weeks" },
          { label: "Clobetasol twice weekly", detail: "4 weeks; 30 g should last 3 months" },
          { label: "Maintenance 1-2 times weekly", detail: "Long term (EuroGuiDerm 2024)" },
          { label: "Non-response: biopsy, then tacrolimus 0.1%", detail: "Or intralesional triamcinolone", tone: "decision" },
          { label: "Surgery for complications only", detail: "Perineotomy, release of phimosis; excise dVIN", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Lichen sclerosus vs lichen planus vs Candida",
        columns: ["Feature", "Lichen sclerosus", "Erosive lichen planus", "Candidiasis"],
        rows: [
          ["Main symptom", "Itch, worse at night", "Burning pain, dyspareunia", "Itch, burning, discharge"],
          ["Look", "Porcelain-white, purpura, figure-of-eight", "Glazed erosions, Wickham striae", "Red, oedema, satellite pustules"],
          ["Vagina", "Spared", "Involved, synechiae", "White plaques, curdy discharge"],
          ["Mouth", "Not involved", "Often involved", "Oral thrush if immunosuppressed"],
          ["Test", "Clinical; biopsy if atypical", "Biopsy from erosion edge", "pH 4.5 or below, KOH"],
          ["Treatment", "Clobetasol taper and maintenance", "Clobetasol plus vaginal steroid", "Azole"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pruritus vulvae** is a symptom; find the cause before treating.",
            "**Candidiasis** is the commonest acute cause; 75% of women have one episode.",
            "**Lichen sclerosus** is the commonest missed cause of chronic itch in older women.",
            "**LS** is bimodal: prepubertal girls and postmenopausal women.",
            "Over **90% of vulval cancers** are squamous; most arise in LS via dVIN.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Infective**: Candida, tinea, scabies, lice, threadworm in girls.",
            "**Candida triggers**: diabetes, pregnancy, antibiotics, SGLT2 inhibitors, steroids, HIV.",
            "**Dermatoses**: LS, lichen simplex chronicus, lichen planus, contact dermatitis, psoriasis.",
            "**Irritants**: soap, antiseptics, douches, pads, wipes, incontinence.",
            "**VIN risk**: HPV 16, smoking, HIV for HSIL; LS for dVIN.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Itch-scratch cycle** thickens skin into lichen simplex chronicus.",
            "**LS** is T-cell autoimmune; ECM1 antibodies in two-thirds.",
            "**LS histology**: thin epidermis, hyalinised dermis, band of lymphocytes.",
            "**Two cancer pathways**: HPV to HSIL, and TP53 in LS to dVIN.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**ISSVD 2011** groups vulval lesions by appearance, such as white, red, ulcer.",
            "**ISSVD 2015**: LSIL (not premalignant), HSIL (HPV), differentiated VIN (non-HPV).",
            "**Complicated VVC**: recurrent, severe, non-albicans, diabetes, immunosuppression, pregnancy.",
            "**Obsolete**: leukoplakia, kraurosis, vulval dystrophy.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Candida**: curdy white discharge, erythema, satellite pustules, external dysuria.",
            "**LS**: porcelain-white plaques, purpura, fissures in a **figure-of-eight**.",
            "**LS scarring**: loss of labia minora, clitoral phimosis, introital stenosis; vagina spared.",
            "**Lichen planus**: painful erosions, Wickham striae, vaginal synechiae, oral lesions.",
            "**Children with LS** bruise and bleed, which may be mistaken for abuse.",
            "**VIN**: half asymptomatic; raised white, red or pigmented plaque.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Vaginal pH** 4.5 or below in Candida; higher in BV and trichomonas.",
            "**KOH mount** shows budding yeast and pseudohyphae.",
            "**Culture** for recurrent or failed cases to find C. glabrata.",
            "**Blood sugar** in every recurrent candidiasis.",
            "**4 mm punch biopsy** for atypical LS, non-response, lump, ulcer or pigment.",
            "**p16** positive in HSIL; **p53** aberrant in dVIN.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**General care**: water and soap substitute, emollient, cotton underwear, no antiseptics.",
            "**Uncomplicated VVC**: fluconazole 150 mg once or clotrimazole 500 mg vaginal once.",
            "**RVVC**: induce, then fluconazole 150 mg weekly for 6 months.",
            "**LS**: clobetasol 0.05% ointment nightly 4 weeks, alternate nights 4, twice weekly 4.",
            "**LS maintenance**: clobetasol once or twice weekly long term.",
            "**LSC**: potent steroid plus hydroxyzine at night.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Tacrolimus 0.1%** is second line in LS, after biopsy.",
            "**C. glabrata**: boric acid 600 mg vaginally daily for 21 days.",
            "**HSIL**: wide local excision, laser after biopsies, or imiquimod 16 weeks.",
            "**dVIN**: surgical excision only.",
            "**LS surgery** only for stenosis or phimosis, never routine vulvectomy.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: topical azole for 7 days; no oral fluconazole.",
            "**Girls**: same clobetasol regimen; follow beyond puberty.",
            "**Diabetes**: recurrent thrush may be the first sign; check HbA1c.",
            "**HIV**: more recurrence and multifocal HSIL; check cervix and anus.",
          ],
        },
        {
          title: "Complications, follow-up and updates",
          points: [
            "**SCC risk in LS** 2-5%; 0% if adherent vs 4.7% if not.",
            "**dVIN** progresses in about one-third, within about 2 years.",
            "**LS review** at 3 and 6 months, then yearly for life.",
            "**Urgent referral** for any persistent lump, ulcer or bleeding.",
            "**EuroGuiDerm 2024** and **CDC 2021** are the current guidelines to quote.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for vulval itch",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Fluconazole", "150 mg oral once; 2 doses 72 h apart if severe; x 3 to induce in RVVC", "RVVC: 150 mg weekly for 6 months", "Avoid in pregnancy; drug interactions; QT"],
            ["Clotrimazole", "500 mg vaginal once, or 100 mg x 7 nights; 1% cream twice daily", "1-14 days", "Local burning; weakens latex condoms"],
            ["Boric acid", "600 mg vaginal capsule daily", "21 days", "Fatal if swallowed; not in pregnancy"],
            ["Clobetasol 0.05% ointment", "Fingertip unit at night to vulva", "4 wk daily, 4 wk alternate, 4 wk twice weekly", "Atrophy of thigh skin if overused; 30 g lasts 3 months"],
            ["Tacrolimus 0.1% ointment", "Thin layer twice daily", "Up to 16-24 weeks", "Burning; biopsy first; second line only"],
            ["Imiquimod 5% cream", "3 times weekly at night", "16 weeks", "Local inflammation; not for dVIN"],
            ["Hydroxyzine", "10-25 mg oral at night", "2-4 weeks", "Sedation; caution in elderly"],
          ],
        },
        {
          heading: "Differential diagnosis of vulval itch",
          columns: ["Condition", "Key finding", "Confirm by"],
          rows: [
            ["Candidiasis", "Curdy discharge, satellite pustules, pH 4.5 or below", "KOH mount"],
            ["Lichen sclerosus", "White sclerotic plaques, figure-of-eight, vagina spared", "Clinical; biopsy if atypical"],
            ["Lichen simplex chronicus", "Leathery thick skin, architecture preserved", "Clinical"],
            ["Erosive lichen planus", "Erosions, Wickham striae, vaginal synechiae", "Biopsy"],
            ["Contact dermatitis", "Rash after a product, no hyphae", "History, patch test"],
            ["Tinea cruris", "Scaly active edge onto thighs", "KOH of skin scraping"],
            ["VIN", "Raised or thickened plaque, ulcer in LS", "Biopsy, p16, p53"],
          ],
        },
        {
          heading: "Vulval HSIL vs differentiated VIN",
          columns: ["Feature", "HSIL", "Differentiated VIN"],
          rows: [
            ["Cause", "HPV 16", "TP53, HPV-independent"],
            ["Patient", "Young smoker, HIV", "Older woman with LS"],
            ["Stains", "p16 positive", "p53 aberrant"],
            ["Cancer risk", "About 9% untreated, slow", "About one-third, fast"],
            ["Treatment", "Excision, laser, imiquimod", "Excision only"],
          ],
        },
      ],
      remember: [
        "**White, itchy, scarred vulva** in an older woman is LS, not thrush.",
        "**LS spares the vagina**; lichen planus involves it.",
        "**Clobetasol 4-4-4** and 30 g lasts 3 months.",
        "**RVVC = 3 or more** a year; weekly fluconazole for 6 months.",
        "**No oral fluconazole in pregnancy**.",
        "**HSIL is HPV and young; dVIN is LS and old** - cut dVIN out.",
        "**Adherence protects**: 0% vs 4.7% SCC (Lee 2015).",
        "**Biopsy any lump, ulcer or thickening** that persists.",
      ],
    },
  },
};

export default revision;
