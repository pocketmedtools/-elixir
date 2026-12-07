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
};

export default revision;
