import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-hyperprolactinaemia-galactorrhoea": {
    checked: "2026-12",
    updated: [
      "Pituitary Society consensus 2023: cabergoline stays first choice; surgery can be discussed earlier for selected small or well-circumscribed tumours.",
      "Pituitary Society 2023: ask about impulse control disorders in everyone on a dopamine agonist.",
      "European Society of Endocrinology 2021: watch large tumours closely in pregnancy and consider restarting the agonist if they grow.",
    ],
    master: {
      heading: "Galactorrhoea and hyperprolactinaemia on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Prolactin above about 25 ng/mL; galactorrhoea is milky discharge unrelated to pregnancy or lactation"],
        ["Mechanism", "Dopamine is the brake through D2 receptors; high prolactin lowers kisspeptin, GnRH, LH, FSH and oestrogen"],
        ["Causes", "Pregnancy, drugs, prolactinoma, stalk effect, hypothyroidism, CKD, chest wall lesions, idiopathic, macroprolactin"],
        ["Drugs", "Risperidone, amisulpride, haloperidol, levosulpiride, domperidone, metoclopramide, methyldopa, verapamil, SSRIs, opioids"],
        ["Symptoms", "Amenorrhoea, infertility, milk, dryness, low libido; headache and field loss with a macroadenoma"],
        ["Examination", "Pregnancy, breasts, visual fields, thyroid, chest wall, signs of acromegaly"],
        ["First tests", "hCG, prolactin (repeat if mild), TSH, creatinine, drug review"],
        ["Next tests", "Macroprolactin if few symptoms; MRI pituitary if unexplained; 1:100 dilution if large tumour"],
        ["Level clue", "25-100 drugs, stalk or micro; over 200-250 macroprolactinoma"],
        ["Treatment", "Remove the cause; cabergoline 0.25 mg twice weekly, up to 0.5-1 mg twice weekly"],
        ["Antipsychotic", "Work with the psychiatrist: reduce, switch, or add aripiprazole; never stop alone"],
        ["Pregnancy", "Microadenoma: stop agonist at positive test; growth 2-3%. Macroadenoma: 20-30%, specialist plan"],
        ["Refer now", "Visual loss, thunderclap headache, eye palsy, adrenal crisis; bloody single-duct discharge to breast clinic"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up of galactorrhoea or raised prolactin",
        steps: [
          { label: "Pregnancy test", detail: "Positive: antenatal care, no prolactin test", tone: "decision" },
          { label: "Check the discharge", detail: "Bloody, one-sided or single duct: breast imaging", tone: "warn" },
          { label: "Review every drug", detail: "Antipsychotic, levosulpiride, domperidone, methyldopa" },
          { label: "Prolactin, TSH, creatinine", detail: "Repeat prolactin if under about 100 ng/mL" },
          { label: "Few symptoms? Test macroprolactin", detail: "PEG recovery under 40% confirms; no treatment", tone: "decision" },
          { label: "Still raised: MRI pituitary with contrast", detail: "At once if visual loss, headache or over 100 ng/mL" },
          { label: "Macroadenoma", detail: "Perimetry, cortisol, free T4, IGF-1; dilute sample 1:100", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          { label: "Remove the cause", detail: "Stop prokinetic, treat hypothyroidism", tone: "good" },
          { label: "Watch", detail: "Symptom-free microadenoma with regular periods" },
          { label: "Cabergoline 0.25 mg twice weekly", detail: "Raise every 4 weeks to 0.5-1 mg twice weekly" },
          { label: "Bromocriptine alternative", detail: "1.25 mg at night, up to 2.5 mg two or three times daily" },
          { label: "Transsphenoidal surgery", detail: "Intolerance, resistance, apoplexy, vision not improving", tone: "warn" },
          { label: "Radiotherapy", detail: "Only after drugs and surgery fail" },
        ],
      },
      {
        kind: "compare",
        heading: "Microprolactinoma versus macroprolactinoma",
        columns: ["Point", "Micro", "Macro"],
        rows: [
          ["Size", "Under 10 mm", "10 mm or more"],
          ["Prolactin", "Usually 50-200", "Over 200-250"],
          ["Presents with", "Periods, milk, infertility", "Headache, visual loss"],
          ["Treat", "If symptoms", "Always"],
          ["Growth in pregnancy", "2-3%", "20-30%"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Hyperprolactinaemia** is prolactin above about **25 ng/mL** in a non-pregnant woman.",
          "**Galactorrhoea** is milky discharge not due to pregnancy or breastfeeding.",
          "Up to half of women with galactorrhoea have a **normal prolactin**.",
          "Prolactinoma makes up about **40%** of pituitary adenomas; most women have a microadenoma.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Physiological**: pregnancy, lactation, stress, sleep, nipple stimulation.",
          "**Antipsychotics**: risperidone, paliperidone, amisulpride and haloperidol raise it most.",
          "**Prokinetics**: levosulpiride, domperidone and metoclopramide are common Indian culprits.",
          "**Other drugs**: methyldopa, verapamil, SSRIs, opioids and oestrogen.",
          "**Disease**: prolactinoma, stalk compression, hypothyroidism, CKD, cirrhosis, chest wall zoster or burns.",
        ] },
        { title: "Pathophysiology", points: [
          "**Dopamine** from the hypothalamus constantly inhibits prolactin through D2 receptors.",
          "Blocked dopamine or a cut stalk lets prolactin **rise**.",
          "High prolactin lowers kisspeptin and **GnRH**, so LH, FSH and oestrogen fall.",
          "**Low oestrogen** causes amenorrhoea, dryness and bone loss.",
          "High TRH in **hypothyroidism** also stimulates prolactin.",
        ] },
        { title: "Clinical features", points: [
          "Ask about periods, fertility, **headache**, vision, thyroid symptoms and every drug.",
          "Milk comes from **many ducts on both sides**.",
          "Field loss starts in the upper outer quadrants, then **bitemporal hemianopia**.",
          "Look for goitre, chest wall scars and signs of **acromegaly**.",
        ] },
        { title: "Differential diagnosis", points: [
          "**Bloody or single-duct** discharge means papilloma or cancer until excluded.",
          "**Non-functioning adenoma**: large mass with prolactin usually under 100 ng/mL.",
          "**Macroprolactin**: high level, regular periods, no milk.",
          "**PCOS**: hirsutism with normal or slightly raised prolactin.",
        ] },
        { title: "Investigations", points: [
          "First **hCG**, then prolactin, TSH and creatinine.",
          "Repeat a **mild rise** on a calm day before labelling her.",
          "**MRI pituitary with contrast** if no other cause is found.",
          "Large tumour with modest prolactin: repeat at **1:100 dilution** for the hook effect.",
          "Macroadenoma needs **perimetry** and all pituitary hormones.",
        ] },
        { title: "Treatment - first line", points: [
          "Remove the **cause** first: stop the prokinetic, replace thyroxine.",
          "**Cabergoline 0.25 mg twice weekly** with food at bedtime, raised every 4 weeks.",
          "**Bromocriptine 1.25 mg at night**, up to 2.5 mg two or three times daily.",
          "Warn about nausea, fainting and **impulse control** problems.",
          "Antipsychotic cause: **never stop it alone**; switch or add aripiprazole with the psychiatrist.",
        ] },
        { title: "Treatment - next steps", points: [
          "Check prolactin **4 weeks** after each dose change.",
          "Echocardiogram yearly if the dose is **over 2 mg a week**.",
          "Consider tapering after **2 years** of normal prolactin and no visible tumour.",
          "**Surgery** for resistance, intolerance, apoplexy or vision that does not improve.",
        ] },
        { title: "Special groups", points: [
          "**Pregnancy with microadenoma**: stop the agonist at the positive test.",
          "**Do not measure prolactin** in pregnancy; ask about headache and vision.",
          "Breastfeeding is **allowed**.",
          "Ovulation may return before a period, so discuss **contraception** early.",
        ] },
        { title: "Complications and red flags", points: [
          "**Apoplexy**: sudden headache, visual loss, eye palsy; give hydrocortisone 100 mg IV first.",
          "**Falling vision** needs same-day referral.",
          "Watery nasal discharge on treatment may be a **CSF leak**.",
          "Refer every **macroadenoma** and unexplained prolactin over 100 ng/mL.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cabergoline", "0.25 mg oral twice weekly, up to 0.5-1 mg twice weekly", "At least 2 years, then review", "Nausea, dizziness, impulse control disorder; valve disease"],
            ["Bromocriptine", "1.25 mg oral at night, up to 2.5 mg two or three times daily", "Long term or until pregnant", "Fainting, nausea; avoid in psychosis and pre-eclampsia"],
            ["Levothyroxine", "1.6 microgram/kg oral daily", "Lifelong if hypothyroid", "Steroid first if hypopituitary"],
            ["Aripiprazole add-on", "5-10 mg oral daily", "By psychiatrist", "Restlessness; may unsettle psychosis"],
            ["Hydrocortisone", "100 mg IV, then 50 mg 6-hourly", "Until stable", "Give before imaging in apoplexy"],
          ],
        },
        {
          heading: "Prolactin level and likely cause",
          columns: ["Level (ng/mL)", "Likely cause", "Action"],
          rows: [
            ["25-100", "Stress, drug, hypothyroidism, stalk effect, micro", "Repeat, TSH, drug review"],
            ["100-200", "Microprolactinoma, drug, pregnancy", "MRI unless pregnant"],
            ["Over 200-250", "Macroprolactinoma, risperidone", "MRI and fields"],
            ["High, no symptoms", "Macroprolactin", "PEG test"],
          ],
        },
        {
          heading: "Which antipsychotic?",
          columns: ["Prolactin effect", "Drugs"],
          rows: [
            ["High", "Risperidone, paliperidone, amisulpride, haloperidol"],
            ["Mild or brief", "Olanzapine"],
            ["Low", "Quetiapine, clozapine"],
            ["Lowers it", "Aripiprazole"],
          ],
        },
      ],
      remember: [
        "First test is **hCG**; second is her medicine bag.",
        "**PROLACTIN**: Pregnancy, Renal, Oestrogen, Low thyroid, Antipsychotics, Chest wall, Tumour, Idiopathic, Neurogenic stalk.",
        "Cut the stalk: all anterior pituitary hormones fall **except prolactin**.",
        "Big tumour, small prolactin: **hook effect or stalk effect**.",
        "Growth in pregnancy: **micro 2-3%, macro 20-30%**.",
        "**Cabergoline before surgery**, even with field loss, if vision is watched closely.",
        "**Levosulpiride with a PPI** is the hidden OPD cause.",
      ],
    },
  },
};

export default revision;
