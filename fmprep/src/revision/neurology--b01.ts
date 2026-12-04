import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-carpal-tunnel-entrapment": {
    checked: "2026-10",
    updated: [
      "AAOS Management of CTS guideline 2024: CTS-6 or NCS for diagnosis, no routine MRI, open and endoscopic release equivalent, no routine post-operative splint or antibiotics.",
      "ESC Cardiomyopathy guideline 2023 and ACC Amyloidosis ECDP 2023: bilateral CTS is a red flag for ATTR amyloidosis.",
    ],
    master: {
      heading: "Master revision table - carpal tunnel syndrome and entrapment neuropathies",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Median nerve compression under the transverse carpal ligament**; commonest entrapment (about **90%**), prevalence **3-5%**, women 3:1, 40-60 years, bilateral in half"],
        ["Causes", "Idiopathic; **pregnancy, hypothyroidism, diabetes**, obesity, RA, acromegaly, **amyloid** (ATTR, dialysis), Colles fracture, ganglion, vibrating tools; HNPP if recurrent"],
        ["Anatomy", "Tunnel holds median nerve + 9 tendons; **palmar cutaneous branch spares thenar sensation**; recurrent motor branch to **LOAF**"],
        ["Pathophysiology", "Raised pressure, venous congestion, ischaemia; **demyelination** (intermittent) then **axonal loss** (constant numbness, wasting)"],
        ["History", "**Nocturnal tingling** of thumb, index, middle, radial ring; **flick sign**; proximal radiation; dropping objects"],
        ["Examination", "**Tinel, Phalen (60 s), Durkan**; thenar wasting, weak APB; sensory loss sparing thenar; check neck reflexes and nerve thickening"],
        ["Grading", "Clinical mild/moderate/severe; **Bland NCS grade 0-6**; **CTS-6 score 12 or more** = high probability"],
        ["Investigations", "HbA1c, **TSH**, creatinine; **NCS** (median DML over about 4.4 ms; median-ulnar difference over 0.4-0.5 ms); **ultrasound CSA 10 mm² or more**"],
        ["Treatment - conservative", "**Night splint 6-8 weeks**; **methylprednisolone acetate 40 mg injection**; oral prednisolone 20 mg x 2 wk then 10 mg x 2 wk; treat cause"],
        ["Not effective", "**NSAIDs, pyridoxine, diuretics, gabapentin**"],
        ["Surgery", "**Carpal tunnel release** (open = endoscopic) for wasting, constant numbness, severe NCS, failed conservative care; **acute CTS = emergency release**"],
        ["Ulnar at elbow", "Little finger tingling, **Froment, Wartenberg**, claw; NCS slowing over 10 m/s across elbow; elbow pad, night splint, in-situ decompression"],
        ["Peroneal at fibular head", "Foot drop, **eversion weak, inversion normal**, ankle jerk present; remove cause, **AFO**, recover 2-4 months; explore if none by 3-4 months"],
        ["Latest updates", "**AAOS 2024** CTS guideline; **ESC 2023 / ACC 2023**: bilateral CTS flags ATTR amyloid"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hand tingling in the OPD - is it CTS?",
        steps: [
          { label: "Nocturnal median-finger tingling, flick sign?", detail: "Thumb, index, middle, radial ring; thenar sensation spared", tone: "decision" },
          { label: "Exclude neck and cord", detail: "Neck pain, reflex loss, Hoffmann sign, gait or bladder change = image the cervical spine", tone: "warn" },
          { label: "Provocative tests and CTS-6", detail: "Phalen 60 s, Durkan 30 s, Tinel; CTS-6 score 12 or more", tone: "decision" },
          { label: "Screen for a cause", detail: "HbA1c, TSH, pregnancy, creatinine; ATTR work-up if bilateral with cardiac signs" },
          { label: "NCS if atypical, severe or pre-surgery", detail: "Median DML over about 4.4 ms; Bland grade 0-6" },
          { label: "Treat by severity", detail: "Mild-moderate: splint or injection; severe or wasting: surgery", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "CTS treatment ladder",
        steps: [
          { label: "Advice and treat the cause", detail: "Avoid sustained wrist flexion; levothyroxine, glucose control, weight loss" },
          { label: "Neutral night wrist splint", detail: "6-8 weeks; review at the end" },
          { label: "Local steroid injection", detail: "Methylprednisolone acetate 40 mg or triamcinolone 10-40 mg; relief up to 3 months" },
          { label: "Oral prednisolone if injection declined", detail: "20 mg daily 2 weeks then 10 mg daily 2 weeks" },
          { label: "Carpal tunnel release", detail: "Open or endoscopic, local anaesthesia; 80-90% relief", tone: "good" },
          { label: "Emergency release in acute CTS", detail: "After wrist fracture, crush or bleed", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Common peroneal palsy versus L5 radiculopathy",
        columns: ["Feature", "Common peroneal palsy", "L5 radiculopathy"],
        rows: [
          ["Cause", "Leg crossing, squatting, weight loss, cast", "Lumbar disc, canal stenosis"],
          ["Pain", "Usually painless", "Back and leg pain"],
          ["Inversion", "Normal", "Weak"],
          ["Hip abduction", "Normal", "Weak"],
          ["Sensory loss", "Dorsum foot, lateral leg, first web space", "L5 dermatome from buttock to big toe"],
          ["Ankle jerk", "Preserved", "Preserved"],
          ["Test", "NCS block at fibular head", "MRI lumbar spine, paraspinal EMG"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**CTS** is median nerve compression under the transverse carpal ligament at the wrist.",
            "It is the **commonest entrapment neuropathy**, about 90% of all entrapments.",
            "Prevalence is **3-5%** of adults; women three times more than men; peak 40-60 years.",
            "It is **bilateral in about half** of patients.",
            "Ulnar at the elbow is second commonest; **common peroneal** is commonest in the leg.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Most cases are **idiopathic**.",
            "Always look for **pregnancy, hypothyroidism, diabetes**, obesity and rheumatoid arthritis.",
            "Bilateral CTS in an older man may be **ATTR amyloidosis**, years before heart failure.",
            "Dialysis patients get CTS from **beta-2 microglobulin amyloid**.",
            "Peroneal palsy follows **leg crossing, squatting, rapid weight loss** and tight casts.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Raised tunnel pressure causes **ischaemia and demyelination**, later axonal loss.",
            "Symptoms are worse at night because the **wrist flexes during sleep**.",
            "The **palmar cutaneous branch** arises above the tunnel, so thenar skin sensation is spared.",
            "The motor branch supplies the **LOAF** muscles; abductor pollicis brevis wastes first.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Night tingling** of the thumb, index, middle and radial half of the ring finger.",
            "The patient shakes the hand on waking: the **flick sign**.",
            "Pain may spread up to the forearm or shoulder.",
            "Late: **clumsiness**, dropping objects, thenar wasting.",
            "Ulnar lesion: little finger tingling, weak pinch, **Froment and Wartenberg signs**.",
            "Peroneal lesion: painless **foot drop**, weak eversion, normal inversion.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Phalen**: wrist flexion for 60 seconds reproduces symptoms.",
            "**Durkan** compression for 30 seconds is the most sensitive provocative test.",
            "**Tinel** at the wrist is specific but insensitive.",
            "Test thumb abduction and look at the lateral thenar eminence.",
            "Check neck, reflexes and **palpate nerves for thickening** (leprosy).",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; CTS-6 score of 12 or more is high probability.",
            "Screen causes: **HbA1c, TSH**, pregnancy test, creatinine.",
            "**NCS**: median distal motor latency over about 4.4 ms confirms and grades.",
            "**Ultrasound**: median nerve area 10 mm² or more at the tunnel inlet.",
            "Ulnar: slowing over **10 m/s across the elbow**; peroneal: block at fibular head.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Advise avoiding sustained wrist flexion and forceful gripping.",
            "**Neutral night splint** for 6-8 weeks.",
            "**Steroid injection**: methylprednisolone acetate 40 mg gives relief up to 3 months.",
            "Oral prednisolone 20 mg for 2 weeks then 10 mg for 2 weeks is a weaker option.",
            "**NSAIDs, vitamin B6, diuretics and gabapentin do not work.**",
            "Treat the cause: levothyroxine, glucose control, weight loss.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Carpal tunnel release** for wasting, constant numbness, severe NCS or failed conservative care.",
            "**Open and endoscopic release** give equal long-term results.",
            "**Acute CTS** after fracture or bleed needs emergency release.",
            "Ulnar: elbow pad, night splint, then **simple in-situ decompression**.",
            "Peroneal: **ankle-foot orthosis**; explore if no recovery by 3-4 months.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Untreated severe CTS leaves **permanent thenar wasting**.",
            "Surgery: pillar pain, scar tenderness, incomplete release, CRPS.",
            "Red flag: **hyperreflexia or Hoffmann sign** means cervical myelopathy.",
            "Red flag: several nerves in sequence means **mononeuritis multiplex**.",
            "Red flag: thickened tender nerve means **leprosy neuritis**; start steroids and refer.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AAOS 2024**: CTS-6 or NCS for diagnosis; no routine MRI.",
            "AAOS 2024: no routine splint or antibiotics after release.",
            "**ESC 2023 and ACC 2023**: bilateral CTS should prompt screening for ATTR amyloid.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and treatments",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Night wrist splint", "Neutral position, at night", "6-8 weeks", "Little use once wasting present"],
            ["Methylprednisolone acetate", "40 mg local injection", "Single; one repeat at most", "Skin atrophy, tendon rupture, nerve injection, high sugar"],
            ["Triamcinolone acetonide", "10-40 mg local injection", "Single", "Fat atrophy, depigmentation"],
            ["Prednisolone", "20 mg then 10 mg orally once daily", "2 weeks each", "Short-lived benefit; hyperglycaemia"],
            ["Levothyroxine", "1.6 mcg/kg/day orally; 12.5-25 mcg in elderly", "Lifelong; TSH every 6-8 weeks", "AF, angina if over-replaced"],
            ["Ankle-foot orthosis", "Worn in shoe", "Until dorsiflexion recovers", "Skin breakdown in numb feet"],
          ],
        },
        {
          heading: "Entrapment neuropathies compared",
          columns: ["Nerve and site", "Weakness", "Sensory loss", "Key sign"],
          rows: [
            ["Median at wrist", "Thumb abduction, opposition", "Thumb to radial ring; thenar spared", "Phalen, Tinel, flick sign"],
            ["Ulnar at elbow", "Interossei, adductor pollicis", "Little, ulnar ring, dorsal ulnar hand", "Froment, Wartenberg"],
            ["Ulnar at wrist", "Intrinsics, marked claw", "Palmar ulnar fingers; dorsum spared", "Ulnar paradox"],
            ["Radial at spiral groove", "Wrist and finger extensors", "Dorsal first web space", "Wrist drop"],
            ["Common peroneal", "Dorsiflexion, eversion", "Dorsum foot, lateral leg", "Foot drop, inversion normal"],
            ["Lateral femoral cutaneous", "None", "Anterolateral thigh", "Meralgia paraesthetica"],
          ],
        },
        {
          heading: "Bland NCS grading of CTS",
          columns: ["Grade", "Finding", "Action"],
          rows: [
            ["0-1", "Normal or abnormal only on comparative tests", "Conservative"],
            ["2", "Slow sensory conduction, normal motor latency", "Splint or injection"],
            ["3", "Motor latency prolonged, sensory present", "Injection or surgery"],
            ["4", "Sensory potential absent", "Surgery"],
            ["5-6", "Motor latency over 6.5 ms or unrecordable", "Surgery; slower recovery"],
          ],
        },
      ],
      remember: [
        "**MEDIAN TRAPS**: Myxoedema, Edema of pregnancy, Diabetes, Idiopathic, Acromegaly, Neoplasm, Trauma, Rheumatoid, Amyloid, Pregnancy, Sarcoid/gout.",
        "**LOAF**: Lumbricals 1-2, Opponens, Abductor pollicis brevis, Flexor pollicis brevis.",
        "Thenar sensation spared in CTS: palmar cutaneous branch runs above the tunnel.",
        "**Peroneal palsy: inversion normal; L5: inversion weak.**",
        "Ulnar paradox: wrist lesions claw more than elbow lesions.",
        "Bilateral CTS in an older man: think **ATTR amyloid**.",
        "In India, a thickened nerve is **leprosy** until proved otherwise.",
      ],
    },
  },
  "neurology-chronic-subdural-haematoma": {
    checked: "2026-10",
    updated: [
      "EMBOLISE, MAGIC-MT and STEM trials 2024: adjunctive middle meningeal artery embolisation reduces recurrence or progression.",
      "NICE NG232 Head injury 2023: CT head within 8 hours for adults on anticoagulants after head injury.",
      "AHA/ASA ICH guideline 2022: 4F-PCC over FFP, idarucizumab, andexanet or PCC for factor Xa inhibitors; no routine platelets for antiplatelets.",
      "Dex-CSDH 2020: dexamethasone not recommended.",
    ],
    master: {
      heading: "Master revision table - chronic subdural haematoma",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Encapsulated liquefied blood **between dura and arachnoid, over 3 weeks old**; acute under 3 days, subacute 3 days-3 weeks"],
        ["Epidemiology", "About **50-60 per 100,000/yr over 65**; mean age 75 (younger in India), men 2-3:1, **bilateral 15-25%**; trauma recalled in only 50-75%"],
        ["Risk factors", "**Age with atrophy, alcohol, anticoagulants/antiplatelets**, falls, epilepsy, coagulopathy, dialysis, **VP shunt or intracranial hypotension**, arachnoid cyst"],
        ["Pathogenesis", "Torn **bridging veins**; inflammatory **neomembrane** with VEGF-driven leaky capillaries; repeated microbleeds and hyperfibrinolysis enlarge it"],
        ["Clinical features", "**Great mimic**: headache, **fluctuating confusion**, falls, gait change, mild hemiparesis, dysphasia, seizures; **no lucid interval**"],
        ["Grading", "**Markwalder 0-4** (normal to coma); **Nakaguchi**: separated type recurs most"],
        ["CT", "**Hypodense crescent crossing sutures, not midline**; isodense at 1-3 weeks (effaced sulci, buckled grey-white junction); mixed = acute-on-chronic"],
        ["Bloods", "CBC, platelets, **PT/INR, aPTT**, LFT, renal, **sodium**, glucose; DOAC name and last dose"],
        ["Reversal", "Warfarin: **vitamin K 10 mg IV + 4F-PCC 25-50 IU/kg**; dabigatran: **idarucizumab 5 g**; Xa inhibitors: andexanet or **PCC 50 IU/kg**"],
        ["Conservative", "Small, asymptomatic: stop antiplatelets, **repeat CT 2-4 weeks**; **no dexamethasone** (Dex-CSDH 2020)"],
        ["Surgery", "Symptomatic, **over about 10 mm or shift over 5 mm**: **burr-hole drainage + subdural drain 24-48 h** (recurrence 24% to 9%); twist-drill if frail; craniotomy if recurrent"],
        ["MMA embolisation", "**Adjunct** reducing recurrence: EMBOLISE **4.1% vs 11.3%** (2024)"],
        ["Complications", "**Recurrence 10-20%**, tension pneumocephalus (**Mount Fuji sign**), seizures, empyema, pneumonia, VTE"],
        ["Family physician", "CT for elderly confusion after falls; **CT within 8 h on anticoagulants (NICE NG232 2023)**; same-day referral; falls prevention under NPHCE"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected chronic subdural haematoma - OPD to theatre",
        steps: [
          { label: "Elderly with subacute confusion, falls or weakness", detail: "Ask about falls, alcohol, anticoagulants and antiplatelets", tone: "decision" },
          { label: "Chart GCS and pupils", detail: "Falling GCS or unequal pupils = emergency transfer", tone: "warn" },
          { label: "Non-contrast CT head", detail: "Hypodense crescent; isodense at 1-3 weeks - look for effaced sulci" },
          { label: "Bloods and reversal", detail: "INR, platelets, sodium; vitamin K 10 mg IV + 4F-PCC; idarucizumab for dabigatran", tone: "warn" },
          { label: "Same-day neurosurgical referral", detail: "Send CT images, drug list and last dose time" },
          { label: "Treat by size and symptoms", detail: "Small, asymptomatic: repeat CT 2-4 weeks; symptomatic: burr-hole + drain", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "CSDH management ladder",
        steps: [
          { label: "Observation with repeat CT", detail: "Small, Markwalder 0-1, no shift; stop antiplatelets" },
          { label: "Reverse anticoagulation", detail: "Vitamin K + 4F-PCC 25-50 IU/kg; PCC 50 IU/kg or andexanet for Xa inhibitors" },
          { label: "Twist-drill craniostomy", detail: "Bedside, frail patient, liquefied collection" },
          { label: "Burr-hole drainage + subdural drain", detail: "Drain 24-48 h; recurrence 24% to 9%", tone: "good" },
          { label: "Adjunct MMA embolisation", detail: "Reduces recurrence (EMBOLISE 2024)" },
          { label: "Craniotomy", detail: "Recurrent, solid or multi-membraned collections", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Extradural versus chronic subdural haematoma",
        columns: ["Feature", "Extradural (EDH)", "Chronic subdural (CSDH)"],
        rows: [
          ["Space", "Skull and dura", "Dura and arachnoid"],
          ["Source", "Middle meningeal artery", "Bridging veins"],
          ["Patient", "Young, major trauma, fracture", "Elderly, alcohol, anticoagulants, trivial trauma"],
          ["Tempo", "Lucid interval, decline over hours", "Insidious, fluctuating over weeks"],
          ["CT shape", "Biconvex, limited by sutures", "Crescent, crosses sutures, not midline"],
          ["CT density", "Hyperdense", "Hypodense (isodense at 1-3 weeks)"],
          ["Surgery", "Emergency craniotomy", "Burr-hole drainage with drain"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**CSDH** is liquefied blood between dura and arachnoid, more than **3 weeks** old.",
            "Acute is under 3 days; subacute is 3 days to 3 weeks.",
            "Incidence is about **50-60 per 100,000 a year** over 65; men outnumber women.",
            "It is **bilateral** in 15-25% of patients.",
            "A head injury is recalled in only **50-75%**; it is often trivial.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Old age**: atrophy stretches bridging veins.",
            "**Alcohol**: atrophy, falls, low platelets and liver coagulopathy.",
            "**Anticoagulants and antiplatelets** raise both incidence and recurrence.",
            "Low CSF pressure: **VP shunt**, intracranial hypotension, after lumbar puncture.",
            "Dialysis, epilepsy and arachnoid cysts also predispose.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Torn **bridging veins** cause a small first bleed.",
            "Inflammation forms a **neomembrane** with leaky new capillaries.",
            "Repeated microbleeds and **hyperfibrinolysis** make the collection grow.",
            "Atrophy gives room, so symptoms come on **slowly over weeks**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "It is the **great mimic** of dementia and stroke.",
            "Headache, **fluctuating confusion**, falls and unsteady gait.",
            "Mild hemiparesis, speech difficulty, drowsiness, sometimes seizures.",
            "There is **no lucid interval**; that belongs to extradural haematoma.",
            "**Markwalder grade 0-4** describes severity, from normal to coma.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Non-contrast CT**: hypodense crescent crossing sutures but not the midline.",
            "At 1-3 weeks it is **isodense**; look for effaced sulci and midline shift.",
            "Bilateral isodense collections may show no shift; use **MRI** if in doubt.",
            "Bloods: platelets, **INR**, aPTT, liver and kidney tests, sodium.",
            "Note the **anticoagulant name and last dose** time.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Small and symptom-free**: stop antiplatelets and repeat CT in 2-4 weeks.",
            "Warfarin: **vitamin K 10 mg IV plus 4-factor PCC**.",
            "Dabigatran: **idarucizumab 5 g IV**.",
            "Factor Xa inhibitors: andexanet or **PCC 50 IU/kg**.",
            "**No dexamethasone**: it worsened outcomes in Dex-CSDH.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Chart **GCS and pupils** 1-2 hourly.",
            "**Burr-hole drainage** is the standard operation for symptomatic CSDH.",
            "A **subdural drain** for 24-48 hours cuts recurrence from 24% to 9%.",
            "Twist-drill for frail patients; craniotomy for recurrent or solid collections.",
            "**MMA embolisation** added to surgery reduces recurrence.",
            "Mobilise early; no routine seizure prophylaxis.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Recurrence** in 10-20%, mostly within 3 months.",
            "**Mount Fuji sign** on CT means tension pneumocephalus.",
            "Red flag: **falling GCS or unequal pupils** means herniation.",
            "Red flag: head injury on anticoagulants needs **CT within 8 hours**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer every confirmed CSDH to **neurosurgery the same day**.",
            "Review at 6-12 weeks: cognition, gait and falls.",
            "Plan when to **restart antithrombotics** with neurosurgeon and cardiologist.",
            "Prevent falls under **NPHCE** and counsel on alcohol.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**EMBOLISE, MAGIC-MT, STEM 2024**: MMA embolisation reduces recurrence.",
            "**NICE NG232 2023**: CT within 8 hours for head injury on anticoagulants.",
            "**AHA/ASA 2022**: prefer 4F-PCC over FFP for warfarin reversal.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in CSDH",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Vitamin K", "10 mg IV slowly", "Single; recheck INR", "Slow onset; give with PCC"],
            ["4-factor PCC", "25-50 IU/kg IV by INR; 50 IU/kg for Xa inhibitors", "Single dose", "Thrombosis"],
            ["Idarucizumab", "5 g IV", "Single dose", "Dabigatran only"],
            ["Andexanet alfa", "IV bolus then 2-hour infusion", "Single course", "Thrombosis; scarce in India"],
            ["Fresh frozen plasma", "10-15 mL/kg IV", "Only if no PCC", "Fluid overload, TRALI"],
            ["Levetiracetam", "500 mg twice daily IV or oral", "If seizures occur", "Irritability; reduce in CKD"],
          ],
        },
        {
          heading: "Markwalder grading",
          columns: ["Grade", "Description", "Action"],
          rows: [
            ["0", "Neurologically normal", "Observe if small"],
            ["1", "Alert, headache or mild deficit", "Surgery if large or progressing"],
            ["2", "Drowsy or disoriented, hemiparesis", "Surgery"],
            ["3", "Stuporous, localises pain, hemiplegia", "Urgent surgery"],
            ["4", "Comatose, posturing or no response", "Emergency surgery; poor outlook"],
          ],
        },
        {
          heading: "Subacute confusion in the elderly - differentials",
          columns: ["Condition", "Tempo", "Clue", "Test"],
          rows: [
            ["Chronic subdural", "Weeks, fluctuating", "Fall, alcohol, anticoagulant", "CT head"],
            ["Stroke", "Sudden", "Deficit maximal at onset", "CT/MRI"],
            ["Delirium", "Hours to days", "Inattention, infection, low sodium", "Sodium, urine, cultures"],
            ["Dementia", "Months to years", "Gradual, no focal signs", "Cognitive tests, MRI"],
            ["Normal pressure hydrocephalus", "Months", "Gait, incontinence, dementia", "CT: large ventricles"],
          ],
        },
      ],
      remember: [
        "**Crescent crosses sutures = subdural; lens respects sutures = extradural.**",
        "Chronic means **over 3 weeks**.",
        "Elderly + confusion + fall = **CT before a dementia label**.",
        "Isodense at **1-3 weeks**: look for effaced sulci.",
        "**Drain after burr holes** halves recurrence.",
        "Dexamethasone out (2020); **MMA embolisation** in as an adjunct (2024).",
        "Warfarin bleed: **vitamin K plus PCC**, not FFP alone.",
        "Mount Fuji sign = tension pneumocephalus.",
      ],
    },
  },
};

export default revision;
