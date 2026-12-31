import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"gynaecology-heavy-menstrual-bleeding-treatment": {
    checked: "2026-12",
    updated: [
      "NICE NG88 (July 2026): serum ferritin recommendation removed; FBC for all women with HMB stays",
      "FIGO statement 2023: test for iron deficiency from menarche onward, preferably with ferritin",
      "ICMR STW update (2025): transfuse in acute HMB when haemoglobin is below 7 g/dL",
    ],
    master: {
      heading: "HMB treatment on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Menstrual loss that harms quality of life; 80 mL is a research figure"],
        ["Before treating", "Pregnancy test, FBC, ferritin, clot history, bleeding history, red flags"],
        ["First choice", "52 mg LNG-IUS; loss falls 70-95%; spotting for 3-6 months"],
        ["Non-hormonal", "Tranexamic acid 1 g three times a day up to 4 days; mefenamic acid 500 mg three times a day"],
        ["Hormonal", "Combined pill; norethisterone 5 mg three times a day from day 5 to 26"],
        ["Anovulatory", "Medroxyprogesterone 10 mg daily for 12-14 days a month"],
        ["Acute bleed", "Resuscitate, transfuse below 7 g/dL, tranexamic acid 1 g IV, high-dose progestogen or pill"],
        ["Iron", "60-120 mg elemental daily or alternate days, until 3 months after normal Hb"],
        ["Wants pregnancy", "Tranexamic acid and NSAID during menses only"],
        ["Clot history", "LNG-IUS; no tranexamic acid or oestrogen"],
        ["Refer", "Failure at 3-6 months, endometrium above 12 mm, cavity lesion, cancer risk"],
      ],
    },
    flows: [
      { kind: "flow", heading: "Before you prescribe", steps: [
        { label: "Unstable or soaking a pad an hour?", detail: "Yes: go to the acute plan", tone: "warn" },
        { label: "Urine pregnancy test", detail: "Positive: ectopic or miscarriage pathway", tone: "decision" },
        { label: "FBC and ferritin for iron deficiency", detail: "Start treatment while waiting" },
        { label: "Red flags or suspected structural disease?", detail: "Scan, hysteroscopy or biopsy; biopsy at 45 or over", tone: "decision" },
        { label: "Ask: pregnancy wish, contraception, clot risk" },
        { label: "Start treatment and iron today", detail: "Review at 3 months", tone: "good" },
      ] },
      { kind: "ladder", heading: "Treatment ladder", steps: [
        { label: "LNG-IUS 52 mg", detail: "Normal cavity; judge after 6 cycles", tone: "good" },
        { label: "Tranexamic acid with or without NSAID", detail: "1 g three times a day, day 1 to 4; mefenamic acid 500 mg three times a day" },
        { label: "Combined pill or long-cycle progestogen", detail: "Norethisterone 5 mg three times a day, day 5 to 26" },
        { label: "Change class and re-investigate", detail: "Scan, hysteroscopy, bleeding disorder tests", tone: "decision" },
        { label: "Hysteroscopic surgery or ablation", detail: "Ablation only when family is complete" },
        { label: "Hysterectomy", detail: "Last, after alternatives", tone: "warn" },
      ] },
      { kind: "flow", heading: "Acute heavy bleeding", steps: [
        { label: "Two cannulae, fluids, cross-match, pregnancy test", tone: "warn" },
        { label: "Transfuse if Hb below 7 g/dL or unstable", tone: "decision" },
        { label: "Tranexamic acid 1 g IV", detail: "Then 0.5-1 g orally every 6-8 hours for 5 days; not with clots" },
        { label: "High-dose progestogen or combined pill", detail: "Pill three times a day for 7 days only if oestrogen is safe" },
        { label: "Still bleeding: balloon and transfer", detail: "Hysteroscopy with curettage or embolisation", tone: "warn" },
        { label: "Controlled: maintenance and iron", tone: "good" },
      ] },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["HMB is period loss that **harms quality of life**.", "80 mL is a research cut-off, not an OPD test.", "About **57% of Indian women** aged 15-49 are anaemic (NFHS-5).", "Treat **bleeding and iron** at the same visit."] },
        { title: "Pathophysiology", points: ["Too much **fibrinolysis**: tranexamic acid blocks it.", "Too much **PGE2 and prostacyclin**: NSAIDs lower them.", "Thick or fragile lining: **progestogen** thins and stabilises it.", "Raw surface in acute bleeding: **oestrogen** regrows epithelium."] },
        { title: "Investigations", points: ["**Pregnancy test** first.", "**FBC for all**; ferritin finds iron deficiency before anaemia.", "Scan if there is pain, a mass, intermenstrual bleeding or treatment failure.", "**Biopsy** at 45 or over, or earlier with unopposed oestrogen.", "Heavy since menarche: test for **von Willebrand disease**."] },
        { title: "Treatment - first line", points: ["**LNG-IUS 52 mg** first if the cavity is normal.", "Spotting lasts 3-6 months; judge after **6 cycles**.", "**Tranexamic acid 1 g three times a day**, from day 1 for up to 4 days.", "**Mefenamic acid 500 mg three times a day** with food, if pain is present.", "Combined pill if she wants contraception and oestrogen is safe.", "Norethisterone 5 mg three times a day from **day 5 to 26**."] },
        { title: "Treatment - next steps", points: ["Check pregnancy, timing, adherence and diagnosis.", "Change to a **second class**; do not repeat the same drug.", "Hysteroscopic removal for polyp or submucosal fibroid.", "**Ablation** needs a completed family and continued contraception.", "Hysterectomy comes last."] },
        { title: "Inpatient / emergency care", points: ["Resuscitate before looking for the cause.", "Transfuse if Hb is **below 7 g/dL** or she is unstable.", "**Tranexamic acid 1 g IV**, then oral for 5 days.", "Add high-dose progestogen, or a combined pill if safe.", "Balloon tamponade buys time for transfer."] },
        { title: "Special groups", points: ["**Trying to conceive**: tranexamic acid and NSAID in menses only.", "**Clot history**: LNG-IUS; no tranexamic acid or oestrogen.", "**Bleeding disorder**: no NSAID or IM injection.", "**Kidney disease**: reduce tranexamic acid and avoid NSAIDs.", "**Adolescent**: usually anovulatory, but think of a bleeding disorder."] },
        { title: "Complications and red flags", points: ["Syncope, tachycardia or a pad an hour: **admit**.", "Leg swelling or chest pain on treatment: stop the drug and refer.", "Bleeding after menopause needs cancer assessment.", "Untreated HMB leads to anaemia and heart failure."] },
        { title: "Referral and follow-up", points: ["Anaemic: repeat Hb at **4 weeks**; expect a rise of 1-2 g/dL.", "All: review at **3 months**.", "Continue iron for 3 months after Hb is normal.", "Refer for failure at 3-6 months or endometrium **above 12 mm**."] },
        { title: "Latest updates", points: ["**NICE 2026** removed its old ferritin recommendation.", "**FIGO 2023** favours ferritin testing from menarche.", "**ICMR 2025** gives a clear transfusion trigger of Hb below 7 g/dL."] },
      ],
      tables: [
        { heading: "Drugs", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
          ["LNG-IUS 52 mg", "Intrauterine", "Years; judge at 6 cycles", "Spotting, expulsion; needs normal cavity"],
          ["Tranexamic acid", "1 g orally three times a day", "Up to 4 days a cycle", "Avoid with clots; reduce in CKD"],
          ["Mefenamic acid", "500 mg orally three times a day", "3-5 days a cycle", "Gastric, renal; not in bleeding disorder"],
          ["Combined pill", "EE 30 + LNG 150 micrograms daily", "Ongoing", "VTE, migraine with aura"],
          ["Norethisterone", "5 mg orally three times a day", "Day 5 to 26", "Bloating, mood; clot risk"],
          ["Medroxyprogesterone", "10 mg orally daily", "12-14 days a month", "For anovulatory bleeding"],
          ["Ferric carboxymaltose", "20 mg/kg IV, maximum 1000 mg", "Weekly doses", "Allergy, low phosphate"],
        ] },
        { heading: "Match drug to woman", columns: ["Woman", "Choose", "Avoid"], rows: [
          ["Wants pregnancy", "Tranexamic acid, NSAID", "Hormones"],
          ["Wants contraception", "LNG-IUS", "Tranexamic acid alone"],
          ["Past VTE", "LNG-IUS", "Oestrogen, tranexamic acid"],
          ["von Willebrand disease", "Tranexamic acid, LNG-IUS", "NSAIDs"],
          ["Anovulatory", "Pill, cyclical MPA, LNG-IUS", "Tranexamic acid alone"],
        ] },
        { heading: "Why treatment failed", columns: ["Reason", "Clue", "Test"], rows: [
          ["Submucosal fibroid or polyp", "Clots, bleeding between periods", "Scan, hysteroscopy"],
          ["Adenomyosis", "Pain, bulky uterus", "Scan"],
          ["Bleeding disorder", "Since menarche", "von Willebrand studies"],
          ["Hyperplasia", "45 or over, obese", "Biopsy"],
          ["Expelled device", "Threads missing", "Ultrasound"],
        ] },
      ],
      remember: [
        "Two problems, two prescriptions: **bleeding and iron**.",
        "TXA: **T**ake from day 1, **X** if clots, **A**djust for kidneys.",
        "Norethisterone: **5 mg, from day 5**, three times a day to day 26.",
        "Luteal-only progestogen fails in ovulatory HMB.",
        "Do not judge an LNG-IUS before 6 cycles.",
        "Bleeding disorder: tranexamic acid yes, NSAID no.",
        "Normal Hb does not mean normal iron.",
      ],
    },
  },
};

export default revision;
