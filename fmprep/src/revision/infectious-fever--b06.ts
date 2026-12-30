import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "infectious-fever-sti-syndromic": {
    checked: "2026-10",
    updated: [
      "WHO 2024 STI treatment recommendations: ceftriaxone 1 g IM for gonorrhoea, doxycycline 7 days preferred for chlamydia.",
      "WHO 2021 symptomatic STI guideline: speculum and point-of-care tests added to syndromic vaginal discharge management.",
      "CDC 2021: ceftriaxone 500 mg, metronidazole 7 days for trichomonas in women, metronidazole in all PID regimens.",
      "CDC 2024: doxycycline 200 mg post-exposure prophylaxis for MSM and transgender women with a recent bacterial STI.",
    ],
    master: {
      heading: "Master revision table - STI syndromic management",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Syndromic management** treats by syndrome on the **first visit** with a flow chart covering all common causes; **aetiological** confirms the organism (Gram stain, NAAT, serology)."],
        ["Burden", "**374 million curable STIs/year** (WHO); about **6% of Indian adults** have STI/RTI; HSV-2 is the commonest GUD; STIs raise HIV risk 2-4 fold."],
        ["Programme", "**Suraksha Clinics (DSRCs)** under **NACP Phase V (2021-2026)**; free colour-coded kits; EVTHS target; ICTC linkage."],
        ["Kits 1-4", "**Grey** urethral/cervicitis (azithro 1 g + cefixime 800 mg); **Green** vaginitis (secnidazole 2 g + fluconazole 150 mg); **White** non-herpetic GUD (BPG 2.4 MU + azithro 1 g); **Blue** same if penicillin allergy (doxy 15 days + azithro)."],
        ["Kits 5-7", "**Red** herpes (acyclovir 400 mg TDS 7 days); **Yellow** PID (cefixime + metronidazole + doxycycline 14 days); **Black** bubo (doxy 21 days + azithro 1 g)."],
        ["Urethral discharge", "Gonorrhoea (2-5 days, purulent, GNID) and chlamydia (7-21 days, mucoid); Gram stain **2+ PMN/OIF**; NAAT on first-void urine."],
        ["Vaginal discharge", "BV (pH over 4.5, whiff, clue cells, **Amsel 3 of 4**), trichomonas (frothy, strawberry cervix), candida (curdy, normal pH); only trichomonas needs partner treatment."],
        ["Genital ulcer", "Painless: syphilis, LGV, donovanosis; painful: herpes, chancroid; groove sign LGV; Donovan bodies; HSV PCR."],
        ["Aetiological drugs", "Ceftriaxone 1 g IM (WHO 2024) / 500 mg (CDC); **doxycycline 100 mg BD 7 days** chlamydia; metronidazole 500 mg BD 7 days; acyclovir; BPG 2.4 MU IM."],
        ["Partner management", "Partners in last **60 days** (3 months for primary syphilis); epidemiological treatment; abstain 7 days; retest 3 months."],
        ["Special groups", "Pregnancy: no doxycycline, azithromycin for chlamydia, penicillin only for syphilis; child STI: **POCSO**; MSM: test all sites, PrEP."],
        ["Red flags", "Scrotal pain (torsion), ectopic, tubo-ovarian abscess, DGI, herpes with retention, ophthalmia neonatorum."],
        ["Latest", "WHO 2024 ceftriaxone 1 g; doxycycline over azithromycin; CDC 2024 doxy-PEP; rising ceftriaxone resistance."],
        ["Exam lines", "4 Cs; aspirate, never incise, a bubo; offer HIV and syphilis test to every STI patient."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Genital ulcer disease - syndromic flow",
        steps: [
          { label: "Genital sore or ulcer", detail: "Sexual history (5 Ps), examine ulcer and nodes", tone: "neutral" },
          { label: "Vesicles or recurrent painful lesions?", detail: "Yes - herpes; No - non-herpetic", tone: "decision" },
          { label: "Herpetic - Kit 5 (Red)", detail: "Acyclovir 400 mg TDS x 7 days" },
          { label: "Non-herpetic - Kit 3 (White)", detail: "BPG 2.4 MU IM + azithromycin 1 g" },
          { label: "Penicillin allergy, not pregnant - Kit 4 (Blue)", detail: "Doxycycline 100 mg BD x 15 days + azithromycin 1 g", tone: "warn" },
          { label: "4 Cs, HIV and syphilis test, partner card", detail: "Abstain 7 days after both treated" },
          { label: "Review at 7 days", detail: "Healed - discharge; not healed - biopsy, HSV PCR, refer DSRC", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Urethral discharge in men",
        steps: [
          { label: "Discharge or dysuria", detail: "Milk urethra if no visible discharge", tone: "neutral" },
          { label: "Microscope available?", detail: "Gram stain: 2+ PMN per oil-immersion field = urethritis", tone: "decision" },
          { label: "Treat gonorrhoea and chlamydia - Kit 1 (Grey)", detail: "Azithromycin 1 g + cefixime 800 mg (or ceftriaxone 1 g IM + doxycycline 7 days)" },
          { label: "Partner treatment and 4 Cs", detail: "Partners in last 60 days" },
          { label: "Persistent at 7 days", detail: "Reinfection? Culture/NAAT; treat M. genitalium and trichomonas", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "BV vs trichomoniasis vs candidiasis",
        columns: ["Feature", "Bacterial vaginosis", "Trichomoniasis", "Candidiasis"],
        rows: [
          ["Discharge", "Thin grey, fishy", "Frothy yellow-green", "Thick curdy white"],
          ["pH", "Over 4.5", "Over 4.5", "4.0-4.5"],
          ["Microscopy", "Clue cells", "Motile trichomonads", "Pseudohyphae on KOH"],
          ["Treatment", "Metronidazole 7 days", "Metronidazole 7 days", "Fluconazole 150 mg once"],
          ["Partner", "No", "Yes", "No"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Syndromic management** treats an STI by its syndrome at the **first visit**, without waiting for tests.",
            "**Aetiological diagnosis** identifies the organism with Gram stain, NAAT or serology.",
            "About **374 million curable STIs** occur yearly; about **6% of Indian adults** have an STI/RTI.",
            "**HSV-2** is now the commonest cause of genital ulcer in India.",
            "Services run through **Suraksha Clinics (DSRCs)** under **NACP Phase V**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Urethral discharge**: gonorrhoea and chlamydia, then Mycoplasma genitalium and trichomonas.",
            "**Vaginal discharge**: mostly bacterial vaginosis and candida; trichomonas is the STI cause.",
            "**Genital ulcer**: herpes, syphilis, chancroid, LGV, donovanosis.",
            "Risks: age 15-24, new or multiple partners, sex work, MSM, alcohol, previous STI, HIV.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Kit 1 Grey**: urethral discharge or cervicitis - azithromycin 1 g plus cefixime 800 mg.",
            "**Kit 2 Green**: vaginitis - secnidazole 2 g plus fluconazole 150 mg.",
            "**Kit 3 White**: non-herpetic ulcer - benzathine penicillin 2.4 MU IM plus azithromycin 1 g.",
            "**Kit 4 Blue**: ulcer with penicillin allergy - doxycycline 15 days plus azithromycin.",
            "**Kit 5 Red** herpes; **Kit 6 Yellow** PID; **Kit 7 Black** inguinal bubo.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Take a **5 Ps** sexual history: partners, practices, protection, past STIs, pregnancy.",
            "Gonorrhoea gives **purulent discharge** in 2-5 days; chlamydia a mucoid discharge or none.",
            "**Painful ulcers**: herpes and chancroid; **painless**: syphilis, LGV, donovanosis.",
            "**Groove sign** means LGV; a beefy-red bleeding ulcer means donovanosis.",
            "Cervical motion tenderness with lower abdominal pain means **PID**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Gram stain: **2 or more pus cells** per oil field confirms urethritis.",
            "**NAAT** on urine or vaginal swab is the best test for gonorrhoea and chlamydia.",
            "BV by **Amsel criteria**: 3 of discharge, pH over 4.5, whiff, clue cells.",
            "Offer every STI patient **HIV and syphilis** testing.",
            "Use **HSV PCR** for ulcers; Tzanck smear is insensitive.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Gonorrhoea: **ceftriaxone 1 g IM** (WHO 2024); NACO kit uses cefixime 800 mg orally.",
            "Chlamydia: **doxycycline 100 mg BD for 7 days**; azithromycin 1 g in pregnancy.",
            "Trichomonas and BV: **metronidazole 500 mg BD for 7 days**.",
            "Herpes first episode: **acyclovir 400 mg TDS** for 7-10 days.",
            "Early syphilis: **benzathine penicillin 2.4 MU IM** once.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Follow the **4 Cs**: compliance, counselling, condoms, contact tracing.",
            "Treat **partners from the last 60 days** for the same syndrome.",
            "Abstain until **7 days after both partners** finish treatment.",
            "Persistent urethritis: suspect **reinfection or M. genitalium**; culture before retreating.",
            "**Aspirate a bubo**; never incise it.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: **no doxycycline**; syphilis only with penicillin.",
            "Screen all pregnant women for **HIV and syphilis** at the first visit.",
            "STI in a prepubertal child is **abuse**; report under POCSO.",
            "MSM: test urethra, rectum and throat; offer **PrEP** and hepatitis B vaccine.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "PID causes **tubal infertility**, ectopic pregnancy and chronic pelvic pain.",
            "Acute scrotal pain in a young man is **torsion** until proven otherwise.",
            "Fever, arthritis and pustules suggest **disseminated gonococcal infection**.",
            "Neonatal purulent conjunctivitis is **ophthalmia neonatorum**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2024**: ceftriaxone 1 g IM for gonorrhoea; doxycycline preferred for chlamydia.",
            "**CDC 2021**: ceftriaxone 500 mg; metronidazole added to all PID regimens.",
            "**CDC 2024**: doxy-PEP 200 mg within 72 hours for high-risk MSM.",
            "Ceftriaxone-resistant gonorrhoea is rising in Asia; culture every treatment failure.",
          ],
        },
      ],
      tables: [
        {
          heading: "STI drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ceftriaxone", "1 g IM (WHO) / 500 mg IM (CDC)", "Single dose", "Beta-lactam allergy; resistance rising"],
            ["Cefixime", "800 mg oral (400 mg in 2014 kit)", "Single dose", "Weaker for throat gonorrhoea"],
            ["Doxycycline", "100 mg oral BD", "7 days (chlamydia), 21 days (LGV)", "Not in pregnancy or under 8 years"],
            ["Azithromycin", "1 g oral", "Single dose", "GI upset, QT prolongation"],
            ["Metronidazole", "500 mg oral BD", "7 days", "No alcohol; metallic taste"],
            ["Acyclovir", "400 mg oral TDS", "7-10 days", "Reduce in CKD"],
            ["Benzathine penicillin G", "2.4 MU deep IM", "Single dose (early syphilis)", "Anaphylaxis; never IV; Jarisch-Herxheimer"],
          ],
        },
        {
          heading: "NACO kits",
          columns: ["Kit", "Colour", "Syndrome"],
          rows: [
            ["1", "Grey", "Urethral discharge, cervicitis, anorectal discharge"],
            ["2", "Green", "Vaginitis"],
            ["3", "White", "Non-herpetic genital ulcer"],
            ["4", "Blue", "Non-herpetic ulcer with penicillin allergy"],
            ["5", "Red", "Herpetic genital ulcer"],
            ["6", "Yellow", "Lower abdominal pain (PID)"],
            ["7", "Black", "Inguinal bubo"],
          ],
        },
        {
          heading: "Genital ulcer differential",
          columns: ["Disease", "Ulcer", "Pain", "Nodes"],
          rows: [
            ["Syphilis", "Single, indurated, clean", "Painless", "Bilateral rubbery"],
            ["Herpes", "Multiple vesicles, erosions", "Painful", "Bilateral tender"],
            ["Chancroid", "Multiple, soft, ragged", "Painful", "Unilateral suppurative bubo"],
            ["LGV", "Transient, small", "Painless", "Bubo with groove sign"],
            ["Donovanosis", "Beefy red, bleeds", "Painless", "Pseudobubo"],
          ],
        },
      ],
      remember: [
        "Kit colours 1-7: **Grey, Green, White, Blue, Red, Yellow, Black** - 'Good Girls Wear Blue, Red, Yellow, Black'.",
        "**4 Cs**: compliance, counselling, condoms, contact tracing.",
        "Painful ulcers: **herpes and chancroid**; the rest are painless.",
        "Partners are treated for **trichomonas, not BV or candida**.",
        "**2+ PMN per oil field** confirms urethritis.",
        "Never incise a bubo; aspirate through healthy skin.",
        "Every STI patient gets an **HIV and syphilis test**.",
      ],
    },
  },
  "infectious-fever-syphilis-detail": {
    checked: "2026-10",
    updated: [
      "WHO 2024 syphilis treatment: BPG first line; procaine penicillin, ceftriaxone or doxycycline during shortages; early latent under 2 years.",
      "CDC 2021: ocular and otic syphilis treated as neurosyphilis; azithromycin dropped as an alternative.",
      "CDC 2024: BPG shortage guidance and doxy-PEP for high-risk MSM and transgender women.",
      "WHO 2024 global progress report: rising adult and congenital syphilis; dual HIV/syphilis ANC testing.",
    ],
    master: {
      heading: "Master revision table - Syphilis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Chronic systemic infection by **Treponema pallidum**, sexual and vertical, staged primary-secondary-latent-tertiary; neurosyphilis at any stage."],
        ["Burden", "About **8 million new adult cases in 2022** (WHO); high in key populations; India screens all ANC women (EVTHS)."],
        ["Pathology", "**Obliterative endarteritis** with plasma cells; early dissemination; vasa vasorum aortitis; reagin against cardiolipin."],
        ["Stages", "Primary 9-90 days (chancre); secondary 4-10 weeks later (palm-sole rash, condylomata lata); early latent under 1 y (CDC) / 2 y (WHO); late latent; tertiary (gumma, CVS, neuro)."],
        ["Key signs", "Indurated painless chancre; epitrochlear nodes; **Argyll Robertson pupil**; tabes (Romberg, Charcot joint); AR murmur right sternal edge."],
        ["Serology", "VDRL/RPR quantitative, **fourfold change significant**, falls with cure; TPHA/TPPA lifelong; prozone - dilute; BFP - SLE, APS, pregnancy, leprosy."],
        ["CSF", "Indications: neuro/ocular/otic signs, tertiary, failure; WBC over 5, CSF-VDRL specific, CSF FTA-ABS sensitive."],
        ["Treatment early", "**BPG 2.4 MU IM once**; allergy: doxycycline 100 mg BD 14 days."],
        ["Treatment late", "**BPG 2.4 MU IM weekly x 3**; allergy: doxycycline 28 days."],
        ["Neurosyphilis", "**Aqueous penicillin G 3-4 MU IV 4-hourly (18-24 MU/day) x 10-14 days**; alternative procaine + probenecid; ceftriaxone 2 g IV."],
        ["J-H reaction", "Fever, rigors within 2-8 h, settles in 24 h; 90% of secondary; paracetamol; not allergy; watch for preterm labour."],
        ["Pregnancy and congenital", "Penicillin only - **desensitise** if allergic; early congenital: snuffles, Wimberger, Parrot pseudoparalysis; late: **Hutchinson triad**; infant aqueous penicillin 50,000 U/kg x 10 days."],
        ["Follow-up", "RPR 6 and 12 months (early), 6-12-24 months (latent); fourfold rise = failure/reinfection; HIV test; partners."],
        ["Exam lines", "VDRL+ TPHA- = BFP; never BPG IV; BPG does not treat neurosyphilis; aortitis hits ascending aorta."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Serology work-up of suspected syphilis",
        steps: [
          { label: "Clinical suspicion or screening (ANC, STI clinic)", detail: "Chancre: dark-field or PCR first", tone: "neutral" },
          { label: "Non-treponemal test (RPR/VDRL) with titre", detail: "Dilute serum if secondary or pregnant (prozone)", tone: "decision" },
          { label: "Confirm with treponemal test (TPHA/TPPA)", detail: "Both reactive - syphilis; RPR+ TPHA- - false positive" },
          { label: "Stage clinically", detail: "Early (under 1-2 y), late latent, tertiary" },
          { label: "Neuro, ocular or otic signs?", detail: "Yes - lumbar puncture; CSF WBC over 5, CSF-VDRL", tone: "warn" },
          { label: "Treat, test HIV, notify partners", detail: "Repeat RPR at 6 and 12 months", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment by stage",
        steps: [
          { label: "Primary, secondary, early latent", detail: "BPG 2.4 MU IM single dose" },
          { label: "Late latent, unknown duration, tertiary non-neuro", detail: "BPG 2.4 MU IM weekly x 3" },
          { label: "Penicillin allergy, not pregnant", detail: "Doxycycline 100 mg BD 14 days (early) or 28 days (late)", tone: "decision" },
          { label: "Neurosyphilis, ocular, otic", detail: "Aqueous penicillin G 18-24 MU/day IV x 10-14 days", tone: "warn" },
          { label: "Pregnant and allergic", detail: "Desensitise, then BPG - no substitute", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Non-treponemal vs treponemal tests",
        columns: ["Feature", "VDRL / RPR", "TPHA / TPPA / EIA"],
        rows: [
          ["Antigen", "Cardiolipin-lecithin-cholesterol", "T. pallidum antigens"],
          ["Result", "Quantitative titre", "Qualitative"],
          ["After cure", "Falls, may become negative", "Stays positive in about 85%"],
          ["Use", "Activity, monitoring, reinfection", "Confirmation"],
          ["Pitfalls", "Prozone, biological false positive", "Cannot tell past from active"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Syphilis** is a systemic infection by **Treponema pallidum**, spread sexually and to the fetus.",
            "About **8 million** new adult cases occurred worldwide in 2022.",
            "Penicillin resistance has **never** been seen in T. pallidum.",
            "Syphilis raises **HIV** risk; every syphilis patient gets an HIV test.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Primary**: painless indurated chancre 9-90 days after exposure.",
            "**Secondary**: palm-sole rash, condylomata lata, mucous patches, alopecia, nodes.",
            "**Early latent** is under 1 year (CDC) or 2 years (WHO); later is late latent.",
            "**Tertiary**: gumma, aortitis, general paresis, tabes dorsalis.",
            "**Neurosyphilis**, ocular and otic disease can occur at any stage.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Basic lesion is **obliterative endarteritis** with plasma cells.",
            "Spread through blood occurs within hours of infection.",
            "Aortitis damages the **vasa vasorum** of the ascending aorta.",
            "Reagin antibodies target **cardiolipin**, explaining false positives.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Secondary syphilis is the **great imitator**: rash, fever, sore throat, hair loss.",
            "**Argyll Robertson pupil** accommodates but does not react to light.",
            "**Tabes**: lightning pains, sensory ataxia, Romberg positive, Charcot joints.",
            "General paresis is a **reversible dementia** worth testing for.",
            "Aortitis gives aortic regurgitation and ostial angina decades later.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**VDRL/RPR**: quantitative, tracks activity; only a **fourfold change** matters.",
            "**TPHA/TPPA**: confirms infection and stays positive for life.",
            "**Prozone**: very high antibody gives false-negative VDRL; dilute the serum.",
            "VDRL positive, TPHA negative means **biological false positive**.",
            "CSF: WBC over 5, **CSF-VDRL** specific, CSF FTA-ABS sensitive.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Early syphilis: **benzathine penicillin 2.4 MU IM** once.",
            "Late latent: **benzathine penicillin 2.4 MU IM weekly** for 3 weeks.",
            "Allergy, not pregnant: **doxycycline 100 mg BD** for 14 or 28 days.",
            "Observe 30 minutes with adrenaline ready; **never inject IV**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Neurosyphilis: **aqueous penicillin G 3-4 MU IV 4-hourly** for 10-14 days.",
            "Alternative: procaine penicillin IM plus probenecid for 10-14 days.",
            "**Jarisch-Herxheimer**: fever and rigors in hours; paracetamol; continue treatment.",
            "J-H in late pregnancy may cause contractions; monitor but do not delay.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: **penicillin only**; desensitise if allergic.",
            "Early congenital: snuffles, bullous rash, **Wimberger sign**, Parrot pseudoparalysis.",
            "Late congenital: **Hutchinson triad** of teeth, keratitis and deafness.",
            "Infant: aqueous penicillin **50,000 U/kg IV** for 10 days.",
            "HIV: same drugs, closer serology follow-up, lower threshold for CSF.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Repeat RPR at **6 and 12 months** after early syphilis.",
            "Latent syphilis: repeat at 6, 12 and 24 months.",
            "A **fourfold rise** means failure or reinfection: HIV test, CSF, retreat.",
            "**Serofast**: low stable titre after adequate treatment; do not keep retreating.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2024**: alternatives during BPG shortage; save BPG for pregnancy.",
            "**CDC 2021**: ocular and otic syphilis treated as neurosyphilis.",
            "Azithromycin is no longer advised because of **macrolide resistance**.",
            "**CDC 2024**: doxy-PEP lowers syphilis in high-risk MSM.",
          ],
        },
      ],
      tables: [
        {
          heading: "Syphilis drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Benzathine penicillin G", "2.4 MU deep IM", "Once (early); weekly x 3 (late)", "Anaphylaxis, J-H reaction, never IV"],
            ["Aqueous penicillin G", "3-4 MU IV 4-hourly", "10-14 days", "Neurosyphilis only; admission"],
            ["Procaine penicillin + probenecid", "2.4 MU IM daily + 500 mg QID", "10-14 days", "Hoigne reaction"],
            ["Doxycycline", "100 mg oral BD", "14 days early; 28 days late", "Not in pregnancy or under 8 years"],
            ["Ceftriaxone", "1-2 g IM/IV daily", "10-14 days", "Alternative; less evidence"],
          ],
        },
        {
          heading: "Serology interpretation",
          columns: ["VDRL/RPR", "TPHA", "Meaning"],
          rows: [
            ["Reactive", "Reactive", "Active or recently treated syphilis"],
            ["Reactive (low titre)", "Non-reactive", "Biological false positive"],
            ["Non-reactive", "Reactive", "Past treated, very early, late, or prozone"],
            ["Non-reactive", "Non-reactive", "No syphilis or incubating"],
          ],
        },
        {
          heading: "Early vs late congenital syphilis",
          columns: ["Feature", "Early (under 2 years)", "Late (over 2 years)"],
          rows: [
            ["Skin and mucosa", "Snuffles, bullous palm-sole rash", "Rhagades, saddle nose"],
            ["Bone", "Osteochondritis, Wimberger sign, Parrot pseudoparalysis", "Sabre shins, frontal bossing"],
            ["Teeth, eye, ear", "Not yet", "Hutchinson teeth, interstitial keratitis, VIII nerve deafness"],
            ["Viscera", "Hepatosplenomegaly, jaundice, anaemia", "Clutton joints"],
          ],
        },
      ],
      remember: [
        "Early **once**, late **thrice**, neuro **IV for 10-14 days**.",
        "VDRL for **activity**; TPHA for **identity**.",
        "Only a **fourfold** titre change is real.",
        "Prozone: **dilute** the serum.",
        "J-H reaction is **not allergy** - keep treating.",
        "Hutchinson triad: **teeth, eyes, ears**.",
        "Argyll Robertson: **accommodates, does not react**.",
      ],
    },
  },
  "infectious-fever-vaccine-preventable-adult": {
    checked: "2026-10",
    updated: [
      "ACIP October 2024: pneumococcal vaccination from age 50; PCV21 added beside PCV20 and PCV15 plus PPSV23.",
      "ACIP 2024-2025: single RSV dose at 75+, 60-74 at risk, extended in 2025 to 50-59 at risk.",
      "WHO/ACIP 2024: switch to trivalent influenza vaccine (B/Yamagata removed).",
      "WHO 2022 HPV position paper: single-dose option for 9-20 years; India national single-dose HPV campaign for girls aged 14 from 28 February 2026.",
      "ACIP 2022: universal hepatitis B for adults 19-59; RZV for immunocompromised adults 19+.",
    ],
    master: {
      heading: "Master revision table - Adult vaccination",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Planned vaccination of people **19+** by age, risk condition, occupation, pregnancy and travel, complementing UIP."],
        ["Burden", "Influenza 290,000-650,000 deaths/year; cervical cancer **1.24 lakh cases/year in India**; HBsAg about 0.95% (older texts 2-4%); zoster 1 in 3; adult coverage in India in single digits."],
        ["Immunology", "Live vs inactivated; **polysaccharide = no memory**, conjugate = T-cell memory and herd effect; **AS01B** adjuvant beats immunosenescence."],
        ["Td/Tdap", "Tdap once then Td every 10 years; 3-dose primary if unvaccinated; Tdap 27-36 weeks each pregnancy; UIP Td since 2018."],
        ["Influenza", "Yearly; trivalent from 2024; pre-monsoon Southern Hemisphere vaccine in most of India; high-dose/adjuvanted at 65+."],
        ["Pneumococcal", "From **50** (ACIP 2024): **PCV20 or PCV21 once**, or PCV15/PCV13 then PPSV23 after 1 year (8 weeks high risk)."],
        ["Hepatitis B", "20 microgram IM deltoid **0, 1, 6 months**; dialysis 40 microgram 0, 1, 2, 6; anti-HBs **10 or more** = protected."],
        ["Zoster", "**RZV 2 doses 2-6 months apart** at 50+ (19+ immunocompromised); give after past zoster."],
        ["HPV", "9-14 y 1-2 doses; 15-26 y 3 doses; 27-45 shared decision; Cervavac in India."],
        ["Live vaccines", "MMR, varicella, yellow fever, Ty21a, live hepatitis A - avoid in pregnancy and severe immunosuppression; two live vaccines same day or 4 weeks apart."],
        ["Wound tetanus", "Clean: Td if last 10+ y; dirty: Td if last 5+ y; TIG 250 IU if under 3 doses/unknown with dirty wound."],
        ["Special groups", "Pregnancy Td/Tdap + influenza; CKD double-dose HBV; asplenia MenACWY + MenB; immunosuppressed - live 4 weeks before."],
        ["Safety", "Observe 15 min; egg allergy not a contraindication; report AEFI; deltoid not buttock."],
        ["Latest", "ACIP 2024 pneumococcal at 50 and PCV21; RSV 50-59 at risk (2025); trivalent influenza; HPV single dose."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Adult vaccination assessment at every visit",
        steps: [
          { label: "Age, records, previous doses", detail: "UIP card, adult doses, past chickenpox/zoster", tone: "neutral" },
          { label: "Risk conditions and pregnancy?", detail: "Diabetes, CKD, COPD, asplenia, HIV, steroids", tone: "decision" },
          { label: "Severe immunosuppression or pregnancy", detail: "No live vaccines; inactivated are safe", tone: "warn" },
          { label: "Core set", detail: "Td/Tdap, influenza, pneumococcal, hepatitis B, RZV, HPV by age" },
          { label: "Occupation and travel", detail: "HCW: HBV + anti-HBs, MMR, varicella; travel clinic" },
          { label: "Give, observe 15 min, record, book next dose", detail: "U-WIN record; AEFI reporting", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Pneumococcal vaccination in adults (ACIP 2024)",
        root: "Adult 50+ or at-risk 19-49, no prior pneumococcal vaccine",
        arms: [
          { label: "PCV20 or PCV21 available", tone: "good", steps: ["Single dose", "Series complete"] },
          { label: "PCV15 available", steps: ["PCV15 now", "PPSV23 after 1 year", "8 weeks if immunocompromised or CSF leak"] },
          { label: "Only PCV13 and PPSV23 (Indian practice)", tone: "decision", steps: ["PCV13 first", "PPSV23 after 8 weeks (high risk) or 1 year"] },
          { label: "Received PPSV23 only", tone: "warn", steps: ["Give PCV20/PCV21 at least 1 year later"] },
        ],
      },
      {
        kind: "compare",
        heading: "Polysaccharide vs conjugate vaccines",
        columns: ["Feature", "Polysaccharide (PPSV23, ViPS)", "Conjugate (PCV, TCV)"],
        rows: [
          ["T-cell help", "No", "Yes"],
          ["Memory and booster", "No; hyporesponsiveness", "Yes"],
          ["Carriage and herd effect", "No", "Yes"],
          ["Works under 2 years", "No", "Yes"],
          ["Order in adults", "Second", "First"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Adult immunisation** protects people 19+ by age, illness, pregnancy, job and travel.",
            "India has about **1.24 lakh cervical cancer cases** a year, almost all from HPV.",
            "Hepatitis B carriage in India is about **0.95%** (older texts 2-4%).",
            "Adult vaccine coverage in India is very low; the doctor's advice drives uptake.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Live vaccines** give strong immunity but harm the fetus and immunosuppressed.",
            "**Polysaccharide vaccines** give no memory and cause hyporesponsiveness.",
            "**Conjugate vaccines** recruit T cells, giving memory and herd immunity.",
            "The **AS01B adjuvant** makes RZV work in the elderly.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Live: **MMR, varicella, yellow fever, Ty21a, live hepatitis A**.",
            "Inactivated or subunit: influenza, hepatitis B, HPV, RZV, rabies.",
            "Two live vaccines: **same day or 4 weeks apart**.",
            "Inactivated vaccines can be given at any interval.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Check **anti-HBs** 1-2 months after the series in HCWs and dialysis patients.",
            "Anti-HBs **10 mIU/mL or more** means protected.",
            "Non-responder: repeat a full series, then test HBsAg if still negative.",
            "No serology is needed for influenza, pneumococcal, RZV or HPV.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Td/Tdap**: Tdap once, then a booster every 10 years.",
            "**Influenza**: yearly, before the monsoon in most of India.",
            "**Pneumococcal** from 50: PCV20 or PCV21 once, or PCV15 then PPSV23.",
            "**Hepatitis B**: 20 microgram at 0, 1 and 6 months in the deltoid.",
            "**RZV**: two doses 2-6 months apart from age 50.",
            "**HPV**: catch-up to 26 years; 27-45 by shared decision.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: **Td/Tdap and inactivated influenza**; no live vaccines.",
            "Dialysis: hepatitis B **40 microgram** at 0, 1, 2, 6 months.",
            "Asplenia: pneumococcal, **MenACWY and MenB**, Hib, 2 weeks before splenectomy.",
            "Immunosuppressed: live vaccines **4 weeks before** starting therapy.",
            "HIV: MMR and varicella only if **CD4 200 or more**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Dirty wound: Td if last dose **5+ years** ago; TIG if under 3 doses.",
            "Needle-stick in unvaccinated HCW: **HBIG plus vaccine** within 24 hours.",
            "Anaphylaxis: **adrenaline 0.5 mg IM**; observe 15 minutes after every vaccine.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Local pain and fever after RZV are common and short-lived.",
            "GBS after influenza vaccine is about **1-2 per million** doses.",
            "**Egg allergy** is not a contraindication to influenza vaccine.",
            "Report serious events as **AEFI**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACIP 2024**: pneumococcal vaccination from 50; PCV21 added.",
            "**ACIP 2025**: RSV vaccine for 50-59 at increased risk.",
            "**2024**: influenza vaccines became trivalent.",
            "**WHO 2022**: single-dose HPV option up to 20 years.",
          ],
        },
      ],
      tables: [
        {
          heading: "Adult vaccine drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Td / Tdap", "0.5 mL IM", "Every 10 years; Tdap each pregnancy", "Local pain; Arthus if too frequent"],
            ["Influenza (inactivated)", "0.5 mL IM", "Yearly", "Low fever; GBS precaution"],
            ["PCV20 / PCV21", "0.5 mL IM", "Single dose", "Local pain"],
            ["PPSV23", "0.5 mL IM", "Once, after conjugate", "Local reaction; never before PCV"],
            ["Hepatitis B", "20 microgram IM deltoid", "0, 1, 6 months", "Never gluteal; yeast allergy"],
            ["RZV (Shingrix)", "0.5 mL IM", "2 doses, 2-6 months apart", "Myalgia, fever for 1-3 days"],
            ["HPV", "0.5 mL IM", "3 doses from age 15", "Syncope; avoid in pregnancy"],
            ["MMR", "0.5 mL SC", "1-2 doses", "Live: not in pregnancy or low CD4"],
          ],
        },
        {
          heading: "Tetanus prophylaxis",
          columns: ["Doses received", "Clean minor wound", "Dirty or major wound"],
          rows: [
            ["Under 3 or unknown", "Td (start series)", "Td plus TIG 250 IU"],
            ["3+, last under 5 years", "Nothing", "Nothing"],
            ["3+, last 5-10 years", "Nothing", "Td"],
            ["3+, last 10+ years", "Td", "Td"],
          ],
        },
        {
          heading: "Vaccines by group",
          columns: ["Group", "Give", "Avoid"],
          rows: [
            ["Pregnancy", "Td/Tdap, influenza", "Live vaccines, HPV"],
            ["Elderly", "Influenza, pneumococcal, RZV, RSV 75+", "Yellow fever caution at 60+"],
            ["Diabetes / CKD", "HBV, influenza, pneumococcal, RZV", "None"],
            ["Asplenia", "Pneumococcal, MenACWY, MenB, Hib", "None"],
            ["HCW", "HBV, influenza, MMR, varicella, Tdap", "None"],
          ],
        },
      ],
      remember: [
        "**Conjugate first**, polysaccharide second.",
        "Anti-HBs **10 or more** = protected.",
        "Two live vaccines: **same day or 4 weeks** apart.",
        "Deltoid, **never buttock**, for hepatitis B and rabies.",
        "Live list: **MMR, VZV, YF, Ty21a, live hep A**.",
        "**Egg allergy** does not stop influenza vaccine.",
        "Dirty wound: booster if last dose **5+ years** ago.",
      ],
    },
  },
  "infectious-fever-travel-medicine": {
    checked: "2026-10",
    updated: [
      "IHR amendments adopted at WHA77 (June 2024), in force September 2025: new pandemic emergency category.",
      "WMS 2024 altitude guideline: acetazolamide 125 mg BD for prevention; dexamethasone alternative.",
      "CDC Yellow Book 2024: tafenoquine prophylaxis, 2-dose rabies PrEP, updated malaria maps.",
      "WHO SAGE 2023: TAK-003 dengue vaccine for 6-16 years in high-transmission settings (not licensed in India).",
      "Saudi MoH 2025 Hajj rules: MenACWY at least 10 days before arrival; influenza and COVID-19 recommended.",
    ],
    master: {
      heading: "Master revision table - Travel medicine and the returning traveller",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Pre-travel risk assessment leading to vaccines, chemoprophylaxis and advice, plus the approach to post-travel illness; **fever after travel = malaria until proven otherwise**."],
        ["Burden", "22-64% of travellers fall ill, 8% seek care; GeoSentinel: **malaria (Africa), dengue (SE Asia), enteric (South Asia)**; VFR travellers at highest risk; about 1.75 lakh Indian Hajj pilgrims."],
        ["Risk assessment", "Destination, season, duration, activities (fresh water, trekking, animals, sex), host (pregnancy, immunosuppression, G6PD); consult 4-8 weeks before."],
        ["Vaccines", "Routine (Td, MMR, influenza); **required** - yellow fever, MenACWY (Hajj), polio; recommended - hepatitis A, TCV, rabies PrEP (day 0, 7), JE, cholera."],
        ["Yellow fever", "17D live single dose; **certificate valid for life from day 10**; India quarantines arrivals without it up to 6 days; contraindicated under 6 months, thymus disease, CD4 under 200; precaution 60+."],
        ["Hajj", "**MenACWY at least 10 days before arrival** (conjugate valid 5 years); influenza; heat stroke and respiratory infection advice."],
        ["Malaria prophylaxis", "**ABCD**; atovaquone-proguanil daily (7 days after); doxycycline 100 mg daily (4 weeks after); mefloquine 250 mg weekly (pregnancy, long stay); NCVBDC: doxycycline up to 6 weeks, mefloquine longer."],
        ["Other advice", "Traveller's diarrhoea: ORS, loperamide, **azithromycin** for severe; altitude: acetazolamide 125 mg BD; DVT: walk, stockings; jet lag: melatonin."],
        ["Returning traveller history", "Itinerary and dates, incubation: under 10 days (dengue, rickettsia), 10-21 (malaria, typhoid), over 21 (vivax, TB, hepatitis, schistosomiasis, VL); VHF risk within 21 days."],
        ["Investigations", "**Smear + RDT x 3 over 12-24 h**; CBC (eosinophilia), blood cultures, LFT, RFT, NS1/IgM, HIV, CXR, ultrasound; VHF - NIV Pune."],
        ["Management", "Severe malaria: IV artesunate 2.4 mg/kg; enteric: azithromycin or ceftriaxone (meropenem for XDR); doxycycline for rickettsia/lepto; paracetamol only; notify on IHIP."],
        ["Special groups", "Pregnancy: avoid falciparum/Zika areas, mefloquine; children: doxycycline from 8; asplenia: strict prophylaxis; insulin across time zones."],
        ["Red flags", "Severe malaria signs, VHF risk with bleeding, purpura after Hajj, HACE/HAPE, bloody diarrhoea, pregnancy."],
        ["Latest", "IHR 2024 amendments (in force 2025); WMS 2024; Qdenga (SAGE 2023); chikungunya vaccine restrictions 2025."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Fever in the returning traveller",
        steps: [
          { label: "VHF risk? Outbreak area within 21 days plus contact", detail: "Yes - isolate, full PPE, call infection control", tone: "warn" },
          { label: "Sepsis screen and severity", detail: "Shock, confusion, jaundice, bleeding, AKI - admit", tone: "decision" },
          { label: "Malaria smear and RDT now", detail: "Repeat every 12-24 h for 3 sets if negative" },
          { label: "Incubation and region narrow the list", detail: "Under 10 days, 10-21 days, over 21 days" },
          { label: "Targeted tests", detail: "Blood cultures, NS1/IgM, CBC eosinophils, LFT, HIV, CXR" },
          { label: "Treat cause, notify on IHIP", detail: "Paracetamol only until dengue excluded", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing malaria chemoprophylaxis",
        root: "Traveller to a malarious area",
        arms: [
          { label: "Short trip, can afford", tone: "good", steps: ["Atovaquone-proguanil daily", "1-2 days before, 7 days after"] },
          { label: "Cheap, stay up to 6 weeks (NCVBDC)", steps: ["Doxycycline 100 mg daily", "2 days before, 4 weeks after", "Not in pregnancy or under 8"] },
          { label: "Pregnancy or stay over 6 weeks", tone: "decision", steps: ["Mefloquine 250 mg weekly", "2-3 weeks before, 4 weeks after", "Not with psychiatric illness or seizures"] },
          { label: "G6PD normal, vivax areas", steps: ["Primaquine 30 mg base daily or tafenoquine", "Test G6PD first"] },
        ],
      },
      {
        kind: "compare",
        heading: "Incubation periods after travel",
        columns: ["Incubation", "Infections", "Clue"],
        rows: [
          ["Under 10 days", "Dengue, chikungunya, rickettsiae, influenza", "Rash, eschar, arthralgia"],
          ["10-21 days", "Falciparum malaria, typhoid, leptospirosis, VHF", "Exclude malaria first"],
          ["Over 21 days", "Vivax, TB, hepatitis, schistosomiasis, VL, liver abscess", "Eosinophilia, hepatomegaly"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Travel medicine** covers pre-travel advice, vaccines, prophylaxis and post-travel illness.",
            "**Malaria** is the commonest cause of fever after Africa; **dengue** after SE Asia.",
            "**Enteric fever** is the leading cause after South Asia.",
            "**VFR travellers** have the highest risk of malaria and typhoid.",
            "Most traveller deaths are from **heart disease and injuries**, not infection.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Assess **destination, season, duration, activities** and host factors.",
            "Fresh-water swimming risks **schistosomiasis** and leptospirosis.",
            "Pregnancy, asplenia and immunosuppression raise the risk of severe malaria.",
            "See the traveller **4-8 weeks** before departure when possible.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Required** vaccines: yellow fever, MenACWY for Hajj, polio for affected countries.",
            "**Recommended**: hepatitis A, typhoid conjugate, rabies PrEP, JE, cholera.",
            "Yellow fever certificate is **valid for life** from 10 days after the dose.",
            "India quarantines arrivals without a YF certificate for **up to 6 days**.",
            "Hajj needs **MenACWY at least 10 days** before arrival.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Malaria **ABCD**: awareness, bite avoidance, chemoprophylaxis, diagnosis.",
            "**Atovaquone-proguanil** daily; stop 7 days after return.",
            "**Doxycycline 100 mg** daily; stop 4 weeks after return.",
            "**Mefloquine 250 mg** weekly for pregnancy or long stays.",
            "Traveller's diarrhoea: ORS, loperamide, **azithromycin** if severe.",
            "Altitude: **acetazolamide 125 mg BD** from the day before ascent.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Get exact **dates and itinerary** to match incubation periods.",
            "Under 10 days: dengue, chikungunya, rickettsia, influenza.",
            "10-21 days: **falciparum malaria**, typhoid, leptospirosis, VHF.",
            "Over 21 days: vivax, TB, hepatitis, schistosomiasis, kala-azar.",
            "Look for rash, **eschar**, jaundice, splenomegaly and neck stiffness.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Malaria smear and RDT **three times over 12-24 hours** before excluding.",
            "**Eosinophilia** points to helminths such as schistosomiasis.",
            "Send blood cultures, LFT, RFT, dengue NS1 or IgM, and HIV test.",
            "Suspected VHF: isolate first, essential tests only, samples to **NIV Pune**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Severe malaria: **IV artesunate 2.4 mg/kg** at 0, 12, 24 hours, then daily.",
            "Enteric fever: azithromycin or ceftriaxone; **meropenem** for XDR typhoid.",
            "Give **doxycycline** if eschar or leptospirosis is suspected.",
            "Use **paracetamol only** until dengue is excluded.",
            "Notify IHR diseases on **IDSP-IHIP**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: avoid malaria and Zika areas; **mefloquine** if travel is unavoidable.",
            "Children: no doxycycline under 8; DEET safe over 2 months.",
            "Yellow fever vaccine is a **precaution at 60+**.",
            "Insulin users: adjust doses across time zones; carry insulin in hand luggage.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Missed falciparum malaria** is the main preventable traveller death.",
            "HACE and HAPE need **immediate descent** and oxygen.",
            "Purpura after Hajj suggests **meningococcaemia**.",
            "Fever up to **1 year** after travel still needs a malaria test.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**IHR 2024 amendments** added a pandemic emergency level; in force 2025.",
            "**WMS 2024**: acetazolamide 125 mg BD is enough for prevention.",
            "**Qdenga** dengue vaccine recommended by WHO SAGE 2023; not in India.",
            "Live chikungunya vaccine faced **safety restrictions** in older adults in 2025.",
          ],
        },
      ],
      tables: [
        {
          heading: "Malaria chemoprophylaxis drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Atovaquone-proguanil", "250/100 mg oral daily", "1-2 days before to 7 days after", "GI upset; avoid if CrCl under 30"],
            ["Doxycycline", "100 mg oral daily", "1-2 days before to 4 weeks after", "Not in pregnancy or under 8; photosensitivity"],
            ["Mefloquine", "250 mg oral weekly", "2-3 weeks before to 4 weeks after", "Neuropsychiatric effects; safe in pregnancy"],
            ["Chloroquine", "300 mg base oral weekly", "1-2 weeks before to 4 weeks after", "Only chloroquine-sensitive areas"],
            ["Primaquine", "30 mg base oral daily", "1-2 days before to 7 days after", "G6PD deficiency, pregnancy"],
          ],
        },
        {
          heading: "Fever by travel region",
          columns: ["Region", "Most likely", "Do not miss"],
          rows: [
            ["Sub-Saharan Africa", "Falciparum malaria", "VHF, meningococcaemia, schistosomiasis"],
            ["South Asia", "Enteric fever, dengue", "Malaria, scrub typhus, leptospirosis"],
            ["South-East Asia", "Dengue", "Malaria, melioidosis, JE"],
            ["Latin America", "Dengue, chikungunya, Zika", "Malaria, yellow fever"],
            ["Middle East (Hajj)", "Respiratory viruses", "Meningococcus, MERS-CoV, brucellosis"],
          ],
        },
        {
          heading: "Yellow fever vaccine: contraindications vs precautions",
          columns: ["Contraindications", "Precautions"],
          rows: [
            ["Age under 6 months", "Age 6-8 months"],
            ["Thymus disorder or thymectomy", "Age 60 and over"],
            ["Severe immunosuppression (CD4 under 200)", "Pregnancy and breastfeeding"],
            ["Anaphylaxis to egg or gelatin", "HIV with CD4 200-499"],
          ],
        },
      ],
      remember: [
        "**Malaria first** - three smears over 12-24 hours.",
        "**ABCD** of malaria prevention.",
        "A-P stops after **7 days**; doxycycline and mefloquine after **4 weeks**.",
        "YF certificate: **lifelong**, valid from **day 10**.",
        "Hajj: **MenACWY** at least 10 days before.",
        "India: no YF certificate means **6 days quarantine**.",
        "Azithromycin, not ciprofloxacin, for South Asian travel diarrhoea.",
      ],
    },
  },
};

export default revision;
