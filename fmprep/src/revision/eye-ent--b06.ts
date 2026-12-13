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
  "eye-ent-childhood-vision-squint": {
    checked: "2026-10",
    updated: [
      "AAO Amblyopia PPP (2022): spectacles first, 2-hour patching for moderate, dichoptic therapy an option.",
      "AAO Esotropia and Exotropia PPP (2023): observation for controlled intermittent exotropia; imaging for atypical acute esotropia.",
      "FDA clearance of dichoptic digital therapy: Luminopia (2021) and CureSight (2024).",
      "WHO SPECS 2030 (2024): push for school vision screening and spectacle coverage.",
    ],
    master: {
      heading: "Squint, amblyopia and childhood vision screening - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definitions", "Strabismus = misaligned visual axes (tropia manifest, phoria latent); amblyopia = 2-line BCVA loss from abnormal early input"],
        ["Burden", "Amblyopia 1-4%, strabismus 2-4% of children; commonest monocular visual loss in the young"],
        ["Critical period", "Birth to 7-8 years; deprivation in first 6-8 weeks is the most damaging"],
        ["Amblyopia types", "Strabismic, anisometropic, isoametropic, deprivation, meridional"],
        ["Squint types", "Concomitant (same angle all gazes) versus paralytic (varies, diplopia, secondary greater than primary)"],
        ["Bedside tests", "Red reflex, Hirschberg (1 mm = 7 degrees), cover-uncover, alternate cover, stereopsis"],
        ["Investigations", "Cycloplegic refraction, dilated fundus, photoscreening; MRI if paralytic or atypical"],
        ["Amblyopia treatment", "Remove obstruction; glasses 16-18 weeks; patch 2 h moderate, 6 h severe; weekend atropine"],
        ["Squint treatment", "Glasses for accommodative ET; surgery 6-24 months for infantile ET; vergence therapy for CI"],
        ["Screening", "Red reflex every infant visit; photoscreen 1-3 years; acuity 3-5 years; RBSK and school screening"],
        ["Referral thresholds", "Worse than 6/15 at 3, 6/12 at 4, 6/9.5 at 5 years or 2-line difference"],
        ["Red flags", "Leukocoria, constant squint, squint after 4 months, acute palsy with dilated pupil"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with a suspected squint in the OPD",
        steps: [
          { label: "History: onset, constancy, family history, prematurity", detail: "Photographs help; ask about head posture" },
          { label: "Red reflex (Bruckner) test", detail: "White or asymmetric reflex: urgent referral", tone: "warn" },
          { label: "Hirschberg corneal reflex", detail: "Symmetrical with broad nasal bridge: pseudosquint", tone: "decision" },
          { label: "Cover-uncover and alternate cover test", detail: "Tropia versus phoria; direction of deviation" },
          { label: "Movements in nine gazes", detail: "Limited with diplopia: paralytic, consider imaging", tone: "decision" },
          { label: "Age-appropriate visual acuity", detail: "2-line difference suggests amblyopia" },
          { label: "Refer for cycloplegic refraction and fundus", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Amblyopia treatment ladder (PEDIG)",
        steps: [
          { label: "Remove any obstruction", detail: "Unilateral cataract by about 6 weeks; bilateral by 8-10 weeks", tone: "warn" },
          { label: "Full-time spectacles", detail: "Full cycloplegic correction for 16-18 weeks" },
          { label: "Patch the better eye", detail: "2 h/day moderate (6/12-6/24); 6 h/day severe (6/30-6/120)" },
          { label: "Or atropine 1% penalisation", detail: "1 drop in better eye on 2 weekend days" },
          { label: "Binocular dichoptic therapy option", detail: "Games or video with different image to each eye", tone: "decision" },
          { label: "Wean and follow up for 1 year", detail: "About a quarter regress", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Concomitant versus paralytic squint",
        columns: ["Feature", "Concomitant", "Paralytic"],
        rows: [
          ["Onset", "Childhood", "Any age, often acute"],
          ["Diplopia", "Absent", "Present"],
          ["Movements", "Full", "Limited"],
          ["Deviation", "Same in all gazes", "Varies; secondary greater than primary"],
          ["Head posture", "Absent", "Present"],
          ["Amblyopia", "Common", "Rare"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Strabismus**: the two visual axes are not aligned.",
            "**Tropia** is manifest; **phoria** is latent and held by fusion.",
            "**Amblyopia**: reduced best-corrected vision from abnormal input in early childhood.",
            "Amblyopia affects **1-4%** of children and is usually symptomless.",
            "Children **never outgrow** a true squint.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Amblyogenic: **squint, anisometropia**, high refractive error, deprivation.",
            "Risk groups: **prematurity**, family history, Down syndrome, cerebral palsy.",
            "**Accommodative esotropia**: uncorrected hypermetropia of about +2 to +6 D.",
            "Poor vision in one eye can cause **sensory squint**: think retinoblastoma.",
            "Adult acute squint: **III, IV or VI nerve palsy**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Eyes compete for neurons in the **visual cortex** during the critical period.",
            "The blurred or deviating eye is **suppressed**, so its connections are lost.",
            "**Critical period** runs from birth to about 7-8 years.",
            "Accommodation drives convergence, so hypermetropia causes **esotropia**.",
            "**Hering's law**: secondary deviation exceeds primary in paralytic squint.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Direction: **eso, exo, hyper, hypo** and cyclo.",
            "**Concomitant**: same angle in all gazes; **paralytic**: angle varies.",
            "Amblyopia types: **strabismic, anisometropic, isoametropic, deprivation, meridional**.",
            "PEDIG severity: **moderate** 6/12-6/24; **severe** 6/30-6/120.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Red reflex** (Bruckner) test: white or unequal reflex needs urgent referral.",
            "**Hirschberg**: 1 mm is 7 degrees; pupil margin 15; limbus 45.",
            "**Cover-uncover**: watch the uncovered eye; movement means tropia.",
            "**Uncover test**: watch the covered eye; refixation means phoria.",
            "**Pseudosquint**: symmetrical reflexes with a broad nasal bridge.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Cycloplegic refraction** with cyclopentolate 1% or atropine 1% ointment.",
            "**Dilated fundus** in every squinting child.",
            "**Photoscreening** detects risk factors from 1 to 3 years.",
            "**MRI** for acquired paralytic or atypical acute squint.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Remove obstruction early: **cataract surgery** by 6-10 weeks.",
            "**Full-time glasses** for 16-18 weeks before patching.",
            "**Patch the better eye** 2 hours daily for moderate amblyopia.",
            "Severe amblyopia: **6 hours** daily patching.",
            "**Atropine 1%** in the better eye on weekends works as well.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Infantile esotropia**: surgery between 6 and 24 months.",
            "**Accommodative esotropia**: full hypermetropic glasses; bifocals for high AC/A.",
            "**Convergence insufficiency**: office-based vergence therapy.",
            "Surgery aligns eyes; it **does not treat amblyopia**.",
            "Wean slowly; about a **quarter regress** after stopping.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Leukocoria**: retinoblastoma until proven otherwise.",
            "Constant squint or any squint **after 4 months**.",
            "Acute III palsy with **dilated pupil**: aneurysm, emergency imaging.",
            "Untreated amblyopia is **permanent** and stereopsis is lost.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Red reflex at **birth and every infant visit**.",
            "Acuity screen at **3-5 years**; refer worse than 6/15, 6/12, 6/9.5 by age.",
            "**RBSK** screens 0-18 years; NPCBVI gives free school spectacles.",
            "Review on treatment every **6-12 weeks**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and treatments",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cyclopentolate 1%", "1 drop twice, 5-10 min apart, topical", "Single use; refract at 30-45 min", "Psychosis, tachycardia in infants"],
            ["Atropine 1% ointment", "Twice daily for 3 days, topical", "Before refraction", "Fever, flushing, dry mouth"],
            ["Atropine 1% drops", "1 drop better eye on weekends", "Months; review 6-12 weekly", "Photophobia, reverse amblyopia"],
            ["Patching", "2 h/day moderate; 6 h/day severe", "Until plateau, then wean", "Skin irritation, poor compliance"],
            ["Botulinum toxin A", "Into rectus muscle by injection", "Weeks to months", "Transient ptosis"],
          ],
        },
        {
          heading: "Screening and referral by age",
          columns: ["Age", "Test", "Refer if"],
          rows: [
            ["0-12 months", "Red reflex, fixation", "Abnormal reflex or constant squint"],
            ["1-3 years", "Photoscreener", "Risk factor found"],
            ["3-4 years", "LEA/HOTV", "Worse than 6/15"],
            ["4-5 years", "LEA/HOTV", "Worse than 6/12"],
            ["5 years and over", "Snellen", "Worse than 6/9.5 or 2-line difference"],
          ],
        },
        {
          heading: "Bedside squint tests",
          columns: ["Test", "Finding", "Meaning"],
          rows: [
            ["Hirschberg", "Reflex off centre", "Squint; 1 mm = 7 degrees"],
            ["Cover-uncover", "Uncovered eye moves", "Tropia"],
            ["Uncover", "Covered eye refixates", "Phoria"],
            ["Alternate cover", "Movement each switch", "Total deviation"],
            ["Bruckner", "White or unequal reflex", "Cataract, retinoblastoma, squint"],
          ],
        },
      ],
      remember: [
        "Never say the child will grow out of it.",
        "Hirschberg: 7 per millimetre, 15 at pupil, 45 at limbus.",
        "Cover test watches the other eye; uncover test watches the covered eye.",
        "Glasses first, then patch: 2 hours moderate, 6 hours severe.",
        "Weekend atropine equals patching for moderate amblyopia.",
        "White reflex plus squint: retinoblastoma until proven otherwise.",
        "Surgery for looks and binocularity; patching for vision.",
      ],
    },
  },
  "eye-ent-ocular-chemical-injury": {
    checked: "2026-10",
    updated: [
      "AAO BCSC (2024-2025): immediate irrigation to neutral pH outweighs the choice of fluid; Diphoterine must not delay water.",
      "Early amniotic membrane in week 1 now standard for moderate-severe burns (AAO BCSC 2024).",
      "SLET long-term outcomes from India (LVPEI 2023): preferred low-cost limbal transplant for unilateral LSCD.",
      "BETT and Ocular Trauma Score remain the standard for documentation (IGATES 2023 Indian trauma data).",
    ],
    master: {
      heading: "Ocular chemical injury and eye emergencies - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acid or alkali damage to ocular surface and deeper structures; a true emergency"],
        ["Burden", "11-22% of ocular trauma; alkali twice as common; lime/chuna common in India"],
        ["Pathogenesis", "Alkali saponifies and penetrates; acid coagulates; limbal ischaemia kills stem cells"],
        ["Phases", "Immediate, acute 0-7 d, early repair 7-21 d (melt), late repair after 21 d"],
        ["Grading", "Roper-Hall I-IV (limbal ischaemia); Dua I-VI (clock hours and conjunctiva %)"],
        ["First aid", "Irrigate first with any clean water; then saline 1-2 L to pH 7.0-7.5; double-evert"],
        ["Mild burn", "Antibiotic drops, cycloplegic, lubricants, review next day"],
        ["Severe burn", "Steroid 1-2 hourly for 7-10 days, ascorbate, citrate, doxycycline, IOP control, AMT"],
        ["Late surgery", "SLET, CLAU, cultivated grafts, keratoplasty, keratoprosthesis"],
        ["Open globe", "Shield, NPO, antibiotics, tetanus, CT (no MRI), repair within 24 h"],
        ["Other emergencies", "Retrobulbar haemorrhage: canthotomy in 90-120 min; hyphaema: head up, no NSAIDs"],
        ["Complications", "LSCD, symblepharon, melt, glaucoma, cataract, endophthalmitis, sympathetic ophthalmia"],
        ["Prevention", "Goggles, safe storage, chuna away from children, Diwali safety"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Immediate management of a chemical eye injury",
        steps: [
          { label: "Irrigate at once with any clean water", detail: "Do not wait for history or special fluid", tone: "warn" },
          { label: "Topical anaesthetic, lid speculum", detail: "Proparacaine 0.5%" },
          { label: "Irrigate 1-2 L saline or Ringer lactate", detail: "20-30 minutes, sweep fornices" },
          { label: "Check pH in lower fornix", detail: "Target 7.0-7.5; recheck 5-10 min later", tone: "decision" },
          { label: "Double-evert lids, remove particles", detail: "Lime and cement in superior fornix" },
          { label: "Visual acuity, fluorescein, grade, IOP", detail: "Roper-Hall or Dua" },
          { label: "Refer to ophthalmologist", detail: "Same day if haze, ischaemia or reduced vision", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder by severity",
        steps: [
          { label: "Grade I: antibiotic, cycloplegic, lubricants", detail: "Moxifloxacin 0.5% QID; homatropine 2% TDS" },
          { label: "Grade II: add topical steroid and ascorbate", detail: "Prednisolone 1% 1-2 hourly 7-10 days; vitamin C 500 mg QID" },
          { label: "Grade III: admit; citrate, doxycycline, IOP control", detail: "Doxycycline 100 mg BD; acetazolamide 250 mg QID", tone: "decision" },
          { label: "Grade IV: amniotic membrane in week 1", detail: "Taper steroid after day 10-14 to avoid melt", tone: "warn" },
          { label: "Late: limbal stem cell transplant", detail: "SLET, CLAU, keratoplasty, keratoprosthesis" },
        ],
      },
      {
        kind: "branch",
        heading: "BETT classification of mechanical eye injury",
        root: "Mechanical globe injury",
        arms: [
          { label: "Closed globe", steps: ["Contusion (blunt, no wound)", "Lamellar laceration (partial thickness)"] },
          {
            label: "Open globe - rupture",
            tone: "warn",
            steps: ["Blunt object, inside-out", "At limbus or behind recti insertions"],
          },
          {
            label: "Open globe - laceration",
            tone: "warn",
            steps: ["Penetrating: entry wound only", "Perforating: entry and exit", "Intraocular foreign body"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Chemical injury is a **true eye emergency**; minutes decide the outcome.",
            "**Alkali** injuries are about twice as common as acid.",
            "**Lime (chuna)** and cement are the commonest agents in India.",
            "Young working men and **children** with chuna packets are most affected.",
            "**Irrigate first**, take the history later.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Alkali **saponifies** membranes and enters the anterior chamber within minutes.",
            "Acid **coagulates** proteins, forming a barrier; hydrofluoric acid is the exception.",
            "**Limbal ischaemia** means stem cell loss and poor healing.",
            "Neutrophil collagenases cause **corneal melt** in weeks 2-3.",
            "Phases: immediate, acute, **early repair**, late repair.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Roper-Hall I**: epithelium only, no ischaemia, good.",
            "**Roper-Hall II**: hazy cornea, iris visible, under one-third ischaemia, good.",
            "**Roper-Hall III**: iris obscured, one-third to half ischaemia, guarded.",
            "**Roper-Hall IV**: opaque cornea, over half ischaemia, poor.",
            "**Dua** grades I-VI use clock hours of limbus and conjunctival percentage.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Severe **pain, watering, blepharospasm** and blurred vision.",
            "A **white, blanched limbus** is a bad sign.",
            "**Double-evert** the upper lid to find lime particles.",
            "Open globe: **peaked pupil**, soft eye, uveal prolapse, positive Seidel.",
            "Retrobulbar bleed: **tense proptosis**, RAPD, IOP over 40.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**pH strip** in the lower fornix before and after irrigation.",
            "**Fluorescein** maps the epithelial defect.",
            "**Thin-cut CT** for open globe and foreign body.",
            "**No MRI** if a metallic foreign body is possible.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Irrigate with **any clean water** at the scene.",
            "In casualty: anaesthetic drop, speculum, **1-2 litres** saline or Ringer lactate.",
            "Continue until **pH 7.0-7.5**; recheck after 5-10 minutes.",
            "**Never neutralise** an acid with alkali or vice versa.",
            "Mild burns: **antibiotic, cycloplegic**, lubricants, review next day.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Prednisolone 1%** 1-2 hourly for 7-10 days, then taper.",
            "**Vitamin C** topical and oral; citrate drops; **doxycycline** 100 mg BD.",
            "IOP control with **acetazolamide** and timolol.",
            "**Amniotic membrane** in the first week for moderate-severe burns.",
            "Late: **SLET**, CLAU, keratoplasty or keratoprosthesis.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Open globe: **rigid shield**, no pad, no drops, nil by mouth.",
            "Give **tetanus** cover and systemic antibiotic; repair within 24 hours.",
            "Retrobulbar haemorrhage: **lateral canthotomy** within 90-120 minutes, before CT.",
            "Hyphaema: **head up** 30-45 degrees, shield, no aspirin or NSAIDs.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Limbal stem cell deficiency**, symblepharon, dry eye and scarring.",
            "**Corneal melt** and perforation in weeks 2-3.",
            "**Secondary glaucoma**, cataract and phthisis after alkali burns.",
            "Open globe: **endophthalmitis** 2-7%; sympathetic ophthalmia 0.1-0.3%.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AAO BCSC 2024**: irrigation to neutral pH matters more than the fluid.",
            "**Early amniotic membrane** is standard for moderate-severe burns.",
            "**SLET** from India is the preferred low-cost limbal transplant.",
            "**Ocular Trauma Score** and BETT remain the standard for documentation.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in chemical and traumatic eye emergencies",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Proparacaine 0.5%", "1-2 drops topical", "Before irrigation only", "Never dispense to take home"],
            ["Moxifloxacin 0.5%", "1 drop 4 times daily, topical", "Until epithelium heals", "Local irritation"],
            ["Homatropine 2%", "1 drop 2-3 times daily, topical", "Days to weeks", "Near blur; avoid phenylephrine"],
            ["Prednisolone acetate 1%", "1 drop 1-2 hourly, topical", "7-10 days, then taper", "Melt if continued; raised IOP"],
            ["Vitamin C", "500 mg orally 4 times daily; 10% drops 2-hourly", "Until healed", "Renal stones"],
            ["Doxycycline", "100 mg orally twice daily", "2-6 weeks", "Not in pregnancy or under 8"],
            ["Acetazolamide", "250 mg orally 4 times daily", "While IOP high", "Paraesthesia, hypokalaemia"],
          ],
        },
        {
          heading: "Roper-Hall grading",
          columns: ["Grade", "Cornea", "Limbal ischaemia", "Prognosis"],
          rows: [
            ["I", "Epithelial damage", "None", "Good"],
            ["II", "Hazy, iris visible", "Under one-third", "Good"],
            ["III", "Iris details obscured", "One-third to half", "Guarded"],
            ["IV", "Opaque", "Over half", "Poor"],
          ],
        },
        {
          heading: "Alkali versus acid",
          columns: ["Feature", "Alkali", "Acid"],
          rows: [
            ["Examples", "Lime, cement, ammonia, NaOH", "Battery acid, HCl, hydrofluoric"],
            ["Mechanism", "Saponification", "Protein coagulation"],
            ["Penetration", "Rapid and deep", "Limited (except HF)"],
            ["Severity", "Worse", "Usually milder"],
          ],
        },
      ],
      remember: [
        "Chemical in the eye: water first, questions later.",
        "Alkali goes deep, acid stops itself.",
        "White eye after a burn is a bad eye.",
        "pH 7.0-7.5, and check again in 5-10 minutes.",
        "Open globe: shield, starve, antibiotics, tetanus, no MRI.",
        "Steroid helps in week 1, melts the cornea after week 2.",
        "Retrobulbar bleed: cut the canthus before the CT.",
        "SLET: India's gift to limbal stem cell deficiency.",
      ],
    },
  },
};

export default revision;
