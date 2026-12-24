import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// BEGIN renal-urology-urological-emergencies
"renal-urology-urological-emergencies": {
  checked: "2026-12",
  updated: [
    "EAU Urological Infections 2025: Fournier gangrene - antibiotics on presentation, repeated debridement within 24 hours, no adjuncts outside trials.",
    "EAU Sexual and Reproductive Health 2025: phenylephrine 200 micrograms every 3-5 minutes, maximum 1 mg in 1 hour.",
    "AUA/SMSNA 2021: phenylephrine with aspiration first; distal shunts preferred to proximal venous shunts.",
  ],
  master: {
    heading: "Urological emergencies in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Conditions in which hours decide loss of testis, penis, kidney or life"],
      ["The five to list", "**Torsion, priapism, Fournier gangrene, retention, paraphimosis**"],
      ["Also name", "Infected obstructed kidney, clot retention, penile fracture"],
      ["Torsion - signs", "Sudden pain, vomiting, high horizontal hard testis, **absent cremasteric reflex**"],
      ["Torsion - score", "TWIST 0-2 low, 3-4 Doppler, **5-7 theatre**"],
      ["Torsion - treatment", "Explore within **6 hours**, fix both sides; outward detorsion only as a bridge"],
      ["Priapism - types", "Ischaemic: painful, dark blood. High-flow: painless, bright blood"],
      ["Priapism - treatment", "Aspirate, **phenylephrine 200 micrograms every 3-5 min, max 1 mg/hour**, then distal shunt"],
      ["Fournier - signs", "Pain beyond redness, black skin, crepitus, shock in a diabetic"],
      ["Fournier - treatment", "Fluids, pip-tazo plus clindamycin, **urgent repeated debridement**"],
      ["Retention", "14-16 Fr catheter, record volume, tamsulosin, watch for diuresis"],
      ["Paraphimosis", "Plain lidocaine block, compress, reduce; dorsal slit if it fails"],
      ["Prognosis", "Testis under 10% after 24 h; Fournier mortality 20-40%"],
      ["Prevention", "Foreskin forward after catheter; teach boys that testicular pain is an emergency"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Acute painful scrotum",
      steps: [
        {
          label: "Boy or young man with acute scrotal pain",
          detail: "Note time of onset, analgesia, nil by mouth",
          tone: "neutral",
        },
        {
          label: "Score TWIST",
          detail: "Swelling 2, hard 2, reflex absent 1, vomiting 1, high testis 1",
          tone: "decision",
        },
        {
          label: "Score 5-7 or strong suspicion",
          detail: "Straight to theatre; no scan",
          tone: "warn",
        },
        {
          label: "Score 3-4",
          detail: "Urgent Doppler; explore if any doubt remains",
          tone: "decision",
        },
        {
          label: "Score 0-2",
          detail: "Urine test; look for blue dot, epididymitis, hernia",
          tone: "neutral",
        },
        {
          label: "At operation",
          detail: "Untwist, assess viability, fix both testes",
          tone: "good",
        },
      ],
    },
    {
      kind: "ladder",
      heading: "Ischaemic priapism: step up until soft",
      steps: [
        {
          label: "Analgesia, penile block, blood tests",
          detail: "CBC, sickling test; note duration",
          tone: "neutral",
        },
        {
          label: "Aspirate the corpora with a 19G needle",
          detail: "Send gas; irrigate with saline if clotted",
          tone: "neutral",
        },
        {
          label: "Phenylephrine into the corpora",
          detail: "200 micrograms every 3-5 min, max 1 mg in 1 hour; monitor BP",
          tone: "decision",
        },
        {
          label: "Distal corporoglanular shunt",
          detail: "With or without tunnelling",
          tone: "warn",
        },
        {
          label: "Discuss early penile prosthesis",
          detail: "Over 36 hours: recovery of erections is unlikely",
          tone: "warn",
        },
      ],
    },
    {
      kind: "branch",
      heading: "Name the emergency from the main complaint",
      root: "Acute genital or urinary emergency",
      arms: [
        {
          label: "Painful testis",
          tone: "warn",
          steps: ["Torsion until explored", "Explore within 6 hours"],
        },
        {
          label: "Painful persistent erection",
          tone: "warn",
          steps: ["Over 4 hours: ischaemic priapism", "Aspirate and give phenylephrine"],
        },
        {
          label: "Painful perineum, toxic patient",
          tone: "warn",
          steps: ["Fournier gangrene", "Antibiotics, fluids and debridement"],
        },
        {
          label: "Cannot pass urine",
          tone: "decision",
          steps: ["Palpable bladder: catheterise", "Empty bladder: think anuria or shock"],
        },
        {
          label: "Swollen glans with a tight ring",
          tone: "decision",
          steps: ["Paraphimosis: compress and reduce", "Dorsal slit if this fails"],
        },
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "A urological emergency is one where **hours** decide loss of an organ or life.",
          "The five to list: **torsion, priapism, Fournier gangrene, retention, paraphimosis**.",
          "Torsion peaks at **12-18 years** and in newborns; testis salvage is 90% within 6 hours.",
          "Priapism is an erection over **4 hours**; about 95% are ischaemic.",
          "Fournier gangrene is a **polymicrobial necrotising infection** of the perineum and genitals.",
          "All five are **clinical diagnoses**; imaging must not delay treatment.",
        ],
      },
      {
        title: "Causes and risk factors",
        points: [
          "Torsion: **bell-clapper deformity**, often on both sides, and undescended testis.",
          "Priapism: **sickle cell disease**, papaverine injection, antipsychotics, trazodone, leukaemia.",
          "High-flow priapism follows **perineal trauma**.",
          "Fournier: **diabetes**, malnutrition, perianal abscess, stricture, recent surgery, alcohol.",
          "Retention: BPH, constipation, clot, stricture and **anticholinergic drugs**.",
          "Paraphimosis: foreskin left back **after catheterisation**.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "Torsion blocks **veins first**, then arteries, so the testis is swollen before it dies.",
          "Ischaemic priapism is a **compartment syndrome** with hypoxic, acidotic trapped blood.",
          "Smooth muscle fibrosis is permanent by about **48 hours**.",
          "Fournier spreads along **Colles fascia** after small vessels thrombose.",
          "Testes are spared because their arteries come from the **aorta**.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "Torsion: sudden pain with vomiting, **high horizontal testis**, absent cremasteric reflex.",
          "Boys may complain only of **abdominal pain**, so always examine the scrotum.",
          "Ischaemic priapism: rigid painful shaft with a **soft glans**.",
          "Fournier: pain **beyond the redness**, dusky skin, crepitus, shock.",
          "Retention: tender palpable bladder; test perianal sensation and anal tone.",
          "Paraphimosis: swollen glans with a **tight ring** behind it; blue glans means ischaemia.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "**TWIST 5-7** goes to theatre without imaging; 3-4 needs urgent Doppler.",
          "Ischaemic corporal gas: **pO2 under 30, pCO2 over 60, pH under 7.25**.",
          "Priapism also needs CBC and **haemoglobin electrophoresis**.",
          "Fournier: glucose, creatinine, lactate, cultures; CT only if stable and doubtful.",
          "Do **not** send PSA during acute retention.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Give analgesia first: **morphine 0.1 mg/kg IV**.",
          "Torsion: call the surgeon; detorse **outwards** only if theatre is far.",
          "Paraphimosis: **plain lidocaine** block, compress for 5-10 minutes, then reduce.",
          "Retention: **14-16 Fr catheter**, balloon after urine flows, tamsulosin 0.4 mg daily.",
          "Priapism: aspirate, then **phenylephrine 200 micrograms** every 3-5 minutes, maximum 1 mg in an hour.",
        ],
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Torsion: explore, untwist and **fix both testes**; remove a dead testis.",
          "Priapism not settling: **distal shunt**; discuss a prosthesis if over 36 hours.",
          "Fournier: **pip-tazo 4.5 g 6-hourly plus clindamycin**, fluids, insulin and urgent debridement.",
          "Plan a **second look at 24-48 hours** in Fournier gangrene.",
          "Infected obstructed kidney: antibiotics and urgent **nephrostomy or JJ stent**.",
          "Clot retention: **22-24 Fr three-way catheter** and hand washout.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "Sickle priapism: aspirate first; **exchange transfusion** does not replace it.",
          "High-flow priapism: observe, then **selective embolisation** if it persists.",
          "Delirious old man: check for **full bladder and paraphimosis**.",
          "Pelvic fracture with blood at the meatus: **no blind catheter**.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "Phone ahead and write **time of onset** and signs in the referral note.",
          "After torsion, check for **atrophy** at about 6 months.",
          "After paraphimosis, check glucose and refer for later **circumcision**.",
          "Send sickle patients to haematology for **hydroxyurea**.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**EAU 2025**: Fournier debridement within 24 hours; no hyperbaric oxygen outside trials.",
          "**EAU 2025**: phenylephrine 200 micrograms per dose, maximum 1 mg in 1 hour.",
          "**AUA/SMSNA 2021**: distal shunt, not proximal venous shunt, after failed aspiration.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drug table",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Morphine", "0.1 mg/kg IV", "Repeat to comfort", "Sedation, vomiting"],
          ["Phenylephrine", "200 micrograms intracavernosal", "Every 3-5 min, max 1 mg in 1 hour", "High BP, slow pulse"],
          ["Piperacillin-tazobactam", "4.5 g IV 6-hourly", "Until source controlled", "Allergy, AKI with vancomycin"],
          ["Clindamycin", "900 mg IV 8-hourly", "With pip-tazo or meropenem", "C. difficile"],
          ["Lidocaine 1% plain", "Penile block, max 3 mg/kg", "Once", "Never with adrenaline"],
          ["Tamsulosin", "0.4 mg orally daily", "At least 2-3 days before catheter removal", "Postural hypotension"],
        ],
      },
      {
        heading: "Torsion or epididymo-orchitis?",
        columns: ["Feature", "Torsion", "Epididymo-orchitis"],
        rows: [
          ["Onset", "Sudden, minutes", "Gradual, days"],
          ["Vomiting", "Common", "Uncommon"],
          ["Fever and dysuria", "Absent", "Present"],
          ["Lie of testis", "High, horizontal", "Normal"],
          ["Cremasteric reflex", "Absent", "Present"],
          ["Urine", "Normal", "Pus cells"],
          ["Doppler", "Flow absent or low", "Flow increased"],
          ["Action", "Explore now", "Antibiotics and rest"],
        ],
      },
      {
        heading: "Ischaemic and high-flow priapism",
        columns: ["Feature", "Ischaemic", "High-flow"],
        rows: [
          ["Pain", "Severe", "None or mild"],
          ["Blood", "Dark, pH under 7.25", "Bright red"],
          ["Cause", "Sickle cell, drugs", "Trauma"],
          ["Urgency", "Emergency", "Can observe"],
          ["Treatment", "Aspirate, phenylephrine, shunt", "Embolise if persistent"],
        ],
      },
    ],
    remember: [
      "**Time is testis**: 6 hours is the limit.",
      "**TWIST**: swelling 2, hard 2, reflex 1, sickness 1, high-riding 1.",
      "**Open the book** to untwist, then fix both sides.",
      "**Dark blood is danger**; bright blood can wait.",
      "**Pain beyond the redness** is Fournier gangrene until proved otherwise.",
      "**Balloon after urine, foreskin forward after balloon.**",
      "Testes are spared in Fournier because the **aorta** feeds them.",
    ],
  },
},
// END renal-urology-urological-emergencies
};

export default revision;
