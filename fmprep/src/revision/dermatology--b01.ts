import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-nappy-rash": {
    checked: "2026-10",
    updated: [
      "IARC 2024 reclassified talc as Group 2A (probably carcinogenic) - advise against talcum powder in nappy care",
      "WHO 2022 postnatal care: delay first bath to 24 hours, simple newborn skin care",
      "Cochrane 2022: routine infant emollients do not prevent atopic dermatitis",
      "AAP 2019 infantile haemangioma guideline (current): refer high-risk lesions by 1 month, propranolol 2-3 mg/kg/day",
    ],
    master: {
      heading: "Nappy rash and infant skin conditions - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Inflammatory dermatitis of the nappy-covered skin; commonest cause irritant contact dermatitis; peak 9-12 months"],
        ["Risk factors", "Infrequent changes, occlusion, diarrhoea, oral antibiotics, formula feeding, soaps and talc, steroid combination creams"],
        ["Mechanism", "Wet skin plus friction; urease makes ammonia, pH rises, faecal proteases and lipases digest stratum corneum"],
        ["Irritant", "Glazed erythema on convexities, folds spared, W pattern"],
        ["Candidal", "Beefy red, folds involved, satellite papulopustules, oral thrush; KOH positive"],
        ["Seborrhoeic", "Onset 2-10 weeks, greasy yellow scale, cradle cap, non-itchy well baby"],
        ["Do not miss", "Napkin psoriasis, perianal strep, bullous impetigo, zinc deficiency, Langerhans cell histiocytosis, congenital syphilis, abuse"],
        ["Tests", "Usually none; KOH, swab, serum zinc, biopsy if refractory, purpuric or nodular"],
        ["Treatment", "ABCDE: air, barrier (zinc oxide), cleansing with water, frequent diaper change, education"],
        ["Drugs", "Hydrocortisone 1% up to 7 days; clotrimazole or miconazole 2-3 times daily; nystatin oral for thrush; mupirocin or cefalexin"],
        ["Avoid", "Potent or fluorinated steroids, combination creams, talc, boric acid"],
        ["Other infant conditions", "Erythema toxicum, pustular melanosis, milia, miliaria, cephalic pustulosis, Mongolian spot, haemangioma"],
        ["Refer", "No response in 2 weeks, nodules, purpura, erosions, systemic illness, high-risk haemangioma by 1 month"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Red nappy area - working out the cause",
        steps: [
          { label: "Is the baby unwell, febrile or dehydrated?", tone: "warn", detail: "Admit: sepsis, SSSS, neonatal HSV, dehydrating diarrhoea" },
          { label: "Are the folds involved?", tone: "decision", detail: "Spared = irritant; involved = candida, seborrhoeic, psoriasis" },
          { label: "Satellite papulopustules or oral thrush?", detail: "Candida - KOH shows budding yeast" },
          { label: "Greasy yellow scale and cradle cap?", detail: "Seborrhoeic dermatitis - onset 2-10 weeks, non-itchy" },
          { label: "Erosions, nodules, purpura, acral lesions?", tone: "warn", detail: "Zinc deficiency, LCH, granuloma gluteale - investigate and refer" },
          { label: "Treat and review in 1-2 weeks", tone: "good", detail: "Persisting after 2 weeks: KOH, swab, zinc, biopsy" },
        ],
      },
      {
        kind: "ladder",
        heading: "Nappy rash treatment ladder",
        steps: [
          { label: "ABCDE for every baby", detail: "Air, zinc oxide barrier every change, water cleansing, change every 3-4 h, education" },
          { label: "Inflamed irritant rash", detail: "Add hydrocortisone 1% once or twice daily, up to 5-7 days" },
          { label: "Candida (folds, satellites, over 3 days)", detail: "Clotrimazole 1% or miconazole 2% 2-3 times daily until 7-10 days after clear" },
          { label: "Secondary bacterial infection", detail: "Mupirocin 2% TDS 5-7 days; cefalexin 25-50 mg/kg/day if extensive" },
          { label: "Refractory or atypical", tone: "warn", detail: "Investigate; refer to paediatric dermatology; never escalate to potent steroid" },
        ],
      },
      {
        kind: "compare",
        heading: "Irritant vs candidal vs seborrhoeic",
        columns: ["Feature", "Irritant", "Candidal", "Seborrhoeic"],
        rows: [
          ["Age", "9-12 months peak", "Any, after antibiotics", "2-10 weeks onset"],
          ["Folds", "Spared", "Involved", "Involved"],
          ["Lesions", "Glazed erythema", "Beefy red, satellites", "Greasy yellow scale"],
          ["Elsewhere", "None", "Oral thrush", "Cradle cap, behind ears"],
          ["Itch", "Sore", "Sore", "Not itchy"],
          ["Treatment", "ABCDE, barrier", "Imidazole cream", "Oil, shampoo, ketoconazole"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Nappy rash** is inflammation of skin under the nappy; most is **irritant contact dermatitis**.",
            "Peak age is **9-12 months**; over half of infants have at least one episode.",
            "**Superabsorbent disposables** reduce nappy rash compared with cloth under plastic pants.",
            "Also seen in **incontinent elderly** - same barrier principles.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Infrequent changes** and occlusion keep skin wet and fragile.",
            "**Diarrhoea** delivers more faecal enzymes to the skin.",
            "**Oral antibiotics** cause diarrhoea and candida overgrowth.",
            "Soap, scented wipes, **talc and boric acid** irritate; boric acid is toxic.",
            "**Steroid combination creams** worsen candida and cause granuloma gluteale.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Wet stratum corneum is permeable and damaged by **friction**.",
            "**Urease** turns urea into ammonia and raises skin pH.",
            "High pH activates **faecal proteases and lipases**, which digest the barrier.",
            "Irritants touch convex skin only, so **folds are spared**.",
            "**Candida** colonises a rash present more than 3 days and invades folds.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Irritant**: glazed erythema on buttocks, genitals, thighs; folds spared.",
            "**Candidal**: beefy red, folds involved, **satellite papulopustules**, oral thrush.",
            "**Seborrhoeic**: greasy yellow scale, **cradle cap**, onset 2-10 weeks, baby not itchy.",
            "**Napkin psoriasis**: sharply demarcated bright red plaques, refractory to treatment.",
            "**Jacquet dermatitis**: punched-out erosions from severe neglected irritant rash.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Atopic dermatitis spares the nappy area** - moisture protects it.",
            "**Perianal streptococcal dermatitis**: bright perianal redness, painful stools; rapid strep test.",
            "**Acrodermatitis enteropathica**: periorificial and acral erosions, diarrhoea, alopecia; low zinc.",
            "**Langerhans cell histiocytosis**: purpuric crusted papules, organomegaly; biopsy.",
            "Consider **congenital syphilis, scabies and abuse** when features do not fit.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Most cases need **no tests**.",
            "**KOH mount** shows budding yeast and pseudohyphae in candida.",
            "**Swab or rapid strep test** for crusts, bullae or perianal disease.",
            "**Serum zinc** below about 50 mcg/dL with low ALP suggests zinc deficiency.",
            "**Biopsy** for purpura, nodules or uncertain psoriasis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**ABCDE**: Air, Barrier, Cleansing, Diapers, Education.",
            "Thick **zinc oxide or petrolatum** at every change; do not scrub it all off.",
            "Clean with **lukewarm water**; no soap, talc or boric acid.",
            "Change every **1-3 hours in newborns**, every 3-4 hours later, and after every stool.",
            "**Hydrocortisone 1%** once or twice daily up to 7 days for inflamed skin.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Candida**: clotrimazole 1% or miconazole 2% 2-3 times daily until 7-10 days after clearance.",
            "**Oral thrush**: nystatin suspension 1 mL four times daily; treat mother's nipples.",
            "**Impetigo**: mupirocin locally; cefalexin if extensive.",
            "**Seborrhoeic**: oil and baby shampoo for scalp; ketoconazole 2% cream for folds.",
            "**Zinc deficiency**: elemental zinc 1-3 mg/kg/day; dramatic response.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Haemangioma** near eye, airway or lumbosacral: refer by 1 month; propranolol 2-3 mg/kg/day.",
            "**Erythema toxicum**: day 1-3 pustules with eosinophils; reassure.",
            "**Mongolian spots**: document at birth so they are not called bruises.",
            "**Diarrhoea**: ORS plus zinc 20 mg daily for 14 days (10 mg under 6 months).",
            "**Preterm skin**: bland emollients only; avoid alcohol, salicylic and boric acid.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Potent steroids** cause atrophy, granuloma gluteale and HPA suppression.",
            "**Fever or lethargy** with rash: admit for sepsis or SSSS.",
            "**Neonatal vesicles**: IV aciclovir 20 mg/kg 8-hourly.",
            "Refer if **not better in 2 weeks** or nodules, purpura or erosions appear.",
            "**IARC 2024** classed talc as probably carcinogenic - advise against talc.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for nappy rash",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Zinc oxide paste", "Thick layer topically every change", "Routine while in nappies", "Safe; reapply, do not scrub"],
            ["Hydrocortisone 1% cream", "Thin layer once or twice daily", "Up to 5-7 days", "No potent steroids under a nappy"],
            ["Clotrimazole 1% or miconazole 2% cream", "Topically 2-3 times daily", "Until 7-10 days after clearance", "Local irritation"],
            ["Nystatin suspension", "1 mL (100,000 units) orally four times daily", "7 days and 48 hours after clearance", "Treat mother's nipples"],
            ["Fluconazole", "6 mg/kg day 1, then 3 mg/kg daily orally", "7-14 days, refractory only", "Liver toxicity, interactions"],
            ["Mupirocin 2% cream", "Topically three times daily", "5-7 days", "Resistance with overuse"],
            ["Elemental zinc", "1-3 mg/kg/day orally", "Lifelong if inherited", "Gastric upset"],
            ["Propranolol (haemangioma)", "Titrate to 2-3 mg/kg/day in 2 doses with feeds", "At least 6 months", "Hypoglycaemia, bronchospasm, bradycardia"],
          ],
        },
        {
          heading: "Differential of a red nappy area",
          columns: ["Condition", "Folds", "Clue", "Confirm"],
          rows: [
            ["Irritant", "Spared", "Glazed convexities", "Clinical"],
            ["Candidal", "Involved", "Satellite papulopustules", "KOH"],
            ["Seborrhoeic", "Involved", "Greasy scale, cradle cap", "Clinical"],
            ["Psoriasis", "Involved", "Sharp edge, refractory", "Clinical or biopsy"],
            ["Zinc deficiency", "Involved", "Periorificial, acral, diarrhoea", "Serum zinc"],
            ["Langerhans cell histiocytosis", "Involved", "Purpura, organomegaly", "Biopsy CD1a"],
          ],
        },
        {
          heading: "Physiological newborn skin findings",
          columns: ["Condition", "Onset", "Key feature", "Action"],
          rows: [
            ["Erythema toxicum", "Day 1-3", "Pustules with eosinophils, palms spared", "Reassure"],
            ["Pustular melanosis", "At birth", "Pustules leave pigmented macules", "Reassure"],
            ["Milia", "At birth", "White papules on nose", "Reassure"],
            ["Miliaria", "Hot weather", "Clear vesicles or red papules", "Cool the baby"],
            ["Mongolian spot", "At birth", "Blue-grey sacral macule", "Document"],
            ["Infantile haemangioma", "First weeks", "Grows to 5 months, then involutes", "Refer high-risk by 1 month"],
          ],
        },
      ],
      remember: [
        "**Irritant spares the folds; candida loves the folds.**",
        "Rash over **3 days** - assume candida and add an imidazole.",
        "**ABCDE**: Air, Barrier, Cleansing, Diapers, Education.",
        "**Happy baby, greasy scale** = seborrhoeic; itchy baby sparing the nappy = atopic.",
        "**No potent steroid under a nappy** - occlusion multiplies absorption.",
        "**Zinc deficiency triad**: periorificial-acral dermatitis, diarrhoea, alopecia.",
        "**Purpura in a seborrhoeic rash** = biopsy for Langerhans cell histiocytosis.",
      ],
    },
  },
};

export default revision;
