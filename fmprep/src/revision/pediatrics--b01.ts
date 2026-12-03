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
  "pediatrics-persistent-diarrhoea": {
    checked: "2026-10",
    updated: [
      "WHO Guideline on wasting and nutritional oedema (2023): ReSoMal and SAM care for children with diarrhoea.",
      "Zinc Therapeutic Dose Trial (NEJM 2023): lower doses non-inferior; WHO/IMNCI 20 mg dose retained.",
      "ESPGHAN probiotics position paper (2023) versus AGA (2020): conflicting, weak evidence noted.",
      "MoHFW Stop Diarrhoea Campaign (2024) replaced the Intensified Diarrhoea Control Fortnight.",
      "ESPGHAN celiac guideline (2020): no-biopsy diagnosis for chronic diarrhoea work-up.",
    ],
    master: {
      heading: "Master revision table - Persistent diarrhoea",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Diarrhoea of **acute onset lasting 14 days or more**; chronic = insidious, non-infective; **severe persistent** = with dehydration."],
        ["Burden", "**3-20%** of acute episodes; high share of deaths; NFHS-5 diarrhoea **7.3%**, ORS **60.6%**, zinc **30.5%**."],
        ["Causes", "**EAEC**, EPEC, Shigella, **Cryptosporidium**, Giardia, E. histolytica; risk - **malnutrition**, under 1 year, not breastfed, zinc/vitamin A deficiency, HIV, antibiotics."],
        ["Pathogenesis", "Villous injury, **lactase loss**, osmotic diarrhoea, SIBO, slow repair from malnutrition - **vicious cycle**."],
        ["IMNCI", "With dehydration: **severe persistent - rehydrate, refer**. Without: **persistent - zinc + multivitamin 14 days, follow-up day 5**. Young infant: refer."],
        ["History", "Exact duration, feeds and milk, bottle, drugs, blood, cough, ear discharge, HIV and TB clues, measles."],
        ["Examination", "Dehydration signs (unreliable in SAM), **WHZ, MUAC, oedema**, micronutrient signs, associated infection."],
        ["Investigations", "Usually none; IPD - stool microscopy, **pH under 5.5 + reducing substances over 0.5%**, ZN stain, culture, electrolytes, urine and blood culture, HIV."],
        ["OPD treatment", "ORS, **continue breastfeeding**, curd or milk-cereal, animal milk **under 50 mL/kg/day**, 6 energy-dense meals, **zinc 20 mg x 14 days**, WHO multivitamin-mineral 2 weeks."],
        ["Antibiotics", "Only specific: blood - **ciprofloxacin 15 mg/kg BD 3 days**; amoebiasis/giardiasis - metronidazole; no antimotility drugs."],
        ["IPD", "Admit: dehydration, **under 4 months**, SAM, serious infection; first diet reduced-lactose **110 kcal/kg/day**; **diet failure day 7** - second lactose-free diet."],
        ["Special groups", "SAM - **ReSoMal**, ten steps; HIV - Cryptosporidium, cotrimoxazole, ART; infant under 6 months - re-establish EBF."],
        ["Prevention", "EBF, correct acute diarrhoea care, **rotavirus vaccine 6-10-14 weeks**, vitamin A, WASH, **Stop Diarrhoea Campaign 2024**."],
        ["Latest", "WHO wasting 2023; **ZTDT 2023** low-dose zinc; ESPGHAN 2023 probiotics; Stop Diarrhoea 2024."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diarrhoea for 14 days or more - IMNCI pathway",
        steps: [
          { label: "Diarrhoea 14 days or more", detail: "Check age, dehydration, blood, nutrition" },
          { label: "Young infant under 2 months?", tone: "decision", detail: "Yes: severe persistent diarrhoea - rehydrate and refer" },
          { label: "Some or severe dehydration?", tone: "decision", detail: "Yes: severe persistent diarrhoea" },
          { label: "Treat dehydration, then refer", tone: "warn", detail: "Plan B or C; ReSoMal if SAM" },
          { label: "No dehydration: persistent diarrhoea", tone: "good", detail: "Feeding advice, zinc 20 mg + multivitamin 14 days" },
          { label: "Follow up in 5 days", tone: "decision", detail: "Stopped: usual diet + extra meal; not stopped: refer" },
        ],
      },
      {
        kind: "ladder",
        heading: "Dietary management ladder",
        steps: [
          { label: "Home diet", detail: "Breastfeed more, curd or milk-cereal, animal milk under 50 mL/kg/day, 6 meals" },
          { label: "First hospital diet", detail: "Reduced-lactose starch-based, 110 kcal/kg/day for 7 days" },
          { label: "Diet failure on day 7?", tone: "decision", detail: "More stools with dehydration, no weight gain, fever" },
          { label: "Second hospital diet", detail: "Lactose-free, reduced starch: egg or chicken, cereal, oil, glucose" },
          { label: "Second diet fails", tone: "warn", detail: "Specialist: elemental formula or parenteral nutrition" },
        ],
      },
      {
        kind: "branch",
        heading: "Causes behind persistent and chronic diarrhoea",
        root: "Diarrhoea 14 days or more",
        arms: [
          { label: "Infective (post-enteritis)", steps: ["EAEC, EPEC", "Shigella, Campylobacter", "Cryptosporidium, Giardia", "E. histolytica"] },
          { label: "Nutritional and host", tone: "warn", steps: ["SAM", "Zinc and vitamin A deficiency", "HIV", "Recent measles"] },
          { label: "Non-infective", tone: "decision", steps: ["Secondary lactose intolerance", "Cow's milk protein allergy", "Celiac disease", "Cystic fibrosis, IBD"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Persistent diarrhoea starts **acutely** and lasts **14 days or more**.",
            "**Chronic diarrhoea** starts slowly and is usually non-infective.",
            "**Severe persistent diarrhoea** means persistent diarrhoea with dehydration.",
            "About **3-20%** of acute episodes become persistent.",
            "NFHS-5: only **60.6%** got ORS and **30.5%** got zinc.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Germs: **EAEC**, EPEC, Shigella, Cryptosporidium, Giardia, amoeba.",
            "Biggest host risk is **malnutrition**; also age under 1 and HIV.",
            "Not breastfeeding and **bottle feeding** raise risk.",
            "**Unneeded antibiotics** and withholding food during acute diarrhoea cause persistence.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Infection flattens villi and removes **lactase** at the villus tip.",
            "Unabsorbed lactose ferments, giving **acidic, frothy stools**.",
            "Malnutrition and zinc lack **slow mucosal repair**.",
            "Bacterial overgrowth breaks bile salts, causing **fat malabsorption**.",
            "This makes a **vicious cycle** of diarrhoea and malnutrition.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "IMNCI with dehydration: **severe persistent diarrhoea** - rehydrate and refer.",
            "IMNCI without dehydration: **persistent diarrhoea** - treat at home.",
            "Any **young infant** with diarrhoea 14 days or more is referred.",
            "**Blood in stool** adds dysentery at any duration.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Count the **exact days** from onset.",
            "Ask about milk, bottles, food withheld and **drugs given**.",
            "Look for **dehydration**; eye and skin signs mislead in SAM.",
            "Measure **WHZ, MUAC** and check for oedema.",
            "Search for **pneumonia, ear infection and UTI**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Home cases usually need **no tests**.",
            "Stool **pH under 5.5** with reducing substances over 0.5% means lactose intolerance.",
            "**Modified ZN stain** finds Cryptosporidium.",
            "In hospital check electrolytes, urine and blood culture, and **HIV**.",
            "Over 4 weeks: tTG for celiac, sweat chloride, calprotectin.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Give **ORS** after each loose stool.",
            "**Continue breastfeeding**; swap milk for curd or milk-cereal.",
            "Keep animal milk **under 50 mL/kg/day**; give 6 energy-dense meals.",
            "**Zinc 20 mg daily for 14 days** (10 mg under 6 months).",
            "WHO **multivitamin-mineral** daily for 2 weeks.",
            "Antibiotics only for **blood, amoeba or Giardia**; never loperamide.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit with dehydration, **under 4 months**, SAM or serious infection.",
            "Use **ReSoMal** in SAM; avoid IV fluids unless shocked.",
            "First diet: **reduced lactose**, 110 kcal/kg/day for 7 days.",
            "**Diet failure** on day 7: switch to lactose-free second diet.",
            "If the second diet fails, refer for **specialist care**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review persistent diarrhoea in **5 days**.",
            "After recovery give **one extra meal daily** for 2 weeks.",
            "Prevent with **rotavirus vaccine**, breastfeeding, vitamin A and WASH.",
            "The **Stop Diarrhoea Campaign** began in 2024.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2023** wasting guideline updates SAM with diarrhoea.",
            "**ZTDT 2023**: 5-10 mg zinc worked as well; 20 mg still advised.",
            "Probiotic advice differs: **ESPGHAN 2023** weakly for, AGA 2020 against.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and supplements",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Low-osmolarity ORS", "Oral after each stool", "Until diarrhoea stops", "Use ReSoMal in SAM"],
            ["Zinc", "20 mg oral daily (10 mg under 6 months)", "14 days", "Vomiting"],
            ["WHO multivitamin-mineral", "Folate, zinc, vitamin A, iron, copper, magnesium daily", "2 weeks", "Hold iron in SAM until gaining"],
            ["Ciprofloxacin", "15 mg/kg oral BD", "3 days", "Only for blood in stool"],
            ["Metronidazole", "7.5-10 mg/kg oral TDS (amoeba); 5 mg/kg TDS (Giardia)", "5 days", "Metallic taste, nausea"],
            ["Nitazoxanide", "100-200 mg oral BD by age", "3 days", "Abdominal pain"],
          ],
        },
        {
          heading: "IMNCI classification",
          columns: ["Signs", "Classify", "Action"],
          rows: [
            ["14 days or more + dehydration", "Severe persistent diarrhoea", "Rehydrate, refer"],
            ["14 days or more, no dehydration", "Persistent diarrhoea", "Feed, zinc + multivitamin 14 days, review day 5"],
            ["Young infant, 14 days or more", "Severe persistent diarrhoea", "Refer"],
            ["Blood in stool", "Dysentery", "Ciprofloxacin 3 days"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Lactose intolerance", "Frothy stools after milk", "pH under 5.5, reducing substances"],
            ["Giardiasis", "Greasy foul stools", "Stool cysts or antigen"],
            ["Cryptosporidiosis", "HIV or SAM", "Modified ZN stain"],
            ["Celiac disease", "After gluten, anaemia", "Anti-tTG IgA"],
            ["Toddler's diarrhoea", "Thriving child", "None needed"],
          ],
        },
      ],
      remember: [
        "**Acute onset + 14 days** = persistent; insidious = chronic.",
        "**Feeding cures** persistent diarrhoea, not antibiotics.",
        "Severe persistent = **dehydration present** - refer.",
        "**Curd beats milk** in lactose intolerance.",
        "Diet failure = **no weight gain by day 7**.",
        "Supplement: **folate, zinc, vitamin A, iron, copper, magnesium**.",
        "Look for hidden **UTI and pneumonia**.",
      ],
    },
  },
  "pediatrics-incessant-cry-infant": {
    checked: "2026-10",
    updated: [
      "Rome IV (2016) infant colic criteria used for diagnosis.",
      "NICE CKS Colic (revised 2023): reassurance; no simethicone, lactase, PPIs or herbal remedies.",
      "ESPGHAN CMPA position paper (2024): avoid overdiagnosis; time-limited elimination with re-challenge.",
      "ESPGHAN probiotics guidance (2023): L. reuteri DSM 17938 for breastfed colicky infants.",
      "NASPGHAN-ESPGHAN GERD guideline (2018): no acid suppression for crying alone.",
    ],
    master: {
      heading: "Master revision table - The excessively crying infant",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Crying perceived as **prolonged or inconsolable**; normal crying **peaks at 6 weeks**, settles by **3-4 months**."],
        ["Colic criteria", "**Rome IV**: onset and end **before 5 months**, unexplained, unsoothable, **no failure to thrive, fever or illness**; Wessel **3-3-3**."],
        ["Burden", "Colic in about **1 in 5** infants; organic cause in **fewer than 1 in 20** in primary care; UTI commonest occult cause."],
        ["Causes", "Physiological, colic, and **IT CRIES** - infection, trauma, cardiac, reflux/reaction, immunisation/intussusception, eye, surgical."],
        ["Pathophysiology", "Gut immaturity, **dysbiosis**, immature state regulation, CMPA in about 5%; pain gives high-pitched sudden cry."],
        ["History", "Onset, pattern, evening clusters, **acute vs chronic**, feeds, weight, fever, vomiting, blood in stool, vaccines, remedies, **maternal coping**."],
        ["Examination", "**Undress fully** - digits, penis (hair tourniquet); vitals, growth; ears, fontanelle; abdomen, groin, testes; **bruises (TEN-4-FACESp)**; eyes."],
        ["Differential", "Intussusception (6-9 months, pallor, legs up), otitis, UTI/sepsis, tourniquet, CMPA, abusive head trauma, GORD with oesophagitis."],
        ["Investigations", "Thriving + normal: **none**. Acute unexplained: **urine culture**. Targeted: USG (target sign), ECG, fluorescein, sepsis screen, skeletal survey."],
        ["Colic treatment", "**Reassure**, crying curve, PURPLE crying, soothing, feeding review, **L. reuteri DSM 17938 21 days** (breastfed), coping plan, EPDS."],
        ["Avoid", "**Simethicone, gripe water, lactase, PPIs; dicyclomine contraindicated under 6 months**."],
        ["Emergency", "Tourniquet removal; **amoxicillin 80-90 mg/kg/day** for AOM; intussusception reduction; sepsis antibiotics; **adenosine 0.1 mg/kg** for SVT."],
        ["Referral", "Fever under 3 months, bilious vomiting, blood in stool, mass, high-pitched cry, bruises, faltering growth, parent not coping; review 1-2 weeks."],
        ["Prevention", "Anticipatory guidance, **never shake - walk away**, breastfeeding support, safe sleep, HBYC visits."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to the excessively crying infant",
        steps: [
          { label: "History: acute new cry or chronic evening crying?", tone: "decision", detail: "Feeds, weight, fever, vomiting, stools, vaccines" },
          { label: "Vital signs and growth chart", detail: "HR over 220 = SVT; fever under 3 months = sepsis work-up" },
          { label: "Undress fully and examine head to toe", detail: "Tourniquet, ears, fontanelle, abdomen, groin, testes, bruises" },
          { label: "Red flag or abnormal finding?", tone: "warn", detail: "Targeted tests and same-day referral" },
          { label: "Acute and unexplained", tone: "decision", detail: "Urine dipstick and culture; observe" },
          { label: "Thriving, normal exam, under 5 months: colic", tone: "good", detail: "Reassure, soothe, support, review in 1-2 weeks" },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing infantile colic",
        steps: [
          { label: "Explain and reassure", detail: "Crying curve, PURPLE crying, baby is healthy" },
          { label: "Soothing and feeding review", detail: "Holding, rocking, white noise, attachment, burping" },
          { label: "Support the parents", detail: "Coping plan, never shake, EPDS screening" },
          { label: "Breastfed infant still crying", tone: "decision", detail: "L. reuteri DSM 17938 5 drops daily for 21 days" },
          { label: "CMPA features present", tone: "warn", detail: "2-4 week dairy exclusion or eHF, then re-challenge" },
        ],
      },
      {
        kind: "compare",
        heading: "Colic versus organic cause",
        columns: ["Feature", "Colic", "Organic cause"],
        rows: [
          ["Onset", "Gradual from 2-3 weeks", "Sudden, new"],
          ["Timing", "Evening clusters", "Any time"],
          ["Growth", "Normal", "Often faltering"],
          ["Between episodes", "Well", "Lethargic, poor feeding"],
          ["Examination", "Normal", "Tourniquet, mass, bulging drum, bruises"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Normal crying **peaks at 6 weeks** and settles by 3-4 months.",
            "**Colic** affects about 1 in 5 infants.",
            "Rome IV colic: under 5 months, unsoothable crying, **thriving and well**.",
            "Wessel rule: **3 hours a day, 3 days a week, 3 weeks**.",
            "Organic causes are found in **fewer than 1 in 20** in primary care.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Physiological**: hunger, wet nappy, cold, tiredness, overstimulation.",
            "**IT CRIES**: infection, trauma, cardiac, reflux, immunisation or intussusception, eye, surgical.",
            "**UTI** is the commonest hidden serious cause.",
            "Newborns: think **sepsis, hypoglycaemia, jaundice, drug withdrawal**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Colic is **multifactorial**: gut immaturity, dysbiosis, immature regulation.",
            "**CMPA** explains only about 5% of cases.",
            "**High-pitched cry** suggests meningitis, raised ICP or kernicterus.",
            "**Hoarse cry** suggests hypothyroidism; cat-like cry suggests cri du chat.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask whether the cry is **new and sudden** or weeks of evening crying.",
            "Ask about feeds, weight, fever, vomiting and **blood in stool**.",
            "Ask about recent **vaccines** and home remedies.",
            "Ask how the parents are **coping**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Undress the baby fully**.",
            "Check every toe, finger and the penis for a **hair tourniquet**.",
            "Plot **growth**; normal growth supports colic.",
            "Look at **ears, fontanelle, abdomen, groin and testes**.",
            "Any **bruise** in an infant 4 months or younger is a red flag.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Intussusception**: 6-9 months, episodic screaming, pallor, legs drawn up.",
            "**Otitis media**: fever, worse lying down, bulging drum.",
            "**Abusive head trauma**: crying then vomiting, lethargy, seizures.",
            "**CMPA**: crying with eczema, vomiting or bloody stools.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "A thriving baby with a normal exam needs **no tests**.",
            "Acute unexplained crying: **urine dipstick and culture**.",
            "Fever under 3 months: **full sepsis work-up**.",
            "Ultrasound for intussusception shows a **target sign**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Reassure**: the baby is healthy and parents are not at fault.",
            "Teach **soothing**: holding, rocking, white noise, less stimulation.",
            "**L. reuteri** drops for 21 days may help breastfed babies.",
            "Avoid **simethicone, gripe water and PPIs**.",
            "**Dicyclomine** is contraindicated under 6 months.",
            "Coping plan: put baby down safely, walk away, **never shake**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Red flags: **fever under 3 months**, bilious vomiting, blood in stool.",
            "Also: high-pitched cry, bruises, swollen digit, **faltering growth**.",
            "Colic can cause **maternal depression** and early weaning.",
            "Crying is the commonest trigger of **shaken baby syndrome**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review colic in **1-2 weeks** with a cry diary.",
            "Refer if crying changes, lasts **beyond 4-5 months**, or growth falters.",
            "Screen mothers with **EPDS**.",
            "**ESPGHAN 2024** warns against overdiagnosing milk allergy.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and products",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["L. reuteri DSM 17938", "5 drops oral daily", "21 days", "Breastfed infants only"],
            ["Paracetamol", "15 mg/kg oral 6-hourly", "For pain causes only", "Overdose liver damage"],
            ["Amoxicillin (AOM)", "80-90 mg/kg/day oral in 2 doses", "10 days under 2 years", "Rash, diarrhoea"],
            ["Adenosine (SVT)", "0.1 mg/kg rapid IV, then 0.2 mg/kg", "Single doses", "Transient asystole"],
            ["Simethicone", "Not recommended", "None", "No benefit"],
            ["Dicyclomine", "Contraindicated under 6 months", "None", "Apnoea, seizures"],
          ],
        },
        {
          heading: "Causes by group",
          columns: ["Group", "Examples", "Clue"],
          rows: [
            ["Physiological", "Hunger, cold, wet nappy", "Settles when need met"],
            ["Colic", "Functional crying", "Thriving, evening clusters"],
            ["Infection", "Otitis, UTI, sepsis", "Fever, poor feeding"],
            ["Trauma", "Tourniquet, fracture, abuse", "Swollen digit, bruises"],
            ["Surgical", "Intussusception, hernia, torsion", "Mass, groin or scrotal swelling"],
            ["Cardiac", "SVT, heart failure", "HR over 220, sweating with feeds"],
          ],
        },
        {
          heading: "Rome IV infant colic criteria",
          columns: ["Criterion", "Requirement"],
          rows: [
            ["Age", "Onset and end before 5 months"],
            ["Crying", "Recurrent, prolonged, no obvious cause"],
            ["Soothing", "Carers cannot prevent or resolve it"],
            ["Health", "No failure to thrive, fever or illness"],
            ["Research only", "3 hours a day, 3 days in 7, by diary"],
          ],
        },
      ],
      remember: [
        "**Undress fully** - find the hair tourniquet.",
        "**IT CRIES** for organic causes.",
        "Colic: **thriving, under 5 months, normal exam**.",
        "Crying **peaks at 6 weeks**.",
        "**UTI** is the commonest hidden cause.",
        "**No dicyclomine** under 6 months.",
        "**Never shake** - it is OK to walk away.",
      ],
    },
  },
  "pediatrics-bronchiolitis-infant-breathlessness": {
    checked: "2026-10",
    updated: [
      "NICE NG9 (updated 2021): oxygen if SpO2 persistently under 92%; no bronchodilators, steroids, hypertonic saline or antibiotics.",
      "CDC-ACIP and AAP (2023, reaffirmed 2024): nirsevimab single dose for infants entering the first RSV season.",
      "CDC-ACIP (2023): maternal RSVpreF vaccine at 32-36 weeks of gestation.",
      "WHO RSV immunisation position paper (2025): maternal vaccine and/or long-acting monoclonal antibody.",
      "CDC-ACIP (2025): clesrovimab, single dose regardless of weight.",
      "WHO pneumonia and diarrhoea guideline (2024): pulse oximetry for all children with cough or difficult breathing.",
    ],
    master: {
      heading: "Master revision table - Bronchiolitis and acute breathlessness in infants",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Under 2 years (peak **3-6 months**), **coryza 1-3 days**, then cough + **tachypnoea or recession** + **crackles or wheeze** (NICE NG9)."],
        ["Burden", "RSV 2019: **33 million** ALRI, **3.6 million** admissions, about **101,000** deaths under 5, over 95% in LMICs; ARI about 14-15% of Indian under-5 deaths."],
        ["Causes", "**RSV 60-80%**, rhinovirus, hMPV, parainfluenza, adenovirus, influenza, SARS-CoV-2."],
        ["Risk of severe disease", "**Prematurity**, age **under 3 months**, BPD, significant **CHD**, immunodeficiency, neuromuscular disease, Down syndrome, smoke exposure."],
        ["Pathophysiology", "Epithelial necrosis, mucus, oedema in narrow bronchioles (**resistance by 1/r^4**); air trapping, atelectasis, V/Q mismatch, hypoxaemia; **not bronchospasm**."],
        ["Severity", "Severe: **apnoea, grunting, marked recession, RR over 70, cyanosis, SpO2 under 92%, intake under 50%**."],
        ["Differential", "Pneumonia (focal, high fever), **foreign body** (sudden, unilateral), **heart failure** (murmur, true hepatomegaly), pertussis, metabolic acidosis, asthma."],
        ["Investigations", "**Clinical diagnosis**; pulse oximetry; X-ray, gas, electrolytes only if severe or atypical; RSV PCR for cohorting."],
        ["OPD", "Feeds, nasal saline, paracetamol, **safety-net advice**; peak day 3-5, cough 3-4 weeks; pneumonia - **amoxicillin 40 mg/kg BD 5 days**."],
        ["IPD", "Oxygen to **SpO2 92% (NICE) / 90% (AAP, WHO)**; NG or isotonic IV fluids; suction; **HFNC** rescue; **CPAP** for impending failure."],
        ["Do not use", "Salbutamol, adrenaline, **steroids**, antibiotics, physiotherapy; **3% saline** - AAP optional in inpatients, NICE no."],
        ["Prevention", "Hand hygiene, no smoke, breastfeeding; **palivizumab 15 mg/kg monthly** (high-risk); **nirsevimab 50/100 mg single dose**; **maternal RSVpreF 32-36 weeks**."],
        ["Referral", "Emergency: apnoea, severe distress, cyanosis, SpO2 under 92%; consider: RR over 60, intake 50-75%, dehydration, risk factors."],
        ["Latest", "Nirsevimab and maternal vaccine **2023**, clesrovimab **2025**, WHO RSV position **2025**, WHO pneumonia **2024**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Breathless infant - assessment",
        steps: [
          { label: "Count RR for 60 s, look for recession, measure SpO2", detail: "Fast breathing: 60+ under 2 months, 50+ at 2-12 months" },
          { label: "Danger signs, apnoea, cyanosis or SpO2 under 92%?", tone: "warn", detail: "Oxygen and emergency referral" },
          { label: "Sudden choking with unilateral signs?", tone: "decision", detail: "Foreign body: expiratory film, bronchoscopy" },
          { label: "Murmur, gallop, true hepatomegaly?", tone: "decision", detail: "Heart failure: furosemide 1 mg/kg, echo" },
          { label: "High fever with focal signs?", tone: "decision", detail: "Pneumonia: amoxicillin 40 mg/kg BD 5 days" },
          { label: "Coryza then diffuse crackles and wheeze, under 2 years", tone: "good", detail: "Bronchiolitis: supportive care" },
        ],
      },
      {
        kind: "ladder",
        heading: "Bronchiolitis - escalation of support",
        steps: [
          { label: "Home care", detail: "Small frequent feeds, nasal saline, safety-net advice" },
          { label: "Admit: oxygen by nasal prongs", detail: "If SpO2 under 92% (NICE) or 90% (WHO)" },
          { label: "Feeding support", detail: "NG feeds; IV isotonic fluids if not tolerated" },
          { label: "Failing standard oxygen", tone: "decision", detail: "HFNC about 1-2 L/kg/min" },
          { label: "Impending respiratory failure", tone: "warn", detail: "CPAP 5-7 cmH2O; ventilation if CPAP fails" },
        ],
      },
      {
        kind: "compare",
        heading: "Bronchiolitis versus pneumonia",
        columns: ["Feature", "Bronchiolitis", "Pneumonia"],
        rows: [
          ["Cause", "Viral, RSV", "Often bacterial"],
          ["Fever", "Low grade", "High, toxic"],
          ["Chest signs", "Diffuse crackles and wheeze", "Focal crackles, bronchial breathing"],
          ["X-ray", "Hyperinflation, cuffing", "Consolidation"],
          ["Treatment", "Supportive, no antibiotics", "Amoxicillin; severe - ampicillin + gentamicin"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Bronchiolitis is a **viral infection of small airways** in children under 2.",
            "Peak age is **3-6 months**.",
            "Coryza for 1-3 days, then **cough, fast breathing and crackles or wheeze**.",
            "**RSV** causes 60-80% of cases.",
            "Fast breathing: **60+ under 2 months**, 50+ at 2-12 months, 40+ at 1-5 years.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Severe disease risk: **prematurity**, age under 3 months, BPD, heart disease.",
            "Also immunodeficiency, neuromuscular disease and **Down syndrome**.",
            "**Smoke exposure** and not breastfeeding increase risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "RSV kills **bronchiolar epithelium**; mucus and oedema block narrow airways.",
            "This causes **air trapping**, atelectasis and low oxygen.",
            "It is **not bronchospasm**, so bronchodilators do not work.",
            "Young infants may present with **apnoea** alone.",
            "Illness peaks on **days 3-5**; cough may last 3-4 weeks.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Look for **recession, flaring, grunting** and count RR for 60 seconds.",
            "Measure **SpO2** in every breathless infant.",
            "Ask how much the baby is **feeding** compared with usual.",
            "Severe: **apnoea, RR over 70**, cyanosis, SpO2 under 92%, intake under 50%.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Pneumonia**: high fever, toxic, focal signs.",
            "**Foreign body**: sudden choking, one-sided wheeze.",
            "**Heart failure**: sweating with feeds, murmur, true hepatomegaly.",
            "**Pertussis**: paroxysms, whoop, apnoea.",
            "**Acidosis**: deep breathing with a clear chest.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Bronchiolitis is a **clinical diagnosis**.",
            "No routine X-ray, blood tests or viral tests.",
            "X-ray and blood gas only if **severe or atypical**.",
            "Check **sodium** in infants on IV fluids.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Mild: **home care** with small frequent feeds and nasal saline.",
            "Give clear **safety-net advice** about breathing, feeding and colour.",
            "Do **not** give salbutamol, steroids or antibiotics.",
            "Pneumonia: **amoxicillin 40 mg/kg twice daily** for 5 days.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Give **oxygen** if SpO2 under 92% (NICE) or 90% (AAP, WHO).",
            "Use **NG feeds** or isotonic IV fluids if intake is poor.",
            "**HFNC** is rescue when standard oxygen fails.",
            "**CPAP** for rising CO2, apnoea or exhaustion.",
            "Hypertonic saline: **AAP optional**, NICE against.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Emergency referral for **apnoea, severe distress** or low SpO2.",
            "Discharge when feeding over 75% and **SpO2 stable in air**.",
            "Review home cases around the **day 3-5 peak**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Nirsevimab** (2023): one injection protects for the RSV season.",
            "**Maternal RSV vaccine** at 32-36 weeks (2023).",
            "**WHO 2025** advises countries to adopt RSV infant protection.",
            "These are **not in India's UIP** yet.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and therapies",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oxygen", "Nasal prongs 0.5-2 L/min", "Until SpO2 stable in air", "Target 92% (NICE) or 90% (WHO)"],
            ["HFNC", "1-2 L/kg/min", "Rescue therapy", "Gastric distension"],
            ["Amoxicillin (pneumonia)", "40 mg/kg/dose oral BD", "5 days", "Rash, diarrhoea"],
            ["Ampicillin + gentamicin", "50 mg/kg IV 6-hourly + 7.5 mg/kg daily", "At least 5 days", "Gentamicin kidney and ear toxicity"],
            ["Nirsevimab", "50 mg IM under 5 kg; 100 mg 5 kg or more", "Single dose per season", "Injection-site reaction"],
            ["Palivizumab", "15 mg/kg IM monthly", "Up to 5 doses", "Cost; prevention only"],
            ["Furosemide (heart failure)", "1 mg/kg IV or oral", "Titrate", "Hypokalaemia"],
          ],
        },
        {
          heading: "Severity and setting",
          columns: ["Feature", "Mild", "Moderate", "Severe"],
          rows: [
            ["RR", "Near normal", "Over 60", "Over 70"],
            ["SpO2", "92% or more", "90-92%", "Under 92% persistently"],
            ["Feeding", "Over 75%", "50-75%", "Under 50%"],
            ["Apnoea or cyanosis", "No", "No", "Yes"],
            ["Setting", "Home", "Consider referral", "Emergency referral"],
          ],
        },
        {
          heading: "Differential of infant breathlessness",
          columns: ["Condition", "Key clue", "Key test"],
          rows: [
            ["Bronchiolitis", "Coryza, diffuse crackles and wheeze", "Clinical"],
            ["Pneumonia", "High fever, focal signs", "Chest X-ray"],
            ["Foreign body", "Sudden choking, one side", "Expiratory film, bronchoscopy"],
            ["Heart failure", "Murmur, true hepatomegaly", "Echocardiography"],
            ["Pertussis", "Paroxysms, apnoea", "PCR, lymphocytosis"],
          ],
        },
      ],
      remember: [
        "**Under 2, coryza, then crackles or wheeze** = bronchiolitis.",
        "**Clinical diagnosis** - no routine tests.",
        "**Supportive care only**: oxygen, feeds, fluids.",
        "Oxygen: **NICE 92%, WHO 90%**.",
        "**Debris, not bronchospasm** - salbutamol fails.",
        "Wheezy infant with **hepatomegaly and murmur** = heart failure.",
        "**Nirsevimab once; palivizumab monthly**.",
      ],
    },
  },
};

export default revision;
