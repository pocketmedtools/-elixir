import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-contraception-counselling-choice": {
    checked: "2026-12",
    updated: [
      "WHO MEC 6th edition and SPR 4th edition (November 2025): injectables can be offered immediately after childbirth; emergency contraception can be repeated in a cycle.",
      "WHO guidelines on expanding contraceptive options (2026): extended or continuous combined pill; implant up to 5 years.",
      "NFHS-6 2023-24 (released 2026): modern methods 52.7%, traditional methods 16.4%, fertility rate 2.0.",
    ],
    master: { heading: "Contraceptive counselling in one table", columns: ["Heading", "What to write"], rows: [
      ["Definition", "Confidential two-way talk leading to voluntary informed choice"],
      ["India", "NFHS-6: any method 69.1%, modern 52.7%, traditional 16.4%"],
      ["Framework", "GATHER: Greet, Ask, Tell, Help, Explain, Return"],
      ["Key question", "Would you like a pregnancy in the next year?"],
      ["Tiers", "Tier 1 under 1, tier 2 4-9, tier 3 over 10, no method 85 per 100"],
      ["Tests", "BP for the combined pill; pelvic examination only for IUCD or sterilisation"],
      ["Newlywed", "Pill, condom, IUCD or implant; injectable delays fertility"],
      ["Spacing", "24 months after birth, 6 months after abortion"],
      ["Over 40", "LNG-IUS fits well; avoid oestrogen with vascular risk"],
      ["Stopping", "2 years after last period under 50; 1 year over 50; by 55 most"],
      ["Partner", "Invite, never require; see her alone"],
      ["Start", "Same day; 7 days back-up, 2 days for progestogen-only pill"],
      ["Follow-up", "Bleeding change, correct use, new illness, new plan"],
    ] },
    flows: [
      { kind: "flow", heading: "The counselling visit in GATHER order", steps: [
        { label: "Greet", detail: "Privacy, confidentiality, seat her comfortably" },
        { label: "Ask about pregnancy intention", detail: "Next year? Later? Never? Not sure?", tone: "decision" },
        { label: "Screen safety", detail: "BP, smoking, migraine aura, clots, drugs, violence", tone: "warn" },
        { label: "Tell: most effective first", detail: "Only methods that fit her; same denominator of 100" },
        { label: "Help her choose", detail: "She compares, you check eligibility", tone: "decision" },
        { label: "Explain and teach back", detail: "Use, bleeding change, danger signs, emergency pill" },
        { label: "Return", detail: "Date given; free to switch or stop", tone: "good" },
      ] },
      { kind: "ladder", heading: "Effectiveness ladder, least to most", caption: "Pregnancies per 100 women in a year, typical use", steps: [
        { label: "No method", detail: "About 85", tone: "warn" },
        { label: "Condom, withdrawal, fertility awareness", detail: "13-20 or more" },
        { label: "Pill, injectable", detail: "4-9" },
        { label: "IUCD, LNG-IUS, implant, sterilisation", detail: "Under 1", tone: "good" },
      ] },
      { kind: "branch", heading: "Choosing by reproductive plan", root: "What does she want?", arms: [
        { label: "Pregnancy within a year", tone: "neutral", steps: ["Pill or condom", "Avoid DMPA", "Start folic acid when stopping"] },
        { label: "Space 2 years or more", tone: "good", steps: ["IUCD, LNG-IUS or implant", "Injectable, pill, centchroman", "Postpartum IUCD if planned early"] },
        { label: "Family complete", tone: "decision", steps: ["LARC as equal option", "Vasectomy before tubal surgery", "Check for pressure and regret"] },
        { label: "Under pressure at home", tone: "warn", steps: ["See her alone", "Private method", "Violence support"] },
      ] },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "Counselling is a **two-way talk** that ends in a **voluntary informed choice**.",
          "NFHS-6: any method **69.1%**, modern **52.7%**, traditional **16.4%**.",
          "Modern use has **fallen** since NFHS-5, so ask about withdrawal and rhythm.",
          "**Cafeteria approach**: offer all methods and let her choose.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Unexpected bleeding** is the commonest reason for stopping a method.",
          "Family pressure, distance, stock-outs and **provider bias** block choice.",
          "Breastfeeding, rare sex and age over 40 are **false reassurance**.",
          "**Unmet need** means she wants to delay or stop births but uses nothing.",
        ] },
        { title: "Classification that matters", points: [
          "**Tier 1**: implant, IUCD, LNG-IUS, sterilisation; under 1 per 100.",
          "**Tier 2**: injectable and pills; 4-9 per 100.",
          "**Tier 3**: condom, withdrawal, rhythm; over 10 per 100.",
          "**No method**: about 85 per 100.",
          "**Pearl index** is pregnancies x 1200 divided by months of exposure.",
        ] },
        { title: "Clinical features", points: [
          "**One key question**: would you like a pregnancy in the next year?",
          "Ask past methods, dislikes, period pattern and need for **secrecy**.",
          "Screen smoking, BP, **migraine aura**, clots, liver, breast, epilepsy, TB drugs.",
          "Ask about **unprotected sex in the last 5 days**.",
          "See her **alone** and ask about coercion.",
        ] },
        { title: "Examination", points: [
          "**Blood pressure** is essential before a combined pill.",
          "Pelvic examination is only for **IUCD, sterilisation or symptoms**.",
          "Use the **pregnancy checklist**; do a urine test if no criterion fits.",
          "No routine lipids, glucose, breast or cervical examination is needed.",
        ] },
        { title: "Treatment - first line", points: [
          "Follow **GATHER** in order.",
          "**Start the same day** if reasonably sure she is not pregnant.",
          "Back-up is **7 days** for most hormonal methods, **2 days** for progestogen-only pills.",
          "Use **teach-back** and give an emergency plan.",
          "Give a **bridge method** if her choice is not in stock.",
        ] },
        { title: "Special groups", points: [
          "**Newlywed**: pill, condom, IUCD or implant all suit; the injectable delays fertility.",
          "**Spacing**: 24 months after birth, 6 months after abortion.",
          "**Breastfeeding under 6 months**: avoid the combined pill.",
          "**Over 40**: LNG-IUS fits well; avoid oestrogen with vascular risk.",
          "**Stop** 2 years after the last period under 50, 1 year over 50.",
        ] },
        { title: "Complications and red flags", points: [
          "Pain, fainting and a missed period mean **ectopic** until excluded.",
          "**Coercion**: private method plus safety plan.",
          "**Under 18**: care plus POCSO reporting duties.",
          "Investigate **unexplained bleeding** before an IUCD, implant or injectable.",
        ] },
        { title: "Referral and follow-up", points: [
          "Pill at **3 months**, then yearly with BP.",
          "Ask four things: happy, correct use, new illness, new plan.",
          "**Remove or stop on request** and switch without a gap.",
          "Husband's consent is **not required**.",
        ] },
        { title: "Latest updates", points: [
          "**WHO 2025**: injectables immediately after birth; repeat emergency pills within a cycle.",
          "**WHO 2026**: implant up to 5 years; extended or continuous combined pill.",
          "**India 2023**: single-rod implant and subcutaneous DMPA introduced in selected states.",
        ] },
      ],
      tables: [
        { heading: "Hormonal and oral methods to explain", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
          ["Mala-N combined pill", "1 tablet orally daily", "21 active + 7 iron", "Nausea, BP, clots; not with aura or smoking at 35 or over"],
          ["Desogestrel pill", "75 microgram orally daily", "No break", "Irregular bleeding"],
          ["DMPA (Antara)", "150 mg deep IM", "Every 3 months", "Amenorrhoea, weight, bone, slow fertility return"],
          ["Centchroman (Chhaya)", "30 mg orally", "Twice weekly 3 months, then weekly", "Delayed periods; avoid in PCOS"],
          ["Etonogestrel implant", "68 mg subdermal", "3 years in India", "Unpredictable bleeding"],
        ] },
        { heading: "Best fit by situation", columns: ["Situation", "Offer first", "Be careful with"], rows: [
          ["Newlywed", "Pill, condom, IUCD, implant", "Injectable if pregnancy is wanted soon"],
          ["Breastfeeding", "IUCD, implant, injectable, progestogen-only pill", "Combined pill under 6 months"],
          ["Family complete", "LARC, vasectomy", "Hurried sterilisation"],
          ["Over 40, heavy periods", "LNG-IUS after assessment", "Copper IUCD, oestrogen"],
          ["Needs secrecy", "Injectable, IUCD with short threads", "Pills at home"],
        ] },
        { heading: "Myths and facts", columns: ["Myth", "Fact"], rows: [
          ["IUCD reaches the heart", "Stays in the uterus; perforation is rare"],
          ["Pill causes infertility", "Fertility returns within months"],
          ["No period means dirty blood inside", "The lining is thin, nothing collects"],
          ["Vasectomy causes weakness", "Hormones and strength are unchanged"],
        ] },
      ],
      remember: [
        "**GATHER**: Greet, Ask, Tell, Help, Explain, Return.",
        "Intention first, effectiveness second, eligibility third, decision hers.",
        "Under 1, 4-9, over 10, 85: the four numbers to quote.",
        "2 years under 50, 1 year over 50.",
        "Spacing: 24 months after birth, 6 months after abortion.",
        "Invite the partner; never demand his signature.",
      ],
    },
  },
};

export default revision;
