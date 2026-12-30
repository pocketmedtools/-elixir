import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-medically-unexplained-symptoms": {
    checked: "2026-10",
    updated: [
      "ICD-11 (2022): bodily distress disorder 6C20 replaces somatoform disorders",
      "DSM-5-TR (2022): somatic symptom disorder defined by excessive response, not lack of explanation",
      "NICE NG193 (2021): antidepressants may be considered; do not start opioids, gabapentinoids or benzodiazepines for chronic primary pain",
      "NICE NG206 (2021): graded exercise therapy dropped for ME/CFS; pacing advised",
      "Tele-MANAS 14416 (MoHFW 2022) added as follow-up support",
    ],
    master: {
      heading: "Medically unexplained symptoms - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Real bodily symptoms 3 months or more, distressing, not adequately explained by structural disease; now called persistent physical symptoms"],
        ["Burden", "15-30% of primary care visits; SSD 5-7% of adults; NMHS 2015-16 current mental morbidity 10.6%"],
        ["Classification", "DSM-5-TR somatic symptom disorder, illness anxiety, conversion, factitious; ICD-11 bodily distress disorder 6C20"],
        ["Mechanism", "Predictive processing, central sensitisation, somatosensory amplification, fear-avoidance cycle"],
        ["Three Ps", "Predisposing (adversity), precipitating (infection, stress), perpetuating (worry, avoidance, over-investigation)"],
        ["History", "Full symptom history, ICE, BATHE, PHQ-9, GAD-7, PHQ-15, suicide risk, drugs, function in numbers"],
        ["Examination", "Examine the part; weight, vitals; positive functional signs (Hoover, give-way, entrainment)"],
        ["Investigations", "One limited panel: CBC, ESR/CRP, HbA1c, TSH, creatinine, LFT, calcium, urine; explain normal results first"],
        ["Consultation", "Legitimise, tangible explanation, reattribution: understood, broaden agenda, make the link"],
        ["Treatment", "Scheduled visits 2-6 weekly, one doctor, graded activity, CBT, amitriptyline 10-50 mg or duloxetine 30-60 mg"],
        ["Avoid", "Opioids, benzodiazepines, gabapentinoids, tonics, injections, repeat tests, parallel referrals"],
        ["Red flags", "Weight loss, fever, focal signs, new symptom after 50-60, bleeding, abnormal labs, suicidality"],
        ["Referral", "Psychiatry for severe SSD or suicidality; pain clinic, rehabilitation; Tele-MANAS 14416"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to persistent unexplained symptoms",
        steps: [
          { label: "Full symptom history, ICE and examination", detail: "Patient must feel understood first" },
          { label: "Any red flag?", detail: "Weight loss, fever, focal sign, bleeding, age over 50-60, abnormal labs", tone: "decision" },
          { label: "Yes: investigate or refer for organic disease", tone: "warn" },
          { label: "No: one limited test panel, explained beforehand", detail: "CBC, ESR/CRP, HbA1c, TSH, creatinine, LFT, calcium, urine" },
          { label: "Screen mood and burden", detail: "PHQ-9, GAD-7, PHQ-15; ask about suicide" },
          { label: "Positive explanation and shared plan", detail: "Scheduled follow-up with one clinician", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepped management of MUS",
        steps: [
          { label: "Legitimise, explain, reassure with a mechanism", detail: "Primary care, every patient" },
          { label: "Scheduled visits, graded activity, sleep, breathing", detail: "Every 2-6 weeks with one doctor" },
          { label: "Brief CBT techniques, problem solving", detail: "GP or counsellor" },
          { label: "Drug therapy", detail: "Amitriptyline 10-50 mg nocte, duloxetine 30-60 mg, SSRI for depression" },
          { label: "Specialist CBT, psychiatry, pain or rehab team", detail: "Severe SSD, suicidality, disability", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "SSD vs illness anxiety vs factitious vs malingering",
        columns: ["Feature", "Somatic symptom disorder", "Illness anxiety disorder", "Factitious disorder", "Malingering"],
        rows: [
          ["Real symptoms", "Yes, prominent", "Absent or mild", "Fabricated", "Fabricated"],
          ["Deliberate", "No", "No", "Yes", "Yes"],
          ["Motive", "None", "Fear of disease", "Sick role", "External gain"],
          ["Duration", "Usually over 6 months", "6 months or more", "Any", "Any"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Persistent physical symptoms** are real symptoms not adequately explained by structural disease after reasonable assessment.",
            "They make up **15-30%** of primary care consultations.",
            "Somatic symptom disorder affects about **5-7%** of adults; half have depression or anxiety.",
            "In India, distress often presents as **body aches, burning, gas or weakness** (NMHS 2015-16).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Predisposing**: childhood adversity, anxious temperament, female sex, previous functional symptoms.",
            "**Precipitating**: infection, injury, bereavement, conflict or a real illness episode.",
            "**Perpetuating**: illness worry, avoidance, deconditioning and **over-investigation** by doctors.",
            "**Central sensitisation** and predictive processing make the symptom real but amplified.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Somatic symptom disorder**: distressing symptoms plus excessive thoughts, feelings or behaviours, usually over 6 months.",
            "**Illness anxiety disorder**: fear of serious disease with minimal symptoms for 6 months.",
            "**Functional neurological disorder**: positive signs such as Hoover sign and give-way weakness.",
            "**ICD-11 bodily distress disorder** is graded mild, moderate or severe.",
            "Factitious seeks the **sick role**; malingering seeks **external gain**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Multiple symptoms in several systems, long history, many normal reports and previous doctors.",
            "Ask **ICE**: ideas, concerns and expectations; fear of cancer or heart disease is common.",
            "Use **BATHE**: background, affect, trouble, handling, empathy.",
            "Screen with **PHQ-9, GAD-7 and PHQ-15**; always ask about suicidal thoughts.",
            "Examine the part that hurts; record weight and vital signs.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "One **limited panel**: CBC, ESR or CRP, HbA1c, TSH, creatinine, LFT, calcium and urine.",
            "**Explain what a normal result means** before ordering the test.",
            "Tests in low-probability symptoms **do not reduce anxiety** on their own.",
            "Do not repeat normal tests unless the picture changes; beware **incidentalomas**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Legitimise** the suffering and give a tangible mechanism, never 'nothing is wrong'.",
            "**Reattribution**: feeling understood, broadening the agenda, making the link.",
            "**Scheduled visits** every 2-6 weeks with one named clinician, not on demand.",
            "Agree **function goals**; graded activity, sleep hygiene and breathing retraining.",
            "**CBT** has the best evidence for symptoms and function.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Amitriptyline** 10 mg at night, titrated to 25-50 mg, for pain, IBS and poor sleep.",
            "**Duloxetine** 30 mg, then 60 mg daily, for fibromyalgia or pain with depression.",
            "**SSRI** such as sertraline 50 mg for comorbid depression or anxiety.",
            "**Avoid** opioids, benzodiazepines, gabapentinoids, tonics and repeated injections.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Iatrogenic harm**: radiation, needless surgery, opioid dependence and steroid side effects.",
            "Red flags: **weight loss, fever, focal signs**, bleeding, abnormal labs, onset after 50-60.",
            "About **5-10%** labelled functional later have organic disease; re-examine new symptoms.",
            "Poor prognosis with many symptoms, long duration, strong disease beliefs and litigation.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer with a **specific question** and prepare the patient for a normal result.",
            "Psychiatry for **suicidality**, severe SSD or psychotic features.",
            "Pain clinic or rehabilitation for chronic pain or functional neurological disability.",
            "**Tele-MANAS 14416** gives free 24-hour counselling support.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ICD-11 (2022)** introduced bodily distress disorder.",
            "**NICE NG193 (2021)**: do not start opioids, gabapentinoids or benzodiazepines for chronic primary pain.",
            "**NICE NG206 (2021)** dropped graded exercise therapy for ME/CFS.",
            "Diagnosis now rests on **positive features**, not exclusion alone.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in persistent physical symptoms",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amitriptyline", "10 mg orally at night, titrate to 25-50 mg", "Review at 6-8 weeks; continue if helpful", "Anticholinergic, sedation, QT; avoid after MI, glaucoma"],
            ["Duloxetine", "30 mg orally daily, then 60 mg", "3-6 months, then review", "Nausea, sweating, raised BP; avoid eGFR under 30"],
            ["Sertraline", "50 mg orally daily, up to 200 mg", "6 months after remission", "GI upset, sexual dysfunction, hyponatraemia"],
            ["Escitalopram", "5-10 mg orally daily, max 20 mg", "6 months after remission", "QT prolongation, hyponatraemia"],
          ],
        },
        {
          heading: "Somatic and related disorders",
          columns: ["Disorder", "Core feature", "Deliberate?"],
          rows: [
            ["Somatic symptom disorder", "Symptoms plus excessive response", "No"],
            ["Illness anxiety disorder", "Fear of disease, minimal symptoms", "No"],
            ["Functional neurological disorder", "Neurological symptoms with positive signs", "No"],
            ["Factitious disorder", "Faked for sick role", "Yes"],
            ["Malingering", "Faked for external gain", "Yes"],
          ],
        },
        {
          heading: "Screening tools",
          columns: ["Tool", "Cut-off", "Meaning"],
          rows: [
            ["PHQ-15", "15 or more", "High somatic symptom burden"],
            ["SSS-8", "12 or more", "High somatic symptom burden"],
            ["PHQ-9", "10 or more", "Moderate depression"],
            ["GAD-7", "10 or more", "Probable anxiety disorder"],
          ],
        },
      ],
      remember: [
        "**Legitimise, explain, plan**.",
        "**Three Ps**: predisposing, precipitating, perpetuating.",
        "Reattribution: **understood, broaden, link**.",
        "BATHE: **Background, Affect, Trouble, Handling, Empathy**.",
        "**Time-contingent**, not symptom-contingent, follow-up.",
        "Explain **what normal means** before you test.",
        "Hoover sign = **functional weakness**, not malingering.",
      ],
    },
  },
  "symptom-approach-red-flags-cancer": {
    checked: "2026-10",
    updated: [
      "NICE DG56 (2023): FIT 10 micrograms Hb/g faeces as gateway for colorectal referral",
      "NHS England (Oct 2023): 28-day Faster Diagnosis Standard replaced the two-week-wait target",
      "NICE NG234 (2023): MSCC - whole-spine MRI within 24 hours, dexamethasone 16 mg",
      "Endocrine Society (2023): denosumab or IV bisphosphonate for hypercalcaemia of malignancy",
      "NP-NCD (2023) renamed programme; 2025 national screening campaign; Budget 2025-26 day-care cancer centres",
    ],
    master: {
      heading: "Recognising cancer early - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Early diagnosis = symptomatic cancer found at earliest stage; screening = asymptomatic testing"],
        ["Burden", "India 14.6 lakh cases 2022 (ICMR-NCRP); men oral, lung; women breast, cervix; two-thirds present late"],
        ["Principle", "Act at PPV 3% or more (NICE NG12); suspected cancer referral within 2 weeks"],
        ["CAUTION", "Change in habit, sore, unusual bleeding, thickening, indigestion/dysphagia, mole change, nagging cough"],
        ["Lung / upper GI", "Haemoptysis 40 or over; dysphagia any age; 55 or over with weight loss and dyspepsia"],
        ["Colorectal", "FIT; refer if 10 micrograms Hb/g or more; IDA needs GI work-up"],
        ["Breast / gynae", "Lump 30 or over; PMB 55 or over; CA-125 at or above the age cut-off then ultrasound"],
        ["Urology / head-neck", "Visible haematuria 45 or over; oral ulcer over 3 weeks, red-white patch, neck lump or hoarseness 45 or over"],
        ["Others", "Myeloma: bone pain 60 or over; pancreas: jaundice 40 or over; skin: 7-point score 3 or more"],
        ["Examination", "Weight, nodes (Virchow), oral cavity, CBE, PS/PV with VIA, PR, skin"],
        ["Safety-net", "What to watch for, when to return, how; track results; investigate at third visit"],
        ["Emergencies", "MSCC (dexamethasone 16 mg, MRI 24 h), SVCO, hypercalcaemia, neutropenic sepsis, tumour lysis"],
        ["Programme", "NP-NCD PBS 30 and over: oral exam, CBE, VIA every 5 years; HPV, HBV vaccine; tobacco control"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Symptom to suspected cancer referral",
        steps: [
          { label: "Patient presents with a symptom", detail: "History, weight, nodes, targeted exam" },
          { label: "Meets a NICE NG12 criterion (PPV 3% or more)?", tone: "decision" },
          { label: "Yes: suspected cancer referral or direct test", detail: "Seen within 2 weeks; very urgent 48 h in children", tone: "warn" },
          { label: "Unclear: first-line tests", detail: "CBC, ESR, LFT, calcium, FIT, CA-125, PSA as indicated" },
          { label: "No: safety-net", detail: "What to watch, review in 2-4 weeks, document" },
          { label: "Persistent or third visit: investigate or refer", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Site-specific alarm triggers",
        root: "Alarm symptom",
        arms: [
          { label: "Chest / GI", tone: "warn", steps: ["Haemoptysis 40 or over", "Dysphagia any age", "FIT 10 or more", "IDA in men or postmenopausal women"] },
          { label: "Women", tone: "warn", steps: ["Breast lump 30 or over", "Postmenopausal bleeding", "CA-125 at or above the age cut-off", "Malignant-looking cervix"] },
          { label: "Head, neck, urology", tone: "warn", steps: ["Oral ulcer over 3 weeks", "Red or red-white patch", "Neck lump 45 or over", "Visible haematuria 45 or over"] },
          { label: "Systemic", tone: "decision", steps: ["Bone pain 60 or over (myeloma)", "Jaundice 40 or over", "New diabetes with weight loss over 60", "Thrombocytosis"] },
        ],
      },
      {
        kind: "compare",
        heading: "Screening vs early diagnosis",
        columns: ["Feature", "Screening", "Early diagnosis"],
        rows: [
          ["Who", "Asymptomatic population", "Symptomatic patients"],
          ["Trigger", "Age and programme", "Warning symptom or sign"],
          ["India example", "NP-NCD oral exam, CBE, VIA", "NICE-style urgent referral, safety-net"],
          ["Key tool", "Population test", "Clinical alertness, PPV threshold"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Early diagnosis** finds symptomatic cancer early; **screening** tests asymptomatic people.",
            "India had about **14.6 lakh** new cancers in 2022 (ICMR-NCRP).",
            "Men: **oral cavity and lung**; women: **breast and cervix**.",
            "About **two-thirds** present at advanced stage; tobacco causes about a third.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Age** over 50 is the strongest risk factor.",
            "**Tobacco** in any form, alcohol, obesity and inactivity.",
            "Infections: **HPV, hepatitis B and C, H. pylori**, EBV and HIV.",
            "Premalignant lesions: **leukoplakia, erythroplakia**, submucous fibrosis, Barrett, cirrhosis.",
            "Family history, BRCA or Lynch, and arsenic or asbestos exposure.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "NICE NG12 acts at a **PPV of 3% or more**.",
            "**Suspected cancer referral**: seen within 2 weeks; very urgent within 48 hours.",
            "England's **28-day Faster Diagnosis Standard** replaced the two-week-wait target in 2023.",
            "Three delays: **patient, primary care and secondary care** intervals.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**CAUTION**: change in habit, sore, bleeding, thickening, indigestion, mole change, nagging cough.",
            "**Haemoptysis** at 40 or over; **dysphagia** at any age.",
            "**Breast lump** at 30 or over; **postmenopausal bleeding** at 55 or over.",
            "**Visible haematuria** at 45 or over; oral ulcer over 3 weeks.",
            "**Bone pain** at 60 or over suggests myeloma; **jaundice** at 40 or over suggests pancreas.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Weight, pallor, jaundice, clubbing and all lymph node groups, including **Virchow node**.",
            "**Oral cavity** with torch in every tobacco user.",
            "**Clinical breast exam**, PS/PV with **VIA**, and per rectal exam when indicated.",
            "**Weighted 7-point checklist** for moles: score 3 or more means refer.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "CBC, ESR, LFT, calcium, creatinine and urine; **thrombocytosis** is a cancer clue.",
            "**FIT** 10 micrograms Hb/g or more: colorectal referral.",
            "**CA-125** at or above the age cut-off (35 at 40-49, 31 at 50-59): pelvic and abdominal ultrasound.",
            "Myeloma: **SPEP with serum free light chains**; tissue biopsy confirms all cancers.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Act on a **single alarm feature**; do not give a trial of treatment first.",
            "**Safety-net**: what to watch, when to return, how; document and track results.",
            "Investigate at the **third visit** for the same unexplained symptom.",
            "Never give **empirical ATT or steroids** for a mass without tissue.",
            "Offer **tobacco cessation** and the quitline 1800-112-356.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**MSCC**: dexamethasone 16 mg daily and whole-spine MRI within 24 hours.",
            "**Hypercalcaemia**: IV saline, then zoledronic acid 4 mg IV over 15 minutes.",
            "**Neutropenic sepsis**: piperacillin-tazobactam 4.5 g IV within 1 hour.",
            "SVCO and tumour lysis need same-day specialist care.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Write the **alarm symptom, findings and results** in the referral letter.",
            "Confirm the patient attended; keep a **failsafe log**.",
            "Negative test with persisting symptoms: **re-refer** or consider another site.",
            "Use **PM-JAY** and district day-care cancer centres.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE DG56 (2023)**: FIT 10 micrograms Hb/g is the colorectal gateway.",
            "**NP-NCD (2023)**: population screening at 30 and over at Ayushman Arogya Mandirs.",
            "**Union Budget 2025-26**: day-care cancer centres in all district hospitals.",
            "**Multi-cancer blood tests** remain investigational.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs while referring suspected cancer",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Dexamethasone (MSCC)", "16 mg orally or IV daily", "Until definitive treatment, then taper", "Hyperglycaemia, GI bleed; avoid before lymphoma biopsy"],
            ["Zoledronic acid", "4 mg IV over 15 minutes after saline", "Single dose", "Hypocalcaemia, renal toxicity, jaw osteonecrosis"],
            ["Piperacillin-tazobactam", "4.5 g IV every 6-8 hours", "Start within 1 hour", "Allergy, hypokalaemia"],
            ["Oral morphine", "2.5-5 mg orally 4-hourly", "Titrate 30-50% daily", "Constipation, drowsiness; add laxative"],
            ["Tranexamic acid", "1 g IV, then 1 g orally 8-hourly", "While bleeding", "Thrombosis"],
          ],
        },
        {
          heading: "NICE NG12 triggers",
          columns: ["Cancer", "Trigger", "Action"],
          rows: [
            ["Lung", "Haemoptysis 40 or over", "Suspected cancer referral"],
            ["Oesophagus/stomach", "Dysphagia any age", "Urgent endoscopy"],
            ["Colorectal", "FIT 10 or more", "Suspected cancer referral"],
            ["Breast", "Lump 30 or over", "Triple assessment"],
            ["Ovary", "CA-125 at or above the age cut-off", "Ultrasound"],
            ["Bladder", "Visible haematuria 45 or over", "Suspected cancer referral"],
            ["Oral", "Ulcer over 3 weeks, red-white patch", "Suspected cancer referral"],
          ],
        },
        {
          heading: "NP-NCD screening",
          columns: ["Cancer", "Who", "Method", "Interval"],
          rows: [
            ["Oral", "Adults 30 and over", "Oral visual examination", "5 years"],
            ["Breast", "Women 30-65", "Clinical breast examination", "5 years"],
            ["Cervix", "Women 30-65", "VIA", "5 years"],
          ],
        },
      ],
      remember: [
        "**CAUTION** for warning signs.",
        "NICE threshold: **PPV 3%**.",
        "**FIT 10** and **CA-125 by age** (35 at 40-49, lower from 50).",
        "**Erythroplakia** is worse than leukoplakia.",
        "**Third visit, same symptom**: investigate.",
        "New diabetes over 60 with weight loss: **think pancreas**.",
        "No **steroids or ATT** before tissue diagnosis.",
      ],
    },
  },
  "symptom-approach-polyuria-polydipsia": {
    checked: "2026-10",
    updated: [
      "DI renamed (2022): AVP deficiency (central) and AVP resistance (nephrogenic)",
      "Copeptin testing (Fenske NEJM 2018; Winzeler Lancet 2019) preferred over water deprivation where available",
      "Hyperglycaemic crises consensus 2024: DKA glucose 200 mg/dL, bicarbonate under 18, HHS osmolality over 300",
      "Endocrine Society 2023: denosumab or IV bisphosphonate for hypercalcaemia of malignancy",
      "Fifth International Workshop on PHPT 2022: updated surgical criteria",
      "ICMR-INDIAB 2023: diabetes 11.4%, prediabetes 15.3% in India",
    ],
    master: {
      heading: "Polyuria and polydipsia - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Urine over 3 L/day adult, over 2 L/m2/day child; separate from frequency by 24-hour volume"],
        ["Burden", "Diabetes commonest: ICMR-INDIAB 2023 11.4% (101 million); AVP-D about 1 in 25,000"],
        ["Physiology", "Osmolality 275-295; osmoreceptors, AVP, V2 receptor, aquaporin-2; urine up to 1200 mOsm/kg"],
        ["Step 1", "Urine osmolality under 300 = water diuresis; over 300 = solute diuresis"],
        ["Solute causes", "Hyperglycaemia (renal threshold 180 mg/dL), SGLT2i, mannitol, urea, saline, post-obstructive"],
        ["Water causes", "AVP-D (central), AVP-R (lithium, hypercalcaemia, hypokalaemia, CKD), primary polydipsia"],
        ["Sodium clue", "High-normal suggests DI; low-normal suggests primary polydipsia"],
        ["First-line tests", "Glucose, HbA1c, Na, K, corrected Ca, creatinine, urine routine, paired osmolalities"],
        ["Water deprivation", "Stop at 3% weight loss or Na over 145-150; desmopressin 2 micrograms; over 800 normal/PP, under 300 with over 50% rise AVP-D"],
        ["Copeptin", "Hypertonic saline over 4.9 pmol/L = PP; arginine over 3.8 at 60 min = PP; baseline 21.4 or more = AVP-R"],
        ["AVP-D treatment", "Desmopressin oral 100-200 micrograms 2-3 times daily or nasal 10-20 micrograms; sodium at 1 week"],
        ["AVP-R treatment", "Low-salt diet, hydrochlorothiazide 25 mg, amiloride 5-10 mg for lithium, indomethacin if refractory"],
        ["Hypercalcaemia", "Saline, zoledronic acid 4 mg IV, calcitonin 4 IU/kg, prednisolone for vitamin D toxicity"],
        ["Red flags", "DKA, Na over 150 or under 125, Ca over 14, visual field loss, infant or post-surgery polyuria"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up of polyuria",
        steps: [
          { label: "Confirm polyuria: 24-hour urine over 3 L", detail: "Small frequent voids = frequency, not polyuria", tone: "decision" },
          { label: "Glucose, HbA1c, Na, K, Ca, creatinine", detail: "Diabetes, hypokalaemia, hypercalcaemia, CKD first" },
          { label: "Urine osmolality", detail: "Over 300 = solute diuresis; under 300 = water diuresis", tone: "decision" },
          { label: "Water diuresis: check plasma sodium", detail: "High-normal suggests DI; low-normal suggests PP" },
          { label: "Water deprivation or copeptin test", detail: "Hypertonic saline copeptin over 4.9 pmol/L = PP" },
          { label: "AVP-D confirmed: MRI pituitary and anterior pituitary tests", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Causes of polyuria",
        root: "Polyuria over 3 L/day",
        arms: [
          { label: "Solute diuresis", tone: "neutral", steps: ["Diabetes mellitus", "SGLT2 inhibitors", "Mannitol, urea, saline", "Post-obstructive diuresis"] },
          { label: "AVP deficiency", tone: "warn", steps: ["Idiopathic or autoimmune", "Surgery or head injury", "Craniopharyngioma, germinoma", "LCH, sarcoid, TB"] },
          { label: "AVP resistance", tone: "warn", steps: ["Lithium", "Hypercalcaemia", "Hypokalaemia", "CKD, congenital AVPR2"] },
          { label: "Primary polydipsia", tone: "decision", steps: ["Psychogenic", "Dipsogenic", "Habitual drinking"] },
        ],
      },
      {
        kind: "compare",
        heading: "AVP-D vs AVP-R vs primary polydipsia",
        columns: ["Feature", "AVP deficiency", "AVP resistance", "Primary polydipsia"],
        rows: [
          ["Plasma sodium", "High-normal or high", "High-normal or high", "Low-normal"],
          ["Urine osm after deprivation", "Under 300", "Under 300", "Over 600-800"],
          ["Response to desmopressin", "Over 50% rise", "Little or none", "Little or none"],
          ["Copeptin", "Low", "High (21.4 or more)", "Stimulated over 4.9"],
          ["Treatment", "Desmopressin", "Thiazide, amiloride, low salt", "Fluid restriction"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Polyuria** is urine over **3 L/day** in adults, over 2 L/m2/day in children.",
            "Separate it from **frequency** with a 24-hour urine or frequency-volume chart.",
            "**Diabetes mellitus** is the commonest cause; India 11.4% (ICMR-INDIAB 2023).",
            "Central DI is now **AVP deficiency**; nephrogenic DI is **AVP resistance** (2022).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Solute**: hyperglycaemia, SGLT2 inhibitors, mannitol, urea, saline, post-obstructive diuresis.",
            "**AVP-D**: idiopathic, surgery, head injury, craniopharyngioma, germinoma, LCH, sarcoid, TB.",
            "**AVP-R**: **lithium**, hypercalcaemia, hypokalaemia, CKD, congenital AVPR2 mutation.",
            "**Primary polydipsia**: psychiatric illness, hypothalamic lesions, habitual drinking.",
            "India: **vitamin D injection toxicity** causes hypercalcaemic polyuria.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "AVP acts on **V2 receptors**, inserting **aquaporin-2** in collecting duct cells.",
            "Lithium enters cells via **ENaC**; amiloride blocks this entry.",
            "Calcium-sensing receptor activation by **hypercalcaemia** reduces concentrating ability.",
            "Primary polydipsia **washes out the medullary gradient**, blunting concentration.",
            "**Thiazides** cause volume contraction, so less water reaches the collecting duct.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask volume, nocturia, onset; **abrupt onset** suggests AVP-D.",
            "Diabetes clues: weight loss, **boils, candidiasis**, blurred vision.",
            "Hypercalcaemia clues: **bones, stones, groans, thrones, psychic moans**.",
            "Drug history: **lithium**, diuretics, SGLT2 inhibitors, vitamin D injections.",
            "Check hydration, **visual fields**, Kussmaul breathing and a palpable bladder.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "First: **glucose, HbA1c, sodium, potassium, calcium, creatinine**, urine routine.",
            "Urine osmolality **under 300** = water diuresis; **over 300** = solute diuresis.",
            "**Water deprivation test**: stop at 3% weight loss or sodium over 145-150; then desmopressin.",
            "**Copeptin** over 4.9 pmol/L after hypertonic saline means primary polydipsia.",
            "Baseline copeptin **21.4 pmol/L or more** means AVP resistance.",
            "AVP-D needs **MRI pituitary**: absent bright spot, stalk over 3 mm.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Treat the cause**: diabetes, potassium, calcium, obstruction, lithium review.",
            "AVP-D: **desmopressin** 100-200 micrograms orally 2-3 times daily, or 10-20 micrograms nasally.",
            "On desmopressin, **drink to thirst**; check sodium at 1 week.",
            "AVP-R: **low-salt diet and hydrochlorothiazide** 25 mg; add amiloride for lithium.",
            "Primary polydipsia: **fluid restriction**; never desmopressin.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**DKA 2024**: glucose 200 or more, ketones 3.0 or more, pH under 7.3 or bicarbonate under 18.",
            "DKA: saline 1-1.5 L first hour, **insulin 0.1 unit/kg/h** once potassium 3.5 or more.",
            "**Hypernatraemia**: lower sodium by no more than 10-12 mmol/L per day.",
            "**Severe hypercalcaemia**: saline, zoledronic acid 4 mg IV, calcitonin for 48 hours.",
            "After pituitary surgery, watch the **triphasic response**: DI, SIADH, then permanent DI.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: gestational DI from vasopressinase; desmopressin works.",
            "**Children**: new bedwetting with thirst means check glucose for **type 1 diabetes**.",
            "**Elderly**: weak thirst makes polyuria dangerous; think diuretics, myeloma, hypercalcaemia.",
            "**Lithium users**: sodium, calcium, TSH, creatinine every 6 months.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Hypernatraemic dehydration** if water access is lost.",
            "**Hyponatraemia** from desmopressin over-treatment or misuse in polydipsia.",
            "Red flags: **DKA, sodium over 150 or under 125, calcium over 14**.",
            "Polyuria with **visual field loss** suggests a suprasellar tumour.",
            "**Steroid replacement can unmask** DI in hypopituitarism.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**2022 renaming**: AVP deficiency and AVP resistance.",
            "**Copeptin tests** are more accurate than water deprivation (97% vs 77%).",
            "**2024 crises consensus** lowered DKA glucose threshold to 200 mg/dL.",
            "**PHPT workshop 2022**: surgery if age under 50, eGFR under 60, stones or osteoporosis.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in polyuria",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Desmopressin", "Oral 100-200 micrograms 2-3 times daily; nasal 10-20 micrograms 1-2 times daily", "Lifelong in AVP-D", "Hyponatraemia; contraindicated in primary polydipsia"],
            ["Hydrochlorothiazide", "25 mg orally once or twice daily", "Long-term", "Hypokalaemia, hyponatraemia, hypercalcaemia"],
            ["Amiloride", "5-10 mg orally daily", "Long-term with lithium", "Hyperkalaemia"],
            ["Indomethacin", "25-50 mg orally 2-3 times daily", "Short-term", "GI bleed, AKI, raises lithium"],
            ["Zoledronic acid", "4 mg IV over 15 minutes", "Single dose", "Hypocalcaemia, renal toxicity"],
            ["Calcitonin", "4 IU/kg SC or IM 12-hourly", "48 hours", "Tachyphylaxis, nausea"],
          ],
        },
        {
          heading: "Water deprivation test interpretation",
          columns: ["Diagnosis", "After deprivation", "After desmopressin"],
          rows: [
            ["Normal or primary polydipsia", "Over 800 (PP may be 600-800)", "Little rise"],
            ["Complete AVP-D", "Under 300", "Rise over 50%"],
            ["Partial AVP-D", "300-800", "Rise 10-50%"],
            ["AVP-R", "Under 300", "Little or no rise"],
          ],
        },
        {
          heading: "Solute vs water diuresis",
          columns: ["Feature", "Solute diuresis", "Water diuresis"],
          rows: [
            ["Urine osmolality", "Over 300 mOsm/kg", "Under 300 mOsm/kg"],
            ["Daily solute output", "Over about 1000 mOsm", "Normal (600-900 mOsm)"],
            ["Main cause", "Diabetes mellitus", "AVP-D, AVP-R, primary polydipsia"],
            ["Key test", "Glucose, urine glucose", "Sodium, water deprivation, copeptin"],
          ],
        },
      ],
      remember: [
        "**Glucose first** in every polyuric patient.",
        "**300 rule**: under 300 water, over 300 solute.",
        "Low sodium = **polydipsia**; high sodium = **DI**.",
        "**Thiazide for nephrogenic DI** - the paradox.",
        "**Amiloride** shuts lithium's ENaC door.",
        "Copeptin **4.9** (saline), **3.8** (arginine), **21.4** (baseline AVP-R).",
        "Bones, stones, groans, thrones, **psychic moans**.",
      ],
    },
  },
};

export default revision;
