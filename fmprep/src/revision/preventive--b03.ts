import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-health-indicators": {
    checked: "2026-10",
    updated: [
      "SRS Statistical Report 2021 (released 2025): IMR 27, NMR 19, U5MR 31, CDR 7.5, TFR 2.0.",
      "SRS Special Bulletin on MMR 2019-21: MMR 93 per 100,000 live births.",
      "WHO/UN MMEIG Trends in maternal mortality 2000-2023 (2025): global MMR 197, about 260,000 deaths.",
      "UNDP Human Development Report 2025: India HDI 0.685, rank 130 of 193.",
      "Registration of Births and Deaths (Amendment) Act 2023: digital birth certificate as single proof of date of birth.",
      "NITI Aayog MPI discussion paper 2024: multidimensional poverty 11.28% in 2022-23.",
    ],
    master: {
      heading: "Master revision table - Health indicators",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "A **measurable variable reflecting community health** and its change over time; ideal indicator is **valid, reliable, sensitive, specific, feasible, relevant**."],
        ["Classification", "Park's 12 groups: **mortality, morbidity, disability, nutrition, health care delivery, utilisation, social and mental health, environmental, socio-economic, health policy, quality of life, others**."],
        ["Crude and specific mortality", "**CDR** per 1000 mid-year population (age-confounded); age- and cause-specific rates; **life expectancy** (India 70.0, SRS 2016-20)."],
        ["Proportional measures", "**CFR** = deaths/cases x 100 (killing power); **proportional mortality** = cause deaths/all deaths x 100 (relative importance, not risk)."],
        ["Standardisation", "**Direct** (study rates on standard population) and **indirect** (SMR = observed/expected x 100; over 100 = excess)."],
        ["Infant and child", "**IMR** (best single indicator), NMR under 28 days, PMR (stillbirths 28 wk+ plus deaths under 7 days), U5MR, child mortality rate 1-4 years - all per 1000 **live births** except child mortality."],
        ["Maternal", "Maternal death within **42 days**, not accidental; **MMR per 100,000 live births**; maternal mortality rate per women 15-49; direct vs indirect causes."],
        ["Morbidity", "**Incidence** (risk), **prevalence** (burden), P = I x D; notification, attendance, admission, length of stay, work-loss."],
        ["Disability and burden", "**Sullivan's index** (most advanced), **HALE**, **DALY = YLL + YLD**, QALY for cost-utility."],
        ["Composite indices", "**PQLI** = IMR + LE at 1 + literacy (no income); **HDI** = LE, schooling, GNI (geometric mean); India HDI 0.685."],
        ["Indian data", "**SRS** dual record system; CRS and **MCCD** (about a fifth certified); NFHS-5; HMIS; MDSR; CDR."],
        ["Current numbers", "**IMR 27, NMR 19, U5MR 31** (SRS 2021); **MMR 93** (SRS 2019-21); global MMR 197 (2023)."],
        ["Targets", "SDG 2030: **MMR under 70, NMR 12 or less, U5MR 25 or less**; NHP 2017: NMR 16 and U5MR 23 by 2025."],
        ["Exam trap", "Denominator for IMR, NMR, U5MR, MMR is **live births**; stillbirth rate uses **total births**."],
      ],
    },
    flows: [
      {
        kind: "branch",
        heading: "Classification of health indicators",
        root: "Health indicators",
        arms: [
          { label: "Mortality", steps: ["CDR, life expectancy", "IMR, NMR, PMR, U5MR", "MMR, CFR, proportional mortality"] },
          { label: "Morbidity", steps: ["Incidence, prevalence", "Notification, attendance, admission", "Length of stay, work-loss"] },
          { label: "Disability", steps: ["Bed-disability and work-loss days", "Sullivan's index, HALE", "DALY"] },
          { label: "Service and policy", steps: ["Doctor-population, bed ratios", "Utilisation: immunisation, ANC, CPR", "Health spending share of GDP"] },
          { label: "Composite", tone: "good", steps: ["PQLI", "HDI", "MPI, GII"] },
        ],
      },
      {
        kind: "flow",
        heading: "Timeline of early-life mortality indicators",
        caption: "Each period names its own rate; all use live births as denominator except the stillbirth rate.",
        steps: [
          { label: "28 weeks gestation to birth", detail: "Stillbirths (late fetal deaths) - stillbirth rate per 1000 total births" },
          { label: "Birth to under 7 days", detail: "Early neonatal; plus stillbirths = perinatal mortality", tone: "decision" },
          { label: "7 to 27 days", detail: "Late neonatal; under 28 days = NMR (India 19)" },
          { label: "28 days to under 1 year", detail: "Post-neonatal - exogenous causes; under 1 year = IMR (India 27)" },
          { label: "1 to 4 years", detail: "Child mortality rate per 1000 children 1-4" },
          { label: "Under 5 years", detail: "U5MR per 1000 live births (India 31); SDG target 25", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Look-alike indicators",
        columns: ["Indicator", "Denominator", "Measures"],
        rows: [
          ["Maternal mortality ratio", "Live births x 100,000", "Risk per pregnancy"],
          ["Maternal mortality rate", "Women 15-49", "Risk plus fertility"],
          ["Case fatality rate", "Cases of the disease", "Killing power"],
          ["Proportional mortality", "All deaths", "Relative importance of a cause"],
          ["Incidence", "Population at risk, over time", "Risk of new disease"],
          ["Prevalence", "Total population, at a point", "Burden of disease"],
          ["PQLI", "Scaled 0-100", "IMR, LE at 1, literacy; no income"],
          ["HDI", "Scaled 0-1", "LE, schooling, GNI; no IMR"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **health indicator** is a measurable variable reflecting a community's health and its change over time.",
            "Ideal indicator: **valid, reliable, sensitive, specific, feasible and relevant**.",
            "A **rate** has a population at risk and time; a **ratio** compares two separate quantities.",
            "Annual rates use the **mid-year population** as denominator.",
            "An **index** combines several indicators into one number, such as PQLI or HDI.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Park lists **12 groups**, from mortality and morbidity to health policy and quality of life.",
            "**Utilisation rates** include full immunisation, ANC, contraceptive prevalence and bed occupancy.",
            "**Nutrition indicators**: under-five anthropometry, height at school entry, low birth weight proportion.",
            "**Health policy indicator**: share of GDP spent on health; India about 1.84% (NHA 2021-22).",
          ],
        },
        {
          title: "Mortality indicators",
          points: [
            "**CDR** is simple but confounded by age structure.",
            "**IMR** is the best single indicator of community health and living standards.",
            "**PMR** counts stillbirths from 28 weeks plus deaths under 7 days.",
            "**CFR** shows killing power; **proportional mortality** shows relative importance, not risk.",
            "**SMR** = observed over expected deaths x 100; above 100 means excess deaths.",
            "Maternal death is within **42 days**, from pregnancy causes, never accidental.",
            "**MMR** uses live births x 100,000 as denominator.",
          ],
        },
        {
          title: "Morbidity and disability indicators",
          points: [
            "**Incidence** measures risk; **prevalence** measures burden.",
            "Prevalence equals **incidence x duration** in a steady state.",
            "Other morbidity data: notification, OPD attendance, admissions, length of stay, work-loss.",
            "**Sullivan's index**: life expectancy free of disability; the most advanced indicator.",
            "**DALY = YLL + YLD**; age weights were dropped after 2010.",
          ],
        },
        {
          title: "Composite indices",
          points: [
            "**PQLI**: infant mortality, life expectancy at age 1, literacy; no income.",
            "**HDI**: life expectancy, schooling, GNI per capita; geometric mean since 2010.",
            "India **HDI 0.685, rank 130** in HDR 2025.",
            "**Gender Inequality Index** includes MMR and adolescent birth rate.",
          ],
        },
        {
          title: "Indian data sources",
          points: [
            "**SRS** is a dual record system: continuous enumeration plus half-yearly survey.",
            "SRS gives official IMR, NMR, U5MR, TFR, and three-year pooled **MMR**.",
            "**MCCD** covers only about a fifth of registered deaths.",
            "**NFHS-5** gives district-level nutrition and coverage indicators.",
            "**MDSR** reviews every maternal death; notify within 24 hours.",
          ],
        },
        {
          title: "MCH indicators and targets",
          points: [
            "India: **IMR 27, NMR 19, U5MR 31** per 1000 live births (SRS 2021).",
            "India **MMR 93** per 100,000 live births (SRS 2019-21).",
            "About **70% of infant deaths** are neonatal.",
            "SDG 2030: **MMR under 70, NMR 12, U5MR 25**.",
            "NFHS-5: institutional births 88.6%, full immunisation 76.4%, stunting 35.5%.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**SRS 2021** report released in 2025; CDR rose to 7.5 from COVID-19 deaths.",
            "Global MMR **197** in 2023 (WHO MMEIG 2025); progress stalled since 2016.",
            "**RBD Amendment Act 2023**: digital birth certificate as single date-of-birth proof.",
            "**ICD-11** in force since 2022; maternal death definition unchanged.",
          ],
        },
      ],
      tables: [
        {
          heading: "Interventions that lower MCH mortality",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Iron-folic acid", "60 mg iron + 500 mcg folic acid orally daily", "180 days antenatal, 180 days postpartum", "Constipation, gastric upset, black stools"],
            ["Oxytocin", "10 IU IM within 1 minute of birth", "Single dose (AMTSL)", "Water intoxication with large infusions"],
            ["Magnesium sulfate", "4 g IV + 10 g IM, then 5 g IM 4-hourly", "24 hours after delivery or last fit", "Check reflexes, respiration, urine output"],
            ["Dexamethasone", "6 mg IM 12-hourly x 4", "One course at 24-34 weeks", "Avoid with chorioamnionitis"],
            ["ORS + zinc", "ORS ad lib; zinc 10-20 mg orally daily", "Zinc 14 days", "Vomiting; keep feeding"],
            ["Vitamin A", "1 lakh IU at 9 months, then 2 lakh IU orally", "6-monthly to 5 years", "Vomiting, raised ICP in overdose"],
          ],
        },
        {
          heading: "Mortality formulas",
          columns: ["Indicator", "Numerator", "Denominator"],
          rows: [
            ["IMR", "Deaths under 1 year", "Live births x 1000"],
            ["NMR", "Deaths under 28 days", "Live births x 1000"],
            ["PMR", "Stillbirths 28 wk+ plus deaths under 7 days", "Live births x 1000"],
            ["U5MR", "Deaths under 5 years", "Live births x 1000"],
            ["MMR", "Maternal deaths", "Live births x 100,000"],
            ["CFR", "Deaths from the disease", "Cases x 100"],
            ["SMR", "Observed deaths", "Expected deaths x 100"],
          ],
        },
        {
          heading: "Composite indices compared",
          columns: ["Index", "Components", "Note"],
          rows: [
            ["PQLI", "IMR, LE at 1, literacy", "0-100; no income"],
            ["HDI", "LE at birth, schooling, GNI PPP", "0-1; India 0.685"],
            ["Sullivan's index", "LE minus disability duration", "Most advanced indicator"],
            ["DALY", "YLL + YLD", "Healthy years lost"],
            ["HALE", "LE weighted for health state", "Years in full health"],
          ],
        },
      ],
      remember: [
        "**IMR = best single indicator**; Sullivan's index = most advanced.",
        "Live births is the denominator for IMR, NMR, PMR, U5MR and MMR.",
        "**PQLI** has no income; **HDI** has no IMR.",
        "Ideal indicator mnemonic **VR SS FR**: valid, reliable, sensitive, specific, feasible, relevant.",
        "**P = I x D**: longer survival without cure raises prevalence.",
        "SDG 2030: **70 / 12 / 25** for MMR, NMR and U5MR.",
        "India now: **IMR 27, NMR 19, U5MR 31, MMR 93**.",
      ],
    },
  },
};

export default revision;
