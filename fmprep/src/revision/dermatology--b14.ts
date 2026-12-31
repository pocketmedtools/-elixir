import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"dermatology-isotretinoin-practice": {
  checked: "2026-12",
  updated: [
    "MHRA January 2026: second prescriber no longer needed for under-18s; other 2023 safeguards remain",
    "FDA iPLEDGE changes live 15 November 2026: home pregnancy tests may be allowed during and after treatment, not before it",
    "JAMA Dermatology 2023: one-year suicide-related risks each below 0.5% in pooled isotretinoin studies",
    "ACS(I) 2017: many superficial procedures are acceptable during isotretinoin",
  ],
  master: {
    heading: "Isotretinoin in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "13-cis-retinoic acid; shrinks sebaceous glands"],
      ["Indication", "Nodular, scarring or treatment-resistant acne"],
      ["Indian rule", "Dermatologist's prescription, consent, box warning, sale record (CDSCO 2018)"],
      ["Contraindications", "Pregnancy, breastfeeding, tetracycline, liver disease, severe hyperlipidaemia, hypervitaminosis A"],
      ["Dose", "0.5 then up to 1 mg/kg/day with a fatty meal"],
      ["Course total", "120-150 mg/kg plus clear skin"],
      ["Low dose", "0.25-0.4 mg/kg/day; less dryness, longer course, same teratogenicity"],
      ["Contraception", "1 month before, throughout, and after: 1 month UK, 6 months reported on the Indian warning"],
      ["Tests", "Lipids and ALT at baseline and about 8 weeks; pregnancy test monthly"],
      ["Stop limits", "Triglycerides at or above 500 mg/dL; enzymes above 3 times normal"],
      ["Mood", "Score at baseline, ask each visit, stop for suicidal ideas"],
      ["Procedures", "Biopsy, peels and fractional laser accepted; defer dermabrasion and ablative laser about 6 months"],
      ["After care", "Topical adapalene, 1-month pregnancy test, no blood donation for 1 month"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Is this patient ready to start?",
      steps: [
        { label: "Confirm the indication", detail: "Nodules, scars, or failure of correct treatment" },
        { label: "Pregnancy possible?", detail: "Supervised negative test and 1 month of effective contraception", tone: "decision" },
        { label: "Look for stop signs", detail: "Tetracycline, liver disease, severe hyperlipidaemia", tone: "warn" },
        { label: "Record mood and baseline tests", detail: "PHQ-9, fasting lipids, ALT or AST, weight" },
        { label: "Consent and specialist prescription", detail: "Dermatologist's prescription under Indian rules" },
        { label: "Start with a fatty meal", detail: "0.5 mg/kg/day; supply 30 days", tone: "good" },
      ],
    },
    {
      kind: "ladder",
      heading: "Triglycerides on isotretinoin",
      steps: [
        { label: "Below 200 mg/dL", detail: "Continue; no extra test if the 8-week result is normal", tone: "good" },
        { label: "200-399 mg/dL", detail: "Confirm fasting, diet, stop alcohol, repeat" },
        { label: "400-499 mg/dL", detail: "Reduce dose; repeat in 2-4 weeks", tone: "decision" },
        { label: "500 mg/dL or more", detail: "Stop, treat, and check lipase if there is pain", tone: "warn" },
      ],
    },
    {
      kind: "compare",
      heading: "Conventional and low-dose courses",
      columns: ["Feature", "Conventional", "Low dose"],
      rows: [
        ["Daily dose", "0.5-1 mg/kg", "0.25-0.4 mg/kg"],
        ["Best for", "Nodular or scarring acne", "Moderate or relapsing acne"],
        ["Dryness", "Marked", "Milder"],
        ["Relapse", "Less if 120-150 mg/kg is reached", "More if stopped early"],
        ["Pregnancy rules", "Full", "Exactly the same"],
      ],
    },
  ],
  notes: {
    sections: [
      { title: "Definition and key facts", points: ["**Isotretinoin** is 13-cis-retinoic acid, an oral retinoid.", "It shrinks the **sebaceous gland** and cuts sebum by up to 90%.", "Use it for **nodular, scarring** or resistant acne.", "In India it needs a **dermatologist's prescription** and signed consent."] },
      { title: "Pathophysiology", points: ["Less sebum starves **Cutibacterium acnes**; it is not an antibiotic.", "The same lipid loss causes **dry lips, skin and eyes**.", "Higher hepatic **VLDL** output raises triglycerides.", "Excess retinoic acid disturbs **neural crest** cells and damages the embryo."] },
      { title: "Treatment - first line", points: ["Start **0.5 mg/kg/day** with a fatty meal; rise to 1 mg/kg/day.", "Aim for **120-150 mg/kg** in total and clear skin.", "At 60 kg, 120 mg/kg equals **7,200 mg**.", "**Low dose** is 0.25-0.4 mg/kg/day for a longer course.", "Give lip balm, emollient, **eye drops** and sunscreen from the first day."] },
      { title: "Special groups", points: ["Women need effective **contraception 1 month before**, throughout and after treatment.", "UK rules ask for **1 month after**; the Indian warning is reported as 6 months.", "Test for pregnancy **before, monthly and 1 month after**.", "Prefer an **IUCD, LNG-IUS or implant**, or use two methods.", "**Men** need no contraception for fetal safety, but must not share capsules."] },
      { title: "Investigations", points: ["Check **fasting lipids and ALT** before starting and at about 8 weeks.", "A routine **full blood count** is not needed in healthy patients.", "Stop at triglycerides of **500 mg/dL** or more.", "Stop when transaminases exceed **3 times normal**.", "Check **CK** only for severe muscle pain, weakness or dark urine."] },
      { title: "Complications and red flags", points: ["**Suicidal ideas** or psychosis: stop and assess the same day.", "Headache with **papilloedema**: stop and refer urgently.", "Severe upper abdominal pain: exclude **pancreatitis**.", "**Never combine** with doxycycline or minocycline.", "**Pregnancy**: stop at once and refer for counselling."] },
      { title: "Treatment - next steps", points: ["**Biopsy and superficial excision** should not wait.", "Peels, microneedling and fractional laser are **acceptable** in trained hands.", "Defer full **dermabrasion** and ablative laser about 6 months.", "Avoid **waxing** during treatment and for some months after."] },
      { title: "Referral and follow-up", points: ["Review at **4 weeks**, then monthly if pregnancy is possible.", "Ask about mood, vision, headache, muscles and **sexual function**.", "Start **adapalene** maintenance once dryness settles.", "**No blood donation** during treatment and for 1 month after."] },
      { title: "Latest updates", points: ["**MHRA 2026** dropped the second prescriber for under-18s.", "**iPLEDGE 2026** permits home pregnancy tests during and after treatment.", "Pre-treatment pregnancy tests must still be done in a **medical setting** in the US."] },
    ],
    tables: [
      {
        heading: "Drugs",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Isotretinoin, conventional", "0.5-1 mg/kg/day oral with fat", "To 120-150 mg/kg", "Teratogenic, dry lips, lipids, liver, mood"],
          ["Isotretinoin, low dose", "0.25-0.4 mg/kg/day oral", "6 months or more", "Same pregnancy rules"],
          ["Carboxymethylcellulose 0.5% drops", "1 drop 4 times daily", "Whole course", "Review pain or blurred vision"],
          ["Adapalene 0.1% gel", "Topical at night", "Maintenance", "Irritation; avoid in pregnancy"],
        ],
      },
      {
        heading: "Expected effect or danger?",
        columns: ["Symptom", "Expected", "Danger sign"],
        rows: [
          ["Sore lips", "Dry cheilitis", "Erosions with fever or eye lesions"],
          ["Headache", "Mild, brief", "Vomiting, visual loss, papilloedema"],
          ["Muscle ache", "After exercise", "Weakness and dark urine"],
          ["Acne flare", "Early mild flare", "Ulcers, fever and bone pain"],
        ],
      },
      {
        heading: "Action limits",
        columns: ["Result", "Action"],
        rows: [
          ["Triglycerides 400-499 mg/dL", "Reduce and repeat"],
          ["Triglycerides 500 mg/dL or more", "Stop and treat"],
          ["ALT up to 3 times normal", "Repeat; seek cause"],
          ["ALT above 3 times normal", "Stop"],
          ["Pregnancy test positive", "Stop and refer that day"],
        ],
      },
    ],
    remember: [
      "**MOTHER**: Mood, Ocular, Triglycerides, Hepatic, Embryo, Raised intracranial pressure.",
      "**Rule of 30**: 30 days' supply and a monthly test.",
      "**No dry lips** suggests missed capsules or no fatty meal.",
      "**Low dose is not low risk** in pregnancy.",
      "**Total mg divided by weight** gives the mg/kg reached.",
      "**Excise the mole, delay the dermabrasion.**",
    ],
  },
},
"dermatology-insect-bite-papular-urticaria": {
  checked: "2026-12",
  updated: [
    "NICE NG182 (2020) remains the bite antibiotic reference: no antibiotic without signs of infection",
    "CDC guidance reflected: steady tick removal and no routine antibiotic for diseases other than Lyme disease",
  ],
  master: {
    heading: "Bites and beetle burns in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Papular urticaria", "Recurrent hypersensitivity to bites, mainly in children aged 2-10 years"],
      ["Mechanism", "Immediate IgE wheal, then delayed T-cell papule"],
      ["Pattern", "Clusters with puncta on exposed limbs; nappy area spared"],
      ["Family", "One sensitised child may be the only case"],
      ["Key differential", "Scabies, urticaria, varicella, impetigo"],
      ["Paederus", "Pederin burn from a crushed rove beetle"],
      ["Paederus signs", "Linear burning lesion, kissing lesion, Nairobi eye"],
      ["Bite treatment", "Compress, topical steroid 5-7 days, optional antihistamine"],
      ["Paederus treatment", "Wash, compress, topical steroid; prednisolone 3-5 days if severe"],
      ["Antibiotic", "Only for signs of infection"],
      ["Bed bugs", "60 C wash, vacuum, encase, professional control"],
      ["Tick", "Steady pull, clean, watch for fever for 3 weeks"],
      ["Prevention", "Nets, screens, pet treatment, safe repellent"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Itchy papules in a child",
      steps: [
        { label: "Any danger sign?", detail: "Airway trouble, shock, eschar, bleeding or eye injury", tone: "warn" },
        { label: "Look for burrows", detail: "Webs and genitals plus itchy contacts suggest scabies", tone: "decision" },
        { label: "How long does each lesion last?", detail: "Under 24 hours: urticaria; days: bites", tone: "decision" },
        { label: "Check pattern and exposure", detail: "Exposed clusters, puncta, pets, bedding and travel" },
        { label: "Papular urticaria", detail: "Control itch, infection and bites", tone: "good" },
      ],
    },
    {
      kind: "ladder",
      heading: "Managing Paederus dermatitis",
      steps: [
        { label: "Remove and wash", detail: "Brush off; soap and water; change linen" },
        { label: "Cool compress", detail: "10-15 minutes, 3-4 times daily" },
        { label: "Topical steroid", detail: "Once or twice daily for 5-7 days" },
        { label: "Severe swelling", detail: "Prednisolone 0.5 mg/kg/day for 3-5 days after excluding infection", tone: "decision" },
        { label: "Eye pain or poor vision", detail: "Irrigate and refer the same day", tone: "warn" },
      ],
    },
    {
      kind: "compare",
      heading: "Rove beetle and true blister beetle",
      columns: ["Feature", "Rove beetle (Paederus)", "Blister beetle (Meloidae)"],
      rows: [
        ["Toxin", "Pederin", "Cantharidin"],
        ["Skin", "Red linear lesion with pustules", "Tense blister on quiet skin"],
        ["Feeling", "Burning", "Often little pain"],
        ["Onset", "About 12-48 hours", "Usually within hours"],
        ["First aid", "Do not crush; wash", "Do not crush; wash"],
      ],
    },
  ],
  notes: {
    sections: [
      { title: "Definition and key facts", points: ["**Papular urticaria** is recurrent hypersensitivity to insect bites.", "It mainly affects children aged about **2-10 years**.", "**Paederus dermatitis** is a chemical burn, not a bite.", "In India, Paederus cases peak around the **monsoon**."] },
      { title: "Causes and risk factors", points: ["**Fleas, mosquitoes and bed bugs** cause most papular urticaria.", "Pets help spread fleas, but bites occur **without a pet**.", "Rove beetles come to **bright light** near damp land.", "Extreme adult reactions may point to **HIV or CLL**."] },
      { title: "Pathophysiology", points: ["**IgE** gives an early wheal; T cells give a delayed papule.", "Repeated bites may finally cause **tolerance**.", "**Pederin** stops protein synthesis and kills skin cells.", "**Cantharidin** separates keratinocytes and makes a blister."] },
      { title: "Clinical features", points: ["Look for clustered papules with a **central punctum**.", "Lesions persist for days and appear in **different stages**.", "The nappy area, palms and soles are usually **spared**.", "Paederus causes **linear burning** and mirror-image kissing lesions.", "**Nairobi eye** is lid swelling with conjunctivitis."] },
      { title: "Differential diagnosis", points: ["**Scabies** has burrows, genital lesions and itchy contacts.", "Urticarial wheals clear within **24 hours**.", "**Zoster** hurts and stays in one dermatome.", "**Varicella** has fever, scalp lesions and mucosal lesions."] },
      { title: "Investigations", points: ["Typical bites need **no tests**.", "Use dermoscopy or scraping when **scabies** is possible.", "Swab **pus**, not every excoriation.", "Fever with an **eschar** needs scrub typhus tests and early doxycycline."] },
      { title: "Treatment - first line", points: ["Use compresses and **mometasone 0.1%** daily for 5-7 days on limbs.", "Offer **cetirizine** for itch; explain that evidence is limited.", "Give no **antibiotic** unless infection is present.", "Paederus needs **washing**, cool compresses and a short topical steroid."] },
      { title: "Treatment - next steps", points: ["Wash bed linen at **60 C** and vacuum seams.", "Bed bugs often resist **pyrethroids**; use professional control.", "Treat all **pets** for fleas on the same day.", "Remove a **tick** with a steady upward pull near the skin."] },
      { title: "Complications and red flags", points: ["Scratching leads to **impetigo**, cellulitis, scars and pigment change.", "Airway swelling or collapse needs **IM adrenaline**.", "Fever and bleeding after tick exposure needs **admission**.", "Eye pain or poor vision needs **same-day review**."] },
    ],
    tables: [
      {
        heading: "Drugs",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Mometasone 0.1%", "Topical once daily to limbs", "5-7 days", "Avoid eyelids and long use"],
          ["Cetirizine", "2.5 mg twice daily at 2-5 years; 5 mg twice daily at 6-11 years", "Several days", "Drowsiness; reduce in CKD"],
          ["Cefalexin", "25-50 mg/kg/day oral in 3-4 doses", "5-7 days if infected", "Allergy and diarrhoea"],
          ["Prednisolone", "0.5 mg/kg/day oral", "3-5 days for severe Paederus", "Exclude herpes and infection"],
        ],
      },
      {
        heading: "Look-alikes",
        columns: ["Condition", "Best clue"],
        rows: [
          ["Papular urticaria", "Persistent clustered papules with puncta"],
          ["Scabies", "Burrow and itchy contacts"],
          ["Urticaria", "Each wheal clears in 24 hours"],
          ["Paederus", "Linear burn and kissing lesion"],
          ["Zoster", "Painful dermatome"],
        ],
      },
      {
        heading: "Find and control the source",
        columns: ["Source", "Clue", "Control"],
        rows: [
          ["Bed bug", "Bites on waking, mattress specks", "Heat, encase, professional control"],
          ["Flea", "Lower legs, pets", "Treat pets, vacuum"],
          ["Mosquito", "Exposed skin", "Nets and water control"],
          ["Rove beetle", "Burn near light", "Screens; do not crush"],
        ],
      },
    ],
    remember: [
      "**SCRATCH**: Symmetry, Clusters, Rover not required, Age, Target or time, Confused adult, Household unaffected.",
      "**Brush, do not crush**, then wash.",
      "**24-hour rule** separates urticaria from bites.",
      "**Early swelling is usually allergy**, not cellulitis.",
      "**Bed bugs live in furniture**, not on the skin.",
      "**Chigger: scrub typhus. Tick: KFD.**",
    ],
  },
},
};

export default revision;
