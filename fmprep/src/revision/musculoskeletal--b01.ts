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
};

export default revision;
