import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-vertebral-compression-fracture": {
    checked: "2026-12",
    updated: [
      "NASS 2025 guideline on osteoporotic vertebral fractures: bracing optional, no preferred type.",
      "Cochrane 2018 remains the key evidence: vertebroplasty not better than sham.",
    ],
    master: {
      heading: "Vertebral compression fracture: the whole answer",
      columns: [
        "Heading",
        "What to write",
      ],
      rows: [
        [
          "Definition",
          "Body height loss of **20% or more**; commonest osteoporotic fracture; two-thirds silent",
        ],
        [
          "Causes",
          "Osteoporosis, steroids, metastasis, myeloma, TB, trauma, osteomalacia",
        ],
        [
          "Mechanism",
          "Trabecular loss, anterior column fails on flexion, load shifts to the next vertebra",
        ],
        [
          "Grading",
          "Genant 1: 20-25%, 2: 25-40%, 3: over 40%; wedge, biconcave, crush",
        ],
        [
          "History",
          "Sudden pain after lifting, or silent height loss; ask cancer, TB, bladder",
        ],
        [
          "Examination",
          "Height, percussion pain, kyphosis or gibbus, leg neurology",
        ],
        [
          "Exclude",
          "**Malignant** (pedicle, above T5, convex wall) and **TB** (disc, abscess)",
        ],
        [
          "Tests",
          "X-ray, CBC, ESR, calcium, creatinine, electrophoresis; MRI with STIR",
        ],
        [
          "Pain relief",
          "Paracetamol, short NSAID, brief tramadol, calcitonin up to 4 weeks",
        ],
        [
          "Mobilise",
          "1-2 days rest, early walking, optional brace 6-8 weeks, extensor exercise",
        ],
        [
          "Cement",
          "Not better than sham; selected severe early pain only",
        ],
        [
          "Bone treatment",
          "Calcium, vitamin D, alendronate or zoledronate; anabolic if very high risk",
        ],
        [
          "Refer",
          "Deficit same day; tumour, infection or burst urgently",
        ],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Working up a collapsed vertebra",
        steps: [
          {
            label: "Suspect",
            detail: "Sudden midline pain, or 4 cm height loss",
            tone: "neutral",
          },
          {
            label: "Neurological deficit or retention?",
            detail: "Yes: MRI whole spine today and spinal team",
            tone: "warn",
          },
          {
            label: "X-ray AP and lateral",
            detail: "Look at disc, pedicle, posterior wall and level",
            tone: "neutral",
          },
          {
            label: "Any red flag for tumour or infection?",
            detail: "Above T5, lost pedicle, fever, high ESR, cancer",
            tone: "decision",
          },
          {
            label: "Red flag present: MRI then biopsy",
            detail: "Histology, CBNAAT and culture; electrophoresis",
            tone: "warn",
          },
          {
            label: "No red flag: osteoporotic fracture",
            detail: "Bloods for secondary causes, DXA later",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treating an osteoporotic vertebral fracture",
        steps: [
          {
            label: "Explain and mobilise",
            detail: "1-2 days rest at most, then walk daily",
            tone: "neutral",
          },
          {
            label: "Regular paracetamol",
            detail: "1 g 6-8 hourly, lower if frail",
            tone: "neutral",
          },
          {
            label: "Short NSAID or weak opioid",
            detail: "Naproxen 5-7 days with PPI, or tramadol with laxative",
            tone: "neutral",
          },
          {
            label: "Add-ons for acute pain",
            detail: "Calcitonin up to 4 weeks; brace 6-8 weeks",
            tone: "neutral",
          },
          {
            label: "Still disabled by pain",
            detail: "MRI oedema at the level: specialist opinion on cement",
            tone: "decision",
          },
          {
            label: "Bone protection for everyone",
            detail: "Vitamin D, calcium, alendronate 70 mg weekly or zoledronate 5 mg yearly",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Three causes of collapse",
        columns: [
          "Clue",
          "Osteoporotic",
          "Malignant",
          "TB",
        ],
        rows: [
          [
            "Disc",
            "Normal",
            "Normal",
            "Damaged",
          ],
          [
            "Pedicle",
            "Normal",
            "Destroyed",
            "Usually normal",
          ],
          [
            "Posterior wall",
            "Straight",
            "Convex",
            "Gibbus",
          ],
          [
            "Soft tissue",
            "None",
            "Solid mass",
            "Thin-walled abscess",
          ],
          [
            "Test",
            "MRI, DXA",
            "Biopsy, electrophoresis",
            "CBNAAT, culture",
          ],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **vertebral compression fracture** is loss of 20% or more of vertebral body height.",
            "It is the **commonest osteoporotic fracture**.",
            "About **two-thirds are silent**.",
            "Common sites are **T12-L1** and **T7-T8**.",
            "About **1 in 5 women** fracture another vertebra within a year.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Osteoporosis** is the main cause: age, menopause, low weight, smoking and alcohol.",
            "**Steroids** can cause fracture within 3-6 months.",
            "**Malignancy**: metastasis and myeloma.",
            "**Infection**: tuberculosis and pyogenic discitis.",
            "**Stopping denosumab** without follow-on treatment causes multiple fractures.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Shape**: wedge, biconcave or crush.",
            "**Genant**: mild 20-25%, moderate 25-40%, severe over 40% height loss.",
            "**Compression** involves only the anterior column and is stable.",
            "**Burst** involves the middle column and may injure the cord.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Sudden midline pain** follows lifting, coughing or bending, and eases on lying down.",
            "**Height loss** of 4 cm from youth, or 2 cm between visits, needs an X-ray.",
            "**Percussion pain** over the spine suggests an acute fracture.",
            "**Smooth stoop** suggests osteoporosis; a **sharp gibbus** suggests TB or tumour.",
            "**Neurology must be normal** in a simple wedge.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Malignant**: above T5, lost pedicle, convex posterior wall or mass.",
            "**TB**: two adjacent bodies with the disc, abscess and fever.",
            "**Myeloma** mimics osteoporosis; look for anaemia, high calcium and raised creatinine.",
            "**Osteomalacia**: diffuse pain, proximal weakness and high ALP.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**X-ray** AP and lateral first; compare with old films.",
            "**Bloods**: CBC, ESR, calcium, creatinine, ALP, vitamin D and TSH.",
            "**Electrophoresis and free light chains** screen for myeloma.",
            "**MRI with STIR** dates the fracture and separates the causes.",
            "**Biopsy** if tumour or infection is possible.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Early walking**; no more than 1-2 days in bed.",
            "**Paracetamol 1 g** every 6-8 hours, regularly.",
            "**Naproxen** for 5-7 days with a PPI if safe.",
            "**Calcitonin** helps acute pain only, for up to 4 weeks.",
            "**Brace** is optional for 6-8 weeks; no type is proven best.",
            "**Start osteoporosis treatment** before the patient leaves your care.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Vertebroplasty** was not better than sham in Cochrane 2018.",
            "**VAPOUR** suggested benefit in severe pain within about 3 weeks.",
            "Consider cement only with **MRI oedema**, disabling pain and no deficit.",
            "**Harms**: cement leak, nerve injury and lung embolism.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Leg weakness, retention or saddle numbness** needs MRI the same day.",
            "**Cancer history, fever or weight loss** needs urgent investigation.",
            "**Pain worse after 6 weeks** needs MRI.",
            "**Late effects**: kyphosis, poor lung function, falls and further fractures.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Review at 1-2 weeks** for pain, bowels and leg neurology.",
            "**Review at 6 weeks** and stop the brace.",
            "**Yearly**: height, adherence, falls and vitamin D.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs after vertebral fracture",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions",
          ],
          rows: [
            [
              "Paracetamol",
              "1 g oral 6-8 hourly, max 4 g/day",
              "2-4 weeks",
              "Liver toxicity; lower dose if frail",
            ],
            [
              "Naproxen",
              "250-500 mg oral twice daily with PPI",
              "5-7 days",
              "Avoid in CKD, heart failure, ulcer",
            ],
            [
              "Tramadol",
              "50 mg oral 8-hourly",
              "3-7 days",
              "Falls, constipation, seizures",
            ],
            [
              "Calcitonin",
              "100 IU SC daily or 200 IU nasal daily",
              "Up to 4 weeks",
              "Nausea, flushing, low calcium",
            ],
            [
              "Alendronate",
              "70 mg oral weekly",
              "5 years, then review",
              "Oesophagitis; avoid eGFR under 35",
            ],
            [
              "Zoledronic acid",
              "5 mg IV yearly",
              "3 years, then review",
              "Flu-like reaction, low calcium",
            ],
          ],
        },
        {
          heading: "Which collapse is it?",
          columns: [
            "Clue",
            "Osteoporotic",
            "Malignant",
            "TB",
          ],
          rows: [
            [
              "Disc",
              "Preserved",
              "Preserved",
              "Damaged",
            ],
            [
              "Pedicle",
              "Intact",
              "Lost",
              "Usually intact",
            ],
            [
              "Soft tissue",
              "None",
              "Solid mass",
              "Smooth abscess",
            ],
            [
              "Level",
              "Below T5",
              "Any, even above T5",
              "Lower thoracic, lumbar",
            ],
          ],
        },
        {
          heading: "Genant grades",
          columns: [
            "Grade",
            "Height loss",
            "Meaning",
          ],
          rows: [
            [
              "1",
              "20-25%",
              "Mild",
            ],
            [
              "2",
              "25-40%",
              "Moderate",
            ],
            [
              "3",
              "Over 40%",
              "Severe, very high risk",
            ],
          ],
        },
      ],
      remember: [
        "**Disc gone, think infection; pedicle gone, think cancer.**",
        "**Above T5 is not osteoporosis** until proved.",
        "**4 and 2**: 4 cm from youth, 2 cm between visits.",
        "**Genant 20-25-40** are the height-loss steps.",
        "**Walk early**: bed rest makes bone weaker.",
        "**Sham equals cement** in most blinded trials.",
        "**Fracture first, T-score second**: a fragility fracture is osteoporosis.",
      ],
    },
  },
  "musculoskeletal-spinal-tuberculosis": {
    checked: "2026-12",
    updated: [
      "ICMR Standard Treatment Workflows 2022: suspect after 6 weeks of pain; 2HRZE + 10HRE for paediatric osteoarticular TB.",
      "2025 Indian study: MRI is the best guide to stopping treatment beyond 12 months.",
    ],
    master: {
      heading: "TB of spine and joints: the whole answer",
      columns: [
        "Heading",
        "What to write",
      ],
      rows: [
        [
          "Definition",
          "Blood-borne TB of bone or synovium; **half in the spine**, then hip, knee",
        ],
        [
          "Why it behaves so",
          "Shared blood supply gives two vertebrae; no enzymes, so disc is lost late",
        ],
        [
          "Types",
          "Paradiscal (commonest), central, anterior, appendiceal",
        ],
        [
          "Suspect",
          "Pain **over 6 weeks**, night pain, gibbus, cold abscess",
        ],
        [
          "Examine",
          "Gibbus, abscess sites, full leg neurology, Thomas test",
        ],
        [
          "Imaging",
          "Whole-spine contrast **MRI**; early X-ray can be normal",
        ],
        [
          "Proof",
          "Biopsy: CBNAAT, culture, histology before drugs",
        ],
        [
          "ATT",
          "**2HRZE + 10HRE**; specialist may extend",
        ],
        [
          "Support",
          "Short rest, TLSO brace 3-6 months, exercises, nutrition",
        ],
        [
          "Surgery",
          "Worsening deficit, no recovery at 3-4 weeks, instability, kyphosis, doubt",
        ],
        [
          "Hip",
          "Lengthening in synovitis, shortening in arthritis; traction and ATT",
        ],
        [
          "Knee",
          "Boggy swelling, wasting, triple deformity; splint and movement",
        ],
        [
          "Follow-up",
          "Monthly, then 3-monthly; 2 years after ATT",
        ],
        [
          "Programme",
          "Ni-kshay notification, Rs 1000 a month, contacts, UDID",
        ],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected spinal TB: what to do",
        steps: [
          {
            label: "Back pain over 6 weeks, night pain or gibbus",
            detail: "Ask fever, contact, HIV, diabetes",
            tone: "neutral",
          },
          {
            label: "Weakness or bladder trouble?",
            detail: "Yes: same-day MRI and spinal team",
            tone: "warn",
          },
          {
            label: "Contrast MRI of the whole spine",
            detail: "Two bodies, disc, smooth-walled abscess",
            tone: "neutral",
          },
          {
            label: "Biopsy or aspirate before drugs",
            detail: "CBNAAT, culture, histology",
            tone: "decision",
          },
          {
            label: "Rifampicin sensitive",
            detail: "2HRZE + 10HRE daily by weight band",
            tone: "good",
          },
          {
            label: "Rifampicin resistant",
            detail: "DR-TB centre; no BPaLM for bone TB",
            tone: "warn",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Paraplegia in spinal TB",
        root: "Pott's paraplegia",
        arms: [
          {
            label: "Early onset (active disease)",
            tone: "good",
            steps: [
              "Abscess, granulation or instability",
              "ATT, rest and brace",
              "Operate if worsening or no recovery at 3-4 weeks",
              "Recovery usually good",
            ],
          },
          {
            label: "Late onset (healed disease)",
            tone: "warn",
            steps: [
              "Cord stretched on the gibbus",
              "Little response to drugs unless reactivated",
              "Surgery is difficult",
              "Recovery often poor",
            ],
          },
        ],
      },
      {
        kind: "compare",
        heading: "TB hip stage by stage",
        columns: [
          "Stage",
          "Posture",
          "Leg length",
          "Aim",
        ],
        rows: [
          [
            "Synovitis",
            "Flexed, abducted, externally rotated",
            "Apparent lengthening",
            "Full movement",
          ],
          [
            "Early arthritis",
            "Flexed, adducted, internally rotated",
            "Apparent shortening",
            "Useful movement",
          ],
          [
            "Advanced arthritis",
            "Same, fixed",
            "True shortening",
            "Painless stable hip",
          ],
          [
            "Dislocation",
            "Marked deformity",
            "Gross shortening",
            "Reconstruction",
          ],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Bone and joint TB** spreads through blood from lung or lymph nodes.",
            "The **spine** takes about half; **hip** and **knee** follow.",
            "The **lower thoracic spine** is the commonest level.",
            "A **normal chest X-ray** does not exclude it.",
            "It is a leading cause of **non-traumatic paraplegia** in young Indians.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Two adjacent vertebrae** share one blood supply, so both are infected.",
            "The **disc** survives early because the bacillus makes no proteolytic enzymes.",
            "Anterior collapse gives a **gibbus**.",
            "A **cold abscess** tracks under ligaments, often down the psoas to the groin.",
            "**Early paraplegia** is from active disease; **late paraplegia** is from a healed gibbus.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Lesion types**: paradiscal, central, anterior and appendiceal.",
            "**Tuli paraplegia grades**: I unaware, II walks with support, III cannot walk, IV flexor spasms or sphincters.",
            "**Joint stages**: synovitis, early arthritis, advanced arthritis, dislocation.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Suspect** with spinal pain over 6 weeks, night pain, abscess or new deformity.",
            "**Fever and weight loss** may be absent.",
            "**Heavy legs or tripping** are early cord signs.",
            "**Hip TB**: limp, knee pain, night cries and wasting.",
            "**Knee TB**: boggy swelling, wasting, later triple deformity.",
            "**One chronic swollen joint** in India is TB until tested.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Pyogenic discitis**: high fever, days to weeks, early disc loss.",
            "**Brucella**: raw milk or animals, lower lumbar, little deformity.",
            "**Metastasis**: disc spared, pedicle lost, older patient.",
            "**Child's hip**: septic arthritis, transient synovitis, Perthes or slipped epiphysis.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Whole-spine contrast MRI** is the test of choice.",
            "**X-ray** is normal until 30-50% of mineral is lost.",
            "**Biopsy before drugs**: CBNAAT, culture, histology and bacterial culture.",
            "A **negative CBNAAT** does not exclude bone TB.",
            "**Synovial biopsy** is better than joint fluid.",
            "Test **HIV, glucose, LFT and creatinine** in all.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**2HRZE + 10HRE** daily by weight band, with pyridoxine.",
            "The specialist may **extend** treatment if disease is still active.",
            "**Short rest**, then a TLSO brace for about 3-6 months.",
            "**Hip**: traction and early movement. **Knee**: splint near extension and movement.",
            "**Steroids** are not routine.",
            "**BPaLM** is not used for bone TB.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Operate** for worsening deficit on ATT or rapidly progressive paraplegia.",
            "**Operate** if there is no recovery after 3-4 weeks.",
            "**Operate** for instability, severe kyphosis or diagnostic doubt.",
            "**Laminectomy alone** is wrong in anterior disease.",
            "**Destroyed joint**: arthrodesis or replacement when disease is quiet.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: gibbus may worsen after cure; follow until growth ends.",
            "**HIV**: same ATT; dolutegravir 50 mg twice daily with rifampicin.",
            "**CKD**: give pyrazinamide and ethambutol three times a week if eGFR is under 30.",
            "**Pregnancy**: HRZE is safe.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Monthly review**, then 3-monthly, for 2 years after ATT.",
            "**Chart leg power** and reflexes at every visit.",
            "**Rising ESR or no improvement** suggests resistance or a wrong diagnosis.",
            "**MRI** improves later than the patient.",
            "**Notify on Ni-kshay**, screen contacts and arrange Rs 1000 a month.",
          ],
        },
      ],
      tables: [
        {
          heading: "ATT for spine and joints",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions",
          ],
          rows: [
            [
              "Isoniazid",
              "5 mg/kg oral daily",
              "About 12 months",
              "Hepatitis, neuropathy; add pyridoxine",
            ],
            [
              "Rifampicin",
              "10 mg/kg oral daily",
              "About 12 months",
              "Hepatitis, many drug interactions",
            ],
            [
              "Pyrazinamide",
              "25 mg/kg oral daily",
              "First 2 months",
              "Hepatitis, high uric acid",
            ],
            [
              "Ethambutol",
              "15 mg/kg oral daily",
              "About 12 months",
              "Optic neuritis; reduce in CKD",
            ],
            [
              "Pyridoxine",
              "10 mg oral daily",
              "With isoniazid",
              "Prevents neuropathy",
            ],
          ],
        },
        {
          heading: "TB or something else?",
          columns: [
            "Clue",
            "TB",
            "Pyogenic",
            "Metastasis",
          ],
          rows: [
            [
              "Onset",
              "Weeks to months",
              "Days to weeks",
              "Weeks",
            ],
            [
              "Fever",
              "Low or none",
              "High",
              "None",
            ],
            [
              "Disc",
              "Lost late",
              "Lost early",
              "Spared",
            ],
            [
              "Abscess",
              "Thin smooth wall",
              "Thick irregular wall",
              "Solid mass",
            ],
          ],
        },
        {
          heading: "When to operate",
          columns: [
            "Reason",
            "Detail",
          ],
          rows: [
            [
              "Deficit",
              "Severe, fast, or worse on ATT",
            ],
            [
              "No recovery",
              "After 3-4 weeks of ATT",
            ],
            [
              "Structure",
              "Instability or marked kyphosis",
            ],
            [
              "Abscess",
              "Pressing on the cord or airway",
            ],
            [
              "Doubt",
              "Diagnosis not proved",
            ],
          ],
        },
      ],
      remember: [
        "**6 weeks** of back pain: think TB.",
        "**Two bodies and a disc** mean infection.",
        "**1, 2-3, many**: knuckle, gibbus, round kyphosis.",
        "**Long then short**: hip synovitis lengthens, arthritis shortens.",
        "**FPE knee**: Flexion, Posterior subluxation, External rotation.",
        "**2 plus 10**: HRZE for 2 months, HRE for 10.",
        "**3-4 weeks** without recovery: call the surgeon.",
        "**Tissue first, tablets next** when neurology is stable.",
      ],
    },
  },
  "musculoskeletal-scaphoid-fracture": {
    checked: "2026-12",
    updated: [
      "SWIFFT 2020 with 5-year results published in 2026: cast first for waist fractures displaced 2 mm or less.",
      "BSSH scaphoid standards: thumb-free cast, CT for displacement, CT at 6-8 weeks for union.",
    ],
    master: {
      heading: "Scaphoid and carpal injuries: the whole answer",
      columns: [
        "Heading",
        "What to write",
      ],
      rows: [
        [
          "Definition",
          "Commonest carpal fracture; young man, fall on outstretched hand",
        ],
        [
          "Anatomy",
          "**Retrograde blood supply**; proximal pole dies",
        ],
        [
          "Sites",
          "Waist two-thirds, proximal pole 20-25%, distal the rest",
        ],
        [
          "Signs",
          "Snuffbox, tubercle, thumb compression; one is enough to suspect",
        ],
        [
          "First film",
          "Scaphoid series; **normal does not exclude**",
        ],
        [
          "Next test",
          "MRI early, or splint and repeat at **10-14 days**",
        ],
        [
          "Cast",
          "Below elbow, thumb free, 6-8 weeks then CT",
        ],
        [
          "Fix",
          "Over 2 mm, proximal pole, carpal instability, within 2 weeks",
        ],
        [
          "Evidence",
          "SWIFFT: cast equals surgery at 2 mm or less",
        ],
        [
          "Emergency",
          "Lunate dislocation: spilled teacup, median nerve, same-day reduction",
        ],
        [
          "Other bones",
          "Hook of hamate CT; triquetral chip 3-4 weeks; Kienbock refer",
        ],
        [
          "Complications",
          "Non-union, AVN, humpback, SNAC arthritis",
        ],
        [
          "Plan",
          "Written review date, stop smoking, sport after union",
        ],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Tender snuffbox after a fall",
        steps: [
          {
            label: "Examine",
            detail: "Snuffbox, tubercle, thumb compression, median nerve",
            tone: "neutral",
          },
          {
            label: "Scaphoid views with a true lateral",
            detail: "Check Gilula arcs and lunate position",
            tone: "neutral",
          },
          {
            label: "Lunate or perilunate dislocation?",
            detail: "Yes: splint and refer the same day",
            tone: "warn",
          },
          {
            label: "Fracture seen?",
            detail: "CT for displacement; treat by site",
            tone: "decision",
          },
          {
            label: "Film normal but tender",
            detail: "Immobilise; MRI within days if possible",
            tone: "warn",
          },
          {
            label: "No MRI",
            detail: "Review and repeat films at 10-14 days",
            tone: "neutral",
          },
          {
            label: "Pain gone and film normal",
            detail: "Start movement and discharge with advice",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Confirmed scaphoid fracture: cast or screw",
        root: "Confirmed fracture on CT",
        arms: [
          {
            label: "Cast",
            tone: "good",
            steps: [
              "Distal pole or waist under 2 mm",
              "Below elbow with thumb free",
              "CT at 6-8 weeks",
              "Up to 12 weeks if slow",
            ],
          },
          {
            label: "Screw within 2 weeks",
            tone: "decision",
            steps: [
              "Displaced over 2 mm",
              "Proximal pole at any displacement",
              "Carpal instability",
              "Displaced radius fracture too",
            ],
          },
          {
            label: "Graft and screw",
            tone: "warn",
            steps: [
              "Non-union",
              "AVN of proximal pole",
              "Late presentation with collapse",
            ],
          },
        ],
      },
      {
        kind: "compare",
        heading: "Three lateral wrist films",
        columns: [
          "Feature",
          "Normal",
          "Perilunate dislocation",
          "Lunate dislocation",
        ],
        rows: [
          [
            "Lunate",
            "In the radius",
            "In the radius",
            "Tipped forwards",
          ],
          [
            "Capitate",
            "On the lunate",
            "Behind the lunate",
            "In line with the radius",
          ],
          [
            "Name",
            "Straight line",
            "Capitate displaced",
            "Spilled teacup",
          ],
          [
            "Action",
            "Look for fracture",
            "Same-day reduction",
            "Same-day reduction, watch median nerve",
          ],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "The **scaphoid** is the most commonly broken carpal bone.",
            "The usual cause is a **fall on the outstretched hand** in a young man.",
            "About **two-thirds** break at the waist.",
            "The **first X-ray** can miss up to one fracture in five.",
            "A missed fracture can lead to **non-union, bone death and arthritis**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Blood enters the **distal** part and flows backwards.",
            "The **proximal pole** loses its supply after a waist or proximal fracture.",
            "Most of the surface is **cartilage**, so healing is slow and without callus.",
            "Non-union leads to wrist collapse, called **SNAC wrist**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Site**: distal pole, waist or proximal pole; risk rises in that order.",
            "**Herbert A** is stable; **B** is unstable; **C** is delayed union; **D** is non-union.",
            "**Displacement over 2 mm** is the usual limit for surgery.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Press the **snuffbox** with the wrist in ulnar deviation.",
            "Press the **scaphoid tubercle** at the palm-side wrist crease.",
            "Push along the **thumb** and ask about wrist pain.",
            "**Any one positive sign** after a suitable injury means suspected fracture.",
            "Always test the **median nerve**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Distal radius fracture**: tender above the joint line.",
            "**Scapholunate tear**: positive Watson test and gap over 3 mm.",
            "**De Quervain**: no injury, pain at the radial styloid.",
            "**Hook of hamate**: ulnar palm pain in a bat or racket player.",
            "**Kienbock disease**: slow central wrist pain with a dense lunate.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Order **scaphoid views** with a true lateral.",
            "**MRI** is the best test when the film is normal.",
            "Without MRI, **repeat films at 10-14 days** in a splint.",
            "**CT** measures displacement and proves union.",
            "**Broken Gilula arcs** mean a carpal dislocation.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Suspected fracture**: splint or cast, analgesia and a fixed review date.",
            "**Undisplaced waist fracture**: below-elbow cast with the thumb free.",
            "**CT at 6-8 weeks**; continue up to 12 weeks if healing is slow.",
            "**SWIFFT**: cast and surgery gave similar results at 2 mm or less.",
            "**Stop smoking** and keep the fingers moving.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Screw fixation within 2 weeks** if displaced over 2 mm.",
            "**Proximal pole** fractures are fixed at any displacement.",
            "**Non-union** needs bone graft and a screw.",
            "**Hook of hamate**: cast 6 weeks or remove the hook.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Lunate dislocation** tips the lunate forwards like a spilled teacup.",
            "**Perilunate dislocation** puts the capitate behind the lunate.",
            "Both need **same-day reduction** and later ligament repair.",
            "**Increasing median numbness** needs release within hours.",
            "**Open fracture**: cefazolin 2 g IV, tetanus cover, splint and theatre.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Suspected**: review at 10-14 days.",
            "**In cast**: check at 1-2 weeks, then CT at 6-8 weeks.",
            "**Refer** if not united, displaced, proximal, or seen after 4 weeks.",
            "**Sport and heavy work** restart only after proven union.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in carpal injury",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions",
          ],
          rows: [
            [
              "Paracetamol",
              "1 g oral 6-8 hourly, max 4 g/day",
              "3-7 days",
              "Reduce in liver disease or low weight",
            ],
            [
              "Ibuprofen",
              "400 mg oral three times daily",
              "3-5 days",
              "Ulcer, CKD, asthma, late pregnancy",
            ],
            [
              "Tramadol",
              "50 mg oral 8-hourly",
              "Up to 3 days",
              "Nausea, drowsiness, seizures",
            ],
            [
              "Cefazolin",
              "2 g IV 8-hourly",
              "Open fracture, usually 24 hours after closure",
              "Severe beta-lactam allergy",
            ],
          ],
        },
        {
          heading: "Cast or fixation",
          columns: [
            "Fracture",
            "Treatment",
            "Time",
          ],
          rows: [
            [
              "Distal pole",
              "Cast or splint",
              "4-6 weeks",
            ],
            [
              "Waist under 2 mm",
              "Cast, thumb free",
              "6-8 weeks, then CT",
            ],
            [
              "Waist over 2 mm",
              "Screw",
              "Within 2 weeks",
            ],
            [
              "Proximal pole",
              "Screw",
              "Within 2 weeks",
            ],
          ],
        },
        {
          heading: "Not the scaphoid?",
          columns: [
            "Injury",
            "Clue",
            "Action",
          ],
          rows: [
            [
              "Scapholunate tear",
              "Gap over 3 mm",
              "Refer early",
            ],
            [
              "Lunate dislocation",
              "Spilled teacup",
              "Same day",
            ],
            [
              "Hook of hamate",
              "Bat or racket player",
              "CT",
            ],
            [
              "Triquetral chip",
              "Lateral film only",
              "Splint 3-4 weeks",
            ],
          ],
        },
      ],
      remember: [
        "**Snuffbox sore, splint for sure.**",
        "**In at the far end, dead at the near end**: distal supply, proximal necrosis.",
        "**10-14 days**: the repeat film date.",
        "**2 mm, 2 weeks**: displacement limit and time to fixation.",
        "**6 at supracondylar, 25 at scaphoid, 65 at Colles.**",
        "**Spilled teacup**: lunate. **Terry Thomas**: scapholunate.",
        "**CT proves union**, not comfort.",
      ],
    },
  },
  "musculoskeletal-rib-costochondritis": {
    checked: "2026-12",
    updated: [
      "EAST 2022: early non-epidural regional analgesia for older adults with 3 or more rib fractures and breathlessness or refractory pain.",
      "STUMBL score validation 2022: a cut-off of 11 is no better than clinical judgement alone.",
    ],
    master: {
      heading: "Chest wall pain: the whole answer",
      columns: [
        "Heading",
        "What to write",
      ],
      rows: [
        [
          "Definition",
          "Pain from ribs, cartilage or muscle, **reproduced by pressing or moving**",
        ],
        [
          "First duty",
          "Exclude ACS, PE, dissection, pneumothorax; **tenderness does not exclude MI**",
        ],
        [
          "Costochondritis",
          "Several junctions, ribs 2-5, **no swelling**",
        ],
        [
          "Tietze",
          "One second or third cartilage, **swelling**",
        ],
        [
          "Rib fracture",
          "Injury, cough or weak bone; ribs 4-9 commonest",
        ],
        [
          "Harm pathway",
          "Pain, shallow breathing, atelectasis, pneumonia",
        ],
        [
          "Tests",
          "ECG and chest X-ray over 35 or at risk; CT in high-risk injury",
        ],
        [
          "Costochondritis care",
          "Explain, heat, topical or oral NSAID 1-2 weeks",
        ],
        [
          "Fracture care",
          "Regular paracetamol, NSAID, tramadol; 10 deep breaths hourly; no strapping",
        ],
        [
          "Admit",
          "**65 with multiple ribs**, 3 or more ribs, SpO2 under 94%, flail, lung disease",
        ],
        [
          "Hospital care",
          "Multimodal analgesia, serratus or erector spinae block, physiotherapy",
        ],
        [
          "Elderly",
          "Worst on days 2-5; falls and osteoporosis review",
        ],
        [
          "Never miss",
          "Spleen or liver injury, abuse, metastasis, rib TB",
        ],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Localised chest wall pain in the clinic",
        steps: [
          {
            label: "Check for danger first",
            detail: "Pressure, sweating, breathlessness, syncope, low SpO2",
            tone: "warn",
          },
          {
            label: "Any danger sign, risk factor or age over 35?",
            detail: "ECG and chest X-ray before anything else",
            tone: "decision",
          },
          {
            label: "Was there injury or violent cough?",
            detail: "Yes: look for fracture, air, blood and abdominal injury",
            tone: "decision",
          },
          {
            label: "Swelling, fever or night pain?",
            detail: "ESR, CRP and imaging for infection or tumour",
            tone: "warn",
          },
          {
            label: "Several tender cartilages, no swelling",
            detail: "Costochondritis: explain, heat, NSAID 1-2 weeks",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Pain relief for rib fractures",
        steps: [
          {
            label: "Breathing care for all",
            detail: "10 deep breaths hourly, supported cough, no strapping",
            tone: "neutral",
          },
          {
            label: "Regular paracetamol",
            detail: "1 g 6-hourly, lower if frail",
            tone: "neutral",
          },
          {
            label: "Add NSAID or topical agent",
            detail: "Ibuprofen 400 mg three times daily, gel or lidocaine patch",
            tone: "neutral",
          },
          {
            label: "Add a small opioid",
            detail: "Tramadol 50 mg 6-8 hourly with laxative",
            tone: "neutral",
          },
          {
            label: "Early regional block",
            detail: "Age 65 or over, 3 or more ribs, breathless or refractory pain",
            tone: "decision",
          },
          {
            label: "High-dependency care",
            detail: "NIV, ventilation, rib fixation for flail",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Costochondritis, Tietze or fracture?",
        columns: [
          "Feature",
          "Costochondritis",
          "Tietze",
          "Rib fracture",
        ],
        rows: [
          [
            "Site",
            "Several cartilages",
            "One, second or third",
            "Rib shaft",
          ],
          [
            "Swelling",
            "No",
            "Yes",
            "Bruise or crepitus",
          ],
          [
            "Start",
            "Gradual",
            "Sudden or gradual",
            "Injury or cough",
          ],
          [
            "Test",
            "None if low risk",
            "Imaging if lump grows",
            "Chest X-ray, SpO2",
          ],
          [
            "Treatment",
            "Explain, NSAID",
            "Explain, NSAID",
            "Analgesia and breathing care",
          ],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Chest wall pain** is reproduced by pressing, moving or deep breathing.",
            "It is the **commonest cause of chest pain** in primary care.",
            "**Costochondritis** makes up about 6-13% of these visits.",
            "**Tietze syndrome** is rarer and has swelling.",
            "**Rib fractures** are most dangerous at age **65 and over**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Costochondritis**: cough, lifting, new exercise or no clear cause.",
            "**Rib fracture**: road crash, fall, assault or severe cough.",
            "**Weak bone**: osteoporosis, steroids, metastasis or myeloma.",
            "**Poor outcome**: age 65, three ribs, lung disease, anticoagulants and low SpO2.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Pain** causes shallow breathing and a weak cough.",
            "Sputum stays, lung collapses and **pneumonia** follows.",
            "**Lung contusion** worsens over 24-48 hours.",
            "A **flail segment** moves inwards on breathing in.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Costochondritis**: several tender cartilages, ribs 2-5, no swelling.",
            "**Tietze**: one firm swollen cartilage, usually the second or third.",
            "**Rib fracture**: point tenderness, crepitus and pain on gentle chest compression.",
            "**Precordial catch**: stabbing pain for seconds in a healthy young person.",
            "**Slipping rib**: click and pain on the hooking test.",
            "**Tenderness never excludes** a heart attack.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Think first** of ACS, pulmonary embolism, dissection and pneumothorax.",
            "**Zoster** burns in a band before the rash.",
            "**Metastasis or myeloma** gives night pain in an older patient.",
            "**Rib TB** gives a cold abscess or sinus.",
            "**Spondyloarthritis** gives morning stiffness and poor chest expansion.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No tests** in a young, well patient with typical costochondritis.",
            "**ECG and chest X-ray** over 35 years or with any risk.",
            "**Chest X-ray in injury** looks for air, blood and contusion.",
            "It misses up to **half of rib fractures**.",
            "**CT** for high-energy injury, low oxygen or elderly with multiple ribs.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Costochondritis**: explain, use heat, and give topical or oral NSAID for 1-2 weeks.",
            "**Rib fracture**: regular paracetamol 1 g 6-hourly plus NSAID if safe.",
            "**Tramadol** 50 mg for a few days if needed, with a laxative.",
            "**10 deep breaths** every waking hour, then cough holding a pillow.",
            "**Never strap** the chest.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Admit** age 65 with multiple fractures, 3 or more ribs, or SpO2 under 94%.",
            "**STUMBL** score of 11 or more supports admission; 26 or more, high-dependency care.",
            "**Early block**: serratus anterior or erector spinae.",
            "**Physiotherapy**, sitting up and early walking.",
            "**Rib fixation** is considered in flail chest.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: low opioid doses; worst on days 2-5; review falls and bones.",
            "**Infant with rib fracture**: suspect abuse and admit.",
            "**Pregnancy**: paracetamol; no NSAID from 20 weeks; think of embolism.",
            "**COPD**: optimise inhalers and avoid sedatives.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Call or see** older patients at 48-72 hours.",
            "**Return** for breathlessness, fever, fainting or coughing blood.",
            "**Delayed haemothorax** can appear for about 2 weeks.",
            "**Pain** may last up to 3 months.",
            "**Image** a lump that grows or persists.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for chest wall pain",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions",
          ],
          rows: [
            [
              "Paracetamol",
              "1 g oral or IV 6-hourly, max 4 g/day",
              "1-2 weeks",
              "Reduce if frail or liver disease",
            ],
            [
              "Diclofenac 1% gel",
              "Apply 3-4 times daily",
              "1-2 weeks",
              "Skin irritation",
            ],
            [
              "Ibuprofen",
              "400 mg oral three times daily",
              "5-14 days",
              "Ulcer, CKD, asthma, anticoagulants",
            ],
            [
              "Tramadol",
              "50 mg oral 6-8 hourly",
              "3-7 days",
              "Confusion, falls, seizures",
            ],
            [
              "Morphine",
              "2-3 mg IV titrated",
              "Inpatient",
              "Slow breathing, delirium",
            ],
            [
              "Lidocaine 5% patch",
              "Up to 3 patches, 12 h on, 12 h off",
              "1-2 weeks",
              "Rash; avoid broken skin",
            ],
          ],
        },
        {
          heading: "Costochondritis or Tietze",
          columns: [
            "Feature",
            "Costochondritis",
            "Tietze",
          ],
          rows: [
            [
              "Swelling",
              "No",
              "Yes",
            ],
            [
              "Number",
              "Several",
              "Usually one",
            ],
            [
              "Ribs",
              "2-5",
              "2 or 3",
            ],
            [
              "Age",
              "Often over 40",
              "Often under 40",
            ],
          ],
        },
        {
          heading: "Home or hospital after rib fracture",
          columns: [
            "Factor",
            "Home",
            "Hospital",
          ],
          rows: [
            [
              "Age",
              "Under 65",
              "65 or over with multiple ribs",
            ],
            [
              "Ribs",
              "1-2",
              "3 or more",
            ],
            [
              "SpO2",
              "94% or more",
              "Under 94%",
            ],
            [
              "Cough",
              "Strong",
              "Weak",
            ],
          ],
        },
      ],
      remember: [
        "**T for Tietze, T for tumour-like lump.**",
        "**Tender is not safe**: still think of the heart.",
        "**65 and 3**: admit.",
        "**Pain relief is lung protection.**",
        "**1-2 vessels, 9-12 viscera**: match the rib to the organ.",
        "**STUMBL**: age, ribs, anticoagulant, lung disease, oxygen.",
        "**No belt, no strap**: breathe instead.",
      ],
    },
  },
};

export default revision;
