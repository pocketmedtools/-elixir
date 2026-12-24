import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-menopause-non-hormonal": {
    checked: "2026-12",
    updated: [
      "NAMS 2023: fezolinetant and oxybutynin recommended; pregabalin, cooling, exercise and yoga not recommended for flushes",
      "NICE NG23 (November 2024): menopause-specific CBT with or instead of HRT; SSRIs, SNRIs and clonidine not routine first line",
      "FDA December 2024: fezolinetant boxed warning, liver tests at baseline, months 1, 2, 3, 6 and 9",
      "FDA October 2025: elinzanetant 120 mg at bedtime approved; OASIS-4 trial supports use with breast cancer endocrine therapy",
      "India October 2026: press report of CDSCO approval of fezolinetant; confirm label and availability",
    ],
    master: {
      heading: "Non-hormonal menopause care: last-minute master table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Treating menopausal symptoms without systemic oestrogen, when it is contraindicated or declined"],
        ["Who", "Breast cancer, past clot or stroke, liver disease, late first start, patient choice"],
        ["Mechanism", "Low oestrogen, overactive KNDy neurons, neurokinin B at NK3, narrow thermoneutral zone"],
        ["Severity", "Mild: no sweat. Moderate: sweat. Severe: sweat and stops activity"],
        ["Assess", "Flush diary, sleep, PHQ-9, drug list (tamoxifen), BP, weight, vagina, bone risk"],
        ["Mimics", "Thyroid, TB, lymphoma, phaeochromocytoma, carcinoid, hypoglycaemia, drugs"],
        ["Behavioural", "CBT and hypnosis (Level I), weight loss; exercise for general health"],
        ["SSRI or SNRI", "Venlafaxine 37.5 then 75 mg; escitalopram 10-20 mg; paroxetine 7.5 mg but never with tamoxifen"],
        ["Other drugs", "Gabapentin 900-2400 mg/day; oxybutynin 2.5-5 mg twice daily"],
        ["NK antagonists", "Fezolinetant 45 mg daily; elinzanetant 120 mg at bedtime; liver tests"],
        ["Vagina", "Moisturiser 2-3 times weekly plus lubricant; local oestrogen if needed and allowed"],
        ["Bone", "DXA, calcium, vitamin D, resistance exercise; alendronate if osteoporosis"],
        ["Follow-up", "Review at 4 weeks, change class at 4-6 weeks, trial taper at 9-12 months"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Woman with flushes: is non-hormonal treatment right?",
        steps: [
          { label: "Confirm the diagnosis", detail: "Over 45, typical waves, cycle change: no FSH needed" },
          { label: "Exclude mimics", detail: "Fever, weight loss, nodes, tremor, diarrhoea: TSH, chest X-ray, other tests", tone: "warn" },
          { label: "Can she take hormone therapy?", detail: "Under 60 or within 10 years, no breast cancer, clot, stroke, liver disease or bleeding", tone: "decision" },
          { label: "Yes and willing: hormone therapy", detail: "Most effective option", tone: "good" },
          { label: "No or unwilling: non-hormonal plan", detail: "CBT plus one drug matched to her other conditions", tone: "good" },
          { label: "Add vagina, bone and contraception plans", detail: "Flush drugs treat none of these" },
        ],
      },
      {
        kind: "ladder",
        heading: "Non-hormonal treatment ladder",
        steps: [
          { label: "Step 1: explain, CBT, weight loss", detail: "4-6 menopause-specific sessions or self-help" },
          { label: "Step 2: SNRI or SSRI", detail: "Venlafaxine 37.5 mg then 75 mg, or escitalopram 10-20 mg daily" },
          { label: "Or gabapentin if sleep is the problem", detail: "300 mg at night, up to 900 mg a day or more" },
          { label: "Step 3: change class at 4-6 weeks", detail: "Oxybutynin 2.5-5 mg twice daily, or fezolinetant 45 mg daily", tone: "decision" },
          { label: "Liver tests with fezolinetant", detail: "Baseline, months 1, 2, 3, 6 and 9", tone: "warn" },
          { label: "Step 4: specialist", detail: "Elinzanetant, stellate ganglion block, shared decision on hormones" },
        ],
      },
      {
        kind: "compare",
        heading: "Which drug for which woman",
        columns: ["Situation", "Choose", "Avoid"],
        rows: [
          ["On tamoxifen", "Venlafaxine, gabapentin", "Paroxetine, fluoxetine"],
          ["Depressed", "Escitalopram, venlafaxine", "Clonidine"],
          ["Poor sleep, nerve pain", "Gabapentin at night", "Evening SNRI"],
          ["High BP", "Escitalopram", "Venlafaxine"],
          ["Over 65", "CBT, low-dose escitalopram", "Oxybutynin, paroxetine"],
          ["Liver disease", "CBT", "Fezolinetant"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Hot flush**: sudden heat of face, neck and chest with sweating, lasting 1-5 minutes.",
          "**Non-hormonal care** treats symptoms without systemic oestrogen.",
          "Hormone therapy is still the **most effective** treatment for flushes.",
          "Mean menopause age in India is about **46 years**.",
          "Flushes last a median of about **7 years**.",
        ] },
        { title: "Causes and risk factors", points: [
          "Main reasons to avoid hormones: **breast cancer, clot, stroke, liver disease**, unexplained bleeding.",
          "**Tamoxifen, aromatase inhibitors and GnRH analogues** cause severe flushes.",
          "Obesity, smoking, stress and surgical menopause make flushes worse.",
          "Under 40, replace hormones; non-hormonal drugs alone are **not enough**.",
        ] },
        { title: "Pathophysiology", points: [
          "1. Oestrogen falls and **KNDy neurons** become overactive.",
          "2. Excess **neurokinin B** acts on NK3 receptors in the heat centre.",
          "3. The **thermoneutral zone narrows**, so small heat changes trigger sweating.",
          "4. **NK3 blockers** stop the signal; SSRIs and SNRIs widen the zone.",
        ] },
        { title: "Classification that matters", points: [
          "**Mild**: heat without sweating.",
          "**Moderate**: heat with sweating, activity continues.",
          "**Severe**: heat with sweating, activity stops.",
          "Treat on **bother**, using a 7-day diary.",
        ] },
        { title: "Differential diagnosis", points: [
          "**Hyperthyroidism**: constant heat, tremor, weight loss.",
          "**Tuberculosis or lymphoma**: night sweats with fever, weight loss or nodes.",
          "**Carcinoid**: dry flush with diarrhoea and wheeze.",
          "**Phaeochromocytoma**: headache, pallor and high BP in attacks.",
        ] },
        { title: "Treatment - first line", points: [
          "**CBT and clinical hypnosis** have Level I evidence; weight loss also helps.",
          "**Venlafaxine 37.5 mg for one week, then 75 mg daily**.",
          "**Escitalopram 10-20 mg daily**; start 5 mg in older women.",
          "**Gabapentin** 300 mg at night, building to 900 mg a day or more.",
          "Never give **paroxetine or fluoxetine with tamoxifen**.",
          "Vaginal dryness: **moisturiser 2-3 times a week** plus lubricant.",
        ] },
        { title: "Treatment - next steps", points: [
          "Change class if there is no benefit at **4-6 weeks**.",
          "**Oxybutynin 2.5-5 mg twice daily** suits flushes with overactive bladder.",
          "**Fezolinetant 45 mg daily** blocks NK3.",
          "**Elinzanetant 120 mg at bedtime** blocks NK1 and NK3.",
          "**Stellate ganglion block** is a specialist last step.",
        ] },
        { title: "Special groups", points: [
          "**Breast cancer**: venlafaxine or gabapentin; vaginal oestrogen only after moisturisers fail and oncology agrees.",
          "**Over 65**: avoid oxybutynin and paroxetine.",
          "**Kidney disease**: reduce gabapentin; no fezolinetant if severe.",
          "**Bone**: DXA, calcium, vitamin D and exercise, because oestrogen protection is missing.",
        ] },
        { title: "Complications and red flags", points: [
          "**Jaundice or itching on an NK antagonist**: stop and test the liver.",
          "**Serotonin syndrome**: agitation, clonus and fever; admit.",
          "Confusion on an SSRI: check **sodium**.",
          "Any **postmenopausal bleeding** needs urgent assessment.",
        ] },
        { title: "Latest updates", points: [
          "**NAMS 2023** recommends fezolinetant and oxybutynin.",
          "**NICE 2024**: CBT alongside or instead of HRT.",
          "**FDA 2024**: fezolinetant boxed warning for liver injury.",
          "**FDA October 2025**: elinzanetant approved.",
          "Indian approval of fezolinetant was **reported in October 2026**; check the label.",
        ] },
      ],
      tables: [
        {
          heading: "Non-hormonal flush drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Venlafaxine XR", "37.5-75 mg orally daily", "Review at 4 weeks; taper to stop", "Nausea, high BP; fine with tamoxifen"],
            ["Escitalopram", "10-20 mg orally daily", "Review at 4 weeks", "Long QT, low sodium"],
            ["Paroxetine", "7.5 mg at night", "Review at 4 weeks", "Not with tamoxifen"],
            ["Gabapentin", "900-2400 mg/day in divided doses", "Start 300 mg at night, build up", "Drowsy, dizzy; reduce in CKD"],
            ["Oxybutynin", "2.5-5 mg twice daily", "Review at 4 weeks", "Dry mouth, confusion in older women"],
            ["Fezolinetant", "45 mg daily", "While useful", "Liver injury; tests at 0, 1, 2, 3, 6, 9 months"],
            ["Elinzanetant", "120 mg at bedtime", "While useful", "Headache, drowsiness; liver tests at 0 and 3 months"],
          ],
        },
        {
          heading: "Measures: recommended or not for flushes",
          columns: ["Recommended (NAMS 2023)", "Not recommended for flushes"],
          rows: [
            ["CBT, clinical hypnosis", "Paced breathing"],
            ["SSRI, SNRI", "Pregabalin"],
            ["Gabapentin, fezolinetant", "Supplements and herbal remedies"],
            ["Oxybutynin", "Cooling and trigger avoidance"],
            ["Weight loss, stellate ganglion block", "Exercise and yoga (still good for general health)"],
          ],
        },
        {
          heading: "Flush or something else",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Menopause", "Wet flush, 1-5 minutes", "None over 45"],
            ["Thyrotoxicosis", "Constant heat, tremor", "TSH"],
            ["Tuberculosis", "Fever, cough, weight loss", "Chest X-ray, NAAT"],
            ["Carcinoid", "Dry flush, diarrhoea", "Urine 5-HIAA"],
            ["Phaeochromocytoma", "Pallor, headache, high BP", "Metanephrines"],
          ],
        },
      ],
      remember: [
        "**SSGON**: SNRI, SSRI, Gabapentin, Oxybutynin, NK antagonist.",
        "Tamoxifen: **venlafaxine yes, paroxetine no**.",
        "CBT changes **bother**; drugs change **number**.",
        "Fezolinetant liver tests: **0, 1, 2, 3, 6, 9** months.",
        "**Wet flush** is menopause; **dry flush** is carcinoid.",
        "Always write the other three plans: **vagina, bone, contraception**.",
        "Elinzanetant: **E for Evening**, 120 mg at bedtime.",
      ],
    },
  },
};

export default revision;
