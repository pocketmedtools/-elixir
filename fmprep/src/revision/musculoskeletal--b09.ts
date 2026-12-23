import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-childhood-orthopaedics": {
    checked: "2026-10",
    updated: [
      "Indian DDH consensus 2022 (IAP, POSI and partners): repeat hip surveillance at immunisation visits, ultrasound not before 6 weeks for stable at-risk hips",
      "AAOS 2022: no universal ultrasound; image infants with breech, family history or past instability",
      "IAP vitamin D guideline 2022: rickets treated with daily 2000 IU (infants) or 3000 IU (older) for 12 weeks",
      "Cochrane 2022: insoles give little or no benefit in painless flexible flat foot",
    ],
    master: {
      heading: "Paediatric orthopaedics on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["First decision", "Physiological or pathological: age, symmetry, pain, progression, height"],
        ["DDH risk", "4 Fs: Female, First-born, Feet-first, Family history; tight swaddling"],
        ["DDH tests", "Barlow and Ortolani to 3 months; then limited abduction and Galeazzi; then Trendelenburg gait"],
        ["DDH imaging", "Ultrasound from 6 weeks to 4-6 months; AP pelvis after that"],
        ["DDH treatment", "0-6 months Pavlik harness; 6-18 months closed reduction and spica; over 18 months open reduction and osteotomy"],
        ["CTEV", "CAVE; Pirani 0-6; about 1.2 per 1000 births; half bilateral"],
        ["Ponseti", "Weekly casts x 5-6, Achilles tenotomy, 3-week cast, brace to 4-5 years"],
        ["Perthes", "Boy 4-8 years, painless limp, loss of internal rotation and abduction; containment"],
        ["Perthes outcome", "Good under 6 years; poor over 8 years or Herring C"],
        ["Knee alignment", "Varus at birth, straight by 2 years, maximum valgus 3-4 years, adult by 7-8 years"],
        ["Rickets", "ALP raised, cupping and fraying; cholecalciferol 2000 or 3000 IU daily x 12 weeks with calcium"],
        ["Flat foot", "Flexible and painless: reassure. Rigid or painful: coalition or vertical talus"],
        ["Programme", "RBSK screens for clubfoot and DDH; treatment through the DEIC"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hip surveillance in an Indian infant",
        caption: "Repeat the examination at every immunisation visit until the child walks normally",
        steps: [
          { label: "Examine hips at birth", detail: "Barlow, Ortolani, abduction, leg length" },
          { label: "Ortolani positive?", detail: "Refer to paediatric orthopaedics now; Pavlik harness", tone: "warn" },
          { label: "Barlow positive only?", detail: "Re-examine; ultrasound at 6 weeks", tone: "decision" },
          { label: "Normal but at risk?", detail: "Breech, family history, unsafe swaddling: ultrasound at or after 6 weeks", tone: "decision" },
          { label: "Normal and low risk", detail: "Check at 6, 10, 14 weeks and 6, 9, 12, 15, 18 months", tone: "good" },
          { label: "Limited abduction or limp at any visit", detail: "Radiograph after 4-6 months of age and refer", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Ponseti treatment of clubfoot",
        caption: "Correct in the order CAVE",
        steps: [
          { label: "Start in the first 1-2 weeks", detail: "Pirani score; check spine and hips" },
          { label: "Weekly above-knee casts, 5-6", detail: "Elevate the first ray, then abduct around the talar head" },
          { label: "Achilles tenotomy in 80-90%", detail: "Percutaneous, under local anaesthesia" },
          { label: "Final cast for 3 weeks", detail: "Tendon heals at its new length" },
          { label: "Foot abduction brace", detail: "23 hours a day for 3 months, then nights and naps to 4-5 years", tone: "good" },
          { label: "Relapse", detail: "Recast; later tibialis anterior transfer", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Bow legs or knock knees: reassure or investigate",
        root: "Child with leg deformity",
        arms: [
          { label: "Physiological", tone: "good", steps: ["Symmetrical and painless", "Varus under 2 years or valgus at 3-4 years", "Normal height", "Measure the gap; review every 6 months"] },
          { label: "Pathological", tone: "warn", steps: ["One-sided, progressive or short stature", "Varus after 2 years or valgus after 8 years", "Gap over 6 cm (varus) or 8 cm (valgus)", "Films, calcium, phosphate, ALP, vitamin D", "Rickets, Blount disease or dysplasia: treat and refer"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Most childhood leg and foot shapes are **normal variants** that correct with growth.",
            "**DDH** ranges from a shallow socket to a fully dislocated hip.",
            "**Clubfoot (CTEV)** affects about 1.2 per 1000 births; half are bilateral.",
            "**Perthes disease** is idiopathic avascular necrosis of the femoral head at 4-8 years.",
            "Perthes is much commoner on India's **western coastal plain** than on the east coast.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "DDH **4 Fs**: Female, First-born, Feet-first, Family history.",
            "**Tight straight-leg swaddling** raises DDH risk; astride carrying protects.",
            "Clubfoot is **idiopathic in about 80%**; exclude spina bifida and arthrogryposis.",
            "Perthes risk: boy, short stature, **delayed bone age**, passive smoking.",
            "Pathological bow legs: **rickets**, Blount disease, dysplasia, physeal damage.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The socket deepens only when the **head sits in it**; an early missed dislocation stays shallow.",
            "Adductors tighten by 3 months, so **limited abduction** replaces the clunk.",
            "In Perthes the dead head softens during revascularisation and **flattens unless contained**.",
            "Knees go from **varus at birth** to straight at 2 years and valgus at 3-4 years.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Clubfoot is **CAVE**: Cavus, Adductus, Varus, Equinus.",
            "**Pirani score 0-6**: three midfoot and three hindfoot signs.",
            "Graf **alpha angle 60 degrees or more** is a normal infant hip.",
            "**Herring A, B, C**: C means under half of lateral pillar height kept.",
            "Perthes stages: **sclerosis, fragmentation, reossification, healed**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Barlow** pushes back and dislocates; **Ortolani** lifts and reduces.",
            "A **clunk** counts; a high-pitched click is benign.",
            "After 3 months look for **limited abduction and Galeazzi sign**.",
            "Perthes loses **internal rotation and abduction** first.",
            "Flat foot: an **arch on tip-toe** means flexible and normal.",
            "True clubfoot **cannot be corrected by hand**; a postural foot can.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Hip **ultrasound from 6 weeks to 4-6 months**; radiograph after that.",
            "DDH film: **broken Shenton's line** and head outside the lower inner quadrant.",
            "Perthes: **AP and frog-leg lateral** films; early film may be normal.",
            "Rickets: **raised ALP**, cupping and fraying; vitamin D under 12 ng/mL is deficiency.",
            "Bilateral Perthes: check **TSH and sickle test**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Reassure** flexible flat foot, physiological bowing and growing pains; no insoles or special shoes.",
            "**Pavlik harness** under 6 months; stop if not reduced in 3-4 weeks.",
            "**Ponseti**: weekly casts, tenotomy, then brace to 4-5 years.",
            "Rickets: vitamin D **2000 IU (infant) or 3000 IU (older) daily for 12 weeks** plus calcium.",
            "Perthes: rest from running, analgesia and early referral for **containment**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "DDH at **6-18 months**: closed reduction and hip spica.",
            "DDH **after 18 months**: open reduction with femoral or pelvic osteotomy.",
            "Clubfoot relapse: recast, then **tibialis anterior transfer**.",
            "Perthes over 8 years with Herring B or B/C: **containment osteotomy**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Forced abduction causes **avascular necrosis**; hyperflexion causes femoral nerve palsy.",
            "Untreated DDH leads to **early hip osteoarthritis**.",
            "**Fever with a non-weight-bearing child** is septic arthritis until excluded.",
            "**Night pain, pallor or bruising**: think leukaemia.",
            "Unexplained fracture: consider **non-accidental injury**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Indian DDH consensus 2022**: hip check at every immunisation visit to 18 months.",
            "**AAOS 2022**: selective, not universal, ultrasound.",
            "**IAP 2022**: daily vitamin D preferred over large intermittent doses.",
            "**RBSK** lists clubfoot and DDH; refer through the DEIC.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cholecalciferol, treatment", "2000 IU/day under 1 year; 3000 IU/day older, oral", "12 weeks", "Hypercalcaemia in overdose"],
            ["Cholecalciferol, prevention", "400 IU/day oral", "Through infancy", "Use the right drops"],
            ["Elemental calcium", "About 500 mg/day oral", "With vitamin D", "Constipation"],
            ["Paracetamol", "15 mg/kg/dose oral every 6 hours as needed", "Short course", "Maximum 60 mg/kg/day"],
            ["Ibuprofen", "10 mg/kg/dose oral every 8 hours", "3-7 days", "Avoid in dehydration and dengue"],
          ],
        },
        {
          heading: "DDH, Perthes or SCFE",
          columns: ["Feature", "DDH", "Perthes", "SCFE"],
          rows: [
            ["Age", "0-2 years", "4-8 years", "10-16 years"],
            ["Child", "Breech first-born girl", "Small active boy", "Overweight adolescent"],
            ["Sign", "Limited abduction", "Lost internal rotation", "Obligatory external rotation"],
            ["Film", "Broken Shenton's line", "Dense flat head", "Klein's line misses head"],
            ["Treatment", "Harness or reduction", "Containment", "In-situ screw"],
          ],
        },
        {
          heading: "DDH treatment by age",
          columns: ["Age", "Imaging", "Treatment"],
          rows: [
            ["0-6 months", "Ultrasound", "Pavlik harness"],
            ["6-18 months", "Radiograph", "Closed reduction and spica"],
            ["Over 18 months", "Radiograph", "Open reduction and osteotomy"],
          ],
        },
      ],
      remember: [
        "**4 Fs** of DDH: Female, First-born, Feet-first, Family.",
        "**CAVE** is the deformity and the order of correction.",
        "**No brace, no cure** after Ponseti.",
        "**Knee pain in a child: examine the hip.**",
        "Ultrasound first, radiograph **after 4-6 months**.",
        "Correcting equinus first gives a **rocker-bottom foot**.",
        "**Under 6 good, over 8 bad** for Perthes.",
      ],
    },
  },
  "musculoskeletal-limping-child": {
    checked: "2026-10",
    updated: [
      "PIDS-IDSA 2023 paediatric bacterial arthritis guideline: blood culture, CRP and radiograph first; oral switch early; 10-14 days if response is rapid; no routine steroids",
      "AAFP 2023 limp review and AAFP 2025 SCFE review: both hips imaged in AP and frog-leg lateral views",
    ],
    master: {
      heading: "The limping child on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Abnormal gait from pain, weakness or deformity"],
        ["1-3 years", "Toddler fracture, missed DDH, infection, abuse"],
        ["4-10 years", "Transient synovitis, Perthes, JIA, leukaemia"],
        ["11-16 years", "SCFE, overuse injury, bone tumour"],
        ["Any age", "Septic arthritis, osteomyelitis, TB, trauma"],
        ["Kocher criteria", "Non-weight-bearing, over 38.5 C, ESR 40 or more, WBC over 12,000/microL"],
        ["Caird addition", "CRP over 20 mg/L"],
        ["First tests", "CBC with film, ESR, CRP, AP and frog-leg pelvis; ultrasound; aspirate"],
        ["Transient synovitis", "Rest, ibuprofen 10 mg/kg/dose 8-hourly, review at 48 hours"],
        ["Septic arthritis", "Blood culture, IV cefazolin or cloxacillin, urgent hip drainage"],
        ["Antibiotic length", "10-14 days if rapid response; 3-4 weeks or more if complicated"],
        ["SCFE signs", "Overweight 10-16 years, knee pain, external rotation on flexion"],
        ["SCFE action", "No weight bearing, both hip views, in-situ screw"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with an acute limp: diagnostic flow",
        caption: "Exclude pus and a slip before naming a benign cause",
        steps: [
          { label: "Fever, toxic or cannot bear weight?", detail: "Yes: admit as septic arthritis or osteomyelitis", tone: "warn" },
          { label: "Injury or unsafe story?", detail: "Radiograph; consider non-accidental injury", tone: "decision" },
          { label: "Age over 9 with hip, thigh or knee pain?", detail: "Stop weight bearing; AP and lateral of both hips for SCFE", tone: "warn" },
          { label: "Age under 3?", detail: "Urgent assessment; transient synovitis is uncommon", tone: "decision" },
          { label: "Night pain, pallor, weight loss or over 2 weeks?", detail: "CBC with film, ESR, CRP, radiographs; TB and leukaemia", tone: "decision" },
          { label: "Well, afebrile, walking, 3-9 years", detail: "Transient synovitis: ibuprofen and 48-hour review", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Septic arthritis of the hip: emergency steps",
        steps: [
          { label: "Admit, nil by mouth, call orthopaedics", detail: "Assess for sepsis; IV fluids and analgesia" },
          { label: "Blood culture, CBC, ESR, CRP, radiograph", detail: "Ultrasound to confirm effusion" },
          { label: "Aspirate the joint", detail: "Over 50,000 WBC/microL suggests sepsis; do not delay antibiotics if ill", tone: "decision" },
          { label: "IV antibiotic", detail: "Cefazolin or cloxacillin; add vancomycin or clindamycin for MRSA" },
          { label: "Urgent drainage and washout", detail: "The hip is a surgical emergency", tone: "warn" },
          { label: "Oral switch when improving", detail: "Total 10-14 days if CRP falls fast; longer if complicated", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Transient synovitis or septic arthritis",
        columns: ["Feature", "Transient synovitis", "Septic arthritis"],
        rows: [
          ["General state", "Well", "Ill and irritable"],
          ["Temperature", "Normal or low grade", "Usually over 38.5 C"],
          ["Weight bearing", "Walks with limp", "Refuses"],
          ["Movement", "Painful at extremes", "Painful at any movement"],
          ["CRP", "Usually under 20 mg/L", "Usually over 20 mg/L"],
          ["Treatment", "Rest, ibuprofen, review", "Drainage and IV antibiotics"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **limp** comes from pain, weakness or deformity and is never normal.",
            "**Transient synovitis** is the commonest painful cause at 3-8 years.",
            "**Septic arthritis** is mostly under 5 years; hip and knee lead.",
            "**SCFE** is the commonest adolescent hip disorder, at 10-16 years.",
            "In India add **tuberculosis, sickle cell disease and rickets** to the list.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**1-3 years**: toddler fracture, missed DDH, infection, abuse.",
            "**4-10 years**: transient synovitis, Perthes, JIA, leukaemia.",
            "**11-16 years**: SCFE, overuse injury, bone tumour.",
            "**Outside the leg**: appendicitis, psoas abscess, testicular torsion, spine.",
            "SCFE risk: **obesity**, growth spurt, hypothyroidism, growth hormone, renal bone disease.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The hip metaphysis lies **inside the capsule**, so osteomyelitis bursts into the joint.",
            "Enzymes damage cartilage **within hours to days**.",
            "Pus under pressure blocks the **retinacular vessels**, causing avascular necrosis.",
            "In SCFE the **neck moves up and forwards**; the head stays in the socket.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Kocher**: non-weight-bearing, over 38.5 C, ESR 40 or more, WBC over 12,000.",
            "Original probability with 0 to 4 criteria: **0.2, 3, 40, 93 and 99.6%**.",
            "An independent cohort found only **59%** with all four.",
            "**Loder**: stable SCFE walks; unstable cannot, even with crutches.",
            "**Southwick**: under 30, 30-50 and over 50 degrees.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Hip pain is felt in the thigh or knee**; always examine the hip.",
            "Transient synovitis follows a **cold by 1-2 weeks** in a well child.",
            "Septic hip lies in **flexion, abduction and external rotation**.",
            "Infants show **pseudoparalysis**, often without fever.",
            "SCFE: short, externally rotated leg; **flexion rolls the thigh outwards**.",
            "**Night pain or pallor** suggests leukaemia or tumour.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**CBC with film, ESR, CRP and radiographs** unless clearly mild and well.",
            "Take **AP and frog-leg lateral** of both hips.",
            "**Klein's line** misses the head in SCFE.",
            "Ultrasound shows fluid but **cannot tell pus** from sterile effusion.",
            "Aspirate **over 50,000 WBC/microL** with neutrophils suggests sepsis.",
            "**MRI** is best for early osteomyelitis and Perthes.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Transient synovitis: rest and **ibuprofen 10 mg/kg/dose 8-hourly for 3-5 days**.",
            "**Review at 48 hours and 1 week**; recovery takes 7-10 days.",
            "Give **no blind antibiotic**; it hides sepsis.",
            "Limp beyond 2 weeks: films for **Perthes disease**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Septic hip: culture, **IV cefazolin or cloxacillin and urgent drainage**.",
            "Add **vancomycin or clindamycin** if MRSA is common or the child is very ill.",
            "**Kingella** at 6 months to 4 years needs a cephalosporin.",
            "Rapid response: **10-14 days total**; otherwise 3-4 weeks or more.",
            "SCFE: **no weight bearing, no manipulation**, in-situ single screw.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Late septic hip: **avascular necrosis, dislocation, short leg, stiffness**.",
            "Unstable SCFE: avascular necrosis in roughly **one in five**.",
            "The other hip slips in about **20-40%**; keep watching it.",
            "**Under 3 or over 9 years**, do not assume transient synovitis.",
            "Mismatch of story and injury: **admit and protect the child**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**PIDS-IDSA 2023**: ill child gets antibiotics before aspiration.",
            "Same guideline: **oral switch, short course and no routine steroid**.",
            "**AAFP 2025** SCFE review: AP plus frog-leg films remain the diagnostic test.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ibuprofen", "10 mg/kg/dose oral 8-hourly", "3-5 days", "Avoid in dengue and dehydration"],
            ["Paracetamol", "15 mg/kg/dose oral 6-hourly", "As needed", "Maximum 60 mg/kg/day"],
            ["Cefazolin", "100-150 mg/kg/day IV in 3 doses", "Until improving, then oral", "No MRSA cover"],
            ["Cloxacillin", "150-200 mg/kg/day IV in 4 doses", "Until improving, then oral", "Penicillin allergy, phlebitis"],
            ["Vancomycin", "15 mg/kg/dose IV 6-hourly", "MRSA or severe sepsis", "Monitor levels and creatinine"],
            ["Clindamycin", "30-40 mg/kg/day in 3-4 doses", "Susceptible MRSA", "Diarrhoea; no Kingella cover"],
            ["Cefalexin", "About 100 mg/kg/day oral in 3-4 doses", "To complete the course", "Rash, diarrhoea"],
          ],
        },
        {
          heading: "Kocher score and action",
          columns: ["Criteria", "Probability", "Action"],
          rows: [
            ["0", "0.2%", "Home if well, review at 48 hours"],
            ["1", "3%", "Observe, repeat CRP, ultrasound"],
            ["2", "40%", "Admit and aspirate"],
            ["3-4", "93-99.6%", "Aspirate and prepare for drainage"],
          ],
        },
        {
          heading: "Differential by clue",
          columns: ["Diagnosis", "Clue", "Test"],
          rows: [
            ["Osteomyelitis", "Metaphyseal point tenderness, fever", "MRI, blood culture"],
            ["Perthes", "Weeks of painless limp, 4-8 years", "AP and frog-leg films"],
            ["SCFE", "Overweight adolescent, external rotation", "Both hips, two views"],
            ["TB hip", "Months of limp, night cries", "CBNAAT, biopsy"],
            ["Leukaemia", "Night pain, pallor, bruises", "Blood film, marrow"],
            ["JIA", "Morning stiffness for 6 weeks or more", "Clinical, eye check"],
          ],
        },
      ],
      remember: [
        "**NEWT**: Non-weight-bearing, ESR, WBC, Temperature.",
        "**Pus in a hip is an operation**, not a prescription.",
        "**Knee pain, normal knee: examine the hip.**",
        "**Stable walks, unstable cannot.**",
        "**Klein's line should cut the head.**",
        "**No steroid before a blood film** in unexplained bone pain.",
        "Transient synovitis is not diagnosed until the **48-hour review** is done.",
      ],
    },
  },
  "musculoskeletal-autoimmune-serology": {
    checked: "2026-10",
    updated: [
      "EFLM-EASI-ICAP 2023: 35 recommendations on ANA detection, reporting and quality control",
      "ACR-EULAR 2023 APS criteria: at least 3 clinical and 3 laboratory points; isolated IgM not enough",
      "EULAR 2023 SLE: hydroxychloroquine for all; maintenance prednisolone 5 mg/day or less",
      "EULAR 2022 vasculitis: PR3 and MPO immunoassay as the first ANCA test",
    ],
    master: {
      heading: "Autoimmune serology on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Principle", "Serology supports a clinical diagnosis; pre-test probability decides its value"],
        ["ANA", "1:80 is 98% sensitive, 75% specific for SLE; rules out when negative"],
        ["Healthy ANA", "32% at 1:40, 13% at 1:80, 5% at 1:160"],
        ["Anti-dsDNA, anti-Sm", "Specific for SLE; 6 points each in 2019 criteria"],
        ["RF", "69% / 85% for RA; false positive in hepatitis C, endocarditis, TB, leprosy, age"],
        ["Anti-CCP", "67% / 95% for RA; predicts erosions"],
        ["RA criteria points", "Low positive 2, high positive 3; need 6 of 10 with synovitis"],
        ["HLA-B27", "1.4-8% of Indians carry it; only 2-5% of carriers get AS"],
        ["ANCA", "PR3: GPA. MPO: MPA or EGPA. Confirm by immunoassay"],
        ["Antiphospholipid", "Three tests, repeated at 12 weeks"],
        ["Anti-Ro in pregnancy", "2% heart block; hydroxychloroquine and fetal echo from 16-18 weeks"],
        ["Repeat", "Anti-dsDNA, C3, C4 in SLE. Never ANA, ENA, RF, anti-CCP, HLA-B27"],
        ["Refer now", "Proteinuria, haemoptysis, thrombosis, persistent synovitis"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "A positive ANA report: what to do",
        caption: "History, examination and urine come before more antibodies",
        steps: [
          { label: "Take history and examine", detail: "Rash, ulcers, swollen joints, Raynaud, sicca, drugs, TB contact" },
          { label: "CBC, creatinine, urine protein, BP", detail: "Do these for every positive ANA" },
          { label: "Any lupus or connective tissue feature?", detail: "No: reassure, safety-net, do not repeat ANA", tone: "decision" },
          { label: "Yes: anti-dsDNA, ENA, C3, C4", detail: "Add antiphospholipid tests if clot or pregnancy loss" },
          { label: "Proteinuria, cytopenia or organ threat?", detail: "Urgent admission or referral", tone: "warn" },
          { label: "Specialist diagnosis and treatment", detail: "Hydroxychloroquine 5 mg/kg/day in SLE", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Choose the test from the clinical question",
        root: "Joint or systemic symptoms",
        arms: [
          { label: "Swollen small joints", steps: ["RF and anti-CCP", "ESR, CRP, hand and foot films", "Refer early even if negative"] },
          { label: "Inflammatory back pain under 45", steps: ["Pelvis film or MRI of sacroiliac joints", "HLA-B27 if imaging unclear"] },
          { label: "Rash, ulcers, serositis, Raynaud", steps: ["ANA by HEp-2 IIF", "Then anti-dsDNA, ENA, C3, C4"] },
          { label: "Lung bleed or rapid renal failure", tone: "warn", steps: ["ANCA, anti-GBM, ANA together", "Admit; do not wait for reports"] },
          { label: "Pain with normal joints", tone: "good", steps: ["No antibody test", "Think osteoarthritis or fibromyalgia"] },
        ],
      },
      {
        kind: "compare",
        heading: "RF or anti-CCP",
        columns: ["Feature", "Rheumatoid factor", "Anti-CCP"],
        rows: [
          ["Target", "Fc of IgG", "Citrullinated peptides"],
          ["Sensitivity", "69%", "67%"],
          ["Specificity", "85%", "95%"],
          ["False positives", "Many", "Few; tuberculosis"],
          ["Predicts erosions", "High titre only", "Strongly"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Autoantibody tests **support** a diagnosis; they never make it alone.",
            "**ANA** is sensitive, **anti-CCP** is specific, **RF** is neither.",
            "**HLA-B27** is an inherited gene marker, tested once.",
            "Healthy people have ANA: **13% at 1:80 and 5% at 1:160**.",
            "**1.4-8% of Indians** carry HLA-B27, mostly without disease.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Infections** give false positives: TB, leprosy, hepatitis C, endocarditis, HIV.",
            "**Drugs** cause ANA: hydralazine, isoniazid, minocycline, anti-TNF agents.",
            "Thyroid disease, autoimmune hepatitis and **old age** also give positive tests.",
            "**Smoking and gum disease** promote anti-CCP.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**RF** is IgM against the Fc part of IgG.",
            "**Anti-CCP** targets proteins changed by citrullination in inflamed tissue.",
            "**Anti-dsDNA** complexes settle in the kidney and use up C3 and C4.",
            "**Anti-Ro** crosses the placenta and damages fetal heart conduction.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Homogeneous**: dsDNA or histone. **Centromere**: limited sclerosis.",
            "**Speckled**: Ro, La, Sm, RNP, or non-specific.",
            "**Dense fine speckled (DFS70) alone** makes rheumatic disease unlikely.",
            "SLE 2019 criteria: **ANA 1:80 or more, then 10 points**.",
            "RA 2010 criteria: high-positive RF or anti-CCP gives **3 points**; need 6.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Test ANA for **rash, ulcers, serositis, Raynaud, cytopenia or proteinuria**.",
            "Test RF and anti-CCP for **swollen joints**, not for pain alone.",
            "Test HLA-B27 for **back pain over 3 months starting under 45**.",
            "Do **not** test for tiredness, osteoarthritis or a health check.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Ask for ANA by **HEp-2 immunofluorescence with titre and pattern**.",
            "Order **ENA only if ANA is positive**, except anti-Ro and anti-Jo-1.",
            "**Antiphospholipid tests**: three types, repeated after 12 weeks.",
            "Lupus anticoagulant is **unreliable on anticoagulants**.",
            "Always add **urine protein, creatinine and CBC**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Positive ANA without features: **reassure, no drug, no repeat**.",
            "Synovitis: refer within weeks and start **methotrexate** after safety checks.",
            "SLE: **hydroxychloroquine 5 mg/kg/day** for all unless contraindicated.",
            "**Never treat a number** when the patient is well.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Anti-Ro pregnancy**: 2% heart block risk; fetal echo from 16-18 weeks.",
            "**Obstetric APS**: low-dose aspirin with prophylactic heparin.",
            "**JIA with ANA**: regular slit-lamp checks for silent uveitis.",
            "**Elderly**: low-titre RF and ANA are common.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Proteinuria or red-cell casts**: lupus or ANCA nephritis; admit.",
            "**Haemoptysis with ANCA**: lung haemorrhage.",
            "**Fever with murmur and RF**: endocarditis, so no steroid.",
            "**dsDNA up and complement down**: check the urine today.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACR-EULAR 2023 APS**: 3 clinical and 3 laboratory points; IgM alone is not enough.",
            "**EULAR 2023 SLE**: prednisolone maintenance 5 mg/day or less.",
            "**EULAR 2022**: test PR3 and MPO by immunoassay first.",
            "**EFLM-EASI-ICAP 2023**: standard ANA method and reporting.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Hydroxychloroquine", "5 mg/kg/day oral", "Long term", "Retina: baseline and yearly after 5 years"],
            ["Methotrexate", "7.5-15 mg weekly oral, up to 25 mg", "Long term with folic acid", "Not in pregnancy or liver disease"],
            ["Naproxen", "500 mg twice daily oral", "2-4 weeks, then review", "Ulcer, kidney, heart failure"],
            ["Aspirin", "75-100 mg daily oral", "Long term in high-risk aPL", "Bleeding"],
            ["Warfarin", "INR 2-3", "Long term in thrombotic APS", "Teratogenic; avoid DOAC in triple-positive"],
          ],
        },
        {
          heading: "Test performance",
          columns: ["Test", "Sensitivity", "Specificity", "Use"],
          rows: [
            ["ANA 1:80 (SLE)", "98%", "75%", "Rule out"],
            ["RF (RA)", "69%", "85%", "Support"],
            ["Anti-CCP (RA)", "67%", "95%", "Rule in"],
            ["Anti-Sm (SLE)", "Low", "Very high", "Rule in"],
          ],
        },
        {
          heading: "Antibody and disease",
          columns: ["Antibody", "Disease", "Watch"],
          rows: [
            ["Anti-dsDNA", "SLE", "Kidney"],
            ["Anti-histone", "Drug-induced lupus", "Serosa"],
            ["Anti-Ro", "Sjogren disease, neonatal lupus", "Fetal heart"],
            ["Anticentromere", "Limited sclerosis", "Pulmonary artery"],
            ["Anti-Scl-70", "Diffuse sclerosis", "Lung"],
            ["Anti-Jo-1", "Antisynthetase syndrome", "Muscle, lung"],
            ["U1-RNP", "MCTD", "Pulmonary artery"],
            ["PR3 / MPO ANCA", "GPA / MPA", "Lung, kidney"],
          ],
        },
      ],
      remember: [
        "**ANA rules out, anti-CCP rules in.**",
        "**Treat the patient, not the titre.**",
        "**Never repeat an ANA** to follow disease.",
        "**RF with purpura**: think hepatitis C.",
        "**B27 is a risk gene**, not a diagnosis.",
        "**Two antiphospholipid positives, 12 weeks apart.**",
        "**Long aPTT in the tube, clots in the patient.**",
      ],
    },
  },
  "musculoskeletal-fibromyalgia": {
    checked: "2026-10",
    updated: [
      "HAS (France) 2025: exercise essential; pregabalin, duloxetine and amitriptyline second-line; opioids not recommended",
      "US FDA August 2025: sublingual cyclobenzaprine approved, 2.8 mg then 5.6 mg at bedtime",
      "NICE NG193 2021 advises against gabapentinoids in chronic primary pain; EULAR 2017 accepts pregabalin",
    ],
    master: {
      heading: "Fibromyalgia on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Widespread pain for 3 months or more with fatigue, poor sleep and fog"],
        ["Mechanism", "Nociplastic pain: central sensitisation, weak descending inhibition"],
        ["Burden", "2-4% of adults; about 6% of women in a western India survey"],
        ["Criteria (ACR 2016)", "WPI 7+ with SSS 5+, or WPI 4-6 with SSS 9+; 4 of 5 regions; 3 months"],
        ["Examination", "Tender everywhere; no swelling, no weakness, normal reflexes"],
        ["Tests, once", "CBC, ESR or CRP, TSH, creatinine, calcium, ALP, glucose; CK if weak"],
        ["Mimics", "Osteomalacia, hypothyroidism, RA, polymyalgia, myositis, myeloma"],
        ["Step 1", "Explain, pace, sleep hygiene, graded exercise (only 'strong for')"],
        ["Step 2", "CBT; treat depression and sleep apnoea"],
        ["Step 3", "One drug: duloxetine 60 mg, amitriptyline 10-50 mg, or pregabalin 150-450 mg/day"],
        ["Avoid", "Strong opioids, steroids, benzodiazepines, long-term NSAIDs"],
        ["Review", "Drug at 8-12 weeks; stop if no clear gain"],
        ["Refer", "Synovitis, weakness, raised CRP, suicidality, failure at 3-6 months"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Pain all over: diagnostic flow",
        steps: [
          { label: "Widespread pain for 3 months or more", detail: "Ask sleep, fatigue, memory, mood, drugs" },
          { label: "Red flag present?", detail: "Fever, weight loss, new onset over 50, night bone pain: investigate", tone: "warn" },
          { label: "Swollen joints, weakness or nerve signs?", detail: "Look for RA, myositis or neurological disease", tone: "decision" },
          { label: "One set of basic tests", detail: "CBC, ESR or CRP, TSH, creatinine, calcium, ALP, glucose" },
          { label: "Score WPI and SSS", detail: "7+ and 5+, or 4-6 and 9+; 4 of 5 regions", tone: "decision" },
          { label: "Name the diagnosis and start treatment", detail: "Stop further testing", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepwise management",
        caption: "Move up only if function is still poor",
        steps: [
          { label: "Educate and validate", detail: "Real pain, sensitive nerves, no joint damage" },
          { label: "Graded exercise", detail: "Walk 5-10 minutes daily, build to 20-30 minutes; strengthen twice weekly", tone: "good" },
          { label: "Sleep, pacing, CBT, yoga", detail: "Treat depression and sleep apnoea" },
          { label: "Add one drug by main symptom", detail: "Duloxetine 30 then 60 mg, amitriptyline 10-50 mg, or pregabalin 75-150 mg twice daily", tone: "decision" },
          { label: "Review at 8-12 weeks", detail: "Continue if about 30% better; otherwise taper and change" },
          { label: "Multimodal rehabilitation and referral", detail: "Avoid opioids and steroids", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Fibromyalgia, early RA or polymyalgia rheumatica",
        columns: ["Feature", "Fibromyalgia", "Early RA", "Polymyalgia rheumatica"],
        rows: [
          ["Age", "Any adult", "Mostly 30-60", "Over 50"],
          ["Site", "All over", "Small joints", "Shoulders and hips"],
          ["Swelling", "None", "Yes", "Little"],
          ["ESR, CRP", "Normal", "Usually raised", "Raised"],
          ["Steroid response", "None", "Partial", "Dramatic"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Widespread pain for 3 months or more** with fatigue, unrefreshing sleep and poor concentration.",
            "It affects **2-4% of adults**, more women than men.",
            "It is a **positive clinical diagnosis**, not a diagnosis of exclusion.",
            "It can **coexist with RA, SLE or osteoarthritis**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Family history** raises risk about eight-fold.",
            "Triggers: **injury, infection such as chikungunya, and stress**.",
            "Poor sleep, inactivity, obesity, anxiety and depression **keep it going**.",
            "Linked with **irritable bowel, migraine and jaw pain**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Nociplastic pain**: the pain system is over-sensitive without tissue damage.",
            "**Central sensitisation** makes light touch painful.",
            "**Descending noradrenaline and serotonin** control is weak, so SNRIs help.",
            "There is **no inflammation**, so NSAIDs and steroids fail.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**ACR 2016**: WPI 7 or more with SSS 5 or more.",
            "Or **WPI 4-6 with SSS 9 or more**.",
            "Add **pain in 4 of 5 regions** for at least 3 months.",
            "**WPI is 0-19** and SSS is 0-12.",
            "**Tender points** (11 of 18) are the old 1990 rule.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Tender all over**, but joints are not swollen.",
            "**Strength, reflexes and sensation are normal.**",
            "Look for thyroid signs, **bone tenderness**, rash and nerve thickening.",
            "Screen mood with **PHQ-9** and ask about suicide.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Osteomalacia**: waddling gait and raised ALP.",
            "**Hypothyroidism**: raised TSH.",
            "**Early RA**: swollen joints and raised CRP.",
            "**Polymyalgia rheumatica**: over 50 with raised ESR.",
            "**Myositis**: weakness and raised CK.",
            "**Myeloma**: night bone pain and anaemia.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Do **one basic set**: CBC, ESR or CRP, TSH, creatinine, calcium, ALP, glucose.",
            "Add **CK** if weak or taking a statin.",
            "**No ANA, RF or HLA-B27** without clinical signs.",
            "A **raised CRP** needs another explanation.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Explain** that the pain is real and joints are safe.",
            "**Graded exercise** is the strongest treatment: start 5-10 minutes daily.",
            "Build to **20-30 minutes on most days** plus strengthening twice weekly.",
            "Add **sleep hygiene, pacing and CBT**; yoga and tai chi help.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Duloxetine** 30 mg for a week, then 60 mg daily, suits low mood.",
            "**Amitriptyline** 10 mg at night, up to 50 mg, suits poor sleep.",
            "**Pregabalin** 75 mg twice daily, up to 150 mg twice daily or more.",
            "Use **one drug**, review at 8-12 weeks, and taper to stop.",
            "Avoid **strong opioids, steroids and benzodiazepines**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**HAS 2025**: exercise essential, three drugs second-line, opioids not advised.",
            "**FDA 2025**: sublingual cyclobenzaprine approved.",
            "**NICE NG193** advises against gabapentinoids; **EULAR 2017** accepts pregabalin.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Duloxetine", "30 mg daily for 1 week, then 60 mg daily oral", "Review 8-12 weeks", "Nausea, BP; avoid if CrCl under 30 mL/min or liver disease"],
            ["Amitriptyline", "10 mg at night, up to 25-50 mg oral", "Review 8-12 weeks", "Sedation, dry mouth; avoid in heart block"],
            ["Pregabalin", "75 mg twice daily, up to 450 mg/day oral", "Review 8-12 weeks", "Dizziness, weight gain, misuse; reduce in CKD"],
            ["Milnacipran", "50 mg twice daily after one-week rise", "Review 8-12 weeks", "Nausea, raised BP"],
            ["Cyclobenzaprine", "5-10 mg at night oral", "Short term", "Sedation, dry mouth"],
          ],
        },
        {
          heading: "ACR 2016 criteria",
          columns: ["Part", "Requirement"],
          rows: [
            ["Score, arm 1", "WPI 7 or more and SSS 5 or more"],
            ["Score, arm 2", "WPI 4-6 and SSS 9 or more"],
            ["Spread", "Pain in 4 of 5 regions"],
            ["Time", "3 months or more"],
            ["Other disease", "Does not exclude fibromyalgia"],
          ],
        },
        {
          heading: "Differential",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Osteomalacia", "Waddling gait, bone pain", "ALP, calcium, vitamin D"],
            ["Hypothyroidism", "Weight gain, slow reflexes", "TSH"],
            ["Early RA", "Swollen small joints", "CRP, anti-CCP"],
            ["Polymyalgia rheumatica", "Over 50, girdle stiffness", "ESR, CRP"],
            ["Myositis", "Proximal weakness", "CK"],
          ],
        },
      ],
      remember: [
        "**7 and 5, or 4-6 and 9**, in 4 of 5 regions for 3 months.",
        "**FIBRO**: Fatigue, Insomnia, Brain fog, Regions 4 of 5, Over 3 months.",
        "**Exercise is the only 'strong for'** in EULAR 2017.",
        "**Mood: duloxetine. Sleep: amitriptyline.**",
        "**Steroid works well? Rethink the diagnosis.**",
        "**Many tender, no swollen joints in RA**: think fibromyalgia.",
        "**Duloxetine plus tramadol** risks serotonin syndrome.",
      ],
    },
  },
};

export default revision;
