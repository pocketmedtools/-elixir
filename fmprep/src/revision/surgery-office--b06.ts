import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-ingrown-toenail": {
    checked: "2026-10",
    updated: [
      "IWGDF 2023 guidelines: pulse and monofilament check before nail surgery in diabetics; toe pressure under 30 mmHg or TcPO2 under 25 mmHg prompts vascular referral.",
      "IWGDF/IDSA 2023 infection classification (with O suffix for osteomyelitis) used to grade infected toes.",
      "ADA Standards of Care 2026: annual comprehensive foot examination and nail-care education for all with diabetes.",
      "WHO AWaRe 2022 and Cochrane 2012: no routine antibiotics; cephalexin or cloxacillin only for cellulitis.",
      "Adrenaline with lignocaine accepted as safe in healthy digits (WALANT evidence); still avoided in PAD.",
    ],
    master: {
      heading: "Master revision table - ingrown toenail",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Onychocryptosis**: nail edge or spicule pierces the lateral fold of the **hallux**, causing inflammation, infection and granulation."],
        ["Epidemiology", "Commonest in **15-40 year old males**; second peak in elderly; no Indian national survey; **ICMR-INDIAB 2023 diabetes 11.4%** makes it a diabetic-foot risk."],
        ["Causes", "**Faulty nail cutting** (commonest), tight shoes, hyperhidrosis, trauma, wide nail, pincer nail, hallux valgus, isotretinoin, EGFR inhibitors."],
        ["Anatomy and why it recurs", "Germinal matrix under proximal fold has **lateral horns**; any horn left behind regrows a spicule; whole-nail avulsion alone recurs **over 60%**."],
        ["Classification", "**Heifetz**: 1 inflammation, 2 infection, 3 granulation and fold hypertrophy; **Mozena** IIa/IIb at 3 mm fold; Martinez-Nova stage IV."],
        ["Clinical", "Pain with shoes, swelling, discharge, granulation; check **pulses, ABI, monofilament**, look for exostosis, pigment, Hutchinson sign."],
        ["Differentials", "Paronychia, **subungual exostosis (X-ray)**, pincer nail, glomus tumour, **amelanotic melanoma**, osteomyelitis, gout."],
        ["Investigations", "Usually none; glucose or **HbA1c 6.5%** cut-off; ABI **under 0.9**; X-ray for exostosis or osteomyelitis; biopsy persistent granulation."],
        ["Conservative (stage 1)", "Soaks 2-3 times daily, **cotton or floss packing**, gutter splint, taping, bracing, silver nitrate or topical steroid for granulation."],
        ["Antibiotics", "Not routine (**Cochrane 2012**); cellulitis: **cephalexin or cloxacillin 500 mg QID 5 days**; clindamycin 300 mg TDS if penicillin allergic."],
        ["Phenol matricectomy (stage 2-3)", "Digital block **plain lignocaine 2-3 mL each side**, tourniquet, avulse **2-4 mm strip**, dry field, **88% phenol 3 x 30 s**, irrigate, release, check refill."],
        ["Wedge resection", "**Winograd**: excise nail, bed, matrix horn and fold, suture; **Zadik**: total matrix excision; use when phenol unavailable or contraindicated."],
        ["Special groups", "Diabetes: perfusion first; **PAD: no phenol, tourniquet or adrenaline**; pregnancy: defer phenol; infants: conservative."],
        ["Complications and follow-up", "Recurrence (**about 5%** with phenol), drainage 2-6 weeks, burn, gangrene; review at 48 h, 2 weeks and 3-6 months; counsel straight-across cutting."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Painful great-toe nail fold - OPD work-up",
        steps: [
          { label: "Embedded nail edge or spicule in the fold?", detail: "No spicule - think paronychia, exostosis, tumour", tone: "decision" },
          { label: "Red flags: sepsis, necrosis, ischaemia", detail: "Fever, crepitus, cold toe - admit or refer", tone: "warn" },
          { label: "Diabetic or risk factors?", detail: "Pulses, ABI under 0.9, monofilament, HbA1c", tone: "decision" },
          { label: "Nodule lifting nail or recurrence?", detail: "X-ray toe for subungual exostosis or osteomyelitis" },
          { label: "Pigment or persistent granulation?", detail: "Biopsy - exclude amelanotic melanoma, SCC", tone: "warn" },
          { label: "Grade by Heifetz and treat by stage", detail: "1 conservative; 2-3 avulsion with phenol", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Ingrown toenail - treatment ladder",
        steps: [
          { label: "Nail-care education and roomy footwear", detail: "Cut straight across, level with toe tip" },
          { label: "Soaks, cotton or floss packing, gutter splint", detail: "Soaks 2-3 times daily; change packing every 1-3 days" },
          { label: "Treat granulation and cellulitis", detail: "Silver nitrate or clobetasol; cephalexin 500 mg QID 5 days only if cellulitis" },
          { label: "Partial avulsion with phenol matricectomy", detail: "88% phenol 3 x 30 s, dry bloodless field; recurrence about 5%", tone: "good" },
          { label: "Wedge resection (Winograd) if phenol unsuitable", detail: "PAD, allergy, no phenol; marked fold hypertrophy" },
          { label: "Zadik total matrix excision or surgical referral", detail: "Repeated failure, gross deformity", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Phenol matricectomy versus wedge resection",
        columns: ["Feature", "Partial avulsion + phenol", "Wedge resection (Winograd)"],
        rows: [
          ["Method", "Chemical ablation of matrix horn", "Sharp excision of nail, bed, horn and fold"],
          ["Sutures", "None", "Yes, out at 10-14 days"],
          ["Recurrence", "About 5% - lowest", "Higher"],
          ["Pain", "Less (phenol neurolysis)", "More"],
          ["Healing", "Drains 2-6 weeks", "Primary healing"],
          ["Avoid in", "PAD, often pregnancy", "Active spreading infection"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Onychocryptosis** is the nail edge or a spicule piercing the lateral nail fold, usually of the **great toe**.",
            "Peak in **15-40 year old males**; a second peak in the elderly with thick or curved nails.",
            "Lateral fold is involved more often than the medial fold.",
            "No Indian national survey; **ICMR-INDIAB 2023** diabetes prevalence 11.4% raises the stakes.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Faulty nail cutting** - corners rounded or cut too short - is the commonest cause.",
            "Tight pointed shoes, **hyperhidrosis**, trauma and nail picking add to it.",
            "Wide nail, hypertrophic fold, **pincer nail** and hallux valgus are anatomical causes.",
            "Drugs: **isotretinoin** and **EGFR inhibitors** cause periungual granulation.",
            "Infants have **congenital malalignment**, which usually corrects with growth.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Spicule pierces the fold, causing **foreign-body inflammation**, then infection, then granulation.",
            "The **lateral horns** of the germinal matrix regrow a spicule unless destroyed or excised.",
            "**Phenol** coagulates protein and destroys matrix; it also numbs nerves, so pain is less.",
            "Blood **inactivates phenol**, so the field must be dry and bloodless.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Heifetz stage 1**: erythema, oedema and pain only.",
            "**Heifetz stage 2**: infection with seropurulent discharge.",
            "**Heifetz stage 3**: granulation tissue and lateral fold hypertrophy.",
            "**Mozena** splits stage 2 into IIa (fold under 3 mm) and IIb (over 3 mm).",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "**Pain** worse with shoes and pressure, swelling, discharge and a bleeding red lump.",
            "Ask about nail cutting, footwear, previous avulsion, **diabetes, PAD** and anticoagulants.",
            "Check **dorsalis pedis and posterior tibial pulses** and monofilament in every diabetic.",
            "Look for **Hutchinson sign** or a pigment band, which suggests subungual melanoma.",
            "A hard nodule lifting the nail suggests **subungual exostosis**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; most healthy patients need no tests.",
            "Glucose or **HbA1c** (6.5% or more is diabetes) in adults with risk factors.",
            "**ABI under 0.9** means PAD; toe pressure under 30 mmHg needs vascular referral.",
            "**X-ray toe** for exostosis or osteomyelitis; biopsy granulation that does not settle.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stage 1**: warm soaks 2-3 times daily, cotton or floss packing, gutter splint, taping.",
            "Teach to cut nails **straight across**, level with the tip of the toe.",
            "Shrink granulation with **silver nitrate** or a short course of clobetasol.",
            "**No routine antibiotics**; give cephalexin or cloxacillin only for spreading cellulitis.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Stage 2-3 and recurrence**: partial nail avulsion with **phenol matricectomy**.",
            "Digital block with **plain lignocaine 2-3 mL each side**; keep under 3 mg/kg.",
            "Tourniquet on, remove a **2-4 mm strip**, apply **88% phenol 3 x 30 seconds**.",
            "Irrigate, **release tourniquet**, confirm capillary refill, paraffin gauze dressing.",
            "**Winograd wedge resection** if phenol is unavailable or contraindicated; **Zadik** for severe recurrence.",
            "Whole-nail avulsion alone recurs in **over 60%**; do not use it as definitive treatment.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Diabetes**: phenol is allowed if perfusion and sugar control are good.",
            "**PAD**: avoid phenol, tourniquet and adrenaline; refer for vascular assessment.",
            "**Pregnancy**: lignocaine is safe; defer phenol until after delivery.",
            "**Infants**: treat conservatively; most resolve by 2-3 years.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Recurrence** about 5% after phenol; drainage for 2-6 weeks is expected.",
            "Phenol skin burn, periostitis and **gangrene** from a forgotten tourniquet.",
            "Admit for sepsis, necrotising signs, **IWGDF/IDSA grade 3-4** diabetic infection or ischaemia.",
            "Review at **48 hours, 2 weeks and 3-6 months**; annual foot exam in diabetics.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in ingrown toenail",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1-2% plain", "2-3 mL each side of toe base; max 3 mg/kg", "Single dose", "LAST; avoid adrenaline in PAD"],
            ["Phenol 88%", "Applicator to lateral matrix horn", "3 x 30 seconds", "Skin burn, prolonged drainage; avoid in PAD"],
            ["Sodium hydroxide 10%", "Applicator, then 5% acetic acid wash", "About 1 minute", "Caustic burn"],
            ["Cephalexin", "500 mg oral QID", "5 days, cellulitis only", "GI upset, rash"],
            ["Cloxacillin", "500 mg oral QID, empty stomach", "5 days", "Penicillin allergy"],
            ["Clindamycin", "300 mg oral TDS", "5 days", "Diarrhoea, C. difficile"],
          ],
        },
        {
          heading: "Heifetz staging and treatment",
          columns: ["Stage", "Features", "Treatment"],
          rows: [
            ["1 - inflammation", "Erythema, oedema, pain", "Conservative care"],
            ["2 - infection", "Seropurulent discharge", "Partial avulsion with phenol"],
            ["3 - chronic", "Granulation, fold hypertrophy", "Avulsion with phenol plus debridement or wedge"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Acute paronychia", "No spicule, after trauma", "Clinical"],
            ["Subungual exostosis", "Hard nodule lifting nail, teenager", "X-ray"],
            ["Pincer nail", "Both edges curved in", "Clinical"],
            ["Glomus tumour", "Point tenderness, cold pain", "Love pin test, MRI"],
            ["Amelanotic melanoma", "Persistent granulation, Hutchinson sign", "Biopsy"],
          ],
        },
      ],
      remember: [
        "**Heifetz 1-2-3**: inflamed, infected, granulation.",
        "**Cut straight, leave it level** - nails straight across, not shorter than the toe tip.",
        "Recurrence: **avulsion alone over 60%, phenol about 5%**.",
        "**Dry field for phenol** - blood inactivates it.",
        "**Feel the pulses before you phenol**.",
        "**Winograd** = wedge with matrix horn; **Zadik** = total matrix excision.",
        "Granulation that will not settle is **melanoma until biopsy says otherwise**.",
      ],
    },
  },
};

export default revision;
