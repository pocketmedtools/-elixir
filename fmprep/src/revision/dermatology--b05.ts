import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-cutaneous-candidiasis": {
    checked: "2026-10",
    updated: [
      "Global candidiasis guideline 2025 (ECMM, ISHAM, ASM): newest worldwide document, covers mucocutaneous and invasive disease",
      "WHO fungal priority pathogens list 2022: C. albicans and C. auris in the critical group",
      "ICMR-INDIAB 2023: diabetes 11.4% and abdominal obesity 39.5% - test glucose in fold candidiasis",
      "FDA 2023: rezafungin once weekly for invasive candidiasis only",
    ],
    master: {
      heading: "Cutaneous candidiasis and intertrigo - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Inflammation of opposed folds from heat, moisture and friction; Candida albicans is the usual secondary invader"],
        ["Risk factors", "Obesity, diabetes, SGLT2 inhibitors, antibiotics, steroids, HIV, IL-17 blockers, incontinence, nappies, pregnancy"],
        ["Mechanism", "Maceration, yeast switches to pseudohyphae, proteinases and candidalysin, Th17 and neutrophils form satellites"],
        ["Forms", "Intertrigo, finger web, napkin, balanoposthitis, congenital, chronic mucocutaneous, disseminated"],
        ["Signs", "Beefy-red moist fold, fissure, fringed edge, satellite papulopustules, scrotum involved"],
        ["Differentials", "Tinea cruris, erythrasma, inverse psoriasis, seborrhoeic or contact dermatitis, streptococcal, Paget disease"],
        ["Tests", "KOH from a satellite pustule, Wood's lamp, glucose or HbA1c, HIV if recurrent, culture if failure"],
        ["Fold care", "Dry, separate, ventilate; KMnO4 1:10,000 if weeping; loose cotton; weight and glucose control"],
        ["First-line drug", "Clotrimazole 1% or miconazole 2% twice daily for 2-4 weeks, one week beyond clearing"],
        ["Oral drug", "Fluconazole 150 mg weekly for 2-4 weeks or 100-200 mg daily for 7 days"],
        ["Special groups", "Pregnancy: topical only; infants: nystatin or azole at nappy change; warfarin: avoid miconazole and fluconazole"],
        ["Emergency", "Fournier gangrene, disseminated candidiasis (echinocandin), sick newborn, DKA"],
        ["Refer", "No response at 4 weeks, fixed one-sided plaque, suspected immunodeficiency"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Red rash in a skin fold",
        steps: [
          { label: "Pain out of proportion, dusky skin or crepitus?", detail: "Yes: Fournier gangrene - surgical emergency", tone: "warn" },
          { label: "Satellite pustules, moist and beefy red?", detail: "KOH: yeast with pseudohyphae = Candida", tone: "decision" },
          { label: "Active scaly edge with central clearing?", detail: "KOH: septate hyphae = tinea", tone: "decision" },
          { label: "Uniform brown and dry?", detail: "Wood's lamp coral red = erythrasma", tone: "decision" },
          { label: "Shiny and sharply edged, KOH negative?", detail: "Inverse psoriasis - check nails and scalp", tone: "decision" },
          { label: "Test glucose; biopsy if fixed after 4 weeks", detail: "HIV test if recurrent or extensive", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Candidal intertrigo treatment ladder",
        steps: [
          { label: "Fold care and cause control", detail: "Dry, separate, cotton; KMnO4 1:10,000 if weeping; glucose" },
          { label: "Topical azole", detail: "Clotrimazole 1% or miconazole 2% twice daily, 2-4 weeks" },
          { label: "Very inflamed: add mild steroid", detail: "Hydrocortisone 1% for 3-7 days with the azole", tone: "decision" },
          { label: "Extensive or resistant: oral fluconazole", detail: "150 mg weekly for 2-4 weeks, or 100-200 mg daily for 7 days", tone: "decision" },
          { label: "Still failing: culture, species, biopsy", detail: "Think C. krusei, C. glabrata or another diagnosis", tone: "warn" },
          { label: "Maintenance", detail: "Azole once or twice weekly in hot months", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Three groin rashes",
        columns: ["Feature", "Candida", "Tinea cruris", "Erythrasma"],
        rows: [
          ["Surface", "Moist, beefy red", "Dry, scaly", "Dry, fine scale, brown"],
          ["Edge", "Fringed, satellites", "Active, raised", "Flat, uniform"],
          ["Scrotum", "Often involved", "Spared", "Usually spared"],
          ["KOH", "Yeast and pseudohyphae", "Branching septate hyphae", "Negative"],
          ["Wood's lamp", "Nothing useful", "Nothing useful", "Coral red"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Intertrigo** is inflammation of opposed skin folds from heat, moisture and friction.",
            "**Candida albicans** is the usual yeast that infects it.",
            "The yeast comes from the patient's own **gut, mouth or vagina**.",
            "In a Bombay series, half of 150 skin candidiasis patients had **intertrigo**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Diabetes** is the main systemic cause and may be found this way.",
            "**SGLT2 inhibitors** raise genital candidal infection about three-fold or more.",
            "**Obesity**, sweating, nappies, incontinence and wet work keep skin moist.",
            "**Antibiotics, steroids**, HIV and IL-17 blockers remove defences.",
            "**Steroid combination creams** worsen and mask the infection.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Wet skin **macerates**, then friction strips it.",
            "Yeast changes to invasive **pseudohyphae**.",
            "**Candidalysin** and proteinases damage the surface.",
            "**Th17 loss** gives mucocutaneous disease; **neutrophil loss** gives invasive disease.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Beefy-red**, moist fold with a fissure in its depth.",
            "**Satellite papules and pustules** beyond the edge are the key sign.",
            "**Scrotum involved** in Candida, spared in tinea.",
            "**Third finger web** becomes white and macerated in wet workers.",
            "Fissured foreskin in an older man suggests **diabetes**.",
            "Nappy area: Candida **involves the folds**; irritant rash spares them.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**KOH 10%** from a satellite pustule shows budding yeast with pseudohyphae.",
            "**Glucose or HbA1c** in every adult.",
            "**HIV test** if recurrent, extensive or with thrush.",
            "**Culture with species** when treatment fails.",
            "A positive swab alone is only **colonisation**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Dry and separate** the fold; wear loose cotton.",
            "Weeping skin: **KMnO4 1:10,000** compresses, 10-15 minutes.",
            "**Clotrimazole 1%** or miconazole 2% twice daily for 2-4 weeks.",
            "Continue about **one week** after the skin looks clear.",
            "**Hydrocortisone 1%** for 3-7 days only if very inflamed, with the azole.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Fluconazole 150 mg weekly** for 2-4 weeks if extensive or resistant.",
            "Alternative schedule: **100-200 mg daily for 7 days**.",
            "**Terbinafine tablets** do not reliably treat Candida.",
            "Erythrasma: **clarithromycin 1 g** single dose.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: topical clotrimazole; avoid oral fluconazole.",
            "**Infants**: nystatin or azole at nappy changes, plus zinc oxide.",
            "**Warfarin**: miconazole and fluconazole raise the INR.",
            "**Sulfonylurea** with fluconazole can cause hypoglycaemia.",
            "**Kidney disease**: halve repeated fluconazole doses at clearance 50 mL/min or less.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Fournier gangrene**: severe pain, dusky skin, crepitus - surgery now.",
            "**Fever with nodules** in neutropenia is disseminated candidiasis; give an echinocandin.",
            "**Sick or preterm newborn** with pustules needs systemic treatment.",
            "A **fixed one-sided plaque** needs biopsy for Paget disease.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Review at 2 weeks** with the glucose result.",
            "**Refer at 4 weeks** if correct treatment has failed.",
            "Link diabetes and obesity care to the **NP-NCD** clinic.",
            "Prevent relapse with **weekly azole** and dry folds in hot months.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Clotrimazole 1%", "Topical twice daily", "2-4 weeks", "Mild irritation; safe in pregnancy"],
            ["Miconazole 2%", "Topical twice daily", "2-4 weeks", "Raises INR with warfarin"],
            ["Nystatin 100,000 units/g", "Topical 2-3 times daily", "About 2 weeks", "Yeast only, not tinea"],
            ["Hydrocortisone 1%", "Topical 1-2 times daily with azole", "3-7 days", "Never alone, never potent steroid"],
            ["Fluconazole", "150 mg oral weekly", "2-4 weeks", "Liver, QT, warfarin, sulfonylurea; not in pregnancy"],
            ["Itraconazole", "200 mg oral daily with food", "1-2 weeks", "Avoid in heart failure"],
          ],
        },
        {
          heading: "Fold rash differential",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Candida", "Satellites, beefy red", "KOH pseudohyphae"],
            ["Tinea cruris", "Active edge, scrotum spared", "KOH septate hyphae"],
            ["Erythrasma", "Brown, dry, uniform", "Coral-red Wood's lamp"],
            ["Inverse psoriasis", "Shiny, sharp edge", "Nails, scalp, biopsy"],
            ["Streptococcal", "Fiery, weeping, foul smell", "Gram stain, culture"],
            ["Paget disease", "One-sided, fixed", "Biopsy"],
          ],
        },
        {
          heading: "Forms of cutaneous candidiasis",
          columns: ["Form", "Who", "Key sign"],
          rows: [
            ["Intertrigo", "Obese, diabetic", "Beefy fold with satellites"],
            ["Finger web", "Wet workers", "White macerated third web"],
            ["Napkin", "Infants after diarrhoea or antibiotics", "Folds involved"],
            ["Balanoposthitis", "Diabetes, SGLT2 inhibitor", "Glazed glans, fissured prepuce"],
            ["Chronic mucocutaneous", "Th17 or T-cell defect", "Crusted plaques, nails, thrush"],
            ["Disseminated", "Neutropenia, ICU", "Fever and firm nodules"],
          ],
        },
      ],
      remember: [
        "Red fold plus satellites is Candida.",
        "Candida takes the scrotum and the nappy folds; tinea and irritant rash spare them.",
        "Fold candidiasis in an adult: check glucose.",
        "Coral red is Corynebacterium.",
        "Nystatin for yeast only; terbinafine tablets not for yeast.",
        "FOLDS: Fluid, Obesity, Loss of immunity, Diabetes, Steroids and antibiotics.",
        "Dry it, separate it, then treat it.",
      ],
    },
  },
  "dermatology-pityriasis-versicolor": {
    checked: "2026-10",
    updated: [
      "HSE Ireland guidance reviewed 2025: topical first, fluconazole 300 mg weekly for 1-3 weeks if extensive, itraconazole for resistant disease",
      "Systematic review 2014 (still the dosing source): fluconazole 300 mg weekly for 2 weeks; itraconazole 200 mg daily for 5-7 days",
      "FDA and EMA 2013 restriction kept: no oral ketoconazole for skin infection",
      "No dedicated ICMR or worldwide guideline for this disease was found at this check",
    ],
    master: {
      heading: "Pityriasis versicolor and Malassezia - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Superficial stratum corneum infection by the commensal lipid-dependent yeast Malassezia in hyphal form"],
        ["Who", "10-30 years, hot humid climate, sweating, oily skin, body oil, steroids; not contagious"],
        ["Mechanism", "Yeast to hyphae; azelaic acid blocks tyrosinase (pale); large melanosomes and thick keratin (dark)"],
        ["Signs", "Off-white, brown or pink macules with branny scale on upper trunk, neck, arms; scratch sign positive"],
        ["Tests", "KOH spaghetti and meatballs; Wood's lamp golden-yellow; test sensation; culture not useful"],
        ["Differentials", "Vitiligo, leprosy, pityriasis alba, post-inflammatory, pityriasis rosea, syphilis, tinea corporis"],
        ["Topical", "Ketoconazole 2% shampoo 5 minutes daily for 1-5 days; selenium sulfide 2.5% 10 minutes daily for 7 days"],
        ["Oral", "Fluconazole 300 mg weekly for 2 weeks; itraconazole 200 mg daily for 5-7 days"],
        ["Avoid", "Oral terbinafine, griseofulvin, oral ketoconazole, steroid creams"],
        ["Folliculitis", "Itchy, uniform, no comedones; itraconazole 200 mg daily for 1-2 weeks and ketoconazole wash"],
        ["Prevention", "Antifungal wash once or twice a month in hot season; itraconazole one day a month if severe relapse"],
        ["Counsel", "Not leprosy, not vitiligo, not contagious; colour returns over months"],
        ["Refer", "Sensory loss, KOH negative pale patch, two treatment failures, suspected fungaemia"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Pale patch in the OPD",
        steps: [
          { label: "Test sensation and feel nerves first", detail: "Loss of sensation: leprosy pathway (NLEP)", tone: "warn" },
          { label: "Scratch the patch: fine scale?", detail: "Positive scratch sign points to pityriasis versicolor", tone: "decision" },
          { label: "KOH 10%: short hyphae with yeast clusters?", detail: "Yes confirms the diagnosis", tone: "good" },
          { label: "No scale and chalk-white?", detail: "Blue-white under Wood's lamp = vitiligo", tone: "decision" },
          { label: "Child with powdery cheek patches?", detail: "Pityriasis alba - emollient", tone: "decision" },
          { label: "Still unclear or long-standing", detail: "Biopsy: leprosy or mycosis fungoides", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Pityriasis versicolor treatment ladder",
        steps: [
          { label: "Antifungal wash to whole trunk", detail: "Ketoconazole 2% 5 minutes daily for 1-5 days, or selenium 2.5% for 7 days" },
          { label: "Small area: azole cream", detail: "Clotrimazole 1% twice daily for 2-4 weeks" },
          { label: "Extensive or relapsing: oral azole", detail: "Fluconazole 300 mg weekly x 2, or itraconazole 200 mg daily for 5-7 days", tone: "decision" },
          { label: "Review at 4 weeks", detail: "No scale and KOH negative = cured, even if pale", tone: "good" },
          { label: "Prevent next summer", detail: "Wash once or twice a month; itraconazole one day a month if severe", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Pityriasis versicolor, vitiligo and leprosy",
        columns: ["Feature", "Pityriasis versicolor", "Vitiligo", "Leprosy patch"],
        rows: [
          ["Colour", "Off-white or brown", "Chalk-white", "Pale or coppery"],
          ["Surface", "Fine scale", "Smooth, normal", "Dry, loss of hair"],
          ["Sensation", "Normal", "Normal", "Reduced or lost"],
          ["Wood's lamp", "Golden-yellow", "Blue-white", "No specific glow"],
          ["Key test", "KOH mount", "Clinical", "Nerves, slit-skin smear, biopsy"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pityriasis versicolor** is a superficial yeast infection of the stratum corneum.",
            "The cause is **Malassezia**, a normal skin yeast; it is **not contagious**.",
            "Peak age is **10-30 years**, in hot and humid months.",
            "In a Karnataka series, **74%** had pale and 26% had dark lesions.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Heat, sweat and sebum** let the yeast overgrow.",
            "**Body oil** and tight synthetic clothes feed or trap it.",
            "**Steroids**, Cushing syndrome and immunosuppression give wide disease.",
            "**Antibiotics for acne** can trigger Malassezia folliculitis.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Yeast changes to **hyphae** and enters the stratum corneum.",
            "**Azelaic acid** blocks tyrosinase, so the patch is pale.",
            "**Large melanosomes** and thick keratin make other patches dark.",
            "Melanocytes survive, so **colour returns** in weeks to months.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Off-white, brown or pink** macules with fine branny scale.",
            "Upper **chest, back, neck and arms**; face in children.",
            "Itch is **mild or absent**.",
            "**Scratch sign**: light scratching raises scale.",
            "**Folliculitis**: itchy, uniform papules without comedones.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Leprosy**: loss of sensation - always test.",
            "**Vitiligo**: chalk-white and smooth.",
            "**Pityriasis alba**: cheeks of an atopic child.",
            "**Pityriasis rosea**: herald patch and collarette scale.",
            "**Secondary syphilis**: palms, soles and nodes.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**KOH**: short hyphae with yeast clusters - spaghetti and meatballs.",
            "**Yeast alone** is normal flora; hyphae make the diagnosis.",
            "**Wood's lamp**: golden-yellow, but a negative lamp does not exclude it.",
            "**Culture** is not useful and needs added oil.",
            "Check **glucose and HIV** only if unusually extensive.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Ketoconazole 2% shampoo**: 5 minutes, once daily for 1-5 days.",
            "**Selenium sulfide 2.5%**: 10 minutes, daily for 7 days.",
            "**Clotrimazole 1%** twice daily for 2-4 weeks on small areas.",
            "Treat the **whole trunk, neck and arms**, not single patches.",
            "**No steroid** or combination creams.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Fluconazole 300 mg** once weekly for 2 weeks.",
            "**Itraconazole 200 mg** daily with food for 5-7 days.",
            "**Oral terbinafine and griseofulvin** do not work.",
            "**Oral ketoconazole** is unsafe for the liver.",
            "Folliculitis: **itraconazole 200 mg daily** for 1-2 weeks plus wash.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: topical clotrimazole; avoid oral azoles.",
            "**Heart failure**: no itraconazole.",
            "**Warfarin, statin, sulfonylurea**: check azole interactions.",
            "**Preterm or on IV lipid with fever**: think Malassezia fungaemia; echinocandins fail.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Review at 4 weeks**; no scale means cured.",
            "Relapse is common: often quoted **60% at 1 year, 80% at 2 years**.",
            "**Prevent**: antifungal wash once or twice a month in hot season.",
            "**Refer** sensory loss, negative KOH, or two failures.",
            "Tell the patient it is **not leprosy, not vitiligo**, not contagious.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ketoconazole 2% shampoo", "Topical, leave 5 minutes", "Daily for 1-5 days", "Dryness, eye sting"],
            ["Selenium sulfide 2.5%", "Topical, leave 10 minutes", "Daily for 7 days", "Smell, irritation, stains metal"],
            ["Clotrimazole 1%", "Topical twice daily", "2-4 weeks", "Safe in pregnancy"],
            ["Fluconazole", "300 mg oral once weekly", "2 weeks", "Liver, QT, interactions; not in pregnancy"],
            ["Itraconazole", "200 mg oral once daily with food", "5-7 days", "Heart failure, CYP3A4, liver"],
            ["Itraconazole prophylaxis", "200 mg twice daily, one day a month", "6 months", "Only for frequent severe relapse"],
          ],
        },
        {
          heading: "Pale patch differential",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Pityriasis versicolor", "Fine scale, trunk", "KOH"],
            ["Vitiligo", "Chalk-white, smooth", "Wood's lamp blue-white"],
            ["Leprosy", "Numb, dry patch", "Sensation, nerves, smear"],
            ["Pityriasis alba", "Child, cheeks, eczema", "Clinical"],
            ["Post-inflammatory", "Shape of old rash", "History"],
            ["Mycosis fungoides", "Buttocks, persistent, atrophic", "Biopsy"],
          ],
        },
        {
          heading: "Malassezia folliculitis versus acne",
          columns: ["Feature", "Folliculitis", "Acne"],
          rows: [
            ["Itch", "Yes", "Little"],
            ["Comedones", "No", "Yes"],
            ["Lesion stage", "All the same", "Mixed"],
            ["Antibiotics", "Worse", "Better"],
            ["Treatment", "Oral azole", "Benzoyl peroxide and retinoid"],
          ],
        },
      ],
      remember: [
        "Tinea versicolor is a yeast, not a tinea.",
        "Spaghetti and meatballs: hyphae plus yeast clusters.",
        "PV scales, vitiligo is chalk-white, leprosy is numb.",
        "Fluconazole 300 mg, two doses, one week apart.",
        "No scale after treatment means cured, even if still pale.",
        "Acne that itches without comedones is Malassezia folliculitis.",
        "Oral terbinafine fails; topical terbinafine works.",
      ],
    },
  },
};

export default revision;
