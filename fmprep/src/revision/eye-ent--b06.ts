import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-dry-eye": {
    checked: "2026-10",
    updated: [
      "TFOS DEWS III (2025): dry eye defined as a symptomatic disease; signs without symptoms are preclinical.",
      "TFOS Lifestyle Workshop (2023): digital environment report on screen use and ocular surface.",
      "Cochrane review (2023): blue-light filtering spectacles do not reduce digital eye strain.",
      "AAO Dry Eye Syndrome PPP (2023) and Blepharitis PPP (2023): stepwise care, lid hygiene first.",
      "FDA approvals 2023-2025: perfluorohexyloctane, cyclosporine 0.1%, lotilaner 0.25% for Demodex, acoltremon.",
    ],
    master: {
      heading: "Dry eye disease and computer vision syndrome - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Multifactorial symptomatic ocular surface disease with loss of tear homeostasis (DEWS II 2017, DEWS III 2025)"],
        ["Epidemiology", "5-50% globally; about 32% of Indian eye OPD (Titiyal 2018); CVS in 50-90% of screen users"],
        ["Classification", "Aqueous-deficient (Sjogren, non-Sjogren) versus evaporative (MGD commonest); most are hybrid"],
        ["Pathophysiology", "Hyperosmolarity, IL-1/TNF/MMP-9, goblet cell loss, instability - vicious circle"],
        ["Symptoms", "Grit, burning, fluctuating blur, paradoxical watering, worse late in the day"],
        ["Signs", "Low meniscus, short TBUT, inferior punctate staining, filaments, capped meibomian glands"],
        ["Tests", "TBUT under 10 s; Schirmer I 5 mm/5 min or less; osmolarity 308 or more; OSDI 13 or more"],
        ["Step 1", "Education, environment, drug review, CMC 0.5% 4-6 times daily, warm compresses"],
        ["Step 2", "Preservative-free tears, plugs, cyclosporine 0.05% BD, loteprednol pulse, doxycycline"],
        ["Steps 3-4", "Oral pilocarpine, autologous serum, scleral lens, amniotic membrane, tarsorrhaphy"],
        ["CVS", "Reduced blinking; 20-20-20 rule; screen 50-70 cm below eye level; correct refraction"],
        ["Refer", "Reduced vision, ulcer, melt, severe pain, Sjogren features, failed step 1"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing dry eye in the OPD",
        steps: [
          { label: "Symptoms: grit, burning, fluctuating blur", detail: "OSDI 13 or more or DEQ-5 6 or more" },
          { label: "Exclude itch, discharge, reduced vision", detail: "Itch = allergy; reduced vision = refer", tone: "decision" },
          { label: "TBUT with fluorescein", detail: "Under 10 s = unstable tear film" },
          { label: "Staining pattern", detail: "Inferior punctate erosions; lissamine for conjunctiva" },
          { label: "Schirmer I", detail: "5 mm/5 min or less = aqueous deficiency", tone: "decision" },
          { label: "Low Schirmer plus dry mouth: Sjogren work-up", detail: "Anti-SSA/Ro, ACR/EULAR 2016", tone: "warn" },
          { label: "Short TBUT, normal Schirmer: evaporative (MGD)", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepwise management (DEWS II/III)",
        steps: [
          { label: "Step 1: education, environment, drug review", detail: "Artificial tears 4-6 times daily; warm compresses BD; 20-20-20" },
          { label: "Step 2: preservative-free tears, punctal plugs", detail: "Cyclosporine 0.05% BD; loteprednol 0.5% QID 2-4 weeks; doxycycline 40-100 mg" },
          { label: "Step 3: oral secretagogues, serum, lenses", detail: "Pilocarpine 5 mg QID; autologous serum 20%; scleral lens", tone: "decision" },
          { label: "Step 4: surgery", detail: "Amniotic membrane, tarsorrhaphy, salivary gland transplant", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Aqueous-deficient versus evaporative dry eye",
        columns: ["Feature", "Aqueous-deficient", "Evaporative"],
        rows: [
          ["Main cause", "Sjogren, age, drugs", "Meibomian gland dysfunction"],
          ["Schirmer", "Low (5 mm or less)", "Normal"],
          ["TBUT", "Short", "Short"],
          ["Tear meniscus", "Low", "Normal, frothy"],
          ["Lids", "Usually normal", "Capped glands, telangiectasia"],
          ["Key treatment", "Tears, plugs, cyclosporine", "Warm compresses, lid hygiene, doxycycline"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Dry eye is a **symptomatic** ocular surface disease with loss of tear-film balance.",
            "Core drivers: **instability, hyperosmolarity, inflammation** and nerve abnormality.",
            "Affects **5-50%** of adults; about a third of Indian eye OPD patients.",
            "**Computer vision syndrome** affects 50-90% of regular screen users.",
            "It is **controlled, not cured**; treatment is long-term and stepwise.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Age over 50, **female sex**, Asian ethnicity, screens and contact lenses.",
            "**Drugs**: antihistamines, antidepressants, isotretinoin, beta-blockers, preserved glaucoma drops.",
            "**Systemic**: Sjogren, rheumatoid arthritis, GVHD, diabetes, thyroid eye disease.",
            "**Vitamin A deficiency** causes xerophthalmia in malnourished children.",
            "Screens cut the blink rate to **5-7 per minute**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Tear film has **lipid, muco-aqueous** and glycocalyx layers.",
            "**Hyperosmolarity** releases IL-1, TNF-alpha and MMP-9.",
            "Goblet cells die, the film breaks up faster, osmolarity rises: the **vicious circle**.",
            "**MGD** thins the lipid layer and is the commonest cause.",
            "Irritated surface triggers **reflex watering**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Aqueous-deficient**: Sjogren and non-Sjogren.",
            "**Evaporative**: intrinsic (MGD, lid aperture, blink) and extrinsic (vitamin A, drops, lenses).",
            "Most patients have a **hybrid** of both types.",
            "CVS symptoms: asthenopic, surface, visual and **musculoskeletal**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Grittiness, burning**, fluctuating blur that clears with blinking.",
            "Worse late in the day, with screens, fans and air-conditioning.",
            "Ask about **dry mouth** and joint pain for Sjogren.",
            "Signs: short TBUT, **inferior punctate staining**, low meniscus, filaments.",
            "MGD: capped gland openings and **frothy tears**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**TBUT** under 10 seconds is abnormal.",
            "**Schirmer I**: 5 minutes, 15 mm or more normal, 5 mm or less abnormal.",
            "Osmolarity **308 mOsm/L** or more; MMP-9 40 ng/mL or more.",
            "OSDI score **13 or more** confirms symptoms.",
            "Sjogren: **anti-SSA/Ro**, ACR/EULAR 2016 score 4 or more.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Educate**, adjust environment, and stop drying drugs where possible.",
            "**CMC 0.5%** or hyaluronate 4-6 times daily; gel at night.",
            "**Preservative-free** tears if more than 4-6 drops a day.",
            "**Warm compresses** 5-10 minutes twice daily with lid cleaning.",
            "CVS: **20-20-20 rule**, screen 50-70 cm, below eye level, refraction.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Cyclosporine 0.05%** twice daily; judge after about 3 months.",
            "**Loteprednol** pulse for 2-4 weeks with IOP check.",
            "**Doxycycline** 40-100 mg daily for 6-12 weeks for MGD.",
            "**Punctal plugs** for aqueous deficiency once inflammation is settled.",
            "Severe: oral **pilocarpine**, autologous serum, scleral lens, amniotic membrane.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Reduced vision**, corneal ulcer or severe pain needs same-day referral.",
            "**Corneal melt** in rheumatoid arthritis or Sjogren is an emergency.",
            "**Keratomalacia**: vitamin A 200,000 IU on days 1, 2 and 14.",
            "Sjogren carries a **lymphoma risk**; watch persistent parotid swelling.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**TFOS DEWS III 2025**: dry eye must be symptomatic; signs alone are preclinical.",
            "**Cochrane 2023**: blue-light spectacles do not help digital eye strain.",
            "New drugs: **perfluorohexyloctane**, lotilaner for Demodex, acoltremon (FDA 2023-2025).",
            "**AAO PPP 2023**: treat dry eye before cataract or refractive surgery.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for dry eye",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Carboxymethylcellulose 0.5%", "1 drop 4-6 times daily, topical", "Long term", "Preserved forms toxic if over 4-6 a day"],
            ["Sodium hyaluronate 0.1-0.3%", "1 drop 4-6 times daily, topical", "Long term", "Well tolerated"],
            ["Cyclosporine 0.05%", "1 drop twice daily, topical", "Judge at 3 months; long term", "Burning on instillation"],
            ["Loteprednol 0.5%", "1 drop 4 times daily, topical", "2-4 weeks", "Raised IOP, cataract"],
            ["Doxycycline", "40-100 mg orally daily", "6-12 weeks", "Avoid in pregnancy and under 8"],
            ["Pilocarpine", "5 mg orally 4 times daily", "Long term (Sjogren)", "Sweating; avoid in asthma"],
          ],
        },
        {
          heading: "Dry eye tests and cut-offs",
          columns: ["Test", "Abnormal", "Meaning"],
          rows: [
            ["TBUT", "Under 10 s", "Unstable tear film"],
            ["Schirmer I", "5 mm/5 min or less", "Aqueous deficiency"],
            ["Osmolarity", "308 mOsm/L or more", "Hyperosmolar tears"],
            ["OSDI", "13 or more", "Symptomatic dry eye"],
            ["Ocular Staining Score", "5 or more", "Sjogren criterion"],
          ],
        },
        {
          heading: "Dry eye versus look-alikes",
          columns: ["Condition", "Key clue", "Discriminator"],
          rows: [
            ["Dry eye", "Grit, burning", "Short TBUT, low Schirmer"],
            ["Allergic conjunctivitis", "Itch", "Papillae, atopy"],
            ["Blepharitis / MGD", "Crusting", "Lid-margin signs"],
            ["Exposure keratopathy", "Lagophthalmos", "Inferior-third staining"],
            ["CVS from refraction", "Strain with screens", "Abnormal refraction"],
          ],
        },
      ],
      remember: [
        "Watery eye can be a dry eye: reflex tearing.",
        "Schirmer: Whatman 41, 5 minutes, 5 mm or less is abnormal.",
        "TBUT: ten is the line.",
        "MGD is the commonest cause: heat the lids first.",
        "Over 4-6 drops a day: go preservative-free.",
        "20-20-20 for screens; blue-light lenses do not help.",
        "Cyclosporine needs about 3 months before judging.",
      ],
    },
  },
};

export default revision;
