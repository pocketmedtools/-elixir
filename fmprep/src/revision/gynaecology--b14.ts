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
};

export default revision;
