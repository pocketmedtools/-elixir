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
};

export default revision;
