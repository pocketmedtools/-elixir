import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-chronic-care-model": {
    checked: "2026-10",
    updated: [
      "NPCDCS renamed NP-NCD with new operational guidelines (MoHFW 2023).",
      "Health and Wellness Centres renamed Ayushman Arogya Mandirs (MoHFW 2023).",
      "75/25 initiative: 75 million people with hypertension or diabetes on standard care by 2025 (MoHFW 2023).",
      "National intensive NCD screening campaign for adults 30 and above (MoHFW, February-March 2025).",
      "WHO Global report on hypertension and HEARTS package for team-based, protocol-driven care (WHO 2023).",
      "DSMES at four critical times, distress and social-needs screening (ADA Standards of Care 2025).",
      "Indian NCD burden from ICMR-INDIAB (2023): diabetes 11.4%, hypertension 35.5%.",
    ],
    master: {
      heading: "Master revision table - chronic disease management and the Chronic Care Model",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Chronic Care Model (Wagner, MacColl Institute 1998)**: six elements create **productive interactions** between an **informed, activated patient** and a **prepared, proactive team**, giving better outcomes."],
        ["Burden", "NCDs about **74% of global deaths** (WHO 2023), **63-65% in India**; ICMR-INDIAB 2023: **diabetes 11.4% (101 million), hypertension 35.5%**; multimorbidity common after 60 (LASI)."],
        ["Why acute care fails", "Reactive episodes, **tyranny of the urgent**, **clinical inertia**, non-adherence about 50% (WHO 2003), fragmentation, out-of-pocket cost, no register."],
        ["Six elements", "Community: **community resources and policies**; **health system organisation**. Practice: **self-management support, delivery system design, decision support, clinical information systems**."],
        ["Related frameworks", "**Expanded CCM (Barr 2003)** adds population health promotion; **WHO ICCC 2002** micro, meso, macro; **Kaiser pyramid** 70-80 / 15-20 / 3-5%; PCMH."],
        ["Self-management support", "Builds **self-efficacy** (Bandura); **5 As** - assess, advise, agree, assist, arrange; action plan with **confidence 7 or more**; Stanford CDSMP six weekly 2.5-hour sessions; teach-back; DSMES at four critical times."],
        ["Registers and recall", "**Register** of every patient with the condition; weekly **due list**; **recall** invites patient, **reminder** prompts clinician; trace defaulters; CBAC by ASHA for 30 and above; NP-NCD portal with ABHA."],
        ["Delivery design", "**Planned visits** separate from acute visits; team roles - MO, CHO, nurse, pharmacist, ASHA; group visits; case management for top tier; simple stepwise protocols (HEARTS, IHCI)."],
        ["Decision support and information", "ICMR STW, IHCI protocol, eSanjeevani; registry, reminders, feedback; indicators - **BP below 140/90, HbA1c below 7%, 3-month loss to follow-up**; audit cycle."],
        ["Structured review", "Patient agenda first; measure control; complication screen (foot, eye, ACR, eGFR); medication review; **intensify if off target**; action plan; next date and recall entry."],
        ["Special groups", "**Multimorbidity (NICE NG56)** - treatment burden, deprescribing; frail elderly HbA1c below 8.0%; depression (PHQ-9); GDM recall OGTT at 4-12 weeks post-partum; TB and HIV registers."],
        ["Evidence", "Multicomponent CCM improves HbA1c, BP and process measures (Coleman 2009; Tsai 2005); **ACIC** for practices, **PACIC** for patients, **PAM-13** for activation."],
        ["Indian programmes", "**NP-NCD 2023**, **Ayushman Arogya Mandir** (12 packages), **75/25 initiative**, IHCI with Simple app, free drugs, Jan Aushadhi, PM-JAY."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From population to controlled patient: the PHC recall pathway",
        steps: [
          { label: "ASHA fills CBAC for everyone aged 30 and above", detail: "Risk score flags who to screen first" },
          { label: "Screening at Ayushman Arogya Mandir", detail: "BP, random glucose, oral, breast and cervical cancer", tone: "decision" },
          { label: "Confirmed by medical officer, entered in register", detail: "NP-NCD portal linked to ABHA; baseline tests" },
          { label: "Protocol treatment and self-management plan", detail: "Stepwise drugs; 5 As; action plan with confidence 7 or more" },
          { label: "Planned review and monthly refill", detail: "CHO refills stable patients; tests ready before the visit" },
          { label: "Missed visit on the due list?", detail: "Phone, SMS or ASHA home visit within days", tone: "warn" },
          { label: "Audit control and loss to follow-up", detail: "BP below 140/90, HbA1c below 7%; quarterly feedback", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Kaiser pyramid: matching intensity of care to need",
        caption: "Move patients up or down the ladder as their condition changes.",
        steps: [
          { label: "Population health promotion", detail: "Whole population: CBAC, tobacco control, salt reduction" },
          { label: "Level 1: supported self-care", detail: "About 70-80%: stable, education, periodic planned review", tone: "good" },
          { label: "Level 2: disease or care management", detail: "About 15-20%: protocol team care, nurse-led clinic, closer recall", tone: "decision" },
          { label: "Level 3: case management", detail: "About 3-5%: complex multimorbidity, named case manager, home visits", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Reactive acute care versus planned chronic care",
        columns: ["Feature", "Reactive acute care", "Planned chronic care"],
        rows: [
          ["Trigger", "Patient brings a complaint", "Register and recall"],
          ["Patient role", "Passive", "Informed and activated"],
          ["Team", "Doctor alone", "MO, CHO, nurse, pharmacist, ASHA"],
          ["Information", "Memory", "Registry, reminders, feedback"],
          ["Treatment", "Clinical inertia common", "Protocol intensification to target"],
          ["Non-attenders", "Unknown", "Traced and recalled"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Chronic Care Model**: Wagner, MacColl Institute, 1998; a framework to redesign care for long-term conditions.",
            "Six elements produce **productive interactions** between an informed, activated patient and a prepared, proactive team.",
            "NCDs cause about **74% of global deaths** and about 63-65% of deaths in India.",
            "**ICMR-INDIAB 2023**: diabetes 11.4%, prediabetes 15.3%, hypertension 35.5% in Indian adults.",
            "**Multimorbidity** is the norm after 60; single-disease thinking fails these patients.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Reactive care** waits for complaints, but chronic disease is silent until complications.",
            "**Tyranny of the urgent**: acute problems crowd out monitoring and prevention tasks.",
            "**Clinical inertia**: failure to intensify treatment when the target is missed.",
            "**Non-adherence** to long-term therapy averages about 50% (WHO 2003).",
            "Fragmentation, out-of-pocket cost and **no register** complete the picture.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Community elements: **community resources and policies**, and **health system organisation**.",
            "Practice elements: **self-management support, delivery system design, decision support, clinical information systems**.",
            "**Expanded CCM (Barr 2003)** adds population health promotion and healthy public policy.",
            "**WHO ICCC 2002** adapts the model to low-resource settings at micro, meso and macro levels.",
            "**Kaiser pyramid**: self-care 70-80%, disease management 15-20%, case management 3-5%.",
            "**PAM-13** grades patient activation into four levels.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Self-management support** builds knowledge, skills and confidence, not just information.",
            "**Self-efficacy** (Bandura) predicts behaviour change better than knowledge does.",
            "**5 As**: assess, advise, agree, assist, arrange.",
            "**Action plan** must score 7 or more on a 0-10 confidence scale, else shrink it.",
            "**Stanford CDSMP**: six weekly 2.5-hour sessions led by trained lay leaders.",
            "**Teach-back** confirms understanding; essential when literacy is low.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Register** every patient with the condition; validate from prescriptions, labs and screening lists.",
            "**Recall** invites the patient; a **reminder** prompts the clinician during a visit.",
            "Weekly **due list** finds patients overdue and those who missed refills.",
            "**Planned visits** with pre-visit tests and defined team roles.",
            "Simple **stepwise protocols** let CHOs and nurses refill and titrate safely.",
            "**Intensify** when off target; agree a goal; set the next date.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Multimorbidity (NICE NG56)**: assess treatment burden, deprescribe, one coordinating clinician.",
            "**Frail elderly**: relaxed targets, such as HbA1c below 8.0%; avoid hypoglycaemia and falls.",
            "**Depression** worsens adherence; screen with PHQ-2 then PHQ-9.",
            "**Gestational diabetes**: recall for 75 g OGTT at 4-12 weeks post-partum (India 6 weeks), then every 1-3 years.",
            "**TB and HIV** registers with defaulter tracing are India's original chronic care models.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Hypertension**: BP each refill; annual creatinine, potassium, urine protein, lipids and ECG.",
            "**Diabetes**: HbA1c 3-monthly until at target, then 6-monthly; annual foot, eye, ACR, eGFR.",
            "Refer when **off target on maximum protocol**, complications appear or secondary cause is suspected.",
            "**Referral is not discharge**: keep the patient on the register for shared care.",
            "After admission, reconcile medicines and review within **7-14 days**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Hypertensive emergency**: BP 180/120 or more with target-organ symptoms; admit.",
            "**DKA or HHS**: vomiting, drowsiness, high glucose and ketones; admit.",
            "**Severe hypoglycaemia** needing help from another person; review drugs urgently.",
            "**Spreading foot infection** or gangrene; same-day referral.",
            "Protocol care can harm: **over-treatment** of the frail and box-ticking over the patient's agenda.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NP-NCD 2023** replaced NPCDCS; scope widened to CKD, COPD, NAFLD and stroke.",
            "**Ayushman Arogya Mandir** (2023) delivers 12 packages with CHO-led NCD follow-up.",
            "**75/25 initiative** (2023): 75 million on standard care for hypertension or diabetes by 2025.",
            "**WHO 2023** hypertension report backs HEARTS: protocols, team care, registers, steady drug supply.",
            "**ADA 2025**: DSMES at diagnosis, annually, at complications and at transitions.",
          ],
        },
      ],
      tables: [
        {
          heading: "Protocol drugs in primary-care NCD programmes",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amlodipine", "5 mg oral once daily, up to 10 mg", "Long term", "Ankle oedema, flushing"],
            ["Telmisartan", "40 mg oral once daily, up to 80 mg", "Long term; check potassium and creatinine", "Hyperkalaemia; avoid in pregnancy"],
            ["Chlorthalidone", "12.5 mg oral once daily, up to 25 mg", "Long term", "Low sodium and potassium, gout"],
            ["Metformin", "500 mg oral with meals, up to 1 g twice daily", "Long term; reduce at eGFR 30-44, stop below 30", "GI upset, B12 deficiency"],
            ["Glimepiride", "1 mg oral before breakfast, up to 4-8 mg", "Long term", "Hypoglycaemia, weight gain"],
            ["Atorvastatin", "10-20 mg (moderate) or 40-80 mg (high) oral at night", "Long term", "Myalgia, raised liver enzymes"],
            ["Aspirin", "75-150 mg oral once daily", "Long term, secondary prevention only", "GI bleeding"],
          ],
        },
        {
          heading: "Six elements of the Chronic Care Model with Indian examples",
          columns: ["Element", "Meaning", "Indian example"],
          rows: [
            ["Health system organisation", "Leadership, priorities, incentives", "NP-NCD, 75/25 initiative"],
            ["Delivery system design", "Team roles, planned visits, follow-up", "Fixed-day NCD clinic, CHO refills, ASHA visits"],
            ["Decision support", "Protocols and specialist access", "ICMR STW, IHCI protocol, eSanjeevani"],
            ["Clinical information systems", "Registry, reminders, feedback", "NCD register, NP-NCD portal, Simple app"],
            ["Self-management support", "Skills and confidence to self-manage", "5 As, action plans, home BP monitoring"],
            ["Community resources", "Links outside the clinic", "Yoga groups, SHGs, Jan Aushadhi, PM-JAY"],
          ],
        },
        {
          heading: "Recall schedule for common chronic conditions",
          columns: ["Condition", "Periodic check", "Annual review"],
          rows: [
            ["Hypertension", "BP each refill; 3-monthly when stable", "Creatinine, potassium, urine protein, lipids, ECG"],
            ["Type 2 diabetes", "HbA1c 3-monthly, then 6-monthly at target", "Foot, retina, urine ACR, eGFR, lipids"],
            ["Asthma", "Control and inhaler technique", "Action plan, triggers, influenza vaccine"],
            ["COPD", "After each exacerbation", "CAT or mMRC, smoking, vaccines, rehabilitation"],
            ["Post-GDM", "75 g OGTT at 4-12 weeks post-partum", "Glucose test every 1-3 years"],
          ],
        },
      ],
      remember: [
        "CCM equation: **informed, activated patient + prepared, proactive team = productive interactions**.",
        "Six elements: **'He Delivered Decisions In Self-help Communities'**.",
        "**5 As**: assess, advise, agree, assist, arrange.",
        "**Recall** invites the patient; **reminder** prompts the doctor.",
        "Kaiser pyramid **70-80 / 15-20 / 3-5**.",
        "No register, no denominator, **no audit**.",
        "Confidence below **7**: make the goal smaller.",
        "India chain: **CBAC, AAM screening, MO treats, CHO refills, NCD portal tracks**.",
      ],
    },
  },
};

export default revision;
