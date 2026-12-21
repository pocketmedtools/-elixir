import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-gangrene-amputation": {
    checked: "2026-10",
    updated: [
      "ESC 2024 PAAD guideline: clopidogrel preferred over aspirin in symptomatic PAD; rivaroxaban 2.5 mg twice daily plus aspirin for high risk; LDL under 55 mg/dL",
      "ACC/AHA multisociety PAD guideline 2024: CLTI terminology, toe pressure and TBI when ABI non-compressible, SGLT2i/GLP-1 RA in diabetes with PAD",
      "IWGDF 2023: ABI plus toe pressure and Doppler waveforms; image and revascularise when toe pressure under 30 mmHg",
      "IWGDF/IDSA 2023 diabetic foot infection guideline: tissue cultures, 1-2 week soft-tissue courses",
      "STRIDE trial 2025: semaglutide improved walking distance in type 2 diabetes with PAD",
    ],
    master: {
      heading: "Gangrene and amputation care - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Macroscopic tissue death in continuity with living tissue, with putrefaction; dry, wet and gas types"],
        ["Epidemiology", "PAD over 110 million worldwide; diabetes leading cause of non-traumatic amputation; ICMR-INDIAB 2023 diabetes 11.4%; Buerger's common in Indian young male smokers"],
        ["Causes", "Ischaemic (PAD, diabetes, embolism, Buerger's, Raynaud's, ergot), infective, physical (frostbite, burns, crush), venous, envenomation"],
        ["Pathogenesis", "Slow occlusion gives mummification and line of demarcation; sudden occlusion or infection gives putrefaction, spread and toxaemia"],
        ["Classification", "Fontaine I-IV, Rutherford 0-6, WIfI; Rutherford ALI I, IIa, IIb, III; Wagner 4-5 for diabetic gangrene"],
        ["Clinical features", "Claudication, rest pain, painless black toe in neuropathy; 6 Ps in acute ischaemia; foul swollen foot in wet gangrene"],
        ["Examination", "Pulses, Buerger's angle under 20 degrees, capillary refill, neuropathy, sepsis signs, joint contracture before level choice"],
        ["Investigations", "Glucose, counts, CRP, renal, lactate; ABI 0.90 or less PAD, over 1.40 calcified; toe pressure under 30 mmHg CLTI; duplex, CTA"],
        ["OPD treatment", "Keep dry gangrene dry; clopidogrel or aspirin, high-intensity statin, stop tobacco, sugar and BP control; urgent vascular referral"],
        ["Emergency", "Wet gangrene: fluids, IV piperacillin-tazobactam with or without vancomycin, debridement or guillotine amputation, definitive in 3-7 days"],
        ["Amputation principles", "Most distal healing level; save the knee; below-knee long posterior flap, tibia 12-15 cm below joint line"],
        ["Stump care", "Knee straight, no pillow; prone lying for above-knee; figure-of-eight bandage or shrinker; sutures out 2-3 weeks; prosthesis 6-12 weeks"],
        ["Complications", "Flap necrosis, infection, contracture, neuroma, phantom pain 60-80%, re-amputation, contralateral limb loss, high mortality"],
        ["Prevention", "NP-NCD screening, NTCP quitting, annual diabetic foot check, multidisciplinary foot team, PM-JAY packages, ADIP prostheses"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to a gangrenous foot",
        steps: [
          { label: "Gangrenous toe or foot", detail: "Ask onset, smoking, diabetes, AF, claudication, rest pain" },
          { label: "Sepsis or wet gangrene?", detail: "Fever, swelling, foul smell, crepitus, BP under 100 systolic", tone: "decision" },
          { label: "Yes: emergency admission", detail: "Fluids, cultures, IV antibiotics within 1 hour, debridement or guillotine amputation", tone: "warn" },
          { label: "No: dry gangrene - keep dry", detail: "Dry dressing, analgesia, antiplatelet, statin, stop tobacco" },
          { label: "Perfusion tests", detail: "ABI, toe pressure (under 30 mmHg CLTI), duplex", tone: "decision" },
          { label: "Vascular team decision", detail: "Revascularise if possible, then minor amputation at a healthy level", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Amputation level ladder - go as distal as will heal",
        steps: [
          { label: "Toe or ray amputation", detail: "Localised toe gangrene, perfused forefoot", tone: "good" },
          { label: "Transmetatarsal amputation", detail: "Several toes lost, good plantar skin" },
          { label: "Syme's ankle disarticulation", detail: "Forefoot loss with a healthy heel pad" },
          { label: "Below-knee (transtibial)", detail: "Commonest major level; energy cost 20-40% more", tone: "decision" },
          { label: "Knee disarticulation", detail: "Non-walkers, children" },
          { label: "Above-knee (transfemoral)", detail: "Energy cost 60-100% more; prone lying", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Dry versus wet gangrene",
        columns: ["Feature", "Dry", "Wet"],
        rows: [
          ["Cause", "Slow arterial occlusion", "Sudden block or infection"],
          ["Look", "Black, dry, mummified", "Swollen, moist, foul"],
          ["Line of demarcation", "Clear", "Absent"],
          ["Toxaemia", "Absent", "Present"],
          ["Treatment", "Keep dry, elective amputation", "Emergency debridement or amputation"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Gangrene** is death of a visible part of tissue, still attached to living tissue, with putrefaction.",
            "**Dry gangrene** follows slow arterial block; the part mummifies behind a clear line.",
            "**Wet gangrene** is infected, foul and spreading, with no line; it is an emergency.",
            "**Diabetes** is the leading cause of non-traumatic amputation; most follow a foot ulcer.",
            "ICMR-INDIAB 2023 found diabetes in **11.4%** of Indian adults.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Atherosclerotic PAD**: smoking, diabetes, hypertension, lipids, CKD and age.",
            "**Embolism** from atrial fibrillation or a recent MI causes sudden gangrene.",
            "**Buerger's disease** affects young male smokers; bidi use is common in India.",
            "**Infection**: diabetic foot, necrotising fasciitis, gas gangrene, purpura fulminans.",
            "**Physical**: frostbite, burns, crush, tight plaster and compartment syndrome.",
            "**Drugs**: ergot, vasopressors, intra-arterial injection; viper bite causes local necrosis.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Muscle tolerates only about **4-6 hours** of complete ischaemia.",
            "Slow block lets fluid evaporate; the part turns **black and dry** from iron sulphide.",
            "A band of granulation tissue forms the **line of demarcation** and may auto-amputate.",
            "In wet gangrene bacteria multiply in moist dead tissue and release **toxins and gas**.",
            "Calcified tibial arteries give a falsely high **ABI over 1.40** in diabetes and CKD.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Fontaine**: I none, IIa over 200 m, IIb under 200 m, III rest pain, IV tissue loss.",
            "**Rutherford 4-6** are CLTI: rest pain, minor tissue loss, major tissue loss.",
            "**WIfI** grades wound, ischaemia and foot infection 0-3 to predict amputation risk.",
            "**Acute ischaemia**: I viable, IIa marginal, IIb immediately threatened, III irreversible.",
            "**Minor amputation** is at or below the ankle; **major** is above the ankle.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Rest pain** at night is relieved by hanging the leg over the bed.",
            "Neuropathic diabetics may present with a **painless black toe** or foul smell.",
            "**6 Ps** of acute ischaemia: pain, pallor, pulselessness, paraesthesia, paralysis, cold.",
            "**Buerger's angle** under 20 degrees and slow capillary refill mean severe ischaemia.",
            "Check **knee and hip contracture** before choosing a below-knee level.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Glucose, HbA1c, counts, CRP, renal function, lactate and ECG for AF.",
            "**ABI 0.90 or less** means PAD; over 1.40 means calcified arteries.",
            "**Toe pressure under 30 mmHg** or TcPO2 under 30 mmHg predicts poor healing.",
            "**Duplex** first, then CT angiography to plan revascularisation.",
            "Send **deep tissue**, not a swab, for culture; X-ray for gas and osteomyelitis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Keep dry gangrene dry**: dry gauze, separate toes, no soaking or hot fomentation.",
            "**Clopidogrel 75 mg** or aspirin 75-150 mg daily, plus a high-intensity statin.",
            "**Stop all tobacco**; it is the only treatment that halts Buerger's disease.",
            "Refer every CLTI patient to a **vascular team** for possible revascularisation.",
            "Treat rest pain with paracetamol, tramadol, and pregabalin for neuropathic burning.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Wet gangrene**: fluids, cultures, IV antibiotics within one hour, insulin, theatre.",
            "**Piperacillin-tazobactam 4.5 g IV** 6-8 hourly; add vancomycin if MRSA is likely.",
            "**Guillotine amputation** drains sepsis; definitive below-knee amputation follows in 3-7 days.",
            "**Acute ischaemia**: heparin 5000 IU IV bolus and urgent embolectomy.",
            "**Save the knee**: below-knee walking costs 20-40% more energy, above-knee 60-100%.",
          ],
        },
        {
          title: "Stump care and follow-up",
          points: [
            "**No pillow under the knee**; keep the below-knee stump straight.",
            "After above-knee amputation, **lie prone** 20-30 minutes, 2-3 times a day.",
            "**Figure-of-eight bandage**, tighter distally, or a shrinker sock; never circular.",
            "Sutures out at **2-3 weeks**; prosthesis usually at **6-12 weeks**.",
            "**Phantom pain** in 60-80%: pregabalin, amitriptyline, mirror therapy.",
            "Inspect the **other foot** every visit; issue a disability certificate for ADIP prosthesis.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESC 2024** prefers clopidogrel over aspirin in symptomatic PAD.",
            "**ACC/AHA 2024** adds toe pressure when ABI is non-compressible and SGLT2i or GLP-1 RA.",
            "**IWGDF 2023**: no single bedside test excludes PAD in diabetes.",
            "**STRIDE 2025**: semaglutide improved walking distance in diabetic PAD.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in gangrene and stump care",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Clopidogrel", "75 mg orally once daily", "Lifelong", "Bleeding"],
            ["Aspirin", "75-150 mg orally once daily", "Lifelong", "GI bleeding, dyspepsia"],
            ["Rivaroxaban", "2.5 mg orally twice daily with aspirin", "Long term after revascularisation", "Bleeding; avoid in severe CKD"],
            ["Atorvastatin", "40-80 mg orally at night", "Lifelong, LDL under 55 mg/dL", "Myalgia, raised liver enzymes"],
            ["Piperacillin-tazobactam", "4.5 g IV every 6-8 hours", "Until source control and culture", "Allergy, diarrhoea, C. difficile"],
            ["Heparin (UFH)", "5000 IU IV bolus then infusion", "Until embolectomy; aPTT 1.5-2.5 times", "Bleeding, HIT"],
            ["Pregabalin", "75 mg orally twice daily, titrate", "Weeks to months for phantom pain", "Drowsiness, dizziness; reduce in CKD"],
          ],
        },
        {
          heading: "Dry versus wet gangrene",
          columns: ["Feature", "Dry", "Wet"],
          rows: [
            ["Cause", "Slow arterial occlusion", "Sudden block, venous block or infection"],
            ["Appearance", "Black, dry, shrunken", "Swollen, moist, blistered, foul"],
            ["Line of demarcation", "Clear", "Absent"],
            ["Spread and toxaemia", "Slow, none", "Rapid, sepsis"],
            ["Management", "Keep dry, vascular work-up, elective amputation", "Antibiotics, urgent debridement or guillotine amputation"],
          ],
        },
        {
          heading: "Perfusion cut-offs",
          columns: ["Test", "Normal", "Abnormal"],
          rows: [
            ["ABI", "1.00-1.40", "0.90 or less; over 1.40 non-compressible"],
            ["Toe-brachial index", "0.70 or more", "Under 0.70"],
            ["Toe pressure", "Over 60 mmHg", "Under 30 mmHg"],
            ["TcPO2", "Over 40 mmHg", "Under 30 mmHg"],
          ],
        },
      ],
      remember: [
        "Dry - keep it dry; wet - cut it out now.",
        "The line of demarcation shows the dead edge, not the level of amputation.",
        "Save the knee: below-knee 20-40% extra energy, above-knee 60-100%.",
        "ABI over 1.40 in a diabetic is a calcified artery, not a good one.",
        "No pillow under the stump; prone lying after above-knee amputation.",
        "Figure-of-eight, tighter distally, never circular.",
        "Septic foot: guillotine first, definitive amputation in 3-7 days.",
        "Buerger's: young smoker, distal gangrene, corkscrew collaterals - quit or lose the limb.",
      ],
    },
  },
};

export default revision;
