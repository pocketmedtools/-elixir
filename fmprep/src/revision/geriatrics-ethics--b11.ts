import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-acute-functional-decline": {
    checked: "2026-12",
    updated: [
      "AGS Beers 2023: avoid three or more CNS-active drugs together, a common hidden cause of decline",
      "Bacteria in the urine without urinary or systemic signs should not be accepted as the cause",
    ],
    master: {
      heading: "Suddenly off legs in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "New loss of standing, walking or self-care over hours to two weeks"],
        ["Rule", "Acute illness until proved otherwise; often several causes"],
        ["Causes", "LEGS DIM: Lung infection, Electrolytes, Gut and bladder, Skeleton, Drugs, Ischaemia, Mass effect"],
        ["History", "Baseline two weeks ago, fall, long lie, drug change, urine, stool, intake, carer"],
        ["Examination", "Vitals, NEWS2, 4AT, standing BP, hips, spine, power, bladder, rectum, skin"],
        ["Bedside tests", "Glucose, SpO2, ECG, standing BP, bladder scan"],
        ["Same-day tests", "Blood count, sodium, potassium, creatinine, calcium, CRP, CK, troponin, chest and hip X-ray"],
        ["Special imaging", "CT head for head injury or focal signs; MRI spine for cord signs; MRI hip if X-ray normal"],
        ["Admit", "NEWS2 5 or more, focal signs, fracture, MI, sepsis, sodium under 125, unclear cause, no carer"],
        ["Home", "Stable, clear cause, drinks, capable carer, review in 24 hours"],
        ["Care", "Treat cause, stop culprit drug, analgesia, fluids, mobilise on day one"],
        ["Later", "Comprehensive assessment, rehabilitation, vaccines, deprescribing"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Home visit for the person who cannot stand",
        steps: [
          { label: "What was the baseline?", detail: "Walking, toilet and memory two weeks ago" },
          { label: "Vitals, glucose, SpO2, ECG, 4AT", detail: "Respiratory rate over 20 may be the only sign of pneumonia" },
          { label: "Time-critical cause?", detail: "Stroke, MI, sepsis, hypoglycaemia, cord compression, fracture", tone: "decision" },
          { label: "Yes: treat and transfer now", detail: "Dextrose 25 g IV for low glucose before transfer", tone: "warn" },
          { label: "No: hips, spine, bladder, rectum, drugs", detail: "Look for more than one cause" },
          { label: "Treat cause and mobilise", detail: "Review within 24 hours", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "What stops the patient from standing?",
        root: "Stand the patient with help",
        arms: [
          { label: "Weak", tone: "warn", steps: ["Stroke or cord", "Potassium, sodium", "Guillain-Barre syndrome"] },
          { label: "Pain", steps: ["Hip or pelvic fracture", "Vertebral fracture", "Gout or septic joint"] },
          { label: "Dizzy or breathless", steps: ["Postural drop", "Anaemia, heart, lung", "Sepsis"] },
          { label: "Confused", tone: "decision", steps: ["Delirium", "Drugs", "Retention, impaction, infection"] },
        ],
      },
      {
        kind: "compare",
        heading: "Home or hospital?",
        columns: ["Question", "Home", "Hospital"],
        rows: [
          ["NEWS2", "0-2", "5 or more"],
          ["Cause", "Clear", "Unclear or time-critical"],
          ["Oral intake", "Good", "Poor or unsafe"],
          ["Carer", "Present and able", "Absent or exhausted"],
          ["Review", "Within 24 hours", "Not possible"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Off legs means new loss of walking or self-care over hours to two weeks.",
            "It is a **symptom of acute illness**, not of old age.",
            "About **60%** of older emergency patients with vague complaints had a serious condition within 30 days.",
            "Never write 'social problem' before a full examination.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Use **LEGS DIM** to list causes.",
            "Lung or other infection; Electrolytes; Gut and bladder; Skeleton.",
            "Drugs; Ischaemia of heart or brain; Mass effect, meaning subdural or cord.",
            "Two or three causes together are usual.",
            "Stopping levodopa or steroids suddenly can also cause collapse.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Low reserve makes the weakest system fail first.",
            "Fever and pain are blunted, so pneumonia and MI can be silent.",
            "Brain shrinkage stretches veins, so small knocks cause subdural bleeding.",
            "Muscle is lost quickly in bed.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask the **baseline two weeks ago** and the exact time of change.",
            "Ask about falls, long lie, anticoagulants and drug changes.",
            "Ask about last urine and last stool.",
            "Minutes suggests stroke, MI or low glucose; weeks suggests subdural or cord.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Respiratory rate** over 20 may be the only sign of pneumonia.",
            "**4AT of 4 or more** suggests delirium.",
            "Rotate the hips gently and test for heel percussion pain.",
            "Check for a sensory level, full bladder and loaded rectum.",
            "Stand the patient and see what stops them.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Bedside five: glucose, SpO2, ECG, standing BP, bladder scan.",
            "Same-day bloods include sodium, potassium, calcium, creatinine and CRP.",
            "Check **CK after a long lie**.",
            "Painful hip with normal X-ray needs **MRI or CT**.",
            "A positive dipstick alone does not prove UTI.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Treat the cause and stop the culprit drug safely.",
            "Retention: catheterise, record the volume, stop anticholinergics.",
            "Give paracetamol up to 3 g/day in the frail.",
            "Give oral fluids and hold diuretics if dehydrated.",
            "Mobilise from day one.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Low glucose on a sulfonylurea: dextrose 25 g, then observe **24 hours**.",
            "Malignant cord compression: **dexamethasone 16 mg** and same-day MRI.",
            "Adrenal crisis: hydrocortisone 100 mg at once.",
            "Hyponatraemia: rise not over 8-10 mmol/L in 24 hours.",
            "Hip fracture surgery within 36-48 hours.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Admit if NEWS2 is 5 or more or the cause is unclear.",
            "Admit for focal signs, fracture, MI, sepsis or cord signs.",
            "Avoid haloperidol and metoclopramide in Parkinson disease.",
            "Immobility brings pressure ulcers, pneumonia and clots within days.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Home care needs a clear cause, a capable carer and review in 24 hours.",
            "Review again at 1 week with standing BP and drug list.",
            "Arrange comprehensive geriatric assessment after recovery.",
            "PM-JAY covers everyone aged 70 and above.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in the acute phase",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg-1 g oral, max 3 g/day if frail", "Few days, review", "Reduce if under 50 kg or liver disease"],
            ["Dextrose", "25 g IV", "Observe 24 h on sulfonylurea", "Recheck glucose often"],
            ["Hydrocortisone", "100 mg IV or IM", "Then 200 mg/24 h", "Do not wait for tests"],
            ["Dexamethasone", "16 mg for malignant cord compression", "Taper after treatment", "Glucose, delirium"],
            ["Haloperidol", "0.25-0.5 mg oral or IM", "Shortest possible", "Avoid in Parkinson and Lewy body"],
          ],
        },
        {
          heading: "Cause and clue",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["Pneumonia", "Fast breathing, no fever", "SpO2, chest X-ray"],
            ["Retention", "Suprapubic dullness, dribbling", "Bladder scan"],
            ["Hip fracture", "Pain on rotation", "X-ray, MRI"],
            ["Subdural", "Fluctuating drowsiness", "CT head"],
            ["Cord compression", "Back pain, sensory level", "MRI spine"],
            ["Hyponatraemia", "Thiazide or SSRI", "Sodium"],
          ],
        },
        {
          heading: "Delirium, dementia, depression",
          columns: ["Feature", "Delirium", "Dementia", "Depression"],
          rows: [
            ["Onset", "Hours to days", "Months to years", "Weeks"],
            ["Attention", "Poor", "Good until late", "Usually kept"],
            ["Course", "Fluctuates", "Slow decline", "Worse in morning"],
          ],
        },
      ],
      remember: [
        "**LEGS DIM** for causes.",
        "Off legs is acute illness until proved otherwise.",
        "Respiratory rate is the elder's thermometer.",
        "A dipstick does not explain the legs.",
        "Normal X-ray plus painful hip means MRI.",
        "Bedside five: glucose, SpO2, ECG, standing BP, bladder scan.",
        "Always feel the bladder and check the rectum.",
      ],
    },
  },
  "geriatrics-ethics-pain-older-adult": {
    checked: "2026-12",
    updated: [
      "AGS Beers 2023: warnings on NSAID interactions; no opioid with benzodiazepine or gabapentinoid; muscle relaxants count as CNS-active drugs",
      "MoHFW December 2025: oral immediate-release nimesulide above 100 mg prohibited",
      "Draft Scottish chronic pain guide 2026-2029: paracetamol only as a timed 2-4 week trial",
    ],
    master: {
      heading: "Persistent pain in older adults in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Pain over 3 months that limits function; not normal ageing"],
        ["Burden", "LASI: 36.6% of Indians over 45 often troubled by pain"],
        ["Causes", "Osteoarthritis, spine, vertebral fracture, neuropathy, zoster, teeth, contracture"],
        ["Assessment", "Self-report, PEG, function goal, mood, falls, drug bag"],
        ["Dementia", "PAINAD: five items, 0-2 each, observe during movement"],
        ["Step 1", "Exercise, weight loss, stick, heat, home changes, talking therapy"],
        ["Step 2", "Topical diclofenac, capsaicin, lidocaine patch; paracetamol up to 3 g/day if frail"],
        ["Step 3", "Oral NSAID only if safe: lowest dose, 5-10 days, PPI, recheck kidney"],
        ["Step 4", "Duloxetine or low-dose gabapentinoid for nerve pain; short opioid trial"],
        ["Opioid rules", "25-50% of adult dose, laxative, stop date, no benzodiazepine or gabapentinoid"],
        ["Red flags", "Cord signs, giant cell arteritis, hot joint, night pain with weight loss"],
        ["Review", "1 week after a new drug, 4 weeks for function, then 3-monthly"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing pain in an older person",
        steps: [
          { label: "Can the person report pain?", detail: "Try simple words even in dementia", tone: "decision" },
          { label: "Yes: verbal or 0-10 scale and PEG", detail: "Ask what pain stops them doing" },
          { label: "No: PAINAD during movement", detail: "2 or more starts a search for pain" },
          { label: "Red flags?", detail: "Cord signs, hot joint, new headache, night pain, fracture", tone: "warn" },
          { label: "Type the pain", detail: "Joint or bone, nerve, or mixed" },
          { label: "Agree one functional goal", detail: "Review in 4 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepwise treatment",
        steps: [
          { label: "Exercise and self-care", detail: "For everyone, at every step", tone: "good" },
          { label: "Topical agent", detail: "Diclofenac 1% gel 2-4 g, 3-4 times daily" },
          { label: "Paracetamol trial", detail: "Max 3 g/day if frail; stop after 2-4 weeks if no gain" },
          { label: "Short oral NSAID only if safe", detail: "5-10 days with PPI; check eGFR and drugs", tone: "warn" },
          { label: "Adjuvant for nerve pain", detail: "Duloxetine 30-60 mg or gabapentin from 100 mg at night" },
          { label: "Low-dose opioid trial", detail: "Tramadol 25-50 mg; laxative and stop date", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Joint pain or nerve pain?",
        columns: ["Feature", "Joint (nociceptive)", "Nerve (neuropathic)"],
        rows: [
          ["Quality", "Aching, use-related", "Burning, electric"],
          ["Touch", "Tender joint", "Light touch hurts"],
          ["Tool", "Function test", "DN4 4 or more"],
          ["First drug", "Topical NSAID", "Duloxetine or lidocaine patch"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Persistent pain lasts over **3 months** and limits life.",
            "It is common in age but never normal.",
            "LASI: **36.6%** of Indians over 45 are often troubled by pain.",
            "The aim is better function, not a pain score of zero.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Osteoarthritis, spine disease and vertebral fracture lead the list.",
            "Nerve causes: diabetes, zoster and radiculopathy.",
            "Often missed: teeth, dentures, feet, contractures and pressure ulcers.",
            "Low mood, poor sleep and loneliness make pain worse.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Kidney clearance falls even when creatinine looks normal.",
            "The older brain is more sensitive to opioids and tricyclics.",
            "NSAIDs remove the prostaglandins that protect kidney and stomach.",
            "Pain leads to disuse, weakness and more pain.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Self-report is best, even in mild dementia.",
            "Use **PEG**: Pain, Enjoyment, General activity.",
            "In advanced dementia use **PAINAD**, scored 0-10 during movement.",
            "New agitation or refusal of care may be pain.",
            "Ask about over-the-counter painkillers and powders.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Check creatinine with eGFR, haemoglobin, sodium and liver tests before drugs.",
            "ESR or CRP for suspected polymyalgia or giant cell arteritis.",
            "X-ray wear and tear does not prove the source of pain.",
            "MRI only for red flags or planned surgery.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Exercise for everyone, with one functional goal.",
            "**Topical diclofenac** before any tablet for knee or hand.",
            "Paracetamol up to **3 g/day** if frail or under 50 kg.",
            "Stop paracetamol if there is no gain after 2-4 weeks.",
            "Lidocaine patch: 12 hours on, 12 hours off.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Oral NSAID only if safe: lowest dose, **5-10 days**, with a PPI.",
            "Nerve pain: duloxetine 30 mg then 60 mg, or low-dose gabapentin.",
            "Avoid amitriptyline in frail people.",
            "Opioid is a **2-4 week trial** at 25-50% of the adult dose.",
            "Always add a laxative with an opioid.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "eGFR under 30: no NSAID, codeine or routine morphine.",
            "Anticoagulant: no oral NSAID; watch INR with regular paracetamol.",
            "Heart failure: avoid oral NSAID and pregabalin.",
            "Dementia: give scheduled doses, not as-needed doses.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Triple whammy**: NSAID, ACE inhibitor or ARB, and diuretic cause AKI.",
            "Tramadol causes **low sodium**, seizures and serotonin syndrome.",
            "Opioid with gabapentinoid or benzodiazepine can stop breathing.",
            "Cord signs, new headache after 50 or a hot joint need same-day referral.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review 1 week after a new drug and at 4 weeks for function.",
            "Use the 5 As: Analgesia, Activity, Adverse effects, Aberrant use, Affect.",
            "Taper long-term opioids by about 10% every 2-4 weeks.",
            "Oral nimesulide above 100 mg is banned in India since December 2025.",
          ],
        },
      ],
      tables: [
        {
          heading: "Analgesics for older adults",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Diclofenac 1% gel", "2-4 g, 3-4 times daily", "2-4 weeks, then as needed", "Rash"],
            ["Paracetamol", "500 mg-1 g oral 6-8 hourly", "2-4 week trial", "Max 3 g/day if frail"],
            ["Naproxen with PPI", "250 mg oral twice daily", "5-10 days", "AKI, bleeding, heart failure"],
            ["Duloxetine", "30 mg, then 60 mg oral daily", "4-week trial", "Low sodium; avoid CrCl under 30"],
            ["Gabapentin", "100 mg oral at night", "Raise slowly", "Falls; not with opioid"],
            ["Tramadol", "25-50 mg oral once or twice daily", "2-4 week trial", "Low sodium, seizures; max 300 mg over 75"],
          ],
        },
        {
          heading: "PAINAD",
          columns: ["Item", "0", "1", "2"],
          rows: [
            ["Breathing", "Normal", "Sometimes laboured", "Noisy, long hyperventilation"],
            ["Voice", "None", "Occasional moan", "Crying, calling out"],
            ["Face", "Neutral", "Sad, frown", "Grimace"],
            ["Body", "Relaxed", "Tense", "Rigid, striking"],
            ["Consolability", "No need", "Distracted by voice", "Cannot console"],
          ],
        },
        {
          heading: "NSAID safety check",
          columns: ["Question", "If yes"],
          rows: [
            ["eGFR under 30?", "Do not give"],
            ["ACE inhibitor or ARB with diuretic?", "Do not add"],
            ["Anticoagulant, SSRI or steroid?", "High bleeding risk; avoid"],
            ["Heart failure or recent MI?", "Do not give"],
          ],
        },
      ],
      remember: [
        "Topical before tablet; tablet before opioid; exercise with all.",
        "**PAINAD**: Breathing, Voice, Face, Body, Consolability.",
        "The hand that writes the opioid writes the laxative.",
        "A PPI does not protect the kidney.",
        "Start low, go slow, and stop if it fails.",
        "Stick goes in the hand opposite the painful knee.",
        "Behaviour change in dementia is pain until checked.",
      ],
    },
  },
};

export default revision;
