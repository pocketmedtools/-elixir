import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-breastfeeding-problems": {
    checked: "2026-10",
    updated: [
      "ABM Protocol 36 (2022): mastitis spectrum - ice, ibuprofen, no deep massage, no heat, avoid over-pumping.",
      "WHO Complementary Feeding Guideline (2023): continue breastfeeding to 2 years or beyond.",
      "AAP Policy Statement (2022): breastfeeding to 2 years or beyond supported.",
      "WHO-UNICEF BFHI Ten Steps (2018 revision) used for the steps.",
      "UNICEF-WHO Global Breastfeeding Scorecard (2023): global EBF about 48%.",
    ],
    master: {
      heading: "Master revision table - Breastfeeding and its problems",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Initiation within 1 hour**, **EBF 6 months** (no water), continued breastfeeding **to 2 years or beyond** with complementary food from 6 months."],
        ["Epidemiology", "Global EBF **about 48%** (2023); India **NFHS-5**: early initiation **41.8%**, EBF **63.7%**; Lancet 2016: **823,000** child deaths preventable."],
        ["Composition", "**Colostrum** (IgA, lactoferrin, vitamin A); mature milk **65-70 kcal/100 mL**, whey-predominant, HMOs, iron **50% bioavailable**, low vitamin D and K."],
        ["Physiology", "**Prolactin** (makes milk, higher at night) and **oxytocin** (let-down, inhibited by pain and worry); **FIL** - stasis lowers supply."],
        ["Benefits", "Child: less diarrhoea, pneumonia, otitis, SIDS, NEC, obesity; +3 IQ. Mother: less PPH, **LAM 98%**, lower breast and ovarian cancer, diabetes."],
        ["Technique", "Positioning: **in line, close, facing, supported**. Attachment: **more areola above, mouth wide, lower lip out, chin on breast**. Feed 8-12/day."],
        ["Not enough milk", "Usually **perceived**; true if gain **under 500 g/month** or **under 6 wet nappies**; fix attachment, night feeds, stop bottles; domperidone last."],
        ["Sore nipples", "**Poor attachment** commonest; hindmilk, air dry; **Candida** - miconazole to nipple and baby together for 7+ days."],
        ["Engorgement", "Days 2-5, bilateral, milk not flowing; frequent feeds, **reverse pressure softening**, cold packs, analgesics."],
        ["Mastitis", "Unilateral red wedge + fever; **continue feeding**, ice, ibuprofen; **cloxacillin/cephalexin 500 mg 6-hourly 10-14 days** if no response in 12-24 h."],
        ["Abscess", "Fluctuant mass, ultrasound; **needle aspiration** first, I&D away from areola; feed from other side."],
        ["Special groups", "HIV (India): **EBF + ART + infant nevirapine 6 weeks**, no mixed feeding; TB, hepatitis B not contraindications; **galactosaemia** is."],
        ["Programmes", "**BFHI Ten Steps 2018**, **MAA 2016**, **IMS Act 1992/2003**, **Maternity Benefit Act 2017** (26 weeks, creche at 50+ staff), CLMC milk banks."],
        ["Latest", "**ABM 2022** mastitis spectrum; **WHO 2023** complementary feeding; **AAP 2022** to 2 years."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Mother says 'not enough milk'",
        steps: [
          { label: "Take feeding history and observe a full feed", detail: "Positioning, attachment, suckling" },
          { label: "Weigh baby and count wet nappies", tone: "decision", detail: "Gain 500 g/month or more and 6+ wet nappies = adequate" },
          { label: "Adequate: perceived low supply", tone: "good", detail: "Reassure, praise, build confidence" },
          { label: "Inadequate: true low intake", tone: "warn", detail: "Correct attachment, 8-12 feeds incl. night, stop bottles and water" },
          { label: "Supplement with EBM then formula by cup if needed", detail: "Never by bottle" },
          { label: "Review weight in 1 week", tone: "decision", detail: "Still poor: check maternal causes; domperidone 10 mg TDS" },
        ],
      },
      {
        kind: "ladder",
        heading: "Mastitis spectrum - escalation",
        steps: [
          { label: "Engorgement or blocked duct", detail: "Feed responsively, cold packs, ibuprofen, no deep massage" },
          { label: "Mastitis - mild", detail: "Continue feeding, ice, ibuprofen 400 mg 8-hourly, rest" },
          { label: "No better in 12-24 h or very ill", tone: "decision", detail: "Cloxacillin or cephalexin 500 mg 6-hourly 10-14 days" },
          { label: "No better in 48 h", tone: "warn", detail: "Milk culture, ultrasound, think MRSA or abscess" },
          { label: "Abscess or sepsis", tone: "warn", detail: "Aspiration or I&D, IV antibiotics, admit" },
        ],
      },
      {
        kind: "compare",
        heading: "Engorgement versus mastitis versus abscess",
        columns: ["Feature", "Engorgement", "Mastitis", "Abscess"],
        rows: [
          ["Timing", "Days 2-5", "Usually 2-6 weeks", "After mastitis"],
          ["Side", "Bilateral", "Unilateral", "Unilateral"],
          ["Fever", "Low grade or none", "Over 38.5 C with malaise", "Persistent"],
          ["Local sign", "Tense, shiny, milk not flowing", "Red hot tender wedge", "Fluctuant mass"],
          ["Key treatment", "Frequent feeds, cold packs", "Feed, ice, ibuprofen, antibiotics if needed", "Aspiration or I&D"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Start breastfeeding **within 1 hour** of birth.",
            "**Exclusive breastfeeding** for 6 months means no water, other milk or food.",
            "Continue breastfeeding **to 2 years or beyond** with complementary food from 6 months.",
            "**NFHS-5**: early initiation 41.8%, exclusive breastfeeding 63.7% in India.",
            "Global exclusive breastfeeding is about **48%** (Scorecard 2023).",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Colostrum** is rich in IgA, lactoferrin and vitamin A; it is the first immunisation.",
            "Mature milk gives **65-70 kcal/100 mL** and is whey-predominant.",
            "**Prolactin** makes milk and is higher at night, so night feeds matter.",
            "**Oxytocin** causes let-down and is blocked by pain, worry and doubt.",
            "Milk left in the breast releases **FIL**, which lowers supply.",
            "Milk stasis causes the **mastitis spectrum**: narrowing, inflammation, then infection.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Child benefits: fewer **diarrhoea and pneumonia** deaths, less otitis, SIDS, obesity.",
            "Mother benefits: less PPH, **LAM**, lower breast and ovarian cancer.",
            "**Poor attachment** is the root of most sore nipples and low supply.",
            "Engorgement: **days 2-5**, both breasts tense, milk not flowing.",
            "Mastitis: one breast, **red wedge**, fever over 38.5 C and malaise.",
            "Burning pain after feeds with shiny areola suggests **Candida**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Observe a full feed** - the most useful step.",
            "Positioning: head and body **in line**, close, facing breast, body supported.",
            "Attachment: **more areola above**, mouth wide, lower lip out, chin on breast.",
            "Effective suckling: **slow deep sucks** with pauses and swallowing.",
            "Look in the baby's mouth for **tongue tie**, cleft palate and thrush.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is clinical; **serial weight** is the key test.",
            "True low intake: gain **under 500 g a month** or under 6 wet nappies.",
            "**Milk culture** if mastitis fails 48 hours of antibiotics or recurs.",
            "**Ultrasound** confirms and guides drainage of an abscess.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **counselling skills**: listen, praise, give one or two suggestions.",
            "Not enough milk: fix attachment, **8-12 feeds** a day, stop bottles and water.",
            "Sore nipples: correct latch, **hindmilk** on nipple, air dry, keep feeding.",
            "Engorgement: frequent feeds, **reverse pressure softening**, cold packs, analgesics.",
            "Supplement only with expressed milk or formula **by cup**, never bottle.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Mastitis: **keep feeding**, ice, ibuprofen; no deep massage or heat.",
            "Antibiotics if no better in **12-24 hours**: cloxacillin or cephalexin 10-14 days.",
            "Abscess: **needle aspiration** first; incision away from areola if needed.",
            "Domperidone 10 mg TDS only after technique is fixed; check **QT risk**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "HIV in India: exclusive breastfeeding with **ART and infant nevirapine**; avoid mixed feeding.",
            "TB, hepatitis B and most drugs are **not contraindications**.",
            "**Galactosaemia** in the baby is an absolute contraindication.",
            "Preterm: cup or paladai at 32-33 weeks, direct feeding from **34 weeks**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer baby with **weight loss over 10%**, lethargy, jaundice or dehydration.",
            "Refer mother with abscess, **sepsis** or a lump persisting after treatment.",
            "Re-weigh **1 week** after any feeding change.",
            "**BFHI Ten Steps**, MAA programme, IMS Act and Maternity Benefit Act support breastfeeding.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ABM 2022**: mastitis is a spectrum; ice, ibuprofen, avoid over-pumping.",
            "**WHO 2023**: continue breastfeeding to 2 years or beyond.",
            "**AAP 2022** also backs breastfeeding to 2 years.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in breastfeeding problems",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ibuprofen", "400 mg oral 8-hourly", "As needed", "Avoid in peptic ulcer, renal disease"],
            ["Paracetamol", "500 mg-1 g oral 6-hourly", "As needed", "Liver toxicity in overdose"],
            ["Cloxacillin", "500 mg oral 6-hourly", "10-14 days", "Allergy, GI upset"],
            ["Cephalexin", "500 mg oral 6-hourly", "10-14 days", "Allergy, diarrhoea"],
            ["Clindamycin", "300 mg oral 6-hourly", "10-14 days", "C. difficile colitis"],
            ["Miconazole cream + oral gel", "Nipple and baby's mouth after feeds", "7 days, plus 2-3 after healing", "Treat both together"],
            ["Domperidone", "10 mg oral TDS", "Up to 3-4 weeks", "QT prolongation, arrhythmia"],
          ],
        },
        {
          heading: "Breast conditions in lactation",
          columns: ["Condition", "Side", "Fever", "Key feature"],
          rows: [
            ["Engorgement", "Both", "Low or none", "Tense breasts, milk not flowing, days 2-5"],
            ["Blocked duct", "One", "None", "Tender lump, mother well"],
            ["Mastitis", "One", "Over 38.5 C", "Red hot wedge, malaise"],
            ["Abscess", "One", "Persistent", "Fluctuant mass on ultrasound"],
            ["Inflammatory cancer", "One", "None", "No antibiotic response, peau d'orange"],
          ],
        },
        {
          heading: "Signs of positioning and attachment",
          columns: ["Positioning (4)", "Attachment (4)"],
          rows: [
            ["Head and body in line", "More areola above than below"],
            ["Held close to mother", "Mouth wide open"],
            ["Facing breast, nose to nipple", "Lower lip turned out"],
            ["Whole body supported", "Chin touching breast"],
          ],
        },
      ],
      remember: [
        "Attachment: **more above, wide, lip out, chin in**.",
        "Positioning: **in line, close, facing, supported**.",
        "**Demand and removal** drive supply - not maternal diet.",
        "**Never stop breastfeeding in mastitis.**",
        "Judge milk by **weight and wet nappies**, not crying.",
        "Treat Candida in **mother and baby together**.",
        "LAM: **under 6 months, amenorrhoea, full breastfeeding**.",
      ],
    },
  },
};

export default revision;
