import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"neurology-idiopathic-intracranial-hypertension": {
    checked: "2026-12",
    updated: [
      "Exenatide trial (Brain 2023): lowered intracranial pressure; not yet standard treatment",
      "Observational study (AJNR 2026): stenting is an alternative to shunting in selected patients; UK randomised trial still running",
      "UK consensus 2018 and EHF 2018 remain the working guidelines",
    ],
    master: {
      heading: "Idiopathic intracranial hypertension: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Raised pressure with papilloedema, normal imaging, open venous sinuses and normal CSF"],
        ["Who", "Obese women aged 15-44 years, often with recent weight gain"],
        ["Drug triggers", "Tetracyclines, isotretinoin, vitamin A, lithium, growth hormone, steroid withdrawal"],
        ["Symptoms", "Headache, vision greying on bending, pulsatile tinnitus, double vision"],
        ["Signs", "Bilateral papilloedema, enlarged blind spot, sixth nerve palsy"],
        ["Exclude", "Venous sinus thrombosis, mass, meningitis, malignant hypertension, drusen"],
        ["First test", "MRI brain with MR venography within 24 hours"],
        ["Then", "Lumbar puncture lying on the side: 25 cm CSF or more, normal contents"],
        ["Vision tests", "Formal perimetry, OCT, disc photographs"],
        ["Main treatment", "Weight loss, about 15% for remission"],
        ["Drug", "Acetazolamide 250-500 mg twice daily, up to 4 g/day"],
        ["Vision threatened", "Urgent shunt, sheath fenestration or stent"],
        ["Follow-up", "Fields, discs, weight, electrolytes; 1-4 weeks if severe, 3-6 months if stable"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Bilateral disc swelling",
        steps: [
          { label: "Measure BP and check vision", detail: "180/120 mmHg or more: hypertensive emergency", tone: "warn" },
          { label: "MRI with MR venography in 24 hours", detail: "CT with CT venography if no MRI", tone: "neutral" },
          { label: "Mass, hydrocephalus or thrombosis?", detail: "Treat that cause", tone: "decision" },
          { label: "Normal imaging: lumbar puncture", detail: "On the side, legs relaxed, with manometer", tone: "neutral" },
          { label: "25 cm CSF or more with normal CSF", detail: "Diagnosis is IIH", tone: "good" },
          { label: "Formal fields decide urgency", detail: "Fast loss: surgery within days", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder",
        steps: [
          { label: "Weight loss for all with high BMI", detail: "Stop trigger drugs; treat anaemia, sleep apnoea", tone: "good" },
          { label: "Acetazolamide", detail: "250-500 mg twice daily, up to 4 g/day", tone: "neutral" },
          { label: "Topiramate if migraine features", detail: "25 mg to 50 mg twice daily; contraception", tone: "neutral" },
          { label: "Bariatric surgery", detail: "BMI 35 or more, slow benefit", tone: "decision" },
          { label: "Shunt, fenestration or stent", detail: "Vision threatened", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "IIH or venous sinus thrombosis",
        columns: ["Feature", "IIH", "Venous sinus thrombosis"],
        rows: [
          ["Setting", "Obesity, weight gain", "Puerperium, contraceptive, dehydration"],
          ["Seizure or weakness", "Absent", "Common"],
          ["Venography", "Open, may be narrowed", "Clot"],
          ["Treatment", "Weight loss, acetazolamide", "Anticoagulation"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Raised pressure with **papilloedema, normal imaging and normal CSF**.", "Typical patient: **obese woman aged 15-44** with recent weight gain.", "It is not benign: it can cause **permanent blindness**.", "It is a diagnosis of **exclusion**."] },
        { title: "Causes and risk factors", points: ["**Obesity** and recent weight gain are the main risks.", "Drugs: **tetracyclines, isotretinoin, vitamin A**, lithium, growth hormone.", "**Stopping steroids** can trigger it.", "Look for severe **anaemia** and sleep apnoea.", "Never combine a tetracycline with isotretinoin."] },
        { title: "Pathophysiology", points: ["CSF is absorbed poorly and **venous pressure** is high.", "High pressure narrows the **transverse sinus**, which raises pressure further.", "Pressure in the optic nerve sheath causes **disc swelling**, then nerve fibre loss.", "**Side vision goes first**; sharp vision goes late."] },
        { title: "Clinical features", points: ["**Headache** in most, often migraine-like.", "Vision **greys out for seconds** on bending.", "**Whooshing** in the ears in time with the pulse.", "Double vision from **sixth nerve palsy**, a false localising sign.", "Fever, seizure or weakness means **another diagnosis**."] },
        { title: "Examination", points: ["Look at the **fundus** in every new headache.", "**Measure BP** to exclude malignant hypertension.", "Check acuity, colour, pupils and fields in **each eye**.", "**Frisen grade** 0-5 describes disc swelling."] },
        { title: "Investigations", points: ["**MRI with MR venography** within 24 hours.", "**Lumbar puncture only after imaging**.", "Opening pressure **25 cm CSF or more**, with normal cells, protein and glucose.", "MRI signs: **empty sella**, flat globe, wide nerve sheath, sinus stenosis.", "**Formal field test** is the key follow-up test."] },
        { title: "Treatment - first line", points: ["**Weight loss** is the only disease-modifying treatment.", "About **15%** loss may bring remission.", "**Acetazolamide** 250-500 mg twice daily, up to 4 g/day.", "**Topiramate** if headache is migraine-like; needs contraception.", "Avoid long-term steroids, opioids and repeated lumbar puncture."] },
        { title: "Inpatient / emergency care", points: ["**Falling vision**: admit the same day.", "Options: **shunt, optic nerve sheath fenestration**, venous stent.", "Lumbar drain is only a **bridge**.", "Never operate for **headache alone**."] },
        { title: "Special groups", points: ["Pregnancy: exclude **venous thrombosis**; **no topiramate**.", "Acetazolamide is usually avoided in the **first trimester**.", "Men lose vision more often: **check fields more often**.", "Children before puberty are often **not obese**."] },
        { title: "Referral and follow-up", points: ["Refer **any papilloedema the same day**.", "Severe: review in **1-4 weeks**. Stable: every 3-6 months.", "Check fields, discs, weight, electrolytes and mood.", "**Weight regain** brings relapse.", "Exenatide looks promising but is **not yet standard**."] },
      ],
      tables: [
        { heading: "Drugs", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
          ["Acetazolamide", "250-500 mg oral twice daily, up to 4 g/day", "Until discs settle, then taper", "Tingling, low potassium, acidosis, stones"],
          ["Topiramate", "25 mg daily, up to 50 mg twice daily oral", "Months, by headache", "Slow thinking, stones, birth defects"],
          ["Furosemide", "20-40 mg oral daily", "Add-on only", "Low potassium"],
        ] },
        { heading: "Swollen discs: what else?", columns: ["Condition", "Clue", "Test"], rows: [
          ["Venous sinus thrombosis", "Puerperium, seizure", "Venography"],
          ["Tumour or tuberculoma", "Focal signs", "MRI"],
          ["Chronic meningitis", "Fever, weight loss", "CSF"],
          ["Malignant hypertension", "BP 180/120 or more", "BP"],
          ["Disc drusen", "Stable, no symptoms", "OCT, ultrasound"],
        ] },
        { heading: "Criteria", columns: ["Criterion", "Needed"], rows: [
          ["Discs", "Papilloedema"],
          ["Examination", "Normal except cranial nerves"],
          ["Imaging", "Normal, sinuses open"],
          ["CSF", "Normal contents"],
          ["Pressure", "25 cm CSF or more"],
        ] },
      ],
      remember: ["**Image, then needle.**", "**Fields, not acuity**, show if sight is safe.", "Whoosh and grey-out: **think IIH**.", "Sixth nerve palsy: **false localising sign**.", "Weight loss **changes the disease**; acetazolamide **protects the eye**.", "No papilloedema: **no surgery**.", "No diagnosis without **venography**."],
    },
  },
};

export default revision;
