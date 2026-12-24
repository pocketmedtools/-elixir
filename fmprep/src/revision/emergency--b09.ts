import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-syncope-ed": {
    checked: "2026-12",
    updated: [
      "Canadian Syncope Risk Score: validated in 2020 (Canada) and 2022 (international); now the best-tested emergency score.",
      "ESC 2018 major and minor high-risk features used for admission decisions; ACC/AHA/HRS 2017 used for ECG and disposition.",
      "2025 United States data: 39% of admitted syncope patients in one centre were low-risk by the Canadian score.",
    ],
    master: {
      heading: "Syncope in the emergency department: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        [
          "Definition",
          "Transient loss of consciousness from **global cerebral hypoperfusion**: rapid onset, short, full spontaneous recovery",
        ],
        ["Types", "**Reflex** (commonest), **orthostatic**, **cardiac** (most dangerous)"],
        ["Three questions", "Is it syncope? Is there a serious cause now? If not, what is the risk?"],
        ["Killers to exclude", "AV block, VT, MI, aortic stenosis, **PE, dissection, GI bleed, ectopic, SAH**"],
        [
          "Every patient",
          "History with eyewitness, examination, **lying-standing BP (20/10 fall)**, **12-lead ECG**, glucose",
        ],
        [
          "CHESS (7 days)",
          "**C**HF, **H**aematocrit under 30%, **E**CG abnormal, **S**hortness of breath, **S**BP under 90; any one = not low risk",
        ],
        ["CHESS limits", "Pooled sensitivity **87%**, specificity **52%**; never the sole reason to discharge"],
        ["CSRS (30 days)", "-2 or less very low, -1 to 0 low, 1-3 medium, 4-5 high, 6 or more very high"],
        ["High-risk features", "Exertional or supine, palpitations, chest pain, heart disease, abnormal ECG"],
        ["Admit", "Major high-risk feature, serious cause, persistent abnormal vitals, major injury"],
        ["Observe", "Intermediate risk: ECG monitoring about 6 h, up to 24 h in a unit"],
        ["Discharge", "Typical reflex story, normal examination, normal ECG, follow-up in 1-2 weeks"],
        [
          "Emergency drugs",
          "**Atropine 0.5-1 mg IV, max 3 mg**; adrenaline 2-10 microgram/min; **magnesium 2 g IV** for torsades",
        ],
        ["Advice", "Fluids, counter-pressure manoeuvres, drug review, **no driving until cause known**"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From collapse to disposition",
        steps: [
          {
            label: "Transient loss of consciousness",
            detail: "Airway, breathing, circulation, glucose, monitor",
            tone: "neutral",
          },
          {
            label: "Is it syncope?",
            detail: "Rapid full recovery; if confused or focal signs, think seizure, stroke, head injury",
            tone: "decision",
          },
          {
            label: "History, examination, standing BP, 12-lead ECG",
            detail: "Add Hb, troponin, pregnancy test, bedside ultrasound as indicated",
            tone: "neutral",
          },
          {
            label: "Serious cause found?",
            detail: "Block, VT, MI, PE, dissection, bleeding, ectopic, SAH: treat and admit",
            tone: "warn",
          },
          {
            label: "No cause yet: look for high-risk features",
            detail: "Exertional, supine, palpitations, heart disease, abnormal ECG",
            tone: "decision",
          },
          {
            label: "Support with CHESS or Canadian score",
            detail: "Any CHESS item positive, or CSRS 1 or more = not low risk",
            tone: "decision",
          },
          {
            label: "High: admit. Intermediate: observe. Low: discharge",
            detail: "Written advice, no driving, review in 1-2 weeks",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Syncope with bradycardia: step up until perfused",
        steps: [
          {
            label: "Lie flat, monitor, IV access, pads on",
            detail: "Oxygen if SpO2 under 94%; 12-lead ECG",
            tone: "neutral",
          },
          {
            label: "Atropine 500 microgram to 1 mg IV",
            detail: "Every 3-5 min, maximum 3 mg",
            tone: "neutral",
          },
          {
            label: "Adrenaline 2-10 microgram/min IV",
            detail: "Or isoprenaline 2-10 microgram/min",
            tone: "decision",
          },
          {
            label: "Transcutaneous pacing",
            detail: "Do not delay in Mobitz II or complete block; give analgesia and sedation",
            tone: "warn",
          },
          {
            label: "Transvenous pacing and cardiology admission",
            detail: "Look for MI, hyperkalaemia, digoxin, beta-blocker, verapamil",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "San Francisco Rule versus Canadian Score",
        columns: ["Point", "San Francisco (CHESS)", "Canadian (CSRS)"],
        rows: [
          ["Type", "Five yes-or-no items", "Weighted score, -3 to 11"],
          ["Outcome window", "7 days", "30 days"],
          ["Blood test", "Haematocrit", "Troponin"],
          ["Low risk", "All five absent", "Score 0 or less"],
          ["Validation", "Sensitivity 87%, specificity 52% pooled", "Sensitivity 97.8%, specificity 44.3% at -1"],
          ["Main weakness", "Misses about 1 in 8 serious outcomes", "Needs troponin and the clinician's diagnosis"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Syncope** is transient loss of consciousness from global cerebral hypoperfusion.",
            "It has rapid onset, short duration and complete spontaneous recovery.",
            "**Presyncope** carries similar risk, so assess it the same way.",
            "It makes up about **1%** of emergency visits.",
            "If recovery is incomplete, it is not simple syncope.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Reflex** syncope is commonest and benign.",
            "**Orthostatic** syncope follows drugs, volume loss or autonomic failure.",
            "**Cardiac** syncope comes from arrhythmia or structural disease and is the most dangerous.",
            "Never miss **PE, dissection, GI bleed, ectopic pregnancy and subarachnoid haemorrhage**.",
            "Ask about antihypertensives, nitrates, diuretics and QT-prolonging drugs.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Consciousness is lost after about **6-8 seconds** without cerebral flow.",
            "BP falls because output falls, resistance falls, or both.",
            "Lying flat restores venous return, so recovery is quick.",
            "Arrhythmia gives no warning, so facial injury is common.",
            "In aortic stenosis, output cannot rise with effort, so syncope is exertional.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**CHESS**: heart failure, haematocrit under 30%, abnormal ECG, breathlessness, systolic BP under 90.",
            "Any one CHESS item means the patient is **not low risk**.",
            "CHESS predicts **7-day** outcome; pooled sensitivity is only **87%**.",
            "The **Canadian score** predicts 30-day outcome using troponin, QTc, QRS and ED diagnosis.",
            "Canadian score: 0 or less is low, 1-3 medium, 4 or more high.",
            "Use scores only after obvious serious causes are excluded.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask what happened **before, during and after**, preferably from a witness.",
            "**High risk**: exertion, lying flat, sudden palpitations, chest pain, breathlessness.",
            "**Low risk**: standing, heat, pain, with warmth, nausea and sweating.",
            "Long jerks, lateral tongue bite and confusion suggest a **seizure**.",
            "Unexplained falls in the elderly may be syncope.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Every patient needs a **12-lead ECG**.",
            "Measure BP lying and standing up to 3 minutes; a **20/10 mmHg** fall is positive.",
            "Check glucose, and do a pregnancy test in women of child-bearing age.",
            "Do haemoglobin, troponin, D-dimer and echo only when the story suggests them.",
            "CT head and EEG are **not routine**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Admit** for any major high-risk feature, serious cause or persistent abnormal vital signs.",
            "**Observe** intermediate risk with ECG monitoring, commonly about 6 hours.",
            "Symptomatic bradycardia: **atropine 0.5-1 mg IV**, maximum 3 mg, then pacing.",
            "Unstable VT: synchronised cardioversion.",
            "Torsades: **magnesium 2 g IV** over 10 minutes.",
            "Give careful fluid boluses for volume loss and blood for haemorrhage.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: many causes together; review drugs and falls risk.",
            "**Pregnancy**: exclude ectopic, PE and cardiomyopathy; use left lateral position.",
            "**Young athlete**: think HCM, long QT and CPVT; stop sport.",
            "**Dialysis**: think hyperkalaemia and tamponade.",
            "**Pacemaker or ICD**: check the device.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Discharge** only with a typical story, normal examination and normal ECG.",
            "Review in 1-2 weeks with standing BP and drug review.",
            "Teach leg crossing, squatting and lying down at the first warning.",
            "Advise **no driving** until the cause is known and treated.",
            "Return at once for chest pain, palpitations, bleeding or fainting without warning.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used in syncope",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Atropine", "500 microgram to 1 mg IV", "Every 3-5 min, max 3 mg", "Unreliable in Mobitz II"],
            ["Adrenaline", "2-10 microgram/min IV infusion", "Until pacing works", "Arrhythmia, ischaemia"],
            ["Magnesium sulphate", "2 g IV over 10 min", "Repeat once if needed", "Hypotension; care in renal failure"],
            ["Crystalloid", "250-500 mL IV bolus", "Reassess each time", "Care in heart failure, aortic stenosis"],
            ["Midodrine", "2.5-10 mg orally three times daily", "Last dose 4 h before lying down", "Supine hypertension, retention"],
            ["Fludrocortisone", "0.1-0.2 mg orally daily", "Weeks, with review", "Low potassium, oedema"],
          ],
        },
        {
          heading: "Admit, observe or discharge",
          columns: ["Decision", "Who", "What to do"],
          rows: [
            [
              "Admit",
              "Exertional or supine syncope, heart disease, abnormal ECG, bleeding, SBP under 90",
              "Monitored bed, treat the cause",
            ],
            ["Observe", "Neither clearly high nor low risk", "ECG monitoring, repeat ECG and troponin"],
            ["Discharge", "Typical reflex story, normal examination and ECG", "Advice, no driving, review in 1-2 weeks"],
          ],
        },
        {
          heading: "Syncope or seizure",
          columns: ["Feature", "Syncope", "Seizure"],
          rows: [
            ["Trigger", "Standing, pain, heat, effort", "Sleep loss, missed drugs"],
            ["Colour", "Pale", "Blue"],
            ["Jerks", "Few, brief", "Rhythmic, usually over 1 minute"],
            ["Tongue bite", "Rare, tip", "Lateral"],
            ["Recovery", "Seconds", "Confused for minutes"],
          ],
        },
      ],
      remember: [
        "**CHESS** = Congestive failure, Haematocrit under 30%, ECG, Shortness of breath, Systolic under 90.",
        "San Francisco is **7** days; Canada is **30** days.",
        "The **H** is haematocrit, not hypertension.",
        "ECG for everyone; CT head for almost no one.",
        "Collapse on effort: aortic stenosis or HCM until excluded.",
        "Collapse with belly pain in a young woman: ectopic until excluded.",
        "A negative rule never overrules a worrying story.",
      ],
    },
  },
};

export default revision;
