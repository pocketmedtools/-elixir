import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-pterygium-pinguecula": {
    checked: "2026-10",
    updated: [
      "TFOS Lifestyle Workshop environment report 2023: UV, heat, dust and climate as drivers; UV-blocking eyewear and hats for prevention",
      "TFOS DEWS III 2025: pterygium and pinguecula as tear-film destabilisers; treat co-existing dry eye",
      "Cochrane 2016 reviews remain current: conjunctival autograft beats amniotic membrane; fibrin glue beats sutures",
      "AAO BCSC Cornea 2024-25: excise significant pterygium before cataract biometry; histology for atypical lesions",
      "MoHFW 2023: Health and Wellness Centres renamed Ayushman Arogya Mandir with expanded eye care package",
      "OSSN: topical 5-fluorouracil 1% and interferon alfa-2b accepted as primary therapy for selected lesions (LVPEI series 2020-2024)",
    ],
    master: {
      heading: "Master revision table - Pterygium, pinguecula and ocular surface disorders",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Pterygium**: triangular fibrovascular growth of degenerated conjunctiva crossing onto cornea, interpalpebral, 90% nasal. **Pinguecula**: yellow elastotic nodule at limbus, never crosses."],
        ["Burden", "Global prevalence about **12%** (Rezvan 2018); pterygium belt 37 degrees N-S; rural India about 10-13% (CIEMS, rural Andhra studies)."],
        ["Causes", "**UV-B**, outdoor work, male, over 40, rural, dust and wind, no sunglasses. Pseudopterygium: burn, injury, ulcer."],
        ["Pathophysiology", "UV hits limbal stem cells (**p53**), focal LSCD; **Coroneo effect** focuses light nasally; **MMP-2/9** dissolve Bowman's; elastotic degeneration; **with-the-rule astigmatism**."],
        ["Classification", "Progressive vs regressive; **Tan T1 atrophic, T2 intermediate, T3 fleshy**; Grade 1 under 2 mm, 2 = 2-4 mm, 3 over 4 mm; primary vs recurrent; typical vs atypical."],
        ["Clinical features", "Cosmesis, irritation, redness, blur, diplopia on abduction. Signs: cap, head, neck, body; **Stocker line** (iron), **Fuchs islets**, dellen."],
        ["Differential", "Pseudopterygium (**probe passes**), pinguecula, **OSSN** (gelatinous, leukoplakic, feeder vessels, HIV), melanoma, limbal dermoid, phlyctenule, Bitot spot."],
        ["Investigations", "Slit lamp, refraction, keratometry/topography, AS-OCT, histopathology of all excised tissue, HIV test in OSSN."],
        ["OPD treatment", "UV400 sunglasses, hat, **CMC 0.5% QID-6 times**; inflamed: **fluorometholone 0.1% QID 1-2 weeks** or ketorolac 0.5%; no long-term steroid."],
        ["Surgery indications", "Visual axis threat, astigmatism, progression, motility restriction, suspected neoplasia, intractable symptoms, cosmesis, before cataract/refractive surgery."],
        ["Surgery", "Bare sclera **24-89%** recurrence (obsolete); **CAG 5-15%**; **fibrin glue halves** recurrence; amniotic membrane higher; MMC 0.02% 1-2 min for recurrent; SLET (LVPEI)."],
        ["Special groups", "Under 40 and T3 recur most; pregnancy - defer, no MMC/5-FU; cataract - excise first then biometry; HIV - treat as OSSN; Bitot spots - vitamin A days 1, 2, 14."],
        ["Follow-up", "Observe 6-12 monthly with mm measurement; post-op day 1, week 1, months 1, 3, 6, 12; IOP while on steroids."],
        ["Latest updates", "TFOS Lifestyle 2023, TFOS DEWS III 2025, Cochrane 2016 still current, AAO BCSC 2024-25, Ayushman Arogya Mandir 2023."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Lesion at the limbus - OPD work-up",
        caption: "Atypical features override everything: biopsy before calling it pterygium.",
        steps: [
          { label: "Atypical features?", detail: "Gelatinous, leukoplakic, feeder vessels, temporal-only, rapid growth, young or HIV: refer urgently as OSSN", tone: "warn" },
          { label: "Pigmented or nodular?", detail: "Suspect naevus, PAM or melanoma: refer", tone: "warn" },
          { label: "Does it cross the limbus?", detail: "No: pinguecula. Yes: pterygium or pseudopterygium", tone: "decision" },
          { label: "Probe test and history", detail: "Probe passes, any meridian, past injury: pseudopterygium", tone: "decision" },
          { label: "Measure extent and vision", detail: "Grade by mm onto cornea; refraction, keratometry" },
          { label: "Small and stable: observe", detail: "UV400 sunglasses, lubricants, review 6-12 monthly", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for pterygium",
        caption: "Each step up adds to sun protection, which continues for life.",
        steps: [
          { label: "Sun protection and lubricants", detail: "UV400 sunglasses, hat; CMC 0.5% 4-6 times a day", tone: "good" },
          { label: "Short anti-inflammatory course if inflamed", detail: "Fluorometholone 0.1% QID 1-2 weeks or ketorolac 0.5%" },
          { label: "Excision with conjunctival autograft", detail: "Fibrin glue preferred; recurrence about 5-15%", tone: "decision" },
          { label: "Add intraoperative mitomycin C", detail: "0.02% for 1-2 minutes in fleshy or recurrent disease" },
          { label: "Conjunctival-limbal autograft or SLET", detail: "Recurrent disease with limbal stem cell deficiency; cornea specialist", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Pterygium vs pseudopterygium vs pinguecula",
        columns: ["Feature", "True pterygium", "Pseudopterygium", "Pinguecula"],
        rows: [
          ["Cause", "UV, degenerative", "Injury, burn, ulcer", "UV, degenerative"],
          ["Site", "3 or 9 o'clock, nasal", "Any meridian", "Limbus, interpalpebral"],
          ["Crosses limbus", "Yes", "Yes", "Never"],
          ["Probe under neck", "Cannot pass", "Passes", "Not applicable"],
          ["Course", "Progressive or regressive", "Stationary", "Stationary; may inflame"],
          ["Treatment", "Observe or excise with CAG", "Treat cause; excise if needed", "Lubricants, sunglasses"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pterygium** is a fibrovascular wing of degenerated conjunctiva growing onto the cornea, usually nasal.",
            "**Pinguecula** is a yellow elastotic nodule at the limbus that never crosses onto the cornea.",
            "Global prevalence of pterygium is about **12%**; rural India about 10-13%.",
            "Commonest in the **pterygium belt**, 37 degrees north to 37 degrees south.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**UV-B exposure** is the main cause, dose-dependent with years outdoors.",
            "Farmers, fishermen, drivers and construction workers are at **highest risk**.",
            "Male sex, age over 40, dust, wind and **no sunglasses** add risk.",
            "**Pseudopterygium** follows chemical burn, injury or corneal ulcer.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "UV causes **p53 mutation** in limbal stem cells: a focal limbal stem cell deficiency.",
            "**Coroneo effect**: temporal light is focused onto the nasal limbus, explaining nasal site.",
            "**MMPs** dissolve Bowman's layer so the head advances into cornea.",
            "Horizontal flattening gives **with-the-rule astigmatism**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Progressive** is fleshy with Fuchs islets; **regressive** is thin with a Stocker line.",
            "**Tan grading**: T1 atrophic, T2 intermediate, T3 fleshy; T3 recurs most.",
            "**Extent**: Grade 1 under 2 mm, Grade 2 2-4 mm, Grade 3 over 4 mm onto cornea.",
            "**Atypical** lesions are OSSN until histology proves otherwise.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Most come for **cosmesis** or irritation, redness and watering.",
            "Blur comes from **astigmatism** or visual axis involvement.",
            "**Diplopia on abduction** means restriction from a large or recurrent lesion.",
            "Signs: cap, head, neck, body, **Stocker line**, Fuchs islets, dellen.",
            "**Pingueculitis** is an acutely inflamed pinguecula mimicking episcleritis.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Pseudopterygium**: any meridian, past injury, a probe passes under the neck.",
            "**OSSN**: gelatinous or leukoplakic, feeder vessels, often temporal, think HIV.",
            "**Limbal dermoid**: congenital inferotemporal dome, Goldenhar association.",
            "**Bitot spots**: foamy temporal plaques of vitamin A deficiency.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**UV400 sunglasses** and a hat for every patient, before and after surgery.",
            "**Lubricants** such as CMC 0.5% four to six times a day.",
            "Inflamed lesion: **fluorometholone 0.1%** four times a day for 1-2 weeks only.",
            "Never give **long-term steroid-antibiotic drops**; they cause glaucoma and cataract.",
            "Subconjunctival haemorrhage: **check BP**, reassure, clears in 1-3 weeks.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Operate for **visual axis threat**, astigmatism, progression, restriction or suspected neoplasia.",
            "**Bare sclera** excision recurs in 24-89% and is obsolete.",
            "**Conjunctival autograft** is standard; fibrin glue halves recurrence versus sutures.",
            "**Mitomycin C 0.02%** for 1-2 minutes helps recurrent disease; watch for scleral melt.",
            "Recurrent disease with stem cell loss: **limbal autograft or SLET**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: defer surgery; avoid mitomycin C and 5-fluorouracil.",
            "**Cataract**: excise significant pterygium first, then repeat biometry after keratometry settles.",
            "**HIV-positive** patient with a limbal mass: biopsy as OSSN.",
            "**Bitot spots**: vitamin A on day 1, day 2 and day 14 by age dose.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Urgent referral** for atypical, pigmented or rapidly growing lesions.",
            "Observe stable lesions with **mm measurement** every 6-12 months.",
            "After surgery check graft, **IOP** and recurrence for 12 months.",
            "Most recurrences appear in the **first 6-12 months**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Carboxymethylcellulose 0.5%", "1 drop 4-6 times a day, topical", "As needed", "Preservative toxicity if used very often"],
            ["Fluorometholone 0.1%", "1 drop four times a day, topical", "1-2 weeks", "Raised IOP, cataract, infection"],
            ["Ketorolac 0.5%", "1 drop three to four times a day, topical", "1-2 weeks", "Stinging; corneal melt if prolonged"],
            ["Moxifloxacin 0.5% (post-op)", "1 drop four times a day, topical", "1 week", "Local irritation"],
            ["Prednisolone acetate 1% (post-op)", "1 drop four times a day, topical", "Taper over 4-6 weeks", "Steroid response; check IOP"],
            ["Mitomycin C 0.02%", "Intraoperative sponge", "1-2 minutes once", "Scleral melt, necrosis; avoid in pregnancy"],
            ["5-fluorouracil 1% (OSSN)", "1 drop four times a day, topical", "1 week on, 3 weeks off", "Pain, epitheliopathy"],
          ],
        },
        {
          heading: "Grading of pterygium",
          columns: ["System", "Grade", "Feature", "Meaning"],
          rows: [
            ["Tan", "T1", "Episcleral vessels clearly visible", "Atrophic, low recurrence"],
            ["Tan", "T2", "Vessels partly hidden", "Intermediate"],
            ["Tan", "T3", "Vessels fully hidden", "Fleshy, highest recurrence"],
            ["Extent", "Grade 1", "Under 2 mm onto cornea", "Observe"],
            ["Extent", "Grade 2", "2-4 mm", "Consider surgery"],
            ["Extent", "Grade 3", "Over 4 mm, visual axis", "Operate"],
          ],
        },
        {
          heading: "Limbal lesion differential",
          columns: ["Lesion", "Clue", "Next step"],
          rows: [
            ["Pterygium", "Nasal wing onto cornea", "Observe or CAG"],
            ["Pinguecula", "Yellow nodule, stays at limbus", "Lubricants"],
            ["Pseudopterygium", "Probe passes, past injury", "Treat cause"],
            ["OSSN", "Gelatinous, leukoplakic, feeder vessels", "Biopsy, cryotherapy or topical chemo"],
            ["Melanoma / PAM", "Pigmented, growing", "Urgent referral"],
            ["Bitot spot", "Foamy temporal plaque, night blindness", "Vitamin A"],
          ],
        },
      ],
      remember: [
        "**Pterygium crosses, pinguecula pauses** at the limbus.",
        "**Probe passes = pseudo.**",
        "**Stocker = stationary; Fuchs = forward** (progressive).",
        "**Coroneo** explains the nasal side.",
        "Pterygium gives **with-the-rule** astigmatism.",
        "**Bare sclera is bad sclera**; glue the graft.",
        "**Atypical = biopsy**: think OSSN in the young and HIV-positive.",
        "Excise pterygium **before cataract biometry**.",
      ],
    },
  },
};

export default revision;
