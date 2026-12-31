import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "cardiovascular-bundle-branch-axis-ecg": {
    checked: "2026-12",
    updated: [
      "ESC 2021 pacing: no pacemaker for symptom-free bundle branch block; alternating block is paced",
      "ACC/AHA/HRS 2018: echocardiogram for newly found LBBB",
      "ACCF/AHA 2013 change kept: new LBBB alone is not an automatic reperfusion indication",
      "Smith-modified Sgarbossa rule added with validation figures (2015, and paced rhythm 2021)",
    ],
    master: {
      heading: "Bundle branch block, axis and chamber enlargement in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "QRS 120 ms or more with a typical shape; hemiblock shifts the axis but QRS stays under 120 ms"],
        ["LBBB", "QS or rS in V1; broad notched R in I, aVL, V5, V6; no septal q; ST-T opposite to QRS"],
        ["RBBB", "rsR' in V1; wide S in I and V6; T inversion V1-V3 expected"],
        ["Hemiblocks", "LAHB: axis -45 to -90, qR aVL. LPHB: axis +90 to +180, rS in I, exclude RVH"],
        ["Axis", "Normal -30 to +90; if I is up and aVF down, check lead II"],
        ["LVH", "Sokolow-Lyon 35 mm; Cornell over 28 mm men, over 20 mm women; strain adds weight; low sensitivity"],
        ["RVH and atria", "Right axis and tall R in V1; P 120 ms notched = left atrium; P over 2.5 mm = right atrium"],
        ["Causes of LBBB", "Hypertension, coronary disease, cardiomyopathy, aortic stenosis, fibrosis, TAVI"],
        ["LBBB with pain", "Symptoms, haemodynamics, Sgarbossa or Smith; a negative score does not exclude MI"],
        ["Echo", "All new LBBB; RBBB only with symptoms, signs or other changes"],
        ["Pacing", "Alternating BBB; syncope with HV 70 ms or more; never for isolated symptom-free block"],
        ["Wide QRS in a sick patient", "Think hyperkalaemia and tricyclics; give calcium gluconate or bicarbonate"],
        ["Follow-up", "Copy of ECG to patient, treat cause, review drugs, warn about blackouts"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Wide QRS on an OPD ECG",
        steps: [
          {
            label: "Is the patient sick or in a tachycardia?",
            detail: "If yes, think VT, hyperkalaemia or poisoning first",
            tone: "warn",
          },
          {
            label: "Measure the QRS",
            detail: "120 ms or more is complete block; 110-119 ms incomplete",
            tone: "neutral",
          },
          {
            label: "Look at V1",
            detail: "Mainly negative = LBBB; terminal R' = RBBB",
            tone: "decision",
          },
          {
            label: "Confirm in V6 and lead I",
            detail: "Notched broad R = LBBB; wide S = RBBB",
            tone: "neutral",
          },
          {
            label: "Check axis, PR and old ECG",
            detail: "Left axis with RBBB = bifascicular block",
            tone: "neutral",
          },
          {
            label: "Ask about pain, syncope and breathlessness",
            detail: "Any present: same-day referral",
            tone: "warn",
          },
          {
            label: "New LBBB without symptoms",
            detail: "Echocardiogram, treat cause",
            tone: "decision",
          },
          {
            label: "Isolated RBBB, well patient",
            detail: "Reassure, no echo needed",
            tone: "good",
          },
        ],
      },
      {
        kind: "flow",
        heading: "LBBB with chest pain",
        steps: [
          {
            label: "Aspirin 300 mg, monitor, ECG within 10 minutes",
            detail: "Look for an old tracing",
            tone: "neutral",
          },
          {
            label: "Shock, acute heart failure or ongoing typical pain?",
            detail: "Emergency reperfusion pathway",
            tone: "warn",
          },
          {
            label: "Concordant ST elevation or V1-V3 depression, 1 mm or more",
            detail: "Positive: activate pathway",
            tone: "decision",
          },
          {
            label: "Discordant ST elevation 25% or more of S wave",
            detail: "Positive by the Smith rule",
            tone: "decision",
          },
          {
            label: "All negative",
            detail: "MI is not excluded",
            tone: "warn",
          },
          {
            label: "Repeat ECG every 15-30 minutes with serial troponin",
            detail: "Bedside echo if available",
            tone: "neutral",
          },
          {
            label: "Stable and troponin negative",
            detail: "Echo and planned ischaemia imaging, not treadmill",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "LVH strain or LBBB?",
        columns: ["Feature", "LVH with strain", "LBBB"],
        rows: [
          ["QRS width", "Usually under 120 ms", "120 ms or more"],
          ["Septal q in V6", "Often present", "Absent"],
          ["Lateral R wave", "Tall and narrow", "Broad and notched"],
          ["Lateral ST-T", "Downsloping, asymmetrical T inversion", "Opposite to QRS"],
          ["Next step", "Control BP, echo if indicated", "Echo for every new case"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Bundle branch block** is a QRS of **120 ms or more** with a typical shape in V1 and V6.",
            "**Incomplete block** has a QRS of 110-119 ms.",
            "**Hemiblock** shifts the axis but keeps the QRS under 120 ms.",
            "**RBBB is often benign**; LBBB suggests structural heart disease.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**LBBB**: hypertension, coronary disease, cardiomyopathy, aortic stenosis, conduction fibrosis and TAVI.",
            "**RBBB**: normal variant, pulmonary embolism, ASD, lung disease, ischaemia and congenital heart surgery.",
            "**Reversible wide QRS**: hyperkalaemia, tricyclic poisoning and flecainide.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**RBBB** leaves the initial forces normal, so infarct Q waves and ST elevation remain readable.",
            "**LBBB** reverses septal activation, so ordinary infarct criteria become unreliable.",
            "ST-T normally points **opposite** to the QRS in LBBB; concordance suggests occlusion.",
            "LBBB causes **dyssynchrony**, which can lower ejection fraction.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**LBBB**: QS or rS in V1, broad notched R in V6, no septal q.",
            "**RBBB**: rsR' in V1 and a wide S in lead I and V6.",
            "**Left anterior hemiblock**: axis -45 to -90 degrees with qR in aVL.",
            "**Left posterior hemiblock**: right axis with rS in lead I; exclude RVH first.",
            "**Bifascicular block**: RBBB with either hemiblock.",
            "**Normal axis** is -30 to +90 degrees; check lead II before calling left axis.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Ask about **syncope, chest pain and breathlessness**, and request an old ECG.",
            "**Reversed split S2** goes with LBBB; wide split goes with RBBB.",
            "**Fixed split S2 with RBBB** suggests ASD.",
            "Look for the slow-rising pulse and murmur of **aortic stenosis**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Every new LBBB needs an echocardiogram**.",
            "RBBB needs echo only with symptoms, a murmur, family history or other ECG changes.",
            "**Sokolow-Lyon** 35 mm or more suggests LVH, but voltage criteria miss most cases.",
            "Check **potassium** and creatinine when the QRS is wide.",
            "Do not order a **plain treadmill test** in LBBB.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "There is **no drug for the block**; treat BP, ischaemia, heart failure or valve disease.",
            "Avoid combining a **beta-blocker with diltiazem or verapamil**.",
            "**Isolated symptom-free block** needs no pacemaker.",
            "LBBB with **LVEF 35% or less** on full treatment: refer for CRT assessment.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**New LBBB alone** is not an automatic reason for lysis or primary PCI.",
            "**Concordant ST change** or discordant elevation at least 25% of the S wave is positive.",
            "**Negative criteria do not exclude infarction**; repeat the ECG and troponin.",
            "**Alternating bundle branch block** needs a pacemaker even without symptoms.",
            "Syncope with bifascicular block: pace if **HV is 70 ms or more**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Syncope with bundle branch block** needs a monitored bed.",
            "Very wide QRS with absent P waves suggests **hyperkalaemia**; give calcium at once.",
            "New **RBBB with left anterior hemiblock** in anterior infarction means a large infarct.",
            "Chronic bifascicular block progresses slowly, about **1-2% a year**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs that matter when the QRS is wide",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Calcium gluconate 10%", "30 mL IV", "Over 5-10 minutes; repeat if ECG unchanged", "Extravasation injury; does not lower potassium"],
            ["Sodium bicarbonate", "1-2 mmol/kg IV bolus", "Repeat until QRS narrows", "Hypokalaemia, alkalosis"],
            ["Aspirin", "300 mg chewed", "Once, then 75 mg daily", "Bleeding, allergy"],
            ["Telmisartan", "40-80 mg oral once daily", "Long term", "High potassium; avoid in pregnancy"],
            ["Atropine", "1 mg IV", "Every 3-5 minutes, maximum 3 mg", "May fail in infra-Hisian block"],
          ],
        },
        {
          heading: "LBBB versus RBBB",
          columns: ["Feature", "LBBB", "RBBB"],
          rows: [
            ["V1", "QS or rS", "rsR'"],
            ["V6", "Broad notched R", "Wide S"],
            ["Septal q in V6", "Absent", "Present"],
            ["S2", "Reversed split", "Wide split"],
            ["Infarct readable?", "Not by ordinary criteria", "Yes"],
            ["Echo", "Always when new", "Selected cases"],
          ],
        },
        {
          heading: "Causes of axis deviation",
          columns: ["Axis", "Range", "Think of"],
          rows: [
            ["Normal", "-30 to +90 degrees", "No action"],
            ["Left", "-30 to -90 degrees", "Left anterior hemiblock, inferior MI, LBBB, LVH, primum ASD"],
            ["Right", "+90 to +180 degrees", "RVH, PE, lung disease, lateral MI, left posterior hemiblock"],
            ["Extreme", "-90 to 180 degrees", "VT, hyperkalaemia, lead error"],
          ],
        },
      ],
      remember: [
        "**WiLLiaM MaRRoW** gives the V1 and V6 shapes of LBBB and RBBB.",
        "**Concordance is dangerous** in LBBB; discordance is expected.",
        "**LBBB hides the infarct; RBBB does not.**",
        "**New LBBB: echo for all**, cath lab for selected patients.",
        "**Left axis? Check lead II** before you write it.",
        "**Normal ECG does not exclude LVH.**",
        "**Alternating block means a pacemaker.**",
      ],
    },
  },
  "cardiovascular-st-t-changes-ecg": {
    checked: "2026-12",
    updated: [
      "ESC 2025: CRP and cardiac MRI carry weight alongside classic signs in pericarditis",
      "2015 consensus: early repolarisation is a J-point notch or slur of 0.1 mV or more; ST elevation not required",
      "Hyperacute T and de Winter patterns treated as occlusion MI (2025 literature)",
    ],
    master: {
      heading: "ST-T changes that are not infarction in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Method", "Patient, QRS, shape, distribution, serial ECG"],
        ["Early repolarisation", "Young and well; notched J point 1 mm or more; no reciprocal change; stable"],
        ["Pericarditis", "Diffuse concave ST elevation, PR depression, opposite in aVR; positional pain"],
        ["LVH strain", "High voltage; asymmetrical T inversion in I, aVL, V5, V6"],
        ["Digoxin effect", "Scooped ST, short QT; not toxicity"],
        ["Hyperkalaemia", "Tall narrow T, flat P, wide QRS, sine wave; calcium first"],
        ["Hypokalaemia", "Flat T, U wave, ST sag; correct magnesium too"],
        ["Calcium", "Low = long ST and QT; high = short QT"],
        ["Wellens", "Pain gone; biphasic or deep T inversion V2-V3; angiography, no treadmill"],
        ["de Winter", "Pain present; upsloping ST depression with tall T; immediate angiography"],
        ["Other T inversion", "PE, cerebral event, apical HCM, juvenile pattern, cardiac memory"],
        ["Tests", "Repeat ECG, old ECG, troponin, potassium, CRP, echo"],
        ["When unsure", "Treat as ACS and transfer; lysis only if criteria are met"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "ST elevation in the clinic",
        steps: [
          {
            label: "Chest pain, shock or breathlessness?",
            detail: "If yes, aspirin 300 mg and call for transport early",
            tone: "warn",
          },
          {
            label: "QRS wide or voltage very high?",
            detail: "Think LBBB, pacing, LVH first",
            tone: "decision",
          },
          {
            label: "One territory with reciprocal depression?",
            detail: "STEMI pathway",
            tone: "warn",
          },
          {
            label: "Diffuse with PR depression?",
            detail: "Pericarditis: CRP, troponin, echo",
            tone: "decision",
          },
          {
            label: "Notched J point, young and well?",
            detail: "Early repolarisation",
            tone: "neutral",
          },
          {
            label: "Repeat ECG in 15-30 minutes",
            detail: "Evolving change means ischaemia",
            tone: "decision",
          },
          {
            label: "Stable, no symptoms, same as old ECG",
            detail: "Reassure and give a copy",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "T wave inversion: where is it?",
        root: "T inversion",
        arms: [
          {
            label: "V2-V3 after recent pain",
            tone: "warn",
            steps: ["Wellens pattern", "Admit, early angiography", "No treadmill test"],
          },
          {
            label: "Lateral leads, asymmetrical",
            tone: "neutral",
            steps: ["LVH strain", "Check BP and echo"],
          },
          {
            label: "V1-V4 plus lead III",
            tone: "warn",
            steps: ["Pulmonary embolism", "Use the PE pathway"],
          },
          {
            label: "Giant with long QT",
            tone: "warn",
            steps: ["Cerebral event or Takotsubo", "CT head if headache or drowsy"],
          },
          {
            label: "V1-V3 shallow, young woman",
            tone: "good",
            steps: ["Juvenile pattern", "Compare with old ECG, reassure"],
          },
        ],
      },
      {
        kind: "compare",
        heading: "Pericarditis, STEMI or early repolarisation?",
        columns: ["Feature", "Pericarditis", "STEMI", "Early repolarisation"],
        rows: [
          ["Pain", "Sharp, positional", "Crushing", "None"],
          ["Distribution", "Diffuse", "One territory", "V2-V5"],
          ["PR depression", "Yes", "No", "No"],
          ["Reciprocal change", "aVR and V1 only", "Yes", "No"],
          ["Over time", "Days to weeks", "Minutes to hours", "Unchanged"],
          ["Action", "NSAID and colchicine", "Reperfusion", "Reassure"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**ST-T change** is a sign, not a diagnosis.",
            "**Primary change**: ischaemia, pericarditis, drugs, electrolytes.",
            "**Secondary change**: LBBB, LVH, WPW and pacing.",
            "Repeat the ECG after **15-30 minutes** if pain continues.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Pericarditis** inflames the whole epicardium, so ST elevation is diffuse and PR is depressed.",
            "**Coronary occlusion** gives regional elevation with reciprocal depression.",
            "**Potassium** changes the T wave; **calcium** changes the length of the ST segment.",
            "**Digoxin** shortens the plateau, giving a scooped ST and short QT.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**ST elevation**: STEMI, early repolarisation, pericarditis, LVH, LBBB, aneurysm, Brugada, hyperkalaemia.",
            "**ST depression**: ischaemia, strain, digoxin, hypokalaemia, posterior infarction.",
            "**T inversion**: ischaemia, Wellens, strain, PE, cerebral event, juvenile pattern.",
            "**Tall T**: hyperacute infarction, de Winter, hyperkalaemia, early repolarisation.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Early repolarisation**: young, well, notched J point, no reciprocal change.",
            "**Pericarditis**: sharp pain, worse lying flat, better sitting forward.",
            "**Wellens**: pain has gone, but T waves in V2-V3 are biphasic or inverted.",
            "**de Winter**: pain is present, with upsloping ST depression and tall T waves.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**ST elevation greater in III than II** favours inferior infarction.",
            "**ST/T ratio in V6 over 0.25** favours pericarditis over early repolarisation.",
            "**Strain** T inversion is asymmetrical; ischaemic T inversion is symmetrical.",
            "**T inversion in V1-V4 and III** suggests pulmonary embolism.",
            "**Hyperkalaemic T** is narrow and pointed; hyperacute T is broad and bulky.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Compare with an **old ECG** and repeat the tracing.",
            "**High-sensitivity troponin** at 0 and 1-3 hours after recent pain.",
            "**Potassium, calcium, magnesium and creatinine** for diffuse change or abnormal QT.",
            "**CRP and echo** when pericarditis is likely.",
            "Never use a **treadmill test** in suspected Wellens syndrome.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Early repolarisation** without symptoms: reassure only.",
            "**Pericarditis**: ibuprofen 600 mg three times daily plus colchicine 0.5 mg twice daily.",
            "**LVH strain**: control BP and look for the cause.",
            "**Digoxin effect**: continue the drug and check potassium.",
            "**Mild hypokalaemia**: oral potassium 40-80 mmol a day; correct magnesium.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Doubt with ongoing pain**: treat as ACS and transfer.",
            "**Hyperkalaemia with ECG change**: calcium gluconate 10% 30 mL IV first.",
            "**Torsades**: magnesium sulphate 2 g IV and stop the culprit drug.",
            "**de Winter pattern**: immediate angiography.",
            "**Wellens pattern**: admit for early angiography.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Any ST-T change that **evolves over minutes** is ischaemia until excluded.",
            "**ST elevation in aVR** with widespread depression means severe global ischaemia.",
            "**Syncope or family sudden death** with J waves or a Brugada pattern needs referral.",
            "**Giant T waves with headache** need urgent CT head.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESC 2025** joins myocarditis and pericarditis as inflammatory myopericardial syndrome.",
            "Classic STEMI criteria miss many closed arteries, so the term **occlusion MI** is growing.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for treatable ST-T causes",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ibuprofen", "600 mg oral three times daily", "1-2 weeks, then taper", "Ulcer, CKD, heart failure, recent MI"],
            ["Colchicine", "0.5 mg oral twice daily; once daily under 70 kg", "3 months", "Diarrhoea; reduce in CKD"],
            ["Calcium gluconate 10%", "30 mL IV", "5-10 minutes", "Extravasation injury"],
            ["Insulin with glucose", "10 units with 25 g glucose IV", "15-30 minutes", "Hypoglycaemia"],
            ["Potassium chloride", "40-80 mmol/day oral", "Until 4.0 mmol/L or more", "High potassium in CKD"],
            ["Magnesium sulphate", "2 g IV", "10 minutes", "Hypotension; care in renal failure"],
          ],
        },
        {
          heading: "Wellens versus de Winter",
          columns: ["Feature", "Wellens", "de Winter"],
          rows: [
            ["Pain", "Gone", "Present"],
            ["T wave", "Biphasic or deep inverted", "Tall and symmetrical"],
            ["ST", "Nearly level", "Upsloping depression over 1 mm"],
            ["LAD", "Critical, reopened", "Usually occluded"],
            ["Action", "Early angiography", "Immediate angiography"],
          ],
        },
        {
          heading: "Electrolyte ECG clues",
          columns: ["Disturbance", "Main sign", "Extra sign"],
          rows: [
            ["High potassium", "Tall narrow T", "Flat P, wide QRS"],
            ["Low potassium", "U wave, flat T", "Ectopics"],
            ["Low calcium", "Long ST and QT", "Tetany"],
            ["High calcium", "Short QT", "J wave if severe"],
          ],
        },
      ],
      remember: [
        "**Pain gone, T down: Wellens. Pain on, T up: de Winter.**",
        "**Shape suggests; serial ECGs decide.**",
        "**PR depression** is the pericarditis clue.",
        "**Digoxin effect is not toxicity.**",
        "**No pot, no T, but a long U** for low potassium.",
        "**Potassium: T wave. Calcium: ST length.**",
        "**Never treadmill a Wellens.**",
      ],
    },
  },
  "cardiovascular-dvt-outpatient": {
    checked: "2026-12",
    updated: [
      "NICE NG158 (updated 2023): apixaban or rivaroxaban first; repeat scan at 6-8 days; age-adjusted D-dimer over 50",
      "RENOVE 2025: reduced-dose extension bleeds less, but non-inferiority for recurrence was not proved",
      "API-CAT 2025: apixaban 2.5 mg twice daily non-inferior after 6 months in active cancer",
      "RIDTS 2022: 12 weeks better than 6 weeks of rivaroxaban in symptomatic distal DVT",
      "AHA/ACC 2026 PE guideline: DOAC preferred to warfarin",
    ],
    master: {
      heading: "Outpatient DVT in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Clot in deep veins; proximal means popliteal or above"],
        ["Risk factors", "Surgery, immobility, cancer, pregnancy, oestrogen, earlier VTE, antiphospholipid syndrome"],
        ["Clinical", "One-sided pain and swelling; calf difference over 3 cm; Homans sign unreliable"],
        ["Wells score", "2 or more likely; 1 or less unlikely"],
        ["D-dimer", "Only in the unlikely group or after a negative scan; negative rules out"],
        ["Ultrasound", "Non-compressible vein; within 4 hours; repeat at 6-8 days if still suspected"],
        ["Home treatment", "Stable, low bleeding risk, drug and follow-up available"],
        ["Rivaroxaban", "15 mg twice daily for 21 days, then 20 mg once daily with food"],
        ["Apixaban", "10 mg twice daily for 7 days, then 5 mg twice daily"],
        ["Not for DOAC", "Pregnancy, antiphospholipid syndrome, rifampicin, severe renal or liver disease"],
        ["Duration", "3 months if provoked; continue if unprovoked, cancer or recurrent"],
        ["Post-thrombotic syndrome", "Villalta 5 or more; exercise, compression for symptoms"],
        ["Refer", "PE symptoms, blue leg, iliofemoral clot, bleeding, clot on treatment"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected leg DVT",
        steps: [
          {
            label: "Check for PE symptoms and a threatened limb",
            detail: "Present: emergency referral",
            tone: "warn",
          },
          {
            label: "Pregnant?",
            detail: "Scan directly; no D-dimer rule-out",
            tone: "decision",
          },
          {
            label: "Two-level Wells score",
            detail: "2 or more likely, 1 or less unlikely",
            tone: "decision",
          },
          {
            label: "Unlikely: D-dimer within 4 hours",
            detail: "Negative excludes DVT; positive needs a scan",
            tone: "neutral",
          },
          {
            label: "Likely: proximal scan within 4 hours",
            detail: "If delayed, treat now and scan within 24 hours",
            tone: "neutral",
          },
          {
            label: "Scan positive",
            detail: "Start or continue anticoagulant",
            tone: "warn",
          },
          {
            label: "Scan negative, D-dimer positive",
            detail: "Stop drug, repeat scan at 6-8 days",
            tone: "decision",
          },
          {
            label: "Both negative",
            detail: "DVT excluded; find another cause",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment from day 1 to long term",
        steps: [
          {
            label: "Day 1: first dose and baseline tests",
            detail: "Rivaroxaban 15 mg or apixaban 10 mg, both twice daily",
            tone: "warn",
          },
          {
            label: "Step-down",
            detail: "Apixaban day 8: 5 mg twice daily; rivaroxaban day 22: 20 mg daily",
            tone: "decision",
          },
          {
            label: "One-week review",
            detail: "Adherence, bleeding, PE symptoms, results",
            tone: "neutral",
          },
          {
            label: "Three months: why did it happen?",
            detail: "Transient cause: stop",
            tone: "decision",
          },
          {
            label: "Unprovoked or persistent cause",
            detail: "Continue if bleeding risk is acceptable",
            tone: "neutral",
          },
          {
            label: "After 6 months",
            detail: "Consider apixaban 2.5 mg twice daily or rivaroxaban 10 mg daily",
            tone: "good",
          },
          {
            label: "Yearly review",
            detail: "Blood count, creatinine, bleeding, preference",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Which anticoagulant?",
        root: "Confirmed DVT",
        arms: [
          {
            label: "Most adults",
            tone: "good",
            steps: ["Rivaroxaban or apixaban", "No heparin needed first"],
          },
          {
            label: "Pregnant",
            tone: "warn",
            steps: ["LMWH by weight", "Continue 6 weeks after delivery"],
          },
          {
            label: "Active cancer",
            tone: "decision",
            steps: ["Apixaban, rivaroxaban, edoxaban or LMWH", "Care with stomach, bowel and bladder tumours"],
          },
          {
            label: "Antiphospholipid syndrome",
            tone: "warn",
            steps: ["Heparin, then warfarin", "INR 2-3"],
          },
          {
            label: "On rifampicin or clearance under 15",
            tone: "warn",
            steps: ["Heparin, then warfarin", "Close INR checks"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**DVT** is clot in the deep veins, usually of the leg.",
            "**Proximal DVT** (popliteal or above) carries most of the embolism risk.",
            "Indian hospital studies report about **22 per 10,000 admissions**.",
            "Most stable patients can be treated **at home**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Virchow's triad**: stasis, vessel injury and hypercoagulability.",
            "**Transient causes**: surgery, trauma, bed rest, pregnancy, oestrogen and long travel.",
            "**Persistent causes**: active cancer, antiphospholipid syndrome and nephrotic syndrome.",
            "**Unprovoked** means no cause is found; it usually needs longer treatment.",
            "Extensive left-sided clot in a young woman suggests **May-Thurner syndrome**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Clot starts in the **valve pockets** of calf veins and may grow upwards.",
            "**Anticoagulants stop growth**; the body slowly dissolves the clot.",
            "Early recurrence risk is highest, so DOACs start at a **higher dose**.",
            "**Valve damage** later causes post-thrombotic syndrome.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "One-sided pain, swelling, warmth and **deep vein tenderness**.",
            "Measure calves 10 cm below the tibial tuberosity; **over 3 cm difference** scores a point.",
            "**Homans sign** is unreliable.",
            "Always ask about **breathlessness, chest pain and syncope**.",
            "Mimics: **cellulitis**, ruptured Baker cyst, muscle tear and lymphoedema.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Wells 2 or more** is likely; 1 or less is unlikely.",
            "**Unlikely with negative D-dimer** excludes DVT.",
            "**Likely**: proximal scan within 4 hours; if delayed, treat first and scan within 24 hours.",
            "**Negative scan with positive D-dimer**: repeat the scan at 6-8 days.",
            "Over 50 years, D-dimer cut-off may be **age x 10 microgram/L**.",
            "In **pregnancy**, scan first; do not rely on D-dimer.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Rivaroxaban**: 15 mg twice daily for 21 days, then 20 mg once daily with food.",
            "**Apixaban**: 10 mg twice daily for 7 days, then 5 mg twice daily.",
            "**Dabigatran and edoxaban** need at least 5 days of LMWH first.",
            "Check blood count, creatinine, liver function and clotting, but **do not delay the first dose**.",
            "Encourage **walking**; use paracetamol and avoid NSAIDs.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Provoked by a transient cause**: stop at 3 months.",
            "**Unprovoked, recurrent or cancer-related**: continue if bleeding risk is acceptable.",
            "**HERDOO2**: women with 0-1 points may stop; men usually continue.",
            "**After 6 months**, consider apixaban 2.5 mg twice daily or rivaroxaban 10 mg daily.",
            "**Low-risk calf DVT**: repeat scans for 2 weeks instead of treating at once.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: LMWH until at least 6 weeks after delivery; avoid DOACs and warfarin.",
            "**Antiphospholipid syndrome**: warfarin with INR 2-3.",
            "**Rifampicin**: avoid DOACs; use LMWH or warfarin.",
            "**Cancer**: DOAC or LMWH for at least 6 months.",
            "**Severe renal failure**: heparin, then warfarin.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Blue, tense, painful leg** is phlegmasia; transfer at once.",
            "**New breathlessness** means pulmonary embolism until excluded.",
            "**Post-thrombotic syndrome** follows 20-50% of proximal DVTs.",
            "**Villalta**: 5-9 mild, 10-14 moderate, 15 or more or ulcer severe.",
            "**Stockings** relieve swelling but are not routine prevention.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **1 week, at step-down and at 3 months**.",
            "On long-term treatment, check blood count and creatinine **every year** or more often.",
            "**Clot on treatment**: check adherence and interactions, then look for cancer or antiphospholipid syndrome.",
            "Give an **anticoagulant card** with drug, dose and stop date.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for DVT",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            [
              "Rivaroxaban",
              "15 mg oral twice daily, then 20 mg daily with food",
              "21 days, then 3 months or more",
              "Bleeding; avoid in pregnancy and with rifampicin",
            ],
            [
              "Apixaban",
              "10 mg oral twice daily, then 5 mg twice daily",
              "7 days, then 3 months or more",
              "Bleeding; avoid in pregnancy and with rifampicin",
            ],
            ["Dabigatran", "150 mg oral twice daily", "After 5 days of LMWH", "Dyspepsia; avoid if clearance under 30"],
            ["Enoxaparin", "1 mg/kg SC every 12 hours", "Until switched; whole course in pregnancy", "HIT; once daily if clearance under 30"],
            ["Warfarin", "5 mg oral daily to start, INR 2-3", "Overlap heparin 5 days or more", "Interactions, teratogenic"],
          ],
        },
        {
          heading: "How long to treat",
          columns: ["Situation", "Duration"],
          rows: [
            ["Surgery or other transient cause", "3 months"],
            ["First unprovoked proximal DVT", "Continue after 3-6 months if bleeding risk allows"],
            ["Recurrent unprovoked VTE", "Indefinite"],
            ["Active cancer", "At least 6 months and while active"],
            ["Antiphospholipid syndrome", "Indefinite warfarin"],
            ["Pregnancy", "Until 6 weeks after delivery, minimum 3 months"],
          ],
        },
        {
          heading: "DVT or something else?",
          columns: ["Diagnosis", "Clue"],
          rows: [
            ["DVT", "One-sided swelling with a risk factor"],
            ["Cellulitis", "Fever and spreading redness"],
            ["Ruptured Baker cyst", "Knee arthritis and ankle bruise"],
            ["Muscle tear", "Sudden pain on exertion"],
            ["Lymphoedema", "Slow, non-pitting, toes involved"],
          ],
        },
      ],
      remember: [
        "**Wells, D-dimer, scan**; if likely, scan first.",
        "**15 for 21, 10 for 7**: rivaroxaban and apixaban starting doses.",
        "**D-dimer rules out, never in.**",
        "**Three months for all, longer if unprovoked.**",
        "**Pregnancy: LMWH. Antiphospholipid: warfarin. Rifampicin: no DOAC.**",
        "**Homans sign** has no value.",
        "**Men continue and HERDOO2.**",
      ],
    },
  },
};

export default revision;
