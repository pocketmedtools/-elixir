import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-distal-radius-colles-fracture": {
    checked: "2026-10",
    updated: [
      "ACP 2023 osteoporosis guideline: bisphosphonate first-line after fragility fracture, denosumab second-line",
      "USPSTF 2025: screen women 65+ and at-risk postmenopausal women under 65 for osteoporosis",
      "USPSTF 2024 and World Falls Guidelines 2022: exercise-based fall prevention, risk stratification after an injurious fall",
      "DRAFFT2 2022 with WRIST/CROSSFIRE 2021: casting is as good as surgery at 12 months for most older adults",
      "Valencia consensus 2021: refinement of Budapest criteria for CRPS",
    ],
    master: {
      heading: "Master revision table - Distal radius (Colles') fracture",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Extra-articular distal radius fracture **within 2.5 cm of the wrist** with **dorsal displacement and dorsal tilt**, radial shortening and radial deviation (Abraham Colles, 1814)."],
        ["Epidemiology", "Commonest upper limb fracture; bimodal (children, **women over 50**, F:M about 4:1); earliest **sentinel fragility fracture**; about 50 million Indians osteoporotic or osteopenic (IOF Asian Audit)."],
        ["Mechanism", "**FOOSH**, wrist dorsiflexed, forearm pronated, osteoporotic cancellous metaphysis; young men - high-energy intra-articular (two-wheeler RTA)."],
        ["Six displacements", "Dorsal shift, dorsal tilt, radial shift, radial tilt, supination, impaction; ulnar styloid avulsed in about 60%."],
        ["Classification", "Eponyms (Colles', **Smith's**, **Barton's**, Chauffeur's, die-punch); **Frykman I-VIII** (even = ulnar styloid); **AO/OTA 23 A/B/C**."],
        ["Clinical", "**Dinner-fork deformity**, radial deviation, radial styloid at level of ulnar styloid; check **median nerve**, pulse, skin, snuffbox, elbow, shoulder; ask why she fell."],
        ["Investigations", "X-ray PA + lateral: **radial inclination 22, height 11 mm, volar tilt 11**; CT if intra-articular; **DXA, FRAX, vitamin D, Ca, ALP, eGFR, TSH**."],
        ["Acceptable reduction", "Shortening **3 mm or less**, dorsal tilt **10 degrees or less**, step **2 mm or less**; more tolerance in low-demand elderly."],
        ["Treatment", "**Haematoma block** (lignocaine 1% 10 mL) or **Bier's** (prilocaine 3 mg/kg); disimpact, volar + ulnar pressure; **below-elbow POP, palmar flexion, ulnar deviation, pronation, 6 weeks**; X-ray at **1 and 2 weeks**."],
        ["Surgery", "Unstable/redisplaced, intra-articular step over 2 mm, Smith's, Barton's, open: **K-wires or volar locking plate**; over 65 casting usually as good (DRAFFT2, WRIST, CROSSFIRE)."],
        ["Complications", "**Malunion (commonest)**, stiffness/frozen shoulder, **Sudeck's (CRPS I)**, **median nerve** compression, **EPL rupture** at Lister's tubercle, DRUJ problems, arthritis; non-union rare."],
        ["Secondary prevention", "**Alendronate 70 mg weekly** (or zoledronate 5 mg IV yearly, denosumab 60 mg 6-monthly) + calcium 1000-1200 mg + vitamin D 800-1000 IU; **strength and balance exercise**, medication and home review."],
        ["Children", "**Torus fracture**: removable splint about 3 weeks, no follow-up X-ray (NICE NG38); physeal injuries remodel well."],
        ["Exam one-liners", "Colles' dinner-fork vs Smith's garden-spade; malunion commonest; median nerve, EPL, Sudeck's; **treat the bone, not just the wrist**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Wrist injury after a fall: OPD to fracture clinic",
        steps: [
          { label: "Fall on outstretched hand, painful deformed wrist", detail: "Ask why she fell; check median nerve, pulse, skin" },
          { label: "Open wound or neurovascular deficit?", tone: "decision" },
          { label: "Yes - same-day orthopaedics", detail: "IV antibiotics, tetanus; split dressings", tone: "warn" },
          { label: "X-ray wrist PA and lateral", detail: "Dorsal tilt, shortening, inclination, articular step" },
          { label: "Undisplaced: cast or splint 4-6 weeks", tone: "good" },
          { label: "Displaced: haematoma or Bier's block, reduce, POP", detail: "Palmar flexion, ulnar deviation, pronation" },
          { label: "Check X-ray at 1 and 2 weeks", detail: "Redisplaced or unacceptable - K-wires or volar plate", tone: "decision" },
          { label: "Bone health and falls pathway", detail: "DXA/FRAX, vitamin D, bisphosphonate, exercise", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder by fracture pattern",
        steps: [
          { label: "Torus fracture in child", detail: "Removable splint about 3 weeks, no follow-up X-ray" },
          { label: "Undisplaced stable adult fracture", detail: "Below-elbow cast or splint 4-6 weeks" },
          { label: "Displaced extra-articular (Colles')", detail: "Closed reduction under block, Colles' cast 6 weeks" },
          { label: "Unstable or redisplaced", detail: "Percutaneous K-wires or volar locking plate", tone: "decision" },
          { label: "Intra-articular, Smith's, Barton's", detail: "ORIF with volar/buttress plate; CT to plan", tone: "warn" },
          { label: "Open or severely comminuted", detail: "Debridement, external fixation", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Colles' vs Smith's vs Barton's",
        columns: ["Feature", "Colles'", "Smith's", "Barton's"],
        rows: [
          ["Mechanism", "FOOSH, wrist extended", "Fall on flexed wrist", "High-energy shear"],
          ["Displacement", "Dorsal", "Volar", "Rim fragment with carpus"],
          ["Deformity", "Dinner-fork", "Garden-spade", "Variable, subluxed carpus"],
          ["Joint involvement", "Extra-articular", "Usually extra-articular", "Intra-articular"],
          ["Treatment", "Reduction + POP 6 weeks", "Often volar plate", "ORIF buttress plate"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Colles' fracture**: distal radius fracture within **2.5 cm of the wrist** with dorsal displacement and tilt.",
            "It is the commonest **upper limb fracture** and the earliest common **fragility fracture** in women.",
            "Women over 50 outnumber men about **4 to 1**.",
            "A wrist fracture after 50 about **doubles the risk** of a later hip fracture.",
            "Young Indian men get **high-energy intra-articular** fractures from two-wheeler crashes.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**FOOSH** with wrist dorsiflexed and forearm pronated breaks the osteoporotic metaphysis.",
            "**Six displacements**: dorsal shift, dorsal tilt, radial shift, radial tilt, supination, impaction.",
            "Crushed dorsal cancellous bone leaves a gap, so fractures **redisplace in the first 2 weeks**.",
            "The **TFCC** avulses the ulnar styloid in about 60%.",
            "Cancellous bone heals fast, so **non-union is rare**; union by about 6 weeks.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Smith's**: volar displacement, garden-spade deformity, reverse Colles'.",
            "**Barton's**: intra-articular rim fracture with carpal subluxation; needs plating.",
            "**Frykman I-VIII**: even numbers add an ulnar styloid fracture.",
            "**AO/OTA 23**: A extra-articular, B partial articular, C complete articular.",
            "**Normal X-ray**: radial inclination 22 degrees, radial height 11 mm, volar tilt 11 degrees.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Dinner-fork deformity** from the side; radial deviation from the front.",
            "Radial styloid lies at or above the **ulnar styloid** level.",
            "Always test **index pulp sensation** for median nerve injury.",
            "Check snuffbox, elbow and shoulder, and look for a **hip fracture** from the same fall.",
            "Ask **why she fell**: syncope, drugs, poor vision, previous falls.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**X-ray wrist PA and lateral** before and after reduction.",
            "Repeat X-ray at **1 and 2 weeks** to catch redisplacement.",
            "**CT** for intra-articular and die-punch fractures.",
            "Bone health: **DXA, FRAX**, calcium, ALP, eGFR, **25-OH vitamin D**, TSH.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Undisplaced: **cast or splint 4-6 weeks**.",
            "Displaced: **haematoma block** with 1% lignocaine about 10 mL, or **Bier's block**.",
            "Disimpact by traction, then push the fragment **volar and ulnar**.",
            "**Colles' cast**: below elbow, palmar flexion, ulnar deviation, pronation, **6 weeks**.",
            "Elevate; move **fingers and shoulder** from day 1.",
            "Avoid the extreme **Cotton-Loder** position; it compresses the median nerve.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Surgery if alignment is unacceptable, **redisplaced**, intra-articular, Smith's, Barton's or open.",
            "Options: **K-wires** or **volar locking plate**; external fixator for open or comminuted.",
            "Over 65, **casting gives similar function** at 12 months to surgery.",
            "Acceptable: shortening **3 mm or less**, dorsal tilt **10 degrees or less**, step **2 mm or less**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Malunion** is the commonest complication.",
            "**Sudeck's osteodystrophy (CRPS)**: pain out of proportion, swelling, shiny skin, patchy osteopenia.",
            "**EPL rupture** at Lister's tubercle, weeks after an often undisplaced fracture.",
            "**Median nerve** compression: split the cast; urgent release if progressive.",
            "Stiff fingers and **frozen shoulder** from disuse.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Same day: **open fracture**, neurovascular deficit, failed reduction, Smith's or Barton's.",
            "Cast check next day; X-rays at **1 and 2 weeks**; cast off at **6 weeks**.",
            "Start **bisphosphonate**, calcium and vitamin D in fragility fractures.",
            "**Strength and balance** exercise at least 3 times weekly for 12 weeks or more.",
            "Torus fracture in a child: **removable splint**, no follow-up X-ray.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACP 2023**: bisphosphonates first-line; denosumab second-line.",
            "**USPSTF 2025**: screen women 65 and over, and at-risk younger postmenopausal women.",
            "**World Falls Guidelines 2022**: an injurious fall means high risk and full assessment.",
            "**DRAFFT2 2022**: K-wires no better than a good cast at 12 months.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around a distal radius fracture",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1% (haematoma block)", "About 10 mL into haematoma; max 3 mg/kg", "Single dose", "Toxicity; aspirate blood first"],
            ["Prilocaine 0.5% (Bier's block)", "3 mg/kg IV, isolated limb", "Cuff at least 20 minutes", "Systemic toxicity if cuff released early"],
            ["Paracetamol", "1 g orally 6-hourly, max 4 g/day", "1-2 weeks", "Liver toxicity; 3 g/day if frail"],
            ["Ibuprofen", "400 mg orally 8-hourly", "5-7 days", "GI bleed, AKI; PPI if over 65"],
            ["Alendronate", "70 mg orally once weekly, fasting, upright 30 min", "5 years then review", "Oesophagitis; avoid if eGFR under 35"],
            ["Zoledronic acid", "5 mg IV over 15 min or more", "Yearly, 3 years", "Flu-like reaction, hypocalcaemia"],
            ["Vitamin D3 + calcium", "800-1000 IU daily; calcium total 1000-1200 mg/day", "Long-term", "Hypercalcaemia, constipation"],
          ],
        },
        {
          heading: "Eponymous distal radius fractures",
          columns: ["Fracture", "Displacement", "Deformity", "Treatment"],
          rows: [
            ["Colles'", "Dorsal", "Dinner-fork", "Reduction + below-elbow POP 6 weeks"],
            ["Smith's", "Volar", "Garden-spade", "Often volar plate"],
            ["Barton's", "Rim fragment + carpus", "Subluxed carpus", "ORIF buttress plate"],
            ["Chauffeur's", "Radial styloid", "Little deformity", "Screw if displaced"],
            ["Die-punch", "Depressed lunate fossa", "Little deformity", "Elevation and fixation"],
          ],
        },
        {
          heading: "Complications by timing",
          columns: ["Complication", "When", "Clue", "Action"],
          rows: [
            ["Median nerve compression", "Early", "Numb index pulp", "Split cast; urgent release"],
            ["Redisplacement", "1-2 weeks", "Lost position on X-ray", "Re-reduce or fix"],
            ["Sudeck's (CRPS)", "Weeks", "Disproportionate pain, swelling", "Early physiotherapy, pain team"],
            ["EPL rupture", "4-12 weeks", "Cannot extend thumb tip", "EIP transfer"],
            ["Malunion", "Months", "Persistent dinner-fork", "Osteotomy if disabling"],
          ],
        },
      ],
      remember: [
        "Colles' dinner-fork is dorsal; Smith's garden-spade is volar.",
        "Colles' cast: below elbow, palmar flexed, ulnar deviated, pronated, 6 weeks.",
        "Malunion commonest; median nerve, EPL and Sudeck's are the viva trio.",
        "Normal numbers: 22 degrees, 11 mm, 11 degrees.",
        "Acceptable: 3 mm shortening, 10 degrees dorsal tilt, 2 mm step.",
        "X-ray at 1 and 2 weeks - redisplacement happens early.",
        "Wrist fracture after 50 = osteoporosis work-up and falls plan.",
      ],
    },
  },

  "musculoskeletal-hip-fracture-elderly": {
    checked: "2026-10",
    updated: [
      "NICE CG124 (updated 2023): surgery day of or after admission, nerve block, cemented arthroplasty, THA for fit independent patients",
      "AAOS 2021: regional blocks, surgery within 24-48 hours, cephalomedullary nail for unstable patterns, tranexamic acid",
      "Australian Hip Fracture Clinical Care Standard 2023: ED nerve block, surgery within 48 hours, secondary prevention before discharge",
      "ACP 2023 and NOGG 2022: bisphosphonate first-line; recent hip fracture is very high risk",
      "World Falls Guidelines 2022 and USPSTF 2024: exercise-based fall prevention",
      "REGAIN 2021 / RAGA 2022: spinal and general anaesthesia equivalent",
    ],
    master: {
      heading: "Master revision table - Hip fracture in the elderly",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Fracture of the proximal femur from the **head to 5 cm below the lesser trochanter**; **intracapsular** vs **extracapsular**."],
        ["Epidemiology", "1.6 million (2000) to **4.5-6.3 million by 2050**, over half in Asia; Indians fracture about a decade younger; **1-year mortality 20-30%**."],
        ["Risk factors", "Osteoporosis, prior fragility fracture, steroids, low BMI, vitamin D deficiency; falls - sarcopenia, dementia, sedatives, postural hypotension, wet bathrooms."],
        ["Blood supply", "**Medial femoral circumflex** via retinacular vessels; displaced neck fracture tears them - **AVN and non-union**; trochanteric bone unites."],
        ["Classification", "**Garden I-IV** (I-II undisplaced, III-IV displaced); Pauwels (young); **AO/OTA 31A1-A3** trochanteric; subtrochanteric within 5 cm."],
        ["Clinical", "Fall, cannot bear weight, **shortened externally rotated leg** (45 degrees neck, 90 degrees trochanteric); pain may be in knee; impacted may walk; ask cause of fall, long lie."],
        ["Investigations", "**AP pelvis + lateral hip**, broken Shenton's line; **MRI if X-ray normal** (CT if MRI not in 24 h); CBC, U&E, glucose, cross-match, ECG, CK if long lie."],
        ["First aid", "Do not straighten or walk; **splint leg to leg**, log-roll, keep warm, paracetamol + titrated opioid, no NSAIDs, same-day transfer."],
        ["Analgesia", "Paracetamol 1 g 6-hourly + **fascia iliaca / femoral nerve block** on arrival; opioids sparingly."],
        ["Surgery", "**Day of or after admission**; undisplaced neck - screws; displaced neck - **cemented hemiarthroplasty** (THA if fit, independent, cognitively intact); A1/A2 **sliding hip screw**; A3/subtrochanteric **nail**."],
        ["Perioperative", "Correct reversible problems only; warfarin - vitamin K; **enoxaparin 40 mg SC daily 28-35 days**; tranexamic acid; Hb threshold 8 g/dL."],
        ["Rehabilitation", "**Mobilise day after surgery**, full weight-bearing; orthogeriatric review within 72 h; **4AT delirium**; nutrition; physio and OT; home assessment."],
        ["Avoid bone-setter / bed rest", "Pneumonia, DVT/PE, pressure sores, UTI, delirium, **non-union, AVN, varus malunion**, skin necrosis - high mortality; non-op only if moribund or declines."],
        ["Secondary prevention", "FLS; vitamin D repletion; **zoledronate 5 mg IV yearly** from 2 weeks post-op (HORIZON-RFT: fractures down 35%, deaths 28%); falls programme; hip protectors in care homes."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Elderly fall with hip pain: diagnostic pathway",
        steps: [
          { label: "Fall, groin pain, cannot bear weight", detail: "Ask cause of fall, long lie, baseline mobility, drugs" },
          { label: "Shortened, externally rotated leg?", tone: "decision" },
          { label: "AP pelvis and lateral hip X-ray", detail: "Shenton's line, cortical break, Garden or AO type" },
          { label: "X-ray normal but cannot bear weight", detail: "MRI; CT if MRI not within 24 hours", tone: "warn" },
          { label: "Intracapsular or extracapsular?", tone: "decision" },
          { label: "Pre-op work-up", detail: "CBC, U&E, glucose, cross-match, ECG, CK if long lie" },
          { label: "Surgery day of or day after admission", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Hip fracture care from home to secondary prevention",
        steps: [
          { label: "First aid at home", detail: "Leg-to-leg splint, log-roll, keep warm, paracetamol, no walking" },
          { label: "Emergency department", detail: "Fascia iliaca block, fluids, pressure care, X-ray" },
          { label: "Surgery within 36-48 hours", detail: "Screws, hemiarthroplasty/THA, sliding hip screw or nail", tone: "decision" },
          { label: "Day 1 mobilisation", detail: "Full weight-bearing; enoxaparin 40 mg daily for 28-35 days", tone: "good" },
          { label: "Orthogeriatric care", detail: "4AT delirium screen, nutrition, bowels, medicines review" },
          { label: "Bone and falls before discharge", detail: "Vitamin D, zoledronate 5 mg IV yearly, exercise, home hazards", tone: "good" },
          { label: "Avoid bed rest and bone-setters", detail: "Pneumonia, clots, pressure sores, non-union", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing the operation",
        root: "Hip fracture in an older adult",
        arms: [
          { label: "Intracapsular undisplaced (Garden I-II)", tone: "good", steps: ["Cannulated screws or sliding hip screw", "Hemiarthroplasty in the very frail may be considered"] },
          { label: "Intracapsular displaced (Garden III-IV)", tone: "decision", steps: ["Cemented hemiarthroplasty", "THA if walks outdoors with stick or less, cognitively intact, fit"] },
          { label: "Trochanteric A1/A2", tone: "neutral", steps: ["Sliding (dynamic) hip screw", "Tip-apex distance under 25 mm"] },
          { label: "Reverse oblique A3 or subtrochanteric", tone: "warn", steps: ["Intramedullary (proximal femoral) nail"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Hip fracture**: proximal femur from the head to 5 cm below the lesser trochanter.",
            "Split into **intracapsular** (neck) and **extracapsular** (trochanteric, subtrochanteric).",
            "Over 90% follow a **fall from standing height**.",
            "**One-year mortality** is 20-30%; half never regain previous mobility.",
            "Indian patients are about **a decade younger** than Western patients.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The head is supplied by the **medial femoral circumflex artery** through retinacular vessels.",
            "Displaced neck fractures tear these vessels, causing **AVN and non-union**.",
            "Synovial fluid and no periosteum slow healing of the **neck**.",
            "Trochanteric fractures are in **cancellous bone** and unite well but bleed more.",
            "**Bed rest** causes pneumonia, clots, pressure sores and delirium within days.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Garden I-II** undisplaced; **Garden III-IV** displaced.",
            "**Pauwels** angle (I under 30, II 30-50, III over 50 degrees) is used in young patients.",
            "**AO/OTA 31A**: A1 stable, A2 and A3 unstable trochanteric fractures.",
            "**Subtrochanteric**: within 5 cm below the lesser trochanter.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Fall, groin pain, **cannot bear weight** or lift the heel.",
            "**Shortened, externally rotated** leg; rotation about 45 degrees neck, up to 90 trochanteric.",
            "Pain may be felt in the **knee**; impacted fractures may still walk.",
            "Ask the **cause of the fall** and how long the patient lay on the floor.",
            "Screen for **delirium** with 4AT and record baseline mobility.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**AP pelvis and lateral hip** X-ray; look at Shenton's line.",
            "**MRI** if X-ray is normal but suspicion remains; CT if MRI is delayed.",
            "CBC, U&E, glucose, **cross-match**, ECG; CK after a long lie.",
            "Do not delay surgery for **echocardiography** unless it changes management.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**First aid**: do not straighten; splint leg to leg; log-roll; keep warm.",
            "Paracetamol and **fascia iliaca block** on arrival; avoid NSAIDs.",
            "**Surgery on the day of or day after admission**.",
            "Undisplaced neck: **screws**; displaced neck: **cemented hemiarthroplasty**.",
            "**THA** if walks outdoors with a stick or less, cognitively intact and fit.",
            "A1/A2: **sliding hip screw**; A3 and subtrochanteric: **intramedullary nail**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Correct only **reversible problems**; reverse warfarin with vitamin K.",
            "**Enoxaparin 40 mg SC daily** for 28-35 days after surgery.",
            "Tranexamic acid at induction; transfuse if **Hb under 8 g/dL** or symptoms.",
            "**Mobilise the day after surgery** with full weight-bearing.",
            "**Orthogeriatric review** within 72 hours; nutrition and delirium prevention.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Medical**: delirium, pneumonia, VTE, pressure ulcers, AKI, UTI.",
            "**Surgical**: AVN, non-union, screw cut-out (tip-apex over 25 mm), dislocation.",
            "**Bone cement implantation syndrome**: hypoxia and hypotension at cementing.",
            "**Bone-setter or bed rest**: non-union, varus malunion, skin necrosis, high mortality.",
            "Normal X-ray but **cannot bear weight**: never send home without MRI.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Every patient enters a **fracture liaison service**.",
            "Replete **vitamin D**, then **zoledronate 5 mg IV yearly** from 2 weeks after surgery.",
            "Alendronate 70 mg weekly or **denosumab** 60 mg 6-monthly are alternatives.",
            "**Strength and balance** exercise, medication review, vision and home hazards.",
            "Review at **4 and 12 months** for adherence, mobility and falls.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE CG124 (2023)**: surgery day of or after admission; mobilise next day.",
            "**AAOS 2021**: nerve blocks, surgery within 24-48 hours, cemented stems, tranexamic acid.",
            "**REGAIN 2021**: spinal and general anaesthesia give similar outcomes.",
            "**ACP 2023**: bisphosphonates first-line for osteoporosis.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in hip fracture care",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g orally or IV 6-hourly", "Admission and after", "Liver toxicity; 15 mg/kg if under 50 kg"],
            ["Fascia iliaca block", "Bupivacaine or levobupivacaine 0.25%, about 30-40 mL", "On arrival", "Local anaesthetic toxicity"],
            ["Morphine", "1-2 mg IV boluses, titrated", "Short term", "Delirium, constipation, respiratory depression"],
            ["Enoxaparin", "40 mg SC once daily (20 mg if CrCl under 30)", "28-35 days", "Bleeding; time with spinal"],
            ["Zoledronic acid", "5 mg IV over 15 min or more", "Yearly, 3 years", "Hypocalcaemia; avoid if eGFR under 35"],
            ["Denosumab", "60 mg SC 6-monthly", "Long-term", "Rebound fractures if stopped"],
            ["Cholecalciferol", "60,000 IU weekly x 8, then 1000-2000 IU daily", "Long-term", "Hypercalcaemia if excessive"],
          ],
        },
        {
          heading: "Intracapsular vs extracapsular",
          columns: ["Feature", "Intracapsular", "Extracapsular"],
          rows: [
            ["External rotation", "About 45 degrees", "Up to 90 degrees"],
            ["Bruising and blood loss", "Little", "Marked"],
            ["AVN and non-union", "Common if displaced", "Rare"],
            ["Classification", "Garden I-IV", "AO/OTA 31A1-A3"],
            ["Operation", "Screws or arthroplasty", "Sliding hip screw or nail"],
          ],
        },
        {
          heading: "Differential diagnosis after a fall",
          columns: ["Condition", "Leg position", "Key test"],
          rows: [
            ["Displaced hip fracture", "Shortened, externally rotated", "X-ray"],
            ["Occult hip fracture", "Near normal", "MRI"],
            ["Pubic ramus fracture", "Normal, can move leg", "AP pelvis X-ray"],
            ["Posterior hip dislocation", "Flexed, adducted, internally rotated", "X-ray, urgent reduction"],
            ["Pathological fracture", "Shortened, rotated", "Lytic lesion, myeloma screen"],
          ],
        },
      ],
      remember: [
        "Garden I-II fix; III-IV replace.",
        "A1/A2 sliding hip screw; A3 and subtrochanteric nail.",
        "Neck 45 degrees, trochanteric 90 degrees external rotation.",
        "Block on arrival, knife within 36 hours, walk next day.",
        "Normal X-ray, cannot stand: MRI.",
        "Zoledronate after hip fracture saves fractures and lives (HORIZON-RFT).",
        "Bed rest and bone-setters: pneumonia, clots, sores, non-union.",
      ],
    },
  },
};

export default revision;
