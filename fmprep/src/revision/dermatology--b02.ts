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
};

export default revision;
