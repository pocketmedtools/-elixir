import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"dermatology-tinea-capitis-onychomycosis": {
    checked: "2026-12",
    updated: [
      "BAD fungal nail guideline 2026: terbinafine stays first line in adults without liver disease; itraconazole second.",
      "Tinea capitis algorithm, December 2024: weight-banded terbinafine for 4 weeks after itraconazole solution was withdrawn.",
    ],
    master: { heading: "Tinea capitis and onychomycosis in one table", columns: ["Heading", "What to write"], rows: [
      ["Definition", "Dermatophyte infection of scalp hair (children) and fungal infection of nail unit (adults)"],
      ["Organisms", "T. violaceum commonest in most Indian scalp series; M. canis from pets; T. rubrum in nails"],
      ["Mechanism", "Fungus lives inside keratin, so creams fail; kerion is a T-cell reaction"],
      ["Scalp types", "Grey patch, black dot, diffuse scaly; kerion and favus"],
      ["Nail types", "Distal lateral subungual, white superficial, proximal (HIV), endonyx, total"],
      ["Key signs", "Scale, broken hairs, neck nodes; nail debris and yellow spikes"],
      ["Tests", "KOH, culture, Wood's lamp, PAS clipping; ALT and AST before terbinafine"],
      ["Scalp treatment", "Terbinafine by weight 4 weeks, or griseofulvin 20-25 mg/kg/day 6-8 weeks, plus shampoo"],
      ["Kerion", "No incision; oral antifungal 6-8 weeks"],
      ["Nail treatment", "Terbinafine 250 mg daily, 6 weeks fingers, 12 weeks toes"],
      ["Contacts", "Examine the household, shampoo, clean combs, treat pets"],
      ["Follow-up", "Scalp at 4 weeks, aim for negative mycology; nails at 3-6 months"],
      ["Mistakes", "Cutting a kerion; treating an untested nail; stopping drug for an id reaction"],
    ] },
    flows: [
      { kind: "flow", heading: "Scaly bald patch in a child", steps: [
        { label: "Look for scale, broken hairs, black dots, nodes", detail: "Dermoscopy: comma and corkscrew hairs" },
        { label: "Pluck broken hairs and scrape scale", detail: "KOH 10-20% and culture; Wood's lamp" },
        { label: "Boggy, tender mass?", detail: "Yes: kerion. Treat now, do not incise", tone: "decision" },
        { label: "Trichophyton likely or proven", detail: "Terbinafine by weight for 4 weeks", tone: "good" },
        { label: "Microsporum likely or proven", detail: "Griseofulvin 20-25 mg/kg/day for 6-8 weeks", tone: "good" },
        { label: "Shampoo, contacts, review at 4 weeks", detail: "Continue until mycology is negative" },
      ] },
      { kind: "ladder", heading: "Onychomycosis treatment ladder", steps: [
        { label: "Confirm fungus", detail: "KOH, culture or PAS; ALT and AST", tone: "decision" },
        { label: "Limited or superficial disease", detail: "Amorolfine 5% weekly for 6-12 months; file the nail" },
        { label: "Matrix or several nails", detail: "Terbinafine 250 mg daily, 6 weeks fingers, 12 weeks toes", tone: "good" },
        { label: "Terbinafine unsuitable", detail: "Itraconazole 200 mg twice daily, 1 week a month" },
        { label: "Failure", detail: "Recheck diagnosis, adherence, resistance; refer", tone: "warn" },
      ] },
      { kind: "compare", heading: "Endothrix and ectothrix", columns: ["Feature", "Endothrix", "Ectothrix"], rows: [
        ["Spores", "Inside the shaft", "Around the shaft"],
        ["Break point", "At skin level: black dots", "Above the skin: grey stubs"],
        ["Wood's lamp", "Negative", "Often green (Microsporum)"],
        ["Fungus", "T. violaceum, T. tonsurans", "M. canis, M. audouinii"],
        ["Best drug", "Terbinafine", "Griseofulvin"],
      ] },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Tinea capitis** is dermatophyte infection of the scalp hair, mainly in children before puberty.", "**Onychomycosis** is fungal infection of any part of the nail unit, mainly in adults.", "Only about **half of dystrophic nails** are fungal.", "Indian scalp prevalence varies from **0.5% to 10%**."] },
        { title: "Causes and risk factors", points: ["***T. violaceum*** is the commonest scalp fungus in most Indian series.", "***M. canis*** comes from cats and dogs and causes more inflammation.", "Shared combs, caps, bedding and hostels spread it.", "Nail risks: **foot tinea**, diabetes, trauma, age and poor circulation."] },
        { title: "Pathophysiology", points: ["Fungus grows **down the hair shaft**, so creams cannot reach it.", "**Endothrix** gives black dots; **ectothrix** gives grey broken stubs.", "**Kerion** is a T-cell reaction, not an abscess.", "**Id reaction** is an immune rash that may follow the first tablets."] },
        { title: "Clinical features", points: ["Child with **scale, broken hairs and neck nodes** has tinea until KOH is negative.", "**Kerion**: tender, boggy, pustular mass with loose hairs.", "**Favus**: yellow cup-shaped crusts, mousy smell, scarring.", "**Fungal nail**: yellow debris, lifted plate, scaly soles.", "**Proximal white nail**: test for HIV."] },
        { title: "Differential diagnosis", points: ["**Alopecia areata**: smooth skin, exclamation-mark hairs.", "**Trichotillomania**: odd shape and uneven hair length.", "**Psoriatic nail**: pits and oil drop.", "**Single dark or destroyed nail**: exclude melanoma."] },
        { title: "Investigations", points: ["Take **broken hairs**, not long healthy ones, for KOH.", "Take **proximal subungual debris** from nails, using 20-40% KOH.", "**Culture** takes 2-4 weeks and names the species.", "**PAS on a clipping** helps when KOH is negative.", "Check **ALT and AST** before terbinafine."] },
        { title: "Treatment - first line", points: ["**Terbinafine for *Trichophyton***: weight-banded dose for 4 weeks.", "**Griseofulvin for *Microsporum***: 20-25 mg/kg/day with fatty food for 6-8 weeks.", "Add **ketoconazole 2% shampoo** 2-3 times weekly.", "**Nails**: terbinafine 250 mg daily, 6 weeks for fingers and 12 for toes.", "**Kerion**: oral antifungal for 6-8 weeks and never incise."] },
        { title: "Special groups", points: ["**Pregnancy**: no griseofulvin; delay nail tablets.", "**Liver disease**: avoid terbinafine; use lacquer.", "**Heart failure**: avoid itraconazole.", "**CKD**: avoid terbinafine if creatinine clearance is below 50 mL/min.", "Men should not father a child for **6 months** after griseofulvin."] },
        { title: "Complications and red flags", points: ["**Scarring alopecia** follows kerion, favus and late treatment.", "**Jaundice or dark urine** on tablets: stop and test the liver.", "**Fever and sore throat** on terbinafine: check neutrophils.", "**Toxic child** or spreading cellulitis: admit."] },
        { title: "Referral and follow-up", points: ["Review the scalp at **4 weeks** and aim for negative mycology.", "Examine **all household children** and clean combs and pillows.", "School is allowed once treatment has started.", "Toenails look normal only after **12-18 months**."] },
      ],
      tables: [
        { heading: "Drugs", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
          ["Terbinafine (child scalp)", "Oral daily: 10-20 kg 62.5 mg; 21-40 kg 125 mg; over 40 kg 250 mg", "4 weeks", "Taste loss, rash, liver injury"],
          ["Terbinafine (nail)", "250 mg oral daily", "6 weeks fingers, 12 weeks toes", "Baseline ALT/AST"],
          ["Griseofulvin", "20-25 mg/kg/day oral with fat", "6-8 weeks", "Pregnancy, porphyria, lupus"],
          ["Itraconazole pulse", "200 mg oral twice daily, 1 week a month", "2 pulses fingers, 3 toes", "Heart failure, interactions"],
          ["Amorolfine 5%", "Lacquer once weekly", "6-12 months", "Local burning"],
        ] },
        { heading: "Types of tinea capitis", columns: ["Type", "Fungus", "Clue"], rows: [
          ["Grey patch", "Microsporum", "Scaly round patch, green glow"],
          ["Black dot", "T. violaceum, T. tonsurans", "Hair broken at skin level"],
          ["Kerion", "Often animal fungi", "Boggy painful mass"],
          ["Favus", "T. schoenleinii", "Yellow scutula, scarring"],
        ] },
        { heading: "Thick nail: what is it?", columns: ["Cause", "Clue", "Test"], rows: [
          ["Fungus", "Debris, spikes, scaly soles", "KOH, PAS"],
          ["Psoriasis", "Pits, oil drop, plaques", "KOH negative"],
          ["Trauma", "Great toes, tight shoes", "History"],
          ["Lichen planus", "Thinning, pterygium", "Matrix biopsy"],
          ["Melanoma", "One dark or destroyed nail", "Urgent biopsy"],
        ] },
      ],
      remember: ["Kerion: tablets, not a scalpel.", "T for T: Terbinafine for Trichophyton.", "Griseofulvin goes with ghee.", "Six for fingers, twelve for toes.", "Black dots do not glow.", "No KOH, no 12-week course.", "Id reaction: continue the antifungal."],
    },
  },
};

export default revision;
