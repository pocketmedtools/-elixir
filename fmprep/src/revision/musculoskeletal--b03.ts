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
};

export default revision;
