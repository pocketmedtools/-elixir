import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-vitamin-a-deficiency": {
    checked: "2026-10",
    updated: [
      "WHO wasting guideline 2023: no routine high-dose vitamin A in SAM on WHO-standard therapeutic feeds unless eye signs or measles.",
      "Cochrane 2022 (Imdad): about 12% lower all-cause mortality with supplementation at 6-59 months.",
      "ICMR-NIN Dietary Guidelines for Indians 2024: dietary diversity as the sustainable vitamin A source.",
      "AAP Red Book 2024 and 2025 measles outbreak advice: vitamin A for every child with measles, not a substitute for vaccine.",
      "CNNS 2016-18 burden figures used; Indian 9-dose universal schedule unchanged as of 2026.",
    ],
    master: {
      heading: "Vitamin A deficiency and xerophthalmia - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Serum retinol **below 0.70 micromol/L (20 microgram/dL)**; severe below 0.35 (10 microgram/dL); xerophthalmia = all ocular signs"],
        ["Burden", "Leading cause of preventable child blindness; **CNNS 2016-18**: VAD 18% (1-4 y), 22% (5-9 y), 16% adolescents; NFHS-5 coverage about 71%"],
        ["Causes", "Poor diet, early weaning, **PEM (low RBP)**, zinc deficiency, **measles**, diarrhoea, worms, malabsorption, liver disease"],
        ["Pathophysiology", "Rhodopsin regeneration fails (**night blindness**); retinoic acid loss causes **keratinising metaplasia**, goblet cell loss; immunity impaired"],
        ["WHO classification", "**XN, X1A, X1B, X2, X3A (under 1/3), X3B (1/3 or more), XS, XF**"],
        ["Public health criteria", "XN over 1%, **X1B over 0.5%**, X2+X3 over 0.01%, XS over 0.05%, retinol below 0.35 micromol/L over 5%"],
        ["Clinical features", "Night blindness, dry wrinkled conjunctiva, **foamy temporal Bitot's spots**, hazy cornea, painless bilateral melting, phrynoderma"],
        ["Differential", "Retinitis pigmentosa, pinguecula/pterygium, infective keratitis (painful, unilateral), exposure keratopathy"],
        ["Investigations", "Clinical diagnosis - treat first; serum retinol with CRP/AGP, RBP, **relative dose response (rise 20% or more)**"],
        ["Treatment", "**Day 1, 2, 14**: under 6 m 50 000 IU, 6-11 m 1 lakh IU, 12 m+ 2 lakh IU oral; IM water-miscible half dose if vomiting"],
        ["Women", "XN/X1B: **10 000 IU daily or 25 000 IU weekly for 4 weeks**; corneal lesions: full 2 lakh schedule"],
        ["Measles and SAM", "Measles: day 1 and 2, third at 2-4 weeks if eye signs; SAM on F-75/F-100/RUTF: no routine dose unless eye signs (WHO)"],
        ["Prevention", "India **9 doses, 17 lakh IU**: 1 lakh at 9 m (MR-1), 2 lakh 6-monthly 16 m-5 y; diet, fortified oil/milk, MR vaccine"],
        ["Complications", "Blindness, death from measles/diarrhoea; toxicity: bulging fontanelle, pseudotumour cerebri, teratogenicity"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with suspected vitamin A deficiency",
        caption: "Treat on clinical suspicion; never wait for a blood test.",
        steps: [
          { label: "Night blindness, eye dryness or Bitot's spots", detail: "Ask about measles, diarrhoea, diet, doses on MCP card" },
          { label: "Check nutrition and danger signs", detail: "Weight-for-height, MUAC, oedema, pneumonia, dehydration", tone: "decision" },
          { label: "Examine eyes gently with torch", detail: "No pressure on globe if cornea looks soft", tone: "warn" },
          { label: "Grade by WHO code", detail: "XN, X1B, X2, X3A, X3B, XS", tone: "decision" },
          { label: "Give first vitamin A dose now", detail: "Under 6 m 50 000 IU; 6-11 m 1 lakh; 12 m+ 2 lakh IU", tone: "good" },
          { label: "Cornea involved, SAM or measles: admit/refer", detail: "Antibiotic ointment, shield, treat cause", tone: "warn" },
          { label: "Day 2 and day 14 doses, follow up", detail: "Diet counselling, record on MCP card", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Vitamin A schedules by situation",
        steps: [
          { label: "Prophylaxis (India)", detail: "1 lakh IU at 9 m, then 2 lakh IU 6-monthly to 5 years; 9 doses", tone: "neutral" },
          { label: "Measles, no eye signs", detail: "Age dose on day 1 and day 2", tone: "neutral" },
          { label: "Any xerophthalmia (XN to X3)", detail: "Age dose on day 1, day 2 and day 14", tone: "decision" },
          { label: "Vomiting or severe malabsorption", detail: "Water-miscible IM, half the oral dose; never IM oil", tone: "warn" },
          { label: "Keratomalacia", detail: "Immediate dose, antibiotic ointment, atropine if iritis, shield, admit", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Keratomalacia versus infective keratitis",
        columns: ["Feature", "Keratomalacia (VAD)", "Bacterial/fungal keratitis"],
        rows: [
          ["Laterality", "Bilateral", "Usually unilateral"],
          ["Pain and redness", "Little", "Marked"],
          ["Setting", "Malnourished child, measles, diarrhoea", "Trauma, contact lens, vegetative injury"],
          ["Conjunctiva", "Xerosis, Bitot's spots", "Congested, discharge"],
          ["Key treatment", "Vitamin A day 1, 2, 14 plus eye care", "Intensive topical antimicrobials"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**VAD** is serum retinol below **0.70 micromol/L**; severe below 0.35 micromol/L.",
            "**Xerophthalmia** means all eye signs of vitamin A deficiency.",
            "It is the leading cause of **preventable childhood blindness**.",
            "**CNNS 2016-18**: about 18% of children aged 1-4 years were deficient.",
            "Peak age is **6 months to 6 years**; pregnant women are the second risk group.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Poor diet**: few animal foods, greens or yellow fruits; little cooking fat.",
            "**Early weaning** removes breast milk, the infant's main vitamin A source.",
            "**PEM and zinc deficiency** lower retinol-binding protein, so stores cannot be released.",
            "**Measles**, diarrhoea, worms and malabsorption raise loss or block absorption.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Rods need retinal to remake **rhodopsin**, so night blindness comes first.",
            "**Retinoic acid** keeps mucus epithelium; lack causes keratinising squamous metaplasia.",
            "Goblet cell loss gives **xerosis**; foamy Bitot's spots contain Corynebacterium xerosis.",
            "Collagenases melt the cornea painlessly in **keratomalacia**.",
            "Weak mucosal and cellular **immunity** raises deaths from measles and diarrhoea.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**XN** night blindness; **X1A** conjunctival xerosis; **X1B** Bitot's spots.",
            "**X2** corneal xerosis; **X3A** ulcer under one third; **X3B** one third or more.",
            "**XS** corneal scar; **XF** xerophthalmic fundus.",
            "Community problem: **XN over 1%, X1B over 0.5%**, X2-X3 over 0.01%, XS over 0.05%.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Child **stumbles at dusk** or will not play after dark.",
            "Dry, wrinkled, lustreless conjunctiva; triangular **foamy temporal spots**.",
            "Hazy cornea, then painless **bilateral melting** in a malnourished child.",
            "Skin shows **phrynoderma**; child often has anaemia and growth faltering.",
            "Never press on the globe if the cornea looks soft.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Retinitis pigmentosa**: familial, progressive, bone-spicule fundus, no response to vitamin A.",
            "**Pinguecula or pterygium**: adult, sun exposure, not foamy.",
            "**Infective keratitis**: painful, red, unilateral, often after trauma.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; give vitamin A before any test.",
            "**Serum retinol** falls in infection, so read it with CRP and AGP.",
            "**Relative dose response** rise of 20% or more means low liver stores.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Give vitamin A on **day 1, day 2 and day 14** for every stage.",
            "Doses: **50 000 IU** under 6 months, **1 lakh** at 6-11 months, **2 lakh** from 12 months.",
            "Use the **1 lakh IU per mL** solution with the supplied spoon only.",
            "Women with XN or X1B: **10 000 IU daily** or 25 000 IU weekly for 4 weeks.",
            "Treat the cause: diarrhoea, pneumonia, worms, TB; counsel on green leafy vegetables.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit any **corneal lesion**, xerophthalmia with SAM, measles or danger signs.",
            "Vomiting: **water-miscible IM** at half dose; never inject oil.",
            "Eye: antibiotic ointment, **atropine** if iritis, shield without pressure.",
            "Measles: dose on day 1 and 2; **third dose** at 2-4 weeks if eye signs.",
            "SAM on WHO feeds without eye signs needs **no routine high dose**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "India gives **9 doses, 17 lakh IU** from 9 months to 5 years.",
            "**WHO 2023** wasting guideline kept the no-routine-dose rule for SAM on therapeutic feeds.",
            "**Cochrane 2022**: supplementation cuts child deaths by about 12%.",
            "Newborn and **postpartum** supplementation are not recommended (WHO 2011).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Vitamin A oil, under 6 months", "50 000 IU orally", "Day 1, 2, 14", "Transient bulging fontanelle, vomiting"],
            ["Vitamin A oil, 6-11 months", "1 lakh IU (1 mL) orally", "Day 1, 2, 14", "Use supplied spoon only"],
            ["Vitamin A oil, 12 months and over", "2 lakh IU (2 mL) orally", "Day 1, 2, 14", "Headache, vomiting, peeling"],
            ["Water-miscible vitamin A", "IM, half the oral dose", "Until oral possible", "Never inject oil-based form"],
            ["Vitamin A, women with XN/X1B", "10 000 IU daily or 25 000 IU weekly orally", "4 weeks or more", "Teratogenic in high dose"],
            ["Antibiotic eye ointment", "Topical 4-6 times a day", "Until healed", "No steroid drops"],
          ],
        },
        {
          heading: "WHO xerophthalmia classification",
          columns: ["Code", "Sign", "Community cut-off"],
          rows: [
            ["XN", "Night blindness", "Over 1% (24-71 months)"],
            ["X1A", "Conjunctival xerosis", "Not used"],
            ["X1B", "Bitot's spots", "Over 0.5%"],
            ["X2", "Corneal xerosis", "X2+X3A+X3B over 0.01%"],
            ["X3A / X3B", "Keratomalacia under / over one third", "Included above"],
            ["XS", "Corneal scar", "Over 0.05%"],
            ["XF", "Xerophthalmic fundus", "Not used"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Shares", "Tells it apart"],
          rows: [
            ["Retinitis pigmentosa", "Night blindness", "Familial, progressive, bone-spicule fundus"],
            ["Pinguecula / pterygium", "Conjunctival lesion", "Adult, fleshy or yellow, not foamy"],
            ["Infective keratitis", "Corneal ulcer", "Painful, red, unilateral, hypopyon"],
            ["Exposure keratopathy", "Corneal drying", "Incomplete lid closure"],
          ],
        },
      ],
      remember: [
        "Treatment: **day 1, day 2, day 14** - same for every stage.",
        "Doses **half, one, two** lakh IU: under 6 months, 6-11 months, 12 months and over.",
        "India: **9 doses, 17 lakh IU**, first with MR-1 at 9 months.",
        "Earliest symptom **night blindness**; earliest sign **conjunctival xerosis**.",
        "Pregnant with night blindness: **10 000 IU daily**, not the mega-dose.",
        "**Never inject oil**; IM is water-miscible at half dose.",
        "Every child with **measles** gets vitamin A.",
      ],
    },
  },
};

export default revision;
