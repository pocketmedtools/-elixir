import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "infectious-fever-hiv-prep-testing": {
    checked: "2026-10",
    updated: [
      "WHO Consolidated Guidelines on HIV Testing Services 2019: three-test algorithm for all countries, Western blot dropped, self-testing and social network testing.",
      "WHO 2022: CAB-LA every 2 months recommended for PrEP; double loading dose and 7-day rule for daily oral PrEP; differentiated PrEP delivery.",
      "WHO July 2025: twice-yearly lenacapavir recommended for PrEP; HIV rapid tests allowed to start and monitor long-acting PrEP.",
      "US FDA June 2025 approval of lenacapavir for PrEP (PURPOSE 1 and 2 trials); CDC 2025 added it to US recommendations.",
      "CDC PrEP Clinical Practice Guideline 2021: tell all sexually active adults about PrEP; TAF/FTC not for receptive vaginal sex.",
      "WHO 2023 policy brief: viral load under 200 copies/mL means zero sexual transmission (U=U).",
      "WHO 2024 PEP guidelines: planned PEP-to-PrEP transition for people with ongoing risk.",
    ],
    master: {
      heading: "HIV testing, counselling and PrEP on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**HTS** = pre-test information + validated algorithm + post-test counselling + **linkage**; **PrEP** = ARVs taken by HIV-negative people before exposure."],
        ["Burden", "India HIV Estimates 2023: **25.4 lakh PLHIV**, prevalence **0.20%**, about 68,000 new infections; NE states highest; key populations PWID, TG, MSM, FSW."],
        ["5 Cs", "**Consent, Confidentiality, Counselling, Correct results, Connection**."],
        ["Approaches", "Client-initiated (ICTC), **PITC** (TB, STI, ANC opt-out, indicator conditions), community screening, **self-testing**, index/partner testing."],
        ["Testing strategy", "**Strategy I** for blood safety only; **Strategy III** for diagnosis over 18 months: **A1 sensitive, A2 and A3 specific**, all reactive = positive."],
        ["Discordant results", "**Indeterminate**; retest in **14-28 days**, send to SRL for NAT; never call positive on one test."],
        ["Window period", "Eclipse 10 days; **NAT 10-33 d**, **4th-gen 18-45 d**, antibody 23-90 d; retest at 3 months."],
        ["Infants", "Under 18 months: **HIV-1 DNA PCR** (DBS) from 6 weeks under EID."],
        ["Counselling", "Written consent (**HIV/AIDS Act 2017**); negative - window, condoms, PrEP; positive - private, support, **same-day ART linkage**, partner notification."],
        ["PrEP indications", "Partner not suppressed, recent STI, condomless sex with unknown status, sex work, PWID, **repeated PEP**, anyone who asks."],
        ["Oral PrEP", "**TDF/FTC or TDF/3TC daily**, double dose day 1; protection 2 h (anal) or **7 days** (vaginal); **2-1-1** for anal sex only."],
        ["Long-acting PrEP", "**CAB-LA 600 mg IM** at 0, 1 month then every 2 months; **lenacapavir 927 mg SC every 6 months** after oral loading."],
        ["Work-up and monitoring", "HIV test before start and every **3 months**; creatinine (**CrCl 60+ for TDF**), HBsAg, STI screen, pregnancy test."],
        ["Problems", "Reactive test on PrEP: continue, viral load + genotype, ART centre; **acute HIV** risks M184V/K65R/INSTI resistance."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "NACO three-test strategy for HIV diagnosis",
        caption: "For anyone above 18 months; under 18 months use DNA PCR",
        steps: [
          { label: "Pre-test information and written consent", detail: "5 Cs; right to refuse; confidentiality" },
          { label: "A1 rapid test (highest sensitivity)", detail: "At F-ICTC, PHC or stand-alone ICTC", tone: "decision" },
          { label: "A1 non-reactive: report negative", detail: "Retest at 3 months if recent exposure; offer PrEP", tone: "good" },
          { label: "A1 reactive: A2 and A3 at stand-alone ICTC", detail: "Different antigens or principles, high specificity" },
          { label: "All three reactive: HIV positive", detail: "Post-test counselling; same-day link to ART centre", tone: "warn" },
          { label: "Discordant: indeterminate", detail: "Retest in 14-28 days; send to SRL for NAT", tone: "decision" },
        ],
      },
      {
        kind: "flow",
        heading: "Starting and running PrEP",
        steps: [
          { label: "Assess risk or request", detail: "Any person who asks is eligible", tone: "decision" },
          { label: "Exposure in last 72 hours?", detail: "Yes: give 28-day PEP first, then move to PrEP", tone: "warn" },
          { label: "Exclude acute HIV", detail: "Flu-like illness: NAT or 4th-gen; defer PrEP", tone: "warn" },
          { label: "Same-day HIV test negative", detail: "Also creatinine, HBsAg, syphilis, pregnancy test" },
          { label: "Choose product", detail: "Daily oral, 2-1-1 (anal sex), CAB-LA every 2 months, lenacapavir every 6 months" },
          { label: "Follow up", detail: "1 month, then every 3 months with HIV test and refill", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "PrEP vs PEP vs ART",
        columns: ["Feature", "PrEP", "PEP", "ART"],
        rows: [
          ["Who", "HIV-negative, ongoing risk", "HIV-negative, single exposure", "Living with HIV"],
          ["Start", "Before exposure", "Within 72 hours", "Within 7 days of diagnosis"],
          ["Drugs", "TDF/FTC; CAB-LA; lenacapavir", "TLD", "TLD"],
          ["Duration", "While at risk", "28 days", "Lifelong"],
          ["Monitoring", "HIV test every 3 months", "HIV test at 3 months", "Viral load at 6 months, then yearly"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**HIV testing services** mean information, testing, counselling and linkage, not just a test.",
            "**PrEP** is antiretroviral use by an HIV-negative person before a possible exposure.",
            "India has about **25.4 lakh** people living with HIV; adult prevalence is about **0.20%**.",
            "Highest prevalence is in **Mizoram, Nagaland and Manipur**; key populations carry most infections.",
            "The weakest step of **95-95-95** is the first: people knowing their status.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Strategy I** is a single test for blood safety and surveillance only.",
            "**Strategy III** is for diagnosis: three rapid tests of different principles, all reactive.",
            "**A1** has the highest sensitivity; **A2 and A3** have the highest specificity.",
            "Fourth-generation assays detect **p24 antigen plus antibody**; Western blot is no longer used.",
            "PrEP products: **daily oral**, event-driven oral, monthly ring, CAB-LA and lenacapavir injections.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Offer testing in **TB, STI, pregnancy**, hepatitis and indicator conditions like zoster or thrush.",
            "**Key populations**: sex workers, MSM, transgender people, people who inject drugs.",
            "PrEP suits partners of **unsuppressed PLHIV**, recent STI, sex work and repeated PEP users.",
            "WHO says offer PrEP to **anyone who asks**; asking signals risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Eclipse period** of about 10 days: no test detects infection.",
            "RNA appears first, then **p24 antigen**, then IgM and IgG antibodies.",
            "**Acute HIV** has the highest viral load and is most infectious.",
            "Tenofovir protects rectal tissue in **2 hours** but vaginal tissue only after **7 days**.",
            "PrEP during unrecognised acute HIV selects **M184V, K65R** or integrase mutations.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**A1 non-reactive** means negative; retest at 3 months if exposure is recent.",
            "**Discordant results** are indeterminate; retest in 14-28 days and send to the SRL.",
            "Infants under 18 months need **HIV-1 DNA PCR** because maternal antibody persists.",
            "Before PrEP: HIV test, **creatinine**, HBsAg, syphilis serology and pregnancy test.",
            "TDF needs creatinine clearance of **60 mL/min** or more; TAF allows 30 or more.",
            "A reactive **self-test** is only screening and must be confirmed by the full algorithm.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Follow the **5 Cs**: consent, confidentiality, counselling, correct results, connection.",
            "**Written consent** is required by the HIV/AIDS Act 2017.",
            "Positive result: tell in private, screen for suicide and violence, **same-day ART linkage**.",
            "Daily oral PrEP: **TDF/FTC or TDF/3TC** one tablet daily, two tablets on day 1.",
            "**2-1-1** for anal sex only: two tablets before, one at 24 hours, one at 48 hours.",
            "Give condoms and STI care with every PrEP prescription.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**CAB-LA** 600 mg IM, two doses a month apart, then every 2 months.",
            "**Lenacapavir** 927 mg SC every 6 months after oral 600 mg on days 1 and 2.",
            "Reactive test on PrEP: continue drugs, send **viral load and genotype**, refer to ART centre.",
            "eGFR under 60 on TDF: switch to **TAF/FTC** or an injectable.",
            "Stop daily PrEP **2 to 7 days** after the last exposure; check HBsAg first.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy and breastfeeding**: oral tenofovir PrEP is safe and recommended if risk continues.",
            "**Hepatitis B**: no event-driven PrEP; do not stop tenofovir abruptly.",
            "**Rifampicin** is contraindicated with cabotegravir and lenacapavir.",
            "Transgender women on hormones should use **daily** PrEP, not 2-1-1.",
            "Adolescents of **35 kg or more** can use PrEP; guardian consents for testing under 18.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer a reactive A1 to the **stand-alone ICTC** the same day.",
            "Oral PrEP: review at **1 month**, then every 3 months with an HIV test.",
            "CAB-LA: HIV test **before each injection**; lenacapavir visits every 6 months.",
            "Key populations retest every **3-6 months**; NACO helpline is **1097**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2019**: three-test algorithm everywhere, self-testing, dual HIV-syphilis test in pregnancy.",
            "**WHO 2022**: CAB-LA added; double loading dose and simplified PrEP delivery.",
            "**WHO 2025**: twice-yearly lenacapavir; rapid tests allowed for long-acting PrEP.",
            "**FDA 2025** approved lenacapavir PrEP after PURPOSE 1 showed zero infections in women.",
            "**WHO 2023**: viral load under 200 copies/mL gives zero sexual transmission.",
          ],
        },
      ],
      tables: [
        {
          heading: "PrEP drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["TDF/FTC or TDF/3TC (daily)", "1 tablet orally daily; 2 tablets day 1", "While at risk; 2-7 days after last exposure", "Nausea early; eGFR fall; HBV flare on stopping"],
            ["TDF/FTC (2-1-1)", "2 tablets before sex, 1 at 24 h, 1 at 48 h", "Per episode", "Anal sex only; not with HBV"],
            ["TAF/FTC", "1 tablet orally daily", "While at risk", "Not for vaginal exposure; weight gain"],
            ["Cabotegravir LA", "600 mg IM gluteal", "Month 0, 1, then every 2 months", "Injection pain; long tail; no rifampicin"],
            ["Lenacapavir", "927 mg SC + 600 mg oral days 1-2", "Every 6 months", "Injection nodules; no rifampicin"],
            ["Dapivirine ring", "25 mg vaginal ring", "Replace monthly", "Women only; about 30% efficacy"],
          ],
        },
        {
          heading: "Tests and window periods",
          columns: ["Test", "Detects", "Positive from", "Use"],
          rows: [
            ["NAT (RNA/DNA PCR)", "Viral nucleic acid", "10-33 days", "Infants, acute HIV, indeterminate"],
            ["4th-generation Ag/Ab", "p24 plus antibody", "18-45 days", "Preferred lab screen"],
            ["Rapid antibody tests", "IgM and IgG", "23-90 days", "ICTC three-test strategy, self-test"],
            ["Western blot", "Antibody bands", "Late", "No longer recommended"],
          ],
        },
        {
          heading: "Reading the three-test result",
          columns: ["A1", "A2", "A3", "Report"],
          rows: [
            ["Non-reactive", "Not done", "Not done", "Negative"],
            ["Reactive", "Reactive", "Reactive", "Positive"],
            ["Reactive", "Non-reactive", "Non-reactive", "Negative; retest if high risk"],
            ["Reactive", "Discordant A2 and A3", "Discordant A2 and A3", "Indeterminate; retest 14-28 days"],
          ],
        },
      ],
      remember: [
        "**5 Cs**: Consent, Confidentiality, Counselling, Correct results, Connection.",
        "**Strategy I for blood, Strategy III for people.**",
        "**One reactive test is never a diagnosis.**",
        "**Window**: NAT 10, 4th-gen 18, antibody 23 days at the earliest; retest at 3 months.",
        "**2-1-1** is for anal sex only.",
        "**Oral daily, CAB every 2 months, lenacapavir twice a year.**",
        "**Test before every start and every injection.**",
        "**Repeated PEP means the person needs PrEP.**",
      ],
    },
  },
};

export default revision;
