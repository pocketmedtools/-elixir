import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"dermatology-corns-calluses": {
    checked: "2026-12",
    updated: [
      "IWGDF 2023: risk-based foot screening (risk 1 every 6-12, risk 2 every 3-6, risk 3 every 1-3 months) and treatment of excess callus",
      "IWGDF 2023: consider daily foot temperature self-monitoring in moderate and high risk feet",
    ],
    master: {
      heading: "Corns and calluses - whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Callus: diffuse hyperkeratosis, skin lines preserved. Corn: small, sharp edge, central conical core, painful"],
        ["Causes", "Tight or thin shoes, barefoot walking, toe deformity, lost fat pad, neuropathy, occupation"],
        ["Mechanism", "Friction raises keratinocyte turnover; keratin raises pressure; pressure makes more keratin"],
        ["Types", "Hard (fifth toe), soft (fourth web), seed, periungual, neurovascular"],
        ["Bedside tests", "Skin lines, press versus pinch, paring"],
        ["Differential", "Plantar wart, foreign body, melanoma, porokeratosis, keratoderma, tinea in the web"],
        ["Investigations", "Clinical; glucose, KOH, weight-bearing X-ray, ABI, biopsy if pigmented or growing"],
        ["Treatment", "Pare, enucleate, 40% salicylic plaster (normal feet only), urea 20-40%, padding"],
        ["Footwear", "About 1 cm longer than foot, wide deep toe box, low heel, cushioned sole, back strap"],
        ["Diabetic foot", "Pre-ulcer: professional paring, no acids, offload, MCR insole, recall by IWGDF risk"],
        ["Admit", "Spreading infection, abscess, gangrene, sepsis, critical ischaemia"],
        ["Refer", "Ulcer or pre-ulcer, absent pulses, deformity, pigmented or growing lesion"],
        ["Prevention", "Daily foot check, never barefoot, no blades at home, yearly NP-NCD foot examination"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hard painful lesion on the sole or toe",
        steps: [
          { label: "Check diabetes, sensation and pulses first", detail: "10 g monofilament, pedal pulses", tone: "decision" },
          { label: "Pigmented, ulcerated or growing?", detail: "Do not pare - biopsy or refer urgently", tone: "warn" },
          { label: "Look at the skin lines", detail: "Cross it: callus. Interrupted: wart" },
          { label: "Press, then pinch", detail: "Pain on pressure: corn. Pain on pinch: wart", tone: "decision" },
          { label: "Pare with a No. 15 blade", detail: "Clear core: corn. Even keratin: callus. Black dots: wart" },
          { label: "Find the pressure", detail: "Shoe, deformity, gait, occupation", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder in a foot with normal sensation",
        steps: [
          { label: "Change footwear, soak, pumice, emollient", detail: "Wide deep toe box, low heel" },
          { label: "Padding", detail: "Ring felt, silicone sleeve, toe spacer, metatarsal pad" },
          { label: "Urea 20-40% cream", detail: "Once or twice daily for 2-4 weeks" },
          { label: "Paring and enucleation", detail: "Repeat every 4-8 weeks if needed" },
          { label: "Salicylic acid 40% plaster", detail: "Change every 24-48 h; never in neuropathy or ischaemia", tone: "warn" },
          { label: "Orthoses, then surgery for the deformity", detail: "Only after good shoes have failed" },
        ],
      },
      {
        kind: "branch",
        heading: "Callus: which foot is it on?",
        root: "Callus or corn found",
        arms: [
          { label: "Normal sensation and pulses", tone: "good", steps: ["Self-care allowed", "Urea or salicylic plaster", "Shoe change", "Review 2-4 weeks"] },
          { label: "Loss of protective sensation", tone: "warn", steps: ["Treat as pre-ulcer", "Professional paring only", "MCR or custom footwear", "Recall every 1-6 months by risk"] },
          { label: "Absent pulses or rest pain", tone: "warn", steps: ["No acids, no deep paring", "ABI or toe pressure", "Urgent vascular referral"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Callus**: broad, ill-defined thick skin; **skin lines continue across it**.",
          "**Corn**: small, sharp edge, with a **hard central cone** that presses inward.",
          "Both are normal skin reacting to abnormal **pressure or friction**; they are not infections.",
          "In a numb diabetic foot, callus is a **pre-ulcerative lesion**.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Shoes**: tight toe box, high heels, thin soles, inside seams, or none at all.",
          "**Bones**: claw or hammer toe, hallux valgus, prominent metatarsal head.",
          "**Neuropathy** from diabetes or leprosy claws toes, dries skin and removes pain.",
          "**Age and rheumatoid arthritis** thin or shift the plantar fat pad.",
        ] },
        { title: "Pathophysiology", points: [
          "Friction speeds keratinocyte turnover, so the **stratum corneum thickens**.",
          "Wide force gives a callus; **point force over bone** gives a corn.",
          "**Vicious cycle**: thick keratin raises pressure, which makes more keratin.",
          "In a numb foot the tissue beneath is crushed and an **ulcer forms under the callus**.",
        ] },
        { title: "Classification that matters", points: [
          "**Hard corn**: fifth toe or over clawed toe joints.",
          "**Soft corn**: white and soggy in the **fourth web**; mimics tinea.",
          "**Seed corns**: many tiny plugs on dry soles.",
          "**Neurovascular corn**: very painful and bleeds when pared.",
        ] },
        { title: "Examination", points: [
          "**Press for a corn, pinch for a wart.**",
          "**Pare**: clear core is corn, even keratin is callus, black dots are wart.",
          "Test **monofilament and pulses** before touching a diabetic foot.",
          "Look and feel **inside the shoe**.",
          "Dark spot, blister, warmth or smell under callus means a **pre-ulcer or ulcer**.",
        ] },
        { title: "Investigations", points: [
          "Diagnosis is clinical; **paring is the test**.",
          "Check **glucose or HbA1c** if callus comes with numbness or ulcer.",
          "**KOH** for wet webs; weight-bearing X-ray for bony points or suspected osteomyelitis.",
          "**Biopsy** pigmented, ulcerated or growing lesions; do not pare them.",
        ] },
        { title: "Treatment - first line", points: [
          "Reduce the keratin, **remove the pressure**, correct the cause.",
          "Soak, then pare thin layers with a **No. 15 blade**; stop at bleeding.",
          "**Salicylic acid 40% plaster** only if sensation and pulses are normal.",
          "**Urea 20-40%** cream once or twice daily for callus and cracked heels.",
          "Shoe: about **1 cm longer than the foot**, wide, deep, low-heeled, cushioned.",
        ] },
        { title: "Special groups", points: [
          "**Diabetes**: professional paring, no corn caps, no home blades, never barefoot.",
          "**Leprosy**: daily look, soak, oil and **MCR footwear**.",
          "**Elderly**: painful feet cause falls; teach a family member.",
          "**Children**: true corns are rare; think warts, shoes or inherited keratoderma.",
        ] },
        { title: "Complications and red flags", points: [
          "Ulcer, bursitis, infection, **osteomyelitis**, falls.",
          "Admit for **spreading cellulitis, abscess, gangrene or sepsis**.",
          "Absent pulses or rest pain needs **urgent vascular referral**.",
          "Hot swollen numb foot without ulcer is **acute Charcot** until proved otherwise.",
        ] },
        { title: "Referral and follow-up", points: [
          "First review at **2-4 weeks**, then every 4-8 weeks if it recurs.",
          "**IWGDF 2023 recall**: risk 1 every 6-12, risk 2 every 3-6, risk 3 every 1-3 months.",
          "Annual foot check belongs in the **NP-NCD** diabetes visit.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs and local treatment",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Salicylic acid 40% plaster", "Cut to size, on the corn", "Change every 24-48 h until flat", "Burn; never in neuropathy, ischaemia or webs"],
            ["Urea 20-40% cream", "Topical once or twice daily", "2-4 weeks, then 10-25%", "Stings on fissures"],
            ["Emollient or petrolatum", "Daily after washing, not in webs", "Long term", "Slip risk"],
            ["Topical terbinafine 1%", "Once or twice daily", "1-4 weeks", "Only if KOH positive or typical tinea"],
            ["Topical clindamycin 1%", "Twice daily", "2-4 weeks", "For pitted keratolysis only"],
          ],
        },
        {
          heading: "Corn, callus or wart",
          columns: ["Feature", "Corn", "Callus", "Plantar wart"],
          rows: [
            ["Skin lines", "Lost over core", "Continue", "Interrupted"],
            ["Pain", "Direct pressure", "Mild", "Sideways squeeze"],
            ["Paring", "Clear core", "Even keratin", "Black dots, bleeding"],
            ["Cause", "Point pressure", "Friction", "HPV"],
          ],
        },
        {
          heading: "IWGDF risk and recall",
          columns: ["Risk", "Finding", "Recall"],
          rows: [
            ["0", "No neuropathy, no PAD", "Yearly"],
            ["1", "Neuropathy or PAD", "6-12 months"],
            ["2", "Two of neuropathy, PAD, deformity", "3-6 months"],
            ["3", "Neuropathy or PAD plus past ulcer, amputation or ESRD", "1-3 months"],
          ],
        },
      ],
      remember: [
        "**Press for a corn, pinch for a wart.**",
        "**Core, even, dots**: corn, callus, wart after paring.",
        "**Treat the shoe, not only the skin.**",
        "**Soft corn = fourth web**; do a KOH before giving an antifungal.",
        "**No corn caps in diabetes or poor circulation.**",
        "**Pare before you grade** an ulcer under callus.",
        "Trial fact: plaster cleared **34%** of corns at 3 months, scalpel 21%.",
      ],
    },
  },
};

export default revision;
