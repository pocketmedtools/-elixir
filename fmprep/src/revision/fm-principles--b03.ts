import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-red-flags-yellow-flags": {
    checked: "2026-10",
    updated: [
      "WHO guideline on chronic primary low back pain (2023): education, exercise, psychological care; no routine imaging.",
      "NICE NG51 Suspected sepsis (2024 update): NEWS2 used to stratify risk in people aged 16 and over.",
      "NICE NG232 Head injury (2023): revised CT head criteria after minor head injury.",
      "NICE NG234 Metastatic spinal cord compression (2023): red flags, dexamethasone 16 mg and immediate MRI.",
      "NICE NG240 Meningitis and meningococcal disease (2024): pre-hospital parenteral antibiotic if transfer delayed.",
      "GIRFT suspected cauda equina pathway (2023): emergency MRI for cauda equina red flags.",
      "NP-NCD Operational Guidelines (2023): population screening from age 30 at Ayushman Arogya Mandirs.",
    ],
    master: {
      heading: "Red flags, yellow flags and safety-netting - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Red flag", "Feature raising probability of serious pathology needing urgent action (cancer, infection, fracture, vascular, neurological compression)"],
        ["Yellow flag", "Psychosocial factor predicting chronic pain, disability and work loss - prognosis, not danger"],
        ["Origin", "New Zealand Acute Low Back Pain Guide 1997 (Kendall, Linton, Main); extended by Main and Burton"],
        ["Colour system", "Red pathology; Orange psychiatric; Yellow psychosocial; Blue work perception; Black system obstacles"],
        ["Reasoning", "Bayes: low prevalence at first contact; System 2 pause; Murtagh's five questions; VIC and masquerades"],
        ["Accuracy", "Single red flags weak (Downie BMJ 2013); history of cancer most useful; use clusters (IFOMPT 2020)"],
        ["Red flag examples", "Back pain (cauda equina, cancer), headache SNNOOP10, chest pain, child fever traffic light, dyspepsia ALARM, cough 2 weeks"],
        ["Yellow flag examples", "ABCDEFW; fear-avoidance, catastrophising; tools STarT Back, Orebro, PHQ-2/GAD-2"],
        ["Response", "Red: refer with urgency grade and pre-referral drug; Yellow: reassure, educate, activity; no imaging without red flags"],
        ["Safety-netting", "Neighbour 1987, fourth of five checkpoints; what to look for, what to do, when; uncertainty and expected course"],
        ["Delivery", "Specific not generic; local language; teach-back; written advice; family; 108, 24x7 PHC, ASHA follow-up"],
        ["System safety-net", "Track results and referrals until closed; recall non-attenders"],
        ["Documentation", "Record red-flag negatives and safety-net advice - medico-legal defence"],
        ["Latest", "WHO LBP 2023; NICE NG51 2024; NG232 2023; NG234 2023; NG240 2024; IFOMPT 2020"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Using flags in an OPD consultation",
        steps: [
          { label: "History and examination of the presenting complaint" },
          { label: "Ask: what serious disease must not be missed?", detail: "Murtagh VIC: vascular, infection, cancer", tone: "decision" },
          { label: "Screen red flags and record negatives", detail: "Clusters count more than single flags", tone: "decision" },
          { label: "Red flag present: grade urgency and refer", detail: "Emergency same day; urgent within 2 weeks", tone: "warn" },
          { label: "No red flag: screen yellow, orange, blue, black", detail: "ABCDEFW, STarT Back, PHQ-2" },
          { label: "Explain, treat symptomatically, address yellow flags", detail: "No imaging without red flags" },
          { label: "Safety-net and dated review", detail: "What to look for, what to do, when", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Building a safety net",
        caption: "Almond, Mant and Thompson 2009; Neighbour 1987.",
        steps: [
          { label: "State the working diagnosis and uncertainty" },
          { label: "Explain the expected course", detail: "Cold 14 days; sore throat 7-8 days; cough about 3 weeks" },
          { label: "Name specific warning symptoms", detail: "Non-blanching rash, drowsy, fast breathing, not drinking", tone: "warn" },
          { label: "Say what to do and where to go", detail: "24x7 PHC, 108 ambulance, clinic phone" },
          { label: "Give a time frame for review", detail: "e.g. 48 hours if fever persists", tone: "decision" },
          { label: "Teach-back, written advice, involve family" },
          { label: "Document and track tests and referrals", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Red flags vs yellow flags",
        columns: ["Feature", "Red flags", "Yellow flags"],
        rows: [
          ["Signal", "Serious pathology", "Psychosocial risk of chronicity"],
          ["Examples", "Saddle anaesthesia, weight loss, fever, cancer history", "Fear-avoidance, catastrophising, low mood, work dissatisfaction"],
          ["Question answered", "Is this dangerous?", "Will this patient get better?"],
          ["Tools", "Checklists, SNNOOP10, traffic light, NEWS2", "STarT Back, Orebro, PHQ-2/GAD-2"],
          ["Action", "Investigate or refer urgently", "Reassure, educate, graded activity, early return to work"],
          ["Imaging", "Indicated, often urgent", "Avoid - it reinforces fear"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Red flag**: a feature raising the chance of **serious disease** needing urgent action.",
            "**Yellow flag**: a **psychosocial factor** predicting chronic pain, disability and work loss.",
            "**Safety-netting**: planned advice on what to watch for, what to do and **how soon**.",
            "Safety-netting was named by **Roger Neighbour** in The Inner Consultation, 1987.",
            "Serious disease is **rare at first contact**, so flags guide who needs tests and referral.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Flags system began with the **New Zealand back pain guide, 1997**.",
            "**Red** serious pathology; **Orange** psychiatric disorder; **Yellow** psychosocial beliefs and emotions.",
            "**Blue** is the patient's view of work; **Black** is employer, compensation and system obstacles.",
            "Order of action: red rule out, orange refer, yellow address, **blue and black negotiate**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Flags work through **Bayes**: they shift pre-test probability, which is low in primary care.",
            "A red flag forces a **System 2 pause** away from quick pattern recognition.",
            "Single red flags are **weak**; history of cancer is the most useful for spinal malignancy.",
            "**Fear-avoidance model**: pain seen as harm leads to avoidance, deconditioning and more pain.",
            "Biases that defeat flags: **anchoring**, premature closure and frequent-attender bias.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Back pain: **saddle anaesthesia**, sphincter change, bilateral sciatica mean cauda equina.",
            "Back pain: cancer history, weight loss, fever, **night pain**, trauma, age over 50.",
            "Headache: **SNNOOP10** - thunderclap, over 50, neurological signs, papilloedema, pregnancy.",
            "Dyspepsia **ALARM**: anaemia, weight loss, anorexia, recent onset over 55, melaena, dysphagia.",
            "Cough **2 weeks or more** makes a presumptive TB case under NTEP.",
            "Child fever: NICE **traffic-light red** features such as non-blanching rash or grunting.",
            "Yellow flags **ABCDEFW**: attitudes, behaviours, compensation, diagnosis, emotions, family, work.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Decision rules formalise flags: **Ottawa ankle**, Canadian CT head, Ottawa SAH.",
            "**FeverPAIN** or Centor for sore throat; NICE traffic light for fever under 5.",
            "**NEWS2** of 5 or more needs urgent review; 7 or more is an emergency.",
            "**STarT Back** sorts back pain into low, medium and high risk of disability.",
            "**No imaging** in non-specific back pain without red flags.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Red flag: grade urgency, give **pre-referral treatment**, refer with a clear question.",
            "No red flag: explain, treat symptoms, **stay active**, review on a set date.",
            "Yellow flags: reassure from examination, explain **hurt is not harm**, graded activity.",
            "Orange flags: ask directly about **suicide** and treat or refer depression.",
            "Blue and black flags: **modified duties** note and employer liaison, not blanket rest.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Safety net has three parts: **what to look for, what to do, when**.",
            "Add the **expected course**: cough lasts about 3 weeks, a cold about 14 days.",
            "Use **specific** warnings, not 'come back if worse'.",
            "Confirm with **teach-back** and give written advice in the local language.",
            "Name **108**, the nearest 24x7 PHC and the clinic phone; involve the family.",
            "**System safety-net**: track tests and referrals until the result is acted on.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children** worsen fast; give amber-feature advice with review within 24 hours.",
            "**Elderly** show sepsis or MI as delirium, falls or 'off legs'.",
            "**Pregnancy**: headache, visual change, epigastric pain or **reduced fetal movements** need same-day review.",
            "**Diabetes, CKD, immunosuppression** hide classical signs; lower the threshold.",
            "**Telemedicine** guidelines 2020: any red flag means in-person or emergency care.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**False reassurance**: no red flags does not mean no disease.",
            "**Over-reaction** to one weak flag causes imaging cascades and defensive medicine.",
            "Ignored yellow flags turn **acute pain into chronic disability**.",
            "Vague safety-netting and **lost results** cause delayed cancer diagnosis.",
            "An **undocumented negative** counts as an unasked question in court.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2023** chronic low back pain: education, exercise, psychological care, no routine imaging.",
            "**NICE NG51 2024**: NEWS2 to stratify suspected sepsis in people 16 and over.",
            "**NICE NG234 2023**: dexamethasone 16 mg and immediate MRI for suspected cord compression.",
            "**NICE NG240 2024**: pre-hospital antibiotic for suspected meningococcal disease if transfer delayed.",
            "**IFOMPT 2020**: use red flags in clusters with clinical reasoning.",
          ],
        },
      ],
      tables: [
        {
          heading: "Pre-referral drugs when a red flag is found",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Aspirin (suspected ACS)", "300 mg chewed", "Single dose", "Avoid in aspirin allergy or active bleeding"],
            ["Benzylpenicillin (meningococcal disease)", "IM/IV 1.2 g adult; 600 mg 1-9 y; 300 mg under 1 y", "Single dose if transfer delayed", "Omit only if penicillin anaphylaxis"],
            ["Ceftriaxone (alternative)", "2 g IV/IM adult; 80 mg/kg child", "Single dose", "No IV calcium fluids in neonates"],
            ["Adrenaline 1 mg/mL (anaphylaxis)", "IM 0.5 mL adult; 0.3 mL 6-12 y; 0.15 mL under 6 y", "Repeat after 5 min if needed", "Never IV at this strength"],
            ["Dexamethasone (cord compression)", "16 mg oral or IV", "Stat, then specialist plan", "Hyperglycaemia, insomnia"],
            ["Rectal artesunate (severe malaria, under 6 y)", "10 mg/kg rectally", "Single pre-referral dose", "Repeat if expelled within 30 min"],
          ],
        },
        {
          heading: "Colour flags",
          columns: ["Flag", "Signals", "Example", "Action"],
          rows: [
            ["Red", "Serious pathology", "Saddle anaesthesia, weight loss", "Urgent referral"],
            ["Orange", "Psychiatric disorder", "Suicidal ideation, psychosis", "Mental health care"],
            ["Yellow", "Psychosocial chronicity risk", "Fear-avoidance, catastrophising", "Reassure, activity, CBT-informed care"],
            ["Blue", "Work perception", "Belief work is harmful", "Modified duties"],
            ["Black", "System obstacles", "Compensation rules, employer policy", "Negotiate with system"],
          ],
        },
        {
          heading: "Red flags by complaint",
          columns: ["Complaint", "Red flags", "Must-not-miss"],
          rows: [
            ["Low back pain", "Saddle anaesthesia, sphincter change, bilateral sciatica", "Cauda equina syndrome"],
            ["Headache", "Thunderclap, neck stiffness, loss of consciousness", "Subarachnoid haemorrhage"],
            ["Chest pain", "Rest pain over 20 min, sweating, syncope", "Acute coronary syndrome"],
            ["Child fever", "Non-blanching rash, drowsy, grunting", "Meningococcal sepsis"],
            ["Dyspepsia", "Anaemia, weight loss, dysphagia, melaena", "Upper GI cancer or bleed"],
            ["Cough", "2 weeks or more, haemoptysis, weight loss", "Tuberculosis, lung cancer"],
          ],
        },
      ],
      remember: [
        "**Red rules out danger; yellow predicts chronicity** - different axes, not grades.",
        "Safety net = **What, What to do, When** (Neighbour 1987).",
        "Yellow flags **ABCDEFW**.",
        "Colour order: **Red, Orange, Yellow, Blue, Black** - rule out, refer, address, negotiate.",
        "Murtagh must-not-miss **VIC**: Vascular, Infection, Cancer.",
        "Single flags are weak; **clusters plus judgement** (IFOMPT 2020).",
        "**No imaging without red flags** in back pain.",
        "Write the negatives: an **undocumented negative is an unasked question**.",
      ],
    },
  },
};

export default revision;
