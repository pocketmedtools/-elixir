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
  "gynaecology-premenstrual-syndrome": {
    checked: "2026-10",
    updated: [
      "ACOG Clinical Practice Guideline No. 7 (2023): 2-cycle prospective tracking; SSRIs and CBT first-line; drospirenone COC option.",
      "ACOG 2023: GnRH agonist with add-back for refractory cases; hysterectomy with BSO only after a GnRH trial.",
      "DSM-5-TR (2022): PMDD kept in depressive disorders, criteria A-G unchanged.",
      "ICD-11 (2022): PMDD coded GA34.41.",
      "RCOG Green-top Guideline 48 (2016) treatment ladder retained as the stepwise model.",
      "Tele-MANAS 14416 (2022) added as the crisis line for suicidal ideation.",
    ],
    master: {
      heading: "PMS and PMDD in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Luteal-phase physical and mood symptoms, relieved within days of menses, with impairment; PMDD is the severe mood form"],
        ["Burden", "Molimina 80-90%; PMS 20-30%; PMDD 3-8%; India PMS about 43%, PMDD about 8% (2021 meta-analysis)"],
        ["Cause", "Ovulatory cycles; normal hormones, abnormal brain sensitivity (Schmidt 1998); allopregnanolone and serotonin"],
        ["Risk factors", "Trauma, stress, past depression, smoking, obesity, heredity about 50%"],
        ["PMDD criteria", "5 or more symptoms, at least 1 of LIDA, free week after menses, impairment, 2-cycle prospective ratings"],
        ["Classification", "ISPMD: core PMD vs variants (premenstrual exacerbation, progestogen-induced, absent menses)"],
        ["Differential", "Depression, bipolar, hypothyroidism, anaemia, perimenopause, dysmenorrhoea"],
        ["Investigations", "DRSP diary 2 cycles; no hormone tests; TSH, CBC only if indicated; PHQ-9 in follicular phase"],
        ["Step 1", "Exercise, CBT, calcium 1200 mg/day, vitamin B6 up to 100 mg/day, less caffeine and alcohol"],
        ["Step 2", "SSRI continuous or luteal (fluoxetine 20 mg, sertraline 50-150 mg); drospirenone/EE 24/4 COC"],
        ["Step 3-4", "Transdermal oestradiol plus LNG-IUS; GnRH agonist with add-back; DXA if over 1 year"],
        ["Step 5", "Total hysterectomy with BSO after successful GnRH trial, then oestrogen-only HRT"],
        ["Do not", "Progesterone alone, danazol routinely, long-term benzodiazepines"],
        ["Latest", "ACOG CPG 7 2023; DSM-5-TR 2022; ICD-11 GA34.41"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing a premenstrual disorder",
        caption: "Prospective ratings decide the diagnosis, not hormone levels",
        steps: [
          { label: "Cyclical mood or physical symptoms", detail: "Ask timing, impairment, suicidality" },
          { label: "Exclude other causes", detail: "TSH, CBC if indicated; screen bipolar, substances" },
          { label: "Daily diary (DRSP) for 2 cycles", detail: "Compare luteal days -5 to -1 with follicular days 6-10", tone: "decision" },
          { label: "Symptoms all month, worse premenstrually", detail: "Premenstrual exacerbation: treat underlying disorder", tone: "warn" },
          { label: "Luteal only, free week after menses", detail: "PMS if impairing; PMDD if 5 or more with 1 LIDA", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepwise treatment of PMS and PMDD",
        caption: "Review each step after 2-3 cycles with the diary",
        steps: [
          { label: "Lifestyle, CBT, calcium, vitamin B6", detail: "Calcium 1200 mg/day; B6 not over 100 mg/day", tone: "neutral" },
          { label: "SSRI or drospirenone COC", detail: "Fluoxetine 20 mg or sertraline 50-150 mg, continuous or luteal", tone: "good" },
          { label: "Transdermal oestradiol with progestogen", detail: "Patch 100 microgram; LNG-IUS or progesterone days 17-28", tone: "decision" },
          { label: "GnRH agonist with add-back", detail: "Leuprolide 3.75 mg monthly; tibolone 2.5 mg; DXA yearly", tone: "decision" },
          { label: "Hysterectomy with BSO", detail: "Only after successful GnRH trial; oestrogen-only HRT", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "PMDD vs premenstrual exacerbation of depression",
        columns: ["Feature", "PMDD", "Premenstrual exacerbation"],
        rows: [
          ["Timing", "Luteal only", "All cycle, worse premenstrually"],
          ["Week after menses", "Symptom-free", "Still symptomatic"],
          ["SSRI response", "Within days; luteal dosing works", "Weeks; continuous dosing needed"],
          ["Ovarian suppression", "Abolishes symptoms", "Underlying disorder persists"],
          ["Classification", "Core PMD; DSM-5-TR depressive disorder", "ISPMD variant PMD"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**PMS**: luteal-phase symptoms that resolve within days of menses and impair life.",
            "**PMDD** is the severe, mood-dominant form; a depressive disorder in DSM-5-TR.",
            "**Molimina** (mild premenstrual change) affects most women and is normal.",
            "**Prevalence**: PMS 20-30%, PMDD 3-8%; India PMS about 43%.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Occurs only in **ovulatory cycles**; stops with pregnancy, GnRH or menopause.",
            "**Normal hormone levels** but abnormal brain sensitivity to their changes.",
            "**Allopregnanolone** acts paradoxically at GABA-A receptors in PMDD.",
            "**Serotonin** dysfunction explains rapid SSRI response.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**DSM-5-TR**: 5 or more symptoms, at least one core mood symptom.",
            "**LIDA** core symptoms: lability, irritability, depressed mood, anxiety.",
            "**Prospective ratings** for 2 cycles; otherwise the diagnosis is provisional.",
            "**ISPMD**: core PMD versus variants such as premenstrual exacerbation.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Mood**: irritability, mood swings, low mood, anxiety, feeling out of control.",
            "**Physical**: bloating, breast tenderness, headache, fatigue, food cravings.",
            "Symptoms start **5-10 days before menses** and lift within 2-4 days of bleeding.",
            "Always ask about **suicidal thoughts** in the luteal phase.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Depression**: symptoms persist after menses; check PHQ-9 in follicular phase.",
            "**Bipolar disorder**: SSRIs can trigger mania; screen first.",
            "**Hypothyroidism** and **anaemia**: constant fatigue; check TSH and Hb.",
            "**Dysmenorrhoea**: pain peaks during, not before, menses.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**DRSP diary** for 2 cycles is the key investigation.",
            "**No hormone tests** for diagnosis; levels are normal.",
            "**TSH, CBC, ferritin** only when symptoms suggest them.",
            "**GnRH trial** for 3 months confirms a hormonal disorder in specialist care.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Exercise, CBT** and less caffeine, alcohol and salt for everyone.",
            "**Calcium 1200 mg/day** cut symptoms by about 48% in a trial.",
            "**Vitamin B6** 50-100 mg/day; never above 100 mg (neuropathy).",
            "**SSRI**: fluoxetine 20 mg or sertraline 50-150 mg, continuous or luteal.",
            "**Drospirenone 3 mg/EE 20 microgram 24/4** COC if contraception wanted.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Transdermal oestradiol** 100 microgram patch with LNG-IUS or progesterone days 17-28.",
            "**GnRH agonist** with add-back HRT or tibolone; DXA if beyond 1 year.",
            "**Hysterectomy with BSO** only after a successful GnRH trial.",
            "**Avoid** progesterone alone, routine danazol and long-term benzodiazepines.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Adolescents**: SSRI suicidality warning under 25; monitor early.",
            "**Planning pregnancy**: avoid paroxetine, COCs and GnRH; sertraline preferred.",
            "**After pregnancy**: past PMDD raises postpartum depression risk; screen with EPDS.",
            "**Oestrogen contraindicated**: use SSRIs and CBT instead of COCs.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Review** every 2-3 cycles with the diary before escalating.",
            "**Psychiatry** for suicidality, bipolar features or failure of two SSRIs.",
            "**Gynaecology** for oestradiol, GnRH or surgical options.",
            "**Tele-MANAS 14416** for crisis support; RKSK clinics for adolescents.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for PMS and PMDD",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Fluoxetine", "20 mg oral daily", "Continuous or luteal; review at 2-3 cycles", "Nausea, sexual dysfunction; suicidality under 25"],
            ["Sertraline", "50-150 mg oral daily", "Continuous or luteal", "Nausea, diarrhoea; preferred in breastfeeding"],
            ["Escitalopram", "10-20 mg oral daily", "Continuous or luteal", "Nausea, QT effect at high doses"],
            ["Drospirenone/EE COC", "3 mg/20 microgram daily, 24/4", "Long term", "VTE about twice LNG pills; hyperkalaemia"],
            ["Calcium carbonate", "1200 mg elemental oral daily", "Assess after 3 cycles", "Constipation, renal stones"],
            ["Pyridoxine", "50-100 mg oral daily", "Not over 100 mg/day", "Peripheral neuropathy"],
            ["Spironolactone", "100 mg oral daily", "Luteal phase", "Hyperkalaemia; avoid in renal disease"],
            ["Leuprolide", "3.75 mg IM monthly", "With add-back HRT", "Hot flushes, bone loss"],
          ],
        },
        {
          heading: "DSM-5-TR PMDD criteria",
          columns: ["Criterion", "Requirement"],
          rows: [
            ["A", "5 or more symptoms in final week before menses, gone in week after"],
            ["B", "At least one of lability, irritability, depressed mood, anxiety"],
            ["C", "Others: interest, concentration, energy, appetite, sleep, overwhelmed, physical"],
            ["D", "Clinically significant distress or impairment"],
            ["E", "Not just exacerbation of another disorder"],
            ["F", "Prospective ratings for 2 cycles"],
            ["G", "Not due to substance or medical condition"],
          ],
        },
        {
          heading: "Differential of cyclical mood symptoms",
          columns: ["Condition", "Timing", "Clue", "Test"],
          rows: [
            ["PMDD", "Luteal only", "Free week after menses", "DRSP 2 cycles"],
            ["Premenstrual exacerbation", "All cycle, worse premenstrually", "Persistent symptoms", "PHQ-9 after menses"],
            ["Bipolar disorder", "Not tied to menses", "Past hypomania", "Psychiatric assessment"],
            ["Hypothyroidism", "Constant", "Weight gain, cold intolerance", "TSH"],
            ["Perimenopause", "Irregular", "Age over 40, flushes", "Clinical"],
          ],
        },
      ],
      remember: [
        "**LIDA**: Lability, Irritability, Depressed mood, Anxiety - need one for PMDD.",
        "**Two cycles of diary** before diagnosing PMDD.",
        "**Normal hormones, abnormal response** (Schmidt 1998).",
        "**SSRIs work in days** in PMDD, so luteal dosing works.",
        "**Progesterone does not work** for PMS - a classic wrong answer.",
        "**GnRH trial before BSO**; hysterectomy alone does not cure.",
        "**Calcium 1200 mg** is the cheapest evidence-based step.",
      ],
    },
  },
};

export default revision;
