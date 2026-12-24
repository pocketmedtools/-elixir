import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-excision-skin-lesions": {
    checked: "2026-10",
    updated: [
      "EADO BCC guideline update 2023: easy-to-treat vs difficult-to-treat BCC; surgery first line, margin-controlled surgery for high-risk facial BCC.",
      "EADO cSCC guideline update 2023: about 5 mm margin for low-risk cSCC, wider or margin-controlled for high-risk; cemiplimab for advanced disease.",
      "EADO/EORTC melanoma update 2024: 1 cm margin up to 2 mm Breslow, 2 cm over 2 mm.",
      "NCCN Melanoma 2025: Breslow-based margins; SLNB discussed from 0.8 mm or ulceration; neoadjuvant pembrolizumab for resectable stage III (SWOG S1801, 2023).",
      "NICE NG14 (updated 2022): SLNB for Breslow over 1 mm, considered for T1b; stage-based follow-up.",
      "CHEST 2022 perioperative antithrombotic guideline: continue warfarin and aspirin for minor dermatological procedures.",
    ],
    master: {
      heading: "Excision of skin lesions - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Full-thickness removal to fat with a margin of normal skin; treatment plus definitive excisional biopsy"],
        ["Burden", "GLOBOCAN 2022: about 1.2 million NMSC (excluding BCC), 3.3 lakh melanoma; India 1-2% of cancers, SCC and acral melanoma relatively common"],
        ["Risk factors", "UV, burn scars (Marjolin), kangri and dhoti cancer, arsenic, immunosuppression, xeroderma pigmentosum, albinism, many naevi"],
        ["Anatomy", "RSTL (Borges) and wrinkle lines; dermis holds sutures; danger zones: temporal facial nerve, spinal accessory, common peroneal"],
        ["Biopsy types", "Punch 3-4 mm (rashes), shave (benign epidermal), incisional (ulcer edge, panniculitis), excisional (suspected melanoma)"],
        ["Ellipse", "Length 3 times width, 30-degree apices, along RSTL; along limb axis for suspected melanoma"],
        ["Margins", "Benign 1-2 mm; suspected melanoma 2 mm; low-risk BCC 4 mm; cSCC 4/6/10 mm; melanoma WLE by Breslow 0.5-1, 1, 1-2, 2 cm"],
        ["Technique", "Consent, mark, lignocaine with adrenaline max 7 mg/kg, No. 15 blade, no crush, haemostasis, undermine, buried dermal plus skin sutures"],
        ["Specimen", "Long suture superior, short lateral; formalin 10-20 times volume; Michel's for DIF; saline for culture; full request form"],
        ["Report", "Margins in mm; Breslow, ulceration, mitoses; involved BCC/SCC margin needs re-excision or Mohs"],
        ["Special groups", "Continue aspirin and warfarin; pregnancy defer elective; keloid-prone add triamcinolone; pacemaker bipolar cautery"],
        ["Complications", "Haematoma, infection 1-2%, dehiscence, keloid, pigmentation, nerve injury, incomplete excision, shaved melanoma"],
        ["Follow-up", "Sutures out face 5, trunk 10-14, back and leg 14 days; read every report; melanoma and SCC by stage"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From a skin lesion to the right biopsy",
        caption: "Choose the biopsy by what you suspect",
        steps: [
          { label: "History, whole-skin exam, nodes, dermoscopy", detail: "ABCDE, Glasgow 7-point (3 or more refer), ugly duckling, CUBED for acral", tone: "neutral" },
          { label: "Suspected melanoma?", detail: "Excisional biopsy, 2 mm margin plus fat; never shave", tone: "decision" },
          { label: "Suspected BCC or SCC?", detail: "Excision with 4 mm (BCC) or 4-6 mm (SCC), or punch/incisional to confirm", tone: "decision" },
          { label: "Ulcer or large lesion?", detail: "Incisional wedge from the edge including normal skin", tone: "neutral" },
          { label: "Inflammatory rash or blister?", detail: "Punch 3-4 mm; perilesional DIF in Michel's medium", tone: "neutral" },
          { label: "Benign raised epidermal lesion", detail: "Shave or curette - still send for histology", tone: "good" },
          { label: "Deep, over 5 cm, midline or pulsatile", detail: "Image and refer; do not excise in clinic", tone: "warn" },
        ],
      },
      {
        kind: "flow",
        heading: "Elliptical excision step by step",
        steps: [
          { label: "Consent, mark lesion and margin, plan along RSTL", detail: "Ellipse 3:1, apices 30 degrees", tone: "neutral" },
          { label: "Prepare and infiltrate", detail: "Chlorhexidine-alcohol; 1% lignocaine with adrenaline max 7 mg/kg; wait 7-10 min", tone: "neutral" },
          { label: "Incise full thickness with No. 15 blade", detail: "Perpendicular to skin; lift by apex with skin hook, no crush", tone: "neutral" },
          { label: "Orient and fix the specimen", detail: "Long suture superior, short lateral; formalin 10-20 times volume", tone: "decision" },
          { label: "Haemostasis and undermining", detail: "Pressure or bipolar cautery; correct plane for site", tone: "neutral" },
          { label: "Layered closure, correct dog ears", detail: "Buried absorbable dermal sutures, then 5-0 face, 3-0/4-0 trunk", tone: "neutral" },
          { label: "Aftercare and report", detail: "Dry 24-48 h; sutures out 5-14 days; read and act on histology", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Excision margins by diagnosis",
        columns: ["Lesion", "Margin", "Next step"],
        rows: [
          ["Benign lesion", "1-2 mm", "Histology, reassure"],
          ["Suspected melanoma (diagnostic)", "2 mm plus fat", "Wide excision by Breslow"],
          ["Melanoma in situ", "0.5-1 cm", "Follow-up"],
          ["Melanoma up to 1 mm", "1 cm", "SLNB considered if T1b"],
          ["Melanoma 1.01-2 mm", "1-2 cm", "SLNB offered"],
          ["Melanoma over 2 mm", "2 cm", "SLNB, oncology review"],
          ["Low-risk BCC", "4 mm", "Self-examination, discharge"],
          ["cSCC low / high / very high", "4 / 6 / 10 mm", "Node checks 3-6 monthly for 2 years"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Excision** removes a lesion full thickness to fat with a margin of normal skin.",
            "It is both treatment and the definitive **excisional biopsy**.",
            "In India skin cancer is only **1-2%** of cancers; SCC and **acral melanoma** are relatively common.",
            "**Every excised specimen** goes for histopathology, and every report is read and acted on.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**UV exposure** drives BCC, cSCC and melanoma in fair skin.",
            "**Marjolin's ulcer**: SCC in burn scars and chronic ulcers; also kangri and dhoti cancer.",
            "**Arsenic** in groundwater causes Bowen's disease, BCC and SCC in West Bengal and Bihar.",
            "**Immunosuppression**, xeroderma pigmentosum, albinism and many naevi raise risk.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Punch** 3-4 mm for rashes; **shave** for benign raised lesions only.",
            "**Incisional** wedge for ulcer edges and panniculitis; **excisional** for suspected melanoma.",
            "**Margins**: benign 1-2 mm, suspected melanoma 2 mm, low-risk BCC 4 mm, cSCC 4/6/10 mm.",
            "**Melanoma WLE**: in situ 0.5-1 cm, up to 1 mm 1 cm, 1-2 mm 1-2 cm, over 2 mm 2 cm.",
            "**High-risk BCC**: H-zone, 2 cm or more, morphoeic, recurrent, perineural; go for Mohs.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about **change**, bleeding, non-healing over 4-6 weeks, sun, scars and immunosuppression.",
            "Ask about **anticoagulants**, keloids, diabetes, pacemaker and local anaesthetic allergy.",
            "**ABCDE**: evolution is the most sensitive melanoma feature.",
            "**Glasgow 7-point**: major features score 2, minor score 1; 3 or more means urgent referral.",
            "**Hutchinson's sign** in a nail band suggests subungual melanoma.",
            "**BCC** has a pearly rolled edge; **SCC** an everted edge with keratin crust.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**10% neutral buffered formalin**, at 10-20 times specimen volume, for routine histology.",
            "**Michel's medium** for immunofluorescence; **sterile saline** for TB or fungal culture.",
            "Orient: **long suture superior, short suture lateral**.",
            "Melanoma report: **Breslow thickness**, ulceration, mitoses, microsatellites, margins in mm.",
            "IHC: **SOX10, Melan-A, HMB-45** for melanocytic lesions; **BerEP4** for BCC.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Ellipse **3:1 with 30-degree apices**, long axis along relaxed skin tension lines.",
            "Suspected melanoma on a limb: orient **along the limb axis**.",
            "Lignocaine max **3 mg/kg plain** (US label 4.5), **7 mg/kg with adrenaline**; wait 7-10 minutes.",
            "**No. 15 blade**, perpendicular incision to fat; lift with a skin hook, never crush.",
            "**Buried dermal** absorbable sutures, then nylon: 5-0/6-0 face, 3-0/4-0 trunk.",
            "Sutures out: **face 5**, scalp 7-10, trunk 10-14, **back and leg 14 days**.",
            "**No routine antibiotics** for clean excisions; petrolatum dressing is enough.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Theatre** for flaps, grafts, free-margin facial sites and sentinel node biopsy.",
            "**SLNB** for Breslow over 1 mm; considered for T1b melanoma.",
            "**LAST**: stop injecting, control seizures, give 20% lipid emulsion 1.5 mL/kg.",
            "**Expanding haematoma**: open the wound, evacuate clot, control the bleeder.",
            "**Vasovagal syncope** is the commonest office emergency; operate lying down.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Continue aspirin and warfarin** for skin surgery; DOACs usually continued (CHEST 2022).",
            "**Pregnancy**: defer elective excision, but never delay a suspected melanoma.",
            "**Keloid-prone**: avoid elective sternal and deltoid excision; add intralesional triamcinolone.",
            "**Pacemaker**: bipolar or battery cautery in short bursts.",
            "**Elderly lower leg**: low tension, adhesive strips, longer suture time.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Haematoma** in the first 24-48 hours; infection about 1-2%.",
            "**Keloid**, stretched scar and hyperpigmentation are common in Indian skin.",
            "**Nerve injury**: temporal facial branch, spinal accessory, common peroneal.",
            "**Shaving a melanoma** loses Breslow thickness and misdirects treatment.",
            "**Red flags**: changing pigmented lesion, nodes, scar ulcer change, deep lump over 5 cm.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Urgent 2-week referral** for suspected melanoma and cSCC.",
            "Keep a **specimen log** and chase every report.",
            "**cSCC** high-risk: review every 3-6 months for 2 years with node checks.",
            "**BCC**: about 40% develop another within 3 years; teach self-examination.",
            "**Melanoma IA**: 2-4 visits in year one, then self-examination (NICE 2022).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around skin excision",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1% plain", "Infiltration, max 3 mg/kg (max 200 mg)", "30-60 min", "LAST; US label 4.5 mg/kg (300 mg)"],
            ["Lignocaine 1% with adrenaline", "Infiltration, max 7 mg/kg (max 500 mg)", "2-3 h; wait 7-10 min", "Caution uncontrolled hypertension; safe in healthy digits"],
            ["Bupivacaine 0.25-0.5%", "Infiltration, max 2 mg/kg (max 150 mg)", "4-8 h", "Cardiotoxic; never IV"],
            ["EMLA cream", "Thick layer under occlusion", "Apply 60-120 min before", "Methaemoglobinaemia in infants"],
            ["Paracetamol", "1 g oral 6-hourly, max 4 g/day", "1-3 days", "Liver toxicity in overdose"],
            ["Cephalexin (infection only)", "500 mg oral 6-hourly", "5 days", "Diarrhoea; penicillin allergy caution"],
            ["Triamcinolone (keloid)", "10-40 mg/mL intralesional", "Every 4-6 weeks", "Atrophy, hypopigmentation"],
          ],
        },
        {
          heading: "Biopsy types compared",
          columns: ["Type", "Depth", "Use", "Avoid"],
          rows: [
            ["Punch 3-4 mm", "To fat", "Rashes, DIF, small lesions", "Panniculitis, pigmented lesion of doubt"],
            ["Shave", "Upper dermis", "Seborrhoeic keratosis, skin tag", "Suspected melanoma"],
            ["Incisional", "Full thickness, part", "Ulcer edge, large lesion, panniculitis", "Small excisable lesion"],
            ["Excisional", "Whole lesion to fat", "Suspected melanoma, small tumours", "Free-margin facial sites in clinic"],
          ],
        },
        {
          heading: "Differential of a lesion for excision",
          columns: ["Lesion", "Clue", "Sampling"],
          rows: [
            ["Melanoma", "ABCDE, evolution, Hutchinson's sign", "Excisional biopsy 2 mm"],
            ["BCC", "Pearly rolled edge, telangiectasia", "Excision 4 mm or punch"],
            ["SCC", "Everted edge, keratin crust, scar origin", "Excision or edge biopsy"],
            ["Keratoacanthoma", "Dome with keratin plug, rapid growth", "Complete excision"],
            ["Pyogenic granuloma", "Bleeding nodule, collarette", "Shave and curette, histology"],
            ["Seborrhoeic keratosis", "Stuck-on, waxy, milia-like cysts", "Shave if doubt"],
          ],
        },
      ],
      remember: [
        "**3:1 and 30 degrees** - the ellipse without dog ears.",
        "**Long superior, short lateral** - orientation sutures.",
        "**Never shave a suspected melanoma** - 2 mm excision first, wide excision after Breslow.",
        "**0.5-1, 1, 1-2, 2 cm** - melanoma margins for in situ, up to 1 mm, 1-2 mm, over 2 mm.",
        "**BCC 4 mm; cSCC 4/6/10 mm**.",
        "**Formalin kills DIF and culture** - Michel's medium and saline instead.",
        "**Biopsy the ulcer edge**, never the central slough.",
        "**CUBED** for acral melanoma: Colour, Uncertain, Bleeding, Enlargement, Delay in healing.",
      ],
    },
  },
};

export default revision;
