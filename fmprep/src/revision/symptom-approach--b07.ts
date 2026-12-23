import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-weakness-generalised": {
    checked: "2026-10",
    updated: [
      "EAN/PNS 2023: IVIg or plasma exchange for GBS; no steroids and no routine second IVIg course",
      "IMACS 2023: risk-based cancer screening for inflammatory myopathy",
      "BSR 2022: early steroid-sparing drugs and IVIg in severe or refractory myositis",
      "WHO 2024: revised haemoglobin cut-offs, including 10.5 g/dL in the second trimester",
      "ADA/EASD hyperglycaemic crisis consensus 2024: hold insulin if potassium is under 3.5 mmol/L",
      "Endocrine Society 2025: screen all people with hypertension for primary aldosteronism",
    ],
    master: {
      heading: "Generalised weakness in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "True weakness is loss of power under MRC grade 5; perceived weakness has normal power (anaemia, diabetes, thyroid, depression)"],
        ["First three checks", "Breathing and swallowing; potassium with ECG; spinal cord signs"],
        ["Causes by level", "Electrolyte, muscle, neuromuscular junction, nerve or root, cord"],
        ["Mechanism of hypokalaemia", "Membrane hyperpolarises and does not fire; weakness under about 2.5-3.0 mmol/L"],
        ["Pattern", "Proximal is muscle; distal is nerve; ocular and fatigable is junction; sensory level is cord"],
        ["Key signs", "Gowers sign, neck flexors, heliotrope and Gottron rash, fatigable ptosis, reflexes, goitre"],
        ["Tests", "K, Ca, Mg, phosphate, glucose, creatinine, CK, CBC, TSH, ECG; then urine K, nerve conduction, antibodies, MRI, CSF"],
        ["Hypokalaemia treatment", "Oral KCl 40-80 mmol/day; IV up to 10 mmol/h peripheral in saline if under 2.5 or ECG change"],
        ["Periodic paralysis", "Small doses, up to about 90 mmol in 24 h, plus propranolol about 3 mg/kg if thyrotoxic"],
        ["Myositis", "Prednisolone 0.5-1 mg/kg/day plus methotrexate or azathioprine; IVIg; screen for cancer and lung disease"],
        ["GBS", "IVIg 0.4 g/kg/day for 5 days or plasma exchange; no steroids; 20-30-40 rule"],
        ["Special groups", "AFP reporting under 15 years; no magnesium in myasthenia; half-dose potassium in CKD"],
        ["Refer same day", "Bulbar or breathing trouble, K under 2.5, rapid progression, cord signs, dark urine, snake bite"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to a patient with weakness",
        steps: [
          { label: "Check airway, breathing, swallowing", detail: "Single-breath count, neck flexion, SpO2, ECG", tone: "warn" },
          { label: "Is power truly reduced?", detail: "MRC grade, rise from squat with arms folded", tone: "decision" },
          { label: "No: perceived weakness", detail: "CBC, HbA1c, TSH, creatinine, PHQ-9, drug review" },
          { label: "Yes: send potassium and CK today", detail: "Also calcium, magnesium, phosphate, glucose, TSH", tone: "decision" },
          { label: "Localise by pattern", detail: "Proximal, distal, fatigable, or sensory level", tone: "decision" },
          { label: "Confirm the level", detail: "Antibodies and MRI; nerve conduction and CSF; MRI spine" },
          { label: "Treat the cause and measure power again", detail: "Same functional test at 4-6 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treating hypokalaemia by severity",
        steps: [
          { label: "3.0-3.4 mmol/L, no symptoms", detail: "Oral KCl 40-80 mmol/day, stop the cause, recheck 3-7 days", tone: "good" },
          { label: "2.5-2.9 mmol/L", detail: "Higher oral dose, ECG, magnesium, recheck within 24 h", tone: "neutral" },
          { label: "Under 2.5, paralysis or ECG change", detail: "KCl in saline up to 10 mmol/h peripheral, monitor", tone: "warn" },
          { label: "Arrhythmia", detail: "Central line up to 20 mmol/h in ICU, plus IV magnesium", tone: "warn" },
          { label: "Shift suspected (periodic paralysis)", detail: "Small doses, propranolol, watch for rebound", tone: "decision" },
        ],
      },
      {
        kind: "branch",
        heading: "Proximal weakness: use the CK",
        root: "Proximal weakness with normal sensation",
        arms: [
          { label: "CK high", tone: "warn", steps: ["Dermatomyositis or polymyositis", "Necrotising myopathy", "Statin or alcohol", "Dystrophy", "Hypothyroidism"] },
          { label: "CK normal", tone: "neutral", steps: ["Steroid or Cushing", "Thyrotoxicosis", "Osteomalacia"] },
          { label: "Fatigable", tone: "decision", steps: ["Myasthenia gravis", "Lambert-Eaton syndrome", "Krait or cobra bite"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**True weakness** means power under MRC grade 5; fatigue means low energy with normal power.",
            "Ask \"**What can you no longer do?**\" to separate them.",
            "Anaemia affects **57% of Indian women** aged 15-49 and 25% of men (NFHS-5).",
            "Check **breathing, swallowing and potassium** before anything else.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Power normal: **anaemia, diabetes, hypothyroidism**, TB, cancer, depression.",
            "Electrolytes: low or high **potassium**, low phosphate, calcium disorders.",
            "Muscle: myositis, **statins, steroids**, thyroid disease, osteomalacia, dystrophy.",
            "Junction: myasthenia, **snake bite**, organophosphate, botulism.",
            "Nerve and cord: **GBS**, diabetic neuropathy, polio, cord compression.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Low potassium **hyperpolarises** the muscle membrane, so it does not fire.",
            "In thyrotoxic paralysis the sodium-potassium pump is overactive; potassium has **shifted, not been lost**.",
            "Steroids shrink type 2 fibres without necrosis, so **CK stays normal**.",
            "Dermatomyositis is an **interferon-driven** disease of small vessels and muscle.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Proximal**: trouble with squatting, stairs and combing hair.",
            "**Distal**: slippers fall off, buttons are hard.",
            "**Fatigable**: drooping lids by evening suggests myasthenia.",
            "Waking paralysed after a heavy meal suggests **periodic paralysis**.",
            "Tingling and ascending weakness after diarrhoea suggests **GBS**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Test **neck flexors** and single-breath count; both predict respiratory failure.",
            "**Gowers sign** shows hip girdle weakness.",
            "**Heliotrope rash and Gottron papules** mean dermatomyositis.",
            "Reflexes are absent in GBS and severe hypokalaemia, but **kept in myopathy**.",
            "A **sensory level** or bladder trouble means cord compression.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Same day: **potassium, ECG**, calcium, magnesium, phosphate, glucose, creatinine, CK.",
            "Send **TSH** in every hypokalaemic paralysis.",
            "Urine potassium-creatinine ratio **over 13 mmol/g** means renal loss.",
            "High AST and ALT with normal GGT: **check CK**.",
            "GBS: raised CSF protein with **under 10 cells**; may be normal in week 1.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Mild hypokalaemia: **oral KCl 40-80 mmol/day** in divided doses.",
            "Severe: **KCl in saline**, up to 10 mmol/h peripherally, never as a bolus.",
            "Osteomalacia: cholecalciferol **60,000 IU weekly for 8 weeks** with calcium.",
            "Statin myopathy: stop if CK is **over 10 times normal**.",
            "Myositis: **prednisolone 0.5-1 mg/kg/day** with methotrexate or azathioprine.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Intubate by the **20-30-40 rule**, not by falling saturation.",
            "GBS: **IVIg 0.4 g/kg/day for 5 days** or plasma exchange; steroids do not help.",
            "Thyrotoxic paralysis: small potassium doses with **propranolol about 3 mg/kg**.",
            "Krait bite: **antivenom 8-10 vials** and ventilation.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Under 15 years: report **acute flaccid paralysis** and send 2 stools within 14 days.",
            "Pregnancy: **avoid magnesium** in myasthenia.",
            "CKD: use **half-dose potassium** with daily checks.",
            "Elderly: sudden inability to stand is **illness, not ageing**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer today for **bulbar or breathing symptoms**, potassium under 2.5 or cord signs.",
            "Refer in 1-2 weeks for CK over 5 times normal or rash with weakness.",
            "Screen dermatomyositis for **cancer and lung disease**.",
            "Review unexplained cases at **4-6 weeks** with the same functional test.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Potassium chloride", "40-80 mmol/day oral, divided", "Until K 3.5 or more", "Gastric irritation; care in CKD and with ACE inhibitor"],
            ["Potassium chloride IV", "Up to 10 mmol/h peripheral, in saline", "Until K over 3.0 and swallowing", "Never bolus; arrhythmia"],
            ["Propranolol", "About 3 mg/kg oral in thyrotoxic attack", "Until euthyroid", "Asthma, heart block"],
            ["Prednisolone", "0.5-1 mg/kg/day oral", "4-6 weeks, then taper", "Diabetes, infection, bone loss"],
            ["Methotrexate", "15-25 mg once weekly with folic acid", "Months to years", "Liver, marrow, lung; teratogenic"],
            ["IVIg (GBS)", "0.4 g/kg/day IV", "5 days", "Thrombosis, renal injury"],
            ["Pyridostigmine", "30-60 mg oral every 4-6 h", "Titrate", "Cramps, diarrhoea, bradycardia"],
            ["Cholecalciferol", "60,000 IU oral weekly", "8 weeks, then monthly", "Hypercalcaemia if overdosed"],
          ],
        },
        {
          heading: "Where is the lesion?",
          columns: ["Level", "Pattern", "Reflexes", "Sensation", "Test"],
          rows: [
            ["Electrolyte", "Symmetrical, legs first", "Reduced", "Normal", "Potassium, ECG"],
            ["Muscle", "Proximal", "Kept", "Normal", "CK, TSH"],
            ["Junction", "Ocular, bulbar, fatigable", "Normal", "Normal", "AChR antibody"],
            ["Nerve", "Distal or ascending", "Absent", "Reduced", "Nerve conduction"],
            ["Cord", "Below a level", "Brisk", "Level", "MRI spine"],
          ],
        },
        {
          heading: "Hypokalaemic paralysis versus GBS",
          columns: ["Feature", "Hypokalaemic paralysis", "GBS"],
          rows: [
            ["Onset", "Hours, on waking", "Days to 4 weeks"],
            ["Sensory symptoms", "None", "Tingling and back pain"],
            ["Facial weakness", "Rare", "About half"],
            ["CSF", "Normal", "High protein, few cells"],
            ["Recovery", "Hours to days", "Weeks to months"],
          ],
        },
      ],
      remember: [
        "**Stairs and squat = proximal; slippers and buttons = distal.**",
        "Normal CK with proximal weakness: **steroids, thyrotoxicosis, osteomalacia**.",
        "**20-30-40**: vital capacity 20 mL/kg, MIP 30, MEP 40 cmH2O.",
        "Potassium goes in **saline, not dextrose**.",
        "Potassium will not rise? **Correct magnesium.**",
        "Every hypokalaemic paralysis gets a **TSH**.",
        "Steroids help myositis; they **do not help GBS**.",
      ],
    },
  },
  "symptom-approach-excessive-daytime-sleepiness": {
    checked: "2026-10",
    updated: [
      "ICSD-3-TR 2023: current criteria for narcolepsy type 1 and 2 and idiopathic hypersomnia",
      "AASM 2025: restless legs treated with iron and gabapentinoids; dopamine agonists no longer standard",
      "US FDA December 2024: tirzepatide approved for moderate to severe OSA with obesity",
      "US FDA August 2026: oveporexton, first orexin-2 receptor agonist, approved for narcolepsy type 1 in adults",
      "AHA/ACC 2025: look for OSA in resistant hypertension",
    ],
    master: {
      heading: "Excessive daytime sleepiness in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Cannot stay awake in the main waking period, unintended naps, most days for 3 months; Epworth over 10"],
        ["Sleepy or tired?", "Sleepy people doze; tired people do not"],
        ["Causes in order", "Sleep loss, drugs and mood, OSA, clock problem, medical disease, central hypersomnia"],
        ["OSA burden in India", "About 11% of adults; about 104 million working-age people"],
        ["Mechanism of narcolepsy", "Loss of orexin neurones; HLA-DQB1*06:02; REM enters wakefulness"],
        ["Narcolepsy features", "CHESS: cataplexy, hallucinations, EDS, sleep paralysis, sleep fragmentation"],
        ["First tests", "Epworth, 2-week diary, STOP-BANG, TSH, CBC, HbA1c, creatinine, bicarbonate"],
        ["Sleep tests", "Home test for likely OSA; polysomnography if complex; MSLT for narcolepsy"],
        ["MSLT", "Latency 8 minutes or less plus 2 or more SOREMPs is narcolepsy"],
        ["OSA treatment", "CPAP 4 h or more on 70% of nights, weight loss, side sleeping, oral device"],
        ["Shift worker", "Pre-shift nap, light early, dark glasses home, modafinil 200 mg 1 h before if disorder persists"],
        ["Narcolepsy treatment", "Planned naps, modafinil 100-400 mg/day; venlafaxine or sodium oxybate for cataplexy"],
        ["Must not miss", "Driving advice, hypercapnia, raised intracranial pressure, depression"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up of daytime sleepiness",
        steps: [
          { label: "Sleepy or only tired?", detail: "Epworth over 10 of 24 means sleepy", tone: "decision" },
          { label: "Driving or machine risk?", detail: "Stop driving, write it in the notes", tone: "warn" },
          { label: "Count the sleep hours", detail: "2-week diary; extend sleep by 1 h a night" },
          { label: "Review drugs, alcohol and mood", detail: "Antihistamine, hypnotic, gabapentinoid; PHQ-9" },
          { label: "Snoring, pauses, STOP-BANG 3 or more?", detail: "Home sleep test or polysomnography", tone: "decision" },
          { label: "Linked to roster or body clock?", detail: "Shift work disorder, delayed phase" },
          { label: "Still sleepy, or cataplexy", detail: "Polysomnogram then MSLT; refer", tone: "decision" },
          { label: "Treat the cause and recheck Epworth", detail: "At 1 and 3 months", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          { label: "Enough sleep at fixed times", detail: "7-9 h, morning light, planned naps", tone: "good" },
          { label: "Remove the cause", detail: "Stop sedatives and alcohol; treat thyroid, iron, mood" },
          { label: "Treat OSA", detail: "CPAP, weight loss, side sleeping, oral device" },
          { label: "Add modafinil 100-200 mg each morning", detail: "Only with a proven cause; maximum 400 mg/day", tone: "decision" },
          { label: "Specialist drugs", detail: "Pitolisant, solriamfetol, sodium oxybate, oveporexton" },
        ],
      },
      {
        kind: "compare",
        heading: "OSA, narcolepsy and sleep loss",
        columns: ["Feature", "OSA", "Narcolepsy type 1", "Insufficient sleep"],
        rows: [
          ["Age", "Middle age", "10-25 years", "Any"],
          ["Naps", "Do not refresh", "Refresh", "Refresh"],
          ["Clue", "Snoring, pauses", "Cataplexy", "Better on holidays"],
          ["Test", "Sleep study", "MSLT, orexin", "Sleep diary"],
          ["Treatment", "CPAP", "Naps, modafinil", "More sleep"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**EDS** means unintended sleep on most days for **3 months or more**.",
            "**Epworth over 10 of 24** supports it; 16 or more is severe.",
            "**Sleep loss** is the commonest cause; OSA is next in clinics.",
            "OSA affects about **11% of Indian adults** (13% of men, 5% of women).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Too little sleep**: work, screens, study, infant care.",
            "**Broken sleep**: OSA, restless legs, nocturia, pain.",
            "**Wrong time**: shift work, jet lag, delayed phase in teenagers.",
            "**Drugs**: antihistamines, hypnotics, gabapentinoids, opioids, alcohol.",
            "**Disease**: hypothyroidism, uraemia, liver failure, high carbon dioxide, depression.",
            "**Central**: narcolepsy, idiopathic hypersomnia, Kleine-Levin syndrome.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Adenosine** builds sleep pressure; caffeine blocks it.",
            "**Orexin** neurones keep the awake state steady.",
            "Loss of orexin lets **REM sleep enter wakefulness**, giving cataplexy and sleep paralysis.",
            "In OSA, hypoxia and arousals destroy **deep and REM sleep**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "OSA by AHI: mild **5-14.9**, moderate **15-29.9**, severe **30 or more**.",
            "Narcolepsy type 1: cataplexy or **CSF orexin 110 pg/mL or less**.",
            "Narcolepsy type 2: positive MSLT **without cataplexy**.",
            "Idiopathic hypersomnia: **fewer than 2 SOREMPs** or over 660 minutes of sleep daily.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask: **do you doze, or are you just tired?**",
            "Ask the bed partner about **snoring, pauses and choking**.",
            "**Cataplexy**: brief weakness with laughter, fully aware.",
            "Better sleep and energy on **holidays** means sleep debt.",
            "Always ask about **near misses while driving**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Measure **BMI, neck (over 40 cm), BP and SpO2**.",
            "Look at jaw, tonsils, nose and **Mallampati class**.",
            "Low awake SpO2 with obesity suggests **hypoventilation**.",
            "Check thyroid, tremor, rigidity and **flapping tremor**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Start with **Epworth, 2-week diary, STOP-BANG** and basic bloods.",
            "**Bicarbonate 27 or more**: do a blood gas.",
            "**Home sleep test** for likely uncomplicated OSA; polysomnography if complex.",
            "**MSLT**: latency 8 minutes or less with 2 SOREMPs means narcolepsy.",
            "Never do an MSLT without **two weeks of adequate sleep**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Extend sleep by **1 hour a night for 2 weeks**.",
            "Stop sedatives and evening alcohol.",
            "OSA: **CPAP at least 4 hours a night on 70% of nights**.",
            "Shift worker: **nap before, light during, dark glasses after**.",
            "Narcolepsy: **two planned 15-20 minute naps** plus modafinil.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Modafinil 100-200 mg each morning**, maximum 400 mg; stop for any rash.",
            "Hormonal contraception **may fail** on modafinil and for 1 month after.",
            "Cataplexy: **venlafaxine 37.5-150 mg**, sodium oxybate or pitolisant.",
            "**Oveporexton** is the first orexin-2 agonist (FDA 2026, type 1, adults).",
            "Restless legs: **iron if ferritin is 75 or less**, then a gabapentinoid.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**No driving** until sleepiness is controlled; write it down.",
            "Drowsy with raised carbon dioxide: **BiPAP and SpO2 88-92%**.",
            "Acute drowsiness is **altered consciousness**, not EDS.",
            "Refer cataplexy, awake hypoxia and Epworth over 10 after treatment.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Modafinil", "100-200 mg oral each morning, max 400 mg", "Long term, review at 4 weeks", "Headache, rash, BP; contraception fails"],
            ["Armodafinil", "150-250 mg oral each morning", "Long term", "As modafinil"],
            ["Methylphenidate", "10-60 mg/day oral, divided", "Long term", "BP, anxiety, misuse"],
            ["Venlafaxine XR", "37.5-150 mg oral daily", "Long term, taper to stop", "BP rise; rebound cataplexy"],
            ["Sodium oxybate", "4.5-9 g/night oral in 2 doses", "Long term", "Respiratory depression; no alcohol"],
            ["Pitolisant", "8.9-35.6 mg oral each morning", "Long term", "Insomnia, QT prolongation"],
            ["Oveporexton", "1-2 mg oral on waking and 3-5 h later", "Long term", "Insomnia, urinary urgency"],
          ],
        },
        {
          heading: "Narcolepsy versus idiopathic hypersomnia",
          columns: ["Feature", "Narcolepsy type 1", "Narcolepsy type 2", "Idiopathic hypersomnia"],
          rows: [
            ["Cataplexy", "Yes", "No", "No"],
            ["SOREMPs", "2 or more", "2 or more", "Fewer than 2"],
            ["CSF orexin", "110 pg/mL or less", "Normal", "Normal"],
            ["Naps", "Refresh", "Refresh", "Do not refresh"],
          ],
        },
        {
          heading: "Cut-offs to remember",
          columns: ["Test", "Cut-off", "Meaning"],
          rows: [
            ["Epworth", "Over 10", "Sleepy"],
            ["STOP-BANG", "5 or more", "High OSA risk"],
            ["AHI", "5, 15, 30", "Mild, moderate, severe OSA"],
            ["Bicarbonate", "27 mmol/L or more", "Blood gas for hypoventilation"],
            ["MSLT latency", "8 minutes or less", "Objective sleepiness"],
          ],
        },
      ],
      remember: [
        "**CHESS**: Cataplexy, Hallucinations, EDS, Sleep paralysis, Sleep fragmentation.",
        "**STOP-BANG**: Snoring, Tired, Observed, Pressure, BMI, Age, Neck, Gender.",
        "Sleepy people **doze**; tired people do not.",
        "Better on holidays means **sleep debt**.",
        "Naps refresh in **narcolepsy**, not in OSA.",
        "Awareness is **kept in cataplexy**, lost in syncope and seizure.",
        "Write the **driving advice** in the notes every time.",
      ],
    },
  },
};

export default revision;
