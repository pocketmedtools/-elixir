import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-viral-warts-molluscum": {
    checked: "2026-10",
    updated: [
      "US FDA 2023: cantharidin 0.7% topical solution approved for molluscum, age 2 years and over.",
      "US FDA 2024: berdazimer sodium 10.3% gel approved as home treatment for molluscum, age 1 year and over.",
      "WHO HPV vaccine position paper 2022: single-dose schedule option for girls 9-14 years.",
      "India 2026: national single-dose quadrivalent HPV campaign for girls aged 14, from 28 February 2026.",
      "CDC STI Treatment Guidelines 2021: podophyllin resin removed from recommended genital wart regimens.",
      "BAD 2014 cutaneous wart guideline still current: salicylic acid and cryotherapy are the strength-A options.",
    ],
    master: {
      heading: "Warts and molluscum contagiosum - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Warts: benign HPV epidermal proliferation; molluscum: self-limiting poxvirus infection with pearly umbilicated papules"],
        ["Epidemiology", "Warts 10-20% of school children; MC peak 1-5 years; genital warts commonest viral STI"],
        ["HPV types", "1 plantar, 2/4 common, 3/10 plane, 6/11 genital (90%), 16/18 cancer, 5/8 EV, 7 butcher's"],
        ["Pathogenesis", "E6/E7 proliferation, koilocytes, immune evasion; MC Henderson-Paterson bodies in cytoplasm"],
        ["Clinical types", "Common, periungual, filiform, plantar (myrmecia, mosaic), plane, anogenital; MC classical, giant, BOTE"],
        ["Bedside signs", "Wart: black dots, pinpoint bleeding, interrupted skin lines, pain on pinching; MC: cheesy core"],
        ["Differentials", "Corn, callus, SK, LP, SCC; condyloma lata; pearly penile papules; fungal mimics of MC in HIV"],
        ["Investigations", "Clinical; dermoscopy; squash smear; biopsy if atypical; HIV, VDRL, HBsAg for genital warts"],
        ["Warts - first line", "Watchful waiting; SA 12-26% daily for 12 weeks; cryotherapy every 2-3 weeks up to 6 sessions"],
        ["Warts - second line", "5-FU, glutaraldehyde, imiquimod, tretinoin; intralesional MMR, Mw, vitamin D3, bleomycin; RF, laser"],
        ["Molluscum", "Reassure; curettage, cryotherapy, KOH 10%, cantharidin; not imiquimod in children"],
        ["Genital warts", "Imiquimod 5%, podophyllotoxin 0.5%; cryotherapy, TCA 80-90%, excision; screen STIs; treat partner"],
        ["Special groups", "Children: wait or SA, think abuse in genital warts; pregnancy: TCA, cryo, no podophyllin; HIV: ART"],
        ["Prevention and updates", "HPV vaccine (quadrivalent, 9-valent); India 2026 single dose for girls aged 14; FDA cantharidin 2023, berdazimer 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing a warty or umbilicated papule",
        caption: "Most are clinical; test only atypical or immunosuppressed cases.",
        steps: [
          { label: "Look: rough hyperkeratotic or smooth pearly umbilicated?", tone: "decision" },
          { label: "Rough papule: pare it", detail: "Black dots and pinpoint bleeding = wart; translucent core = corn" },
          { label: "Pearly umbilicated papule: express core", detail: "Squash smear shows Henderson-Paterson bodies = molluscum" },
          { label: "Genital lesion: rule out syphilis", detail: "VDRL/RPR, HIV, HBsAg; flat moist plaques = condyloma lata", tone: "decision" },
          { label: "Adult with giant or facial lesions", detail: "HIV test and CD4; smear or biopsy for fungal mimics", tone: "warn" },
          { label: "Growing, bleeding or ulcerated lesion", detail: "Biopsy to exclude SCC", tone: "warn" },
          { label: "Typical child: clinical diagnosis, no tests", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Cutaneous wart treatment ladder",
        caption: "Two-thirds of childhood warts clear within 2 years untreated.",
        steps: [
          { label: "Watchful waiting and counselling", detail: "Especially young children and painless warts", tone: "good" },
          { label: "Salicylic acid daily after paring", detail: "SA 12-26% or SA-lactic acid collodion; 40% plaster on soles; 12 weeks" },
          { label: "Cryotherapy with liquid nitrogen", detail: "1-2 mm halo, 5-10 s; every 2-3 weeks up to about 6 sessions" },
          { label: "Combine SA with cryotherapy", detail: "For resistant warts" },
          { label: "Second-line topical", detail: "5-FU 5%, glutaraldehyde 10%, imiquimod, tretinoin for plane warts" },
          { label: "Intralesional immunotherapy", detail: "MMR 0.3-0.5 mL, Candida, Mw vaccine, vitamin D3 every 2-3 weeks", tone: "decision" },
          { label: "Destructive: bleomycin, RF, laser", detail: "Dermatologist; avoid excision of plantar warts", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Warts versus molluscum contagiosum",
        columns: ["Feature", "Wart", "Molluscum"],
        rows: [
          ["Virus", "HPV (papillomavirus)", "MCV (poxvirus)"],
          ["Peak age", "12-16 years", "1-5 years"],
          ["Lesion", "Rough hyperkeratotic papule", "Pearly umbilicated dome"],
          ["Histology", "Koilocytes", "Henderson-Paterson bodies"],
          ["Natural history", "Two-thirds clear in 2 years", "Median 13 months; BOTE sign"],
          ["First line", "Wait, SA, cryotherapy", "Wait; curettage, KOH, cryotherapy"],
          ["Imiquimod", "Useful for genital warts", "Not effective in children"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Warts** are benign epidermal growths caused by **human papillomavirus**, which has over 200 types.",
            "**Molluscum contagiosum** is a self-limiting **poxvirus** infection giving pearly umbilicated papules.",
            "Warts affect **10-20% of school children**; molluscum peaks at **1-5 years**.",
            "About **two-thirds of childhood warts** clear within 2 years without treatment.",
            "Molluscum clears in a **median of about 13 months**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**HPV 1** plantar, **2 and 4** common, **3 and 10** plane, **6 and 11** genital warts.",
            "**HPV 16 and 18** are high-risk and cause cervical and anal cancer.",
            "Spread by contact, **swimming pools**, barefoot walking, nail biting and shaving.",
            "**Atopic dermatitis** is the key risk for extensive molluscum.",
            "**Immunosuppression** (HIV, transplant) gives numerous, persistent warts and giant molluscum.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "HPV infects **basal keratinocytes** through small breaks in the skin.",
            "Viral **E6 and E7** drive proliferation; high-risk types inactivate p53 and Rb.",
            "**Koilocytes** are the histological hallmark of HPV infection.",
            "Thrombosed capillaries give the **black dots** seen when a wart is pared.",
            "Molluscum shows **Henderson-Paterson bodies**, large cytoplasmic inclusions forming the central core.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Common warts** are rough papules on hands and knees that interrupt skin lines.",
            "**Myrmecia** is a deep painful plantar wart; **mosaic warts** are clustered and resistant.",
            "**Plane warts** are flat papules on the face, often linear from scratching.",
            "**Molluscum** papules are 2-5 mm, pearly, umbilicated, with a cheesy core.",
            "A red swollen molluscum is the **BOTE sign** of resolution, not infection.",
            "**Giant or facial molluscum** in an adult suggests advanced HIV.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Corn**: central core, pain on direct pressure, no bleeding points on paring.",
            "**Wart**: black dots, pinpoint bleeding, pain on pinching, interrupted skin lines.",
            "**Condyloma lata** of syphilis are flat and moist; always check VDRL first.",
            "**Pearly penile papules** are a normal variant needing only reassurance.",
            "In HIV, **cryptococcosis, histoplasmosis and talaromycosis** mimic molluscum.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Both are **clinical diagnoses**; dermoscopy and paring help at the bedside.",
            "A **squash smear** of the molluscum core shows Henderson-Paterson bodies.",
            "**Biopsy** any growing, bleeding, ulcerated or atypical lesion.",
            "Genital warts need **HIV, VDRL and hepatitis B** testing.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Watchful waiting** is valid for most childhood warts and molluscum.",
            "**Salicylic acid** daily after soaking and paring for 12 weeks cures about half.",
            "**Cryotherapy** to a 1-2 mm halo every 2-3 weeks, up to about 6 sessions.",
            "Molluscum options: **curettage, cryotherapy, KOH 10%** and cantharidin.",
            "**Imiquimod does not work** for childhood molluscum.",
            "Genital warts: **imiquimod 5% or podophyllotoxin** at home; cryotherapy or TCA in clinic.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Recalcitrant warts: **5-fluorouracil, glutaraldehyde, imiquimod** or tretinoin for plane warts.",
            "**Intralesional MMR, Candida antigen, Mw vaccine** or vitamin D3 are popular in India.",
            "Dermatologist options: **bleomycin**, electrocautery, radiofrequency and laser.",
            "Avoid **excision of plantar warts** because painful scars and recurrence follow.",
            "Bulky genital warts or **Buschke-Lowenstein tumour** need surgical excision.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: wait or use salicylic acid; avoid painful cryotherapy when very young.",
            "Genital warts in a child: consider **sexual abuse** and report under POCSO.",
            "**Pregnancy**: use TCA, cryotherapy or excision; never podophyllin or podophyllotoxin.",
            "**Caesarean** only if warts obstruct the outlet or would bleed heavily.",
            "**HIV**: start or optimise ART; lesions regress as CD4 recovers.",
            "**Diabetes**: avoid aggressive destruction on the feet.",
          ],
        },
        {
          title: "Referral, follow-up and latest updates",
          points: [
            "Refer warts failing **3-4 months of cryotherapy**, or facial and periungual warts.",
            "Refer **eyelid molluscum** with red eye to ophthalmology.",
            "**HPV vaccine** (quadrivalent or 9-valent) prevents genital warts; India gives girls aged 14 a single dose from February 2026.",
            "FDA approved **cantharidin 0.7%** (2023) and **berdazimer gel** (2024) for molluscum.",
            "CDC 2021 **dropped podophyllin resin** from recommended genital wart treatments.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for warts and molluscum",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Salicylic acid 12-26% (or SA-lactic acid collodion)", "Topical daily after paring; 40% plaster on soles", "12 weeks", "Irritation; avoid face; caution in diabetic feet"],
            ["Liquid nitrogen cryotherapy", "1-2 mm halo, 5-10 s freeze", "Every 2-3 weeks, up to 6 sessions", "Pain, blister, hypopigmentation; avoid in young children"],
            ["Imiquimod 5% cream", "Bedtime 3 times a week, wash off at 6-10 h", "Up to 16 weeks", "Local irritation; not for childhood molluscum"],
            ["Podophyllotoxin 0.5% solution / 0.15% cream", "Twice daily for 3 days, 4 days off", "Up to 4 cycles", "Erosion; contraindicated in pregnancy"],
            ["Trichloroacetic acid 80-90%", "Clinician-applied to wart", "Weekly", "Burns if it spreads; safe in pregnancy"],
            ["Potassium hydroxide 10%", "Topical at night on molluscum", "Until inflamed, 2-6 weeks", "Stinging, erosion; avoid face"],
            ["Intralesional MMR vaccine", "0.3-0.5 mL into largest wart", "Every 2-3 weeks, 3-5 sessions", "Pain, flu-like illness; avoid in pregnancy"],
          ],
        },
        {
          heading: "HPV types and clinical warts",
          columns: ["Clinical type", "HPV types", "Clue"],
          rows: [
            ["Common wart", "2, 4", "Hands, knees; rough"],
            ["Plantar myrmecia", "1", "Deep, painful, black dots"],
            ["Plane wart", "3, 10", "Face, linear pattern"],
            ["Butcher's wart", "7", "Meat handlers"],
            ["Anogenital wart", "6, 11", "About 90%; low-risk"],
            ["Epidermodysplasia verruciformis", "5, 8", "SCC on sun-exposed skin"],
          ],
        },
        {
          heading: "Wart versus look-alikes",
          columns: ["Condition", "Discriminating feature", "Action"],
          rows: [
            ["Plantar wart", "Black dots, bleeding on paring, pain on pinching", "SA or cryotherapy"],
            ["Corn", "Central core, pain on direct pressure", "Offload and pare"],
            ["Condyloma lata", "Flat moist plaques, VDRL reactive", "Benzathine penicillin"],
            ["Pearly penile papules", "Uniform rows on corona", "Reassure"],
            ["Fungal mimics in HIV", "Fever, low CD4, organisms on smear", "Admit, antifungal, ART"],
          ],
        },
      ],
      remember: [
        "**HPV 1 plantar, 2-4 common, 3-10 plane, 6-11 genital, 16-18 cancer, 5-8 EV.**",
        "**Wart interrupts skin lines; a corn and callus keep them.**",
        "**Pinch hurts a wart; pressing hurts a corn.**",
        "**Molluscum: poxvirus, pearl, umbilication, Henderson-Paterson bodies.**",
        "**BOTE sign** means the molluscum is about to clear - no antibiotics.",
        "**Imiquimod fails in childhood molluscum** but works for genital warts.",
        "**Pregnancy: TCA and cryo yes, podophyllin no.**",
        "**Giant molluscum in an adult means HIV until proved otherwise.**",
      ],
    },
  },
};

export default revision;
