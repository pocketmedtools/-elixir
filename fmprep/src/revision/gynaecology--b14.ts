import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-genital-tb": {
    checked: "2026-12",
    updated: [
      "PIB 2024: Ni-kshay Poshan Yojana raised to Rs 1,000 a month from 1 November 2024",
      "National DR-TB guidelines, November 2024: short BPaLM regimen added for eligible patients",
      "ICMR Standard Treatment Workflow for FGTB, 2022: tissue confirmation first, ATT as per NTEP",
    ],
    master: {
      heading: "Female genital tuberculosis: the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        [
          "Definition",
          "TB of the female genital tract; nearly always secondary, paucibacillary, presents mainly as infertility",
        ],
        ["Burden", "About 3-16% of Indian infertility clinic patients; higher in referral centres"],
        ["Spread", "Blood to ampulla of tubes, then endometrium; later adhesions"],
        ["Sites", "Tubes 90-100%, endometrium 50-80%, ovary 20-30%, cervix 5-15%, vulva and vagina 1-2%"],
        ["Symptoms", "Infertility, scanty periods or amenorrhoea, pelvic pain; fever in few"],
        ["Signs", "Often none; adnexal mass, doughy abdomen, ascites"],
        ["Key test", "Premenstrual endometrial biopsy: saline for NAAT and culture, formalin for histology"],
        ["Imaging", "HSG beaded, pipe-stem, tobacco pouch; avoid if active"],
        ["Best visual test", "Laparoscopy with peritoneal biopsy"],
        ["Not enough alone", "PCR, ESR, TST, IGRA or CA-125"],
        ["Treatment", "2HRZE then 4HRE daily by weight band; pyridoxine 10 mg"],
        ["Contraception", "Condoms or DMPA; no IUCD in active pelvic TB; rifampicin weakens pills"],
        ["Fertility", "IVF if tubes blocked and cavity healthy; early scan for ectopic"],
        ["Programme", "Notify on Ni-kshay; Rs 1,000 a month; review at 1, 3 and 6 months"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From suspicion to diagnosis",
        caption: "Tissue before treatment",
        steps: [
          {
            label: "Suspect FGTB",
            detail: "Infertility, scanty periods, chronic pain, PID not responding, TB contact",
          },
          {
            label: "Baseline tests",
            detail: "Pregnancy test, CBC, HIV, glucose, chest X-ray, pelvic ultrasound, semen analysis",
          },
          {
            label: "Premenstrual endometrial biopsy",
            detail: "Saline: NAAT, smear, MGIT. Formalin: histology",
            tone: "decision",
          },
          {
            label: "AFB, NAAT or granuloma positive?",
            detail: "Yes: treat as FGTB. No but strong suspicion: go on",
            tone: "decision",
          },
          {
            label: "Laparoscopy and hysteroscopy with biopsy",
            detail: "Tubercles, caseation, synechiae",
          },
          {
            label: "PCR positive alone",
            detail: "Do not start ATT; continue infertility work-up",
            tone: "warn",
          },
          {
            label: "Diagnosis made",
            detail: "Notify on Ni-kshay and check rifampicin resistance",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment steps",
        caption: "",
        steps: [
          {
            label: "Notify, weigh, baseline LFT and vision",
            detail: "Test HIV and glucose; exclude pregnancy",
          },
          {
            label: "Intensive phase: 2 months HRZE",
            detail: "35-49 kg: 3 tablets; 50-64 kg: 4 tablets daily",
          },
          {
            label: "Continuation phase: 4 months HRE",
            detail: "Same tablet count; pyridoxine 10 mg daily",
          },
          {
            label: "Review at 1, 3 and 6 months",
            detail: "Weight, adherence, jaundice, colour vision",
          },
          {
            label: "Poor response or resistance",
            detail: "Repeat tissue culture; DR-TB centre",
            tone: "warn",
          },
          {
            label: "Re-assess tubes and cavity",
            detail: "IVF if tubes blocked and cavity healthy",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Genital TB or ovarian cancer?",
        columns: ["Feature", "Genital TB", "Ovarian cancer"],
        rows: [
          ["Usual age", "20-40 years", "Over 50 years"],
          ["Past history", "TB contact, infertility", "Family history of breast or ovarian cancer"],
          ["CA-125", "Raised, often moderately", "Raised, often markedly"],
          ["Ascitic fluid", "Lymphocytes, high ADA", "Malignant cells"],
          ["Deciding test", "NAAT, culture and histology", "Histology"],
          ["Treatment", "ATT, no radical surgery", "Staging surgery and chemotherapy"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "FGTB is **TB of the genital tract**, almost always secondary to a focus elsewhere.",
            "It is **paucibacillary**, so smears and cultures are often negative.",
            "Seen in about **3-16%** of Indian infertility clinic patients.",
            "Most women are **20-40 years** old, and the chest X-ray is often normal.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Blood carries bacilli to the **ampulla of both tubes**.",
            "**Caseating granulomas** heal by fibrosis and block the tubes.",
            "The endometrium is seeded next and **sheds every month**, hiding granulomas.",
            "Basal layer damage gives **synechiae** and amenorrhoea.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Sites: **tubes 90-100%**, endometrium 50-80%, ovary 20-30%.",
            "Cervix 5-15%; vulva and vagina 1-2%.",
            "Microbiologically confirmed or clinically diagnosed; **both are notified**.",
            "Active disease needs ATT; **healed scars** need fertility care.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Infertility** may be the only symptom.",
            "Periods become **scanty, then stop**.",
            "Chronic pelvic pain, or PID that **does not respond** to antibiotics.",
            "Fever and weight loss occur in only a minority.",
            "Examination is often **normal**; look for adnexal mass and ascites.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Premenstrual endometrial biopsy** is the key OPD test.",
            "**Saline** for NAAT, smear and culture; **formalin** for histology.",
            "HSG: **beaded, pipe-stem, tobacco pouch** tubes; avoid in active disease.",
            "**Laparoscopy with peritoneal biopsy** is the best visual test.",
            "AFB, positive GeneXpert or epithelioid granuloma makes the diagnosis.",
            "**PCR alone** is not enough to start ATT.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Notify on **Ni-kshay** before or at the start of treatment.",
            "**2HRZE then 4HRE** daily by weight band.",
            "A trial found **6 months as good as 9 months**.",
            "Give **pyridoxine 10 mg** daily; steroids are not routine.",
            "Use **condoms or DMPA**; no IUCD in active pelvic TB.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: HRZE is allowed; **avoid streptomycin**.",
            "HIV: ATT first, ART in 2-8 weeks; **dolutegravir 50 mg twice daily**.",
            "CKD: give pyrazinamide and ethambutol **three times weekly**.",
            "After menopause, granulomas do not exclude **cancer**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Permanent tubal damage; **conception after ATT is limited**.",
            "**Ectopic pregnancy** and miscarriage are more frequent.",
            "Jaundice or vomiting on ATT: **stop hepatotoxic drugs**.",
            "Loss of colour vision: **stop ethambutol**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **1, 3 and 6 months**, then watch 2 years for relapse.",
            "Refer for laparoscopy, adnexal mass or infertility after ATT.",
            "**Rifampicin resistance** goes to the DR-TB centre.",
            "**IVF** is best when tubes are blocked and the cavity is healthy.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "Ni-kshay Poshan Yojana: **Rs 1,000 a month** from November 2024.",
            "**Energy-dense supplements** for 2 months if BMI is under 18.5.",
            "DR-TB guideline (November 2024) adds the short **BPaLM** regimen.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Isoniazid", "5 mg/kg/day oral", "6 months", "Neuropathy, hepatitis; add pyridoxine"],
            ["Rifampicin", "10 mg/kg/day oral", "6 months", "Hepatitis, orange urine, weakens pills"],
            ["Pyrazinamide", "25 mg/kg/day oral", "2 months", "Hepatitis, joint pain"],
            ["Ethambutol", "15 mg/kg/day oral", "6 months", "Optic neuritis"],
            ["4-FDC tablets", "2, 3, 4, 5 or 6 daily by weight band", "2 months, then 3-FDC for 4 months", "Re-weigh and change band"],
          ],
        },
        {
          heading: "Which test proves what",
          columns: ["Test", "Use", "Limit"],
          rows: [
            ["NAAT on tissue", "Rapid proof and rifampicin result", "Low sensitivity"],
            ["MGIT culture", "Proof and drug susceptibility", "Takes up to 6 weeks"],
            ["Histology", "Caseating granuloma", "Patchy disease missed"],
            ["Laparoscopy", "Sees tubes and peritoneum", "Needs anaesthesia"],
            ["PCR alone", "Not enough to treat", "False positives"],
          ],
        },
        {
          heading: "What it is confused with",
          columns: ["Condition", "Clue", "Separating test"],
          rows: [
            ["Bacterial PID", "Acute, responds to antibiotics", "STI NAAT"],
            ["Endometriosis", "Severe cyclical pain", "Laparoscopy"],
            ["Ovarian cancer", "Older, solid mass", "Biopsy"],
            ["Post-curettage Asherman", "Instrumented uterus, open tubes", "Hysteroscopy"],
          ],
        },
      ],
      remember: [
        "**TEOCV**: Tubes, Endometrium, Ovary, Cervix, Vulva-vagina, in falling order.",
        "**Two bottles**: saline for bugs, formalin for slides.",
        "**Premenstrual** biopsy finds the oldest granulomas.",
        "**PCR alone** never starts ATT.",
        "**Six months** is enough.",
        "ATT cures infection; **IVF treats infertility**.",
        "Pregnant after FGTB: **scan early** for ectopic.",
      ],
    },
  },
  "gynaecology-precocious-delayed-puberty-girls": {
    checked: "2026-12",
    updated: [
      "Endocrine Society 2026: ultrasensitive basal LH first; brain MRI not routine at 6-8 years without CNS findings",
      "Endocrine Society 2026: long-acting GnRH agonist preferred; no routine LH or oestradiol monitoring; stop at about 10-11 years",
    ],
    master: {
      heading: "Puberty problems in girls: the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Early puberty", "Breast development before 8 years"],
        ["Delayed puberty", "No breast by 13, no period by 15, or over 3 years from breast bud to menarche"],
        ["Normal order", "Breast bud, pubic hair, growth spurt, menarche"],
        ["Central precocity", "LH pubertal; idiopathic in most girls over 6 years; hamartoma, CNS damage"],
        ["Peripheral precocity", "LH low; ovarian cyst or tumour, McCune-Albright, CAH, exposure"],
        ["Normal variants", "Premature thelarche, premature adrenarche"],
        ["Odd one out", "Hypothyroidism: early breasts with delayed bone age"],
        ["Early puberty tests", "Bone age, basal LH, TSH, oestradiol, pelvic ultrasound"],
        ["MRI brain", "Under 6 years or CNS signs"],
        ["Early puberty treatment", "Observe if slow; long-acting GnRH agonist if early or fast; stop at 10-11 years"],
        ["Delay with high FSH", "Karyotype: Turner syndrome"],
        ["Delay with low FSH", "Chronic illness, undernutrition, Kallmann syndrome, tumour, constitutional delay"],
        ["Delay treatment", "Treat cause; low-dose oestradiol from 11-12 years, then progesterone"],
        ["Support", "Prepare for periods, safety, school, mood"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Breast development before 8 years",
        caption: "Pace, growth and LH decide",
        steps: [
          {
            label: "True breast bud on palpation?",
            detail: "If only fat: reassure and weigh",
            tone: "decision",
          },
          {
            label: "Any danger sign?",
            detail: "CNS signs, under 6 years, bleeding, virilisation, mass: test and refer now",
            tone: "warn",
          },
          {
            label: "Isolated, normal growth",
            detail: "Recheck in 4-6 months",
            tone: "good",
          },
          {
            label: "Progressing: bone age, basal LH, TSH, ultrasound",
            detail: "LH above about 0.3 IU/L suggests activation",
            tone: "decision",
          },
          {
            label: "LH pubertal: central",
            detail: "MRI if under 6 years or CNS signs",
          },
          {
            label: "LH low, oestradiol high: peripheral",
            detail: "Look for ovarian, adrenal, skin or drug source",
          },
          {
            label: "Treat",
            detail: "GnRH agonist if early or fast; otherwise observe",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Delayed puberty: act on FSH",
        root: "No breast development at 13 years",
        arms: [
          {
            label: "High FSH",
            tone: "warn",
            steps: ["Ovary has failed", "Karyotype for Turner syndrome", "Oestradiol from 11-12 years, then progesterone"],
          },
          {
            label: "Low FSH, unwell or thin",
            tone: "decision",
            steps: ["Coeliac, IBD, CKD, thyroid, undernutrition, training", "Treat the illness and recheck"],
          },
          {
            label: "Low FSH, no clear cause",
            tone: "decision",
            steps: ["Smell, prolactin, pituitary hormones", "MRI brain and pituitary", "Kallmann syndrome or tumour"],
          },
          {
            label: "Low FSH, family history",
            tone: "good",
            steps: ["Bone age delayed, steady growth", "Constitutional delay", "Review every 6 months"],
          },
        ],
      },
      {
        kind: "compare",
        heading: "Central or peripheral precocity",
        columns: ["Feature", "Central", "Peripheral"],
        rows: [
          ["LH", "Pubertal", "Suppressed"],
          ["Sequence", "Normal", "Often abnormal"],
          ["Bone age", "Advanced", "Advanced, except hypothyroidism"],
          ["Typical cause", "Idiopathic, hamartoma", "Ovarian cyst, McCune-Albright"],
          ["Treatment", "GnRH agonist", "Remove or treat source"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Early: breast bud **before 8 years**.",
            "Delayed: **no breast by 13** or no period by 15 years.",
            "Order: breast, pubic hair, growth spurt, then **menarche**.",
            "Delhi girls: median breast bud **10.8 years**, menarche **12.4 years**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Central early**: idiopathic, hamartoma, brain tumour, meningitis, irradiation.",
            "**Peripheral early**: ovarian cyst or tumour, McCune-Albright, CAH, hormone exposure.",
            "**Delay, high FSH**: Turner syndrome, chemotherapy, radiation.",
            "**Delay, low FSH**: undernutrition, coeliac, CKD, Kallmann syndrome, iron overload.",
            "**Constitutional delay** is a diagnosis of exclusion in girls.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "GnRH pulses start and **LH rises first**.",
            "Oestradiol grows breast and uterus and speeds growth.",
            "It then **closes growth plates**: tall child, short adult.",
            "Pubic hair comes from **adrenal androgens**, not the ovary.",
            "Continuous **GnRH agonist** switches the axis off.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about pace, bleeding, headache, vision and **hormone exposure**.",
            "In delay, ask about diet, illness, exercise and **sense of smell**.",
            "**Palpate** for a breast disc; fat can mislead.",
            "Look for **cafe-au-lait patches**, Turner signs and virilisation.",
            "Plot height and **growth velocity** at every visit.",
            "Use a chaperone; **no internal examination**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Premature thelarche**: breast only, normal growth, no progress.",
            "**Premature adrenarche**: pubic hair only.",
            "**Hypothyroidism**: early breasts, slow growth, delayed bone age.",
            "Bleeding **without breast development**: injury, abuse, foreign body or tumour.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Early: **bone age, basal LH, TSH**, oestradiol and pelvic ultrasound.",
            "Stimulated **LH above about 5 IU/L** is pubertal.",
            "**MRI brain** if under 6 years or CNS signs.",
            "Delay: CBC, ESR, creatinine, TSH, coeliac screen, **LH and FSH**.",
            "**High FSH means karyotype**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Slow, isolated early breast tissue: **recheck in 4-6 months**.",
            "Prepare the girl for periods and teach **personal safety**.",
            "In delay, **treat the cause**: food, thyroid, coeliac, iron chelation.",
            "Never start puberty with a **combined pill**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Early or fast CPP: **long-acting GnRH agonist**, stop at 10-11 years.",
            "Peripheral precocity: **treat the source**.",
            "Permanent failure: **low-dose oestradiol** from 11-12 years, raised over 2-3 years.",
            "Add **progesterone** after 2-3 years or the first bleed.",
            "Turner syndrome: **growth hormone** early, and heart and kidney checks.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Headache, visual loss or seizures: **urgent brain imaging**.",
            "**Virilisation** or an abdominal mass: urgent referral.",
            "Turner syndrome with chest pain: think **aortic dissection**.",
            "GnRH agonist: **bleed in the first month**, sterile abscess.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Endocrine Society 2026** is its first guideline on CPP.",
            "**Basal ultrasensitive LH** is the first hormone test.",
            "No routine **MRI at 6-8 years** without CNS findings.",
            "No routine LH or oestradiol **monitoring** during treatment.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            [
              "Leuprolide depot",
              "3.75 mg every 4 weeks or 11.25 mg every 12 weeks",
              "Until about 10-11 years",
              "First-month bleed, sterile abscess",
            ],
            [
              "Triptorelin depot",
              "11.25 mg every 12 weeks or 22.5 mg every 24 weeks IM",
              "Until about 10-11 years",
              "Injection pain, headache",
            ],
            ["Oestradiol patch", "Start 3-7 microgram/day", "Raise over 2-3 years", "Skin irritation"],
            ["Micronised progesterone", "200 mg at night, 10-12 days a month", "After 2-3 years of oestrogen", "Drowsiness"],
            ["Growth hormone (Turner)", "45-50 microgram/kg/day SC", "Until near final height", "Headache, slipped hip"],
          ],
        },
        {
          heading: "FSH guide to delayed puberty",
          columns: ["FSH", "Think of", "Do next"],
          rows: [
            ["High", "Turner syndrome, ovarian damage", "Karyotype"],
            ["Low, thin or unwell", "Chronic illness, undernutrition", "Treat cause"],
            ["Low, cannot smell", "Kallmann syndrome", "MRI, specialist"],
            ["Low, family history", "Constitutional delay", "Observe"],
          ],
        },
        {
          heading: "Early puberty at a glance",
          columns: ["Condition", "Bone age", "LH", "Action"],
          rows: [
            ["Premature thelarche", "Normal", "Low", "Recheck"],
            ["Central precocity", "Advanced", "Pubertal", "GnRH agonist or observe"],
            ["Peripheral precocity", "Advanced", "Low", "Find source"],
            ["Hypothyroidism", "Delayed", "Low", "Thyroxine"],
          ],
        },
      ],
      remember: [
        "**8, 13, 15**: early, no breast, no period.",
        "**Tall child, short adult** if untreated.",
        "**LH for early, FSH for late**.",
        "**High FSH, send karyotype**.",
        "Early breasts with delayed bone age: **check TSH**.",
        "McCune-Albright: **skin, bone, early puberty**.",
        "Oestrogen: **start low, go slow**.",
      ],
    },
  },
  "gynaecology-gynae-cancer-endometrium": {
    checked: "2026-12",
    updated: [
      "ACOG April 2026: TVS plus endometrial biopsy for most women with postmenopausal bleeding",
      "ESGO-ESTRO-ESP 2025: molecular class with FIGO 2023 stage guides added treatment",
      "FIGO 2023 staging: histology, LVSI and molecular class added",
      "ACOG 2023: no supracervical hysterectomy or ablation for atypical hyperplasia",
    ],
    master: {
      heading: "Endometrial hyperplasia and cancer: the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Core idea", "Unopposed oestrogen leads to hyperplasia, then EIN, then endometrioid cancer"],
        ["Risk factors", "Obesity, diabetes, PCOS, nulliparity, late menopause, oestrogen alone, tamoxifen, Lynch syndrome"],
        ["Main symptom", "Postmenopausal bleeding in about 90% of cancers"],
        ["Chance of cancer", "About 9% of women with postmenopausal bleeding"],
        ["First visit", "Speculum, bimanual, TVS and Pipelle"],
        ["When biopsy may wait", "One episode, lining 4 mm or less fully seen, no strong risk"],
        ["Hyperplasia without atypia", "Under 5% progress; LNG-IUS; biopsy every 6 months"],
        ["Atypical hyperplasia", "Cancer in about one in three; total hysterectomy"],
        ["Fertility wish", "LNG-IUS or high-dose progestogen, 3-monthly biopsy, specialist team"],
        ["Cancer staging", "FIGO 2023: anatomy, histology, LVSI, molecular class"],
        ["Cancer surgery", "Minimal access hysterectomy, tubes, ovaries, sentinel nodes"],
        ["Advanced cancer", "Carboplatin, paclitaxel and immunotherapy"],
        ["Lynch check", "MMR test on every cancer"],
        ["Follow-up", "3-6 monthly for 2-3 years, then to 5 years"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Postmenopausal bleeding to diagnosis",
        caption: "ACOG 2026 approach",
        steps: [
          {
            label: "Bleeding 12 months or more after last period",
            detail: "Check hormones, tamoxifen, family history",
          },
          {
            label: "Speculum and bimanual",
            detail: "Visible cervical growth: punch biopsy",
            tone: "decision",
          },
          {
            label: "TVS and Pipelle together",
            detail: "For most women",
          },
          {
            label: "Single bleed, lining 4 mm or less, low risk?",
            detail: "Biopsy may wait; return if it recurs",
            tone: "decision",
          },
          {
            label: "Inadequate sample, focal lesion or repeat bleed",
            detail: "Hysteroscopy and directed biopsy",
            tone: "warn",
          },
          {
            label: "No atypia, atypia or cancer",
            detail: "Treat by result; refer atypia and cancer",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Treat by biopsy result",
        root: "Endometrial biopsy",
        arms: [
          {
            label: "Benign or atrophy",
            tone: "good",
            steps: ["Treat dryness", "Return at once if bleeding recurs"],
          },
          {
            label: "Hyperplasia without atypia",
            tone: "decision",
            steps: ["LNG-IUS 52 mg", "Or MPA 10-20 mg daily for 6 months", "Biopsy every 6 months"],
          },
          {
            label: "Atypical hyperplasia",
            tone: "warn",
            steps: ["Refer to oncology team", "Total hysterectomy", "LNG-IUS only if fertility wished or unfit"],
          },
          {
            label: "Cancer",
            tone: "warn",
            steps: ["MRI, CT if high grade", "MMR and p53", "Surgery, then risk-based treatment"],
          },
        ],
      },
      {
        kind: "compare",
        heading: "Two roads to endometrial cancer",
        columns: ["Feature", "Endometrioid", "Serous"],
        rows: [
          ["Driver", "Unopposed oestrogen", "TP53 mutation"],
          ["Background lining", "Hyperplasia", "Atrophy"],
          ["Typical woman", "Obesity, diabetes, 50s-60s", "Older, often thin"],
          ["Spread", "Late", "Early, to peritoneum"],
          ["Outlook", "Good", "Poor"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Hyperplasia is gland overgrowth from **unopposed oestrogen**.",
            "India: about **17,000 new endometrial cancers** in 2022.",
            "About **90%** of these cancers cause postmenopausal bleeding.",
            "Only about **9%** of women with such bleeding have cancer.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Obesity**, diabetes, PCOS, nulliparity and late menopause.",
            "**Oestrogen alone** with a uterus; **tamoxifen** after menopause.",
            "**Lynch syndrome**: MLH1, MSH2, MSH6 and PMS2.",
            "Protective: **combined pill**, LNG-IUS, pregnancy, healthy weight.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "No ovulation means **no progesterone** to stop growth.",
            "Fat turns androgens into **oestrone** after menopause.",
            "PTEN loss leads from hyperplasia to **endometrioid cancer**.",
            "**Serous cancer** arises in a thin lining with TP53 mutation.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Without atypia: **under 5%** become cancer in 20 years.",
            "Atypical (EIN): **about 28%** in 20 years.",
            "Cancer already present in **about one in three** with atypia.",
            "FIGO 2023 adds **histology, LVSI and molecular class**.",
            "Molecular: **POLEmut best, p53abn worst**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Any postmenopausal bleed** counts, even one spot.",
            "Before menopause: heavy or irregular bleeding with risk factors.",
            "Foul discharge and tender uterus suggest **pyometra**.",
            "Ask about **tamoxifen, hormones and family colon cancer**.",
            "Always see the **cervix** with a speculum.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**TVS and Pipelle together** for most postmenopausal bleeding.",
            "Biopsy may wait after **one bleed, 4 mm or less, low risk**.",
            "Repeat bleeding or poor sample: **hysteroscopy**.",
            "Biopsy abnormal bleeding at **45 years or over**, or younger with risk.",
            "Cancer: **MRI pelvis**, CT if high grade, MMR and p53.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "No atypia: **LNG-IUS 52 mg** and weight loss.",
            "Alternative: **daily MPA 10-20 mg** for at least 6 months.",
            "**No cyclical progestogen** for hyperplasia.",
            "Biopsy every **6 months** until two are negative.",
            "Atypia: **total hysterectomy**, no ablation.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Early cancer: **hysterectomy, tubes, ovaries, sentinel nodes**.",
            "Added **radiotherapy or chemotherapy** depends on risk group.",
            "Advanced: **carboplatin, paclitaxel and immunotherapy**.",
            "Fertility wish: grade 1, no muscle invasion, **specialist team only**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer postmenopausal bleeding **within 2 weeks** if tests are not at hand.",
            "Atypia or cancer: straight to **gynaecological oncology**.",
            "After cancer: every **3-6 months for 2-3 years**, then to 5 years.",
            "Control **weight, sugar and BP**; heart disease is a major later killer.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACOG 2026**: TVS plus biopsy for most women.",
            "**ESGO-ESTRO-ESP 2025**: molecular class guides treatment.",
            "**FIGO 2023** replaces the 2009 stages.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["LNG-IUS 52 mg", "Intrauterine", "At least 6 months, up to 5 years", "Spotting; not in distorted cavity"],
            ["Medroxyprogesterone", "10-20 mg oral daily", "At least 6 months", "Weight gain, clots"],
            ["Norethisterone", "10-15 mg oral daily", "At least 6 months", "Bloating; avoid in liver disease"],
            ["Megestrol", "160-320 mg oral daily", "Specialist care only", "Weight gain, high glucose"],
            ["Carboplatin + paclitaxel", "AUC 5-6 + 175 mg/m2 IV", "Every 3 weeks, 6 cycles", "Low counts, neuropathy"],
          ],
        },
        {
          heading: "No atypia or atypia?",
          columns: ["Feature", "Without atypia", "Atypical"],
          rows: [
            ["Progression", "Under 5% in 20 years", "About 28% in 20 years"],
            ["Hidden cancer", "Uncommon", "About one in three"],
            ["Treatment", "LNG-IUS", "Hysterectomy"],
            ["Biopsy interval", "6 months", "3 months if uterus kept"],
          ],
        },
        {
          heading: "Postmenopausal bleeding causes",
          columns: ["Cause", "Clue", "Decider"],
          rows: [
            ["Atrophy", "Dry pale vagina", "Exclusion of cancer"],
            ["Polyp", "Focal lesion", "Hysteroscopy"],
            ["Cancer", "Obesity, repeat bleeding", "Biopsy"],
            ["Cervical cancer", "Visible growth", "Punch biopsy"],
          ],
        },
      ],
      remember: [
        "**ENDOMET**: Elderly, Nulliparity, Diabetes, Obesity, Menstrual irregularity, Estrogen alone, Tamoxifen.",
        "**No atypia, coil; atypia, hysterectomy.**",
        "Atrophy is commonest; **cancer is most important**.",
        "**Repeat bleed, repeat biopsy**, whatever the thickness.",
        "Cancer under 50: **think Lynch**.",
        "**MMR test** on every endometrial cancer.",
      ],
    },
  },
  "gynaecology-transgender-health": {
    checked: "2026-12",
    updated: [
      "Transgender Persons (Protection of Rights) Amendment Act 2026: narrower definition and medical board step, in force 25 May 2026",
      "Supreme Court, 15 December 2026: interim protection for doctors giving consensual care; final decision awaited",
      "WPATH SOC8 2022: cyproterone about 10 mg, transdermal oestrogen over 45 years or with clot risk",
    ],
    master: {
      heading: "Transgender health: the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Gender identity differs from sex recorded at birth; not a mental illness"],
        ["Do not confuse", "Gender identity, sexual orientation and intersex variation are three separate things"],
        ["Burden", "HIV 3.78% in 2021; high depression, violence and self-medication"],
        ["First words", "Name and pronoun, then the reason for the visit"],
        ["Examination", "Consent, chaperone, only what is needed"],
        ["Organ inventory", "Cervix, breast, uterus, ovaries, prostate, testes"],
        ["Before hormones", "Capacity, consent, fertility talk, clot risk, baseline blood tests"],
        ["Feminising", "Oestradiol 2-6 mg oral or patch, with spironolactone if needed"],
        ["Masculinising", "Testosterone injection or gel"],
        ["Targets", "Oestradiol 100-200 pg/mL and testosterone under 50; or testosterone 400-700 ng/dL"],
        ["Watch", "Clots, potassium, haematocrit over 54%, mood"],
        ["Contraception", "Still needed on testosterone"],
        ["Law", "2019 Act; 2026 amendment adds medical board; Supreme Court case pending"],
        ["Ethics", "Conversion therapy is professional misconduct"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "A respectful and safe first visit",
        caption: "",
        steps: [
          {
            label: "Greet, ask name and pronoun",
            detail: "Private space, explain confidentiality",
          },
          {
            label: "Treat the reason for the visit",
            detail: "Do not make every visit about gender",
          },
          {
            label: "Check safety",
            detail: "Suicide risk, violence, unsafe pills or injections",
            tone: "warn",
          },
          {
            label: "Organ inventory and sexual health",
            detail: "Offer HIV, STI and hepatitis tests with consent",
          },
          {
            label: "Does the person want hormones?",
            detail: "No: give usual primary care. Yes: go on",
            tone: "decision",
          },
          {
            label: "Consent, fertility talk, baseline tests",
            detail: "Involve endocrinology",
          },
          {
            label: "Review every 3 months in year one",
            detail: "Then 1-2 times a year",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Hormone therapy step by step",
        caption: "",
        steps: [
          {
            label: "Stop unsafe products",
            detail: "Ethinyloestradiol pills, shared injections",
            tone: "warn",
          },
          {
            label: "Lower the risks",
            detail: "Stop smoking, control BP and glucose",
          },
          {
            label: "Start low",
            detail: "Oestradiol 1-2 mg oral or patch; or low-dose testosterone",
          },
          {
            label: "Adjust to blood level",
            detail: "Oestradiol 100-200 pg/mL; testosterone 400-700 ng/dL",
          },
          {
            label: "Add spironolactone if testosterone stays high",
            detail: "100-300 mg daily; check potassium",
          },
          {
            label: "Long-term care",
            detail: "Bones, heart, mood and organ-based screening",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "What to watch on each hormone",
        columns: ["Point", "Oestrogen with anti-androgen", "Testosterone"],
        rows: [
          ["Main danger", "Venous clot", "High haematocrit"],
          ["Key blood test", "Potassium, prolactin", "Haematocrit"],
          ["Permanent change", "Breast growth", "Voice, facial hair"],
          ["Fertility", "Sperm count falls", "Ovulation can still occur"],
          ["Safer choice", "Patch if over 45 or past clot", "Steady weekly dose or gel"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Gender identity** differs from sex recorded at birth.",
            "It is **not a mental illness**; ICD-11 calls it gender incongruence.",
            "**Orientation** and **intersex variation** are separate matters.",
            "Census 2011 counted **487,803** people, probably too few.",
            "HIV prevalence was **3.78%** in 2021.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Stigma, violence and refusal of care** drive poor health.",
            "**Self-medication** is common because trained doctors are few.",
            "Depression, self-harm and substance use are frequent.",
            "**Family acceptance** and peer support protect.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask **name and pronoun**, then the reason for the visit.",
            "Explain **why** you ask about body, sex or surgery.",
            "Record all **hormones**, dose and source.",
            "Make an **organ inventory**.",
            "Ask directly about **mood, suicide and violence**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Take **consent**, offer a chaperone, uncover only what is needed.",
            "Genital examination only for a **genital problem or screening**.",
            "On oestrogen: BP, **calf swelling**, breast symptoms.",
            "On testosterone: BP, acne, **sleep apnoea**, bleeding.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Baseline: CBC, LFT, creatinine, **potassium**, glucose, lipids.",
            "Feminising target: **oestradiol 100-200 pg/mL**, testosterone under 50 ng/dL.",
            "Masculinising target: **testosterone 400-700 ng/dL** between injections.",
            "**Haematocrit over 54%**: reduce or pause testosterone.",
            "Offer HIV, syphilis, hepatitis and **site-based STI tests**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Correct **unsafe self-medication** without scolding.",
            "**Oestradiol** by mouth or patch; never ethinyloestradiol.",
            "Add **spironolactone** if testosterone stays high.",
            "**Testosterone** by injection or gel for masculinising.",
            "Written consent and a **fertility talk** come first.",
            "Offer **PrEP, condoms, hepatitis B and HPV vaccines**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Over 45 years or past clot: use an **oestradiol patch**.",
            "Under 18 years: **specialist team only**; support the family.",
            "Trans men: **contraception still needed**; stop testosterone in pregnancy.",
            "Kidney disease: avoid or closely monitor **spironolactone**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Breathlessness or leg swelling on oestrogen: **treat as clot**.",
            "Weakness on spironolactone: **check potassium and ECG**.",
            "Suicidal thoughts: stay with the person; **Tele-MANAS 14416**.",
            "Bleeding or sepsis after unqualified surgery: **emergency care**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review **every 3 months** in year one, then 1-2 times a year.",
            "Screen by **organs present**: cervix, breast, prostate.",
            "Refer to **endocrinology** to start hormones or with clot history.",
            "Refer to psychiatry for **illness**, not for identity.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**2026 amendment**: narrower legal definition and medical board step.",
            "**Supreme Court, December 2026**: doctors giving consensual care protected for now.",
            "**SOC8**: cyproterone about 10 mg only, because of meningioma.",
            "**NMC 2022**: conversion therapy is misconduct.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oestradiol tablet", "2-6 mg oral daily", "Long term, by level", "Clot, headache"],
            ["Oestradiol patch", "0.025-0.2 mg/day", "Long term", "Skin irritation; lowest clot risk"],
            ["Spironolactone", "100-300 mg oral daily", "Until testosterone controlled or testes removed", "High potassium, low BP"],
            ["Cyproterone", "About 10 mg oral daily", "Lowest dose", "Low mood, liver injury, meningioma"],
            ["Testosterone enanthate", "100-200 mg IM every 2 weeks", "Long term", "High haematocrit, acne"],
            ["Testosterone undecanoate", "1,000 mg IM every 12 weeks after loading", "Long term", "Injection pain, rare oil embolism"],
          ],
        },
        {
          heading: "Reversible or permanent?",
          columns: ["Change", "Hormone", "Reversible?"],
          rows: [
            ["Skin, fat, muscle", "Both", "Yes"],
            ["Breast growth", "Oestrogen", "No"],
            ["Deeper voice", "Testosterone", "No"],
            ["Facial hair", "Testosterone", "Mostly no"],
            ["Periods stop", "Testosterone", "Yes"],
          ],
        },
        {
          heading: "Three terms to separate",
          columns: ["Term", "Meaning", "Example"],
          rows: [
            ["Gender identity", "Who I am", "Trans woman, trans man"],
            ["Sexual orientation", "Whom I am attracted to", "Gay, straight, bisexual"],
            ["Intersex variation", "Body differs at birth", "Androgen insensitivity"],
          ],
        },
      ],
      remember: [
        "**Name, pronoun, reason**: the first three questions.",
        "**Screen what is there.**",
        "**Clots, K and crit**: oestrogen, spironolactone, testosterone.",
        "Testosterone **stops periods, not pregnancy**.",
        "**Patch** when clot risk is high.",
        "Identity is not illness; **distress is treatable**.",
        "Conversion therapy is **misconduct**.",
      ],
    },
  },
};

export default revision;
