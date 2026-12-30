import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-lumbar-canal-stenosis": {
    checked: "2026-12",
    updated: [
      "AAFP 2024 review: non-operative care first, MRI to confirm, epidural steroid for short-term relief only",
      "NORDSTEN-DS 5-year results (BMJ 2024): decompression alone non-inferior to added fusion in degenerative slip",
    ],
    master: {
      heading: "Lumbar canal stenosis in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Symptomatic narrowing of central canal, lateral recess or foramen compressing lumbosacral roots"],
        ["Cause", "Disc bulge, facet arthritis, thick ligamentum flavum; L4-L5 commonest; degenerative slip in women"],
        ["Mechanism", "Extension narrows, flexion widens; venous congestion of roots on walking"],
        ["Symptoms", "Bilateral buttock and leg heaviness on standing or walking; relief on sitting or stooping"],
        ["Signs", "Often normal at rest; stooped stance, wide gait, 30-second extension test; pulses normal"],
        ["Main mimic", "Vascular claudication: fixed distance, relief on standing, ABPI 0.90 or less"],
        ["Tests", "ABPI, standing X-ray; MRI if red flag, doubt or intervention planned"],
        ["First line", "Education, flexion-based exercise 6 weeks or more, cycling, walker, falls care"],
        ["Drugs", "Weak evidence; short trials only; no long-term opioid"],
        ["Injection", "Epidural steroid, relief about 3 weeks"],
        ["Surgery", "Disabling after 3-6 months with matching MRI; decompression, fusion only if unstable"],
        ["Emergency", "Bladder, bowel, saddle change or progressive weakness: same-day MRI"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Older adult with leg pain on walking",
        steps: [
          {
            label: "Ask what relieves it",
            detail: "Sitting or bending versus just standing still",
            tone: "decision",
          },
          {
            label: "Feel pulses, rotate hips, test plantars",
            detail: "Three quick checks for three mimics",
          },
          {
            label: "Measure ABPI",
            detail: "0.90 or less: arterial; over 1.40: toe pressure",
            tone: "decision",
          },
          {
            label: "Screen bladder, saddle sensation and power",
            detail: "Any change: same-day MRI",
            tone: "warn",
          },
          {
            label: "Clinical canal stenosis, no red flags",
            detail: "Start exercise; no immediate MRI",
            tone: "good",
          },
          {
            label: "Review at 6 weeks",
            detail: "MRI if severe and surgery is acceptable",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          {
            label: "Education and walking goal",
            detail: "Benign course, flexion postures",
          },
          {
            label: "Exercise 6 weeks or more",
            detail: "Core, hips, cycling, interval walking",
            tone: "good",
          },
          {
            label: "Aids and short analgesic trial",
            detail: "Walker; stop drugs that do not improve walking",
          },
          {
            label: "Epidural steroid in selected patients",
            detail: "Short-term relief, about 3 weeks",
          },
          {
            label: "Decompression",
            detail: "Disabling after 3-6 months with matching MRI",
            tone: "decision",
          },
          {
            label: "Add fusion only for instability or deformity",
            detail: "Not routine",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Neurogenic versus vascular claudication",
        columns: ["Feature", "Neurogenic", "Vascular"],
        rows: [
          ["Relief", "Sit or stoop", "Stand still"],
          ["Distance", "Variable", "Fixed"],
          ["Standing alone", "Painful", "Painless"],
          ["Cycling", "Tolerated", "Painful"],
          ["Pulses", "Normal", "Weak or absent"],
          ["Test", "MRI", "ABPI 0.90 or less"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Symptomatic narrowing** of the lumbar canal, lateral recess or foramen that compresses nerve roots.",
            "Usually presents **after 60 years**; onset before 50 suggests a congenitally narrow canal.",
            "**L4-L5** is the commonest level.",
            "MRI narrowing without symptoms is **common and not a disease**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Degenerative**: disc bulge, facet arthritis and thick ligamentum flavum.",
            "**Degenerative spondylolisthesis** of L4 on L5 is common in older women.",
            "Others: short pedicles, **achondroplasia**, previous surgery, Paget disease, fluorosis.",
            "Bilateral carpal tunnel plus stenosis in an older man: think **transthyretin amyloid**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Extension narrows** the canal; **flexion opens** it.",
            "Walking needs more root blood flow, but **venous congestion** prevents it.",
            "The cord ends at L1-L2, so signs are **lower motor neurone** only.",
            "Brisk reflexes mean disease **higher up** the spine.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Heaviness, numbness or pain in **buttocks and legs** on standing or walking.",
            "**Sitting or bending** relieves it; standing still does not.",
            "**Shopping-trolley sign**: walks further when leaning forward.",
            "Uphill and cycling are **easier** than walking downhill.",
            "Always ask about **bladder, bowel and saddle sensation**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Examination at rest is **often normal**; repeat after walking.",
            "**Extension for 30 seconds** may reproduce leg symptoms.",
            "Straight leg raise is **usually negative**.",
            "Check **pulses, hip rotation and plantars** in everyone.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**ABPI 0.90 or less** means peripheral arterial disease.",
            "ABPI **over 1.40** is unreliable; do toe pressure.",
            "**Standing X-ray** shows a slip that a supine scan may hide.",
            "**MRI** for red flags, doubt, or planned injection or surgery.",
            "Check HbA1c, vitamin B12, creatinine and ESR for mimics.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Explain that sudden paralysis is **rare** and many remain stable.",
            "**Flexion-based exercise** for at least 6 weeks, supervised at first.",
            "Use **cycling, interval walking and a walker**.",
            "Drugs have **weak evidence**; give a short trial with a stop date.",
            "Avoid bed rest, long-term belts and **long-term opioids**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Epidural steroid** gives modest relief for about 3 weeks.",
            "Surgery for **disabling symptoms after 3-6 months** with matching MRI.",
            "**Decompression alone** is usual; fusion is for instability or deformity.",
            "Surgery helps **leg pain more than back pain**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Cauda equina syndrome**: same-day MRI and surgical referral.",
            "Power **3/5 or less**, or worsening weakness: same-day referral.",
            "Fever, cancer or weight loss: look for **infection or metastasis**.",
            "Rest pain or foot ulcer: **limb-threatening ischaemia**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **6 weeks**, then every 3-6 months.",
            "Track **walking distance, power, falls and bladder** symptoms.",
            "Refer when walking stays unacceptable and the patient **would accept surgery**.",
            "**NORDSTEN-DS**: decompression alone matched fusion at 5 years.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and injections",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg-1 g oral 6-8 hourly, max 3 g in frail", "Short trial", "Liver injury"],
            ["Diclofenac 1% gel", "Topical 3-4 times daily", "1-2 weeks", "Skin rash"],
            ["Ibuprofen", "400 mg oral TDS after food", "5-7 days", "GI bleed, AKI; avoid in CKD and heart failure"],
            ["Gabapentin", "100-300 mg at night, up to 300 mg TDS", "Stop at 4-6 weeks if no gain", "Falls, sedation; adjust to eGFR"],
            ["Epidural steroid", "Specialist injection", "Relief about 3 weeks", "Glucose rise, infection, haematoma"],
          ],
        },
        {
          heading: "Mimics of canal stenosis",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Arterial disease", "Fixed distance, weak pulses", "ABPI"],
            ["Hip osteoarthritis", "Groin pain, lost internal rotation", "X-ray"],
            ["Diabetic neuropathy", "Constant stocking burning", "Monofilament"],
            ["Cervical myelopathy", "Brisk reflexes, clumsy hands", "MRI neck"],
            ["Disc prolapse", "Worse sitting, SLR positive", "MRI if deficit"],
          ],
        },
        {
          heading: "Grading of narrowing",
          columns: ["Measure", "Cut-off", "Meaning"],
          rows: [
            ["AP canal diameter", "Under 12 mm", "Relative stenosis"],
            ["AP canal diameter", "Under 10 mm", "Absolute stenosis"],
            ["Dural sac area", "Under 75 mm2", "Marked narrowing"],
            ["Schizas grade", "C or D", "Rootlets not separable: severe"],
          ],
        },
      ],
      remember: [
        "**Stand** still for vessels, **sit** for nerves.",
        "Cycles but cannot walk: **neurogenic**.",
        "Three checks: **pulses, hips, plantars**.",
        "Upgoing plantar is **never lumbar**.",
        "Treat the **walking distance, not the MRI**.",
        "**Legs improve more than back** after decompression.",
        "ABPI over 1.40 is **not normal**; do toe pressure.",
      ],
    },
  },
  "musculoskeletal-systemic-lupus": {
    checked: "2026-12",
    updated: [
      "ACR 2025: hydroxychloroquine for all; prednisone 5 mg/day or less within 6 months; early steroid-sparing therapy",
      "EULAR 2023: steroid maintenance limit lowered from 7.5 to 5 mg/day",
      "AAO 2025: OCT plus autofluorescence are the main hydroxychloroquine eye screening tests",
      "ACR 2022: vaccine timing by prednisone dose and drug",
    ],
    master: {
      heading: "SLE in primary care in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Multisystem autoimmune disease with ANA, interferon excess and immune complexes; women 9:1"],
        ["Suspect", "Photosensitive rash, arthritis, ulcers, hair loss, serositis, cytopenia, proteinuria"],
        ["First tests", "CBC, creatinine, urine and UPCR, ANA on HEp-2 cells"],
        ["If ANA positive", "Anti-dsDNA, ENA, C3, C4, Coombs, antiphospholipid antibodies"],
        ["Classification", "ANA 1:80 or more plus 10 points with one clinical item"],
        ["Hydroxychloroquine", "5 mg/kg/day, max 400 mg, for all; eye baseline, yearly by year 5"],
        ["Steroid", "Shortest course; 5 mg/day or less within 6 months"],
        ["Flare", "Low complement, rising anti-dsDNA, cytopenia, active urine"],
        ["Infection", "High CRP, neutrophilia, rigors; search for TB"],
        ["Contraception", "IUD or progestin-only pill; no oestrogen if antiphospholipid positive or active"],
        ["Pregnancy", "6 quiet months; continue HCQ; aspirin from 12 weeks; test anti-Ro"],
        ["Vaccines", "Influenza, pneumococcal, HPV, hepatitis B, recombinant zoster; avoid live"],
        ["Follow-up", "3-monthly BP, urine, CBC, creatinine and activity markers"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected lupus in the OPD",
        steps: [
          {
            label: "Objective lupus feature present?",
            detail: "If no, do not order ANA",
            tone: "decision",
          },
          {
            label: "CBC, creatinine, urine, UPCR and ANA",
            detail: "HEp-2 immunofluorescence",
          },
          {
            label: "ANA negative",
            detail: "SLE very unlikely; seek another cause",
          },
          {
            label: "ANA 1:80 or more with features",
            detail: "Anti-dsDNA, ENA, C3, C4, antiphospholipid panel",
            tone: "decision",
          },
          {
            label: "UPCR 0.5 g/g or more, or casts",
            detail: "Urgent nephrology referral for biopsy",
            tone: "warn",
          },
          {
            label: "Rheumatology referral and hydroxychloroquine",
            detail: "5 mg/kg/day, eye baseline",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          {
            label: "All patients",
            detail: "Sun protection, vaccines, hydroxychloroquine 5 mg/kg/day",
            tone: "good",
          },
          {
            label: "Mild flare",
            detail: "Topical care, short NSAID or prednisolone 5-10 mg",
          },
          {
            label: "Moderate flare",
            detail: "Prednisolone 0.25-0.5 mg/kg plus steroid-sparing drug",
          },
          {
            label: "Persistent activity",
            detail: "Belimumab or anifrolumab by specialist",
            tone: "decision",
          },
          {
            label: "Organ-threatening",
            detail: "Admit; IV methylprednisolone plus immunosuppressant",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Fever in SLE: flare or infection",
        columns: ["Clue", "Flare", "Infection"],
        rows: [
          ["CRP", "Low or mildly raised", "High"],
          ["WBC", "Low", "High neutrophils"],
          ["C3 and C4", "Low", "Normal"],
          ["Anti-dsDNA", "Rising", "Stable"],
          ["First action", "Call rheumatology", "Culture and treat"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Multisystem autoimmune disease** with antinuclear antibodies and immune-complex injury.",
            "Women outnumber men about **9 to 1** in reproductive years.",
            "In India, **48.4%** of INSPIRE patients had nephritis at entry.",
            "About **half of deaths** in INSPIRE occurred in the first 6 months.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Genes, oestrogen, **ultraviolet light**, infection and smoking contribute.",
            "Drugs: **hydralazine, isoniazid, procainamide, minocycline, anti-TNF**.",
            "Common flare trigger: **stopping hydroxychloroquine**.",
            "**Interferon and BAFF** pathways are targets of anifrolumab and belimumab.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Entry needs **ANA 1:80 or more**.",
            "Then **10 points** with at least one clinical item.",
            "Count only the **highest item per domain**.",
            "**Class III or IV nephritis** scores 10 alone.",
            "Criteria support diagnosis but **do not replace judgement**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Photosensitive malar rash** spares the nasolabial folds.",
            "Arthritis is usually **non-erosive and reducible**.",
            "Look for painless **oral ulcers**, hair loss and discoid scars.",
            "Nephritis is often **silent**; test urine at every visit.",
            "Thrombosis or pregnancy loss suggests **antiphospholipid syndrome**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Order ANA only when there is an **objective feature**.",
            "About **5% of healthy people** have ANA at 1:160.",
            "Never repeat ANA; follow **anti-dsDNA, C3, C4, CBC and urine**.",
            "**UPCR 0.5 g/g or more** needs referral for biopsy.",
            "Repeat antiphospholipid antibodies after **12 weeks or more**.",
            "Check **anti-Ro** before pregnancy.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Hydroxychloroquine for every patient**, 5 mg/kg/day, maximum 400 mg.",
            "It takes **6-12 weeks** to work; continue in remission and pregnancy.",
            "Eye baseline, then **yearly by year 5**; earlier if eGFR is low.",
            "Sunscreen, clothing and shade are **treatment, not cosmetics**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Steroid is a **bridge**, never the long-term plan.",
            "Reach **5 mg/day or less within 6 months** (ACR 2025).",
            "Add **methotrexate, azathioprine or mycophenolate** early if steroid cannot fall.",
            "**Belimumab and anifrolumab** are specialist options.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Fever is **infection until reasonably excluded**.",
            "High CRP, neutrophilia and normal complement favour **infection**.",
            "Low complement, cytopenia and active urine favour **flare**.",
            "Always look for **tuberculosis**.",
            "Never stop steroid suddenly; give **sickness cover**.",
            "Admit for seizures, chest pain, bleeding or falling renal function.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Antiphospholipid positive: **IUD or progestin-only pill**, no oestrogen or DMPA.",
            "Plan pregnancy after **6 quiet months**.",
            "Stop **mycophenolate 6 weeks** before conception.",
            "Continue **hydroxychloroquine and azathioprine** in pregnancy.",
            "Give **aspirin 75-150 mg** from 12 weeks.",
            "Defer non-live vaccines except influenza at **prednisone 20 mg or more**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer every **new suspected SLE** to rheumatology.",
            "Stable review every **3 months**: BP, urine, CBC, creatinine.",
            "Yearly: **eyes, lipids, HbA1c, bone, cervix, vaccines and mood**.",
            "Give a shared-care card with **fever, chest pain and frothy urine** advice.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for SLE",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Hydroxychloroquine", "5 mg/kg/day oral, max 400 mg", "Long term", "Retina, QT, hypoglycaemia"],
            ["Prednisolone", "5-10 mg/day mild; higher by specialist", "5 mg or less within 6 months", "Infection, diabetes, bone loss"],
            ["Methotrexate", "7.5-25 mg once weekly plus folic acid", "Maintenance", "Teratogenic, liver, cytopenia"],
            ["Azathioprine", "1-2 mg/kg/day oral", "Maintenance", "Cytopenia; no allopurinol"],
            ["Mycophenolate", "1-3 g/day oral", "Specialist", "Teratogenic, diarrhoea"],
            ["Methylprednisolone", "250-1000 mg IV daily", "1-3 days", "Hospital only; exclude infection"],
          ],
        },
        {
          heading: "High-yield criteria points",
          columns: ["Finding", "Points", "Domain"],
          rows: [
            ["Class III or IV nephritis", "10", "Renal"],
            ["Joint involvement", "6", "Musculoskeletal"],
            ["Acute cutaneous lupus", "6", "Skin"],
            ["Anti-dsDNA or anti-Smith", "6", "Antibody"],
            ["Acute pericarditis", "6", "Serosal"],
            ["Seizure", "5", "Neurological"],
            ["Low C3 and C4", "4", "Complement"],
          ],
        },
        {
          heading: "Mimics of SLE",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Rheumatoid arthritis", "Erosive joints", "Anti-CCP, X-ray"],
            ["Chikungunya", "Abrupt fever, outbreak", "IgM or PCR"],
            ["Tuberculosis", "Weight loss, high CRP", "CBNAAT, imaging"],
            ["Dermatomyositis", "Eyelid rash, weakness", "CK"],
            ["Fibromyalgia", "Normal examination", "Normal CBC and urine"],
          ],
        },
      ],
      remember: [
        "**No features, no ANA**.",
        "**80 then 10**: ANA 1:80, then 10 points.",
        "**CRP up, think bug; complement down, think lupus**.",
        "Hydroxychloroquine: **5 mg/kg, 5 years, forever**.",
        "Steroid: **5 mg by 6 months**.",
        "Lupus anticoagulant **clots, not bleeds**.",
        "Antiphospholipid positive: **oestrogen negative**.",
      ],
    },
  },
  "musculoskeletal-ankylosing-spondylitis": {
    checked: "2026-12",
    updated: [
      "ACR/SAA/SPARTAN 2026: TNF and IL-17 inhibitors equal as first biologic; IL-23 inhibitors strongly discouraged",
      "ACR/SAA/SPARTAN 2026: X-ray first, then MRI in adults; no systemic steroid or opioid for axial disease",
      "ASAS-EULAR 2022: biologic if ASDAS 2.1 or more after two NSAIDs with objective disease",
    ],
    master: {
      heading: "Axial spondyloarthritis in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Inflammation of sacroiliac joints and spine, onset before 45, linked to HLA-B27"],
        ["Spectrum", "Non-radiographic, then radiographic (ankylosing spondylitis) in some"],
        ["Back pain", "4 of 5: under 40, insidious, better with exercise, not with rest, night pain"],
        ["Outside spine", "Uveitis, heel pain, dactylitis, psoriasis, bowel disease"],
        ["Signs", "Schober under 5 cm, chest expansion under 2.5 cm, occiput-to-wall over 0"],
        ["Tests", "CRP may be normal; HLA-B27 supports only"],
        ["Imaging", "Pelvis X-ray, then MRI sacroiliac joints with STIR"],
        ["ASAS criteria", "Sacroiliitis plus 1 feature, or B27 plus 2 features"],
        ["First line", "Exercise, posture, no smoking, full-dose NSAID 2-4 weeks, twice"],
        ["Advanced", "ASDAS 2.1 or more: TNF or IL-17 inhibitor; then JAK inhibitor"],
        ["Choice", "Uveitis or bowel: monoclonal TNF; psoriasis: IL-17"],
        ["Safety", "TB, hepatitis B, hepatitis C, HIV screen"],
        ["Emergency", "Post-fall pain: CT; red eye: same-day ophthalmology"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Young adult with chronic back pain",
        steps: [
          {
            label: "Back pain 3 months or more, onset before 45",
            detail: "Screen for red flags first",
          },
          {
            label: "Inflammatory features, 4 of 5?",
            detail: "Add uveitis, psoriasis, bowel, heel, family history",
            tone: "decision",
          },
          {
            label: "CRP and AP pelvis X-ray",
            detail: "Definite sacroiliitis: refer",
          },
          {
            label: "X-ray normal or unclear",
            detail: "MRI sacroiliac joints, T1 and STIR",
            tone: "decision",
          },
          {
            label: "HLA-B27 if still uncertain",
            detail: "Supports, does not prove",
          },
          {
            label: "Exercise, NSAID trial and rheumatology referral",
            detail: "Do not wait for X-ray change",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          {
            label: "Education, exercise, no smoking",
            detail: "Lifelong, every patient",
            tone: "good",
          },
          {
            label: "First NSAID at full dose",
            detail: "2-4 weeks",
          },
          {
            label: "Second NSAID at full dose",
            detail: "2-4 weeks",
          },
          {
            label: "TNF or IL-17 inhibitor",
            detail: "ASDAS 2.1 or more plus objective disease",
            tone: "decision",
          },
          {
            label: "Switch class or JAK inhibitor",
            detail: "Recheck diagnosis and fibromyalgia first",
          },
          {
            label: "Do not use steroid, opioid or IL-23 inhibitor",
            detail: "For axial disease",
            tone: "warn",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing the first biologic",
        root: "Active disease after two NSAIDs",
        arms: [
          {
            label: "No special feature",
            steps: ["TNF or IL-17 inhibitor", "Decide by cost, access and infection risk"],
          },
          {
            label: "Recurrent uveitis",
            tone: "decision",
            steps: ["Adalimumab or infliximab", "Avoid etanercept"],
          },
          {
            label: "Crohn or ulcerative colitis",
            tone: "warn",
            steps: ["Monoclonal TNF antibody", "Avoid IL-17 inhibitor and etanercept"],
          },
          {
            label: "Significant psoriasis",
            tone: "good",
            steps: ["IL-17 inhibitor preferred", "Screen for bowel disease"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Inflammatory disease of **sacroiliac joints and spine**, starting before 45.",
            "**Non-radiographic** means X-ray normal; **radiographic** means ankylosing spondylitis.",
            "**Enthesitis** is the primary lesion.",
            "About **6-8% of Indians** carry HLA-B27; few develop disease.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**IL-23, IL-17 and TNF** drive inflammation at entheses.",
            "Oedema, erosion, fat change, then **new bone and fusion**.",
            "**Syndesmophytes** are thin and vertical.",
            "The fused spine is **osteoporotic and brittle**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Entry: back pain **3 months or more, onset before 45**.",
            "**Imaging arm**: sacroiliitis plus one SpA feature.",
            "**Clinical arm**: HLA-B27 plus two other features.",
            "AS needs **bilateral grade 2 or unilateral grade 3-4** sacroiliitis.",
            "**ASDAS 2.1 or more** is high activity.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**IPAIN**: insidious, pain at night, age under 40, improves with exercise, no rest relief.",
            "**Alternating buttock pain** suggests sacroiliitis.",
            "Ask about **eye, heel, skin, bowel and family**.",
            "NSAID relief within **24-48 hours** is a clue.",
            "Women often have **normal X-rays** and late diagnosis.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Modified Schober** increase under 5 cm is reduced.",
            "**Chest expansion** under 2.5 cm is clearly abnormal.",
            "**Occiput-to-wall** should be zero.",
            "Check **hips, heels, eyes, skin, pulse and murmur**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Normal CRP** does not exclude disease.",
            "Start with **AP pelvis X-ray** in adults.",
            "Then **MRI sacroiliac joints with STIR**, not only lumbar MRI.",
            "**HLA-B27** changes probability; it does not diagnose.",
            "Oedema can follow **childbirth, running or infection**.",
            "In India exclude **TB and brucellosis** in unilateral sacroiliitis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Exercise and posture** are lifelong treatment.",
            "Try **two NSAIDs**, each full dose for 2-4 weeks.",
            "Monitor **BP, haemoglobin and creatinine**.",
            "Stop smoking; it is linked to **faster damage**.",
            "No **systemic steroid, opioid or methotrexate** for pure axial disease.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Biologic if **ASDAS 2.1 or more** after two NSAIDs with objective disease.",
            "**TNF and IL-17 inhibitors** are equal first choices in 2026.",
            "**Uveitis or bowel disease**: adalimumab or infliximab.",
            "**Psoriasis**: IL-17 inhibitor.",
            "Screen for **TB, hepatitis B, hepatitis C and HIV**.",
            "Review at **12 weeks**; taper in remission, never stop suddenly.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Red painful eye**: same-day ophthalmology.",
            "**Minor fall and new pain**: immobilise in usual posture and CT.",
            "**Heart**: aortic regurgitation and AV block.",
            "**Lung and kidney**: apical fibrosis, IgA nephropathy, amyloid.",
            "**Osteoporosis**: use hip DXA, as spine values are falsely high.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer suspected disease **even with normal X-ray and CRP**.",
            "Review every **3 months while active**, then 6-12 monthly.",
            "Record **ASDAS or BASDAI**, mobility, work and eye symptoms.",
            "Give **influenza, pneumococcal and hepatitis B** vaccines.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for axial spondyloarthritis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Naproxen", "500 mg oral BD", "2-4 week trial", "GI bleed, AKI; add PPI if at risk"],
            ["Etoricoxib", "60-90 mg oral OD", "2-4 week trial", "Avoid in IHD and stroke"],
            ["Adalimumab", "40 mg SC every 2 weeks", "Review at 12 weeks", "TB, infection, demyelination"],
            ["Secukinumab", "150 mg SC weekly for 5 doses, then monthly", "Review at 12-16 weeks", "Candida, bowel disease"],
            ["Tofacitinib", "5 mg oral BD", "After biologic", "Zoster, VTE, cardiac events"],
            ["Sulfasalazine", "1 g oral BD", "Peripheral joints only", "Rash, cytopenia, hepatitis"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Condition", "Sacroiliac joints", "Clue"],
          rows: [
            ["DISH", "Spared", "Older diabetic, flowing bone"],
            ["Tuberculosis", "Unilateral", "Fever, abscess"],
            ["Osteitis condensans", "Iliac sclerosis only", "Postpartum"],
            ["Spondylosis", "Normal", "Thick osteophytes"],
            ["Fluorosis", "Ligament calcification", "Dense bone, stained teeth"],
          ],
        },
        {
          heading: "Inflammatory or mechanical",
          columns: ["Feature", "Inflammatory", "Mechanical"],
          rows: [
            ["Onset", "Insidious, under 40", "Sudden, any age"],
            ["Stiffness", "Over 30 minutes", "Under 30 minutes"],
            ["Exercise", "Better", "Worse"],
            ["Rest", "No relief", "Relief"],
          ],
        },
      ],
      remember: [
        "**IPAIN** spots inflammatory back pain.",
        "**B27 supports, never screens**.",
        "Image the **sacroiliac joints**, not just the lumbar spine.",
        "**Two NSAIDs, then biologic**.",
        "**Eye or gut: monoclonal TNF. Skin: IL-17**.",
        "Fused spine plus fall equals **CT**.",
        "A's: **Anterior uveitis, Aortic regurgitation, AV block, Apical fibrosis, Amyloid**.",
      ],
    },
  },
  "musculoskeletal-acute-monoarthritis": {
    checked: "2026-12",
    updated: [
      "SANJO 2023 (EBJIS): synovial WBC over 50,000 suggests, under 25,000 lowers but does not exclude septic arthritis",
      "SANJO 2023: crystals and normal blood tests do not exclude infection",
      "COLCHICORT 2023: short prednisone course supported as an option in acute CPP arthritis of older adults",
    ],
    master: {
      heading: "The hot swollen joint in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "One joint, pain and swelling for under 2 weeks"],
        ["Golden rule", "Septic until proven otherwise"],
        ["Main causes", "Infection, gout, CPP, haemarthrosis, reactive arthritis, flare"],
        ["Speed", "Under 2 hours blood; under 24 hours crystals; days infection"],
        ["Examination", "All movements painful means joint; free movement suggests bursa or skin"],
        ["Key test", "Aspirate before antibiotics: Gram stain, culture, cells, crystals"],
        ["WBC", "Over 50,000 suggests sepsis; lower does not exclude"],
        ["Crystals", "Urate needle negative; CPP rhomboid positive; may coexist with sepsis"],
        ["Bloods", "CBC, CRP, creatinine, glucose, two blood cultures; none excludes sepsis"],
        ["Sepsis suspected", "Same-day hospital, IV antibiotic after samples, drainage"],
        ["Crystal only", "Colchicine, NSAID or prednisolone; review at 48 hours"],
        ["Haemarthrosis", "Fat means fracture; haemophilia gets factor first"],
        ["Never", "Oral antibiotic and wait; blind steroid; clinic tap of prosthesis"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "The acute hot joint: first hour",
        steps: [
          {
            label: "Vital signs and joint examination",
            detail: "Sepsis: resuscitate and transfer",
            tone: "warn",
          },
          {
            label: "Joint or periarticular?",
            detail: "All movements lost means joint",
            tone: "decision",
          },
          {
            label: "Prosthesis, child, hip or immunosuppressed?",
            detail: "Same-day hospital",
            tone: "warn",
          },
          {
            label: "Aspirate before antibiotics",
            detail: "Gram stain, culture, cells, crystals",
          },
          {
            label: "Infection possible?",
            detail: "Admit, IV antibiotic after samples, drainage",
            tone: "decision",
          },
          {
            label: "Crystals and infection unlikely",
            detail: "Colchicine, NSAID or prednisolone; review 48 hours",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Reading the aspirate",
        root: "What does the fluid show?",
        arms: [
          {
            label: "Clear, WBC under 2,000",
            tone: "good",
            steps: ["Osteoarthritis or mechanical cause", "X-ray and exercise plan"],
          },
          {
            label: "Cloudy, WBC 2,000-50,000",
            tone: "decision",
            steps: ["Crystal or inflammatory arthritis", "Culture still needed; sepsis is possible"],
          },
          {
            label: "Purulent or over 50,000",
            tone: "warn",
            steps: ["Treat as septic arthritis", "Admit for IV antibiotics and drainage"],
          },
          {
            label: "Bloody",
            steps: ["Fat present: fracture", "No injury: check clotting and drugs"],
          },
        ],
      },
      {
        kind: "compare",
        heading: "Gout, pseudogout and sepsis",
        columns: ["Feature", "Gout", "Pseudogout", "Septic"],
        rows: [
          ["Patient", "Middle-aged man", "Over 65", "Diabetic, RA, elderly"],
          ["Joint", "First MTP", "Knee, wrist", "Knee, any"],
          ["Crystal", "Needle, negative", "Rhomboid, positive", "Usually none"],
          ["Onset", "Under 24 hours", "Under 24 hours", "1-3 days"],
          ["Action", "Flare drug", "Flare drug, find cause", "Admit and drain"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**One joint**, painful and swollen for under 2 weeks.",
            "It is **septic until proven otherwise**.",
            "**Gout** is the commonest inflammatory cause in adults.",
            "Septic arthritis can damage cartilage within **24-48 hours**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Infection**: *S. aureus*, streptococci, Gram-negatives, gonococcus.",
            "**Crystals**: urate or calcium pyrophosphate.",
            "**Blood**: ligament tear, fracture, haemophilia, anticoagulants.",
            "Infection risks: **age over 80, diabetes, RA, prosthesis, skin ulcer, recent injection**.",
            "CPP under 60: look for **iron, calcium, magnesium and PTH** disorders.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Under 2 hours** suggests blood; **under 24 hours** suggests crystals.",
            "**Fever is absent** in about 40% of septic joints.",
            "Ask **trauma, drugs, sex, bowel, eyes, skin and bleeding**.",
            "A single bad joint in rheumatoid disease is **infection until aspirated**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**All movements painful** means the joint itself is involved.",
            "Bursitis and cellulitis allow **gentle passive movement**.",
            "Look for **tophi, pustules, ulcers and murmur**.",
            "Septic hip lies **flexed, abducted and externally rotated**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Aspirate before antibiotics**.",
            "Send **Gram stain and culture first**, then cells and crystals.",
            "**WBC over 50,000** suggests sepsis; under 25,000 does not exclude it.",
            "**Crystals can coexist** with infection.",
            "Take **two blood cultures**, CBC, CRP, creatinine and glucose.",
            "Therapeutic INR or a DOAC is **not a bar** to aspiration.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "If you cannot aspirate today, **refer today**.",
            "**No oral antibiotic** for a possible septic joint.",
            "**No steroid** by any route before infection is excluded.",
            "If septic or delayed: cultures, then **first IV dose** and transfer.",
            "Splint in comfort and give **safe pain relief**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Gout: **colchicine 1 mg, then 0.5 mg** after 1 hour.",
            "CKD or elderly: **prednisolone 30-35 mg for 5 days**, watching glucose.",
            "One large joint: **steroid injection** after infection is excluded.",
            "**Continue allopurinol** during a flare.",
            "No improvement in **48 hours**: re-aspirate.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Prosthesis**: orthopaedics the same day; no clinic needle or antibiotics.",
            "**Child not bearing weight** with fever: septic hip until excluded.",
            "**Haemophilia**: factor first, no NSAID or IM injection.",
            "**Immunosuppressed**: signs are mild; admit early.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Delay causes **cartilage loss, osteomyelitis and sepsis**.",
            "**Fat in bloody fluid** means fracture.",
            "New murmur suggests **endocarditis**.",
            "Hypotension or confusion: start the **sepsis pathway**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer sepsis, hip, child, prosthesis, fracture and bleeding disorder **the same day**.",
            "Crystal flare: contact at **48 hours**, visit at 2 weeks.",
            "Repeat urate **2-4 weeks** after the attack.",
            "Synovitis beyond **6 weeks**: rheumatology.",
          ],
        },
      ],
      tables: [
        {
          heading: "First-day and crystal drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Colchicine", "1 mg, then 0.5 mg after 1 hour oral", "0.5 mg BD-TDS until settled", "Diarrhoea; reduce in CKD; no clarithromycin"],
            ["Naproxen", "500 mg oral BD", "5-7 days", "GI bleed, AKI; PPI if at risk"],
            ["Prednisolone", "30-35 mg oral OD", "5 days", "Exclude infection; glucose rise"],
            ["Triamcinolone", "40 mg into knee", "Single dose", "Only after infection excluded"],
            ["Ceftriaxone", "2 g IV after cultures", "Bridging dose", "Add MRSA cover if at risk"],
            ["Factor VIII", "20-30 IU/kg IV", "By haemophilia centre", "Inhibitors"],
          ],
        },
        {
          heading: "Synovial fluid",
          columns: ["Type", "Appearance", "WBC per mm3", "Clue"],
          rows: [
            ["Normal", "Clear", "Under 200", "Stringy"],
            ["Osteoarthritis", "Clear yellow", "200-2,000", "Few neutrophils"],
            ["Inflammatory", "Cloudy", "2,000-50,000", "Crystals"],
            ["Septic", "Purulent", "Often over 50,000", "Neutrophils over 90%"],
            ["Haemorrhagic", "Red", "Variable", "Fat means fracture"],
          ],
        },
        {
          heading: "Hot joint differential",
          columns: ["Cause", "Clue", "Confirm"],
          rows: [
            ["Septic", "Risk factor, no movement", "Culture"],
            ["Gout", "First toe, tophi", "Needle crystals"],
            ["CPP", "Older, knee or wrist", "Rhomboid crystals"],
            ["Reactive", "Diarrhoea or urethritis", "Exclude sepsis, NAAT"],
            ["Haemarthrosis", "Rapid swelling", "Blood, clotting tests"],
            ["Tuberculosis", "Slow, wasting", "Biopsy, CBNAAT"],
          ],
        },
      ],
      remember: [
        "**Needle before antibiotic**.",
        "Four Cs: **Colour, Cells, Culture, Crystals**.",
        "**Crystals do not clear the joint** of infection.",
        "**2 hours blood, 24 hours crystal, days sepsis**.",
        "**Fat floats, bone is broken**.",
        "**Haemophilia: factor first**.",
        "Urate **needle negative**; pyrophosphate **positive**.",
        "Prosthesis: **hands off, send today**.",
      ],
    },
  },
};

export default revision;
