import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-msk-examination": {
    checked: "2026-10",
    updated: [
      "EULAR RA recommendations 2025: early referral and treat-to-target using the 28-joint count (DAS28)",
      "ASAS-EULAR axSpA 2022 update: modified Schober, occiput-to-wall, chest expansion and enthesitis counts in monitoring",
      "ACR/EULAR 2023 CPPD classification criteria: crystal proof, imaging and joint pattern weighed together",
      "WHO ICOPE 2nd edition 2024: chair-rise test (5 rises in 14 seconds or less) for mobility screening in older people",
      "NICE NG226 2022: osteoarthritis is a clinical diagnosis from history and examination without routine imaging",
      "EULAR 2022 remote care points to consider: new diagnoses and flares need an in-person joint examination",
    ],
    master: {
      heading: "Master revision table - GALS and regional musculoskeletal examination",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**GALS** (Gait, Arms, Legs, Spine): 2-minute validated screen (Doherty 1992), sensitive not specific; then **REMS** of any abnormal region."],
        ["Screening questions", "Pain or stiffness in muscles, joints or back? Dress completely without difficulty? Walk up and down stairs without difficulty?"],
        ["Principles", "Consent, expose, compare sides; **look, feel, move (active, passive, resisted), function, special tests**; joint above and below; neurovascular status."],
        ["Gait and spine", "Symmetry, arm swing, turning; scoliosis, muscle bulk, popliteal swelling, hindfoot; touch toes; ear to shoulder; supraspinatus tenderness."],
        ["Arms and legs", "Hands behind head; arms straight; palms up and down; fist, grip, pinch; **MCP squeeze**; knee crepitus; **hip internal rotation**; patellar tap; MTP squeeze."],
        ["Patterns", "Mono (1), oligo (2-4), poly (5+); inflammatory vs mechanical; symmetrical small joints vs asymmetric large; axial vs peripheral."],
        ["Key special tests", "Painful arc, empty can, Hawkins; Phalen, Tinel, Finkelstein; Thomas, Trendelenburg; Lachman, McMurray; Simmonds; SLR; modified Schober."],
        ["Investigations", "ESR/CRP, RF, anti-CCP, X-ray; **aspirate a hot joint** (WBC over 50,000 septic); polarised microscopy; ultrasound; MRI."],
        ["OPD action", "Mechanical: exercise, analgesia; OA clinical diagnosis at 45+; **suspected synovitis: urgent rheumatology referral** even if RF negative."],
        ["Emergency", "Hot joint: aspirate, cultures, IV antibiotics; cauda equina: emergency MRI; compartment syndrome: release cast, fasciotomy."],
        ["Special groups", "**pGALS** in children (heels, toes, jaw, hands); elderly chair-rise and TUG; pregnancy pelvic girdle pain; diabetic prayer sign and Charcot foot."],
        ["Recording", "GALS table of appearance and movement; joint homunculus; neutral-zero range in degrees; MRC power 0-5; Beighton score."],
        ["Latest updates", "EULAR RA 2025, ASAS-EULAR 2022, ACR/EULAR CPPD 2023, WHO ICOPE 2024, NICE NG226 2022, EULAR remote care 2022."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From screening question to diagnosis",
        caption: "GALS first, REMS for any abnormal region",
        steps: [
          { label: "Three GALS screening questions", detail: "Pain or stiffness; dressing; stairs" },
          { label: "GALS screen: gait, arms, legs, spine", detail: "About 2 minutes; record appearance and movement" },
          { label: "Any abnormality or positive answer?", detail: "Normal screen has high negative predictive value", tone: "decision" },
          { label: "REMS of the region", detail: "Look, feel, move, function, special tests; joint above and below" },
          { label: "Name the pattern", detail: "Inflammatory vs mechanical; number of joints; axial vs peripheral" },
          { label: "Red flag present?", detail: "Hot joint, cauda equina, compartment syndrome, neurovascular deficit", tone: "warn" },
          { label: "Treat, investigate or refer", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Order of the regional examination (REMS)",
        steps: [
          { label: "Introduce, consent, expose, ask about pain", detail: "Compare with the normal side" },
          { label: "Look", detail: "Swelling, redness, wasting, deformity, scars, posture, gait" },
          { label: "Feel", detail: "Warmth, tenderness, effusion (bulge test, patellar tap), crepitus" },
          { label: "Move", detail: "Active, then passive, then resisted; range in degrees" },
          { label: "Function", detail: "Grip, squatting, stairs, dressing" },
          { label: "Special tests", detail: "Ligament, meniscus, tendon, nerve tension", tone: "decision" },
          { label: "Joint above, joint below, neurovascular", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Inflammatory vs mechanical joint disease",
        columns: ["Feature", "Inflammatory", "Mechanical"],
        rows: [
          ["Morning stiffness", "Over 30 minutes, often over 1 hour", "Under 30 minutes"],
          ["Pain rhythm", "Worse after rest, better with use", "Worse with use, better with rest"],
          ["Swelling", "Soft, boggy, warm synovitis", "Hard bony nodes"],
          ["Joints", "MCP, PIP, wrists, MTPs", "DIP, PIP, thumb base, knees, hips"],
          ["Squeeze test", "Tender", "Usually not"],
          ["ESR/CRP", "Raised", "Normal"],
          ["X-ray", "Osteopenia, erosions", "Osteophytes, sclerosis, cysts"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**GALS**: Gait, Arms, Legs, Spine; a 2-minute screen by Doherty, 1992.",
            "It is **sensitive, not specific**: it shows something is wrong, not what.",
            "**REMS** examines any abnormal region in detail.",
            "**pGALS** for children 3-16 years: sensitivity about 97%, specificity about 93%.",
            "MSK problems are about **1 in 5** primary-care consultations.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Three **screening questions**: pain or stiffness, dressing, stairs.",
            "**Morning stiffness** over 30 minutes is the best marker of inflammation.",
            "**Locking** suggests meniscal tear; **giving way** suggests ligament instability.",
            "Ask about **chikungunya**, TB, leprosy and steroid-containing indigenous medicines.",
            "Record **function**: squatting, floor sitting, stairs, dressing.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Gait**: symmetry, arm swing, stride, turning quickly.",
            "**Spine**: behind, side (touch toes), front (ear to shoulder, supraspinatus press).",
            "**Arms**: hands behind head, arms straight, palms up and down, fist, grip, pinch, **MCP squeeze**.",
            "**Legs**: knee crepitus, **hip internal rotation**, patellar tap, soles, MTP squeeze.",
            "**pGALS** adds heel and toe walking, jaw opening and hand opposition.",
            "Regional: **look, feel, move, function, special tests**; joint above and below.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Synovitis** gives soft warm swelling and stiffness that eases with movement.",
            "**Osteoarthritis** gives hard bony swelling, coarse crepitus and brief stiffness.",
            "**Bulge test** detects small effusions; **patellar tap** needs a moderate one.",
            "**Shoulder capsular pattern**: external rotation lost more than abduction more than internal rotation.",
            "**Painful arc** 60-120 degrees is subacromial; 120-180 degrees is acromioclavicular.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Mono** 1, **oligo** 2-4, **poly** 5 or more joints.",
            "**Inflammatory** vs **mechanical**; articular vs periarticular vs widespread soft tissue.",
            "**MRC power** 0-5; grade 3 moves against gravity only.",
            "**Beighton** hypermobility: 5 of 9 in adults, 6 in children, 4 over 50.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Hot single joint**: septic arthritis until aspiration proves otherwise.",
            "**Knee pain, normal knee**: examine the hip and lumbar spine.",
            "**Full passive range, painful resisted movement**: tendon problem.",
            "**Restricted passive range**: joint or capsule disease.",
            "**Widespread pain, normal joints**: fibromyalgia, PMR, hypothyroidism, osteomalacia.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "First line: **ESR, CRP**, RF, **anti-CCP**, uric acid, X-ray.",
            "**Aspirate** any hot joint before antibiotics: Gram stain, culture, cells, crystals.",
            "Synovial WBC under 2,000 non-inflammatory; **over 50,000 suggests sepsis**.",
            "**Urate** crystals: needles, negative; **CPPD**: rhomboid, weakly positive.",
            "**DAS28** uses 28 joints; remission under 2.6, high activity over 5.1.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Mechanical pain: **exercise**, explanation, paracetamol or topical NSAID.",
            "**OA** diagnosed clinically at 45+ with stiffness 30 minutes or less.",
            "Suspected **synovitis**: urgent rheumatology referral even if RF is negative.",
            "Avoid **steroids** before rheumatology review; they mask synovitis.",
            "**Intra-articular triamcinolone** 40 mg for a knee only after infection is excluded.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Hot joint with fever**: aspirate, blood cultures, IV antibiotics, washout.",
            "**Saddle anaesthesia, retention, bilateral sciatica**: emergency MRI for cauda equina.",
            "**Pain on passive stretch** after injury or cast: compartment syndrome.",
            "**Child with limp and fever**: septic arthritis or osteomyelitis.",
            "Missed hip, scaphoid or cauda equina causes lasting disability.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**EULAR 2025**: treat-to-target with the 28-joint count after early referral.",
            "**ASAS-EULAR 2022**: spinal mobility measures in axial SpA monitoring.",
            "**WHO ICOPE 2024**: chair-rise test, 5 rises in 14 seconds or less.",
            "**NICE NG226 2022**: OA is a clinical diagnosis; imaging not routine.",
            "**EULAR 2022 remote care**: new diagnoses need an in-person examination.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg-1 g orally 6-hourly; max 4 g/day (3 g if elderly or under 50 kg)", "As needed", "Liver toxicity in overdose or alcohol misuse"],
            ["Topical diclofenac 1% gel", "2-4 g to joint 3-4 times daily", "2-4 weeks, then review", "Local irritation"],
            ["Ibuprofen / naproxen", "400 mg three times daily / 250-500 mg twice daily with food", "Shortest time; PPI if GI risk", "GI bleed, AKI, BP rise; avoid in CKD 4-5, heart failure"],
            ["Colchicine", "1 mg then 0.5 mg after 1 hour; then 0.5 mg twice daily", "Until attack settles", "Diarrhoea; reduce in CKD; clarithromycin interaction"],
            ["Prednisolone", "30-35 mg orally daily for crystal arthritis", "5 days", "Hyperglycaemia; exclude sepsis first"],
            ["Triamcinolone (intra-articular)", "40 mg large joint, 10-20 mg small joint, with 1% lignocaine", "Up to 3-4 times a year per joint", "Flare, infection, fat atrophy; never into infected joint"],
          ],
        },
        {
          heading: "Special tests by region",
          columns: ["Region", "Test", "Positive means"],
          rows: [
            ["Shoulder", "Painful arc; empty can; Hawkins-Kennedy", "Subacromial pain; supraspinatus; impingement"],
            ["Wrist", "Phalen, Tinel; Finkelstein", "Carpal tunnel; de Quervain's"],
            ["Hip", "Thomas; Trendelenburg", "Fixed flexion deformity; abductor weakness"],
            ["Knee", "Lachman; McMurray, Thessaly; bulge, tap", "ACL tear; meniscal tear; effusion"],
            ["Ankle", "Simmonds-Thompson; anterior drawer", "Achilles rupture; lateral ligament tear"],
            ["Lumbar spine", "SLR 30-70 degrees; modified Schober under 5 cm", "Root irritation; restricted flexion (axial SpA)"],
          ],
        },
        {
          heading: "Joint patterns and likely diagnosis",
          columns: ["Pattern", "Clue", "Likely diagnosis"],
          rows: [
            ["Acute hot monoarthritis", "Fever, cannot bear weight", "Septic arthritis, gout, pseudogout"],
            ["Symmetrical small-joint polyarthritis", "Stiffness over 1 hour, squeeze tender", "RA, SLE, post-chikungunya"],
            ["Asymmetric lower-limb oligoarthritis", "Enthesitis, dactylitis", "Reactive arthritis, PsA"],
            ["DIP and PIP bony nodes", "Brief stiffness, crepitus", "Osteoarthritis"],
            ["Reduced spinal mobility, young", "Inflammatory back pain", "Axial spondyloarthritis"],
            ["Girdle stiffness over 50", "High ESR", "Polymyalgia rheumatica"],
          ],
        },
      ],
      remember: [
        "**GALS questions**: pain or stiffness? dressing? stairs?",
        "**Look, Feel, Move, Function, Special tests** - then joint above and below.",
        "**Knee pain**: always examine the hip.",
        "**Bulge for small**, **tap for moderate** effusions.",
        "**Trendelenburg**: pelvis drops on the side opposite the weak hip.",
        "**Thomas test** flattens lordosis to reveal fixed flexion deformity.",
        "**Schober under 5 cm, chest expansion under 2.5 cm**: think axial SpA.",
        "**Hot joint**: aspirate before antibiotics.",
      ],
    },
  },
};

export default revision;
