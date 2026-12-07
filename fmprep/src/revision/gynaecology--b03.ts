import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-postmenopausal-bleeding": {
    checked: "2026-10",
    updated: [
      "FIGO 2023 endometrial cancer staging with molecular classification (POLEmut, MMRd, NSMP, p53abn)",
      "ESGO/ESTRO/ESP 2025: molecular classification and MMR testing for every endometrial cancer",
      "BMS/RCOG/FSRH 2024 joint guidance on unscheduled bleeding on HRT",
      "NICE NG23 menopause update 2024: progestogen protection with systemic oestrogen",
      "ACOG CO 734 (reaffirmed): endometrial thickness 4 mm or less to defer biopsy",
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
        ["Triage test", "TVS: ET 4 mm or less low risk (NPV above 99%)"],
        ["Tissue diagnosis", "Pipelle if ET over 4 mm; hysteroscopy for focal lesion, failed biopsy, recurrence, tamoxifen"],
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
          { label: "ET 4 mm or less, well seen, first bleed", detail: "Treat atrophy; return if bleeding recurs", tone: "good" },
          { label: "ET over 4 mm, poorly seen, focal, recurrent", detail: "Pipelle biopsy or outpatient hysteroscopy", tone: "warn" },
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
            "**TVS**: endometrium **4 mm or less** has a cancer NPV above 99%.",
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
        "**4 mm** is the magic TVS number.",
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
};

export default revision;
