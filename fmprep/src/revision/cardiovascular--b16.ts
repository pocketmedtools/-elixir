import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "cardiovascular-sports-cardiology": {
    checked: "2026-12",
    updated: [
      "AHA/ACC scientific statement 2025: shared decision-making replaces blanket disqualification; 14-point screen kept.",
      "RACER 2 (JAMA 2025): marathon arrest rate stable, deaths lower because of CPR and AED.",
      "International ECG Criteria update (IC25, reported 2026): borderline group revised; confirm details in the published paper.",
    ],
    master: {
      heading: "Cardiac screening before sport on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Systematic check before sport to find causes of sudden cardiac arrest"],
        ["Causes under 35", "HCM, ARVC, anomalous coronary, long QT, CPVT, myocarditis, Marfan"],
        ["Causes over 35", "Coronary artery disease"],
        ["History", "7 personal and 3 family items; syncope during exertion is the key warning"],
        ["Examination", "Murmur lying and standing, femoral pulses, Marfan features, BP"],
        ["ECG", "Reasonable if expert reading exists; use International Criteria"],
        ["Abnormal ECG", "Lateral T inversion, Q waves, LBBB, pre-excitation, long QT, Brugada"],
        ["Further tests", "Echo, exercise test, Holter, MRI, CT coronary - only on indication"],
        ["Athlete's heart", "Even wall 12 mm or less, large cavity, normal diastole, regresses"],
        ["New adult exerciser", "Activity level, known disease, symptoms; risk factors over 35"],
        ["Known disease", "Shared decision-making; myocarditis return guided by MRI and exercise test"],
        ["Emergency", "CPR, AED in 3-5 minutes, emergency action plan"],
        ["India", "ICMR-NIE 2023: vigorous activity odds ratio 3.7, binge drinking 5.29"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Pre-participation evaluation of a young athlete",
        steps: [
          {
            label: "14-element history and examination",
            detail: "With a parent; murmur lying and standing",
            tone: "neutral",
          },
          {
            label: "Any positive answer or sign?",
            detail: "Yes: stop sport until assessed",
            tone: "decision",
          },
          {
            label: "ECG if expert reading is available",
            detail: "Use the athlete criteria",
            tone: "neutral",
          },
          {
            label: "Abnormal, or two borderline signs?",
            detail: "Echo first; then MRI, exercise test, Holter",
            tone: "decision",
          },
          {
            label: "Disease found",
            detail: "Specialist review and shared decision",
            tone: "warn",
          },
          {
            label: "Nothing found: clear for sport",
            detail: "Repeat yearly; teach warning symptoms",
            tone: "good",
          },
        ],
      },
      {
        kind: "flow",
        heading: "Collapse on the field",
        steps: [
          {
            label: "Unresponsive, not breathing normally",
            detail: "Treat as cardiac arrest even with jerks",
            tone: "warn",
          },
          {
            label: "Call 108 and send for the AED",
            detail: "One person each for call, CPR, AED",
            tone: "neutral",
          },
          {
            label: "CPR 100-120 a minute, 5-6 cm deep",
            detail: "Minimum interruptions",
            tone: "neutral",
          },
          {
            label: "Shock as soon as the AED advises",
            detail: "Aim within 3-5 minutes",
            tone: "warn",
          },
          {
            label: "Resume CPR at once for 2 minutes",
            detail: "Adrenaline 1 mg every 3-5 minutes when IV is ready",
            tone: "neutral",
          },
          {
            label: "Circulation returns: ECG, ICU, find the cause",
            detail: "No sport until specialist review",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Adult starting exercise",
        root: "Ask activity, known disease, symptoms",
        arms: [
          {
            label: "Symptoms",
            tone: "warn",
            steps: ["Stop exercise", "ECG and evaluation", "Clearance before return"],
          },
          {
            label: "Known heart, metabolic or renal disease",
            tone: "decision",
            steps: ["Inactive: clearance first", "Active: clearance before vigorous exercise"],
          },
          {
            label: "No disease, no symptoms",
            tone: "good",
            steps: ["Start light to moderate", "Build up over weeks", "Check risk factors if over 35"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pre-participation evaluation** finds conditions that can cause cardiac arrest in sport.",
            "Sudden death in sport is rare; **exercise protects** overall.",
            "Marathon cardiac arrest is about **0.60 per 100,000** runners.",
            "In India, unaccustomed **vigorous activity** and binge drinking raised the odds of sudden death.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Under 35**: HCM, ARVC, anomalous coronary, channelopathy, myocarditis.",
            "**Over 35**: coronary artery disease.",
            "**Commotio cordis**: a chest blow triggers ventricular fibrillation.",
            "Steroids, stimulants, fever, heat and dehydration are **triggers**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Exercise raises oxygen demand and **shortens coronary filling**.",
            "**Catecholamines** trigger arrhythmia in scarred muscle.",
            "**HCM** obstruction rises with stronger contraction and less filling.",
            "Endurance sport **worsens ARVC**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "14 elements: **7 personal, 3 family, 4 examination**.",
            "Syncope **during** exercise is dangerous; after exercise it is usually reflex.",
            "Ask about chest pain, breathlessness, palpitations, murmur and raised BP.",
            "Ask about family **sudden death before 50**, cardiomyopathy and long QT.",
            "Ask about supplements, steroids and recent fever.",
          ],
        },
        {
          title: "Examination",
          points: [
            "HCM murmur is **louder on standing and Valsalva**.",
            "Weak **femoral pulses** suggest coarctation.",
            "Look for **Marfan features** and measure BP in both arms.",
            "Diastolic or grade 3 murmurs need **echo**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**ECG** is reasonable only with expert reading.",
            "Normal: bradycardia, first-degree block, incomplete RBBB, isolated voltage.",
            "Abnormal: **lateral T inversion**, Q waves, LBBB, pre-excitation, Brugada, long QT.",
            "**Two borderline** signs need work-up.",
            "Echo, MRI and exercise tests are for **abnormal findings**, not for everyone.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Athlete's heart**: even wall, large cavity, normal diastole, shrinks with rest.",
            "**HCM**: thick septum, small cavity, impaired diastole, scar on MRI.",
            "Grey zone is **13-15 mm**.",
            "Heat stroke, hypoglycaemia and reflex syncope can mimic cardiac collapse.",
          ],
        },
        {
          title: "Treatment and clearance",
          points: [
            "**Shared decision-making** replaces automatic disqualification.",
            "**Myocarditis**: return after symptoms, function, MRI and exercise test are satisfactory.",
            "**BP over 160 systolic**: treat before high-intensity exercise.",
            "Anticoagulated patients avoid **collision sports**.",
            "Older beginner: check risk factors, then **build up over weeks**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Non-contact collapse is **cardiac arrest** until disproved.",
            "Start **CPR**, use the **AED within 3-5 minutes**.",
            "Brief jerks can occur in arrest; do not call it epilepsy.",
            "Every ground and gym needs an **emergency action plan**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AHA/ACC 2025**: 14-point screen stays; blanket bans go.",
            "**RACER 2 (2025)**: fewer deaths because of CPR and AEDs.",
            "**IC25 ECG criteria** revise the borderline group; confirm the published cut-offs.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Telmisartan", "40-80 mg oral daily", "Long term", "Hyperkalaemia; not in pregnancy"],
            ["Amlodipine", "5-10 mg oral daily", "Long term", "Ankle oedema"],
            ["Metoprolol succinate", "25-200 mg oral daily", "Long term", "Lower exercise capacity, asthma"],
            ["Nadolol", "40 mg oral daily, titrated", "Lifelong in long QT, CPVT", "Never miss a dose"],
            ["Atorvastatin", "10-40 mg oral daily", "Long term", "Muscle pain"],
            ["Aspirin", "300 mg chewed", "Once in suspected MI", "Not in dissection"],
            ["Adrenaline", "1 mg IV or IO", "Every 3-5 minutes in arrest", "After third shock if shockable"],
          ],
        },
        {
          heading: "Athlete's heart versus HCM",
          columns: ["Feature", "Athlete's heart", "HCM"],
          rows: [
            ["Wall", "12 mm or less, even", "15 mm or more, septal"],
            ["Cavity", "Large", "Small"],
            ["Diastole", "Normal", "Impaired"],
            ["MRI scar", "No", "Often"],
            ["Rest", "Regresses", "No change"],
          ],
        },
        {
          heading: "Athlete's ECG",
          columns: ["Normal", "Borderline", "Abnormal"],
          rows: [
            ["Bradycardia", "Axis deviation", "Lateral T inversion"],
            ["First-degree block", "Atrial enlargement", "LBBB, Q waves"],
            ["Incomplete RBBB", "Complete RBBB", "Pre-excitation, Brugada"],
            ["High voltage alone", "One: no test; two: test", "QTc 470 (male) or 480 (female) ms or more"],
          ],
        },
      ],
      remember: [
        "**Under 35 inherited, over 35 ischaemic.**",
        "**7 + 3 + 4 = 14** elements.",
        "Syncope **during** sport: stop play and investigate.",
        "**Standing and Valsalva** make the HCM murmur louder.",
        "**Two borderline = one abnormal.**",
        "History screens, ECG adds, **AED saves**.",
        "**Warm up, cool down, never train with fever.**",
      ],
    },
  },
};

export default revision;
