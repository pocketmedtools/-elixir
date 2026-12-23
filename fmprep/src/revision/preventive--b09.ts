import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-nutrition-assessment": {
    checked: "2026-10",
    updated: [
      "NFHS-6 (2023-24, released 2026): stunting 29.3%, wasting 19.0%, underweight 31.8%",
      "WHO 2023 wasting guideline and MoWCD 2023 protocol for malnutrition in children",
      "WHO 2024 haemoglobin cut-offs: 10.5 g/dL at 6-23 months and in the second trimester",
      "Lancet Commission 2025: preclinical and clinical obesity",
    ],
    master: {
      heading: "Nutritional assessment in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Systematic measurement of nutritional status to find who, how severe and why"],
        ["Methods", "ABCD: anthropometry, biochemical, clinical, dietary; plus ecological, functional and vital statistics"],
        ["Survey or surveillance", "Survey: one-time prevalence. Surveillance: continuous. Growth monitoring: one child over time"],
        ["Child indices", "Weight-for-height wasting; height-for-age stunting; weight-for-age underweight; below -2 SD, severe below -3 SD"],
        ["SAM", "Weight-for-height below -3 SD, MUAC under 11.5 cm, or bilateral pitting oedema"],
        ["Adult", "BMI under 18.5 thin, 23 overweight, 25 obese; waist 90 cm men, 80 cm women"],
        ["Biochemical", "Hb, ferritin with CRP, retinol under 20 microgram/dL, urinary iodine 100-199 microgram/L adequate"],
        ["Clinical", "Hair, Bitot spots, tongue, gums, skin, goitre, rosary, oedema - late signs"],
        ["Diet survey", "Balance sheet, inventory, 7-day weighment, 24-hour recall, food frequency"],
        ["Analysis", "Consumption unit, Indian Food Composition Tables, EAR for groups, RDA for a person"],
        ["Survey steps", "Objective, 30-cluster sample, standardise, consent, measure, WHO Anthro, report, refer"],
        ["Thresholds", "Wasting 15% or more and stunting 30% or more are very high"],
        ["Action", "Complicated SAM to NRC; uncomplicated to the anganwadi; feeding advice, IFA, deworming"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing a child of 6-59 months in the community",
        steps: [
          { label: "Confirm age, check oedema, measure MUAC", detail: "Left arm, midpoint, relaxed" },
          { label: "Weigh and measure; plot on the WHO chart", detail: "Length under 2 years, height from 2 years" },
          { label: "SAM present?", detail: "WHZ below -3, MUAC under 11.5 cm or oedema", tone: "decision" },
          { label: "Complication or failed appetite test: NRC", detail: "Same-day referral", tone: "warn" },
          { label: "SAM, well, eating: community care", detail: "Energy-dense food, amoxicillin, weekly review" },
          { label: "MAM or falling curve", detail: "Extra meal, treat illness, review in 2 weeks" },
          { label: "Normal", detail: "Praise, feeding advice, next weight in 1 month", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Community nutrition survey",
        steps: [
          { label: "Define objective and population", detail: "Wasting in children 6-59 months, one block" },
          { label: "Sample", detail: "Z2pq/L2 x design effect; 30 clusters by PPS" },
          { label: "Train and standardise measurers", detail: "Two readings, daily scale check" },
          { label: "Consent and measure", detail: "ABCD form; refer sick children on the spot", tone: "warn" },
          { label: "Analyse", detail: "WHO Anthro; drop impossible Z-scores" },
          { label: "Compare with WHO thresholds", detail: "Wasting 15% or more is very high", tone: "decision" },
          { label: "Act, share and repeat in the same season", detail: "ICDS, health team, panchayat", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which diet survey method?",
        root: "Who or what is being studied?",
        arms: [
          { label: "Nation", steps: ["Food balance sheet", "Household expenditure survey"] },
          { label: "Institution", steps: ["Inventory or log-book", "Opening + purchase - closing stock"] },
          { label: "Household", tone: "good", steps: ["Weighment of raw food", "7 days", "Intake per consumption unit"] },
          { label: "Person", tone: "decision", steps: ["24-hour recall on 2-3 days", "Food frequency questionnaire", "Diet history in the clinic"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Methods are **ABCD**: anthropometry, biochemical, clinical, dietary.",
            "**Survey** gives prevalence once; **surveillance** is continuous.",
            "NFHS-6: **29.3% stunted, 19.0% wasted, 31.8% underweight**.",
            "Adults overweight or obese: **women 30.7%, men 27.3%**.",
            "NFHS-6 fact sheet has **no anaemia figure**; quote NFHS-5.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Immediate**: poor diet and disease.",
            "**Underlying**: food insecurity, poor care, unhealthy home and services.",
            "**Basic**: resources, norms and governance.",
            "Late or watery **complementary feeding** is the common Indian cause.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Order of change: **low intake, low stores, poor function, clinical signs**.",
            "Diet survey finds the first stage; **clinical signs come last**.",
            "**Wasting** is fast and reversible; **stunting** is slow and hard to reverse.",
            "**Albumin** shows inflammation more than nutrition.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Z-score** = (observed - median) / SD.",
            "**Weight-for-height**: wasting. **Height-for-age**: stunting. **Weight-for-age**: underweight.",
            "Below **-2 SD** is moderate; below **-3 SD** is severe.",
            "**SAM**: WHZ below -3, MUAC under 11.5 cm or oedema.",
            "Wasting **15% or more** is a very high burden.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Length** lying under 2 years; **height** standing from 2 years.",
            "**MUAC** on the left arm at the midpoint, arm relaxed.",
            "Press both feet for **3 seconds** to look for oedema.",
            "**Bitot spots**: vitamin A. **Bleeding gums**: vitamin C.",
            "**Rosary**: vitamin D. **Casal necklace**: niacin.",
            "**Flag sign** in hair suggests protein-energy malnutrition.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Ferritin** low: under 12 below 5 years, under 15 microgram/L later.",
            "Always read ferritin with **CRP**.",
            "**Retinol** under 20 microgram/dL is low.",
            "**Median urinary iodine** 100-199 microgram/L is adequate.",
            "**24-hour recall** is quick; repeat on 2-3 days.",
            "**Raw weighment** for 7 days suits Indian households.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**MAM**: extra meal, treat illness, review in 2 weeks.",
            "**Uncomplicated SAM**: community care with weekly review.",
            "**Complicated SAM**: Nutrition Rehabilitation Centre the same day.",
            "Give **IFA, deworming and vitamin A** by age.",
            "Teach with the family's own **katori and local food**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: MUAC under 23 cm is a risk.",
            "**Elderly**: MNA-SF 0-7 means malnourished.",
            "**Inpatients**: GLIM needs one phenotypic and one aetiological criterion.",
            "**Refeeding risk**: thiamine first, start about 10 kcal/kg/day.",
            "**Indian adults**: BMI 23 overweight, 25 obese.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Oedema**, lethargy or no appetite in a thin child needs admission.",
            "**Corneal haze**: vitamin A now and refer.",
            "Adult BMI **under 16** or loss over **10% in 6 months**: investigate urgently.",
            "No gain on feeding: look for **TB, HIV and coeliac disease**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2023** covers infants at risk of poor growth and development.",
            "**WHO 2024** lowered the Hb limit to 10.5 g/dL at 6-23 months.",
            "**Lancet 2025** separates preclinical from clinical obesity.",
            "**ICMR-NIN 2020** gives EAR and RDA for Indians.",
          ],
        },
      ],
      tables: [
        {
          heading: "Supplements and drugs after assessment",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Iron (child)", "3 mg/kg/day elemental oral", "2-3 months", "Not in SAM until weight gain starts"],
            ["Albendazole", "200 mg at 1-2 years; 400 mg later, oral", "Single dose, twice a year", "Avoid in first trimester"],
            ["Vitamin A (eye signs)", "2 lakh IU oral; 1 lakh at 6-12 months", "Days 1, 2 and 14", "Vomiting, bulging fontanelle"],
            ["Amoxicillin (SAM)", "15 mg/kg oral 8-hourly", "5-7 days", "Rash; penicillin allergy"],
            ["Zinc", "20 mg oral; 10 mg at 2-6 months", "14 days", "Vomiting"],
            ["Thiamine", "100 mg daily before feeding", "5-7 days or more", "Higher dose if Wernicke suspected"],
          ],
        },
        {
          heading: "Child indices",
          columns: ["Index", "Low value means", "Time scale", "Use"],
          rows: [
            ["Weight-for-height", "Wasting", "Weeks", "Acute need, emergency"],
            ["Height-for-age", "Stunting", "Months to years", "Long-term progress"],
            ["Weight-for-age", "Underweight", "Mixed", "Growth monitoring"],
            ["MUAC", "SAM or MAM", "Weeks", "Quick field screening"],
          ],
        },
        {
          heading: "EAR and RDA",
          columns: ["Feature", "EAR", "RDA"],
          rows: [
            ["Covers", "50% of healthy people", "97.5% of healthy people"],
            ["Use", "Assess a group", "Plan for a person"],
            ["Relation", "Average need", "EAR + 2 SD"],
            ["Common mistake", "Using it as a target for one person", "Using it to judge a group"],
          ],
        },
      ],
      remember: [
        "**ABCD**, then E for ecological and F for functional.",
        "**Wasting weeks, stunting years.**",
        "MUAC: **11.5 and 12.5 cm** are the two numbers.",
        "**Sedentary man = 1.0 consumption unit**; sedentary woman 0.8.",
        "**Nation, institution, household, person**: balance sheet, inventory, weighment, recall.",
        "**EAR for everybody, RDA for one body.**",
        "Repeat a survey in the **same season**, or the result misleads.",
      ],
    },
  },
  "preventive-rmncha-plus": {
    checked: "2026-10",
    updated: [
      "SUMAN Roadmap 2030 (June 2026), anchored in RMNCAH+N",
      "SRS 2024: IMR 24, NMR 18, under-five mortality 28; SRS 2021-23: MMR 88",
      "NFHS-6 (2023-24): coverage and family planning figures",
      "WHO-FIGO-ICM 2025: new PPH criteria and MOTIVE bundle",
      "HPV vaccine for girls aged 14 from February 2026",
    ],
    master: {
      heading: "RMNCH+A in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Life-cycle strategy of the MoHFW, February 2013, under NHM; now RMNCAH+N"],
        ["Plus means", "Adolescence; links with other services; links between home, community and facility"],
        ["Continuum", "Two dimensions: life stage and place of care"],
        ["Goals 2017", "IMR 25, MMR 100, TFR 2.1"],
        ["Now", "MMR 88 (SRS 2021-23); NMR 18, IMR 24, U5MR 28, TFR 1.9 (SRS 2024)"],
        ["Targets 2030", "MMR below 70, NMR 12 or less, U5MR 25 or less; INAP single-digit NMR and stillbirth rate"],
        ["5 x 5 matrix", "Five interventions each for R, M, N, C and A"],
        ["Priority districts", "184 High Priority Districts; gap analysis and scorecard"],
        ["Maternal", "4 ANC, IFA 180 days, PMSMA on the 9th, skilled birth, postnatal visits"],
        ["Newborn", "Breastfeed in 1 hour, KMC, NBCC-NBSU-SNCU, HBNC visits"],
        ["Child", "HBYC, UIP, ORS-zinc, SAANS, RBSK 4 Ds"],
        ["Adolescent", "RKSK six priorities, peer educator, clinic, WIFS, HPV vaccine"],
        ["Family physician", "One visit, many services; line-list, stabilise, refer, follow up, record"],
      ],
    },
    flows: [
      {
        kind: "cycle",
        heading: "Continuum of care through the life cycle",
        caption: "At each stage link home, sub-centre or PHC, and referral hospital",
        steps: [
          { label: "Adolescent", detail: "WIFS, HPV vaccine at 14, clinic, prevent early marriage" },
          { label: "Pre-pregnancy and spacing", detail: "Contraception, folic acid 400 microgram" },
          { label: "Pregnancy", detail: "4 or more ANC, IFA, calcium, Td, PMSMA", tone: "decision" },
          { label: "Birth", detail: "Skilled birth, oxytocin 10 IU IM, resuscitation", tone: "warn" },
          { label: "Postnatal", detail: "Days 3, 7, 42; HBNC; PPIUCD" },
          { label: "Infant and child", detail: "Breastfeeding, UIP, HBYC, IMNCI, RBSK", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "PPH after vaginal birth - the emergency link",
        steps: [
          { label: "Measure blood loss with a calibrated drape", detail: "Check pulse and BP" },
          { label: "PPH present?", detail: "300 mL or more with abnormal signs, or 500 mL or more", tone: "decision" },
          { label: "Call for help; start MOTIVE at once", detail: "Massage, oxytocic, TXA 1 g IV, IV fluids, examination", tone: "warn" },
          { label: "Still bleeding?", detail: "Balloon or anti-shock garment; second TXA after 30 minutes", tone: "decision" },
          { label: "Transfer to FRU with blood", detail: "Call ahead; companion and note go along" },
          { label: "Follow up", detail: "Hb, IFA, contraception, debrief", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "RMNCH+A: five areas and lead interventions",
        root: "RMNCH+A 5 x 5 matrix",
        arms: [
          { label: "Reproductive", steps: ["PPIUCD and IUCD", "Home contraceptives", "Safe abortion", "Sterilisation"] },
          { label: "Maternal", steps: ["Early ANC", "High-risk line list", "Delivery points and FRU", "Death review"] },
          { label: "Newborn", tone: "warn", steps: ["Early breastfeeding", "HBNC", "Resuscitation", "SNCU"] },
          { label: "Child", steps: ["Feeding and IFA", "ORS-zinc", "Pneumonia care", "Immunisation", "RBSK"] },
          { label: "Adolescent", tone: "good", steps: ["Peer educators", "Friendly clinics", "WIFS", "Menstrual hygiene"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**RMNCH+A** was launched in February 2013 under the NHM.",
            "It follows a **life-cycle approach** with a continuum of care.",
            "**Plus**: adolescence, service links and level links.",
            "With nutrition it is written **RMNCAH+N**.",
            "**MMR 88**; **NMR 18, IMR 24** per 1,000 live births.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Mothers die of **haemorrhage, hypertension and sepsis**.",
            "Newborns die of **prematurity, asphyxia and infection**.",
            "Children die of **pneumonia and diarrhoea**.",
            "**Three delays**: deciding, reaching and receiving care.",
            "Risky births: **too early, too late, too close, too many**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "An anaemic girl becomes a small mother with a **small baby**.",
            "Adolescence is the **second chance** to break this cycle.",
            "Most deaths fall in the **first day and first week**.",
            "**Spacing of 24 months or more** helps mother and child.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Five areas: **reproductive, maternal, newborn, child, adolescent**.",
            "**5 x 5 matrix**: five high-impact interventions for each area.",
            "**184 High Priority Districts** received extra support.",
            "Goals for 2017: **IMR 25, MMR 100, TFR 2.1**.",
            "2030: **MMR below 70 and NMR 12 or less**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Reproductive**: PPIUCD within 48 hours, Antara, Chhaya, safe abortion.",
            "**Maternal**: four or more ANC visits and PMSMA on the 9th.",
            "**Newborn**: breastfeed within 1 hour and give kangaroo care if small.",
            "**Child**: vaccines, ORS with zinc, amoxicillin for pneumonia, RBSK.",
            "**Adolescent**: weekly iron, peer educator, friendly clinic, HPV vaccine.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**PPH**: 300 mL with abnormal signs, or 500 mL alone.",
            "Give the **MOTIVE** bundle together, not step by step.",
            "**Eclampsia**: magnesium sulphate loading dose before referral.",
            "**Sick newborn**: antibiotic, warmth and glucose before transfer.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Under 18 and pregnant**: care first, and report under POCSO.",
            "**HIV, syphilis, hepatitis B**: test early and protect the newborn.",
            "**Remote areas**: birth waiting home and misoprostol 600 microgram.",
            "**Migrants**: carry the MCP card and U-WIN record.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**BP 160/110** or more, fits or severe headache in pregnancy.",
            "**Hb under 7 g/dL** in pregnancy needs an FRU.",
            "Newborn breathing **60 or more** a minute or not feeding.",
            "Child who **cannot drink** or has fits.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**HBNC** days: 3, 7, 14, 21, 28 and 42.",
            "**HBYC** months: 3, 6, 9, 12 and 15.",
            "Mother: postnatal checks on **days 3, 7 and 42**.",
            "Track with **HMIS, RCH portal and U-WIN**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**SUMAN Roadmap 2030** was launched in June 2026.",
            "**NFHS-6**: institutional births 90.6%, four ANC visits 65.2%.",
            "Exclusive breastfeeding **fell to 55.8%**.",
            "Modern contraception **fell to 52.7%**; unmet need is 8.5%.",
            "**HPV vaccine** at 14 years began in February 2026.",
          ],
        },
      ],
      tables: [
        {
          heading: "Essential drugs along the continuum",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["IFA", "60 mg iron + 500 microgram FA oral daily", "180 days in pregnancy, 180 after", "Constipation; separate from calcium"],
            ["Oxytocin", "10 IU IM within 1 minute of birth", "Single dose", "No rapid IV bolus"],
            ["Tranexamic acid", "1 g IV over 10 minutes", "Within 3 h; may repeat once", "Avoid with thrombosis"],
            ["Magnesium sulphate", "4 g IV + 10 g IM", "5 g IM every 4 h for 24 h", "Knee jerk, breathing, urine; calcium gluconate"],
            ["Dexamethasone", "6 mg IM every 12 h", "4 doses, 24-34 weeks", "Raises glucose"],
            ["DMPA (Antara)", "150 mg IM", "Every 3 months", "Irregular bleeding"],
          ],
        },
        {
          heading: "Programmes easily confused",
          columns: ["Pair", "First", "Second"],
          rows: [
            ["JSY and JSSK", "JSY: cash", "JSSK: free services"],
            ["RBSK and RKSK", "RBSK: 0-18 years, 4 Ds", "RKSK: 10-19 years, six priorities"],
            ["HBNC and HBYC", "HBNC: up to 42 days", "HBYC: 3-15 months"],
            ["LaQshya and SUMAN", "LaQshya: labour room quality", "SUMAN: assured, free, respectful care"],
          ],
        },
        {
          heading: "Indicators and targets",
          columns: ["Indicator", "Now", "2030 target"],
          rows: [
            ["MMR per lakh live births", "88", "Below 70"],
            ["NMR per 1,000", "18", "12 or less"],
            ["Under-five mortality per 1,000", "28", "25 or less"],
            ["TFR", "1.9", "2.1 achieved"],
          ],
        },
      ],
      remember: [
        "**Draw two axes**: life stage and place of care.",
        "**Plus has three meanings**, not one.",
        "**4 Ds**: Defects, Deficiencies, Diseases, Developmental delays.",
        "**MOTIVE**: Massage, Oxytocic, TXA, IV fluids, Examination and escalation.",
        "**MMR is per lakh**; NMR and IMR are per thousand.",
        "Nearly **73% of infant deaths** are neonatal.",
        "End with **one girl followed from 14 years to motherhood**.",
      ],
    },
  },
};

export default revision;
