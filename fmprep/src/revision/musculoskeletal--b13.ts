import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-joint-hypermobility": {
    checked: "2026-12",
    updated: [
      "International EDS classification 2017: age-adjusted Beighton cut-offs of 6, 5 and 4, and the HSD category.",
      "December 2026 consortium recommendations (from secondary reports): hEDS to be grouped with HSD; new HSD criteria awaited.",
    ],
    master: {
      heading: "Joint hypermobility in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Movement beyond normal range for age, sex and ethnicity; a sign, not a disease"],
        [
          "Burden",
          "Commoner in girls, children and Asians; 44-59% of Indian school children in one study depending on cut-off",
        ],
        ["Mechanism", "Weak passive restraint and poor proprioception lead to muscle fatigue, microtrauma and pain"],
        ["Beighton score", "Finger, thumb, elbow, knee on each side plus palms to floor; total 9"],
        ["Cut-offs", "Child 6, puberty to 50 years 5, over 50 years 4"],
        [
          "History",
          "Activity-related pain, sprains, dislocations, fatigue, dizziness; family history of aortic disease",
        ],
        ["Examination", "Exclude synovitis; check scars, bruising, wrist and thumb signs, heart and eyes"],
        ["Differential", "HSD, EDS types, Marfan, osteogenesis imperfecta, arthritis, myopathy, fibromyalgia"],
        ["Investigations", "Clinical diagnosis; selected bloods; echo and genetics only for syndromic features"],
        ["Treatment", "Reassure, strengthen, train balance, pace; simple analgesia for flares; CBT for chronic pain"],
        ["Refer", "Synovitis, vascular or marfanoid features, recurrent dislocation, weakness"],
        ["Prognosis", "HSD has normal life expectancy; vascular EDS and Marfan carry vascular risk"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing a flexible patient",
        steps: [
          {
            label: "Measure the Beighton score",
            detail: "Child 6, puberty to 50 years 5, over 50 years 4",
          },
          {
            label: "Any red flags or syndromic signs?",
            detail: "Bruising, atrophic scars, wrist and thumb signs, murmur, family rupture",
            tone: "decision",
          },
          {
            label: "If yes: echo, eye review and genetics",
            detail: "Suspect Marfan, vascular or classical EDS",
            tone: "warn",
          },
          {
            label: "If no: is there pain or instability?",
            detail: "Exclude synovitis and weakness",
            tone: "decision",
          },
          {
            label: "No symptoms: reassure and discharge",
            detail: "No tests, no restrictions",
            tone: "good",
          },
          {
            label: "Symptoms: HSD or hEDS pathway",
            detail: "Apply criteria, start physiotherapy, review at 6-12 weeks",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for symptomatic hypermobility",
        steps: [
          {
            label: "Explain, reassure and pace activity",
            detail: "Keep in school, work and sport",
          },
          {
            label: "Strength, balance and core training",
            detail: "Mid-range, 5-10 minutes on most days, build slowly",
            tone: "good",
          },
          {
            label: "Short-term support and flare analgesia",
            detail: "Paracetamol, topical diclofenac, ibuprofen 400 mg three times daily for 5-10 days",
          },
          {
            label: "Persistent pain programme",
            detail: "CBT; amitriptyline 10-25 mg at night or duloxetine 30-60 mg daily",
          },
          {
            label: "Specialist care",
            detail: "Failed rehabilitation, recurrent dislocation; surgery is a last resort",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "HSD, vascular EDS and Marfan syndrome",
        columns: ["Feature", "HSD or hEDS", "Vascular EDS", "Marfan syndrome"],
        rows: [
          ["Joints", "Generalised laxity, instability", "Mainly small joints", "Lax, long fingers"],
          ["Skin", "Soft, minor changes", "Thin, translucent, bruises", "Striae"],
          ["Gene", "None confirmed", "COL3A1", "FBN1"],
          ["Main risk", "Pain and disability", "Arterial and organ rupture", "Aortic dissection"],
          ["Key test", "Clinical criteria", "Genetic test", "Echo and slit lamp"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Hypermobility** is movement beyond the normal range for age, sex and ethnicity.",
            "It is a **physical sign**, and most flexible people are healthy.",
            "It is commoner in **girls, children and Asian populations** and declines with age.",
            "Symptoms without another cause make it **hypermobility spectrum disorder (HSD)**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Weak ligaments make muscles work harder, so they tire and hurt.",
            "Poor **proprioception** delays protection and leads to sprains.",
            "**COL5A1** causes classical EDS and **COL3A1** causes vascular EDS.",
            "**FBN1** causes Marfan syndrome; hypermobile EDS has no confirmed gene.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Beighton score** is out of 9: four paired tests plus palms to floor.",
            "Cut-off is **6 in children, 5 from puberty to 50, and 4 after 50**.",
            "One point short still counts with **two positive questionnaire answers**.",
            "**hEDS** needs hypermobility, two of three supporting features, and exclusion of other disease.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Activity-related pain, worse in the evening, with short morning stiffness.",
            "Repeated **ankle sprains** or shoulder and patellar dislocation.",
            "Fatigue, postural dizziness, bowel symptoms and anxiety are common.",
            "Ask about **sudden death, aneurysm and organ rupture** in the family.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Record each side and use a goniometer.",
            "Look for **synovitis**, which hypermobility does not explain.",
            "**Wrist and thumb signs** suggest Marfan syndrome.",
            "**Thin skin with bruising** suggests vascular EDS.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**, with no confirmatory test.",
            "CBC, CRP, TSH, vitamin D or CK only when history suggests another disease.",
            "**Echo and slit lamp** for marfanoid features.",
            "**Genetic testing** for classical or vascular EDS and Marfan, not for hEDS.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Explain that the joints are flexible, not damaged.",
            "**Strength, balance and core exercises** are the main treatment.",
            "Pace activity and avoid repeated end-range stretching.",
            "Use paracetamol, topical NSAID or a short oral NSAID course.",
            "Avoid long-term **opioids and braces**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Recurrent sprains, dislocation, chronic pain and deconditioning.",
            "Sudden chest or abdominal pain may mean **arterial rupture or dissection**.",
            "Persistent swelling, weakness or night pain needs another diagnosis.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review function at **6-12 weeks**.",
            "Refer to **genetics and cardiology** for syndromic signs.",
            "Refer to rheumatology for synovitis or failed rehabilitation.",
            "Marfan syndrome needs at least **yearly aortic imaging**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "The **2017 classification** replaced the Brighton and Villefranche criteria.",
            "December 2026 recommendations reportedly group **hEDS with HSD**.",
            "New HSD criteria are awaited, so record which criteria were used.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used as adjuncts",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            [
              "Paracetamol",
              "500 mg-1 g oral every 6 hours as needed",
              "Flares; maximum 4 g/day",
              "Liver toxicity in overdose",
            ],
            ["Diclofenac 1% gel", "Topical 3-4 times daily", "1-3 weeks", "Rash; avoid in late pregnancy"],
            ["Ibuprofen", "400 mg oral three times daily", "5-10 days", "Gastritis, renal injury, asthma"],
            [
              "Amitriptyline",
              "10 mg oral at night, up to 25-50 mg",
              "Review at 6-8 weeks",
              "Sedation, dry mouth, tachycardia",
            ],
            ["Duloxetine", "30 mg then 60 mg oral daily", "Review at 6-8 weeks", "Nausea, raised blood pressure"],
          ],
        },
        {
          heading: "Beighton score",
          columns: ["Test", "Positive", "Points"],
          rows: [
            ["Little finger", "Extends beyond 90 degrees", "2"],
            ["Thumb", "Touches forearm", "2"],
            ["Elbow", "Hyperextends beyond 10 degrees", "2"],
            ["Knee", "Hyperextends beyond 10 degrees", "2"],
            ["Trunk", "Palms flat on floor", "1"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Next step"],
          rows: [
            ["HSD or hEDS", "Pain and instability", "Rehabilitate"],
            ["Marfan syndrome", "Tall, long fingers, lens dislocation", "Echo, eye review, genetics"],
            ["Vascular EDS", "Bruising, thin skin, rupture", "Urgent genetics and vascular review"],
            ["Osteogenesis imperfecta", "Fractures, blue sclera", "Bone clinic"],
            ["Inflammatory arthritis", "Swelling, long stiffness", "CRP, rheumatology"],
          ],
        },
      ],
      remember: [
        "**Beighton 9**: four pairs and one spine.",
        "**6-5-4**: child, adult, over 50.",
        "**COL3A1** is the dangerous collagen gene.",
        "**Strengthen, do not stretch.**",
        "A **hot swollen joint** is not hypermobility.",
        "**Low Beighton does not exclude** shoulder or ankle instability.",
      ],
    },
  },
  "musculoskeletal-bone-tumours": {
    checked: "2026-12",
    updated: [
      "British Sarcoma Group UK guideline 2024: bone pain or a mass always needs investigation and specialist referral.",
      "ASTRO 2024: single 8 Gy fraction retained; stereotactic radiotherapy conditional for selected patients.",
    ],
    master: {
      heading: "Bone tumours and metastatic bone disease in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Primary tumours arise in bone; secondary tumours spread to it and dominate after 40"],
        [
          "Common tumours",
          "Osteochondroma (benign), osteosarcoma and Ewing (young), chondrosarcoma, myeloma and metastases (older)",
        ],
        ["Primaries that spread", "Prostate, breast, kidney, thyroid, lung"],
        ["Mechanism", "PTHrP and RANKL drive osteoclasts; growth factors released from bone feed the tumour"],
        ["Red flags", "Night pain, enlarging mass, limp, trivial fracture, neurological signs, past cancer"],
        ["X-ray", "Margin, cortex, periosteal reaction, matrix, soft tissue; normal film does not exclude disease"],
        ["Next tests", "MRI whole bone, CT chest, bloods, myeloma screen, CT for primary"],
        ["Biopsy", "Planned at the sarcoma centre after MRI"],
        [
          "Primary treatment",
          "Osteosarcoma MAP plus surgery; Ewing VDC/IE plus surgery or radiotherapy; chondrosarcoma surgery",
        ],
        ["Metastasis treatment", "Analgesia, 8 Gy, fixation by Mirels, zoledronic acid or denosumab"],
        ["Emergencies", "Cord compression, hypercalcaemia, fracture, neutropenic sepsis"],
        ["Follow-up", "Function, pain, creatinine, calcium, jaw; chest imaging after sarcoma"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected bone tumour in the clinic",
        steps: [
          {
            label: "Persistent, night or rest bone pain, or a bony mass",
            detail: "Do not label as sprain or growing pains",
          },
          {
            label: "X-ray the whole bone in two views",
            detail: "Within 48 hours in a child or young person",
          },
          {
            label: "Is the X-ray suspicious?",
            detail: "Lysis, cortical breach, periosteal reaction, mass",
            tone: "decision",
          },
          {
            label: "Yes: refer directly to a sarcoma centre",
            detail: "Child within 48 hours, adult within 2 weeks; no local biopsy",
            tone: "warn",
          },
          {
            label: "Normal film but pain persists",
            detail: "Arrange MRI; review within 2 weeks",
            tone: "warn",
          },
          {
            label: "MRI, CT chest, then planned biopsy",
            detail: "Performed by the treating sarcoma team",
          },
          {
            label: "Multidisciplinary treatment",
            detail: "Chemotherapy, limb salvage, radiotherapy as indicated",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing painful bone metastasis",
        steps: [
          {
            label: "Confirm diagnosis and screen for emergencies",
            detail: "Neurology, calcium, fracture risk",
          },
          {
            label: "Analgesia and protected loading",
            detail: "Morphine 5-10 mg oral every 4 hours with laxative; lower dose if frail",
          },
          {
            label: "Local treatment",
            detail: "Single 8 Gy fraction for uncomplicated pain",
            tone: "good",
          },
          {
            label: "Bone-targeted drug",
            detail: "Zoledronic acid 4 mg every 12 weeks or denosumab 120 mg every 4 weeks",
          },
          {
            label: "Prophylactic fixation",
            detail: "Consider at Mirels 8; usually advise at 9 or more, then radiotherapy",
            tone: "decision",
          },
          {
            label: "Systemic cancer and palliative care",
            detail: "Continue together, review goals",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Bone tumour by region of the long bone",
        root: "Where in the bone is the lesion?",
        arms: [
          {
            label: "Epiphysis",
            tone: "neutral",
            steps: ["Skeletally mature: giant cell tumour", "Growing child: chondroblastoma"],
          },
          {
            label: "Metaphysis",
            tone: "warn",
            steps: [
              "Osteosarcoma: sunburst, Codman triangle",
              "Osteochondroma: stalk continuous with medulla",
              "Simple or aneurysmal bone cyst",
            ],
          },
          {
            label: "Diaphysis",
            tone: "warn",
            steps: ["Ewing sarcoma: onion skin", "Osteoid osteoma: nidus and night pain", "Myeloma or metastasis after 40"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Metastasis and myeloma** are the first thoughts in an adult over 40.",
            "**Osteosarcoma** is the commonest primary bone cancer of adolescents.",
            "**Osteochondroma** is the commonest benign bone tumour.",
            "Bone cancers form about **0.9% of cancers** in the Mumbai registry.",
            "Common primaries are **prostate, breast, kidney, thyroid and lung**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Tumour **PTHrP** raises RANKL, which activates osteoclasts.",
            "Resorbed bone releases growth factors that feed the tumour.",
            "Prostate cancer usually forms dense but weak **blastic** bone.",
            "Fast tumours lift the periosteum, causing **sunburst, onion skin or Codman triangle**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Epiphysis**: giant cell tumour. **Metaphysis**: osteosarcoma. **Diaphysis**: Ewing sarcoma.",
            "**Enneking**: I low grade, II high grade, III metastatic; A inside, B outside compartment.",
            "**Mirels** scores site, pain, lesion type and size out of 12.",
            "**SINS** 13-18 means an unstable spine.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Night or rest pain and a **growing deep mass** are key warnings.",
            "Ewing sarcoma may cause fever and mimic **osteomyelitis**.",
            "Night pain relieved by aspirin suggests **osteoid osteoma**.",
            "Thigh pain on standing with a lytic lesion warns of **fracture**.",
            "Always ask about weakness, gait and **bladder function**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Metastasis destroys the **pedicle**; tuberculosis destroys the **disc**.",
            "Growing pains are bilateral, with no limp and normal examination.",
            "Consider stress fracture, osteomyelitis, myeloma and brown tumour.",
            "Send tissue for histology, culture and **CBNAAT**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**X-ray the whole bone** in two views first.",
            "Child with unexplained bone pain or swelling: **X-ray within 48 hours**.",
            "Persistent pain with normal X-ray needs **MRI**.",
            "Check calcium, ALP, LDH, creatinine, CBC and ESR.",
            "Over 40: add electrophoresis, free light chains and PSA in men.",
            "**Biopsy only at the sarcoma centre** after MRI.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Protect the limb, treat pain and refer with the images.",
            "Osteosarcoma: **MAP chemotherapy and wide resection**.",
            "Ewing sarcoma: **VDC/IE with surgery or radiotherapy**.",
            "Painful metastasis: **single 8 Gy fraction**.",
            "Zoledronic acid or denosumab reduces skeletal events.",
            "Consider fixation at **Mirels 8, usually at 9 or more**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Cord compression: **dexamethasone 16 mg/day**, whole-spine MRI and urgent treatment.",
            "Hypercalcaemia: IV saline, then **zoledronic acid 4 mg IV**.",
            "Fracture: splint, image the whole bone and diagnose before fixation.",
            "Neutropenic fever: antibiotic **within 1 hour**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Avoid zoledronic acid if creatinine clearance is **below 30 mL/min**.",
            "Denosumab in CKD can cause **severe hypocalcaemia**.",
            "Discuss fertility, school and limb reconstruction in young patients.",
            "Avoid bone-targeted drugs in pregnancy.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer suspected sarcoma directly to an **accredited team**.",
            "After treatment, watch the local site and chest.",
            "On bone drugs, check **teeth, calcium and creatinine**.",
            "Involve palliative care early.",
            "UK 2024 guidance: bone pain or a mass **always needs investigation**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in metastatic bone disease",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            [
              "Morphine immediate release",
              "5-10 mg oral every 4 hours; 2.5-5 mg if frail",
              "Titrate to pain",
              "Constipation, drowsiness; caution in renal failure",
            ],
            [
              "Zoledronic acid",
              "4 mg IV over at least 15 minutes",
              "Every 12 weeks or 3-4 weeks",
              "Renal toxicity, hypocalcaemia, jaw osteonecrosis",
            ],
            ["Denosumab", "120 mg SC", "Every 4 weeks", "Severe hypocalcaemia, jaw osteonecrosis"],
            [
              "Dexamethasone",
              "16 mg/day oral or IV for cord compression",
              "Taper after treatment",
              "Hyperglycaemia, infection, GI bleed",
            ],
            ["Calcitonin", "4 IU/kg SC or IM every 12 hours", "Up to 48 hours", "Flushing, loss of effect"],
          ],
        },
        {
          heading: "Common primary tumours",
          columns: ["Tumour", "Age and site", "X-ray", "Treatment"],
          rows: [
            ["Osteosarcoma", "10-20 years, metaphysis near knee", "Sunburst, Codman triangle", "MAP and resection"],
            [
              "Ewing sarcoma",
              "5-20 years, diaphysis, pelvis",
              "Onion skin, permeative",
              "VDC/IE, surgery or radiotherapy",
            ],
            ["Chondrosarcoma", "40-70 years, pelvis", "Rings and arcs", "Wide excision"],
            ["Giant cell tumour", "20-40 years, epiphysis", "Soap bubble", "Curettage or resection"],
            ["Osteoid osteoma", "10-30 years, cortex", "Small nidus", "NSAID or ablation"],
          ],
        },
        {
          heading: "Mirels score",
          columns: ["Feature", "1", "2", "3"],
          rows: [
            ["Site", "Upper limb", "Lower limb", "Peritrochanteric"],
            ["Pain", "Mild", "Moderate", "On loading"],
            ["Lesion", "Blastic", "Mixed", "Lytic"],
            ["Shaft size", "Under 1/3", "1/3 to 2/3", "Over 2/3"],
          ],
        },
      ],
      remember: [
        "**PB-KTL (lead kettle)**: Prostate, Breast, Kidney, Thyroid, Lung.",
        "**Bad cancer eats the pedicle; bad bugs eat the disc.**",
        "**Image, refer, then biopsy.**",
        "**8 Gy once** for simple painful metastasis.",
        "**Normal X-ray plus persistent pain equals MRI.**",
        "**Teeth, calcium, vitamin D and creatinine** before zoledronic acid or denosumab.",
        "**Sunburst is osteosarcoma; onion skin is Ewing.**",
      ],
    },
  },
  "musculoskeletal-sacroiliitis-coccydynia": {
    checked: "2026-12",
    updated: [
      "Multispecialty sacroiliac consensus 2025 (AAPM and ASRA Pain Medicine): 50% relief for diagnostic block, 30% or more for therapeutic benefit.",
    ],
    master: {
      heading: "Coccydynia and sacroiliac pain in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Coccydynia", "Pain at the coccyx on sitting and rising; commoner in women"],
        ["Sacroiliac pain", "Buttock pain below L5; 15-30% of low axial pain"],
        ["Coccyx causes", "Fall, childbirth, abnormal mobility, spicule, obesity"],
        ["Sacroiliac causes", "Mechanical, spondyloarthritis, TB, Brucella, pyogenic, fracture, tumour"],
        ["History", "Separate loading pain from night pain and stiffness; ask fever, raw milk and cancer"],
        ["Examination", "Focal coccyx tenderness; Fortin sign; three or more provocation tests"],
        ["Investigations", "None if simple; ESR, CRP, X-ray, then MRI with STIR; cultures and biopsy for infection"],
        ["Coccyx treatment", "Wedge cushion, bowel care, NSAID, physiotherapy, injection, then selected surgery"],
        [
          "Mechanical SI treatment",
          "Exercise, load correction, belt, short NSAID; injection or radiofrequency if refractory",
        ],
        ["Inflammatory treatment", "Exercise, full-dose NSAID, biologic by rheumatology"],
        ["Infective treatment", "Culture-directed antibiotics; 2HRZE then 10HRE for TB"],
        ["Refer urgently", "Fever, neurological deficit, cancer, fracture, unstable pelvis"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Buttock or tailbone pain in the OPD",
        steps: [
          {
            label: "Locate the pain with one finger",
            detail: "Midline coccyx or below the posterior iliac spine",
          },
          {
            label: "Any red flag?",
            detail: "Fever, weakness, bladder change, cancer, trivial fracture",
            tone: "decision",
          },
          {
            label: "Yes: urgent MRI, bloods and referral",
            detail: "Blood cultures if febrile; biopsy for suspected infection or tumour",
            tone: "warn",
          },
          {
            label: "Night pain and stiffness, better with exercise?",
            detail: "Onset before 45 years",
            tone: "decision",
          },
          {
            label: "Yes: CRP, X-ray pelvis, MRI with STIR",
            detail: "Refer to rheumatology",
            tone: "warn",
          },
          {
            label: "Midline pain on sitting: coccydynia",
            detail: "Cushion, bowel care, short NSAID course",
            tone: "good",
          },
          {
            label: "Three or more SI tests positive: mechanical pain",
            detail: "Exercise and load correction; review at 4-6 weeks",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Coccydynia treatment ladder",
        steps: [
          {
            label: "Off-load and educate",
            detail: "Wedge cushion, lean forward, breaks every 20-30 minutes",
          },
          {
            label: "Analgesia and bowel care",
            detail: "Naproxen 250-500 mg twice daily for 1-2 weeks; lactulose if constipated",
          },
          {
            label: "Physiotherapy",
            detail: "Pelvic floor relaxation, stretching and posture",
            tone: "good",
          },
          {
            label: "Local injection",
            detail: "Methylprednisolone 40 mg with lidocaine after 6-8 weeks",
            tone: "decision",
          },
          {
            label: "Ganglion impar block",
            detail: "Image-guided, for persistent pain",
          },
          {
            label: "Coccygectomy",
            detail: "Selected cases after prolonged failure; infection about 10%",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Mechanical, inflammatory and infective sacroiliac pain",
        columns: ["Feature", "Mechanical", "Inflammatory", "Infective"],
        rows: [
          ["Onset", "After load or pregnancy", "Gradual, before 45 years", "Days to weeks"],
          ["Pattern", "Worse on loading", "Night pain, better with exercise", "Constant, cannot bear weight"],
          ["Side", "Usually one", "Both or alternating", "Usually one"],
          ["CRP", "Normal", "Often raised", "Raised"],
          ["Treatment", "Exercise", "NSAID then biologic", "Antibiotic or TB treatment"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Coccydynia** is tailbone pain on sitting and on rising.",
            "**Sacroiliac pain** is buttock pain arising below L5.",
            "**Sacroiliitis** means joint inflammation and needs a cause.",
            "Sacroiliac pain explains **15-30%** of pain mainly below L5.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Coccyx: **fall, childbirth**, cycling, obesity or abnormal mobility.",
            "Mechanical sacroiliac: pregnancy, uneven gait or **previous lumbar fusion**.",
            "Inflammatory: axial spondyloarthritis, psoriasis or bowel disease.",
            "Infective: **Staphylococcus, tuberculosis and Brucella**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Leaning back shifts body weight onto the coccyx.",
            "Too much, too little or backward coccyx movement can hurt.",
            "**TNF and IL-17** drive inflammatory sacroiliitis.",
            "MRI shows bone oedema before X-ray shows erosion.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Coccyx pain peaks on **standing up from a chair**.",
            "Mechanical sacroiliac pain worsens with stairs and turning in bed.",
            "**Night pain and stiffness improving with exercise** suggest inflammation.",
            "Fever and inability to bear weight suggest infection.",
            "Ask about **raw milk, TB contact and cancer**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Press the coccyx and look for pit, sinus or swelling.",
            "**Fortin sign**: one finger below and medial to the posterior iliac spine.",
            "Tests: distraction, compression, thigh thrust, Gaenslen and sacral thrust.",
            "**Three or more positive tests** support joint pain.",
            "Always check hip, nerves and saddle sensation.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Simple recent pain needs **no imaging**.",
            "Persistent coccyx pain: **sitting and standing lateral films**.",
            "Suspected sacroiliitis: CRP, X-ray pelvis and **MRI with STIR**.",
            "Infection: blood culture, Brucella serology and biopsy with CBNAAT.",
            "HLA-B27 supports but never proves disease.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Coccyx: **wedge cushion**, breaks from sitting and bowel care.",
            "Mechanical joint pain: **core and gluteal exercise** for 6-12 weeks.",
            "Give paracetamol or an NSAID for 1-2 weeks if safe.",
            "Axial spondyloarthritis: exercise and a **full-dose NSAID**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Coccyx: local steroid injection, then **ganglion impar block**.",
            "**Coccygectomy** is the last resort.",
            "Mechanical joint pain: guided injection or radiofrequency ablation.",
            "Active spondyloarthritis after two NSAIDs: **biologic by rheumatology**.",
            "TB: **2HRZE then 10HRE**; Brucella: doxycycline-based combination.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Fever, weakness, retention, weight loss and past cancer need urgent review.",
            "Older patients may have a **sacral insufficiency fracture** despite normal X-ray.",
            "Never inject steroid into a possibly infected joint.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **4-6 weeks** and question the diagnosis if not improving.",
            "Refer inflammatory pain early to rheumatology.",
            "Refer mechanical pain after **8-12 weeks** of failed care.",
            "The 2025 consensus uses **50% relief** for a positive diagnostic block.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and injections",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            [
              "Paracetamol",
              "500 mg-1 g oral every 6 hours as needed",
              "Flares; maximum 4 g/day",
              "Liver toxicity in overdose",
            ],
            [
              "Naproxen",
              "250-500 mg oral twice daily",
              "1-2 weeks; 2-4 week trial in axial SpA",
              "GI bleed, renal injury; avoid in later pregnancy",
            ],
            [
              "Methylprednisolone with lidocaine",
              "40 mg local injection",
              "Single dose, then review",
              "Infection, raised glucose, skin atrophy",
            ],
            ["Adalimumab", "40 mg SC every 2 weeks", "Assess at about 12 weeks", "Screen for TB and hepatitis B"],
            [
              "Doxycycline in combination",
              "100 mg oral twice daily",
              "At least 6 weeks for Brucella",
              "Oesophagitis; avoid in pregnancy",
            ],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Main clue", "Test"],
          rows: [
            ["Lumbar disc disease", "Pain below knee, nerve signs", "Clinical, MRI if red flags"],
            ["Hip disease", "Groin pain, poor internal rotation", "X-ray hip"],
            ["Septic sacroiliitis", "Fever, cannot bear weight", "MRI and cultures"],
            ["Insufficiency fracture", "Older, sudden pain", "MRI"],
            ["Pilonidal disease", "Pit, hair, discharge", "Clinical"],
            ["Tumour", "Constant night pain", "MRI and biopsy"],
          ],
        },
        {
          heading: "X-ray grades of sacroiliitis",
          columns: ["Grade", "Finding"],
          rows: [
            ["0", "Normal"],
            ["1", "Suspicious"],
            ["2", "Small erosions or sclerosis"],
            ["3", "Definite change or partial ankylosis"],
            ["4", "Complete ankylosis"],
          ],
        },
      ],
      remember: [
        "**Sit and stand up hurts**: coccydynia.",
        "**FABER**: pain behind is sacroiliac; pain in front is hip.",
        "**Three tests, not one.**",
        "**One-sided plus fever**: infection first.",
        "**Grade 2 both sides or grade 3-4 one side** is radiographic sacroiliitis.",
        "**Cushion first, coccygectomy last.**",
      ],
    },
  },
  "musculoskeletal-dupuytren-hand-deformities": {
    checked: "2026-12",
    updated: [
      "DISC trial (NEJM 2024): collagenase was not non-inferior to limited fasciectomy at one year.",
      "RIDD trial (Lancet Rheumatology 2022): intranodular adalimumab softened early nodules; still off-label.",
    ],
    master: {
      heading: "Dupuytren's contracture and hand deformities in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Benign fibroproliferative disease of palmar fascia causing fixed finger flexion"],
        ["Who", "Older men, family history, diabetes, alcohol, smoking, vibration"],
        ["Mechanism", "TGF-beta, myofibroblasts and type III collagen form nodules, then cords"],
        ["Features", "Painless nodule, skin pits, cord; ring then little finger"],
        ["Bedside test", "Palm cannot lie flat on the table; measure MCP and PIP angles"],
        ["Associations", "Garrod pads, Ledderhose, Peyronie"],
        ["Tubiana stage", "1 up to 45, 2 45-90, 3 90-135, 4 over 135 degrees"],
        ["Differential", "Trigger finger, cheiroarthropathy, claw hand, Volkmann, camptodactyly"],
        ["Primary care", "Explain, observe, tabletop test, control risks; splints do not prevent progression"],
        ["Specialist care", "Limited fasciectomy, needle fasciotomy, collagenase where available"],
        ["Refer", "MCP over 30 degrees, significant PIP contracture or lost function"],
        [
          "Other deformities",
          "Mallet: DIP drop; boutonniere: PIP flexed; swan neck: PIP hyperextended; claw: ulnar nerve",
        ],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing a finger that will not straighten",
        steps: [
          {
            label: "Exclude an emergency",
            detail: "Kanavel signs, open injury, ischaemia, compartment syndrome",
            tone: "warn",
          },
          {
            label: "Can it be straightened passively?",
            detail: "Test with wrist extended and flexed",
            tone: "decision",
          },
          {
            label: "Yes, with clicking: trigger finger",
            detail: "Night splint or triamcinolone 10-20 mg into the sheath",
          },
          {
            label: "Yes, with weakness or numbness: nerve lesion",
            detail: "Feel ulnar nerve; assess for leprosy",
            tone: "warn",
          },
          {
            label: "No, with palmar cord: Dupuytren's",
            detail: "Tabletop test and joint angles",
          },
          {
            label: "No, several stiff fingers and waxy skin",
            detail: "Diabetic cheiroarthropathy; check HbA1c",
          },
          {
            label: "Treat cause and record function",
            detail: "Review or refer by severity",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Dupuytren's disease: treatment ladder",
        steps: [
          {
            label: "Nodule without contracture",
            detail: "Explain, observe, tabletop test every few months",
            tone: "good",
          },
          {
            label: "Positive tabletop test or functional loss",
            detail: "Measure angles and offer hand surgery opinion",
            tone: "decision",
          },
          {
            label: "Suitable MCP cord or frail patient",
            detail: "Needle fasciotomy; collagenase where available",
          },
          {
            label: "Established MCP or PIP contracture",
            detail: "Limited fasciectomy and hand therapy",
          },
          {
            label: "Recurrent or aggressive disease",
            detail: "Dermofasciectomy; discuss guarded result",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Finger deformities by posture",
        columns: ["Deformity", "PIP joint", "DIP joint", "First treatment"],
        rows: [
          ["Mallet finger", "Normal", "Flexed", "DIP extension splint 6-8 weeks"],
          ["Boutonniere", "Flexed", "Hyperextended", "PIP extension splint about 6 weeks"],
          ["Swan neck", "Hyperextended", "Flexed", "Ring splint and treat cause"],
          ["Ulnar claw", "Flexed", "Flexed", "Treat nerve cause; anticlaw splint"],
          ["Dupuytren's", "Flexed", "Usually normal", "Observe or refer for release"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Dupuytren's disease** is benign fibrosis of the palmar fascia.",
            "It forms **nodules, cords and fixed finger flexion**.",
            "The **ring finger** is affected most, then the little finger.",
            "It is a disease of **fascia, not tendon**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Family history, older age and male sex are important.",
            "**Diabetes, alcohol and smoking** are associated.",
            "Early onset, bilateral disease and ectopic lesions predict **recurrence**.",
            "Other deformities come from tendon, nerve, joint or muscle damage.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**TGF-beta** turns fibroblasts into contracting myofibroblasts.",
            "Type III collagen builds nodules and then cords.",
            "A **pretendinous cord** bends the MCP joint.",
            "A **spiral cord** displaces the digital nerve and artery.",
            "The **PIP joint stiffens early** and recovers poorly.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Luck stages**: proliferative, involutional and residual.",
            "**Tubiana**: 1 up to 45 degrees, 2 up to 90, 3 up to 135, 4 above.",
            "Record MCP and PIP angles separately.",
            "Ask whether any deformity is **flexible or fixed**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Painless palmar nodule, skin pit and tight cord.",
            "Gloves, pockets and face washing become difficult.",
            "**Tabletop test** is positive when the hand cannot lie flat.",
            "Look for **Garrod pads, plantar nodules and Peyronie disease**.",
            "Test tendons, nerves and circulation every time.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Trigger finger** clicks and is tender at the A1 pulley.",
            "**Diabetic cheiroarthropathy** gives waxy skin and a prayer sign.",
            "**Claw hand** has weakness and sensory loss; think of leprosy.",
            "**Volkmann contracture** improves when the wrist is flexed.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Dupuytren's disease is a **clinical diagnosis**.",
            "Check **HbA1c** if diabetes status is unknown.",
            "X-ray after trauma or when joint disease is likely.",
            "Use anti-CCP for suspected rheumatoid deformity.",
            "Test nerves and skin sensation when there is clawing.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "No contracture: **explain, observe and repeat the tabletop test**.",
            "Stretching and splints do not reliably stop Dupuytren's progression.",
            "Trigger finger: splint, then **triamcinolone 10-20 mg** into the sheath.",
            "Mallet finger: **continuous DIP extension for 6-8 weeks**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Limited fasciectomy** is standard for established contracture.",
            "**Needle fasciotomy** is quick but recurs more often.",
            "Collagenase supply is limited.",
            "**DISC 2024** showed better one-year function after surgery.",
            "Adalimumab for early nodules remains **off-label**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer if **MCP contracture exceeds 30 degrees** or PIP is significantly contracted.",
            "Refer sooner for lost function or rapid progression.",
            "Review stable disease every **6-12 months**.",
            "**Kanavel signs, tendon injury or ischaemia** need same-day referral.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and injections",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            [
              "Triamcinolone (trigger finger)",
              "10-20 mg into tendon sheath with lidocaine",
              "One dose; may repeat once",
              "Raised glucose, skin atrophy, tendon rupture",
            ],
            [
              "Collagenase",
              "0.58 mg into the cord by a specialist",
              "Manipulate after 1-3 days",
              "Skin tear, bruising, tendon rupture",
            ],
            [
              "Adalimumab (off-label)",
              "40 mg into the nodule",
              "Every 3 months for 4 doses in trial",
              "Local reaction, infection",
            ],
            [
              "Prednisolone (leprosy neuritis)",
              "40-60 mg oral daily",
              "Taper over 12-24 weeks",
              "Hyperglycaemia, infection",
            ],
            ["Paracetamol", "500 mg-1 g oral every 6 hours as needed", "Few days", "Liver toxicity in overdose"],
          ],
        },
        {
          heading: "Bent finger: differential",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Dupuytren's", "Cord, cannot extend passively", "Tabletop test"],
            ["Trigger finger", "Clicks at A1 pulley", "Splint or injection"],
            ["Cheiroarthropathy", "Prayer sign, diabetes", "Glucose control and therapy"],
            ["Ulnar claw", "Numb little finger", "Find cause, check leprosy"],
            ["Sheath infection", "Kanavel signs", "Emergency surgery"],
          ],
        },
        {
          heading: "Tubiana stages",
          columns: ["Stage", "Total flexion"],
          rows: [
            ["N", "Nodule only"],
            ["1", "Up to 45 degrees"],
            ["2", "45-90 degrees"],
            ["3", "90-135 degrees"],
            ["4", "Over 135 degrees"],
          ],
        },
      ],
      remember: [
        "**Fascia, not flexor tendon.**",
        "**Ring, then little.**",
        "**Cannot lay it flat: refer.**",
        "**MCP is easy, PIP is hard.**",
        "**Knuckles, soles, penis**: Garrod, Ledderhose, Peyronie.",
        "**Swan neck**: PIP goes back, DIP goes down.",
        "**Mallet**: 6-8 weeks without a single bend.",
      ],
    },
  },
};

export default revision;
