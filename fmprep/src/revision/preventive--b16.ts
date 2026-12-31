import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-healthcare-worker-vaccination-safety": {
    checked: "2026-12",
    updated: [
      "MoHFW order August 2024: institutional FIR within 6 hours of violence against a health worker",
      "National Task Force 2024: no separate central law recommended; state laws and BNS considered sufficient",
      "OSH Code 2020 in force from 21 November 2025: free annual health check for workers",
      "CDC/NTCA 2019: no routine annual TB testing in the US; Indian guidance still advises yearly screening",
    ],
    master: {
      heading: "Protecting health workers - the whole answer",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Employer-run programme from joining to leaving, covering contract and waste staff"],
        ["Pre-joining check", "History, vaccine proof, TB symptoms, chest X-ray, skin, job matching; confidential"],
        ["Hepatitis B", "20 mcg IM 0, 1, 6 months; anti-HBs at 1-2 months; 10 mIU/mL or more is immune"],
        ["Low titre", "HBsAg, second full series, retest; two failed series is a non-responder"],
        ["Other vaccines", "MMR x2, varicella x2, influenza yearly, Tdap once then 10-yearly"],
        ["Hierarchy", "Eliminate, substitute, engineer, administer, PPE last"],
        ["Sharps", "No recapping; user disposes; puncture-proof box; close at three-quarters"],
        ["After injury", "Wash, report, assess source; HIV prophylaxis ideally within 2 hours, never after 72"],
        ["TB", "Triage and mask patient, ventilate, fit-tested N95, yearly screen, NAAT if symptoms"],
        ["N95", "Fit test before use and yearly; seal check every time; no beard"],
        ["Pregnancy", "No MMR or varicella; give Tdap and influenza; avoid radiation and cytotoxics"],
        ["Violence", "Prevention cell, CCTV, alarm, de-escalation, FIR within 6 hours"],
        ["Audit", "Titre coverage, injury rate, reporting time, fit-test coverage"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hepatitis B check for a new worker",
        steps: [
          {
            label: "Ask for dates and titre",
            detail: "No record means unvaccinated",
          },
          {
            label: "Give missing doses",
            detail: "20 mcg IM at 0, 1, 6 months; do not restart",
          },
          {
            label: "Test anti-HBs",
            detail: "1-2 months after the last dose",
            tone: "decision",
          },
          {
            label: "10 mIU/mL or more",
            detail: "Responder: record, no routine booster",
            tone: "good",
          },
          {
            label: "Under 10 mIU/mL",
            detail: "Test HBsAg, then repeat full series and retest",
            tone: "warn",
          },
          {
            label: "Still under 10 with HBsAg negative",
            detail: "Non-responder: immunoglobulin after risky exposure",
            tone: "warn",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Hierarchy of controls for sharps and TB",
        steps: [
          {
            label: "Eliminate",
            detail: "Oral medicine in place of injection; care outdoors where possible",
            tone: "good",
          },
          {
            label: "Substitute",
            detail: "Blunt suture needle; plastic for glass",
          },
          {
            label: "Engineer",
            detail: "Safety needle, puncture-proof box; cross-ventilation",
          },
          {
            label: "Administer",
            detail: "Training, no-blame reporting; cough triage and fast-track",
          },
          {
            label: "PPE last",
            detail: "Gloves; fit-tested N95",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Fit test or seal check",
        columns: ["Feature", "Fit test", "Seal check"],
        rows: [
          ["Purpose", "Choose model and size", "Confirm today's fit"],
          ["Who", "Trained tester", "The wearer"],
          ["When", "Before first use, yearly, face or model change", "Every time it is worn"],
          ["Method", "Taste aerosol or fit factor 100 or more", "Breathe in and out and feel for leaks"],
          ["Beard", "Cannot be tested", "Will leak"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Occupational health programme** covers all staff, including students, contract and waste workers.",
            "Hazards: **biological, sharps, chemical and radiation, ergonomic, psychosocial**.",
            "Risk after needlestick if non-immune: **HBV up to 30%**, HCV about 3% or less, HIV 0.3%.",
            "In high-burden countries about **57%** of health workers have latent TB.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Sharps**: recapping, disposal, overfilled boxes, haste and new staff.",
            "**TB**: undiagnosed coughers, poor ventilation, sputum induction, intubation and bronchoscopy.",
            "**Violence**: long waits, sudden death, poor communication and uncontrolled visitors.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Hierarchy: **eliminate, substitute, engineer, administer, PPE**.",
            "Airborne order: **administrative, environmental, respiratory**.",
            "Hepatitis B status: **responder, non-responder, response unknown, unvaccinated**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Anti-HBs** at 1-2 months after the last dose; 10 mIU/mL or more is immune.",
            "Under 10: test **HBsAg**, repeat the series and retest.",
            "Yearly **TB symptom check and chest X-ray** in India; NAAT on the same day if symptomatic.",
            "**Fit factor 100 or more** passes a half-face respirator on quantitative testing.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Hepatitis B vaccine** 20 mcg IM at 0, 1 and 6 months; continue, never restart.",
            "**MMR and varicella**: two doses each if non-immune, not in pregnancy.",
            "**Influenza** yearly; **Tdap** once, then Td every 10 years.",
            "**Sharps**: never recap, dispose at once, close the box at three-quarters.",
            "**After injury**: wash, report, assess; HIV prophylaxis ideally within 2 hours.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Mask the cougher**, separate, fast-track and treat early.",
            "Seat staff with air flowing **worker to patient to outside**.",
            "**N95** for TB, measles, varicella and aerosol procedures; seal check each time.",
            "After assault: **safety, treatment, evidence, police, counselling**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: Tdap at 27-36 weeks, influenza and hepatitis B are allowed.",
            "**Avoid in pregnancy**: live vaccines, cytotoxics, unprotected radiation and non-immune varicella contact.",
            "**HBsAg-positive worker** may work; expert panel for exposure-prone surgery.",
            "**Immunosuppressed worker**: move from TB areas if requested, without loss of pay.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Pulmonary TB**: return after at least 2 weeks of effective treatment with improvement.",
            "**Varicella contact, non-immune**: off work day 8 to day 21.",
            "**Measles contact, non-immune**: off work day 5 to day 21.",
            "Audit **titre coverage, injury rate, reporting time and fit testing**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**August 2024**: head of institution ensures FIR within 6 hours.",
            "**National Task Force 2024** did not recommend a separate central law.",
            "**OSH Code** in force since 21 November 2025 with free annual health checks.",
          ],
        },
      ],
      tables: [
        {
          heading: "Staff vaccines",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Hepatitis B vaccine", "20 mcg IM deltoid", "0, 1, 6 months", "Sore arm; titre at 1-2 months"],
            ["MMR", "0.5 mL SC", "2 doses, 4 weeks apart", "Live: not in pregnancy"],
            ["Varicella vaccine", "0.5 mL SC", "2 doses, 4-8 weeks apart", "Live: not in pregnancy"],
            ["Tdap / Td", "0.5 mL IM", "Once, then every 10 years", "Each pregnancy at 27-36 weeks"],
            ["Influenza vaccine", "0.5 mL IM", "Every year", "Brief fever; use inactivated type in pregnancy"],
          ],
        },
        {
          heading: "Titre and action",
          columns: ["Result", "Meaning", "Action"],
          rows: [
            ["10 or more at 1-2 months", "Immune", "Record; no routine booster"],
            ["Under 10 at 1-2 months", "Non-response", "HBsAg, second series, retest"],
            ["Under 10 after years", "Unknown", "One challenge dose and retest"],
            ["Under 10 after two series", "Non-responder", "Immunoglobulin after risky exposure"],
          ],
        },
        {
          heading: "Work restriction",
          columns: ["Condition", "Off work until"],
          rows: [
            ["Pulmonary TB", "2 weeks of effective treatment and improving"],
            ["Varicella illness", "All lesions crusted"],
            ["Measles contact, non-immune", "Day 21 after last exposure"],
            ["Gastroenteritis", "48 hours symptom-free"],
            ["Influenza-like illness", "24 hours fever-free"],
          ],
        },
      ],
      remember: [
        "**Ten at two**: anti-HBs 10 mIU/mL, tested at 1-2 months.",
        "**Rule of threes**: HBV 30, HCV 3, HIV 0.3 per cent.",
        "**User disposes**: the person who uses the sharp discards it.",
        "**Fit yearly, seal every wear** for N95.",
        "**ESEAP**: Eliminate, Substitute, Engineer, Administer, PPE.",
        "**2, 6, 72**: prophylaxis in 2 hours, FIR in 6 hours, no HIV prophylaxis after 72.",
        "**Live waits, killed goes** in pregnancy.",
      ],
    },
  },
  "preventive-asha-anm-cho-community-workers": {
    checked: "2026-12",
    updated: [
      "SSBSK (June 2026): HBNC and HBYC combined from birth to 36 months, with extra visits for at-risk children",
      "ASHA fixed incentive raised from Rs 2,000 to Rs 3,500 a month (2025)",
      "ASHA recognition amount after 10 years raised from Rs 20,000 to Rs 50,000 (2025)",
    ],
    master: {
      heading: "Community health team - the whole answer",
      columns: ["Heading", "What to write"],
      rows: [
        ["ASHA", "Resident woman volunteer, 1 per 1,000; activist, facilitator, care provider"],
        ["Selection", "Preferably 25-45 years, married, widowed or divorced, Class 10"],
        ["ANM", "ANC, immunisation, family planning, outreach records"],
        ["CHO", "Leads sub-centre Ayushman Arogya Mandir; NCD follow-up; eSanjeevani"],
        ["Anganwadi worker", "ICDS: food, growth monitoring, preschool"],
        ["HBNC", "Days 3, 7, 14, 21, 28, 42; add the first 24 hours for home birth"],
        ["HBYC", "Months 3, 6, 9, 12, 15"],
        ["SSBSK 2026", "Birth to 36 months; up to 9 newborn and 8 child visits if at risk"],
        ["Incentives", "Rs 3,500 monthly; JSY Rs 600 rural, Rs 400 urban; HBNC Rs 250"],
        ["VHSNC", "Village committee under Gram Panchayat; Rs 10,000 untied fund"],
        ["VHSND", "Monthly service day at the Anganwadi centre"],
        ["Supervision", "Facilitator for 10-25 ASHAs; monthly meeting; joint visits"],
        ["Referral", "Recognise, stabilise, 108, structured slip, back-referral"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Referral from home to hospital and back",
        steps: [
          {
            label: "ASHA finds a danger sign",
            detail: "One sign is enough",
            tone: "decision",
          },
          {
            label: "Stabilise and inform ANM or CHO",
            detail: "Warmth, position, first protocol dose",
          },
          {
            label: "Call 108 or 102 and phone ahead",
            detail: "Slip: problem, vitals, drugs with time",
          },
          {
            label: "Go to the right level",
            detail: "Bleeding or eclampsia goes straight to a First Referral Unit",
            tone: "warn",
          },
          {
            label: "Hospital sends back-referral",
            detail: "Diagnosis, medicines, next date",
          },
          {
            label: "ASHA home visit",
            detail: "Within 48-72 hours",
            tone: "good",
          },
        ],
      },
      {
        kind: "cycle",
        heading: "Supportive supervision cycle",
        steps: [
          {
            label: "Observe",
            detail: "Watch one skill in a home",
          },
          {
            label: "Verify",
            detail: "Check five records and the drug kit",
          },
          {
            label: "Coach",
            detail: "Praise, name one gap, show, let her do it",
          },
          {
            label: "Solve",
            detail: "Stock, payment, transport, safety",
          },
          {
            label: "Review",
            detail: "Same indicator next month",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "ASHA, ANM and CHO",
        columns: ["Feature", "ASHA", "ANM", "CHO"],
        rows: [
          ["Status", "Incentive-paid volunteer", "Salaried or contract", "Contract or regular"],
          ["Key word", "Mobilise", "Outreach care", "Clinic lead"],
          ["NCD role", "CBAC and follow-up", "BP and glucose check", "Refill and review"],
          ["Newborn role", "Home visits", "Joint visit if at risk", "Joint visit if at risk"],
          ["Reports to", "Facilitator and ANM", "Supervisor and MO", "PHC medical officer"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**ASHA** started with NRHM in 2005; about one per 1,000 people.",
            "Three roles: **activist, facilitator, community care provider**.",
            "**ANM** is salaried outreach staff; **CHO** leads the sub-centre Ayushman Arogya Mandir.",
            "**Anganwadi worker** belongs to Women and Child Development, not Health.",
          ],
        },
        {
          title: "Selection and training",
          points: [
            "**Resident woman**, preferably 25-45 years and married, widowed or divorced.",
            "**Class 10** preferred; relaxed if no candidate is available.",
            "**Modules 6 and 7** teach newborn and child care.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**ASHA** finds and follows; **ANM** tests and vaccinates.",
            "**CHO** gives clinic care and refills doctor-started medicines.",
            "**Doctor** diagnoses, starts long-term drugs and supervises.",
            "**ASHA facilitator** mentors about 10-25 ASHAs.",
          ],
        },
        {
          title: "Home visits",
          points: [
            "**HBNC**: days 3, 7, 14, 21, 28 and 42; add the first 24 hours for home birth.",
            "**HBYC**: months 3, 6, 9, 12 and 15.",
            "**SSBSK 2026** joins both, from birth to 36 months.",
            "**At-risk newborn**: up to 9 visits; ANM and CHO join on days 3 and 7.",
            "**At-risk child**: up to 8 visits up to 36 months.",
          ],
        },
        {
          title: "Community platforms",
          points: [
            "**VHSNC**: village committee under the Gram Panchayat, untied fund Rs 10,000.",
            "**VHSND**: monthly service day at the Anganwadi centre.",
            "**Jan Arogya Samiti**: attached to the Ayushman Arogya Mandir.",
            "**Mahila Arogya Samiti**: urban slum women's group.",
          ],
        },
        {
          title: "Incentives",
          points: [
            "**Rs 3,500 a month** for routine activities, plus task-based payments.",
            "**JSY**: Rs 600 rural and Rs 400 urban.",
            "**Immunisation**: Rs 100 under 1 year and Rs 75 by 2 years.",
            "**HBNC**: Rs 250; states may add a top-up.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Newborn**: not feeding, 60 or more breaths, fever, cold, convulsion.",
            "**Mother**: heavy bleeding, convulsion, severe headache, fever, self-harm thoughts.",
            "**Child**: cannot drink, lethargic, severe wasting.",
            "**Adult**: chest pain, facial droop, limb weakness, breathlessness at rest.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Recognise, stabilise, call, inform, choose the right level, close the loop**.",
            "Use **108** for emergencies and **102** for mother and child transport.",
            "**Back-referral** and an ASHA visit within 48-72 hours.",
            "**Supervise** by joint visits, record checks and timely payment.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**SSBSK** launched on 29 June 2026.",
            "**Fixed incentive** increased to Rs 3,500 a month in 2025.",
            "**Recognition amount** after 10 years increased to Rs 50,000 in 2025.",
          ],
        },
      ],
      tables: [
        {
          heading: "Community team medicines",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["ORS", "After each loose stool, oral", "Until diarrhoea stops", "Refer severe dehydration"],
            ["Zinc", "20 mg oral (10 mg at 2-6 months)", "14 days", "Vomiting"],
            ["Iron-folic acid", "60 mg + 500 mcg oral daily", "180 days, then 180 postpartum", "Constipation, black stools"],
            ["Oxytocin", "10 IU IM", "Once after birth", "Keep cold"],
            ["Magnesium sulphate", "5 g IM each buttock", "Once before transfer", "Check knee jerks and breathing"],
          ],
        },
        {
          heading: "Who does what",
          columns: ["Task", "ASHA", "ANM", "CHO"],
          rows: [
            ["NCD", "CBAC", "BP and glucose", "Follow-up and refill"],
            ["Pregnancy", "Register and escort", "Antenatal check", "Risk review"],
            ["Child", "Home visit", "Vaccine", "Illness care"],
            ["TB", "Refer and support", "Sample collection", "Review and link"],
          ],
        },
        {
          heading: "Committee or day",
          columns: ["Name", "What it is", "Where"],
          rows: [
            ["VHSNC", "Committee", "Village"],
            ["VHSND", "Monthly service day", "Anganwadi centre"],
            ["Jan Arogya Samiti", "Facility committee", "Ayushman Arogya Mandir"],
            ["Mahila Arogya Samiti", "Women's group", "Urban slum"],
            ["Rogi Kalyan Samiti", "Management society", "PHC or hospital"],
          ],
        },
      ],
      remember: [
        "**3-7-14-21-28-42**, plus the first day if born at home.",
        "**3-6-9-12-15** are months, for HBYC.",
        "**Committee or Day**: VHSNC ends in C, VHSND ends in D.",
        "**ASHA finds, ANM tests, CHO follows, doctor decides.**",
        "**AAA**: ASHA, ANM and Anganwadi worker.",
        "**A referral without a reply is half a referral.**",
        "**Pay on time**: the cheapest quality improvement.",
      ],
    },
  },
  "preventive-communicable-disease-notification": {
    checked: "2026-12",
    updated: [
      "NCDC 2026: vaccine-preventable disease surveillance moving to IDSP, full transfer planned by 31 March 2027",
      "Snakebite: Centre's November 2024 request followed by state orders, including Jharkhand and Maharashtra in 2026",
      "Haryana regulations amended 2026: confirmed vector-borne disease reported within 24 hours",
      "BNS sections 223, 271 and 272 replace IPC 188, 269 and 270 from 1 July 2024",
    ],
    master: {
      heading: "Disease notification - the whole answer",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Disease that must by law be reported to the health authority"],
        ["List", "Set mainly by states; no single national list"],
        ["Law", "Epidemic Diseases Act 1897, state Acts, TB order 2012 and gazette 2018"],
        ["Penalty", "BNS 271 negligent, 272 malignant, 223 disobedience"],
        ["On suspicion", "AFP, measles, diphtheria, cholera, plague, Nipah, rabies, clusters"],
        ["TB", "Ni-kshay; all providers; clinical diagnosis included; Rs 500 + 500"],
        ["Dengue", "NS1 ELISA to day 5, IgM ELISA later; district unit and IHIP"],
        ["Forms", "S worker, P doctor, L laboratory; week is Monday to Sunday"],
        ["Urgent route", "Phone, then portal or event alert"],
        ["Record", "Onset date, address, certainty, sample, reference number"],
        ["Confidentiality", "Consent not needed; tell the patient; minimum data"],
        ["HIV", "2017 Act, section 8: consent with listed exceptions"],
        ["Barriers", "Ignorance, workload, fear; fix with one named person"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "How to notify from a private clinic",
        steps: [
          {
            label: "Suspect a listed disease or cluster",
            detail: "Use the case definition",
            tone: "decision",
          },
          {
            label: "Treat and isolate first",
            detail: "Do not delay care for forms",
            tone: "warn",
          },
          {
            label: "Phone if urgent",
            detail: "AFP, diphtheria, cholera, Nipah, rabies, cluster",
          },
          {
            label: "Enter on the right portal",
            detail: "TB on Ni-kshay; others on IHIP or state form",
          },
          {
            label: "Write number, date and time",
            detail: "Tell the patient what was reported",
          },
          {
            label: "Update result and outcome",
            detail: "Confirmed, discarded, recovered or died",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Which report goes where",
        root: "Reportable event",
        arms: [
          {
            label: "Tuberculosis",
            tone: "neutral",
            steps: ["Ni-kshay", "Include clinical and extrapulmonary TB", "Report outcome"],
          },
          {
            label: "Epidemic-prone disease",
            tone: "warn",
            steps: ["Phone district unit", "IHIP P or L form", "Contact and source control"],
          },
          {
            label: "Vaccine event",
            tone: "neutral",
            steps: ["District Immunisation Officer", "Serious event at once"],
          },
          {
            label: "Injury or poisoning",
            tone: "decision",
            steps: ["Police intimation", "Medico-legal record"],
          },
        ],
      },
      {
        kind: "compare",
        heading: "S, P and L forms",
        columns: ["Feature", "S form", "P form", "L form"],
        rows: [
          ["Filled by", "ANM or health worker", "Doctor", "Laboratory"],
          ["Basis", "Symptoms", "History and examination", "Confirmed test"],
          ["Strength", "Sensitive, early", "Clinical judgement", "Specific"],
          ["Example", "Fever with rash", "Probable measles", "Measles IgM positive"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Notifiable disease**: must by law be reported to the health authority.",
            "**No single national list**; states and Union territories decide.",
            "**Private doctors** have the same duty as government doctors.",
            "Over **36%** of India's 2024 TB notifications came from the private sector.",
          ],
        },
        {
          title: "Legal basis",
          points: [
            "**Epidemic Diseases Act 1897** and state public health Acts.",
            "**TB order 2012** and gazette of March 2018.",
            "**BNS 271**: negligent spread, up to 6 months. **BNS 272**: malignant spread, up to 2 years.",
            "**BNS 223**: disobeying a public order.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Report on suspicion**: AFP, measles, diphtheria, cholera, plague, Nipah, rabies and clusters.",
            "**Report on diagnosis**: TB, including clinical and extrapulmonary disease.",
            "**State-dependent**: dengue, malaria, snakebite, leptospirosis and others.",
            "**Certainty**: suspected, probable or confirmed.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Fever with rash**: measles or rubella.",
            "**Sudden floppy limb under 15 years**: AFP.",
            "**Throat membrane**: diphtheria.",
            "**Severe watery diarrhoea in an adult**: cholera.",
            "**Fear of water after a bite**: rabies.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Dengue**: NS1 ELISA to day 5, IgM ELISA after day 5, or RT-PCR.",
            "**AFP**: two stools, 24 hours apart, within 14 days.",
            "**Measles**: IgM serum within 28 days; swab or urine within 7 days.",
            "**TB**: NAAT; notify even when the diagnosis is clinical.",
          ],
        },
        {
          title: "How to notify",
          points: [
            "**Phone first** for dangerous disease, then use the portal.",
            "**TB** goes on Ni-kshay; epidemic-prone disease goes on IHIP.",
            "**S form** by worker, **P form** by doctor, **L form** by laboratory.",
            "**Write** the reference number, date and time in the record.",
            "**Referral** does not complete the duty.",
          ],
        },
        {
          title: "TB notification",
          points: [
            "**Facility ID** is needed on Ni-kshay.",
            "**Rs 500 + Rs 500** to private providers for notification and outcome.",
            "**Patient support**: Rs 1,000 a month through Ni-kshay Poshan Yojana.",
            "**After entry**: HIV, glucose, resistance test and contact screening.",
          ],
        },
        {
          title: "Confidentiality",
          points: [
            "**Consent is not needed** for lawful notification, but tell the patient.",
            "Share **minimum data** with the authorised officer only.",
            "**HIV** has extra protection under the 2017 Act.",
            "**Never** inform an employer or neighbour without consent or a legal order.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**VPD surveillance** is moving to IDSP, with full transfer planned by 31 March 2027.",
            "**Snakebite and human rabies** are notifiable in a growing number of states.",
            "**Haryana 2026**: confirmed vector-borne disease reported within 24 hours.",
          ],
        },
      ],
      tables: [
        {
          heading: "First medicine while the report is sent",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ciprofloxacin, meningococcal contact", "500 mg oral", "Single dose", "Use ceftriaxone in pregnancy"],
            ["Benzathine penicillin, diphtheria contact", "1.2 MU IM (0.6 MU under 30 kg)", "Single dose", "Penicillin allergy"],
            ["Azithromycin, pertussis contact", "500 mg, then 250 mg oral", "5 days", "QT prolongation"],
            ["Doxycycline, cholera in adults", "300 mg oral", "Single dose", "Not in pregnancy"],
            ["Vitamin A, measles from 1 year", "2 lakh IU oral", "2 days", "Vomiting"],
          ],
        },
        {
          heading: "Where and how fast",
          columns: ["Disease", "Where", "When"],
          rows: [
            ["AFP", "District officer", "Immediately"],
            ["TB", "Ni-kshay", "On diagnosis"],
            ["Dengue", "District unit, IHIP", "Within 24 hours in many states"],
            ["Cluster", "Event alert and phone", "Immediately"],
          ],
        },
        {
          heading: "Not a disease notification",
          columns: ["Event", "Report to"],
          rows: [
            ["Birth or death", "Registrar, within 21 days"],
            ["Assault or poisoning", "Police"],
            ["Serious vaccine event", "District Immunisation Officer"],
            ["Drug reaction", "Pharmacovigilance Programme of India"],
            ["Occupational disease", "Labour authority"],
          ],
        },
      ],
      remember: [
        "**SPL**: Symptoms, Physician, Laboratory.",
        "**271 negligent, 272 malignant, 223 disobedient.**",
        "**Suspect, phone, confirm** for dangerous disease.",
        "**2-24-14**: two stools, 24 hours apart, within 14 days for AFP.",
        "**500 + 500** for private TB notification and outcome.",
        "**Referral is not notification.**",
        "**Tell the patient, not the neighbours.**",
      ],
    },
  },
};

export default revision;
