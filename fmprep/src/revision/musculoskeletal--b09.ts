import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-childhood-orthopaedics": {
    checked: "2026-10",
    updated: [
      "Indian DDH consensus 2022 (IAP, POSI and partners): repeat hip surveillance at immunisation visits, ultrasound not before 6 weeks for stable at-risk hips",
      "AAOS 2022: no universal ultrasound; image infants with breech, family history or past instability",
      "IAP vitamin D guideline 2022: rickets treated with daily 2000 IU (infants) or 3000 IU (older) for 12 weeks",
      "Cochrane 2022: insoles give little or no benefit in painless flexible flat foot",
    ],
    master: {
      heading: "Paediatric orthopaedics on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["First decision", "Physiological or pathological: age, symmetry, pain, progression, height"],
        ["DDH risk", "4 Fs: Female, First-born, Feet-first, Family history; tight swaddling"],
        ["DDH tests", "Barlow and Ortolani to 3 months; then limited abduction and Galeazzi; then Trendelenburg gait"],
        ["DDH imaging", "Ultrasound from 6 weeks to 4-6 months; AP pelvis after that"],
        ["DDH treatment", "0-6 months Pavlik harness; 6-18 months closed reduction and spica; over 18 months open reduction and osteotomy"],
        ["CTEV", "CAVE; Pirani 0-6; about 1.2 per 1000 births; half bilateral"],
        ["Ponseti", "Weekly casts x 5-6, Achilles tenotomy, 3-week cast, brace to 4-5 years"],
        ["Perthes", "Boy 4-8 years, painless limp, loss of internal rotation and abduction; containment"],
        ["Perthes outcome", "Good under 6 years; poor over 8 years or Herring C"],
        ["Knee alignment", "Varus at birth, straight by 2 years, maximum valgus 3-4 years, adult by 7-8 years"],
        ["Rickets", "ALP raised, cupping and fraying; cholecalciferol 2000 or 3000 IU daily x 12 weeks with calcium"],
        ["Flat foot", "Flexible and painless: reassure. Rigid or painful: coalition or vertical talus"],
        ["Programme", "RBSK screens for clubfoot and DDH; treatment through the DEIC"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hip surveillance in an Indian infant",
        caption: "Repeat the examination at every immunisation visit until the child walks normally",
        steps: [
          { label: "Examine hips at birth", detail: "Barlow, Ortolani, abduction, leg length" },
          { label: "Ortolani positive?", detail: "Refer to paediatric orthopaedics now; Pavlik harness", tone: "warn" },
          { label: "Barlow positive only?", detail: "Re-examine; ultrasound at 6 weeks", tone: "decision" },
          { label: "Normal but at risk?", detail: "Breech, family history, unsafe swaddling: ultrasound at or after 6 weeks", tone: "decision" },
          { label: "Normal and low risk", detail: "Check at 6, 10, 14 weeks and 6, 9, 12, 15, 18 months", tone: "good" },
          { label: "Limited abduction or limp at any visit", detail: "Radiograph after 4-6 months of age and refer", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Ponseti treatment of clubfoot",
        caption: "Correct in the order CAVE",
        steps: [
          { label: "Start in the first 1-2 weeks", detail: "Pirani score; check spine and hips" },
          { label: "Weekly above-knee casts, 5-6", detail: "Elevate the first ray, then abduct around the talar head" },
          { label: "Achilles tenotomy in 80-90%", detail: "Percutaneous, under local anaesthesia" },
          { label: "Final cast for 3 weeks", detail: "Tendon heals at its new length" },
          { label: "Foot abduction brace", detail: "23 hours a day for 3 months, then nights and naps to 4-5 years", tone: "good" },
          { label: "Relapse", detail: "Recast; later tibialis anterior transfer", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Bow legs or knock knees: reassure or investigate",
        root: "Child with leg deformity",
        arms: [
          { label: "Physiological", tone: "good", steps: ["Symmetrical and painless", "Varus under 2 years or valgus at 3-4 years", "Normal height", "Measure the gap; review every 6 months"] },
          { label: "Pathological", tone: "warn", steps: ["One-sided, progressive or short stature", "Varus after 2 years or valgus after 8 years", "Gap over 6 cm (varus) or 8 cm (valgus)", "Films, calcium, phosphate, ALP, vitamin D", "Rickets, Blount disease or dysplasia: treat and refer"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Most childhood leg and foot shapes are **normal variants** that correct with growth.",
            "**DDH** ranges from a shallow socket to a fully dislocated hip.",
            "**Clubfoot (CTEV)** affects about 1.2 per 1000 births; half are bilateral.",
            "**Perthes disease** is idiopathic avascular necrosis of the femoral head at 4-8 years.",
            "Perthes is much commoner on India's **western coastal plain** than on the east coast.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "DDH **4 Fs**: Female, First-born, Feet-first, Family history.",
            "**Tight straight-leg swaddling** raises DDH risk; astride carrying protects.",
            "Clubfoot is **idiopathic in about 80%**; exclude spina bifida and arthrogryposis.",
            "Perthes risk: boy, short stature, **delayed bone age**, passive smoking.",
            "Pathological bow legs: **rickets**, Blount disease, dysplasia, physeal damage.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The socket deepens only when the **head sits in it**; an early missed dislocation stays shallow.",
            "Adductors tighten by 3 months, so **limited abduction** replaces the clunk.",
            "In Perthes the dead head softens during revascularisation and **flattens unless contained**.",
            "Knees go from **varus at birth** to straight at 2 years and valgus at 3-4 years.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Clubfoot is **CAVE**: Cavus, Adductus, Varus, Equinus.",
            "**Pirani score 0-6**: three midfoot and three hindfoot signs.",
            "Graf **alpha angle 60 degrees or more** is a normal infant hip.",
            "**Herring A, B, C**: C means under half of lateral pillar height kept.",
            "Perthes stages: **sclerosis, fragmentation, reossification, healed**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Barlow** pushes back and dislocates; **Ortolani** lifts and reduces.",
            "A **clunk** counts; a high-pitched click is benign.",
            "After 3 months look for **limited abduction and Galeazzi sign**.",
            "Perthes loses **internal rotation and abduction** first.",
            "Flat foot: an **arch on tip-toe** means flexible and normal.",
            "True clubfoot **cannot be corrected by hand**; a postural foot can.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Hip **ultrasound from 6 weeks to 4-6 months**; radiograph after that.",
            "DDH film: **broken Shenton's line** and head outside the lower inner quadrant.",
            "Perthes: **AP and frog-leg lateral** films; early film may be normal.",
            "Rickets: **raised ALP**, cupping and fraying; vitamin D under 12 ng/mL is deficiency.",
            "Bilateral Perthes: check **TSH and sickle test**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Reassure** flexible flat foot, physiological bowing and growing pains; no insoles or special shoes.",
            "**Pavlik harness** under 6 months; stop if not reduced in 3-4 weeks.",
            "**Ponseti**: weekly casts, tenotomy, then brace to 4-5 years.",
            "Rickets: vitamin D **2000 IU (infant) or 3000 IU (older) daily for 12 weeks** plus calcium.",
            "Perthes: rest from running, analgesia and early referral for **containment**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "DDH at **6-18 months**: closed reduction and hip spica.",
            "DDH **after 18 months**: open reduction with femoral or pelvic osteotomy.",
            "Clubfoot relapse: recast, then **tibialis anterior transfer**.",
            "Perthes over 8 years with Herring B or B/C: **containment osteotomy**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Forced abduction causes **avascular necrosis**; hyperflexion causes femoral nerve palsy.",
            "Untreated DDH leads to **early hip osteoarthritis**.",
            "**Fever with a non-weight-bearing child** is septic arthritis until excluded.",
            "**Night pain, pallor or bruising**: think leukaemia.",
            "Unexplained fracture: consider **non-accidental injury**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Indian DDH consensus 2022**: hip check at every immunisation visit to 18 months.",
            "**AAOS 2022**: selective, not universal, ultrasound.",
            "**IAP 2022**: daily vitamin D preferred over large intermittent doses.",
            "**RBSK** lists clubfoot and DDH; refer through the DEIC.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cholecalciferol, treatment", "2000 IU/day under 1 year; 3000 IU/day older, oral", "12 weeks", "Hypercalcaemia in overdose"],
            ["Cholecalciferol, prevention", "400 IU/day oral", "Through infancy", "Use the right drops"],
            ["Elemental calcium", "About 500 mg/day oral", "With vitamin D", "Constipation"],
            ["Paracetamol", "15 mg/kg/dose oral every 6 hours as needed", "Short course", "Maximum 60 mg/kg/day"],
            ["Ibuprofen", "10 mg/kg/dose oral every 8 hours", "3-7 days", "Avoid in dehydration and dengue"],
          ],
        },
        {
          heading: "DDH, Perthes or SCFE",
          columns: ["Feature", "DDH", "Perthes", "SCFE"],
          rows: [
            ["Age", "0-2 years", "4-8 years", "10-16 years"],
            ["Child", "Breech first-born girl", "Small active boy", "Overweight adolescent"],
            ["Sign", "Limited abduction", "Lost internal rotation", "Obligatory external rotation"],
            ["Film", "Broken Shenton's line", "Dense flat head", "Klein's line misses head"],
            ["Treatment", "Harness or reduction", "Containment", "In-situ screw"],
          ],
        },
        {
          heading: "DDH treatment by age",
          columns: ["Age", "Imaging", "Treatment"],
          rows: [
            ["0-6 months", "Ultrasound", "Pavlik harness"],
            ["6-18 months", "Radiograph", "Closed reduction and spica"],
            ["Over 18 months", "Radiograph", "Open reduction and osteotomy"],
          ],
        },
      ],
      remember: [
        "**4 Fs** of DDH: Female, First-born, Feet-first, Family.",
        "**CAVE** is the deformity and the order of correction.",
        "**No brace, no cure** after Ponseti.",
        "**Knee pain in a child: examine the hip.**",
        "Ultrasound first, radiograph **after 4-6 months**.",
        "Correcting equinus first gives a **rocker-bottom foot**.",
        "**Under 6 good, over 8 bad** for Perthes.",
      ],
    },
  },
};

export default revision;
