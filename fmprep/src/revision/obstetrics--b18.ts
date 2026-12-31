import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-normal-labour-delivery-conduct": {
    checked: "2026-12",
    updated: [
      "WHO, FIGO and ICM PPH guideline 2025: measure blood loss objectively and start the bundle early",
      "AHA/AAP Neonatal Resuscitation 2025: defer cord clamping at least 60 seconds in well term babies",
      "WHO 2025: no fundal pressure, no routine episiotomy, woman-led pushing, perineal techniques by preference",
      "NFHS-6 (2023-24): 90.6% institutional births",
    ],
    master: {
      heading: "Conducting a normal delivery: the whole answer",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Spontaneous, low risk, single vertex baby at 37-42 weeks"],
        ["Second stage", "Full dilatation to birth; about 3 h first labour, 2 h later labour"],
        [
          "Mechanism",
          "Engagement, descent, flexion, internal rotation, extension, restitution, external rotation, expulsion",
        ],
        ["Prepare", "Six cleans, empty bladder, oxytocin drawn up, warmer and bag-mask ready"],
        ["Birth of head", "Keep flexed, support perineum, slow birth, no fundal pressure"],
        ["Shoulders", "Check cord, wait for external rotation, anterior then posterior"],
        ["Newborn", "Dry, assess, Golden Minute, skin-to-skin, clamp after 60 s or more"],
        ["AMTSL", "Exclude twin; oxytocin 10 IU IM in 1 min; traction with counter-traction if skilled"],
        ["Placenta", "Out in 30 min; check cotyledons, membranes, vessels"],
        ["Fourth stage", "Every 15 min for 1 h, then every 30 min for 1 h"],
        ["Act on bleeding", "300 mL with abnormal signs: massage, oxytocic, TXA 1 g, fluids, examine, escalate"],
        ["Avoid", "Methylergometrine in hypertension or heart disease; pulling on a soft uterus"],
        ["Record", "Times, Apgar, weight, drug, blood loss, tears; register birth in 21 days"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Conducting the birth, step by step",
        steps: [
          {
            label: "Confirm full dilatation",
            detail: "Vertex, FHR 110-160, bladder empty",
            tone: "decision",
          },
          {
            label: "Push with her own urge",
            detail: "Position of her choice; FHR every 5 min",
          },
          {
            label: "Control the head",
            detail: "Keep flexed, support perineum, ask her to pant",
          },
          {
            label: "Check for cord round the neck",
            detail: "Slip over or somersault",
          },
          {
            label: "Wait for external rotation",
            detail: "Anterior shoulder down, then posterior up",
          },
          {
            label: "Baby on mother's abdomen",
            detail: "Dry, assess breathing, note time",
          },
          {
            label: "Clamp cord after 60 seconds or more",
            detail: "Sooner only if resuscitation needs it",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Active third stage and rescue ladder",
        steps: [
          {
            label: "Palpate for a second twin",
            detail: "Before any uterotonic",
            tone: "warn",
          },
          {
            label: "Oxytocin 10 IU IM",
            detail: "Within 1 minute of birth",
            tone: "good",
          },
          {
            label: "Controlled cord traction",
            detail: "Contracted uterus, counter-traction, skilled hands",
          },
          {
            label: "Measure loss and feel tone",
            detail: "Calibrated drape; every 15 minutes",
          },
          {
            label: "Loss 300 mL with abnormal signs",
            detail: "Massage, oxytocin, TXA 1 g IV, fluids, examine",
            tone: "warn",
          },
          {
            label: "Placenta in at 30 minutes",
            detail: "Empty bladder, repeat oxytocin, manual removal",
            tone: "warn",
          },
          {
            label: "Escalate",
            detail: "Balloon tamponade, theatre, blood, transfer",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Active versus expectant third stage",
        columns: ["Feature", "Active", "Expectant"],
        rows: [
          ["Uterotonic", "Oxytocin 10 IU IM", "None"],
          ["Cord", "Clamp at 1-3 min", "After pulsation stops"],
          ["Placenta", "Controlled traction", "Gravity and effort"],
          ["Limit", "30 min", "60 min"],
          ["PPH risk", "Lower", "Higher"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Normal birth**: spontaneous, low risk, one vertex baby at 37-42 weeks.",
            "**Second stage** is full dilatation to birth of the baby.",
            "**Third stage** is birth of the baby to delivery of placenta and membranes.",
            "**Fourth stage** is the first 2 hours after the placenta.",
            "**NFHS-6**: 90.6% of Indian births are in institutions.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Flexion presents the **suboccipitobregmatic diameter, 9.5 cm**.",
            "Levator ani turns the occiput forward, giving **internal rotation**.",
            "The placenta shears off because the uterus shrinks and the placenta cannot.",
            "Crossed muscle fibres squeeze vessels shut: the **living ligature**.",
            "Deferred clamping gives the baby about **80-100 mL** of extra blood.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Atony risk: twins, polyhydramnios, big baby, long labour, previous PPH, infection.",
            "**Two-thirds of PPH has no risk factor**, so treat every woman.",
            "Shoulder dystocia risk: diabetes, big baby, obesity, previous dystocia.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Second stage signs: bulging perineum, gaping anus, visible head, urge to push.",
            "No cervix felt on vaginal examination **confirms** full dilatation.",
            "Separation signs: **gush, cord lengthening, globular uterus, suprapubic bulge**.",
            "**Turtle sign** means shoulder dystocia.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Let her choose her position and **push with her own urge**.",
            "Keep the head flexed, support the perineum and deliver it slowly.",
            "Wait for **external rotation**, then deliver anterior and posterior shoulders.",
            "Exclude a twin, then give **oxytocin 10 IU IM** within 1 minute.",
            "Clamp the cord after **60 seconds or more** in a well baby.",
            "Pull the cord only on a **contracted uterus** with counter-traction.",
            "Check placenta, membranes and genital tract.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Check tone, bleeding, pulse, BP and bladder every 15 minutes for 1 hour.",
            "Then check every 30 minutes for the second hour.",
            "**300 mL loss with abnormal signs**: start the PPH bundle at once.",
            "Bundle: massage, oxytocic, **tranexamic acid 1 g IV**, fluids, examine, escalate.",
            "Placenta still in at **30 minutes** needs manual removal under anaesthesia.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Hypertension or heart disease: **no methylergometrine**.",
            "Asthma: avoid **carboprost**.",
            "Rh-negative or HIV-positive mother: deferred clamping is still allowed.",
            "Home birth without injections: **misoprostol 600 microgram orally** after the baby is born.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Persistent abnormal fetal heart, or no descent after 1 hour of pushing.",
            "Retained placenta, uterine inversion, PPH or a severe tear.",
            "Baby not breathing after stimulation: **ventilate within the first minute**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2025**: calibrated measurement of blood loss for all vaginal births.",
            "**WHO 2025**: no routine episiotomy and no fundal pressure.",
            "**AHA/AAP 2025**: defer clamping at least 60 seconds in term babies.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs at birth",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oxytocin", "10 IU IM", "Once within 1 min", "No rapid IV bolus; keep at 2-8 C"],
            ["Carbetocin", "100 microgram IM or slow IV", "Once", "Heat-stable form available"],
            ["Misoprostol", "600 microgram orally", "Once", "Fever, shivering"],
            ["Methylergometrine", "0.2 mg IM", "Once", "Not in hypertension or heart disease"],
            [
              "Tranexamic acid",
              "1 g IV over 10 min",
              "Within 3 h; may repeat once",
              "Treatment only; avoid in active clot",
            ],
            ["Vitamin K (baby)", "1 mg IM", "Once", "0.5 mg in very low birth weight"],
          ],
        },
        {
          heading: "Why is she bleeding?",
          columns: ["Finding", "Cause", "Action"],
          rows: [
            ["Soft uterus", "Atony", "Massage, oxytocin, TXA"],
            ["Hard uterus", "Tear", "Inspect and repair"],
            ["Missing piece of placenta", "Retained tissue", "Evacuate"],
            ["No clotting", "Coagulopathy", "Blood products"],
            ["Fundus not felt, mass at vulva", "Inversion", "Replace at once"],
          ],
        },
        {
          heading: "Stages and limits",
          columns: ["Stage", "Limit", "Danger"],
          rows: [
            ["Second", "3 h first, 2 h later labour", "Hypoxia, dystocia"],
            ["Third", "30 min", "Retained placenta, PPH"],
            ["Fourth", "2 h watch", "Atony"],
          ],
        },
      ],
      remember: [
        "AMTSL = **Twin out, Oxytocin in, Traction with counter-traction, Tone check**.",
        "Four Ts of PPH: **Tone, Trauma, Tissue, Thrombin**.",
        "Hard uterus plus bleeding equals a tear.",
        "Traction on a soft uterus causes inversion.",
        "Head down for the anterior shoulder, up for the posterior.",
        "Clamp late, feed early, bathe tomorrow.",
        "Oxytocin is the step that saves lives; traction is optional.",
      ],
    },
  },
  "obstetrics-caesarean-aftercare": {
    checked: "2026-12",
    updated: [
      "NFHS-6 (2023-24): India's caesarean rate 27.2%, about 54% private and 17% public",
      "RCOG interim statement (September 2026): amends GTG 37a on VTE risk and LMWH dosing; full update due 2027",
      "NICE NG192 (2025 amendments): immediate-release opioids only, when an opioid is needed",
      "CSEP 2025: build to 120 minutes of activity a week after healing, with daily pelvic floor training",
    ],
    master: {
      heading: "Caesarean section and home care: the whole answer",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Birth of a viable baby through abdominal and uterine incisions"],
        ["Rates", "India 27.2%; private about 54%, public about 17% (NFHS-6)"],
        ["Absolute indications", "Major praevia, obstruction, transverse lie, classical scar"],
        ["Relative indications", "Fetal distress, failed induction, breech, severe pre-eclampsia"],
        ["Audit", "Robson ten groups; focus on 1, 2 and 5"],
        ["Urgency", "Category 1 in 30 min; 2 in 75 min; elective at 39 weeks"],
        ["Pain", "Paracetamol 1 g 6-8 hourly plus ibuprofen 400 mg 8-hourly"],
        ["Wound", "Shower, keep dry, no paste; sutures out day 5-7"],
        ["Clots", "Walk day 1; LMWH 10 days if risk; 6 weeks if high risk"],
        ["Activity", "Lift only baby for 6 weeks; drive at 4-6 weeks if painless stop"],
        ["Spacing", "Next conception after 18-24 months; PPIUCD at surgery"],
        ["Danger signs", "Bleeding, fever, pus, breathlessness, leg swelling, headache"],
        ["Late effects", "Niche, adhesions, scar endometriosis, accreta, rupture"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Home visit after caesarean",
        steps: [
          {
            label: "Read the discharge card",
            detail: "Indication, incision, blood loss, VTE plan",
          },
          {
            label: "Check vital signs",
            detail: "Temperature, pulse, BP, SpO2",
          },
          {
            label: "Any danger sign?",
            detail: "Bleeding, fever, chest or leg symptoms, headache",
            tone: "decision",
          },
          {
            label: "Yes: treat and transfer now",
            detail: "Do not wait for blood reports",
            tone: "warn",
          },
          {
            label: "No: check wound, uterus, calves, breasts",
            detail: "Firm ridge is normal",
          },
          {
            label: "Pain, diet, walking, LMWH, contraception",
            detail: "Give written advice",
          },
          {
            label: "Review at day 7-14 and week 6",
            detail: "Mood, BP, Hb, spacing",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Pain relief ladder while breastfeeding",
        steps: [
          {
            label: "Non-drug",
            detail: "Pillow support, side-roll, good feeding hold",
          },
          {
            label: "Paracetamol 1 g every 6-8 hours",
            detail: "Regular for 3-5 days",
            tone: "good",
          },
          {
            label: "Add ibuprofen 400 mg every 8 hours",
            detail: "Avoid in ulcer or kidney injury",
          },
          {
            label: "Short rescue opioid",
            detail: "Lowest dose; no codeine; watch the baby",
            tone: "warn",
          },
          {
            label: "Pain rising after day 3",
            detail: "Look for infection or haematoma",
            tone: "warn",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Fever or pain after caesarean",
        root: "What is the main site?",
        arms: [
          {
            label: "Uterus",
            steps: ["Day 2-7, tender, foul lochia", "Endometritis: admit for IV antibiotics"],
          },
          {
            label: "Wound",
            steps: ["Day 4-10, red, warm, pus", "Open if pus; cephalexin if cellulitis only"],
          },
          {
            label: "Chest or leg",
            tone: "warn",
            steps: ["Breathless or swollen leg", "CTPA or duplex scan the same day; LMWH"],
          },
          {
            label: "Breast or urine",
            steps: ["Mastitis or urinary infection", "Drain the breast; send a urine culture"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Caesarean** is birth of a viable baby through abdominal and uterine incisions.",
            "India's rate is **27.2%** (NFHS-6); it was 21.5% in NFHS-5.",
            "Private hospitals are at about **54%**, public at about **17%**.",
            "Above a population rate of about **10%**, deaths do not fall further.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Absolute: **major praevia, obstructed labour, transverse lie, classical scar**.",
            "Relative: fetal distress, failed induction, breech, severe pre-eclampsia.",
            "Not enough alone: previous caesarean, single cord loop, short stature, auspicious date.",
            "Rates rise from early admission, induction, fear, convenience and repeat operations.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Robson** has ten groups based on obstetric facts, not indication.",
            "Watch groups **1, 2 and 5**.",
            "**Category 1** means threat to life; audit at 30 minutes.",
            "Elective caesarean waits for **39 weeks**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about pain, fever, discharge, bleeding, breathing, legs, urine and mood.",
            "Pain that **rises after day 3** is not normal.",
            "Numbness above the scar is common and improves.",
            "Headache worse on sitting suggests **dural puncture**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Endometritis**: day 2-7, tender uterus, foul lochia.",
            "**Wound infection**: day 4-10, redness and pus.",
            "**Necrotising fasciitis**: pain out of proportion; needs surgery now.",
            "**Embolism**: breathless with a clear chest.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Check **Hb** if blood loss was heavy or she has symptoms.",
            "Leg swelling needs **duplex ultrasound** the same day.",
            "Suspected embolism needs **CT pulmonary angiography**.",
            "**D-dimer is not useful** after birth.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Paracetamol 1 g plus ibuprofen 400 mg**, regular for 3-5 days.",
            "Daily shower and a dry wound; no pastes or routine antibiotics.",
            "Walk from **day 1**; drink and eat normally.",
            "Lift nothing heavier than the baby for about **6 weeks**.",
            "Drive at about **4-6 weeks**, if an emergency stop is painless.",
            "IFA and calcium for **180 days**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**LMWH for 10 days** after emergency caesarean or added risk factors.",
            "Continue **6 weeks** if previous VTE or high-risk thrombophilia.",
            "Burst abdomen: moist sterile cover, nil by mouth, transfer.",
            "Sepsis: cultures and IV antibiotics **within 1 hour**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "See her at 48-72 hours, 7-14 days and **6 weeks**.",
            "Wait **18-24 months** before the next conception.",
            "Copper IUCD can be placed at surgery or within **48 hours**.",
            "Combined pills wait until **6 months** if breastfeeding.",
            "In the next pregnancy, get an **early scan** for scar pregnancy.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**RCOG September 2026** interim statement changes VTE scoring and LMWH doses.",
            "**NICE 2025**: use immediate-release opioids only, when needed.",
            "**CSEP 2025**: build to 120 minutes of activity a week after healing.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs after caesarean",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g orally 6-8 hourly", "3-5 days regular", "Max 4 g/day; liver disease"],
            ["Ibuprofen", "400 mg orally 8-hourly", "3-5 days", "Ulcer, kidney injury, low platelets"],
            ["Enoxaparin", "40 mg SC daily (50-90 kg)", "10 days or 6 weeks", "Bleeding; adjust for weight and kidneys"],
            ["Cefazolin", "2 g IV before incision", "Single dose", "Allergy"],
            ["Cephalexin", "500 mg orally 6-hourly", "5-7 days", "For mild cellulitis only"],
            ["Iron-folic acid", "60 mg + 500 microgram orally daily", "180 days", "Constipation"],
          ],
        },
        {
          heading: "Robson groups to remember",
          columns: ["Group", "Who", "Lesson"],
          rows: [
            ["1", "First birth, term, cephalic, spontaneous", "Labour care"],
            ["2", "First birth, term, cephalic, induced or pre-labour", "Induction policy"],
            ["5", "Previous caesarean, term, cephalic", "Effect of old scars"],
            ["9", "Transverse or oblique lie", "Nearly all caesarean"],
            ["10", "Preterm, cephalic", "High-risk mix"],
          ],
        },
        {
          heading: "Back to normal life",
          columns: ["Activity", "When", "Test"],
          rows: [
            ["Walk", "Day 1", "Not dizzy"],
            ["Drive", "4-6 weeks", "Painless emergency stop"],
            ["Lift", "6 weeks", "No pull at scar"],
            ["Sex", "Often by 6 weeks", "Comfortable; contraception ready"],
            ["Conceive", "After 18-24 months", "Hb normal"],
          ],
        },
      ],
      remember: [
        "Seven words at discharge: **pain, wound, walk, clots, feed, space, danger**.",
        "Robson asks **who she is**, not why she was cut.",
        "Groups **1, 2, 5** drive the rate.",
        "Postural headache is puncture; high-BP headache is pre-eclampsia.",
        "Cyclical lump at the scar is **scar endometriosis**.",
        "Water does not cause pus in the wound.",
        "The best way to cut the rate is to avoid the **first** caesarean.",
      ],
    },
  },
  "obstetrics-postpartum-warning-visits": {
    checked: "2026-12",
    updated: [
      "CSEP 2025: at least 120 minutes of activity a week after healing, plus daily pelvic floor training",
      "WHO PPH 2025: earlier recognition and treatment of bleeding",
      "WHO postnatal care 2022: 24-hour stay, then contacts at 48-72 hours, 7-14 days and week 6",
      "NFHS-6 (2023-24): about 82.8% of mothers had postnatal care within 2 days",
    ],
    master: {
      heading: "Common postpartum problems at home: the whole answer",
      columns: ["Heading", "What to write"],
      rows: [
        ["Rule one", "Exclude bleeding, sepsis, high BP, clots and self-harm first"],
        ["Lochia", "Rubra to day 4, serosa to day 10, alba after; median about 27 days"],
        ["Involution", "Falls 1 cm a day; not felt above pubis by 2 weeks"],
        ["Afterpains", "Worse with feeds; ibuprofen 400 mg 8-hourly for 2-3 days"],
        ["Backache", "Posture, exercise, paracetamol; MRI if neurological signs"],
        ["Constipation", "Water, fibre, ispaghula or lactulose"],
        ["Piles", "Sitz bath, lidocaine cream up to 7 days; excise clot in 72 h"],
        ["Hair loss", "Starts about 3 months; recovers by 6-12 months"],
        ["Diet", "500-600 kcal extra; correct taboos through the elder"],
        ["Sex", "When healed and willing; contraception first; lubricant, estriol"],
        ["Exercise", "Walk early; build to 120 min a week; pelvic floor daily"],
        ["Visits", "48-72 h, day 7-14, week 6; ASHA days 3, 7, 14, 21, 28, 42"],
        ["Refer", "Soaked pad in 1 h, fever, BP 160/110, breathless, saddle numbness"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Postnatal home visit in order",
        steps: [
          {
            label: "Ask about danger signs",
            detail: "Bleeding, fever, headache, breath, legs, mood",
            tone: "decision",
          },
          {
            label: "Measure temperature, pulse and BP",
            detail: "At every visit, whatever the complaint",
          },
          {
            label: "Any danger sign?",
            detail: "Start first treatment and transfer",
            tone: "warn",
          },
          {
            label: "Deal with her main worry",
            detail: "Back, bowel, hair, sex, food",
          },
          {
            label: "Check uterus, lochia, perineum, breasts, baby",
            detail: "With consent",
          },
          {
            label: "Agree on diet, exercise and contraception",
            detail: "Include the family elder",
          },
          {
            label: "Give the next date and danger card",
            detail: "Week 6 at the latest",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Constipation and piles ladder",
        steps: [
          {
            label: "Water, fibre, walking, foot stool",
            detail: "25-30 g fibre a day",
          },
          {
            label: "Ispaghula 5-10 g or lactulose 15-30 mL daily",
            detail: "Safe in breastfeeding",
            tone: "good",
          },
          {
            label: "PEG 17 g or short course of bisacodyl",
            detail: "5-10 mg at night",
          },
          {
            label: "Sitz bath and lidocaine cream",
            detail: "Up to 7 days",
          },
          {
            label: "Thrombosed pile within 72 hours",
            detail: "Consider excision",
            tone: "decision",
          },
          {
            label: "Grade 3-4, or bleeding mixed with stool",
            detail: "Refer",
            tone: "warn",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Bleeding after day 1: normal or not",
        root: "Is the flow getting less?",
        arms: [
          {
            label: "Yes",
            tone: "good",
            steps: ["Red to brown to pale", "Reassure and explain the timeline"],
          },
          {
            label: "Heavy again",
            tone: "warn",
            steps: ["Pad soaked in 1 hour or clots", "Fluids, oxytocin, TXA 1 g IV, transfer"],
          },
          {
            label: "Foul or fever",
            tone: "warn",
            steps: ["Tender uterus", "Antibiotics and refer"],
          },
          {
            label: "Goes on beyond 6-8 weeks",
            steps: ["hCG, Hb and ultrasound", "Think of retained tissue or a new pregnancy"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "The **puerperium** lasts about 6 weeks after birth.",
            "Piles are reported in about **12-40%** of women.",
            "Hair shedding affects **one-third to one-half**.",
            "Women often hide urine leakage, stool leakage and painful sex, so **ask**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The uterus shrinks by **1 cm a day** and leaves the abdomen by 2 weeks.",
            "**Afterpains** come from oxytocin released during feeding.",
            "Falling oestrogen pushes hair into the resting phase, so it sheds at **3 months**.",
            "Low oestrogen in lactation causes **vaginal dryness**.",
            "Iron, low water and fear of pain cause constipation.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Lochia rubra** days 1-4, **serosa** days 5-10, **alba** after that.",
            "Bleeding should steadily lessen; median duration is about 27 days.",
            "Mechanical backache is worse with bending and poor feeding posture.",
            "Fissure gives sharp pain with stool; a thrombosed pile is a blue tender lump.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Always check **temperature, pulse and BP**.",
            "A high, soft or tender uterus means **subinvolution**.",
            "Diastasis recti is a midline gap wider than **2 cm**.",
            "Test leg power, reflexes and saddle sensation in backache.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Heavy bleeding returning: **retained tissue or infection**.",
            "Tiredness: anaemia, depression, thyroiditis or cardiomyopathy.",
            "Hair loss: exclude iron lack, thyroid disease and alopecia areata.",
            "No milk and no periods after big bleeding: **Sheehan syndrome**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Most women need **no tests**.",
            "Check Hb for tiredness or heavy bleeding; **under 10 g/dL** is anaemia.",
            "Do an ultrasound for heavy, foul or prolonged bleeding.",
            "Do hCG if bleeding continues beyond **6-8 weeks**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Afterpains: **ibuprofen 400 mg 8-hourly** for 2-3 days.",
            "Backache: posture, pelvic tilts, paracetamol.",
            "Constipation: water, fibre, **ispaghula or lactulose**.",
            "Piles: sitz bath and **lidocaine cream up to 7 days**.",
            "Hair loss: reassure; correct iron deficiency.",
            "Painful sex: lubricant, then low-dose **vaginal estriol**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Diet: extra **500-600 kcal** a day; no food is banned.",
            "Severe tear: laxatives, physiotherapy, ask about stool leakage.",
            "After newborn death: treat milk, pain and grief.",
            "Pelvic floor: hold 6-8 seconds, 8-12 times, **3 sets a day**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Pad soaked in **1 hour**, fever, foul lochia.",
            "Headache with high BP: **postpartum pre-eclampsia**.",
            "Breathless, or one swollen leg: clot.",
            "Saddle numbness or retention: **urgent MRI**.",
            "Self-harm thoughts: do not leave her alone; **Tele-MANAS 14416**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "WHO contacts: 48-72 hours, 7-14 days and **week 6**.",
            "ASHA visits: days **3, 7, 14, 21, 28 and 42**.",
            "At 6 weeks check BP, Hb, mood, perineum and contraception.",
            "**CSEP 2025**: build to 120 minutes of activity a week.",
          ],
        },
      ],
      tables: [
        {
          heading: "Home drugs that suit breastfeeding",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g orally 6-8 hourly", "As needed", "Max 4 g/day"],
            ["Ibuprofen", "400 mg orally 8-hourly", "2-5 days", "Ulcer, kidney injury, uncontrolled BP"],
            ["Ispaghula", "5-10 g orally daily", "Weeks", "Needs a full glass of water"],
            ["Lactulose", "15-30 mL orally daily", "Until soft stool", "Gas"],
            ["Lidocaine cream", "Thin layer 2-3 times daily", "Up to 7 days", "Local allergy"],
            ["Vaginal estriol", "0.5 mg at night", "2 weeks, then twice weekly", "Not in hormone-dependent cancer"],
          ],
        },
        {
          heading: "Complaint and what to exclude",
          columns: ["Complaint", "Usual cause", "Exclude"],
          rows: [
            ["Bleeding", "Lochia", "Retained tissue, infection"],
            ["Backache", "Strain", "Disc, abscess, kidney infection"],
            ["Hair loss", "Telogen effluvium", "Iron lack, thyroid"],
            ["Headache", "Tension", "Pre-eclampsia, venous thrombosis"],
            ["Tiredness", "Poor sleep", "Anaemia, depression, heart failure"],
          ],
        },
        {
          heading: "Lochia timeline",
          columns: ["Type", "Days", "Colour"],
          rows: [
            ["Rubra", "1-4", "Red"],
            ["Serosa", "5-10", "Pink-brown"],
            ["Alba", "After 10", "Yellow-white"],
          ],
        },
      ],
      remember: [
        "Lochia: **R-S-A** - Rubra, Serosa, Alba.",
        "Hair falls at **3** months, peaks near **5**, stops near **8**.",
        "BP first, even for backache.",
        "Ovulation comes before the first period.",
        "LAM needs all three: **fully breastfeeding, no periods, baby under 6 months**.",
        "Keep the good custom, change the harmful one.",
        "A headache after birth is pre-eclampsia until BP is known.",
      ],
    },
  },
  "obstetrics-abnormal-liquor": {
    checked: "2026-12",
    updated: [
      "ACOG CO 831 (2021): uncomplicated oligohydramnios with SDP under 2 cm, birth at 36+0 to 37+6 weeks",
      "SMFM Consult 46 (2018): still the main polyhydramnios guidance found; mild cases await 39 weeks or labour",
      "J Perinat Med 2025 meta-analysis: evidence for oral hydration remains weak",
    ],
    master: {
      heading: "Abnormal liquor: the whole answer",
      columns: ["Heading", "What to write"],
      rows: [
        ["Oligo definition", "SDP under 2 cm, or AFI 5 cm or less"],
        ["Poly definition", "SDP 8 cm or more, or AFI 24 cm or more"],
        ["Source of liquor", "Fetal urine after 16 weeks; removed by swallowing"],
        ["Oligo causes", "Leak, placenta, kidneys, NSAID, ACE inhibitor, post-term"],
        ["Poly causes", "Idiopathic, diabetes, gut or brain anomaly, fetal anaemia, TTTS"],
        ["Better test", "SDP for low liquor; AFI causes needless induction"],
        ["Oligo tests", "Speculum, growth, Doppler, fetal kidneys, BP"],
        ["Poly tests", "75 g glucose, anomaly scan, antibodies, syphilis"],
        ["Oligo care", "Treat cause, stop drugs, hydrate, test weekly or twice weekly"],
        ["Poly care", "Control diabetes; amnioreduction only for severe symptoms"],
        ["Birth timing", "Oligo 36+0 to 37+6; mild poly 39 weeks or later"],
        ["Labour", "Cord compression in oligo; prolapse, abruption, PPH in poly"],
        ["Newborn", "Lungs and urine in oligo; nasogastric tube in poly"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Low liquor: three questions",
        steps: [
          {
            label: "Confirm: SDP under 2 cm",
            detail: "Repeat after good hydration; check dates",
            tone: "decision",
          },
          {
            label: "Are the membranes intact?",
            detail: "Speculum: pooling, ferning",
            tone: "decision",
          },
          {
            label: "Is the baby growing?",
            detail: "Growth scan and umbilical Doppler",
            tone: "decision",
          },
          {
            label: "Are kidneys and bladder normal?",
            detail: "If absent, fetal medicine",
            tone: "warn",
          },
          {
            label: "Stop NSAID, ACE inhibitor or ARB",
            detail: "Change to labetalol or nifedipine",
          },
          {
            label: "Isolated: test once or twice weekly",
            detail: "Movement awareness",
          },
          {
            label: "Birth at 36+0 to 37+6 weeks",
            detail: "Vaginal birth allowed, monitor closely",
            tone: "good",
          },
        ],
      },
      {
        kind: "flow",
        heading: "Excess liquor: work-up and care",
        steps: [
          {
            label: "SDP 8 cm or more, or AFI 24 cm or more",
            detail: "Grade severity",
            tone: "decision",
          },
          {
            label: "75 g glucose test",
            detail: "Repeat even if normal earlier",
          },
          {
            label: "Detailed anomaly scan",
            detail: "Stomach, brain, heart, placenta",
          },
          {
            label: "Antibody screen and MCA Doppler",
            detail: "If Rh negative or hydrops",
          },
          {
            label: "Mild: growth scan every 3-4 weeks",
            detail: "Await labour; no induction before 39 weeks",
            tone: "good",
          },
          {
            label: "Severe: tertiary centre",
            detail: "Amnioreduction only for severe symptoms",
            tone: "warn",
          },
          {
            label: "Labour: watch for prolapse, abruption and PPH",
            detail: "Oxytocin 10 IU IM at birth",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Oligohydramnios versus polyhydramnios",
        columns: ["Feature", "Oligohydramnios", "Polyhydramnios"],
        rows: [
          ["SDP", "Under 2 cm", "8 cm or more"],
          ["AFI", "5 cm or less", "24 cm or more"],
          ["Fundus", "Small for dates", "Large for dates"],
          ["First test", "Speculum for leak", "75 g glucose"],
          ["Labour risk", "Cord compression", "Cord prolapse, PPH"],
          ["Baby check", "Lungs, urine", "Oesophageal atresia"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Oligohydramnios**: deepest pocket under 2 cm, or AFI 5 cm or less.",
            "**Polyhydramnios**: deepest pocket 8 cm or more, or AFI 24 cm or more.",
            "Polyhydramnios affects about **1-2%** of pregnancies, and most cases are mild.",
            "**Borderline liquor** (AFI 5-8 cm) alone is not a reason to deliver.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "After 16 weeks, liquor is mostly **fetal urine**.",
            "It is removed by **swallowing** and absorption through the placental surface.",
            "Poor placental flow means less urine: a sign of **chronic hypoxia**.",
            "High maternal glucose makes the baby pass **more urine**.",
            "No liquor before 24 weeks causes **lung hypoplasia**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Low: **leak, placental failure, renal anomaly, post-term, dehydration**.",
            "Drugs that lower liquor: **NSAIDs, ACE inhibitors, ARBs**.",
            "High: **idiopathic, diabetes, fetal anomaly, fetal anaemia**.",
            "Twins sharing a placenta: donor has low liquor, recipient has high.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Mild polyhydramnios: AFI **24-29.9 cm**.",
            "Moderate: AFI **30-34.9 cm**.",
            "Severe: AFI **35 cm or more**.",
            "In twins, use the deepest pocket in **each sac**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Low liquor: small uterus, fetal parts easily felt, possible trickle.",
            "High liquor: tense abdomen, **fluid thrill**, unstable lie, breathlessness.",
            "Many women have no symptoms, so follow **fundal height**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Low liquor: **speculum**, BP, growth, Doppler, fetal kidneys.",
            "High liquor: **75 g glucose test**, anomaly scan, antibodies, syphilis test.",
            "**SDP beats AFI** for low liquor: fewer inductions, same outcomes.",
            "**MCA velocity above 1.5 MoM** suggests fetal anaemia.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Stop harmful drugs and correct dehydration.",
            "**Two litres of water over 2 hours** can raise liquor; benefit is unproved.",
            "Sildenafil and amino-acid drips are **not proved**.",
            "Control diabetes in polyhydramnios.",
            "**Amnioreduction** only for severe symptoms; no indomethacin for liquor alone.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Uncomplicated low liquor: birth at **36+0 to 37+6 weeks**.",
            "Mild high liquor: no induction **before 39 weeks**.",
            "Vaginal birth is allowed in both unless there is another reason.",
            "Waters break in polyhydramnios: examine for **cord prolapse** at once.",
            "Give **oxytocin 10 IU IM** and be ready for PPH.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Reduced movements, leak with fever, or absent umbilical flow: same-day care.",
            "Rapid painful growth of the abdomen: **acute polyhydramnios**.",
            "Newborn with frothy saliva: suspect **oesophageal atresia**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACOG 831 (2021)** sets birth timing for uncomplicated low liquor.",
            "**SMFM 46 (2018)** is still the main guidance found for high liquor.",
            "A **2025 meta-analysis** found hydration evidence still weak.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to use and avoid",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Betamethasone", "12 mg IM", "2 doses, 24 h apart", "Raises glucose"],
            ["Dexamethasone", "6 mg IM", "4 doses, 12 h apart", "Raises glucose"],
            ["Erythromycin", "250 mg orally 6-hourly", "10 days", "PPROM only"],
            ["Oxytocin", "10 IU IM", "Once at birth", "PPH prevention"],
            ["NSAIDs", "Avoid from 20 weeks", "Stop", "Fetal kidney and ductus harm"],
            ["ACE inhibitor or ARB", "Contraindicated", "Stop", "Fetal renal failure"],
          ],
        },
        {
          heading: "Cut-offs",
          columns: ["Category", "SDP", "AFI"],
          rows: [
            ["Low", "Under 2 cm", "5 cm or less"],
            ["Normal", "2 to under 8 cm", "Above 5 to under 24 cm"],
            ["High", "8 cm or more", "24 cm or more"],
            ["Severe high", "16 cm or more", "35 cm or more"],
          ],
        },
        {
          heading: "Scan clue to cause",
          columns: ["Finding", "Think of"],
          rows: [
            ["No bladder seen", "Renal agenesis"],
            ["Keyhole bladder in a boy", "Urethral valves"],
            ["Double bubble", "Duodenal atresia, Down syndrome"],
            ["No stomach bubble", "Oesophageal atresia"],
            ["Fluid in fetal skin and belly", "Hydrops, anaemia"],
          ],
        },
      ],
      remember: [
        "SDP rule: **2 to 8**.",
        "Three questions in low liquor: **membranes, growth, kidneys**.",
        "Three P's of high liquor: **Prolapse, Placental abruption, PPH**.",
        "AFI 7 is not a reason for caesarean.",
        "Small baby plus high liquor: think **trisomy 18**.",
        "Liquor is baby's urine; coconut water does not cure a sick placenta.",
        "Tube before feed after polyhydramnios.",
      ],
    },
  },
};

export default revision;
