import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-postoperative-pain": {
    checked: "2026-10",
    updated: [
      "CDC Clinical Practice Guideline for Prescribing Opioids for Pain 2022: immediate-release, lowest dose, often 3 days or less for acute pain.",
      "ASRA Pain Medicine antithrombotic and regional anaesthesia guideline, 5th edition 2025: block timing around LMWH, P2Y12 inhibitors and DOACs.",
      "PROSPECT (ESRA) 2018-2024: paracetamol plus NSAID/COX-2 for every operation plus a procedure-specific block; gabapentinoids no longer routine.",
      "International consensus on IV lidocaine infusion 2021: maximum 1.5 mg/kg bolus and 1.5 mg/kg/h by ideal body weight for 24 hours.",
      "PADDI trial 2021: dexamethasone 8 mg IV did not increase surgical site infection.",
      "ACOG Clinical Consensus No. 1 2021: stepwise multimodal postpartum and post-caesarean analgesia.",
      "ICD-11 2022: chronic postsurgical pain coded as pain persisting beyond 3 months after surgery.",
      "FDA 2025: suzetrigine (NaV1.8 blocker) approved as a new non-opioid for acute pain; not available in India.",
    ],
    master: {
      heading: "Master revision table - postoperative pain management",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acute nociceptive and inflammatory pain from surgical tissue injury, expected to settle with healing; **CPSP** = pain beyond **3 months** after surgery (ICD-11)."],
        ["Burden", "About **86%** have post-op pain, **75%** of them moderate-severe; CPSP after **10-50%** of operations (amputation, thoracotomy, mastectomy, hernia); India - PRN IM diclofenac, tramadol, pentazocine common; morphine access poor despite NDPS Amendment 2014."],
        ["Risk factors", "Type of surgery (thoracic, upper abdominal, TKA), preop pain and opioid use, anxiety and catastrophising, young age, female, nerve injury, severe acute pain."],
        ["Pathophysiology", "Transduction, transmission, modulation, perception; **peripheral sensitisation** (PGE2, bradykinin), **central sensitisation** (NMDA wind-up); stress response; pain causes atelectasis, ischaemia, DVT, ileus, delirium."],
        ["Assessment", "**NRS** at rest and on movement (treat if 4 or more), FACES, FLACC, PAINAD; **Functional Activity Score A/B/C**; **POSS sedation score** before each opioid dose; RR, SpO2; Bromage for epidurals."],
        ["Classification of techniques", "**Systemic** (oral, IV, IM, PCA, transdermal), **regional** (infiltration, nerve and plane blocks, neuraxial), **non-pharmacological** (education, ice, splinting, TENS, mobilisation)."],
        ["Multimodal basic regimen", "**Paracetamol 1 g 6-hourly** (max 4 g) + **NSAID** (ibuprofen 400 mg 8-hourly, diclofenac 50 mg 8-hourly) or COX-2 (celecoxib 200 mg 12-hourly) by the clock; opioid only for rescue."],
        ["Opioids", "Tramadol 50-100 mg 6-hourly (max 400 mg); morphine IV titration **1-2 mg every 5-10 min**; **PCA morphine 1 mg, lockout 5-10 min, no background**; discharge supply **3 days or less** (CDC 2022)."],
        ["Regional techniques", "Wound infiltration; **TAP/rectus sheath** (abdomen), **adductor canal** (knee), **fascia iliaca/PENG** (hip), **PECS/paravertebral** (breast), **interscalene** (shoulder); **thoracic epidural** for laparotomy; **IT morphine 100-200 mcg** (50-150 mcg caesarean)."],
        ["Adjuncts", "Dexamethasone 8 mg IV; ketamine 0.1-0.35 mg/kg then 0.1-0.3 mg/kg/h; IV lignocaine 1.5 mg/kg/h up to 24 h; gabapentinoids not routine."],
        ["Special groups", "Elderly - opioid dose down 25-50%; CKD - no NSAIDs or morphine, use fentanyl/buprenorphine; children - no codeine or tramadol under 12 y, caudal 0.5-1.25 mL/kg; caesarean - IT morphine + paracetamol + NSAID; OSA - no background PCA; on buprenorphine - continue it."],
        ["Complications", "Opioid respiratory depression, PONV, ileus, itch, retention; NSAID GI bleed and AKI; LAST, phrenic palsy, falls, epidural haematoma or abscess; CPSP; persistent opioid use 3-10%."],
        ["Red flags", "Pain out of proportion or rising after day 3, pain on passive stretch, chest pain or dyspnoea, sedation score 3, rising motor block on epidural, LAST symptoms."],
        ["Follow-up", "Call at 24-48 h after day-care; step down opioid first, NSAID next, paracetamol last; screen for CPSP at 6-12 weeks with DN4; refer to pain clinic if refractory."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing a patient in pain after surgery",
        steps: [
          { label: "Pain score at rest and on movement", detail: "NRS, FACES, FLACC or PAINAD; Functional Activity Score" },
          { label: "Sedation score and respiratory rate", detail: "POSS 3 or RR under 8-10 - stop opioid", tone: "warn" },
          { label: "Is the pain expected for this operation and day?", detail: "Settling by day 3, localised to wound", tone: "decision" },
          { label: "Out of proportion or rising after day 3?", detail: "Leak, MI, PE, compartment syndrome, retention, haematoma", tone: "warn" },
          { label: "Neuropathic features?", detail: "Burning, shooting, numbness - DN4; add neuropathic agent", tone: "decision" },
          { label: "Adjust multimodal plan and reassess in 30-60 min", detail: "Target: deep breath, cough, walk, sleep", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Step-down (reverse) ladder for acute postoperative pain",
        caption: "Start high after major surgery and step down as the wound heals",
        steps: [
          { label: "Step 4: Epidural, nerve catheter or IV PCA + adjuncts", detail: "Day 0-2 after major surgery; ketamine, IV lignocaine as needed", tone: "warn" },
          { label: "Step 3: Strong opioid rescue + paracetamol + NSAID", detail: "Morphine IV titration 1-2 mg; oral IR morphine 5-10 mg 4-hourly" },
          { label: "Step 2: Weak opioid + paracetamol + NSAID", detail: "Tramadol 50-100 mg 6-hourly, max 400 mg/day" },
          { label: "Step 1: Paracetamol + NSAID/COX-2 regularly", detail: "Paracetamol 1 g 6-hourly; ibuprofen 400 mg 8-hourly", tone: "good" },
          { label: "Throughout: block or wound infiltration, non-drug measures", detail: "Ice, elevation, splinting, early mobilisation" },
        ],
      },
      {
        kind: "branch",
        heading: "Techniques of postoperative analgesia",
        root: "Postoperative analgesia",
        arms: [
          { label: "Systemic", steps: ["Oral: paracetamol, NSAID, tramadol", "IV/IM: opioids, ketorolac", "PCA: morphine or fentanyl", "Adjuncts: ketamine, lignocaine, dexamethasone"] },
          { label: "Regional", tone: "good", steps: ["Wound infiltration and catheters", "Nerve blocks: interscalene, adductor canal, ilioinguinal", "Plane blocks: TAP, ESP, PECS, fascia iliaca", "Neuraxial: epidural, IT morphine, caudal"] },
          { label: "Non-pharmacological", steps: ["Preoperative education", "Ice, elevation, splinting", "TENS, relaxation", "Early mobilisation"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Postoperative pain** is acute pain from surgical tissue injury that settles as the wound heals.",
            "About **86%** of surgical patients have pain; three in four rate it moderate or severe.",
            "**Chronic postsurgical pain** is pain lasting beyond **3 months** after surgery (ICD-11).",
            "CPSP follows **10-50%** of operations; worst after amputation, thoracotomy, mastectomy and hernia repair.",
            "In India, **PRN intramuscular diclofenac or tramadol** is common, and morphine access remains poor.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Type of surgery** matters most: thoracic, upper abdominal, knee replacement and anorectal operations hurt most.",
            "**Preoperative pain** and opioid use predict high opioid needs and chronic pain.",
            "**Anxiety, depression and catastrophising** roughly double the risk of severe pain.",
            "**Nerve injury** during surgery is the main cause of neuropathic chronic pain.",
            "**PRN prescribing** and no pain charting are the commonest system failures.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Four steps: **transduction, transmission, modulation and perception**; each is a drug target.",
            "**Peripheral sensitisation** by prostaglandins and bradykinin explains NSAID benefit.",
            "**Central sensitisation** via NMDA wind-up explains ketamine and local anaesthetic benefit.",
            "Descending noradrenaline and serotonin pathways explain **tramadol and tapentadol** action.",
            "Uncontrolled pain causes **atelectasis, ischaemia, DVT, ileus, retention and delirium**.",
            "**Multimodal** drugs act at different sites, so lower doses give additive relief.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Intensity on NRS: **mild 1-3, moderate 4-6, severe 7-10**; treat 4 or more.",
            "Mechanism: **somatic, visceral or neuropathic** pain, each needing different drugs.",
            "Techniques: **systemic, regional and non-pharmacological**; write all three in the exam.",
            "Use the **WHO ladder in reverse**: start strong after surgery and step down.",
            "**Bromage scale** 0-3 grades motor block from epidural or spinal.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Score pain **at rest and on movement**; function matters more than the number.",
            "Expected pain **peaks in 24-72 hours** and then steadily settles.",
            "Use **FACES or FLACC** in children and **PAINAD** in dementia.",
            "Check the **sedation score** before every opioid dose; sedation comes before slow breathing.",
            "Examine the wound, abdomen, calves, limb compartments and bladder.",
            "Burning or shooting pain with numbness suggests **neuropathic** pain.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Rising pain after day 3 with fever suggests **anastomotic leak** or collection.",
            "Chest pain, tachycardia or hypoxia suggests **perioperative MI or pulmonary embolism**.",
            "Pain on passive stretch after limb surgery is **compartment syndrome**.",
            "Lower abdominal pain with agitation after spinal often means **urinary retention**.",
            "Alcohol or opioid **withdrawal** can mimic uncontrolled pain.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Give **paracetamol 1 g 6-hourly** regularly; maximum 3 g daily if under 50 kg or liver risk.",
            "Add an **NSAID** such as ibuprofen 400 mg 8-hourly, or a COX-2 inhibitor if GI risk.",
            "Add a **procedure-specific block** or surgeon's wound infiltration at closure.",
            "Use **tramadol 50-100 mg** 6-hourly for breakthrough; maximum 400 mg daily.",
            "Discharge opioids: **immediate-release, lowest dose, 3 days or less** usually (CDC 2022).",
            "Avoid **codeine, pentazocine and pethidine** for routine postoperative pain.",
            "Step down: stop the **opioid first**, then the NSAID, then paracetamol.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**IV morphine titration**: 1-2 mg every 5-10 minutes, checking sedation before each dose.",
            "**PCA**: morphine 1 mg bolus, lockout 5-10 minutes, no background infusion.",
            "**Thoracic epidural** with bupivacaine 0.1-0.125% and fentanyl suits laparotomy and thoracotomy.",
            "**Intrathecal morphine** 100-200 mcg needs 24 hours of respiratory monitoring.",
            "Adjuncts: **dexamethasone 8 mg**, low-dose ketamine and IV lignocaine up to 24 hours.",
            "Respiratory depression: stop opioid, oxygen, **naloxone 40-100 mcg IV** titrated, repeat as needed.",
            "Rising leg weakness on an epidural: stop infusion and get **urgent MRI**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: cut opioid doses by 25-50%; prefer paracetamol and blocks like fascia iliaca.",
            "**CKD**: avoid NSAIDs and morphine; use fentanyl or buprenorphine with paracetamol.",
            "**Children**: no codeine or tramadol under 12 years; caudal block for circumcision and hernia.",
            "**Caesarean**: intrathecal morphine plus regular paracetamol and NSAID (ACOG 2021).",
            "**OSA**: opioid-sparing plan, no background PCA, continuous oximetry.",
            "**Anticoagulants**: prophylactic LMWH 12 hours, therapeutic 24 hours before neuraxial block (ASRA 2025).",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Phone or review **24-48 hours** after day-care surgery: pain, nausea, urine, wound.",
            "Never continue opioids beyond healing time **without reassessment**.",
            "Screen for **chronic postsurgical pain** at 6-12 weeks using DN4.",
            "Treat neuropathic CPSP with **amitriptyline, duloxetine or pregabalin**; refer if refractory.",
            "**Latest**: PROSPECT drops routine gabapentinoids; suzetrigine approved in the US in 2025.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for postoperative pain",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g oral/IV 6-hourly; child 15 mg/kg", "Max 4 g/day (3 g if under 50 kg or liver risk)", "Hepatotoxicity; IV dosing errors in children"],
            ["Ibuprofen", "400 mg oral 8-hourly; child 10 mg/kg", "3-5 days", "GI bleed, AKI, asthma; avoid in CKD and late pregnancy"],
            ["Diclofenac", "50 mg oral 8-hourly or 75 mg IM/IV 12-hourly", "Max 150 mg/day, 3-5 days", "GI, renal and cardiovascular risk"],
            ["Ketorolac", "15-30 mg IV/IM 6-hourly", "Max 5 days in total", "GI bleed, AKI, bleeding"],
            ["Tramadol", "50-100 mg oral/IV 6-hourly", "Max 400 mg/day; 300 mg over 75 y", "Seizures, serotonin syndrome, nausea; avoid under 12 y"],
            ["Morphine", "IV 1-2 mg every 5-10 min; PCA 1 mg bolus, lockout 5-10 min", "Shortest time; 24-72 h PCA", "Respiratory depression, PONV, constipation; avoid in CKD"],
            ["Ketamine", "0.1-0.35 mg/kg IV then 0.1-0.3 mg/kg/h", "24-72 h", "Hallucinations, hypertension"],
            ["Naloxone", "40-100 mcg IV every 2-3 min", "Lasts 30-90 min; repeat", "Returns severe pain; withdrawal"],
          ],
        },
        {
          heading: "Techniques of analgesia by operation",
          columns: ["Operation", "Best regional technique", "Note"],
          rows: [
            ["Laparoscopic cholecystectomy", "Port-site infiltration or intraperitoneal LA", "TAP if infiltration not used"],
            ["Inguinal hernia", "Ilioinguinal-iliohypogastric block or wound infiltration", "Protect ilioinguinal nerve to prevent CPSP"],
            ["Caesarean", "Intrathecal morphine 50-150 mcg", "TAP or QL block if no IT morphine"],
            ["Knee replacement", "Adductor canal block with infiltration", "Spares quadriceps, fewer falls"],
            ["Hip fracture", "Fascia iliaca or PENG block", "Reduces opioid need and delirium"],
            ["Shoulder surgery", "Interscalene block", "Always paralyses the hemidiaphragm"],
            ["Laparotomy / thoracotomy", "Thoracic epidural or paravertebral", "PCA if epidural contraindicated"],
          ],
        },
        {
          heading: "Pain and sedation scales",
          columns: ["Scale", "Used for", "Action point"],
          rows: [
            ["NRS 0-10", "Adults", "Treat if 4 or more or function limited"],
            ["FLACC", "2 months to 7 years, non-verbal", "Treat if 4 or more"],
            ["PAINAD", "Dementia", "4 or more suggests moderate pain"],
            ["POSS sedation", "Anyone on opioids", "Score 3 - stop opioid; 4 - naloxone"],
            ["Bromage", "Epidural or spinal", "Rising score - stop infusion, urgent MRI"],
          ],
        },
      ],
      remember: [
        "Multimodal = paracetamol + NSAID + block; opioid only for rescue.",
        "By the clock, not SOS, for 48-72 hours; then step down the ladder.",
        "Sedation comes before respiratory depression - score it before every opioid dose.",
        "PCA rule: 1 mg morphine, 5-10 minute lockout, no background infusion.",
        "CKD: no NSAIDs, no morphine, no pethidine.",
        "Codeine depends on CYP2D6 - banned under 12 years.",
        "Rising motor block on an epidural is a haematoma until MRI proves otherwise.",
        "Aim for deep breath, cough, walk and sleep - not a zero pain score.",
      ],
    },
  },
};

export default revision;
