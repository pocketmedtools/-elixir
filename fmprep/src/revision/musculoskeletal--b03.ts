import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-knee-ligament-meniscal-injury": {
    checked: "2026-10",
    updated: [
      "AAOS Clinical Practice Guideline on ACL injuries (2022): rehab-first acceptable; reconstruct within 3 months if surgery chosen; autograft in the young.",
      "Aspetar guideline on rehabilitation after ACL reconstruction (BJSM 2023): criteria-based progression and return-to-sport testing.",
      "COMPARE (BMJ 2022) and ACL SNNAP (Lancet Rheumatology 2022) trials added to the rehab-versus-surgery decision.",
      "NICE NG226 (2022): no arthroscopic lavage or debridement for knee OA unless true mechanical locking.",
    ],
    master: {
      heading: "Master revision table - Knee ligament and meniscal injuries",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Sprain (grade I-III) of **ACL, PCL, MCL, LCL or posterolateral corner**, or a split in the **meniscus**; **haemarthrosis within 2-12 h** after a pivot = **ACL tear in about 70%**."],
        ["Epidemiology", "ACL about **70/100,000 person-years**, peak 15-25 y, **70% non-contact**, women 2-8x risk; MCL commonest ligament injured; India - sports, two-wheeler accidents, **late presentation after bone-setters**."],
        ["Mechanism", "ACL - pivot on planted foot in valgus-external rotation; PCL - **dashboard injury**; MCL - valgus blow; meniscus - **twist on loaded flexed knee**, deep squatting."],
        ["Pathophysiology", "ACL intra-articular, synovial fluid, poor supply - **does not heal**; MCL heals; menisci carry **50-90% of load** via hoop fibres; only **peripheral 10-30% (red zone)** heals."],
        ["Classification", "Sprain grade I/II/III; Lachman **1+ 3-5, 2+ 6-10, 3+ over 10 mm**; meniscal tears - vertical/bucket-handle, radial, horizontal, flap, complex, root; red-red/red-white/white-white."],
        ["History", "**Pop, cannot continue, swelling within hours** (ACL); swelling next day, joint-line pain, **locking** (meniscus); giving way in chronic ACL deficiency."],
        ["Examination", "**Lachman** (sens 85%, spec 94%), **pivot shift** (spec 98%), posterior drawer/sag (PCL), **dial test** (PLC), McMurray, Thessaly, joint-line tenderness; pulses, ABI, peroneal nerve."],
        ["Investigations", "**Ottawa knee rules** for X-ray; **Segond fracture** = ACL; arcuate sign = PLC; **lipohaemarthrosis** = fracture; **MRI** when surgery considered (ACL over 90% accurate)."],
        ["OPD treatment", "**PEACE and LOVE**, crutches, ice; paracetamol 1 g 6-8 hourly, topical diclofenac, **ibuprofen 400 mg TDS 5-7 days**; aspirate tense effusion; **full extension and quadriceps from day 1**."],
        ["Definitive treatment", "ACL: rehab-first in low demand; **autograft ACLR within 3 months** for athletes/instability (AAOS 2022); meniscus: **repair** peripheral/bucket-handle; **exercise for degenerative tears**."],
        ["Emergency", "**Knee dislocation** (ABI under 0.9 - CT angiography, repair in 6-8 h), locked knee, open injury, compartment syndrome, extensor mechanism rupture, septic arthritis."],
        ["Special groups", "Children - **tibial spine avulsion** (8-14 y), discoid meniscus; elderly - plateau fracture, degenerative tears; pregnancy - **no NSAIDs after 20 weeks**; haemophilia - factor cover first."],
        ["Complications", "**Post-traumatic OA about 50% at 10-20 y**, recurrent instability, secondary medial meniscal tear, graft re-rupture 20-30% in young athletes, arthrofibrosis."],
        ["Follow-up and prevention", "Review **1-2 weeks**; return to sport **after 9 months with 90% limb symmetry**; **FIFA 11+** neuromuscular training cuts ACL injury about 50%."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute knee injury in the OPD",
        steps: [
          { label: "History: mechanism, pop, time to swelling, locking", detail: "Swelling within hours = haemarthrosis; next day = meniscus" },
          { label: "Neurovascular check and ABI if high-energy", detail: "ABI under 0.9 or weak pulse - CT angiography, vascular surgeon", tone: "warn" },
          { label: "Ottawa knee rules positive?", detail: "Age 55+, patella or fibular head tender, flex under 90, cannot take 4 steps", tone: "decision" },
          { label: "X-ray: fracture, Segond, lipohaemarthrosis", detail: "Fracture or locked knee - same-day orthopaedics", tone: "warn" },
          { label: "No fracture: PEACE and LOVE, crutches, analgesia", detail: "Aspirate tense effusion; quadriceps and extension from day 1" },
          { label: "Re-examine at 1-2 weeks", detail: "Lachman, pivot shift, McMurray, collateral and dial tests", tone: "decision" },
          { label: "Instability or meniscal signs: MRI and referral", detail: "Within 2-4 weeks to sports or orthopaedic surgeon", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "ACL and meniscal tear: who gets surgery",
        root: "Confirmed tear on examination and MRI",
        arms: [
          {
            label: "ACL tear - rehab first",
            tone: "neutral",
            steps: ["Low-demand adult, no pivoting sport", "Structured rehab 3-6 months", "Reconstruct later if giving way persists"],
          },
          {
            label: "ACL tear - reconstruct",
            tone: "decision",
            steps: ["Pivoting athlete, recurrent instability, repairable meniscal tear", "Autograft ACLR within 3 months", "Add LET in young high-risk patients"],
          },
          {
            label: "Traumatic meniscal tear",
            tone: "good",
            steps: ["Young, peripheral vertical or bucket-handle", "Repair, ideally with ACLR", "Locked knee - arthroscopy within 1-2 weeks"],
          },
          {
            label: "Degenerative meniscal tear",
            tone: "warn",
            steps: ["Over 40, early OA", "Exercise and weight loss for 3 months", "No routine arthroscopy"],
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Rehabilitation milestones after ACL injury or reconstruction",
        steps: [
          { label: "Week 0-2: full extension, quadriceps sets, SLR", detail: "Ice, compression, crutches, flexion to 90 degrees" },
          { label: "Week 2-6: normal gait, closed-chain strength", detail: "Static bike, mini-squats, balance work" },
          { label: "Month 3: running when strength is adequate", detail: "Effusion-free, full range, quadriceps 70% of other side" },
          { label: "Month 4-6: agility and sport-specific drills", detail: "Plyometrics, landing technique" },
          { label: "After 9 months: return to pivoting sport", detail: "Limb symmetry 90%+ on strength and hop tests", tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Knee injuries involve the **ACL, PCL, collaterals, posterolateral corner** and the **menisci**.",
            "**Haemarthrosis within hours** of a pivoting injury is an **ACL tear in about 70%** of adults.",
            "The **MCL** is the commonest ligament injured; the **ACL** is the commonest needing surgery.",
            "About **70% of ACL tears are non-contact**; women have a 2-8 times higher risk.",
            "In India, late presentation after **bone-setter treatment** adds secondary meniscal damage.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**ACL**: pivot on a planted foot with valgus and external rotation, or hyperextension.",
            "**PCL**: **dashboard injury** or fall on a flexed knee.",
            "**Meniscus**: twist on a loaded flexed knee; **degenerative** tears after 40 with obesity and squatting.",
            "Dynamic **knee valgus on landing** and weak hamstrings are modifiable ACL risk factors.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The ACL is intra-articular with poor blood supply, so a **torn ACL does not heal**.",
            "Menisci carry **50-90% of load** through circumferential hoop fibres.",
            "Only the **peripheral 10-30% (red zone)** is vascular and can be repaired.",
            "Radial and root tears destroy hoop function, like removing the meniscus.",
            "**True locking** is a block to full extension by a displaced **bucket-handle** fragment.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "ACL: **pop, cannot continue, swelling within hours**, later **giving way** on turning.",
            "Meniscus: **joint-line pain**, swelling the next day, **catching or locking**.",
            "PCL: little swelling, vague posterior pain, often **missed**.",
            "Always ask about **bleeding disorders and anticoagulants**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Lachman** at 20-30 degrees is the best ACL test (sensitivity about 85%).",
            "**Pivot shift** is the most specific ACL test (about 98%), best under anaesthesia.",
            "**Posterior drawer and sag sign** for PCL; **dial test** for the posterolateral corner.",
            "**McMurray, Thessaly, joint-line tenderness** for menisci; combine them.",
            "Check **foot pulses, ABI and peroneal nerve** after high-energy injury.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Ottawa knee rules**: age 55+, patella or fibular head tender, flex under 90, cannot take 4 steps.",
            "**Segond fracture** means ACL tear; **arcuate sign** means posterolateral corner injury.",
            "**Lipohaemarthrosis** on a horizontal-beam lateral X-ray means intra-articular fracture.",
            "**MRI** is the test of choice; order it when surgery is being considered.",
            "**ABI under 0.9** after suspected dislocation needs CT angiography.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**PEACE and LOVE**: protect, elevate, compress, educate; then load and exercise.",
            "**Paracetamol 1 g** 6-8 hourly, topical diclofenac, **ibuprofen 400 mg TDS** for 5-7 days.",
            "**Regain full extension** and quadriceps control from day 1; avoid POP cylinders.",
            "**Degenerative meniscal tear**: exercise and weight loss for 3 months, not arthroscopy.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**ACL rehab-first** for low-demand adults; about half never need reconstruction.",
            "**Autograft ACL reconstruction within 3 months** for athletes and recurrent instability.",
            "**Repair** peripheral and bucket-handle meniscal tears; resect only irreparable ones.",
            "**Locked knee** needs arthroscopy within 1-2 weeks.",
            "Return to sport **after 9 months** with **90% limb symmetry**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Post-traumatic OA** in about 50% at 10-20 years.",
            "Recurrent giving way causes **secondary medial meniscal tears**.",
            "Red flags: **knee dislocation**, weak pulse, foot drop, compartment syndrome, locked knee.",
            "Hot swollen knee without trauma is **septic arthritis** until aspirated.",
          ],
        },
        {
          title: "Special groups and prevention",
          points: [
            "Children 8-14 years: **tibial spine avulsion** is the ACL equivalent.",
            "**Discoid lateral meniscus** is commoner in Asian children; saucerise if symptomatic.",
            "Pregnancy: **no NSAIDs after 20 weeks**; paracetamol and bracing.",
            "**FIFA 11+** neuromuscular training reduces ACL injury by about 50%.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in acute knee injury",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g orally 6-8 hourly, max 4 g/day", "1-2 weeks as needed", "Liver toxicity; 3 g/day max in elderly"],
            ["Topical diclofenac", "1% gel 3-4 times daily", "1-2 weeks", "Skin irritation; preferred in elderly, CKD"],
            ["Ibuprofen", "400 mg orally TDS after food", "5-7 days", "GI bleed, AKI; avoid after 20 weeks pregnancy"],
            ["Tramadol", "50 mg orally 8 hourly", "Under 5-7 days", "Nausea, seizures, serotonin syndrome"],
            ["Pantoprazole", "40 mg orally OD", "While on NSAID", "Headache; long-term hypomagnesaemia"],
          ],
        },
        {
          heading: "Swollen knee after injury - what it means",
          columns: ["Feature", "ACL tear", "Meniscal tear", "Patellar dislocation"],
          rows: [
            ["Swelling", "Within hours (blood)", "Next day (reactive)", "Within hours (blood)"],
            ["Key sign", "Positive Lachman", "Joint-line tenderness, McMurray", "Apprehension, medial retinacular tenderness"],
            ["Symptom later", "Giving way", "Locking, catching", "Recurrent dislocation"],
            ["Imaging clue", "Segond fracture, bone bruise", "MRI tear pattern", "Osteochondral fragment on skyline view"],
          ],
        },
        {
          heading: "Clinical tests of the knee",
          columns: ["Test", "Structure", "Meaning"],
          rows: [
            ["Lachman", "ACL", "Most sensitive ACL test"],
            ["Pivot shift", "ACL", "Most specific ACL test"],
            ["Posterior drawer / sag", "PCL", "Most accurate PCL tests"],
            ["Dial test", "Posterolateral corner", "Over 10 degrees at 30 = PLC; at 30 and 90 = PLC + PCL"],
            ["Valgus / varus stress at 30", "MCL / LCL", "Opening also at 0 degrees = cruciate injury too"],
            ["McMurray, Thessaly", "Menisci", "Modest alone; combine with joint-line tenderness"],
          ],
        },
      ],
      remember: [
        "Pop + swelling within hours + giving way = ACL tear.",
        "Lachman most sensitive, pivot shift most specific.",
        "Segond fracture = ACL; arcuate sign = posterolateral corner.",
        "O'Donoghue triad: ACL, MCL, medial meniscus.",
        "Red zone heals, white zone does not.",
        "Degenerative meniscal tear: exercise, not arthroscopy.",
        "Ottawa: 55, patella, fibula, 90 degrees, four steps.",
        "Return to sport after 9 months with 90% symmetry.",
      ],
    },
  },
  "musculoskeletal-lateral-epicondylitis-elbow-pain": {
    checked: "2026-10",
    updated: [
      "JOSPT Clinical Practice Guideline on Lateral Elbow Pain (2022): education, resistive exercise, manual therapy and orthoses as core care.",
      "ICON 2019 tendinopathy consensus terminology: 'lateral elbow tendinopathy' preferred over 'epicondylitis'.",
      "Corticosteroid injection repositioned as short-term relief only, after counselling on worse 1-year outcome (NICE CKS, Coombes JAMA 2013).",
      "PRP not recommended routinely: no consistent benefit over placebo in high-quality trials.",
    ],
    master: {
      heading: "Master revision table - Lateral and medial epicondylitis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Lateral epicondylitis (tennis elbow)** - degenerative tendinopathy of the **ECRB origin**; **medial (golfer's elbow)** - flexor-pronator origin (pronator teres, FCR)."],
        ["Epidemiology", "**1-3% of adults**, peak **40-55 y**, dominant arm; medial **0.4%**; **under 10% play tennis**; India - homemakers, masons, carpenters, tailors, computer users."],
        ["Risk factors", "Repetitive **gripping, wrist extension, supination/pronation**, loads over 20 kg, vibration, smoking, obesity, diabetes, **fluoroquinolones**, faulty backhand."],
        ["Pathology", "**Angiofibroblastic hyperplasia** (Nirschl), neovessels with nerve fibres, **no inflammatory cells** - tendinosis; Nirschl stages 1-4; Cook continuum reactive-disrepair-degenerative."],
        ["Causes of elbow pain", "Lateral, medial, posterior (**olecranon bursitis**), anterior (**distal biceps rupture**), articular (OA, RA, gout, septic); children - **pulled elbow, supracondylar fracture**, OCD capitellum."],
        ["History", "Lateral pain down the forearm on **gripping, wringing clothes, lifting palm down**, weak grip; medial pain on flexion-pronation with **ring and little finger tingling**."],
        ["Examination", "Tenderness **1-2 cm distal to epicondyle**, **full range**; **Cozen** (resisted extension), **Mill** (passive flexion), **Maudsley** (middle finger); medial - resisted flexion-pronation; ulnar Tinel."],
        ["Differentials", "**Radial tunnel** (3-5 cm distal, no weakness), **PIN palsy** (weak finger extension), **C6-7 radiculopathy**, cubital tunnel, PLRI, elbow OA."],
        ["Investigations", "**Clinical diagnosis**; X-ray if trauma, restricted motion, refractory; USG (hypoechoic, neovascular), MRI if refractory; NCS for nerve entrapment."],
        ["First-line treatment", "**Education, activity modification (lift palm up)**, topical diclofenac 3-4 times daily, short NSAID course; **progressive loading physiotherapy 6-12 weeks**; counterforce brace."],
        ["Injection", "**Methylprednisolone 40 mg** or triamcinolone 10-20 mg with lignocaine, deep; **best at 6 weeks, worse at 1 year**; recurrence **54% vs 12%** (Coombes 2013); max 2-3."],
        ["Refractory", "PRP, ESWT, GTN patch, botulinum toxin - limited evidence; **ECRB release after 6-12 months** - no better than sham in one RCT (2018)."],
        ["Special groups", "Diabetes - glucose rise after steroid; darker skin - **hypopigmentation**; pregnancy - no NSAIDs after 20 weeks; children - OCD capitellum, pulled elbow (hyperpronation)."],
        ["Prognosis and follow-up", "**80-90% recover in 1 year**; review at **4-6 weeks** with pain-free grip; refer after 6-12 months of failed care; urgent for septic bursitis, biceps rupture, nerve deficit."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Elbow pain in the OPD: diagnostic approach",
        steps: [
          { label: "Red flags? Fever, hot joint, trauma, night pain, deficit", detail: "Aspirate, X-ray, urgent referral", tone: "warn" },
          { label: "Locate the pain: lateral, medial, posterior, anterior", tone: "decision" },
          { label: "Lateral: point tenderness, full range, Cozen positive", detail: "Tennis elbow - clinical diagnosis", tone: "good" },
          { label: "Tender 3-5 cm distal, no weakness", detail: "Radial tunnel syndrome" },
          { label: "Medial: resisted flexion-pronation painful", detail: "Golfer's elbow; examine ulnar nerve" },
          { label: "Posterior fluctuant swelling", detail: "Olecranon bursitis; aspirate if hot" },
          { label: "Effusion or lost extension", detail: "Arthritis - X-ray, ESR/CRP, aspiration", tone: "decision" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for lateral epicondylitis",
        steps: [
          { label: "Education and activity modification", detail: "Lift palm up, larger handles, ergonomic changes", tone: "good" },
          { label: "Topical diclofenac, short oral NSAID course", detail: "Diclofenac gel 3-4 times daily; ibuprofen 400 mg TDS 7-14 days" },
          { label: "Progressive loading physiotherapy", detail: "Isometric then eccentric (Tyler twist) for 6-12 weeks; brace" },
          { label: "Steroid injection for short-term relief only", detail: "Methylprednisolone 40 mg + lignocaine; max 2-3", tone: "warn" },
          { label: "Refractory: PRP, ESWT, botulinum toxin", detail: "Limited evidence" },
          { label: "Surgery after 6-12 months of failed care", detail: "ECRB release and debridement", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "Tennis elbow versus golfer's elbow",
        columns: ["Feature", "Lateral epicondylitis", "Medial epicondylitis"],
        rows: [
          ["Tendon", "ECRB (common extensor origin)", "Pronator teres, FCR (flexor-pronator origin)"],
          ["Frequency", "1-3% of adults", "About 0.4%, 4-7 times rarer"],
          ["Provoking movement", "Gripping, wrist extension, supination", "Wrist flexion, pronation, throwing"],
          ["Key tests", "Cozen, Mill, Maudsley", "Resisted flexion-pronation"],
          ["Nerve to check", "Radial / PIN (radial tunnel)", "Ulnar nerve (23-60% coexist)"],
          ["Injection caution", "Inject deep, avoid fat atrophy", "Anterior to epicondyle, elbow extended"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Tennis elbow** is degenerative tendinopathy of the **ECRB origin** at the lateral epicondyle.",
            "**Golfer's elbow** is the same process at the **flexor-pronator origin** medially.",
            "Tennis elbow affects **1-3% of adults**, peak 40-55 years; medial is about 0.4%.",
            "**Under 10%** of patients play tennis; homemakers and manual workers dominate.",
            "**80-90% recover within a year**, whatever the treatment.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "Repetitive **gripping, wrist extension and forearm rotation** overload the tendon.",
            "Histology: **angiofibroblastic hyperplasia**, neovessels, **no inflammatory cells**.",
            "New vessels carry nerve fibres, which explain the pain.",
            "Steroid suppresses pain briefly but **inhibits collagen repair**, so relapse follows.",
            "**Fluoroquinolones**, smoking, obesity and diabetes increase risk.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Lateral pain on **gripping, wringing clothes, lifting palm down**; weak grip.",
            "Tenderness **1-2 cm distal** to the lateral epicondyle with **full elbow range**.",
            "**Cozen**: resisted wrist extension; **Mill**: passive wrist flexion; **Maudsley**: resisted middle finger.",
            "Medial: pain on **resisted wrist flexion and pronation**.",
            "Medial with ring and little finger tingling means **ulnar neuritis**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Radial tunnel syndrome**: tender 3-5 cm distal over supinator, no weakness.",
            "**PIN palsy**: weak finger and thumb extension, no sensory loss.",
            "**C6-7 radiculopathy**: neck pain, dermatomal signs; examine the neck.",
            "**Olecranon bursitis**: posterior swelling; aspirate if hot.",
            "Children: **pulled elbow**, supracondylar fracture, OCD capitellum.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; no tests in a typical case.",
            "**X-ray** for trauma, lost movement, effusion or refractory pain.",
            "**Ultrasound** shows a thick hypoechoic tendon with Doppler neovascularity.",
            "**MRI** for refractory cases; **NCS** for suspected nerve entrapment.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Educate**: self-limiting overload; load management is the treatment.",
            "**Lift palm up**, use larger handles, two hands and ergonomic changes.",
            "**Diclofenac gel** 3-4 times daily; short course of ibuprofen or naproxen.",
            "**Progressive loading physiotherapy** (isometric then eccentric) for 6-12 weeks.",
            "**Counterforce brace** two finger-breadths below the epicondyle for activity.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Steroid injection** gives relief at 6 weeks but worse results at 1 year.",
            "Recurrence after injection **54% versus 12%** with placebo (Coombes 2013).",
            "Use **methylprednisolone 40 mg** with lignocaine, deep; maximum 2-3 injections.",
            "**PRP and ESWT** have inconsistent evidence; not routine.",
            "**Surgery** only after 6-12 months of failed care; sham trial showed no benefit.",
          ],
        },
        {
          title: "Special groups and complications",
          points: [
            "Diabetics: steroid raises **blood glucose for 2-5 days**.",
            "Darker skin: superficial steroid causes **hypopigmentation and fat atrophy**.",
            "Pregnancy: **no oral NSAIDs after 20 weeks**; paracetamol and brace.",
            "Repeated injections can cause **posterolateral rotatory instability**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **4-6 weeks** using pain-free grip strength.",
            "Refer to physiotherapy if self-directed exercise fails over 6 weeks.",
            "Refer to orthopaedics after **6-12 months** of failed conservative care.",
            "**Urgent**: septic bursitis, distal biceps rupture, progressive nerve deficit.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**JOSPT 2022** guideline: education, loading exercise, manual therapy and orthoses are core care.",
            "**'Lateral elbow tendinopathy'** is the preferred term (ICON 2019 consensus).",
            "Steroid injection is **no longer routine first line**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for epicondylitis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Diclofenac gel", "1% gel 3-4 times daily topically", "2-4 weeks", "Skin irritation; safest option"],
            ["Ibuprofen / naproxen", "400 mg TDS / 250-500 mg BD orally after food", "7-14 days", "GI bleed, AKI; avoid in eGFR under 30"],
            ["Paracetamol", "1 g orally 6-8 hourly, max 4 g/day", "1-2 weeks", "Liver toxicity in overdose"],
            ["Methylprednisolone acetate", "40 mg with 1 mL 1% lignocaine, local injection", "Single; max 2-3 total", "Recurrence, atrophy, hypopigmentation, glucose rise"],
            ["Glyceryl trinitrate patch", "1.25 mg/24 h over tender point", "Up to 12 weeks", "Headache; avoid with PDE-5 inhibitors"],
          ],
        },
        {
          heading: "Elbow pain by site",
          columns: ["Site", "Common causes", "Key clue"],
          rows: [
            ["Lateral", "Tennis elbow, radial tunnel, OCD capitellum, C6-7 radiculopathy", "Cozen positive, full range"],
            ["Medial", "Golfer's elbow, cubital tunnel, UCL injury", "Ulnar paraesthesia, valgus pain"],
            ["Posterior", "Olecranon bursitis, triceps tendinopathy", "Fluctuant swelling"],
            ["Anterior", "Distal biceps rupture, pronator syndrome", "Weak supination, hook test"],
            ["Articular", "OA, RA, gout, septic arthritis", "Effusion, lost extension"],
          ],
        },
        {
          heading: "Tennis elbow versus radial tunnel syndrome",
          columns: ["Feature", "Tennis elbow", "Radial tunnel syndrome"],
          rows: [
            ["Tender site", "1-2 cm distal to epicondyle", "3-5 cm distal over supinator"],
            ["Provoking test", "Cozen, Mill", "Resisted supination, middle finger"],
            ["Weakness", "Pain-limited grip only", "None"],
            ["Nerve conduction", "Normal", "Usually normal"],
          ],
        },
      ],
      remember: [
        "Tennis elbow = ECRB tendinosis, not inflammation.",
        "Cozen resists, Mill stretches, Maudsley tests the middle finger.",
        "Steroid: best at 6 weeks, worst at 1 year.",
        "Load, don't rest - eccentric wrist extensor exercise.",
        "Lift with the palm up.",
        "Golfer's elbow plus ring-finger tingling = ulnar neuritis.",
        "Tender 3-5 cm distal with no weakness = radial tunnel.",
      ],
    },
  },
};

export default revision;
