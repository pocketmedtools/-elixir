import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-home-based-newborn-care-bfhi": {
    checked: "2026-10",
    updated: [
      "WHO 2022 postnatal care guideline: at least 24 hours in facility after vaginal birth and at least four postnatal contacts",
      "WHO 2022 preterm/LBW recommendations: immediate KMC for every infant under 2000 g",
      "WHO/UNICEF 2018 revised BFHI Ten Steps used as the current standard (Code inside step 1, counselling on pacifiers, coordinated discharge)",
      "WHO Global Breastfeeding Scorecard 2023: exclusive breastfeeding 48%, WHA target 70% by 2030",
      "SRS 2021 (released 2025): India NMR 19, IMR 27, U5MR 31",
      "U-WIN national rollout 2024 for digital tracking of birth-dose vaccination",
    ],
    master: {
      heading: "Master revision table - HBNC and BFHI",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition - HBNC", "**MoHFW 2011, revised 2014**, under NHM; **ASHA** gives newborn and postnatal care at home in the **first 42 days**."],
        ["Why it matters", "India **NMR 19, IMR 27** (SRS 2021); **three-quarters of neonatal deaths in week 1**; early discharge after 48 h; evidence from **Gadchiroli SEARCH (NMR down about 62%)**."],
        ["Visit schedule", "Institutional: **6 visits - days 3, 7, 14, 21, 28, 42**. Home birth: **7 visits, adds day 1**. Extra visits for LBW/preterm."],
        ["ASHA tasks - baby", "Weigh, temperature, **count breaths 1 minute**, observe breastfeed (attachment, position), cord/eye/skin, jaundice, **KMC under 2000 g**, birth-dose vaccines, birth registration."],
        ["ASHA tasks - mother", "PPH (over 5 pads/day), fever, foul lochia, convulsions, breast problems, depression; **IFA 180 days, calcium 6 months**; LAM, PPIUCD, spacing 24 months."],
        ["Danger signs (PSBI)", "Not feeding, convulsions, **RR 60 or more**, chest indrawing, **temp below 35.5 or 37.5 °C and above**, lethargy; jaundice in 24 h or palms/soles; under 1800 g."],
        ["Management", "Refer via 102/108 to NBSU/SNCU; if refused, ANM gives **gentamicin IM once daily + oral amoxicillin x 7 days**; fast breathing alone (7-59 days): amoxicillin alone."],
        ["Support system", "HBNC kit (thermometer, scale, blanket, warm bag, watch); ASHA modules 6-7; ASHA facilitator and ANM supervise; **Rs 250** after day 42."],
        ["HBYC", "**2018**; ASHA with AWW at **3, 6, 9, 12, 15 months**; Rs 50 per visit; growth, feeding, ECD, ORS-zinc, IFA."],
        ["BFHI history", "**Code 1981, Ten Steps 1989, Innocenti 1990, BFHI 1991**, revised 2009 and **2018**. India: **IMS Act 1992/2003**, Kerala baby-friendly state 2002, **MAA 2016**."],
        ["Ten Steps 2018", "**1a Code, 1b policy, 1c monitoring; 2 competence**; 3 antenatal; 4 skin-to-skin; 5 support; 6 only breast milk; 7 rooming-in; 8 cues; **9 counsel on pacifiers**; 10 discharge."],
        ["Accreditation", "Self-appraisal, external assessment (interviews, observation), designation, reassessment; most indicators **80% compliance**; integrated into **LaQshya, MusQan, NQAS**."],
        ["Latest updates", "**WHO 2022 PNC** (4 contacts, 24 h stay); **WHO 2022 iKMC under 2000 g**; Breastfeeding Scorecard 2023 (EBF 48%); **U-WIN 2024**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "HBNC home visit - assess, classify, act",
        steps: [
          { label: "ASHA visits on schedule", detail: "Days 3, 7, 14, 21, 28, 42; add day 1 for home birth" },
          { label: "Assess baby and mother", detail: "Weight, temperature, breaths per minute, breastfeed, cord, skin, jaundice; maternal bleeding and fever" },
          { label: "Any danger sign?", detail: "Not feeding, convulsions, RR 60+, chest indrawing, temp below 35.5 or 37.5+, lethargy", tone: "decision" },
          { label: "Yes: refer now to NBSU or SNCU", detail: "Keep warm skin-to-skin, keep feeding, call 102/108", tone: "warn" },
          { label: "No: counsel and continue home care", detail: "Exclusive breastfeeding, warmth, KMC under 2000 g, vaccines", tone: "good" },
          { label: "Record and supervise", detail: "HBNC format, MCP card, U-WIN; ASHA facilitator review; Rs 250 after day 42" },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing the sick young infant - escalation",
        steps: [
          { label: "Local infection", detail: "Few pustules, umbilical redness not spreading: treat at home, review in 2 days" },
          { label: "Low temperature 35.5-36.4 °C", detail: "Skin-to-skin rewarming for 1 hour, recheck" },
          { label: "Fast breathing alone, 7-59 days", detail: "Oral amoxicillin 50 mg/kg twice daily for 7 days, review day 4", tone: "decision" },
          { label: "Clinical severe infection, referral refused", detail: "Gentamicin 5-7.5 mg/kg IM daily + oral amoxicillin, 7 days", tone: "warn" },
          { label: "Critical illness", detail: "Unconscious, apnoea, unable to feed: immediate SNCU referral", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Original against revised Ten Steps - what changed",
        columns: ["Step", "Original (1989)", "Revised (2018)"],
        rows: [
          ["1", "Written policy", "1a Code, 1b policy, 1c monitoring"],
          ["2", "18 hours of training", "Knowledge, competence and skills"],
          ["4", "Initiate within half an hour", "Immediate skin-to-skin, initiate as soon as possible"],
          ["8", "Breastfeed on demand", "Respond to feeding cues"],
          ["9", "No teats or pacifiers", "Counsel on bottles, teats and pacifiers"],
          ["10", "Refer to support groups", "Coordinate discharge and ongoing care"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**HBNC**: MoHFW 2011 scheme, revised 2014, under NHM; the ASHA cares for newborn and mother at home.",
            "India **NMR 19, IMR 27, U5MR 31** per 1000 live births (SRS 2021).",
            "**Three-quarters** of neonatal deaths happen in the first week, mostly at home.",
            "**BFHI**: WHO and UNICEF, 1991; certifies maternity facilities following the Ten Steps.",
            "NFHS-5: early initiation **41.8%**, exclusive breastfeeding **63.7%**, institutional births 88.6%.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Main killers: **preterm complications, birth asphyxia and infections**.",
            "**LBW and preterm** babies are prone to hypothermia, hypoglycaemia and sepsis.",
            "Harmful practices: **prelacteal feeds**, discarding colostrum, early bathing, substances on the cord.",
            "Early discharge, home births, slums and migrant families raise risk.",
            "Evidence: **Gadchiroli SEARCH trial** cut NMR by about 62% with home-based care.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Newborns lose heat fast and rely on **brown fat**, which uses oxygen and glucose.",
            "**Hypothermia** leads to hypoglycaemia, acidosis and sepsis.",
            "Maternal IgG crosses mostly **after 32 weeks**, so preterm babies lack protection.",
            "**Colostrum** gives secretory IgA, lactoferrin and lysozyme.",
            "**Prolactin** makes milk; **oxytocin** lets it down; stress blocks oxytocin.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Institutional birth: **6 visits** on days 3, 7, 14, 21, 28, 42.",
            "Home birth: **7 visits**, adding day 1 within 24 hours.",
            "LBW, preterm and sick babies need **extra visits**.",
            "**HBYC** (2018): five visits at 3, 6, 9, 12, 15 months with the AWW.",
            "WHO 2022 asks for at least **four postnatal contacts**; HBNC exceeds this.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "ASHA weighs, checks temperature and **counts breaths for one full minute**.",
            "Observes a breastfeed for **attachment and positioning** signs.",
            "Checks cord, eyes, skin pustules and **jaundice in palms and soles**.",
            "Mother: bleeding over **5 pads a day**, fever, foul lochia, convulsions, low mood.",
            "Normal: up to **10% weight loss**, regained by 10-14 days.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Warmth**: skin-to-skin, cap and socks, bathing delayed 24 hours.",
            "**KMC** for babies under 2000 g, 8-24 hours a day.",
            "**Exclusive breastfeeding** for 6 months; no water, honey or ghutti.",
            "Dry cord care; birth-dose **BCG, OPV-0, Hepatitis B**.",
            "Mother: **IFA 180 days**, calcium 6 months, LAM or PPIUCD.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Danger signs: **not feeding**, convulsions, breathing 60 or more, severe chest indrawing.",
            "Temperature **below 35.5 °C or 37.5 °C and above**; movement only when stimulated.",
            "**Jaundice in 24 hours** or reaching palms and soles.",
            "Weight **under 1800 g** or gestation under 34 weeks needs SNCU care.",
            "If referral refused: ANM gives **gentamicin IM plus oral amoxicillin** for 7 days.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer via **102/108** to NBSU (FRU, CHC) or SNCU (district hospital).",
            "**JSSK** gives sick infants up to one year free care and transport.",
            "ASHA follows up **SNCU graduates** at home.",
            "Supervision by **ASHA facilitator and ANM**; Rs 250 incentive after day 42.",
          ],
        },
        {
          title: "BFHI and the Ten Steps",
          points: [
            "Timeline: **Code 1981, Ten Steps 1989, Innocenti 1990, BFHI 1991**, revised 2018.",
            "**Step 1** now has three parts: Code compliance, written policy, monitoring.",
            "Steps 3-10: antenatal talk, **skin-to-skin**, support, only breast milk, rooming-in, cues, counselling, discharge.",
            "Accreditation: self-appraisal, external assessment, designation; most indicators need **80% compliance**.",
            "India: **IMS Act 1992/2003**, Kerala baby-friendly state 2002, **MAA 2016**, MusQan 2021.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2022 PNC**: 24 hours in facility after vaginal birth, four postnatal contacts.",
            "**WHO 2022**: immediate KMC for every baby under 2000 g.",
            "**Scorecard 2023**: exclusive breastfeeding 48%; target 70% by 2030.",
            "**U-WIN 2024** tracks birth-dose vaccination digitally.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in home-based newborn and postnatal care",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Vitamin K1", "1 mg IM (0.5 mg if under 1000 g)", "Single dose at birth", "Prevents bleeding; anterolateral thigh"],
            ["Gentamicin", "5-7.5 mg/kg IM once daily", "7 days if referral refused", "Nephrotoxic, ototoxic"],
            ["Amoxicillin", "50 mg/kg/dose orally twice daily", "7 days", "Rash, diarrhoea; penicillin allergy"],
            ["IFA (mother)", "60 mg iron + 500 mcg folic acid daily", "180 days postpartum", "Gastric upset, black stools"],
            ["Calcium (mother)", "500 mg orally twice daily", "6 months postpartum", "Constipation; keep apart from iron"],
          ],
        },
        {
          heading: "HBNC visit schedule",
          columns: ["Day", "Institutional birth", "Home birth"],
          rows: [
            ["Day 1", "No (in facility)", "Yes"],
            ["Days 3, 7, 14", "Yes", "Yes"],
            ["Days 21, 28, 42", "Yes", "Yes"],
            ["Total", "6 visits", "7 visits"],
          ],
        },
        {
          heading: "Normal newborn against danger sign",
          columns: ["Finding", "Normal", "Refer"],
          rows: [
            ["Temperature", "36.5-37.5 °C", "Below 35.5 or 37.5 °C and above"],
            ["Breathing", "40-60 per minute", "60 or more, chest indrawing"],
            ["Jaundice", "After 24 h, spares palms and soles", "First 24 h, palms and soles"],
            ["Weight", "Loses up to 10%, regains by day 14", "Under 1800 g"],
            ["Cord", "Dry, falls by day 5-10", "Spreading redness, pus"],
          ],
        },
      ],
      remember: [
        "**3-7-14-21-28-42**, plus day 1 for a home birth.",
        "**HBYC 3-6-9-12-15** months; HBNC is days 1-42.",
        "**Code 81, Steps 89, Innocenti 90, BFHI 91, revised 2018.**",
        "Old step 9 banned pacifiers; **new step 9 counsels**.",
        "**Kerala 2002**: first baby-friendly state in the world.",
        "**IMS Act**: no promotion of substitutes for children under 2 years.",
        "**Immediate KMC under 2000 g** saves about a quarter of deaths (WHO 2022).",
      ],
    },
  },
};

export default revision;
