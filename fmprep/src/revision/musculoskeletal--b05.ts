import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-ankle-sprain": {
    checked: "2026-10",
    updated: [
      "JOSPT Clinical Practice Guideline 2021 (lateral ankle sprain revision): functional support, early weight bearing, supervised balance training.",
      "Vuurberg/KNGF evidence-based guideline (BJSM 2018): functional treatment over immobilisation; surgery only after failed rehab.",
      "PEACE and LOVE (BJSM 2020) added alongside PRICE; avoid early anti-inflammatories and routine ice.",
      "Updated chronic ankle instability model (Hertel and Corbett 2019) and ROAST 2019 assessment consensus.",
      "IWGDF 2023 Charcot guideline: warm swollen diabetic foot after trivial trauma is Charcot until proved otherwise.",
      "ACR Appropriateness Criteria Acute Trauma to the Ankle 2020: X-ray only if Ottawa positive; MRI for persistent symptoms.",
      "NICE NG89 2018 (updated 2019): consider LMWH during lower-limb immobilisation.",
    ],
    master: {
      heading: "Ankle sprain on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Ligament injury of the ankle; 85% inversion (lateral) sprain; ATFL torn first and most often"],
        ["Epidemiology", "Commonest sports injury (15-20%); about 2 per 1000 person-years; up to 33% residual symptoms at 1 year"],
        ["Mechanism", "Plantar flexion plus inversion (lateral); external rotation (syndesmosis); eversion (deltoid)"],
        ["Anatomy", "ATFL (weakest), CFL, PTFL (strongest); injury runs anterior to posterior"],
        ["Grading", "I stretch, no laxity (1-2 weeks); II partial ATFL tear (3-6 weeks); III ATFL + CFL rupture (6-12 weeks)"],
        ["Examination", "Palpate ATFL, posterior edge/tip of malleoli, 5th MT base, navicular, proximal fibula; anterior drawer, talar tilt, squeeze test"],
        ["Ottawa rules", "X-ray if malleolar tenderness at posterior edge/tip (distal 6 cm) or cannot bear weight 4 steps; sensitivity about 98%"],
        ["Imaging", "AP, lateral, mortise; medial clear space over 4-5 mm or tibiofibular clear space over 6 mm abnormal; MRI after 6 weeks"],
        ["Differentials", "Malleolar, 5th MT and talar process fractures, Maisonneuve, Achilles rupture, Charcot foot, gout, septic arthritis"],
        ["First-line treatment", "PRICE 72 hours, avoid HARM; paracetamol, topical diclofenac, short ibuprofen; lace-up brace, early weight bearing"],
        ["Rehabilitation", "Range, peroneal strengthening, balance board, hop drills; return when about 90% of other side"],
        ["Severe or complicated", "Grade III: cast or boot up to 10 days; unstable fracture or syndesmosis diastasis: ORIF"],
        ["Complications", "Chronic instability (20-40%), osteochondral lesion of talus, impingement, peroneal tear, CRPS, post-traumatic OA"],
        ["Referral and prevention", "Persistent symptoms 6 weeks: MRI; failed 3-6 months rehab: Brostrom-Gould; balance training and brace prevent recurrence"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute ankle injury in the OPD: who needs an X-ray",
        steps: [
          { label: "History: mechanism, pop, weight bearing, diabetes", detail: "Inversion vs external rotation; previous sprains" },
          { label: "Deformity, open wound, cold foot?", detail: "Reduce if ischaemic, splint, IV cefazolin 2 g if open, refer", tone: "warn" },
          { label: "Ottawa rules positive?", detail: "Posterior edge or tip of malleolus, 5th MT base, navicular, cannot walk 4 steps", tone: "decision" },
          { label: "Yes: ankle or foot X-ray with mortise view", detail: "Weber A/B/C; clear spaces; full fibula if proximal tenderness" },
          { label: "Squeeze test or proximal fibular pain?", detail: "Suspect syndesmosis or Maisonneuve; orthopaedic opinion", tone: "warn" },
          { label: "No: clinical lateral sprain, functional treatment", detail: "PRICE, brace, early weight bearing", tone: "good" },
          { label: "Delayed examination at 4-5 days", detail: "Anterior drawer and ATFL tenderness to grade I-III" },
        ],
      },
      {
        kind: "ladder",
        heading: "Lateral ankle sprain: management ladder",
        steps: [
          { label: "PRICE for 72 hours, avoid HARM", detail: "Ice 15-20 min every 2-3 h; elevate; no heat, alcohol, running, massage", tone: "good" },
          { label: "Analgesia", detail: "Paracetamol 1 g 6-hourly; diclofenac 1% gel QID; ibuprofen 400 mg TDS 3-7 days" },
          { label: "Functional support and early weight bearing", detail: "Lace-up or stirrup brace 4-6 weeks" },
          { label: "Structured rehab with balance training", detail: "Peroneal strengthening, wobble board, hop drills for at least 3 months" },
          { label: "Severe grade III: short immobilisation", detail: "Below-knee cast or boot up to 10 days, consider LMWH" },
          { label: "Symptoms beyond 6 weeks: MRI", detail: "Osteochondral lesion, syndesmosis, peroneal tear", tone: "warn" },
          { label: "Chronic instability after 3-6 months rehab", detail: "Modified Brostrom-Gould repair", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "Lateral sprain vs high ankle sprain vs malleolar fracture",
        columns: ["Feature", "Lateral sprain", "High ankle (syndesmosis)", "Malleolar fracture"],
        rows: [
          ["Mechanism", "Plantar flexion + inversion", "External rotation + dorsiflexion", "Any twist; elderly, heavy fall"],
          ["Tenderness", "ATFL, in front of lateral malleolus", "Above joint line, AITFL, maybe proximal fibula", "Posterior edge or tip of malleolus"],
          ["Key test", "Anterior drawer at 4-5 days", "Squeeze and external rotation tests", "Ottawa rules positive"],
          ["X-ray", "Normal", "Tibiofibular clear space over 6 mm", "Fracture; Weber A/B/C"],
          ["Treatment", "Functional, brace, rehab", "Boot; fixation if diastasis", "Boot or cast if stable; ORIF if unstable"],
          ["Recovery", "1-6 weeks", "6-12 weeks or longer", "6-12 weeks"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An **ankle sprain** is a ligament injury; a strain is a muscle or tendon injury.",
            "About **85%** are lateral (inversion) sprains; the **ATFL** tears first and most often.",
            "It is the **commonest sports injury**, about 15-20% of all sports injuries.",
            "Up to **one-third** still have pain or instability at 1 year.",
            "**Previous sprain** is the strongest risk factor for another one.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The talus is wider in front, so the ankle is **least stable in plantar flexion**.",
            "Lateral ligaments tear in order: **ATFL, then CFL, then PTFL**.",
            "External rotation injures the **syndesmosis**; eversion injures the **deltoid** ligament.",
            "Torn ligaments lose **mechanoreceptors**, causing poor balance and giving way.",
            "A 1 mm talar shift cuts joint contact by about **40%**, causing early arthritis.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Grade I**: stretched ligament, no laxity, walks, recovers in 1-2 weeks.",
            "**Grade II**: partial ATFL tear, mild laxity, recovers in 3-6 weeks.",
            "**Grade III**: complete ATFL and CFL rupture, gross laxity, recovers in 6-12 weeks.",
            "**Weber** ankle fractures: A below, B at, C above the syndesmosis.",
            "**Chronic instability** is mechanical, functional, or recurrent sprain.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask **mechanism**, a pop, immediate swelling and ability to walk 4 steps.",
            "Palpate ATFL, **posterior edge and tip of both malleoli**, 5th MT base and navicular.",
            "Always squeeze the **proximal fibula** to catch a Maisonneuve fracture.",
            "**Anterior drawer** tests ATFL; **talar tilt** tests CFL; **squeeze test** tests syndesmosis.",
            "**Delayed examination at 4-5 days** grades the sprain most accurately.",
            "Exclude **Achilles rupture** with the Thompson calf squeeze test.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Ottawa ankle rules**: X-ray if malleolar bony tenderness or cannot bear weight 4 steps.",
            "Ottawa rules have about **98% sensitivity** and cut X-rays by 30-40%.",
            "Ottawa rules are valid in **children over 5 years**.",
            "Mortise view: **medial clear space over 4-5 mm** means deltoid injury.",
            "**Tibiofibular clear space over 6 mm** means syndesmosis injury.",
            "**MRI** if pain, swelling or catching persist beyond 6 weeks.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**PRICE** for 72 hours: protect, relative rest, ice, compression, elevation.",
            "Avoid **HARM**: heat, alcohol, running and massage early on.",
            "**PEACE and LOVE** stresses education, early loading and exercise over passive care.",
            "**Functional treatment** with a lace-up brace beats casting for grade I-II.",
            "Paracetamol first; **topical diclofenac** next; short ibuprofen course if needed.",
            "Start **weight bearing as tolerated** within days.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Rehab: range, **peroneal strengthening**, balance board, then hop and cutting drills.",
            "Return to sport when strength and hop are about **90% of the other side**.",
            "Severe grade III: **cast or boot for up to 10 days**, then rehab.",
            "**Balance training** for 3 months cuts recurrence by about a third.",
            "Chronic instability after 3-6 months rehab: **Brostrom-Gould repair**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: tender fibular physis with normal X-ray is usually a sprain; brace it.",
            "**Adolescents**: think Tillaux or triplane fracture; get CT if unsure.",
            "**Pregnancy**: paracetamol; avoid oral NSAIDs from 20 weeks.",
            "**Diabetic neuropathy**: warm swollen foot after minor trauma is **Charcot** until proved otherwise.",
            "**Elderly**: fracture more likely; assess falls and osteoporosis.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Chronic ankle instability** develops in up to 20-40%.",
            "Missed injuries: **osteochondral lesion of talus**, 5th MT, talar process, Lisfranc.",
            "Open fracture, dislocation or cold foot need **same-day orthopaedic care**.",
            "Pain on passive toe stretch suggests **compartment syndrome**.",
            "A missed **syndesmosis injury** leads to post-traumatic arthritis.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**JOSPT CPG 2021** endorses Ottawa rules, functional support and supervised balance training.",
            "**Vuurberg BJSM 2018** guideline remains the main evidence summary.",
            "**PEACE and LOVE 2020** questions routine ice and early anti-inflammatories.",
            "**IWGDF 2023** stresses early offloading and MRI for suspected Charcot foot.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in ankle sprain",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg-1 g orally 6-hourly, max 4 g/day", "3-7 days, then as needed", "Liver toxicity in overdose; 3 g max if low weight or liver disease"],
            ["Diclofenac 1% gel", "2-4 g topically 3-4 times daily", "Up to 14 days", "Skin irritation; avoid broken skin"],
            ["Ibuprofen", "400 mg orally three times daily after food", "3-7 days", "GI bleed, AKI, high BP; avoid in CKD, heart failure, pregnancy from 20 weeks"],
            ["Naproxen", "250-500 mg orally twice daily", "3-7 days", "As for NSAIDs; PPI if over 65"],
            ["Enoxaparin", "40 mg SC once daily", "While immobilised in cast or boot, if high VTE risk", "Bleeding, HIT; adjust if eGFR under 30"],
          ],
        },
        {
          heading: "Grading of lateral ankle sprain",
          columns: ["Grade", "Damage", "Signs", "Recovery"],
          rows: [
            ["I", "ATFL stretched", "Mild swelling, no laxity, walks", "1-2 weeks"],
            ["II", "Partial ATFL tear", "Bruising, mild laxity, painful walking", "3-6 weeks"],
            ["III", "ATFL + CFL rupture", "Gross laxity, cannot bear weight", "6-12 weeks"],
          ],
        },
        {
          heading: "Painful ankle after injury: differential",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Lateral sprain", "ATFL tenderness, not bone", "Clinical; Ottawa negative"],
            ["Malleolar fracture", "Posterior edge or tip tender; cannot walk", "Ankle X-ray"],
            ["Maisonneuve", "External rotation; proximal fibular pain", "Full-length fibula X-ray"],
            ["5th MT base fracture", "Lateral midfoot tenderness", "Foot X-ray"],
            ["Achilles rupture", "Gap, weak push-off", "Thompson test"],
            ["Charcot foot", "Diabetic neuropathy, warm, little pain", "Temperature difference, MRI"],
          ],
        },
      ],
      remember: [
        "**ATFL first, CFL second, PTFL last** - anterior to posterior.",
        "Ottawa: **posterior edge or tip, distal 6 cm, or cannot walk 4 steps**.",
        "**Feel the fibula** - Maisonneuve masquerades as a sprain.",
        "Grade it at **4-5 days**, when swelling settles.",
        "**PRICE** first, avoid **HARM**; then **PEACE and LOVE**.",
        "**Brace and balance board**, not plaster, for most sprains.",
        "Hot, swollen, painless diabetic foot is **Charcot** until proved otherwise.",
        "Failed rehab with laxity: **Brostrom-Gould**.",
      ],
    },
  },
};

export default revision;
