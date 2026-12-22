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
  "surgery-office-burns-dressing": {
    checked: "2026-10",
    updated: [
      "ABA Guidelines for Burn Patient Referral 2022: tiered immediate-consultation versus consultation-recommended criteria, tele-consultation",
      "ABA Clinical Practice Guideline on Burn Shock Resuscitation 2024: start near 2 mL/kg/%TBSA, titrate to urine output, consider albumin",
      "WHO Burns Fact Sheet 2023: cool running water first aid, safer cooking and clean fuel",
      "Cochrane evidence reflected: moist silver, hydrocolloid or foam dressings preferred over SSD for superficial partial-thickness burns",
      "FDA 2022 (adults) and 2024 (children): bromelain-based enzymatic debridement for deep burns in burns units",
    ],
    master: {
      heading: "Burn wound care and dressings in the office - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Tissue injury from heat, electricity, chemicals, friction or radiation; scald commonest in children, flame in adults"],
        ["Epidemiology", "WHO about 180,000 deaths a year; India about 6-7 million burns, 1.4 lakh deaths a year (NPPMBI); women and children most affected"],
        ["Pathophysiology", "Jackson's zones of coagulation, stasis, hyperaemia; burn conversion over 48-72 hours; moist healing faster"],
        ["Depth", "Superficial, superficial partial (blisters, heals 7-14 days), deep partial (over 3 weeks, graft), full thickness (painless, leathery)"],
        ["Extent", "Rule of nines in adults, Lund and Browder in children, palm with fingers 1%; exclude erythema"],
        ["Minor burn", "Under 10% TBSA adult, under 5% child or elderly, no special area, no electrical, chemical or inhalation injury"],
        ["First aid", "Stop burning, remove rings, cool running water 20 minutes up to 3 hours, no ice or home remedies, keep warm"],
        ["Office care", "Analgesia, clean, leave small blisters, deroof large or tense, tetanus, no prophylactic antibiotics"],
        ["Dressings", "Superficial: moisturiser; partial: paraffin gauze, hydrocolloid, foam or silver dressing; SSD for deep or contaminated; face open method"],
        ["SSD", "1% cream 2-3 mm once or twice daily; pseudo-eschar, transient leucopenia; avoid sulfa allergy, late pregnancy, neonates; caution G6PD"],
        ["Emergency", "ATLS; RL 2-4 mL/kg/%TBSA, half in 8 hours; urine 0.5 mL/kg/h adult, 1 mL/kg/h child; escharotomy"],
        ["Complications", "Infection, conversion, toxic shock in children, hypertrophic scar, contracture, pigment change, Marjolin's ulcer"],
        ["Follow-up", "Review 24-48 hours, then every 2-3 days; refer if not healed by 10-14 days; sunscreen 12 months; pressure garments"],
        ["Prevention", "NPPMBI, waist-level cooking, LPG via PM Ujjwala, cotton clothing, geyser below 50 degrees C, cool-cover-call"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Office approach to a fresh burn",
        steps: [
          { label: "Stop burning and cool", detail: "Running water 20 minutes; remove rings; no ice", tone: "good" },
          { label: "Airway, mechanism and special areas", detail: "Inhalation, electrical, chemical, face, hands, perineum, joints", tone: "decision" },
          { label: "Any red flag: refer or admit", detail: "10% TBSA adult, 5% child, full thickness, circumferential, abuse", tone: "warn" },
          { label: "Estimate depth and TBSA", detail: "Pinprick, capillary refill; palm with fingers is 1%; exclude erythema" },
          { label: "Clean, blisters, analgesia, tetanus", detail: "Leave small blisters; paracetamol plus ibuprofen; Td with or without TIG" },
          { label: "Dressing by depth", detail: "Non-adherent, hydrocolloid, foam or silver; SSD if deep or contaminated" },
          { label: "Review at 24-48 hours", detail: "Re-assess depth; refer if not healed by 10-14 days", tone: "decision" },
        ],
      },
      {
        kind: "ladder",
        heading: "Dressing ladder by burn depth",
        steps: [
          { label: "Erythema only", detail: "Moisturiser or aloe vera; no dressing", tone: "good" },
          { label: "Superficial partial, clean", detail: "Paraffin gauze, hydrocolloid or foam; change every 2-3 days" },
          { label: "Partial, larger or exuding", detail: "Silver dressing left 3-7 days" },
          { label: "Deep or contaminated", detail: "SSD 1% once or twice daily; refer for assessment", tone: "decision" },
          { label: "Deep partial or full thickness", detail: "Burns unit: excision and grafting", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Topical silver agents compared",
        columns: ["Feature", "Silver sulfadiazine", "Mafenide", "Silver nitrate 0.5%"],
        rows: [
          ["Eschar penetration", "Poor", "Good", "Poor"],
          ["Pain", "Painless", "Painful", "Painless"],
          ["Key toxicity", "Transient leucopenia", "Metabolic acidosis", "Hyponatraemia"],
          ["Other", "Pseudo-eschar; avoid neonates", "Ear cartilage burns", "Black staining"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **burn** is injury from heat, electricity, chemicals, friction or radiation.",
            "**Scalds** are commonest in children; **flame burns** in adults.",
            "India has about **6-7 million burns** and 1.4 lakh deaths a year.",
            "Healing within **14 days** rarely scars; over **21 days** often forms hypertrophic scar.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Jackson's zones**: coagulation (dead), stasis (salvageable) and hyperaemia (recovers).",
            "The zone of stasis can die over **48-72 hours**; this is burn conversion.",
            "**Ice**, drying and infection deepen a burn; cool water saves tissue.",
            "Superficial burns heal from **hair follicles and sweat glands**.",
            "**Moist dressings** let epithelium migrate faster than under a dry scab.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Superficial**: red, no blisters, painful; heals in 3-7 days; not counted in TBSA.",
            "**Superficial partial**: blisters, moist, brisk refill; heals in 7-14 days.",
            "**Deep partial**: blotchy, sluggish refill, less sensation; over 3 weeks; needs graft.",
            "**Full thickness**: leathery, painless, no refill; heals only by grafting.",
            "**Rule of nines** for adults; **palm with fingers is 1%**; Lund and Browder for children.",
            "**Minor burn**: under 10% TBSA adult, under 5% child, no special area.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Record the **time, agent, contact duration** and first aid given.",
            "Smoke in a closed room, hoarseness or soot suggest **inhalation injury**.",
            "**Pinprick**: sharp means superficial; dull or absent means deep.",
            "**Glove-and-stocking scalds** with sharp margins suggest child abuse.",
            "Ask about **sulfonamide allergy**, G6PD deficiency, pregnancy and tetanus status.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Cool running water for 20 minutes**, useful up to 3 hours; never ice.",
            "No **ghee, toothpaste or turmeric**; cover with cling film or a clean cloth.",
            "**Paracetamol and ibuprofen** by weight for pain.",
            "Leave **small intact blisters**; deroof large, tense or ruptured ones.",
            "Give **tetanus toxoid**; add immunoglobulin if unimmunised.",
            "**No prophylactic oral antibiotics** for minor burns.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Superficial burns need only **moisturiser or aloe vera**.",
            "Superficial partial burns: **paraffin gauze, hydrocolloid or foam**, changed every 2-3 days.",
            "**Silver dressings** can stay 3-7 days and hurt less at changes.",
            "**SSD 1%**, 2-3 mm layer, once or twice daily for deep or contaminated burns.",
            "SSD slows superficial healing, forms **pseudo-eschar** and causes transient leucopenia.",
            "Face: **open method** with ointment; hands: elevate, safe position, early movement.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Follow **ATLS ABCDE**; give 100% oxygen if inhalation or CO poisoning is suspected.",
            "IV fluids over **20% TBSA adult** or 10-15% child: RL 2-4 mL/kg/%TBSA.",
            "Give **half in the first 8 hours** from the time of the burn.",
            "Target urine **0.5 mL/kg/hour** in adults and **1 mL/kg/hour** in children.",
            "**Escharotomy** for circumferential burns that compromise perfusion or breathing.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: refer at 5% TBSA, watch for toxic shock and abuse, avoid SSD under 2 months.",
            "**Elderly**: deeper burns; revised Baux score is age plus TBSA plus 17 for inhalation.",
            "**Diabetic neuropathy**: painless deep foot burns; refer early.",
            "**Pregnancy**: avoid SSD near term; protect maternal oxygenation and volume.",
            "**Chemical eye burn**: irrigate at least 30 minutes until pH is neutral.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Infection**: spreading redness, pus, smell, fever; treat with cephalexin for 5-7 days.",
            "**Toxic shock syndrome**: fever, rash, diarrhoea and shock on days 2-4 in children.",
            "**Hypertrophic scar**: pressure garments about 25 mmHg for 6-12 months.",
            "**Contractures** across joints; splint in anti-deformity positions.",
            "**Marjolin's ulcer** is squamous cancer in an old burn scar.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **24-48 hours** to re-assess depth.",
            "Refer any burn **not healed by 10-14 days**.",
            "Same-day referral for special areas, electrical, chemical, inhalation and suspected abuse.",
            "After healing: moisturiser, massage and **sunscreen for 12 months**.",
            "**ABA 2022** tiers referral and supports tele-consultation with photographs.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and dressings for office burns",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Silver sulfadiazine 1% cream", "2-3 mm layer topically once or twice daily", "Until healed or grafted", "Pseudo-eschar, leucopenia; avoid sulfa allergy, late pregnancy, neonates"],
            ["Silver dressing", "Sheet applied to wound", "Changed every 3-7 days", "Staining, cost"],
            ["Paraffin gauze", "Single layer under gauze", "Changed every 2-3 days", "May stick when dry"],
            ["Paracetamol", "15 mg/kg orally 6 hourly (adult 1 g)", "While painful", "Liver toxicity in overdose"],
            ["Ibuprofen", "10 mg/kg orally 8 hourly (adult 400 mg)", "3-5 days", "Gastritis, AKI if dehydrated"],
            ["Cephalexin", "500 mg orally 6 hourly", "5-7 days, infection only", "Allergy, diarrhoea"],
            ["Tetanus immunoglobulin", "250 IU IM", "Single dose with Td if unimmunised", "Local pain"],
          ],
        },
        {
          heading: "Burn depth",
          columns: ["Depth", "Look", "Refill and pain", "Heals"],
          rows: [
            ["Superficial", "Red, no blisters", "Brisk, painful", "3-7 days"],
            ["Superficial partial", "Blisters, moist pink", "Brisk, very painful", "7-14 days"],
            ["Deep partial", "Blotchy red-white", "Sluggish, reduced", "Over 3 weeks, graft"],
            ["Full thickness", "Leathery white or black", "Absent, painless", "Graft only"],
          ],
        },
        {
          heading: "Office or refer",
          columns: ["Feature", "Office", "Refer"],
          rows: [
            ["TBSA adult", "Under 10%", "10% or more"],
            ["TBSA child or elderly", "Under 5%", "5% or more"],
            ["Site", "Trunk, limbs", "Face, hands, feet, genitalia, perineum, joints"],
            ["Mechanism", "Scald, flame, contact", "Electrical, chemical, inhalation"],
            ["Healing", "By 10-14 days", "Not healed by 2 weeks"],
          ],
        },
      ],
      remember: [
        "Cool the burn, warm the patient - 20 minutes of running water, never ice.",
        "Palm with fingers is 1%; never count erythema.",
        "Children: Lund and Browder, not the rule of nines.",
        "Pinprick sharp - superficial; dull - deep.",
        "Two-week rule: not healed by 10-14 days, refer.",
        "SSD - leucopenia; mafenide - acidosis; silver nitrate - hyponatraemia.",
        "Small scald, sick child on day 2-4: toxic shock syndrome.",
        "Cool, cover, call - first aid for the public.",
      ],
    },
  },
};

export default revision;
