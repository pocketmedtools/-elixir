import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-cervical-lesions-colposcopy": {
    checked: "2026-10",
    updated: [
      "WHO 2024: p16/Ki-67 dual-stain cytology added as a triage test after a positive HPV test",
      "WHO HPV genotyping guideline: treat types 16, 18 and 45 directly; VIA or colposcopic impression preferred for triage",
      "ASCCP Enduring Guidelines 2025: self-collected samples accepted; triage by extended genotype",
      "American Cancer Society 2025: self-collected negative repeats at 3 years; test at 60 and 65 before stopping",
    ],
    master: {
      heading: "Abnormal Pap/VIA and colposcopy in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Abnormal screen = VIA positive, high-risk HPV positive, or ASC-US and worse. It shows risk; biopsy gives the diagnosis"],
        ["Burden", "India 1.27 lakh new cancers, about 80,000 deaths (2022); only 1.9% of women 30-49 ever screened (NFHS-5)"],
        ["Cause", "Persistent high-risk HPV (16, then 18 and 45); HIV and smoking impair clearance"],
        ["Mechanism", "E6 degrades p53, E7 blocks pRb, p16 rises; crowded nuclei turn white with acetic acid; no glycogen, so iodine negative"],
        ["Classify", "Bethesda: ASC-US, ASC-H, LSIL, HSIL, AGC. Histology: CIN1, 2, 3, AIS. TZ type 1, 2, 3"],
        ["Go to colposcopy", "HPV 16/18, HPV-positive ASC-US or LSIL, all ASC-H, HSIL and AGC, or CIN3+ risk 4% or more"],
        ["At colposcopy", "Saline, green filter, acetic acid 1 minute, iodine, 2-4 biopsies; report TZ type and Swede score"],
        ["CIN1", "Observe; HPV test at 1 year"],
        ["CIN2-3", "Treat. Ablate if TZ fully visible; LLETZ if type 2-3, canal, glandular or recurrent"],
        ["Thermal ablation", "About 100 degrees C, 20-40 seconds, overlapping; no anaesthetic; no intercourse for 4 weeks"],
        ["AIS", "Cold-knife cone, then hysterectomy after childbearing"],
        ["Pregnancy", "Colposcopy only; no curettage; treat after delivery unless cancer"],
        ["Follow-up", "HPV at 12 months (WHO) or 6 months (ASCCP); surveillance for at least 25 years (ASCCP)"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "VIA positive: what happens next",
        caption: "Single-visit pathway for a PHC or CHC",
        steps: [
          { label: "VIA positive", detail: "Dense white area touching the junction" },
          { label: "Any growth, ulcer or contact bleeding?", detail: "Yes: punch biopsy and urgent referral", tone: "warn" },
          { label: "Pregnant?", detail: "Yes: colposcopy only, treat after delivery", tone: "decision" },
          { label: "Whole TZ visible, no canal extension?", detail: "No: colposcopy and LLETZ", tone: "decision" },
          { label: "Thermal ablation the same day", detail: "About 100 degrees C for 20-40 seconds, overlapped", tone: "good" },
          { label: "Advice", detail: "Discharge 4-6 weeks; no intercourse for 4 weeks" },
          { label: "HPV test at 12 months", detail: "Positive: colposcopy, prefer excision", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for cervical precancer",
        steps: [
          { label: "Observe", detail: "CIN1: HPV test at 1 year", tone: "good" },
          { label: "Ablate", detail: "Visible type 1 TZ: thermal ablation, or cryotherapy 3-5-3 minutes" },
          { label: "LLETZ", detail: "Type 2-3 TZ, large or canal lesion, recurrence" },
          { label: "Cold-knife cone", detail: "AIS or suspected microinvasion", tone: "decision" },
          { label: "Hysterectomy", detail: "AIS after childbearing; never first-line for CIN", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Abnormal cytology: where each report goes",
        root: "Cytology report",
        arms: [
          { label: "ASC-US or LSIL", tone: "neutral", steps: ["HPV positive: colposcopy", "ASC-US, HPV negative: 3 years", "Under 25: repeat cytology at 1 year"] },
          { label: "ASC-H or HSIL", tone: "warn", steps: ["Colposcopy in all", "HSIL, 25 or over, not pregnant: see-and-treat possible", "Under 25: biopsy first"] },
          { label: "AGC or AIS", tone: "decision", steps: ["Colposcopy", "Endocervical sampling", "Endometrial biopsy at 35 or over"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An abnormal screen shows **risk**, not disease.",
            "**SIL** is a smear word; **CIN** is a biopsy word.",
            "India: **1.27 lakh** new cervical cancers in 2022 (GLOBOCAN).",
            "Only **1.9%** of women aged 30-49 were ever screened (NFHS-5).",
            "Losing the woman after a positive screen is the commonest programme failure.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "CIN starts in the **transformation zone**, where metaplastic cells are exposed.",
            "**E6** degrades p53 and **E7** blocks pRb; p16 rises.",
            "**Acetic acid** clumps nuclear protein, so crowded nuclei look white.",
            "Dysplastic cells lack **glycogen**, so iodine leaves them yellow.",
            "CIN2: about **50% regress**, 18% progress within 2 years.",
            "Untreated **CIN3** became cancer in about 30% over 30 years.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Squamous: **ASC-US, LSIL, ASC-H, HSIL**, carcinoma.",
            "Glandular: **AGC, AIS**, adenocarcinoma.",
            "**CIN1** lower third, CIN2 two-thirds, CIN3 more than two-thirds.",
            "**TZ type 1** outside, type 2 partly in canal but visible, type 3 not fully visible.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Look first: a **growth or ulcer** is biopsied, not screened.",
            "Order: saline, **green filter**, acetic acid 1 minute, iodine, biopsy.",
            "**Minor**: thin white, fine punctation, fine mosaic.",
            "**Major**: dense white, coarse punctation or mosaic, cuffed glands, sharp edge.",
            "**Atypical vessels** and irregular surface suggest cancer.",
            "**Swede score** 0-10; 8 or more is highly specific for CIN2+.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Colposcopy if immediate CIN3+ risk is **4% or more**.",
            "**HPV 16 or 18** needs colposcopy even with normal cytology.",
            "**ASC-H and HSIL** need colposcopy whatever the HPV result.",
            "**AGC**: add endocervical sampling, and endometrial biopsy at 35 or over.",
            "Take **2-4 targeted biopsies**; curettage of the canal is banned in pregnancy.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**CIN1**: observe and repeat HPV at 1 year.",
            "**Thermal ablation**: about 100 degrees C for 20-40 seconds, overlapped.",
            "**Cryotherapy**: freeze 3, thaw 5, freeze 3 minutes.",
            "Ablate only if the **whole TZ is visible** and cancer is not suspected.",
            "Discharge for 4-6 weeks is normal; no intercourse for **4 weeks**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**LLETZ** for type 2-3 TZ, canal disease, large lesion or recurrence.",
            "**Cold-knife cone** for AIS or suspected microinvasion.",
            "Positive margin: do the **HPV test**, not a reflex second excision.",
            "Hysterectomy is **never first-line** for CIN.",
            "LLETZ raises **preterm birth** about 1.6 times.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: colposcopy only; treat after delivery.",
            "**HIV**: triage before treating; two tests of cure, 12 months apart.",
            "**Under 25**: repeat cytology for ASC-US or LSIL.",
            "**Postmenopausal**: vaginal oestrogen 2-3 weeks, then repeat.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**HPV at 12 months** (WHO) or 6 months (ASCCP).",
            "ASCCP: yearly until 3 negatives, then 3-yearly for **25 years**.",
            "Refer the same week for growth, HSIL, ASC-H, AGC or AIS.",
            "HPV is **not proof of infidelity**; do not treat the partner.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "WHO 2024 added **dual stain** as a triage choice.",
            "Newer WHO genotyping advice: treat **16, 18 and 45** directly.",
            "ASCCP 2025 accepts **self-collected** samples.",
            "India's programme still uses **VIA from 30 to 65 years**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and solutions",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Acetic acid 3-5%", "Swab to cervix", "1 minute", "Stinging; check dilution"],
            ["Lugol iodine", "Paint on cervix", "Once", "Iodine allergy"],
            ["Lignocaine with adrenaline", "Intracervical, maximum 7 mg/kg", "Before LLETZ", "Palpitations; aspirate first"],
            ["Monsel paste", "Press on the raw area", "Until dry", "Black discharge; apply after biopsy"],
            ["Ibuprofen", "400 mg oral", "Before, then 8-hourly 1-2 days", "Ulcer, CKD, late pregnancy"],
            ["Tranexamic acid", "1 g oral TDS", "4-5 days", "Avoid in thrombosis"],
            ["Estriol 0.1% cream", "One applicator vaginally at night", "2-3 weeks", "Undiagnosed bleeding"],
          ],
        },
        {
          heading: "Result and action",
          columns: ["Result", "Action"],
          rows: [
            ["VIA positive", "Ablate the same day if eligible, else colposcopy"],
            ["VIA suspicious for cancer", "Biopsy and urgent referral"],
            ["HPV 16/18", "Colposcopy or direct treatment"],
            ["ASC-US", "HPV test decides"],
            ["ASC-H, HSIL", "Colposcopy in all"],
            ["AGC", "Colposcopy, endocervix, endometrium"],
          ],
        },
        {
          heading: "Ablation or excision",
          columns: ["Point", "Thermal ablation", "LLETZ"],
          rows: [
            ["TZ", "Type 1, fully visible", "Type 2-3 or canal"],
            ["Anaesthetic", "Usually none", "Local block"],
            ["Histology", "None", "Yes, with margins"],
            ["Harm", "Discharge, cramps", "Bleeding, stenosis, preterm birth"],
            ["Who", "Trained nurse or doctor", "Trained doctor"],
          ],
        },
      ],
      remember: [
        "See it all, ablate it; cannot see it all, excise it.",
        "CIN1 watch, CIN2 think, CIN3 treat.",
        "4% colposcopy, 60% treat straight away.",
        "Fine is minor, coarse is major, atypical is cancer.",
        "Cryotherapy is 3-5-3: freeze, thaw, freeze.",
        "AGC: do not forget the endometrium at 35 or over.",
        "Visible growth: biopsy, never a Pap smear.",
        "Test of cure is HPV, not cytology.",
      ],
    },
  },
  "gynaecology-hpv-vaccination": {
    checked: "2026-10",
    updated: [
      "MoHFW February 2026: nationwide free single dose of Gardasil-4 for girls aged 14 years",
      "WHO SAGE October 2026: single dose is the most efficient schedule for girls aged 9-14",
      "ESCUDDO trial 2025: one dose non-inferior to two for persistent HPV 16/18",
      "WHO prequalification of Cervavac, September 2026",
      "FOGSI 2024: two doses under 15, three from 15; single dose listed as an off-label alternative",
    ],
    master: {
      heading: "HPV vaccination in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Recombinant L1 virus-like particle vaccine; no DNA, not live; prevents infection, does not treat it"],
        ["Need", "India: about 1.27 lakh new cervical cancers a year; HPV 16 and 18 cause about 83%"],
        ["Types", "Bivalent 16, 18; quadrivalent adds 6, 11; nonavalent adds 31, 33, 45, 52, 58"],
        ["Mechanism", "High neutralising IgG passes into cervical mucus and blocks entry to basal cells"],
        ["National programme", "Launched 28 February 2026: one free 0.5 mL IM dose of Gardasil-4 at 14 years, parental consent, U-WIN"],
        ["WHO 2022 schedule", "9-20 years: one or two doses; 21 and over: two doses; immunocompromised: at least two, ideally three"],
        ["Licensed schedule", "Under 15: 0 and 6 months; from 15: 0, 1-2 and 6 months"],
        ["Do not give", "Anaphylaxis to a previous dose or yeast"],
        ["Defer", "Pregnancy; moderate or severe acute illness"],
        ["Side effects", "Local pain, fever, syncope; anaphylaxis about 1.7 per million doses"],
        ["Evidence", "Over 90% efficacy for vaccine-type CIN2+; England 87% fewer cancers when given at 12-13 years"],
        ["Cold chain", "2-8 degrees C, never freeze, shake before use"],
        ["Counsel", "No infertility link; screening from 30 years still needed; offer the mother a screen"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "HPV vaccine visit: from door to discharge",
        steps: [
          { label: "Check age and past doses", detail: "Age at first dose decides the schedule" },
          { label: "Anaphylaxis to a past dose or yeast?", detail: "Yes: do not give", tone: "warn" },
          { label: "Pregnant or acutely unwell?", detail: "Yes: defer", tone: "decision" },
          { label: "Immunocompromised or HIV?", detail: "Yes: at least two, ideally three doses", tone: "decision" },
          { label: "Consent, then 0.5 mL IM deltoid", detail: "Seated or lying; shake the vial", tone: "good" },
          { label: "Observe 30 minutes", detail: "Adrenaline at hand" },
          { label: "Record on U-WIN", detail: "Remind: screening still starts at 30 years", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "How many doses?",
        root: "Age and immune status",
        arms: [
          { label: "Girl of 14, public sector", tone: "good", steps: ["One dose", "Gardasil-4, free"] },
          { label: "9-14, private", tone: "neutral", steps: ["Two doses at 0 and 6 months (label)", "One dose accepted by WHO"] },
          { label: "15 and over", tone: "neutral", steps: ["Label: three doses at 0, 1-2, 6 months", "WHO 2022: one or two to age 20, two from 21"] },
          { label: "HIV or immunocompromised", tone: "warn", steps: ["At least two doses", "Three where possible"] },
        ],
      },
      {
        kind: "compare",
        heading: "Collapse after the vaccine",
        columns: ["Point", "Syncope", "Anaphylaxis"],
        rows: [
          ["Pulse", "Slow", "Fast, weak"],
          ["Skin", "Pale, sweaty", "Urticaria, flushing"],
          ["Breathing", "Normal", "Wheeze, stridor"],
          ["Action", "Lie flat, legs up", "IM adrenaline 0.01 mg/kg, maximum 0.5 mg"],
          ["Next dose", "Allowed, lying down", "Never"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "HPV vaccine is **primary prevention**; screening is secondary prevention.",
            "It is a **recombinant L1 virus-like particle**, not live and without DNA.",
            "**HPV 16 and 18** cause about 83% of Indian cervical cancers.",
            "**HPV 6 and 11** cause about 90% of genital warts.",
            "WHO goal: **90-70-90** by 2030.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The particle triggers **high neutralising IgG**, even after one dose.",
            "IgG passes into **cervical mucus** and coats the virus before entry.",
            "Infected basal cells carry **no L1**, so existing infection is not cleared.",
            "Natural infection gives weak antibody and poor protection.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Bivalent**: 16 and 18 (Cervarix).",
            "**Quadrivalent**: adds 6 and 11 (Gardasil, Cervavac).",
            "**Nonavalent**: adds 31, 33, 45, 52 and 58; covers about 90%.",
            "**Cervavac** is Indian, for girls and boys; WHO prequalified in 2026.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "National programme: **one dose at 14 years**, free, with parental consent.",
            "Give **0.5 mL IM in the deltoid**, seated or lying.",
            "WHO 2022: **one or two doses** at 9-20 years.",
            "WHO 2022: **two doses** from 21 years, 6 months apart.",
            "Label: two doses under 15; **three from 15** at 0, 1-2, 6 months.",
            "Late dose: give it now, **never restart**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No Pap smear, HPV test or pregnancy test** is needed before the dose.",
            "No antibody test is useful afterwards.",
            "Indian cohort: **95.4%** efficacy after one dose at about 10 years.",
            "**ESCUDDO 2025**: one dose was non-inferior to two.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Syncope**: slow pulse; lie flat with legs raised.",
            "**Anaphylaxis**: IM adrenaline 0.01 mg/kg, maximum 0.5 mg, in the thigh.",
            "Repeat adrenaline every **5-15 minutes**; add oxygen and saline.",
            "Observe everyone for **30 minutes**.",
            "Report a serious AEFI within **24 hours**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**HIV or immunocompromised**: at least two, ideally three doses.",
            "**Pregnancy**: defer; accidental dose needs only reassurance.",
            "**Breastfeeding**: safe to give.",
            "**Boys**: IAP advises two doses at 9-14 years.",
            "**27-45 years**: shared decision; screening matters more.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Common: local pain, mild fever, headache.",
            "Anaphylaxis is about **1.7 per million** doses.",
            "**No link** with infertility, ovarian failure or autoimmune disease.",
            "A spreading hot swelling after 2-3 days suggests an **abscess**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Enter the dose on **U-WIN**; no booster is advised.",
            "**Screen from 30 years** even if vaccinated (25 if HIV).",
            "Vaccinate the daughter and **screen the mother**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "India launched its programme on **28 February 2026**.",
            "Over **1 crore doses** were given by November 2026.",
            "SAGE October 2026 prefers a **single dose** for girls 9-14.",
            "FOGSI 2024 still lists single dose as **off-label**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Vaccine and session drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["HPV vaccine", "0.5 mL IM deltoid", "One to three doses by group", "Pain, syncope; not after anaphylaxis"],
            ["Adrenaline 1 mg/mL", "0.01 mg/kg IM thigh, maximum 0.5 mg", "Repeat every 5-15 minutes", "Tachycardia, tremor"],
            ["Normal saline", "10-20 mL/kg IV", "Bolus, repeat by response", "Overload in heart disease"],
            ["Paracetamol", "15 mg/kg oral", "6-hourly if needed", "Not before the dose as routine"],
          ],
        },
        {
          heading: "Vaccines and types",
          columns: ["Vaccine", "Types", "Warts covered"],
          rows: [
            ["Bivalent", "16, 18", "No"],
            ["Quadrivalent", "6, 11, 16, 18", "Yes"],
            ["Nonavalent", "6, 11, 16, 18, 31, 33, 45, 52, 58", "Yes"],
          ],
        },
        {
          heading: "Give, defer or avoid",
          columns: ["Situation", "Decision"],
          rows: [
            ["Minor cold or menstruation", "Give"],
            ["Past HPV, warts or CIN", "Give if age-eligible"],
            ["Breastfeeding", "Give"],
            ["Pregnancy", "Defer"],
            ["Moderate or severe illness", "Defer"],
            ["Anaphylaxis to past dose or yeast", "Do not give"],
          ],
        },
      ],
      remember: [
        "One dose, 14 years, Gardasil-4, free, U-WIN.",
        "6 and 11 warts; 16 and 18 cancer.",
        "Prevents, does not treat.",
        "Never restart, never freeze.",
        "Slow pulse is a faint; fast pulse is anaphylaxis.",
        "Vaccinate the daughter, screen the mother.",
        "HIV: three doses where possible, never one.",
        "Say which schedule you are quoting: programme, WHO or label.",
      ],
    },
  },
  "gynaecology-gynae-emergencies": {
    checked: "2026-10",
    updated: [
      "NICE NG126 updated August 2023 and June 2026 (anti-D prophylaxis)",
      "AABB 2023: restrictive transfusion threshold of 7 g/dL in stable adults",
      "2022 meta-analysis: Doppler 53% sensitive and 95% specific for torsion",
    ],
    master: {
      heading: "Gynaecological emergencies in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acute pelvic or genital condition threatening life, an ovary or fertility"],
        ["The five to name", "Ruptured ectopic, torsion, ruptured haemorrhagic cyst, acute severe AUB, tubo-ovarian abscess"],
        ["First step", "ABC, two wide-bore cannulae, cross-match, and a pregnancy test in every woman of reproductive age"],
        ["Torsion: why", "Veins close first, ovary swells, then infarcts; dual supply keeps Doppler flow"],
        ["Torsion: clues", "Sudden one-sided pain with vomiting; mass over 5 cm; whirlpool sign"],
        ["Torsion: treat", "Same-day laparoscopic detorsion, keep the ovary even if black"],
        ["Ruptured cyst: clues", "Luteal phase, after intercourse; echogenic free fluid"],
        ["Ruptured cyst: treat", "Stable: observe, Hb every 4-6 hours. Unstable or falling Hb: laparoscopy"],
        ["Acute AUB: drugs", "MPA 20 mg TDS for 7 days (ICMR cap 40 mg/day), or combined pill TDS for 7 days; tranexamic acid"],
        ["Acute AUB: fails", "Foley with 30 mL, curettage with hysteroscopy, embolisation, hysterectomy last"],
        ["Pelvic abscess", "Ceftriaxone, doxycycline and metronidazole for 14 days; drain if large or no better at 48-72 hours"],
        ["Transfuse", "Hb under 7 g/dL if stable; by clinical state if actively bleeding"],
        ["Traps", "Normal Doppler, normal first Hb, CT in an unstable woman, missed pregnancy test"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute pelvic pain in a woman of reproductive age",
        steps: [
          { label: "ABC, IV access, cross-match, analgesia", detail: "Morphine 0.1 mg/kg IV titrated" },
          { label: "Urine pregnancy test", detail: "Positive: ectopic or miscarriage until located", tone: "decision" },
          { label: "Unstable with free fluid on FAST?", detail: "Yes: theatre now, no CT", tone: "warn" },
          { label: "Pelvic ultrasound", detail: "Ovary size, whirlpool sign, cyst, free fluid" },
          { label: "Torsion likely?", detail: "Same-day laparoscopic detorsion, whatever the Doppler", tone: "warn" },
          { label: "Ruptured cyst, stable?", detail: "Observe, Hb every 4-6 hours", tone: "good" },
          { label: "Fever and discharge?", detail: "PID or abscess: IV antibiotics", tone: "decision" },
          { label: "None of these", detail: "Appendix, ureter, bowel: surgical review" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stopping acute severe uterine bleeding",
        caption: "Pregnancy test negative",
        steps: [
          { label: "Resuscitate", detail: "Fluids, blood if Hb under 7 g/dL or in shock", tone: "warn" },
          { label: "Tranexamic acid", detail: "10 mg/kg IV (maximum 600 mg) or 1-1.5 g oral TDS" },
          { label: "High-dose hormone", detail: "MPA 20 mg TDS or combined pill TDS, 7 days", tone: "good" },
          { label: "Foley tamponade", detail: "30 mL in the uterine cavity" },
          { label: "Curettage with hysteroscopy", detail: "Stops bleeding and gives tissue" },
          { label: "Embolisation, then hysterectomy", detail: "Last resort", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Ectopic, torsion or ruptured cyst?",
        columns: ["Point", "Ruptured ectopic", "Torsion", "Ruptured cyst"],
        rows: [
          ["Pregnancy test", "Positive", "Usually negative", "Negative"],
          ["Timing", "6-8 weeks after LMP", "Any time, after movement", "Luteal phase, after intercourse"],
          ["Vomiting", "Sometimes", "Prominent", "Mild"],
          ["Scan", "Empty uterus, free fluid", "Large ovary, whirlpool sign", "Collapsed cyst, echogenic fluid"],
          ["Action", "Theatre with blood", "Detorsion, keep ovary", "Observe if stable"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Threatens **life, an ovary or fertility** within hours.",
            "Name five: **ectopic, torsion, ruptured cyst, acute AUB, abscess**.",
            "Torsion is about **2.7%** of gynaecological surgical emergencies.",
            "**57%** of Indian women are anaemic, so they tolerate bleeding badly.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Torsion: mass over **5 cm**, dermoid, ovulation induction, pregnancy.",
            "Cyst rupture: **corpus luteum** in the luteal phase, after intercourse.",
            "Heavy bleed from a cyst: think **anticoagulant or von Willebrand disease**.",
            "Acute AUB: anovulation, submucosal fibroid, clotting disorder, cancer.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "In torsion, **veins close first**, so the ovary swells and then infarcts.",
            "Two arteries supply the ovary, so **Doppler flow may persist**.",
            "Blood under the diaphragm gives **shoulder-tip pain** (C3-5).",
            "The young keep a **normal BP** until about 30% of blood is lost.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Torsion**: sudden one-sided pain, vomiting in about 70%.",
            "**Ruptured cyst**: sharp pain after sex or exercise, easing in hours.",
            "**Ectopic**: missed period, pain, spotting, fainting.",
            "**PID**: days of bilateral pain, discharge and fever.",
            "**A pad an hour for 2 hours** is emergency bleeding.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Pregnancy test** at the door for everyone of reproductive age.",
            "First **Hb may be normal**; repeat in 4-6 hours.",
            "**Whirlpool sign**: 65% sensitive, 91% specific.",
            "**Abnormal Doppler**: 53% sensitive, 95% specific.",
            "Never send an unstable woman for **CT**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**ABC**, two cannulae, cross-match, catheter, nil by mouth.",
            "Crystalloid **250-500 mL boluses**, then early blood.",
            "Give **morphine**; it does not hide the diagnosis.",
            "Pack a visible vaginal bleeding point and transfer.",
            "Shock with sepsis: first antibiotic within **1 hour**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Torsion**: same-day laparoscopic detorsion; keep the ovary even if black.",
            "**Cyst**: observe if stable; about 81% of one series avoided surgery.",
            "**Acute AUB**: MPA 20 mg TDS for 7 days (ICMR cap 40 mg/day), or combined pill TDS.",
            "Bleeding continues: **Foley 30 mL**, then curettage with hysteroscopy.",
            "**Abscess**: IV triple antibiotics; drain if large or failing at 48-72 hours.",
            "**Haematocolpos**: hymenectomy in theatre, never a needle.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: operate for torsion at any stage.",
            "**Past clot**: use progestogen, never oestrogen.",
            "**Adolescent flooding**: test for von Willebrand disease.",
            "**After menopause**: suspect cancer in any mass or bleed.",
            "**Under 18 and pregnant**: POCSO reporting applies.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Transfer the same day: shock, torsion, positive test with pain, haemoperitoneum.",
            "Scan at **6-12 weeks** after torsion or cyst rupture.",
            "Torsion recurs in about **10%**; return at the first pain.",
            "After acute AUB: iron, **Hb at 4 weeks**, and find the cause.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACOG CO 783** still guides torsion: keep the ovary, do not trust Doppler.",
            "**NICE NG126** changed its anti-D advice in June 2026.",
            "**AABB 2023**: transfuse stable adults under 7 g/dL.",
          ],
        },
      ],
      tables: [
        {
          heading: "Emergency drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tranexamic acid", "10 mg/kg IV (maximum 600 mg) or 1-1.5 g oral TDS", "Up to 5 days", "Avoid in active clot; reduce in CKD"],
            ["Medroxyprogesterone", "20 mg oral TDS", "7 days", "Bloating; avoid in breast cancer"],
            ["Combined pill", "1 tablet TDS", "7 days, then once daily", "Avoid in VTE, migraine with aura"],
            ["Conjugated oestrogen", "25 mg IV every 4-6 hours", "Up to 24 hours", "Clots, vomiting"],
            ["Desmopressin", "0.3 microgram/kg IV over 15-30 minutes", "Single dose", "Low sodium; for vWD"],
            ["Morphine", "0.1 mg/kg IV, titrated", "Repeat small doses", "Respiratory depression"],
            ["Ceftriaxone, doxycycline, metronidazole", "1 g IV daily; 100 mg 12-hourly; 500 mg 12-hourly", "14 days in total", "No doxycycline in pregnancy"],
          ],
        },
        {
          heading: "Ruptured cyst: observe or operate",
          columns: ["Point", "Observe", "Operate"],
          rows: [
            ["Pulse and BP", "Stable", "Shock"],
            ["Hb", "Steady", "Falling"],
            ["Free fluid", "Small, pelvic", "Large or increasing"],
            ["Diagnosis", "Clear", "Torsion, dermoid or cancer possible"],
          ],
        },
        {
          heading: "Shock classes",
          columns: ["Class", "Blood lost", "Sign", "Give"],
          rows: [
            ["I", "Under 15%", "Little change", "Observe"],
            ["II", "15-30%", "Fast pulse, anxious", "Crystalloid"],
            ["III", "31-40%", "BP falls, confused", "Blood"],
            ["IV", "Over 40%", "Drowsy, very low BP", "Massive transfusion"],
          ],
        },
      ],
      remember: [
        "Pregnant until the test says no.",
        "Doppler proves torsion, never excludes it.",
        "Untwist and keep it, even if black.",
        "20 x 3 x 7: MPA 20 mg, three times a day, seven days.",
        "Pulse rises before pressure falls.",
        "Day 23 plus sex plus pain: corpus luteum rupture.",
        "Flooding since menarche: von Willebrand disease.",
        "Unstable goes to theatre, not to CT.",
      ],
    },
  },
};

export default revision;
