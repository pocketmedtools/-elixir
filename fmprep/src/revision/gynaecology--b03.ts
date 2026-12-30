import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-postmenopausal-bleeding": {
    checked: "2026-10",
    updated: [
      "FIGO 2023 endometrial cancer staging with molecular classification (POLEmut, MMRd, NSMP, p53abn)",
      "ESGO/ESTRO/ESP 2025: molecular classification and MMR testing for every endometrial cancer",
      "BMS/RCOG/FSRH 2024 joint guidance on unscheduled bleeding on HRT",
      "NICE NG23 menopause update 2024: progestogen protection with systemic oestrogen",
      "ACOG April 2026: TVS plus endometrial biopsy for most women with postmenopausal bleeding",
    ],
    master: {
      heading: "Postmenopausal bleeding: what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Any bleeding 12 months or more after last period, or unscheduled bleeding on HRT"],
        ["Why it matters", "Endometrial cancer in about 9%; 90% of endometrial cancers present with PMB"],
        ["Commonest cause", "Atrophy (about 60%), then polyp, hyperplasia, cancer"],
        ["Indian twist", "Cervical cancer is common; speculum and biopsy any lesion at first visit"],
        ["Risk factors", "Obesity, diabetes, nulliparity, late menopause, PCOS, unopposed oestrogen, tamoxifen, Lynch"],
        ["Examination", "Pallor, BMI, nodes, abdomen, vulva, speculum, bimanual, urine dipstick"],
        ["First tests", "TVS plus biopsy for most (ACOG 2026)"],
        ["Tissue diagnosis", "Pipelle; may wait only if single bleed, ET 4 mm or less fully seen, no strong risk; hysteroscopy for focal lesion, failed biopsy, recurrence, tamoxifen"],
        ["Atrophy", "Vaginal estriol 0.5 mg daily 2-3 weeks then twice weekly, only after exclusion of cancer"],
        ["Hyperplasia without atypia", "LNG-IUS or oral progestogen 6 months; biopsy 6-monthly until 2 negative"],
        ["Atypical hyperplasia", "Total hysterectomy with bilateral salpingectomy"],
        ["Cancer", "Refer to gynae-oncology; FIGO 2023 staging; MMR testing for Lynch"],
        ["Referral", "Urgent for lesion, ET over 4 mm, mass, recurrence, tamoxifen, heavy bleeding"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up of postmenopausal bleeding",
        steps: [
          { label: "Bleeding 12 months or more after menopause", detail: "History: HRT, tamoxifen, anticoagulant" },
          { label: "Speculum and bimanual examination", detail: "Visible cervical lesion: punch biopsy, urgent referral", tone: "warn" },
          { label: "Transvaginal ultrasound", detail: "Measure double-layer endometrial thickness", tone: "decision" },
          { label: "One bleed, ET 4 mm or less fully seen, low risk", detail: "Biopsy may wait; treat atrophy; return if bleeding recurs", tone: "good" },
          { label: "Everyone else", detail: "Pipelle biopsy or outpatient hysteroscopy", tone: "warn" },
          { label: "Manage by histology", detail: "Atrophy, polyp, hyperplasia or cancer" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management by histology",
        steps: [
          { label: "Atrophy", detail: "Vaginal estriol or moisturiser; safety-net", tone: "good" },
          { label: "Endometrial polyp", detail: "Hysteroscopic polypectomy with histology" },
          { label: "Hyperplasia without atypia", detail: "LNG-IUS or MPA 10-20 mg daily for 6 months" },
          { label: "Atypical hyperplasia (EIN)", detail: "Total hysterectomy with bilateral salpingectomy", tone: "warn" },
          { label: "Endometrial carcinoma", detail: "Gynae-oncology: staging surgery, molecular class", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Type I versus Type II endometrial cancer",
        columns: ["Feature", "Type I (endometrioid)", "Type II (serous, clear cell)"],
        rows: [
          ["Driver", "Unopposed oestrogen", "Oestrogen-independent"],
          ["Background", "Hyperplasia", "Atrophic endometrium"],
          ["Patient", "Obese, diabetic, perimenopausal", "Older, often thin"],
          ["Mutations", "PTEN, KRAS, MMR defects", "TP53"],
          ["Prognosis", "Good, early stage", "Poor, early spread"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "PMB is any bleeding **12 months or more** after the last period.",
            "Unscheduled bleeding on HRT is managed on the same pathway.",
            "**Endometrial cancer** is found in about 9% of women with PMB.",
            "About 90% of endometrial cancers present with PMB, so it is an early warning sign.",
            "Mean menopause age in India is about **46-47 years**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Atrophy** is the commonest cause, about 60%.",
            "Others: polyp, hyperplasia, endometrial or **cervical cancer**, granulosa cell tumour.",
            "Iatrogenic: HRT, **tamoxifen**, anticoagulants, forgotten pessary.",
            "Non-genital look-alikes: urethral caruncle, haematuria, rectal bleeding.",
            "Cancer risk: **obesity**, diabetes, nulliparity, late menopause, PCOS, Lynch syndrome.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Unopposed oestrogen** drives hyperplasia, then atypia, then endometrioid cancer.",
            "Fat aromatises adrenal androgen to oestrone, explaining the obesity link.",
            "Serous cancer arises in **atrophic** endometrium, so a thin lining is not total reassurance.",
            "Tamoxifen causes **subepithelial cysts** that falsely thicken the ultrasound echo.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Ask amount, **recurrence**, discharge, postcoital bleeding and drug history.",
            "Look for pallor, obesity, nodes and an abdominal or adnexal mass.",
            "**Speculum** every time; biopsy any cervical lesion, do not just smear it.",
            "Check urine for blood to exclude a bladder source.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**TVS plus biopsy** for most women (ACOG 2026).",
            "Biopsy may wait after **one bleed, 4 mm or less fully seen, low risk**.",
            "Over 4 mm, poorly seen, focal lesion or fluid needs **tissue diagnosis**.",
            "**Pipelle** biopsy is about 99% sensitive when adequate.",
            "**Hysteroscopy** for focal lesions, failed biopsy, recurrence and tamoxifen users.",
            "D and C alone is blind and misses polyps.",
            "Test **mismatch repair** in every endometrial cancer for Lynch syndrome.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Never treat PMB **empirically** before assessment.",
            "Atrophy: **vaginal estriol** 0.5 mg nightly 2-3 weeks, then twice weekly.",
            "Polyp: hysteroscopic polypectomy with histology.",
            "Hyperplasia without atypia: **LNG-IUS** or oral progestogen for 6 months.",
            "Atypical hyperplasia: **total hysterectomy** with bilateral salpingectomy.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Heavy bleeding: two cannulae, cross-match, transfuse if **Hb under 7 g/dL**.",
            "Bleeding cervical growth: vaginal pack, then urgent radiotherapy.",
            "**Pyometra**: drain, antibiotics, biopsy once infection settles.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Tamoxifen**: hysteroscopy for any bleeding; aromatase inhibitors do not raise risk.",
            "Lynch syndrome: risk-reducing hysterectomy and BSO after childbearing.",
            "No TVS available: OPD Pipelle aspiration, refer if inadequate.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Urgent referral: lesion, **ET over 4 mm**, mass, recurrence, tamoxifen, heavy bleed.",
            "Reassured women must return if bleeding **recurs**.",
            "Hyperplasia: biopsy every 6 months until two are negative.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**FIGO 2023** staging adds histology, LVSI and molecular class.",
            "**BMS/RCOG/FSRH 2024** guidance covers unscheduled bleeding on HRT.",
            "ESGO/ESTRO/ESP 2025 wants molecular classification for every endometrial cancer.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used in PMB after diagnosis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Estriol 0.1% cream", "0.5 mg vaginally at night", "Daily 2-3 weeks, then twice weekly", "Use only after cancer excluded"],
            ["Conjugated oestrogen cream", "0.5 g (0.3125 mg) vaginally", "Twice weekly", "Spotting, breast tenderness"],
            ["LNG-IUS 52 mg", "Intrauterine", "At least 6 months for hyperplasia", "Spotting, expulsion"],
            ["Medroxyprogesterone", "10-20 mg oral daily", "Continuous, 6 months", "Bloating, mood change"],
            ["Norethisterone", "10-15 mg oral daily", "Continuous, 6 months", "Androgenic effects, VTE caution"],
            ["Tranexamic acid", "1 g oral or IV 8-hourly", "Short course for tumour bleeding", "VTE risk, renal dose"],
          ],
        },
        {
          heading: "Differential diagnosis of PMB",
          columns: ["Cause", "Clue", "Confirm with"],
          rows: [
            ["Atrophy", "Light spotting, pale thin vagina", "ET 4 mm or less"],
            ["Endometrial polyp", "Intermittent spotting", "Hysteroscopy or saline sonography"],
            ["Hyperplasia", "Obesity, unopposed oestrogen", "Endometrial biopsy"],
            ["Endometrial cancer", "Recurrent bleed, diabetic, thick ET", "Biopsy, MRI for staging"],
            ["Cervical cancer", "Postcoital bleed, friable growth", "Punch biopsy"],
            ["Granulosa cell tumour", "Adnexal mass, thick ET", "Ultrasound, inhibin B"],
          ],
        },
        {
          heading: "WHO 2020 endometrial hyperplasia",
          columns: ["Category", "Cancer risk", "Treatment"],
          rows: [
            ["Without atypia", "Under 5% over 20 years", "LNG-IUS or oral progestogen 6 months"],
            ["Atypical / EIN", "Up to 40% coexisting cancer", "Total hysterectomy"],
          ],
        },
      ],
      remember: [
        "PMB = endometrial cancer until proved otherwise; in India check the **cervix** first.",
        "**4 mm alone is not enough**: also single bleed, fully seen, low risk.",
        "**Recurrence beats reassurance**: second bleed means hysteroscopy.",
        "Tamoxifen fools ultrasound; go to the hysteroscope.",
        "Atypia means **hysterectomy**; no atypia means **LNG-IUS**.",
        "Granulosa cell tumour: mass plus thick endometrium plus **inhibin**.",
        "D and C is blind; hysteroscopy sees.",
      ],
    },
  },
  "gynaecology-bartholin-cyst": {
    checked: "2026-10",
    updated: [
      "WoMan RCT (BJOG 2017) and BJOG 2020 systematic review: Word catheter and marsupialisation recur equally",
      "Age-40 biopsy rule refined: biopsy atypical, solid or recurrent lesions over 40 and all new postmenopausal masses",
      "WHO 2024 STI recommendations: doxycycline preferred for chlamydia; ceftriaxone 1 g (CDC 2021: 500 mg) for gonorrhoea",
    ],
    master: {
      heading: "Bartholin cyst and abscess: what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Anatomy", "Greater vestibular glands at 4 and 8 o'clock; duct opens between hymen and labium minus"],
        ["Homologue", "Cowper (bulbourethral) gland"],
        ["Cyst", "Duct obstruction, painless fluctuant swelling, leave alone if asymptomatic"],
        ["Abscess", "Polymicrobial: E. coli commonest, S. aureus, anaerobes; gonococcus in a minority"],
        ["Clinical", "Acute painful swelling, cannot sit, tender fluctuant mass distorting introitus"],
        ["Differentials", "Gartner, Skene, sebaceous cyst, hidradenitis, canal of Nuck, carcinoma"],
        ["Tests", "Pus culture, STI NAAT, glucose; biopsy if over 40 with solid or atypical mass"],
        ["First line", "Word catheter 4-6 weeks (Foley substitute) under local"],
        ["Marsupialisation", "Vestibular incision 1.5-3 cm, evert and suture wall to skin; recurrence 5-15%"],
        ["Antibiotics", "Only for cellulitis, systemic, pregnancy, diabetes, MRSA risk, STI"],
        ["Excision", "Multiple recurrences or cancer; bleeds from vestibular bulb"],
        ["Avoid", "Simple stab incision as definitive treatment"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to a Bartholin swelling",
        steps: [
          { label: "Swelling at 4 or 8 o'clock of introitus", detail: "Confirm site; exclude Gartner, Skene, hernia" },
          { label: "Age 40 or over, solid or postmenopausal?", detail: "Biopsy or excision to exclude carcinoma", tone: "warn" },
          { label: "Asymptomatic cyst", detail: "Reassure, no treatment", tone: "good" },
          { label: "Symptomatic cyst or abscess", detail: "Word catheter or marsupialisation", tone: "decision" },
          { label: "Cellulitis, sepsis or crepitus", detail: "Admit, IV antibiotics, debride if necrotising", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          { label: "Sitz baths and analgesia", detail: "Bartholinitis without collection: add antibiotics" },
          { label: "Word or Foley catheter", detail: "5 mm stab, balloon 2-3 mL, keep 4-6 weeks", tone: "good" },
          { label: "Marsupialisation", detail: "Day-case; evert wall, interrupted absorbable sutures" },
          { label: "Repeat marsupialisation", detail: "For recurrence after catheter" },
          { label: "Gland excision", detail: "Multiple recurrences or suspected cancer; no acute infection", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Word catheter versus marsupialisation",
        columns: ["Feature", "Word catheter", "Marsupialisation"],
        rows: [
          ["Setting", "OPD, local", "Day-case, local or GA"],
          ["Time", "Minutes", "About 20-30 minutes"],
          ["Recurrence (WoMan trial)", "About 12%", "About 10%"],
          ["Main drawback", "Falls out early", "Theatre time, more pain"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Bartholin glands sit at **4 and 8 o'clock** in the posterior labia majora.",
            "The duct opens **between the hymen and labium minus**.",
            "Male homologue is the **Cowper gland**.",
            "Cyst is duct obstruction; **abscess** is its infection.",
            "About **2%** of women are affected in their lifetime.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Abscess is **polymicrobial**; E. coli is the commonest isolate.",
            "Gonococcus and chlamydia cause only a **minority**, but always test.",
            "Risks: previous episode, **diabetes**, immunosuppression, STI.",
            "Glands involute after menopause, so new masses then are suspicious.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Cyst: **painless** fluctuant swelling, dyspareunia if large.",
            "Abscess: rapid **severe pain**, cannot sit or walk.",
            "Hot, tender swelling in posterior labium majus distorting the introitus.",
            "Check for **cellulitis**, crepitus and inguinal nodes.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Gartner cyst**: anterolateral vaginal wall, above the hymen.",
            "Skene cyst or urethral diverticulum: beside the urethra.",
            "Sebaceous cyst: hair-bearing labium with a punctum.",
            "**Carcinoma**: hard, fixed mass in women over 40.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**.",
            "Send pus for culture; take **NAAT** for gonorrhoea and chlamydia.",
            "Check **glucose** in recurrent abscess.",
            "**Biopsy** solid, atypical or postmenopausal lesions.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Asymptomatic cyst: **no treatment**.",
            "**Word catheter**: 5 mm stab, balloon 2-3 mL saline, leave 4-6 weeks.",
            "A **Foley catheter** works when a Word catheter is unavailable.",
            "Antibiotics only for cellulitis, systemic signs, pregnancy, diabetes or STI.",
            "Sitz baths and NSAIDs for pain.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Marsupialisation**: vestibular incision, evert and suture cyst wall to skin.",
            "Recurrence is about **5-15%** after either method.",
            "**Excision** only for multiple recurrences or cancer; it bleeds.",
            "Avoid **simple stab drainage**: it closes and recurs.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: drain with catheter or marsupialise; avoid excision.",
            "Prepubertal girls rarely get Bartholin cysts; think of other lesions and abuse.",
            "Postmenopausal: **biopsy** any new swelling.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Recurrence** is the commonest complication.",
            "Necrotising infection: crepitus, skin necrosis, severe pain; **admit and debride**.",
            "Missed **carcinoma** in older women drained repeatedly.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WoMan trial**: catheter and marsupialisation recur equally, about 1 in 10.",
            "Biopsy over 40 now targets **atypical** or recurrent lesions.",
            "**WHO 2024**: doxycycline preferred for chlamydia.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for Bartholin abscess",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amoxicillin-clavulanate", "625 mg oral three times daily", "7 days", "Diarrhoea; penicillin allergy"],
            ["Cefalexin plus metronidazole", "500 mg QID plus 400 mg TDS oral", "7 days", "GI upset; no alcohol"],
            ["Co-trimoxazole", "960 mg oral twice daily (MRSA)", "7 days", "Rash; avoid late pregnancy"],
            ["Clindamycin", "300 mg oral four times daily", "7 days", "C. difficile colitis"],
            ["Ceftriaxone", "500 mg IM (CDC) or 1 g IM (WHO)", "Single dose", "Allergy"],
            ["Doxycycline", "100 mg oral twice daily", "7 days", "Avoid in pregnancy"],
          ],
        },
        {
          heading: "Differential diagnosis of vulval cystic swelling",
          columns: ["Lesion", "Site", "Clue"],
          rows: [
            ["Bartholin cyst", "4 or 8 o'clock, introitus", "Distorts introitus"],
            ["Gartner cyst", "Anterolateral vagina", "Above hymen"],
            ["Skene cyst", "Beside urethra", "Urinary symptoms"],
            ["Sebaceous cyst", "Labium majus skin", "Punctum"],
            ["Canal of Nuck", "Upper labium to mons", "Cough impulse"],
            ["Carcinoma", "Gland site", "Hard, fixed, over 40"],
          ],
        },
        {
          heading: "Procedures compared",
          columns: ["Procedure", "Setting", "Recurrence"],
          rows: [
            ["Word catheter", "OPD, local", "About 12%"],
            ["Marsupialisation", "Day-case", "About 5-15%"],
            ["Simple incision", "Emergency", "Highest"],
            ["Excision", "Theatre, GA", "Lowest, but most morbidity"],
          ],
        },
      ],
      remember: [
        "**4 and 8 o'clock**; Cowper is the male twin.",
        "Make a **new mouth**, not a stab.",
        "E. coli first, gonococcus second thought.",
        "Word catheter stays **4-6 weeks**.",
        "Over 40 and solid: **biopsy**.",
        "Excision bleeds from the **vestibular bulb**.",
      ],
    },
  },
  "gynaecology-dyspareunia-sexual-dysfunction": {
    checked: "2026-10",
    updated: [
      "DSM-5-TR 2022: FSIAD, female orgasmic disorder and GPPPD retained",
      "ICD-11 (in effect 2022): sexual dysfunctions moved to Conditions related to sexual health",
      "ISSWSH 2021 guideline: transdermal testosterone dosing and monitoring for postmenopausal HSDD",
      "AUA/SUFU/AUGS 2025 GSM guideline: low-dose vaginal oestrogen safe and effective",
      "ESHRE 2022 endometriosis guideline for deep dyspareunia",
    ],
    master: {
      heading: "Dyspareunia and female sexual dysfunction: what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Persistent or recurrent pain with vaginal penetration; DSM-5-TR GPPPD"],
        ["FSD categories", "FSIAD, orgasmic disorder, GPPPD, substance-induced; 6 months, distress"],
        ["Prevalence", "Sexual problems about 40%; distressing problems about 12% (PRESIDE)"],
        ["Superficial causes", "Vestibulodynia, vaginismus, GSM, candidiasis, lichen sclerosus, scar"],
        ["Deep causes", "Endometriosis, chronic PID, adhesions, adenomyosis, bladder pain syndrome"],
        ["Drugs", "SSRIs, antipsychotics, antiandrogens, beta-blockers"],
        ["Mechanism", "Basson responsive desire; fear-avoidance and pelvic floor spasm"],
        ["History", "Private, permission-based; FSFI; screen depression and IPV"],
        ["Examination", "Woman-controlled; Q-tip test; single-digit pelvic floor; rectovaginal"],
        ["Tests", "pH, wet mount, KOH, NAAT, urine culture, TVS, MRI for endometriosis"],
        ["Framework", "PLISSIT: Permission, Limited Information, Specific Suggestions, Intensive Therapy"],
        ["Specific treatment", "Estriol for GSM; lidocaine and physio for vestibulodynia; dilators for vaginismus"],
        ["Desire disorder", "Sex therapy; transdermal testosterone for postmenopausal HSDD"],
        ["Refer", "Endometriosis, mass, refractory pain, trauma, desire disorders"],
      ],
    },
    flows: [
      {
        kind: "branch",
        heading: "Dyspareunia: superficial versus deep",
        root: "Pain with intercourse",
        arms: [
          {
            label: "Superficial (entry)",
            steps: ["Provoked vestibulodynia", "Vaginismus / GPPPD", "GSM / atrophy", "Candidiasis, lichen sclerosus", "Perineal scar"],
          },
          {
            label: "Deep (thrusting)",
            tone: "warn",
            steps: ["Endometriosis", "Chronic PID, adhesions", "Adenomyosis, ovarian cyst", "Bladder pain syndrome, IBS"],
          },
        ],
      },
      {
        kind: "ladder",
        heading: "PLISSIT ladder",
        steps: [
          { label: "Permission", detail: "Invite discussion, normalise" },
          { label: "Limited Information", detail: "Anatomy, Basson model, myths" },
          { label: "Specific Suggestions", detail: "Lubricants, sensate focus, dilators, lidocaine" },
          { label: "Intensive Therapy", detail: "Sex therapy, physio, psychiatry, surgery", tone: "decision" },
        ],
      },
      {
        kind: "flow",
        heading: "Assessment of dyspareunia",
        steps: [
          { label: "Private sexual history", detail: "Site, onset, distress, drugs, IPV screen" },
          { label: "Woman-controlled examination", detail: "Inspect vulva, Q-tip test, pelvic floor" },
          { label: "Speculum and bimanual if tolerated", detail: "pH, swabs, nodules, masses", tone: "decision" },
          { label: "Targeted tests", detail: "KOH, NAAT, urine culture, TVS, MRI" },
          { label: "Treat cause plus PLISSIT", detail: "Refer refractory or deep pathology", tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Dyspareunia** is recurrent pain with vaginal penetration.",
            "DSM-5-TR merges dyspareunia and vaginismus into **GPPPD**.",
            "Other FSD: **FSIAD** and female orgasmic disorder.",
            "Diagnosis needs **6 months** of symptoms and personal **distress**.",
            "About 12% of women have **distressing** sexual problems.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Superficial: **vestibulodynia**, vaginismus, atrophy, infection, scar.",
            "Deep: **endometriosis**, chronic PID, adhesions, adenomyosis.",
            "Drugs: **SSRIs**, antipsychotics, antiandrogens.",
            "Psychosocial: relationship conflict, partner ED, past abuse.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Basson model**: desire is often responsive, not spontaneous.",
            "Serotonin and prolactin inhibit; dopamine and melanocortins excite.",
            "Low oestrogen thins the vagina and raises **pH above 4.5**.",
            "Fear-avoidance causes **pelvic floor spasm** and more pain.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Take the history **privately** and ask permission.",
            "Burning at entry suggests vestibulodynia; aching deep pain suggests pelvic pathology.",
            "Ask about **IPV**, depression and drugs.",
            "Let the woman **control** the examination.",
            "**Q-tip test** at the vestibule diagnoses vestibulodynia.",
            "Rectovaginal: uterosacral **nodules** suggest endometriosis.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Mostly a **clinical** diagnosis.",
            "pH, wet mount, KOH and **NAAT** for infection.",
            "TVS or MRI for deep pain; laparoscopy if needed.",
            "Biopsy atypical vulval lesions.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **PLISSIT**: Permission, Limited Information, Specific Suggestions, Intensive Therapy.",
            "Lubricants and moisturisers for dryness.",
            "GSM: **vaginal estriol** 0.5 mg nightly then twice weekly.",
            "Vestibulodynia: **lidocaine 5%**, pelvic floor physio, CBT.",
            "Vaginismus: **sensate focus** and graded dilators.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "SSRI problems: switch to or add **bupropion**.",
            "Postmenopausal HSDD: **transdermal testosterone**, stop at 6 months if no benefit.",
            "Refractory vestibulodynia: **vestibulectomy**.",
            "Refractory vaginismus: botulinum toxin with dilators.",
            "Endometriosis: dienogest, LNG-IUS or excision.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Breast cancer** on aromatase inhibitors: non-hormonal options first.",
            "Lactation causes temporary **dryness**.",
            "Non-consummation in India: treat both partners and bust myths.",
            "After pelvic radiotherapy: regular **dilators** prevent stenosis.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer endometriosis, masses and **refractory** pain to gynaecology.",
            "Refer desire disorders and trauma to sex therapy or psychiatry.",
            "Review every 6-12 weeks using the **FSFI**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ICD-11** moved sexual dysfunctions to the sexual health chapter.",
            "**ISSWSH 2021** set testosterone dosing and monitoring rules.",
            "AUA/SUFU/AUGS 2025 supports low-dose **vaginal oestrogen** for GSM.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in dyspareunia and FSD",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Estriol 0.1% cream", "0.5 mg vaginally at night", "2-3 weeks, then twice weekly", "Investigate any bleeding"],
            ["Lidocaine 5% ointment", "To vestibule 15-30 min before sex", "As needed", "Partner numbness"],
            ["Amitriptyline", "10 mg at night, titrate to 25-50 mg", "Months", "Sedation, dry mouth"],
            ["Transdermal testosterone", "To premenopausal levels", "Review 3-6 weeks; stop at 6 months if no benefit", "Acne, hirsutism"],
            ["Bupropion SR", "150 mg once or twice daily", "Ongoing", "Insomnia, seizure risk"],
            ["Fluconazole", "150 mg oral once", "Single dose", "Drug interactions"],
          ],
        },
        {
          heading: "Superficial versus deep dyspareunia",
          columns: ["Feature", "Superficial", "Deep"],
          rows: [
            ["Site of pain", "Introitus", "Deep pelvis"],
            ["Timing", "At entry", "On deep thrusting"],
            ["Common causes", "Vestibulodynia, vaginismus, GSM", "Endometriosis, PID, adhesions"],
            ["Key sign", "Positive Q-tip test, spasm", "Uterosacral nodules, adnexal tenderness"],
            ["First test", "pH, wet mount", "Transvaginal ultrasound"],
          ],
        },
        {
          heading: "DSM-5-TR female sexual dysfunctions",
          columns: ["Disorder", "Core feature", "Requirement"],
          rows: [
            ["FSIAD", "Low interest and arousal", "3 of 6 symptoms, 6 months, distress"],
            ["Female orgasmic disorder", "Delayed, absent or reduced orgasm", "6 months, distress"],
            ["GPPPD", "Pain, fear or muscle tension with penetration", "6 months, distress"],
            ["Substance-induced", "Onset with drug", "Linked to drug exposure"],
          ],
        },
      ],
      remember: [
        "Dyspareunia plus vaginismus = **GPPPD**.",
        "No **distress**, no disorder.",
        "Superficial = **VVAGS**: Vestibulodynia, Vaginismus, Atrophy, Genital infection, Scar.",
        "Deep pain: feel for **uterosacral nodules**.",
        "**PLISSIT** is the family physician's framework.",
        "Q-tip test diagnoses **vestibulodynia**.",
        "Testosterone only for postmenopausal **HSDD**.",
      ],
    },
  },
  "gynaecology-gynaecological-cancers": {
    checked: "2026-10",
    updated: [
      "FIGO 2023 endometrial staging with histology, LVSI and molecular class",
      "ESGO/ESTRO/ESP 2025 endometrial guideline: molecular classification for all, sentinel nodes",
      "RUBY, NRG-GY018 and DUO-E (2023-2024): immunotherapy plus chemotherapy first line for advanced endometrial cancer",
      "ESMO-ESGO 2024 ovarian cancer consensus: universal BRCA testing, PARP maintenance by BRCA/HRD",
      "UKCTOCS 2021: ovarian cancer screening does not reduce mortality",
    ],
    master: {
      heading: "Ovarian and endometrial cancer: what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Indian burden", "Breast 1.92 lakh, cervix 1.27 lakh, ovary about 47,000 (GLOBOCAN 2022)"],
        ["Ovarian type", "90% epithelial; HGSC most common, from tubal fimbria (STIC)"],
        ["Ovarian risks", "BRCA1/2, Lynch, age, nulliparity, endometriosis; COC protective"],
        ["Ovarian symptoms", "Bloating, early satiety, pelvic pain, urinary frequency; over 12 times a month"],
        ["Ovarian pathway", "Ascites or mass: urgent; else CA-125 at or above the age cut-off then ultrasound"],
        ["Risk scores", "RMI 200 or more; O-RADS 4-5; IOTA"],
        ["Indian mimic", "Abdominal TB: ascites, mass, raised CA-125, high ADA"],
        ["Ovarian treatment", "Cytoreduction plus carboplatin-paclitaxel; PARP maintenance"],
        ["Endometrial risks", "Obesity, diabetes, PCOS, unopposed oestrogen, tamoxifen, Lynch"],
        ["Endometrial symptom", "Postmenopausal bleeding in 90%"],
        ["Endometrial pathway", "TVS plus biopsy, MRI; molecular class"],
        ["Endometrial treatment", "Hysterectomy, BSO, sentinel nodes; adjuvant by risk group"],
        ["Genetics", "BRCA test all epithelial ovarian; MMR test all endometrial"],
        ["Prevention", "No screening; RRSO for BRCA; salpingectomy; weight control"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected ovarian cancer in primary care",
        steps: [
          { label: "Persistent bloating, satiety, pain, frequency", detail: "Especially over 50, more than 12 times a month" },
          { label: "Ascites or pelvic/abdominal mass?", detail: "Yes: urgent gynae-oncology referral", tone: "warn" },
          { label: "Serum CA-125", detail: "Interpret with TB, endometriosis, menses", tone: "decision" },
          { label: "CA-125 at or above the age cut-off", detail: "Ultrasound abdomen and pelvis" },
          { label: "Suspicious ultrasound (RMI 200+, O-RADS 4-5)", detail: "Urgent referral; CT, BRCA testing", tone: "warn" },
          { label: "Normal tests, persisting symptoms", detail: "Reassess; consider other causes", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Advanced ovarian cancer treatment sequence",
        steps: [
          { label: "Primary cytoreductive surgery", detail: "Aim for no residual disease" },
          { label: "Or neoadjuvant chemo and interval debulking", detail: "3 + 3 cycles; HIPEC option at interval" },
          { label: "Carboplatin AUC 5-6 + paclitaxel 175 mg/m2", detail: "Every 3 weeks, 6 cycles" },
          { label: "Maintenance by BRCA/HRD status", detail: "Olaparib, olaparib + bevacizumab, niraparib", tone: "good" },
          { label: "Recurrence", detail: "Guided by platinum-free interval", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Ovarian versus endometrial cancer",
        columns: ["Feature", "Ovarian", "Endometrial"],
        rows: [
          ["Early symptom", "Vague: bloating, satiety", "Postmenopausal bleeding"],
          ["Stage at diagnosis", "70-75% stage III-IV", "About 70% stage I"],
          ["First test", "CA-125, ultrasound", "TVS, biopsy"],
          ["Staging", "FIGO 2014", "FIGO 2023 with molecular"],
          ["5-year survival", "About 45-50%", "About 80%"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Top cancers in Indian women: **breast, cervix, ovary**.",
            "Ovarian cancer is the **most lethal** gynaecological cancer.",
            "About **70-75%** of ovarian cancers present at stage III-IV.",
            "Endometrial cancer bleeds early, so most are **stage I**.",
            "**HGSC** is the commonest and deadliest ovarian type.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Ovary: **BRCA1/2**, Lynch, age, nulliparity, endometriosis.",
            "Ovary protection: **COC**, parity, breastfeeding, salpingectomy.",
            "Endometrium: **obesity**, diabetes, PCOS, unopposed oestrogen, tamoxifen.",
            "Lynch syndrome gives a 40-60% lifetime endometrial risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Most HGSC starts as **STIC** in the tubal fimbria.",
            "HGSC has TP53 mutation and often **HRD**, so PARP inhibitors work.",
            "Spread is **transcoelomic**: omentum, diaphragm, bowel serosa.",
            "Endometrial molecular classes: **POLE**, MMRd, NSMP, p53abn.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Ovary: **bloating, early satiety, pelvic pain, urinary frequency**.",
            "Think of it when symptoms occur **over 12 times a month**.",
            "**New IBS after 50** needs a CA-125.",
            "Endometrium: **postmenopausal bleeding** in about 90%.",
            "Look for ascites, **omental cake**, Virchow node, fixed adnexal mass.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**CA-125** at or above the age cut-off (35 at 40-49, 31 at 50-59, 24 at 60-69): arrange ultrasound.",
            "Refer if **RMI 200** or more or O-RADS 4-5.",
            "Under 40: add **AFP, hCG, LDH** and inhibin.",
            "CA-125 is raised in **TB**, endometriosis, PID and cirrhosis.",
            "Endometrium: **TVS** then biopsy; MRI for staging.",
            "BRCA test every epithelial ovarian cancer; **MMR** test every endometrial cancer.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Ovary: **cytoreductive surgery** plus carboplatin-paclitaxel, 6 cycles.",
            "Maintenance **PARP inhibitors** by BRCA or HRD status.",
            "Endometrium: hysterectomy, BSO and **sentinel nodes**.",
            "Adjuvant radiotherapy or chemo by risk group.",
            "Advanced endometrial: chemo plus **dostarlimab or pembrolizumab**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Febrile neutropenia**: cultures and IV antibiotics within 1 hour.",
            "Bowel obstruction: drip and suck, **octreotide**, oncology review.",
            "Tense ascites: therapeutic paracentesis.",
            "Cancer VTE: LMWH or DOAC for at least **6 months**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: CA-125 unreliable; most masses benign.",
            "Young endometrial cancer: think **Lynch** and fertility-sparing progestogen.",
            "Treatment is covered under **PM-JAY**; refer to National Cancer Grid centres.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Urgent referral: **ascites or mass**, suspicious ultrasound, PMB with thick endometrium.",
            "Ovary follow-up: 3-4 monthly for 2 years, then 6-monthly to 5 years.",
            "Treating rising **CA-125 alone** gives no survival benefit.",
            "Refer relatives of carriers for **genetic counselling**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**FIGO 2023** endometrial staging adds molecular class.",
            "**UKCTOCS 2021**: screening does not reduce ovarian cancer deaths.",
            "Immunotherapy plus chemo is now first line for advanced **endometrial** cancer.",
            "Opportunistic **salpingectomy** prevents HGSC.",
          ],
        },
      ],
      tables: [
        {
          heading: "Systemic drugs in ovarian and endometrial cancer",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Carboplatin", "AUC 5-6 IV every 3 weeks", "6 cycles", "Thrombocytopenia, hypersensitivity"],
            ["Paclitaxel", "175 mg/m2 IV every 3 weeks", "6 cycles", "Neuropathy, neutropenia, alopecia"],
            ["Bevacizumab", "7.5-15 mg/kg IV every 3 weeks", "Up to 15 months", "Hypertension, proteinuria, perforation"],
            ["Olaparib", "300 mg oral twice daily", "Up to 2 years", "Anaemia, nausea, MDS/AML"],
            ["Niraparib", "200-300 mg oral daily", "Up to 3 years", "Thrombocytopenia, hypertension"],
            ["Dostarlimab", "500 mg IV 3-weekly with chemo, then 1000 mg 6-weekly", "Up to 3 years", "Immune thyroiditis, colitis, hepatitis"],
            ["Megestrol acetate", "160-320 mg oral daily", "Fertility-sparing or palliative", "Weight gain, VTE"],
          ],
        },
        {
          heading: "Tumour markers",
          columns: ["Marker", "Tumour", "Note"],
          rows: [
            ["CA-125", "Epithelial ovarian", "Age cut-offs (35 at 40-49, lower from 50); many false positives"],
            ["AFP", "Yolk sac tumour", "Young women"],
            ["Beta-hCG", "Choriocarcinoma", "Exclude pregnancy"],
            ["LDH", "Dysgerminoma", "Young women"],
            ["Inhibin B", "Granulosa cell tumour", "PMB with mass"],
            ["CEA, CA 19-9", "Mucinous or GI primary", "Krukenberg work-up"],
          ],
        },
        {
          heading: "FIGO ovarian staging (2014) in brief",
          columns: ["Stage", "Extent", "Key subdivision"],
          rows: [
            ["I", "Confined to ovaries or tubes", "IC1 spill, IC2 rupture, IC3 washings"],
            ["II", "Pelvic extension", "IIA uterus or tubes, IIB other pelvic"],
            ["III", "Abdominal peritoneum or nodes", "IIIB up to 2 cm, IIIC over 2 cm"],
            ["IV", "Distant", "IVA pleural effusion, IVB parenchymal"],
          ],
        },
      ],
      remember: [
        "**BEAP**: Bloating, Early satiety, Abdominal pain, Passing urine often.",
        "New IBS after **50** means CA-125.",
        "**CA-125 by age (35, 31, 24, 25, 31)** in primary care; **RMI 200** to refer.",
        "Abdominal **TB** mimics ovarian cancer in India.",
        "HGSC starts in the **fimbria**.",
        "Endometrial cancer bleeds early, so it is often curable.",
        "**BRCA** for ovary, **MMR** for endometrium.",
        "UKCTOCS: no screening for ovarian cancer.",
      ],
    },
  },
};

export default revision;
