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
};

export default revision;
