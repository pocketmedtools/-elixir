import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-breast-pain": {
    checked: "2026-10",
    updated: [
      "USPSTF 2024: biennial screening mammography for average-risk women aged 40-74.",
      "ACR 2023: breast cancer risk assessment by age 25; supplemental MRI for dense or high-risk breasts.",
      "FDA MQSA rule (in force September 2024): breast density must be reported to every woman.",
      "Academy of Breastfeeding Medicine Protocol 36 (2022): mastitis spectrum; no deep massage or excess pumping; antibiotics only for bacterial mastitis.",
      "NCCN Breast Cancer Screening and Diagnosis 2024: diagnostic mammography plus ultrasound from age 30; ultrasound first under 30.",
      "MoHFW NP-NCD 2023 (renamed from NPCDCS): CBE every 5 years for women 30-65 at Ayushman Arogya Mandir.",
      "WHO Global Breast Cancer Initiative Implementation Framework 2023: 60-60-80 targets.",
    ],
    master: {
      heading: "Master revision table - mastalgia and benign breast disorders",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Mastalgia** = breast pain; commonest breast symptom (up to two-thirds of women); **cancer in under 2%** of isolated pain. Two-thirds cyclical, one-third non-cyclical."],
        ["Classification", "**Cardiff**: cyclical, non-cyclical, extramammary (chest wall). **ANDI**: early reproductive (fibroadenoma), mature (cyclical mastalgia, nodularity), involution (cysts, sclerosing adenosis, duct ectasia)."],
        ["Causes", "Cyclical: end-organ sensitivity to normal hormones. Non-cyclical: duct ectasia, cyst, fat necrosis, mastitis, rarely cancer. Drugs: COC, **HRT**, SSRIs, spironolactone, digoxin. Chest wall: **Tietze**, **Mondor**, zoster, angina, GERD."],
        ["Pathophysiology", "Luteal-phase oestrogen/progesterone cause stromal oedema and acinar growth; normal hormone levels with **increased tissue sensitivity**; tamoxifen blocks ER, danazol suppresses gonadotrophins."],
        ["History", "Site, character, **relation to cycle (Cardiff pain chart 2 cycles)**, days per month (significant if over 7), impact; lump, discharge, skin change, fever, lactation, drugs, family history."],
        ["Examination", "Full CBE with chaperone, axilla, supraclavicular fossa; **chest-wall test** lying on side; fibroadenosis = diffuse tender nodularity; fibroadenoma = **breast mouse**; cyst = smooth tense lump."],
        ["Investigations", "Cyclical pain with normal CBE: **no imaging**. Focal pain/lump: **USG under 30**, USG with or without mammography 30-39, **mammography plus USG 40 or over** (ACR; NCCN mammography from 30); **core biopsy** of solid lesion; BI-RADS 3 = 2% or less, 6-month follow-up."],
        ["Triple assessment", "Clinical + imaging + pathology; all three concordant benign gives over **99%** certainty; any discordance means excision or repeat biopsy."],
        ["First-line treatment", "**Reassurance**, well-fitted bra (sports bra for exercise), **diclofenac 1% gel 3-4 times a day**, paracetamol; stop/adjust HRT or COC; pain diary 3 months."],
        ["Second-line", "**Tamoxifen 10 mg daily or day 15-25 for 3-6 months** (70-90% relief); **danazol 100-200 mg daily**; ormeloxifene 30 mg alternate days 12 weeks (Indian RCTs); goserelin 3.6 mg monthly up to 6 months (specialist). Contraception with all."],
        ["Not recommended", "**Evening primrose oil**, vitamin E, B6, bromocriptine, mastectomy for pain."],
        ["Benign lumps", "**Fibroadenoma** 15-30: observe if under 3 cm and concordant; excise if larger or growing. **Cyst** 35-50: aspirate; cytology only if blood-stained. **Phyllodes** 40-50, over 5 cm, rapid: wide excision with margin."],
        ["Mastitis / abscess", "Lactational: continue feeding, cold packs, NSAID; **cloxacillin 500 mg QID 10-14 days** if bacterial; abscess: **USG-guided aspiration**, I and D if large. Admit if septic."],
        ["Referral and programme", "Urgent: lump at 30 or over, skin or nipple change, bloody single-duct discharge, inflammatory picture. **NP-NCD**: CBE every 5 years 30-65 at Ayushman Arogya Mandir; PM-JAY covers cancer care."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Breast pain in the OPD - from history to plan",
        steps: [
          { label: "History and Cardiff pain chart", detail: "Relation to cycle, days per month, impact; drugs; family history" },
          { label: "Full clinical breast examination", detail: "Both breasts, axillae, supraclavicular fossae; chest-wall test on her side" },
          { label: "Lump, skin or nipple change?", detail: "Yes: triple assessment - USG under 30, mammography plus USG at 40 or over, core biopsy", tone: "decision" },
          { label: "Chest-wall or referred pain?", detail: "Tietze, Mondor, zoster; ECG if exertional or cardiac risk", tone: "decision" },
          { label: "Cyclical or non-cyclical, normal CBE", detail: "No imaging needed; explain pain is not a sign of cancer", tone: "good" },
          { label: "Red flags", detail: "Hard fixed lump, peau d'orange, bloody discharge, red breast without fever - urgent referral", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Mastalgia treatment ladder",
        steps: [
          { label: "Reassurance and bra fitting", detail: "Settles most mild to moderate pain", tone: "good" },
          { label: "Topical NSAID and paracetamol", detail: "Diclofenac 1% gel 3-4 times a day; review drugs (HRT, COC, SSRIs); 3-month pain diary" },
          { label: "Tamoxifen 10 mg (off-label)", detail: "Daily or day 15-25 for 3-6 months; contraception; VTE caution" },
          { label: "Danazol or ormeloxifene", detail: "Danazol 100-200 mg daily 2-3 months; ormeloxifene 30 mg alternate days 12 weeks", tone: "warn" },
          { label: "Goserelin (specialist only)", detail: "3.6 mg SC monthly, maximum about 6 months; bone loss", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Fibroadenoma, fibroadenosis, cyst and phyllodes",
        columns: ["Feature", "Fibroadenoma", "Fibroadenosis", "Cyst", "Phyllodes"],
        rows: [
          ["Age", "15-30", "25-45", "35-50", "40-50"],
          ["Lump", "Smooth, very mobile", "Diffuse nodularity", "Smooth, tense, sudden", "Large, bosselated, rapid"],
          ["Pain", "Painless", "Cyclical tenderness", "Often tender", "Painless"],
          ["Key test", "USG and core biopsy", "None if CBE normal", "USG and aspiration", "Core biopsy"],
          ["Treatment", "Observe or excise", "Reassure, bra, NSAID", "Aspirate", "Wide local excision"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Mastalgia** is breast pain or tenderness, the commonest breast complaint in women.",
            "About **two-thirds is cyclical** and one-third non-cyclical.",
            "Pain alone is cancer in **under 2%** of women.",
            "**Fibroadenosis** (fibrocystic change) is a normal variant, not a disease.",
            "India: breast cancer is the **commonest cancer in women**, about 1.9 lakh new cases yearly (GLOBOCAN 2022).",
            "NFHS-5: under **1%** of women aged 30-49 ever had a breast examination.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Cardiff**: cyclical, non-cyclical and extramammary (chest-wall) pain.",
            "**ANDI early reproductive (15-25)**: fibroadenoma and adolescent hypertrophy.",
            "**ANDI mature (25-40)**: cyclical mastalgia and nodularity.",
            "**ANDI involution (35-55)**: cysts, sclerosing adenosis, duct ectasia, periductal mastitis.",
            "**Giant fibroadenoma** is over 5 cm; phyllodes is graded benign, borderline or malignant.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Hormone levels are normal; breast tissue is **over-sensitive** to oestrogen, progesterone and prolactin.",
            "Luteal-phase stromal oedema and acinar growth cause **premenstrual** pain and lumpiness.",
            "**Tamoxifen** blocks the oestrogen receptor; **danazol** suppresses gonadotrophins.",
            "Fibroadenoma is a **fibroepithelial** tumour of a whole lobule.",
            "**Atypical hyperplasia** raises cancer risk 4-5 times; simple cysts do not.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Cyclical**: bilateral, diffuse, heavy, upper-outer quadrant, worst before periods, age 30-40.",
            "**Non-cyclical**: unilateral, focal, burning or stabbing, age 40-50.",
            "**Chest-wall** pain worsens with movement and is reproduced by pressing the ribs.",
            "Use the **Cardiff pain chart** for 2 cycles; significant pain lasts over 7 days a month.",
            "Ask about lump, **nipple discharge**, skin change, fever, lactation, drugs and family history.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Do a full **clinical breast examination** with a chaperone, including axilla and supraclavicular fossa.",
            "**Fibroadenosis**: tender diffuse nodularity without a dominant lump; re-examine after the period.",
            "**Fibroadenoma**: smooth, rubbery, very mobile painless lump, the breast mouse.",
            "**Tietze**: tender swollen costochondral junctions; **Mondor**: tender cord of thrombosed vein.",
            "**Cancer signs**: hard fixed lump, skin dimpling, peau d'orange, new nipple retraction.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Cyclical pain with a normal examination needs **no imaging**.",
            "Focal pain or lump: **ultrasound under 30**, mammography plus ultrasound at 40 or over.",
            "NCCN starts diagnostic mammography at **30**; ACR at 40, with either test at 30-39.",
            "**Triple assessment**: clinical, imaging and core biopsy must all agree.",
            "**BI-RADS 3** means malignancy 2% or less; repeat imaging at 6 months.",
            "Cyst fluid goes for **cytology only if blood-stained**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Reassurance** after a normal examination is the main treatment.",
            "A **well-fitted supportive bra**, sports bra for exercise, soft bra at night.",
            "**Diclofenac 1% gel** 3-4 times a day on the painful area.",
            "Review drugs: lower HRT oestrogen, change progestogen, or consider tibolone.",
            "**Evening primrose oil**, vitamin E and bromocriptine are not recommended.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Tamoxifen 10 mg** daily or day 15-25 for 3-6 months; best hormonal option.",
            "**Danazol 100-200 mg** daily; watch weight gain, acne, hirsutism and voice change.",
            "**Ormeloxifene 30 mg** on alternate days for 12 weeks is used in India.",
            "**Goserelin** 3.6 mg monthly only under a specialist, up to 6 months.",
            "All hormonal options need **non-hormonal contraception**.",
            "**Fibroadenoma**: observe if under 3 cm and concordant; excise if larger or growing.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Lactational mastitis: **keep breastfeeding**, cold packs, NSAID, avoid deep massage.",
            "Bacterial mastitis: **cloxacillin 500 mg QID** or cephalexin for 10-14 days.",
            "Abscess: **ultrasound-guided aspiration** first; incision and drainage if large or skin thin.",
            "Admit for **sepsis**, spreading cellulitis, skin necrosis or failed oral antibiotics.",
            "Red breast without fever not settling on antibiotics: biopsy for **inflammatory cancer**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Urgent referral**: unexplained lump at 30 or over, skin change, nipple change at 50 or over.",
            "Review mastalgia at **3 months** with the pain chart.",
            "Phyllodes needs **wide excision** with a clear margin, not enucleation.",
            "**NP-NCD**: clinical breast examination every 5 years for women 30-65.",
            "Teach **breast awareness**: report any new lump, skin or nipple change.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for mastalgia and breast infection",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Diclofenac 1% gel", "Topical, 3-4 times a day", "Painful phase; review at 3 months", "Local irritation"],
            ["Tamoxifen", "10 mg oral daily or day 15-25", "3-6 months", "Hot flushes, VTE, teratogenic - contraception"],
            ["Danazol", "100-200 mg oral daily", "2-3 months, then luteal only", "Androgenic effects, voice change, virilises fetus"],
            ["Ormeloxifene", "30 mg oral alternate days", "12 weeks", "Delayed periods; avoid in PCOS, liver disease"],
            ["Goserelin", "3.6 mg SC every 28 days", "Up to 6 months", "Menopausal symptoms, bone loss"],
            ["Cloxacillin", "500 mg oral QID", "10-14 days", "Rash, diarrhoea; penicillin allergy - clindamycin 300 mg QID"],
          ],
        },
        {
          heading: "ANDI classification",
          columns: ["Phase", "Normal process", "Aberration", "Disease"],
          rows: [
            ["Early reproductive (15-25)", "Lobule formation", "Fibroadenoma", "Giant fibroadenoma"],
            ["Mature (25-40)", "Cyclical change", "Cyclical mastalgia, nodularity", "Incapacitating mastalgia"],
            ["Involution (35-55)", "Lobular and ductal involution", "Cysts, sclerosing adenosis, duct ectasia", "Periductal mastitis, atypical hyperplasia"],
          ],
        },
        {
          heading: "Differential diagnosis of breast pain",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Cyclical mastalgia", "Bilateral, premenstrual", "Pain chart only"],
            ["Cyst", "Sudden smooth tender lump, 35-50", "Ultrasound, aspiration"],
            ["Mastitis or abscess", "Lactating, fever, red wedge", "Ultrasound for abscess"],
            ["Inflammatory cancer", "Peau d'orange, no fever", "Imaging and biopsy"],
            ["Tietze syndrome", "Tender costochondral swelling", "Clinical"],
            ["Angina", "Exertional left chest pain", "ECG, troponin"],
          ],
        },
      ],
      remember: [
        "**Pain alone is rarely cancer**: reassure after a normal examination.",
        "**Cardiff 3**: cyclical, non-cyclical, chest wall.",
        "**ANDI ages 15-25-40-55**: fibroadenoma, nodularity, cysts.",
        "**Reassure, bra, gel** before any hormone.",
        "**Tamoxifen 10 mg beats danazol**; both need contraception.",
        "**Breast mouse** = fibroadenoma; over 5 cm and fast = phyllodes.",
        "**Under 30 ultrasound, 40 and over mammography plus ultrasound**.",
        "**Never evening primrose oil** as treatment.",
      ],
    },
  },
};

export default revision;
