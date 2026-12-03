import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-emergency-contraception": {
    checked: "2026-10",
    updated: [
      "FSRH Emergency Contraception guideline (2017, amended 2023): order Cu-IUD, UPA, LNG; LNG 3 mg if BMI over 26 or weight over 70 kg; 5-day wait after UPA.",
      "FSRH Intrauterine Contraception guideline 2023: Cu-IUD as EC within 5 days of UPSI or earliest ovulation.",
      "CDC US SPR 2024: LNG 52 mg IUD added as an emergency contraception option.",
      "WHO HIV PEP guidelines 2024: dolutegravir-based 3-drug PEP for 28 days, started within 72 hours.",
      "CDC doxy-PEP 2024: not recommended for cisgender women.",
      "BNSS 2023 Section 397 replaces CrPC 357C: free immediate treatment of rape survivors by all hospitals.",
    ],
    master: {
      heading: "Emergency contraception in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Method used after UPSI and before implantation to prevent pregnancy; oral EC delays ovulation, not an abortifacient"],
        ["Burden", "India 2015: 48.1 million pregnancies, about half unintended, 15.6 million abortions; NFHS-5 unmet need 9.4%"],
        ["Indications", "UPSI, condom burst, missed pills, POP late, DMPA late, IUD expulsion, enzyme inducers, sexual assault"],
        ["Cu-IUD", "Within 5 days of UPSI or earliest ovulation; failure under 0.1%; then 10-12 years of contraception"],
        ["Ulipristal 30 mg", "Single oral dose within 120 h; SPRM; works after LH rise begins; wait 5 days before hormones"],
        ["Levonorgestrel 1.5 mg", "Single oral dose within 72 h; 3 mg if BMI over 26, weight over 70 kg or enzyme inducers"],
        ["Yuzpe", "EE 100 microgram + LNG 0.5 mg twice 12 h apart (Mala-N 4 tablets x 2); least effective"],
        ["Assessment", "Timing of every UPSI, LMP, cycle length, drugs, BMI, age, consent; no exam or tests for oral EC"],
        ["Instructions", "Vomit within 3 h: repeat; period up to 7 days early or late; condoms until regular method works"],
        ["Bridging", "After LNG quick start plus 7 days condoms; after UPA wait 5 days then 7 days condoms"],
        ["Follow-up", "UPT 3 weeks after last UPSI if period late over 7 days, light, or quick-start used"],
        ["Sexual assault", "EC plus HIV PEP (TLD 28 days within 72 h), azithromycin + cefixime + metronidazole, hepatitis B, MLC"],
        ["Adolescents", "Give EC confidentially (RKSK AFHC); POCSO Section 19 reporting under 18; never deny care"],
        ["Latest", "FSRH 2023, US SPR 2024 LNG-IUD as EC, WHO PEP 2024, BNSS 2023"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Choosing emergency contraception",
        caption: "Offer the IUD first; give oral EC at the same visit if insertion is uncertain",
        steps: [
          { label: "UPSI or contraceptive failure", detail: "Record time of every act, LMP, cycle length, drugs, BMI, age" },
          { label: "Within 5 days of UPSI or earliest ovulation?", detail: "Earliest ovulation = cycle length minus 14", tone: "decision" },
          { label: "Offer copper IUD first", detail: "Failure under 0.1%; screen for PID, defer if cervicitis", tone: "good" },
          { label: "IUD declined: within 120 h?", detail: "Ulipristal 30 mg; LNG in past 7 days, BMI or inducers change choice", tone: "decision" },
          { label: "Levonorgestrel 1.5 mg if UPA unsuitable", detail: "Within 72 h; 3 mg if BMI over 26, weight over 70 kg or inducers" },
          { label: "Bridge to regular method", detail: "LNG: start now; UPA: wait 5 days; then 7 days condoms" },
          { label: "Pregnancy test at 3 weeks", detail: "If period over 7 days late, light, or quick-start used", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Special factors that change the choice",
        root: "Woman needing oral EC",
        arms: [
          { label: "BMI over 26 or weight over 70 kg", tone: "decision", steps: ["Prefer Cu-IUD", "Then UPA 30 mg", "LNG only as 3 mg"] },
          { label: "Enzyme inducer use", tone: "warn", steps: ["Cu-IUD preferred", "LNG 3 mg if declined", "UPA not recommended"] },
          { label: "LNG taken in past 7 days", tone: "neutral", steps: ["Repeat LNG, not UPA"] },
          { label: "Breastfeeding", tone: "neutral", steps: ["LNG: continue feeds", "UPA: discard milk 1 week"] },
          { label: "Severe asthma on oral steroids", tone: "warn", steps: ["Avoid UPA", "Use LNG or Cu-IUD"] },
        ],
      },
      {
        kind: "compare",
        heading: "Cu-IUD vs ulipristal vs levonorgestrel",
        columns: ["Feature", "Cu-IUD", "Ulipristal", "Levonorgestrel"],
        rows: [
          ["Window", "5 days", "120 h", "72 h"],
          ["Mechanism", "Spermicidal, anti-implantation", "Delays rupture after LH rise", "Delays LH surge"],
          ["Pregnancy rate", "Under 0.1%", "About 1-1.5%", "About 1.5-2.5%"],
          ["High BMI", "No effect", "Same dose", "3 mg"],
          ["Next hormonal method", "Is the method", "Wait 5 days", "Start now"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Emergency contraception** prevents pregnancy after unprotected sex, before implantation.",
            "Three methods: **copper IUD**, **ulipristal 30 mg** and **levonorgestrel 1.5 mg**.",
            "Oral EC works by **delaying ovulation**; it is not an abortion pill.",
            "India 2015: about **half of 48.1 million pregnancies** were unintended.",
            "LNG is **over the counter since 2005** and free as the **E-pill**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Unprotected sex** at any time in the cycle, including the first time.",
            "**Condom burst or slip**, withdrawal, and **sexual assault**.",
            "**Missed pills**: two or more combined pills missed in week 1.",
            "**DMPA late**: over 14 weeks (FSRH); WHO allows up to 16 weeks.",
            "**Enzyme inducers** with pill, patch, ring or implant.",
            "Not needed before **day 21 postpartum** or within 5 days of abortion.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**LNG** blunts the LH surge, so it fails once the surge starts.",
            "**Ulipristal** delays follicle rupture even after the LH rise begins.",
            "**Copper** is toxic to sperm and blocks implantation, so it works after ovulation.",
            "Neither pill harms an **implanted pregnancy**; neither is teratogenic.",
            "**Progestogens block ulipristal**, hence the 5-day wait before hormones.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask the **time of every act** of unprotected sex this cycle.",
            "Note **LMP and cycle length**; earliest ovulation is cycle length minus 14.",
            "Ask about drugs, **BMI**, breastfeeding, asthma on steroids.",
            "Ask **age and consent** privately; under 18 brings POCSO duties.",
            "Assess **STI and HIV risk** for testing and PEP.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No examination or blood test** is needed before oral EC.",
            "**Pregnancy test** only if earlier unprotected sex or an abnormal last period.",
            "Before an IUD: **bimanual and speculum** examination; defer if PID.",
            "**Weight** recorded, as it changes the LNG dose.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Cu-IUD** first if within 5 days; failure under 0.1%.",
            "**Ulipristal 30 mg** once within 120 hours if IUD declined.",
            "**Levonorgestrel 1.5 mg** once within 72 hours; **3 mg** if BMI over 26.",
            "**Vomit within 3 hours**: repeat the dose.",
            "Period may come **up to 7 days early or late**.",
            "Use **condoms** until a regular method is working.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "After **LNG**: start hormonal method now, condoms 7 days.",
            "After **ulipristal**: wait 5 days, then condoms 7 days.",
            "**Cu-IUD** can stay as contraception for 10 years.",
            "Offer **LARC** first at every EC visit.",
            "**Repeat EC** in the same cycle is safe.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Adolescents**: give EC confidentially; report under POCSO without denying care.",
            "**Breastfeeding**: LNG fine; after ulipristal discard milk for 1 week.",
            "**Enzyme inducers**: Cu-IUD, else LNG 3 mg; avoid ulipristal.",
            "**Sexual assault**: EC, HIV PEP within 72 hours, STI prophylaxis, hepatitis B.",
            "HIV PEP is **TDF + lamivudine + dolutegravir** daily for 28 days.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Late period with **pain or fainting**: suspect ectopic pregnancy.",
            "**IUD risks**: perforation 1-2 per 1000, expulsion, early PID.",
            "Unwanted continuing pregnancy: **MTP Act 2021** covers contraceptive failure up to 20 weeks.",
            "**Pregnancy test at 3 weeks** if period over 7 days late.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**FSRH 2023** keeps Cu-IUD, then ulipristal, then LNG.",
            "**US SPR 2024** accepts the LNG 52 mg IUD as EC.",
            "**WHO PEP 2024** prefers dolutegravir-based PEP.",
            "**BNSS 2023 Section 397**: all hospitals must treat rape survivors free.",
          ],
        },
      ],
      tables: [
        {
          heading: "Emergency contraception drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Levonorgestrel", "1.5 mg oral (3 mg if BMI over 26 or inducers)", "Single dose within 72 h", "Nausea, period change; fails after LH surge"],
            ["Ulipristal acetate", "30 mg oral", "Single dose within 120 h", "Wait 5 days before hormones; avoid in severe asthma on steroids"],
            ["Copper IUD 380A", "Intrauterine insertion", "Within 5 days; stays 10 years", "Perforation, expulsion, heavier periods; not with PID"],
            ["Yuzpe (Mala-N)", "4 tablets oral, repeat after 12 h", "Within 72 h", "Nausea and vomiting; least effective"],
            ["TLD (HIV PEP)", "TDF 300 + 3TC 300 + DTG 50 mg oral daily", "28 days, start within 72 h", "Nausea, insomnia; check renal function"],
          ],
        },
        {
          heading: "When EC is needed after contraceptive failure",
          columns: ["Situation", "EC needed when"],
          rows: [
            ["Combined pill", "2 or more missed in week 1 with UPSI"],
            ["Traditional POP", "Over 3 hours late with UPSI"],
            ["Desogestrel POP", "Over 12 hours late with UPSI"],
            ["DMPA", "UPSI over 14 weeks after injection (FSRH)"],
            ["IUD", "Expelled or removed with UPSI in past 7 days"],
          ],
        },
        {
          heading: "Late period after EC: differential",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["EC-related delay", "Period within 7 days", "UPT negative"],
            ["Intrauterine pregnancy", "Over 7 days late", "UPT positive, sac on TVS"],
            ["Ectopic pregnancy", "Pain, spotting, fainting", "UPT positive, empty uterus"],
            ["Pre-existing pregnancy", "Earlier UPSI this cycle", "UPT positive early"],
          ],
        },
      ],
      remember: [
        "**72-120-5**: LNG 72 hours, ulipristal 120 hours, copper IUD 5 days.",
        "**Most effective EC is the copper IUD**, not a pill.",
        "**LNG before the surge, ulipristal even after it begins.**",
        "**After ulipristal: wait 5, condoms 7.**",
        "**Double LNG (3 mg)** for BMI over 26 or enzyme inducers.",
        "**Vomit within 3 hours, repeat the dose.**",
        "**No exam, no tests** before oral EC; WHO MEC category 1 for all.",
      ],
    },
  },
};

export default revision;
