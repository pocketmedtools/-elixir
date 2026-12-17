import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-sterilisation": {
    checked: "2026-10",
    updated: [
      "ACOG Committee Opinion 774 (2019) and SGO 2024: opportunistic salpingectomy at sterilisation to reduce ovarian cancer risk.",
      "WHO Family Planning Handbook 2022: no minimum age or parity, spousal consent not required, extra counselling for the young.",
      "MoHFW Standards for Female and Male Sterilization Services 2014: eligibility 22-49 years, Hb 8 g/dL, fixed-day services.",
      "FPIS (2013, revised 2016): Rs 4 lakh, Rs 1 lakh, Rs 60,000 and up to Rs 50,000.",
      "Supreme Court, Devika Biswas v Union of India 2016: sterilisation camps phased out.",
      "Essure hysteroscopic sterilisation withdrawn from the market by end of 2018.",
    ],
    master: {
      heading: "Sterilisation in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Permanent surgical contraception: occlusion of fallopian tubes (tubectomy) or vas deferens (vasectomy)"],
        ["Burden", "NFHS-5: female sterilisation 37.9% of married women, male 0.3%; over 95% of sterilisations on women"],
        ["Eligibility (GoI)", "Married; woman 22-49, man 60 or below; one child over 1 year; partner not sterilised; written consent"],
        ["Timing", "Interval (within 7 days of menses, after 6 weeks postpartum); postpartum within 7 days; post-abortion; at caesarean"],
        ["WHO MEC", "A accept, C caution, D delay (7-42 days postpartum, PID, sepsis), S special (fixed uterus, severe hypertension)"],
        ["Work-up", "History, BP, pelvic exam, Hb 8 g/dL or more, urine pregnancy test, urine sugar and albumin"],
        ["Female methods", "Minilap modified Pomeroy; laparoscopic Falope ring 3 cm from cornu; Filshie clip; bipolar; salpingectomy"],
        ["NSV", "Vasal block, ring clamp, single puncture, ligate and excise 1 cm, fascial interposition, no sutures"],
        ["After NSV", "Condoms 3 months; semen analysis at 12 weeks; certificate after azoospermia"],
        ["Complications", "Anaesthetic, bleeding, bowel or bladder injury; vasectomy haematoma 1-2%, chronic pain 1-2%"],
        ["Failure", "CREST 18.5 per 1000 at 10 years; spring clip worst; one-third of failures ectopic; vasectomy 1 in 2000"],
        ["FPIS", "Death to day 7 Rs 4 lakh, day 8-30 Rs 1 lakh, failure Rs 60,000, complications up to Rs 50,000"],
        ["Counselling", "Alternatives, surgery, permanent, failure, withdraw any time, no coercion; no STI protection"],
        ["Latest", "Opportunistic salpingectomy (ACOG 2019, SGO 2024); WHO FP Handbook 2022; camps abolished 2016"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Pathway for a client requesting sterilisation",
        caption: "Counsel first; schedule only when eligible and certain",
        steps: [
          { label: "Couple requests a permanent method", detail: "Explore reasons, pressure, youngest child's age" },
          { label: "Balanced counselling on all methods", detail: "LNG-IUS, Cu-T and vasectomy are equally effective options", tone: "decision" },
          { label: "Check GoI eligibility", detail: "Married, woman 22-49, man 60 or below, one child over 1 year" },
          { label: "Screen with WHO MEC", detail: "D: delay and treat; S: refer to experienced centre", tone: "warn" },
          { label: "Work-up and written consent", detail: "Hb 8 g/dL or more, UPT, urine sugar and albumin" },
          { label: "Procedure at fixed-day service", detail: "Minilap, laparoscopy or NSV under local anaesthesia" },
          { label: "Follow-up and certificate", detail: "48 h, 7 days, 1 month; NSV semen analysis at 12 weeks", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing the timing and method of tubectomy",
        root: "Woman eligible for tubectomy",
        arms: [
          { label: "Within 7 days of delivery", tone: "good", steps: ["Subumbilical minilap", "Modified Pomeroy", "Lowest failure"] },
          { label: "7-42 days postpartum", tone: "warn", steps: ["WHO category D", "Delay until after 6 weeks"] },
          { label: "Interval (6 weeks or more)", tone: "neutral", steps: ["Within 7 days of menses", "Suprapubic minilap or laparoscopy", "Falope ring 3 cm from cornu"] },
          { label: "With first-trimester abortion", tone: "neutral", steps: ["Laparoscopy or minilap", "Within 7 days if uncomplicated"] },
          { label: "At caesarean", tone: "decision", steps: ["Consent before labour", "Pomeroy or salpingectomy"] },
        ],
      },
      {
        kind: "compare",
        heading: "Tubectomy vs no-scalpel vasectomy",
        columns: ["Feature", "Tubectomy", "No-scalpel vasectomy"],
        rows: [
          ["Anaesthesia", "LA with sedation, sometimes GA", "LA only"],
          ["Effective from", "Immediately", "After azoospermia, about 12 weeks"],
          ["Lifetime failure", "About 1 in 200", "About 1 in 2000 after clearance"],
          ["Mortality", "1-2 per 100,000", "Close to zero"],
          ["If it fails", "Ectopic in one-third", "Partner pregnancy, repeat NSV"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Sterilisation** is permanent surgical contraception by blocking the tubes or the vas.",
            "**NFHS-5**: female sterilisation 37.9% of married women; male sterilisation only 0.3%.",
            "Ovulation, hormones and **menstruation continue** after tubectomy.",
            "**Isthmus**, 2-3 cm from the cornu, is the preferred site of occlusion.",
            "Camps were phased out after **Devika Biswas v Union of India (2016)**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Timing**: interval, postpartum (within 7 days), post-abortion, at caesarean.",
            "**Approach**: minilaparotomy, laparoscopy, laparotomy; hysteroscopic Essure withdrawn in 2018.",
            "**Occlusion**: Pomeroy ligation, Falope ring, Filshie clip, bipolar coagulation, salpingectomy.",
            "**Male**: no-scalpel vasectomy or conventional vasectomy.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Haemoglobin** of 8 g/dL or more before elective sterilisation (GoI).",
            "**Urine pregnancy test**, urine sugar and albumin; other tests only if indicated.",
            "**Pelvic examination** for uterine size, mobility, adnexal mass and cervicitis.",
            "**Semen analysis** 12 weeks after vasectomy to confirm azoospermia.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Counsel on all methods**: LNG-IUS and Cu-T are as effective and reversible.",
            "**Eligibility**: married, woman 22-49, man 60 or below, one child over 1 year.",
            "**Minilap with modified Pomeroy** under local anaesthesia is the standard Indian method.",
            "**Laparoscopic Falope ring** for interval or post-abortion cases, never postpartum.",
            "**NSV**: vasal block, ring clamp, single puncture, excise 1 cm, no sutures.",
            "**Analgesia**: paracetamol or ibuprofen for 2-3 days; routine antibiotics are not needed.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Under 30 years**: more regret and more failure; discuss LARCs strongly.",
            "**At caesarean**: take consent before labour, not on the table.",
            "**Heart disease or severe hypertension**: category S; consider vasectomy for the partner.",
            "**HIV**: sterilisation allowed, but condoms still needed.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Anaesthetic complications** cause most deaths; resuscitation kit must be ready.",
            "**Bowel injury** may present 2-3 days later with fever and distension.",
            "**CREST**: 18.5 failures per 1000 at 10 years; spring clip worst.",
            "**One-third of failures are ectopic**; treat any pregnancy as ectopic first.",
            "**Vasectomy**: haematoma 1-2%, chronic scrotal pain 1-2%, no prostate cancer risk.",
            "**Post-tubal ligation syndrome** is not supported by prospective data.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Follow-up** at 48 hours, 7 days and after the first period.",
            "**FPIS**: death to day 7 Rs 4 lakh; day 8-30 Rs 1 lakh.",
            "**FPIS failure** Rs 60,000; complications up to Rs 50,000 within 60 days.",
            "**Doctor indemnity** up to Rs 2 lakh per case through the DQAC.",
            "**Refer** WHO category S clients and any pregnancy after sterilisation.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Opportunistic salpingectomy** reduces ovarian cancer risk (ACOG 2019, SGO 2024).",
            "**WHO FP Handbook 2022**: no age or parity minimum; GoI still sets 22-49 years.",
            "**Vasectomy Fortnight** runs every year from 21 November to 4 December.",
            "**Mission Parivar Vikas** expanded in 2021 to all districts of its states plus north-east.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around sterilisation",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1% plain", "Local infiltration or vasal block", "Max 3 mg/kg, not over 200 mg", "Toxicity: tingling, seizures, arrhythmia"],
            ["Paracetamol", "500 mg-1 g oral 6-8 hourly", "2-3 days", "Max 4 g/day"],
            ["Ibuprofen", "400 mg oral 8-hourly", "2-3 days", "Gastritis; avoid in ulcer, renal disease"],
            ["Midazolam", "1-2 mg IV titrated", "Single procedure", "Respiratory depression; monitor"],
            ["20% lipid emulsion", "1.5 mL/kg IV bolus then infusion", "Until stable", "Only for anaesthetic toxicity"],
          ],
        },
        {
          heading: "WHO MEC categories for sterilisation",
          columns: ["Category", "Female examples", "Male examples"],
          rows: [
            ["A - Accept", "Healthy, asymptomatic HIV", "Healthy, asymptomatic HIV"],
            ["C - Caution", "Young, BMI 30 or more, epilepsy, depression", "Young, diabetes, past scrotal injury"],
            ["D - Delay", "7-42 days postpartum, PID, sepsis, acute DVT", "Scrotal infection, epididymitis, filariasis"],
            ["S - Special", "Fixed uterus, endometriosis, severe hypertension", "Hernia, large hydrocele, cryptorchidism"],
          ],
        },
        {
          heading: "CREST 10-year failure per 1000",
          columns: ["Method", "Failure per 1000", "Comment"],
          rows: [
            ["Spring (Hulka) clip", "36.5", "Highest"],
            ["Bipolar coagulation", "24.8", "Worse in young women"],
            ["Interval partial salpingectomy", "20.1", "Pomeroy-type"],
            ["Silicone band", "17.7", "Falope ring"],
            ["Unipolar coagulation", "7.5", "Low failure, more bowel burns"],
            ["Postpartum partial salpingectomy", "7.5", "Lowest"],
          ],
        },
      ],
      remember: [
        "**Isthmus 2-3 cm from cornu**: narrow, less vascular, keeps tube for reversal.",
        "**Find the fimbria** before you tie; the round ligament is the classic mistake.",
        "**NSV is not instant**: condoms for 3 months, semen test at 12 weeks.",
        "**4 lakh, 1 lakh, 60,000, 50,000**: the FPIS ladder.",
        "**7-42 days postpartum is D**: do it before 7 days or after 6 weeks.",
        "**Pregnancy after tubectomy is ectopic** until proved otherwise.",
        "**Six consent points**: alternatives, surgery, permanent, failure, withdraw, no coercion.",
      ],
    },
  },
};

export default revision;
