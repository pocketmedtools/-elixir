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
  "dermatology-recalcitrant-dermatophytosis": {
    checked: "2026-10",
    updated: [
      "Trichophyton indotineae (formerly T. mentagrophytes genotype VIII) adopted as the epidemic species name; global spread reported 2023-2025",
      "CDC MMWR 2023: first US T. indotineae cases - culture, sequencing and susceptibility testing for terbinafine failure",
      "Expert reviews 2024-2025: itraconazole 200 mg/day for at least 4-8 weeks as first line; SQLE sequencing where available",
      "Rook 10e 2024 updated dermatophyte taxonomy (Nannizzia, Arthroderma alongside Trichophyton, Microsporum, Epidermophyton)",
    ],
    master: {
      heading: "Chronic and recalcitrant dermatophytosis - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definitions (ECTODERM)", "Chronic: over 6 months-1 year; recurrent: returns within weeks; recalcitrant: fails adequate therapy"],
        ["Organism", "Trichophyton indotineae (T. mentagrophytes genotype VIII); SQLE mutations F397L, L393F give terbinafine resistance"],
        ["Drivers", "Steroid FDC creams, family and fomite reservoirs, feet and nails, short courses, poor absorption, poor-quality capsules"],
        ["Host", "Diabetes, obesity, HIV, immunosuppression, heat, humidity, synthetic clothing"],
        ["Mechanism", "Steroids suppress local Th1/Th17 immunity and mask inflammation; fungus spreads"],
        ["Clinical", "Extensive itchy multi-site tinea, ill-defined, pustular, pseudoimbricata, atrophy, Majocchi granuloma"],
        ["Differentials", "Candidal intertrigo, erythrasma, inverse psoriasis, nummular eczema, Hansen disease, mycosis fungoides"],
        ["Tests", "KOH; culture with ITS sequencing and susceptibility after failure; LFT, glucose, HIV; biopsy if KOH negative"],
        ["General measures", "Stop steroid, antihistamine, cotton clothes, hot-wash and sun-dry, separate towels, treat family"],
        ["Topical", "Luliconazole once daily or sertaconazole twice daily, lesion plus 2 cm, 2 weeks beyond clearance"],
        ["Systemic", "Itraconazole 200 mg/day with meals 4-8 weeks or till 2-4 weeks after cure; terbinafine only if sensitive"],
        ["Cautions", "Itraconazole: no CCF, no simvastatin, no PPI; avoid systemics in pregnancy and liver disease"],
        ["Follow-up", "Review 2-4 weeks, LFT every 4-6 weeks, refer if no response at 4 weeks, review 4-8 weeks after stopping"],
        ["Prevention", "KOH before treatment, Schedule H for topical steroids, antifungal stewardship, community education"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Chronic tinea in the OPD - step by step",
        steps: [
          { label: "Confirm with KOH from edge and inside plaque", tone: "decision", detail: "KOH negative and atypical: biopsy" },
          { label: "Stop all steroid combination creams", tone: "warn", detail: "Warn of rebound flare; levocetirizine 5 mg or fexofenadine 180 mg" },
          { label: "Map reservoirs: family, feet, nails, fomites", detail: "Treat all affected members at the same time" },
          { label: "Itraconazole 200 mg/day with meals + topical azole", detail: "4-8 weeks or 2-4 weeks beyond cure; baseline LFT" },
          { label: "Review every 2-4 weeks", detail: "Photos, adherence, LFT every 4-6 weeks" },
          { label: "No response at 4 weeks of adequate therapy?", tone: "warn", detail: "Culture, sequencing, susceptibility; refer to dermatology" },
          { label: "Stop after clinical cure + 2-4 weeks", tone: "good", detail: "Ideally KOH negative; review 4-8 weeks after stopping" },
        ],
      },
      {
        kind: "ladder",
        heading: "Antifungal escalation ladder",
        steps: [
          { label: "Limited recent disease", detail: "Topical luliconazole once daily or azole twice daily, 4 weeks + 2 weeks beyond" },
          { label: "Chronic, extensive or recurrent", detail: "Itraconazole 200 mg/day + topical azole, 4-8 weeks" },
          { label: "Terbinafine-sensitive strain", detail: "Terbinafine 250 mg daily, 2-4 weeks (6 in practice)" },
          { label: "Poor absorption or on acid suppressant", detail: "SUBA-itraconazole 65 mg twice daily" },
          { label: "Proven resistance, specialist only", tone: "warn", detail: "Voriconazole 200 mg twice daily or combination therapy" },
        ],
      },
      {
        kind: "branch",
        heading: "Why is the tinea not getting better?",
        root: "Treatment failure",
        arms: [
          { label: "Patient", steps: ["Missed doses, short course", "Empty stomach, PPI", "Still using steroid cream"] },
          { label: "Reservoir", steps: ["Untreated family", "Feet and nails", "Unwashed clothes and towels"] },
          { label: "Drug", steps: ["Poor-quality capsules", "Sub-therapeutic dose", "Interacting drugs (rifampicin)"] },
          { label: "Fungus or diagnosis", tone: "warn", steps: ["T. indotineae SQLE resistance", "Wrong diagnosis: biopsy", "Culture and susceptibility"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Chronic**: tinea for more than 6 months to 1 year despite treatment (ECTODERM India).",
            "**Recurrent**: lesions return within a few weeks of finishing adequate therapy.",
            "**Recalcitrant**: no response despite adequate dose, duration and adherence.",
            "India has had an **epidemic** of extensive, family-clustered tinea since about 2014.",
            "**T. indotineae** has replaced T. rubrum as the main isolate in much of India.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Steroid combination creams** bought over the counter are the main driver.",
            "**SQLE mutations** (F397L, L393F) make T. indotineae terbinafine-resistant.",
            "**Reservoirs**: family members, feet, nails, towels and clothes.",
            "**Inadequate treatment**: short courses, poor absorption, poor-quality capsules.",
            "Heat, humidity, **synthetic tight clothing**, obesity, diabetes, HIV.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Keratinases** let the fungus spread in the stratum corneum.",
            "**Th1 and Th17 immunity** clears it; weak cell-mediated immunity makes it chronic.",
            "**Steroids** mask inflammation and suppress local immunity, so the fungus spreads.",
            "**Terbinafine** blocks squalene epoxidase and is fungicidal.",
            "**Azoles** block 14-alpha demethylase and are fungistatic.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Intense itch, **multiple sites**, groin, waist, buttocks, trunk and face.",
            "**Steroid-modified tinea**: ill-defined, pustular, no clear edge, atrophy, striae.",
            "**Tinea pseudoimbricata**: ring within a ring from steroid use and withdrawal.",
            "**Majocchi granuloma**: follicular papules and nodules, needs systemic therapy.",
            "Always **examine feet and nails** for reservoirs.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Candidal intertrigo** involves the scrotum; tinea cruris spares it.",
            "**Erythrasma** shows coral-red fluorescence under Wood's lamp.",
            "**Inverse psoriasis** has a sharp glazed edge without central clearing.",
            "**Hansen disease**: test sensation in any annular plaque.",
            "**Mycosis fungoides**: biopsy chronic KOH-negative unresponsive plaques.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**KOH 10-20%** shows septate branching hyphae; sample inside the plaque too.",
            "**Culture** on Sabouraud agar with cycloheximide in chronic or recurrent cases.",
            "**ITS sequencing or MALDI-TOF** identifies T. indotineae.",
            "**Susceptibility testing and SQLE sequencing** after a failed full course.",
            "**LFT** at baseline and every 4-6 weeks on systemic drugs.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop steroid creams**; warn of rebound; give a non-sedating antihistamine.",
            "**Topical azole** to lesion plus 2 cm margin, until 2 weeks beyond clearance.",
            "**Itraconazole 200 mg/day** with a full meal for 4-8 weeks or till 2-4 weeks after cure.",
            "**Treat the family** at the same time; hot-wash, sun-dry and iron clothes.",
            "**Adherence**: written schedule, full quantity, reliable brand, fixed review date.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Terbinafine 250 mg daily** only for sensitive strains; switch rather than double it.",
            "**SUBA-itraconazole** for poor absorption or patients on acid suppressants.",
            "**Voriconazole** or combination therapy only in specialist hands for proven resistance.",
            "**Griseofulvin** now mainly for tinea capitis in children.",
            "**Fluconazole** weekly is less effective and not first line.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: topical azoles only; avoid itraconazole, fluconazole, griseofulvin.",
            "**Heart failure**: itraconazole is contraindicated.",
            "**Liver disease**: avoid terbinafine and itraconazole.",
            "**CKD**: avoid terbinafine if creatinine clearance is below 50 mL/min.",
            "**Interactions**: no simvastatin with itraconazole; rifampicin lowers itraconazole levels.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Review every 2-4 weeks** with photographs and adherence check.",
            "**Refer** if no response after 4 weeks of adequate itraconazole.",
            "Stop only after **clinical cure plus 2-4 weeks**, ideally KOH negative.",
            "Review **4-8 weeks after stopping** to catch relapse.",
            "**Schedule H** for topical steroids; report ADRs to PvPI.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antifungal drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Itraconazole", "200 mg/day orally with a full meal", "4-8 weeks or till 2-4 weeks after cure", "Hepatotoxicity, CCF contraindicated, CYP3A4 interactions, no PPI"],
            ["SUBA-itraconazole", "65 mg twice daily orally", "As itraconazole", "As itraconazole; food-independent"],
            ["Terbinafine", "250 mg once daily orally", "2-4 weeks (6 in practice)", "Taste loss, liver injury, SJS; resistance in T. indotineae"],
            ["Griseofulvin", "10-15 mg/kg/day (ultramicrosize) orally with fat", "6-8 weeks, tinea capitis", "Teratogenic, photosensitivity, porphyria"],
            ["Fluconazole", "150-300 mg weekly orally", "4-6 weeks", "Less effective; QT, interactions"],
            ["Luliconazole 1% cream", "Once daily topically, plus 2 cm margin", "4 weeks and 2 weeks beyond clearance", "Local irritation"],
            ["Voriconazole", "200 mg twice daily orally", "Specialist only", "Photosensitivity, visual change, liver injury"],
          ],
        },
        {
          heading: "ECTODERM definitions",
          columns: ["Term", "Definition", "Action"],
          rows: [
            ["Chronic", "Over 6 months to 1 year despite treatment", "Systemic plus topical, find reservoirs"],
            ["Recurrent", "Returns within weeks of finishing therapy", "Check adherence, family, steroid use"],
            ["Recalcitrant", "No response to adequate therapy", "Culture, susceptibility, refer"],
            ["Steroid-modified", "Ill-defined, pustular, extensive", "Stop steroid, KOH inside plaque"],
            ["Majocchi granuloma", "Follicular and dermal invasion", "Systemic therapy, biopsy if doubt"],
          ],
        },
        {
          heading: "Mimics of chronic tinea",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Candidal intertrigo", "Involves scrotum, satellites", "KOH: pseudohyphae"],
            ["Erythrasma", "Brown fine scale", "Wood's lamp coral-red"],
            ["Inverse psoriasis", "Sharp glazed edge, nail pits", "Clinical or biopsy"],
            ["Nummular eczema", "Oozing coins, no clearing", "KOH negative"],
            ["Hansen disease", "Anaesthetic annular plaque", "Sensation, slit-skin smear"],
            ["Mycosis fungoides", "Chronic unresponsive patches", "Biopsy"],
          ],
        },
      ],
      remember: [
        "**KOH before steroid** - never treat an annular scaly rash blind.",
        "**T. indotineae + SQLE = terbinafine failure**; switch to itraconazole.",
        "**Itraconazole: meal yes, PPI no, heart failure no.**",
        "**Four Fs of recurrence**: Family, Feet, Fomites, Formulation (steroid cream).",
        "**Ring within a ring** = tinea pseudoimbricata = steroid abuse.",
        "Treat **2-4 weeks beyond clinical cure**; aim for mycological cure.",
        "**Tinea spares the scrotum; candida does not.**",
      ],
    },
  },
};

export default revision;
