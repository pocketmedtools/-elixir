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
};

export default revision;
