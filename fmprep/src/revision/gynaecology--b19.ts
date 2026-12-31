import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"gynaecology-genitourinary-syndrome-menopause": {
  checked: "2026-12",
  updated: [
    "AUA/SUFU/AUGS 2025: vaginal oestrogen recommended for GSM with recurrent UTI; no fixed hormonal ladder",
    "NICE NG23 November 2024: roles for ospemifene and prasterone; no vaginal laser outside a randomised trial",
    "FDA November 2025 and 2026: broad boxed warnings being removed from menopausal hormone products, including vaginal oestrogen",
  ],
  master: {
    heading: "GSM in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Genital, sexual and urinary effects of low sex steroids"],
      ["Mechanism", "Thin lining, less glycogen, fewer lactobacilli, pH above 4.5"],
      ["Symptoms", "Dryness, dyspareunia, urgency, dysuria and recurrent UTI"],
      ["Signs", "Pale smooth walls, petechiae and narrowed introitus"],
      ["Diagnosis", "Clinical; exclude infection, dermatosis and cancer"],
      ["Bleeding", "Ultrasound and tissue if endometrium is over 4 mm or bleeding persists"],
      ["Moisturiser", "2-3 times weekly; lubricant during sex"],
      ["Vaginal oestrogen", "Estriol 0.5 mg or oestradiol 10 microgram nightly for 2 weeks, then twice weekly"],
      ["Progestogen", "Not routinely needed with low-dose vaginal treatment"],
      ["Recurrent UTI", "Use vaginal, not systemic, oestrogen for prevention"],
      ["Ospemifene", "60 mg oral daily with food; avoid prior VTE"],
      ["Breast cancer", "Non-hormonal first; specialist plan with aromatase inhibitor"],
      ["Follow-up", "6-12 weeks, then yearly; investigate all bleeding"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Dryness, pain or urgency after menopause",
      steps: [
        { label: "Ask about bleeding and blood in urine", detail: "Either needs its own urgent work-up", tone: "warn" },
        { label: "Examine with consent", detail: "Look for atrophy, infection, plaque, ulcer, mass and prolapse" },
        { label: "Is infection likely?", detail: "Test discharge or culture urine if symptoms fit", tone: "decision" },
        { label: "Diagnose GSM clinically", detail: "No routine FSH or oestradiol test" },
        { label: "Score the worst symptom 0-3", detail: "Set a goal and review at 6-12 weeks", tone: "good" },
      ],
    },
    {
      kind: "flow",
      heading: "Choosing treatment by need",
      caption: "Hormonal options are choices, not a fixed ladder",
      steps: [
        { label: "Basic care", detail: "Moisturiser 2-3 times weekly, lubricant and no irritants" },
        { label: "Breast cancer history?", detail: "Non-hormonal first; involve specialist if on aromatase inhibitor", tone: "decision" },
        { label: "Low-dose vaginal oestrogen", detail: "Nightly for 2 weeks, then twice weekly", tone: "good" },
        { label: "Vaginal route impractical?", detail: "Ospemifene 60 mg daily if no VTE or bleeding", tone: "decision" },
        { label: "Not better by 12 weeks", detail: "Check technique, pelvic floor and diagnosis; refer", tone: "warn" },
      ],
    },
    {
      kind: "compare",
      heading: "Vaginal oestrogen and ospemifene",
      columns: ["Feature", "Vaginal oestrogen", "Ospemifene"],
      rows: [
        ["Route", "Local", "Oral"],
        ["Usual dose", "Estriol 0.5 mg or oestradiol 10 microgram", "60 mg daily with food"],
        ["Best use", "GSM and recurrent UTI prevention", "Vaginal treatment impractical"],
        ["Main concern", "New bleeding", "Clots, flushes and bleeding"],
        ["Routine progestogen", "No", "No"],
      ],
    },
  ],
  notes: {
    sections: [
      { title: "Definition and key facts", points: ["**GSM** affects the vulva, vagina, urethra and bladder.", "Its domains are **genital, sexual and urinary**.", "Unlike flushes, GSM often **persists or worsens**.", "A Delhi hospital study found urogenital symptoms in **67%** of 200 women."] },
      { title: "Causes and risk factors", points: ["Natural or **surgical menopause** is the usual cause.", "**Aromatase inhibitors** and GnRH analogues can cause severe symptoms.", "Pelvic **radiotherapy** adds scarring and narrowing.", "Soap, douches, smoking and pads make irritation worse."] },
      { title: "Pathophysiology", points: ["Low oestrogen makes the lining **thin and fragile**.", "Less glycogen means fewer **lactobacilli** and less acid.", "Vaginal pH rises above **4.5**, helping enteric bacteria grow.", "Less blood flow reduces **lubrication** and elasticity."] },
      { title: "Clinical features", points: ["Ask directly about **dryness, sex and bladder symptoms**.", "Look for pale walls, lost rugae and **petechiae**.", "A small lubricated **speculum** reduces pain.", "**Postmenopausal bleeding** must never be assumed to be atrophy."] },
      { title: "Differential diagnosis", points: ["**Lichen sclerosus** has white plaques and loss of normal shape.", "**Candida** causes itch and curdy discharge, usually with normal pH.", "**BV** also has high pH, so look for clue cells.", "**Vestibulodynia** causes focal pain on light touch."] },
      { title: "Investigations", points: ["Diagnosis is **clinical**; routine hormone tests are not needed.", "Culture urine when symptoms suggest **UTI**.", "Bleeding with endometrium over **4 mm** needs tissue.", "Biopsy a persistent **suspicious vulval lesion**."] },
      { title: "Treatment - first line", points: ["Use a **moisturiser** 2-3 times weekly and lubricant during sex.", "Give **estriol 0.5 mg** nightly for 2 weeks, then twice weekly.", "**Oestradiol 10 microgram** follows the same schedule.", "Low-dose local treatment needs no routine **progestogen**.", "Vaginal oestrogen also lowers future **UTI** risk."] },
      { title: "Treatment - next steps", points: ["**Ospemifene** is 60 mg by mouth daily with food.", "Avoid ospemifene after **VTE** or with unexplained bleeding.", "**Prasterone** is a 6.5 mg vaginal pessary nightly.", "Do not offer **laser** outside a randomised trial."] },
      { title: "Special groups", points: ["After breast cancer, begin with **non-hormonal** care.", "Vaginal oestrogen may be considered if symptoms **persist**.", "**Aromatase inhibitor** users need a specialist decision.", "Observational studies are reassuring but cannot prove **complete safety**."] },
      { title: "Referral and follow-up", points: ["Review at **6-12 weeks**, then yearly if well.", "No routine **endometrial scan** is needed without bleeding.", "Refer bleeding, ulcer, mass, haematuria or severe **stenosis**.", "Poor response at 12 weeks needs a fresh look at the **diagnosis**."] },
    ],
    tables: [
      {
        heading: "Drugs",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Estriol cream", "0.5 mg vaginally", "Nightly 2 weeks, then twice weekly", "Irritation; investigate bleeding"],
          ["Oestradiol tablet", "10 microgram vaginally", "Nightly 2 weeks, then twice weekly", "Spotting or discharge"],
          ["Prasterone", "6.5 mg pessary nightly", "Review at 12 weeks", "Discharge; limited access"],
          ["Ospemifene", "60 mg oral daily with food", "Review at 12 weeks", "Flushes and clots; avoid fluconazole"],
        ],
      },
      {
        heading: "Look-alikes",
        columns: ["Condition", "Best clue", "Key test"],
        rows: [
          ["GSM", "Dry pale walls", "Clinical diagnosis"],
          ["Candidiasis", "Curdy discharge", "Microscopy"],
          ["BV", "Fishy discharge", "Clue cells"],
          ["Lichen sclerosus", "White plaques", "Biopsy if unsure"],
          ["Cancer", "Bleeding, mass or ulcer", "Imaging and biopsy"],
        ],
      },
      {
        heading: "Numbers to remember",
        columns: ["Item", "Number"],
        rows: [
          ["Vaginal pH in GSM", "Often above 4.5"],
          ["Vaginal Health Index", "15 or less supports atrophy"],
          ["Recurrent UTI", "2 in 6 months or 3 in 12 months"],
          ["Endometrium in bleeding", "Over 4 mm needs tissue"],
          ["First review", "6-12 weeks"],
        ],
      },
    ],
    remember: [
      "**Three rooms**: vagina, bedroom and bladder.",
      "**Flushes fade; GSM stays.**",
      "**Two weeks nightly, then twice weekly.**",
      "**Moisturiser for days, lubricant for sex.**",
      "**Local for GSM, systemic for flushes.**",
      "**Oral ospemifene**: think clots.",
      "**Bleeding means investigate**, not increase the cream.",
    ],
  },
},
};

export default revision;
