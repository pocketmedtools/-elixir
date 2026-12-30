import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-lumbar-canal-stenosis": {
    checked: "2026-12",
    updated: [
      "AAFP 2024 review: non-operative care first, MRI to confirm, epidural steroid for short-term relief only",
      "NORDSTEN-DS 5-year results (BMJ 2024): decompression alone non-inferior to added fusion in degenerative slip",
    ],
    master: {
      heading: "Lumbar canal stenosis in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Symptomatic narrowing of central canal, lateral recess or foramen compressing lumbosacral roots"],
        ["Cause", "Disc bulge, facet arthritis, thick ligamentum flavum; L4-L5 commonest; degenerative slip in women"],
        ["Mechanism", "Extension narrows, flexion widens; venous congestion of roots on walking"],
        ["Symptoms", "Bilateral buttock and leg heaviness on standing or walking; relief on sitting or stooping"],
        ["Signs", "Often normal at rest; stooped stance, wide gait, 30-second extension test; pulses normal"],
        ["Main mimic", "Vascular claudication: fixed distance, relief on standing, ABPI 0.90 or less"],
        ["Tests", "ABPI, standing X-ray; MRI if red flag, doubt or intervention planned"],
        ["First line", "Education, flexion-based exercise 6 weeks or more, cycling, walker, falls care"],
        ["Drugs", "Weak evidence; short trials only; no long-term opioid"],
        ["Injection", "Epidural steroid, relief about 3 weeks"],
        ["Surgery", "Disabling after 3-6 months with matching MRI; decompression, fusion only if unstable"],
        ["Emergency", "Bladder, bowel, saddle change or progressive weakness: same-day MRI"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Older adult with leg pain on walking",
        steps: [
          {
            label: "Ask what relieves it",
            detail: "Sitting or bending versus just standing still",
            tone: "decision",
          },
          {
            label: "Feel pulses, rotate hips, test plantars",
            detail: "Three quick checks for three mimics",
          },
          {
            label: "Measure ABPI",
            detail: "0.90 or less: arterial; over 1.40: toe pressure",
            tone: "decision",
          },
          {
            label: "Screen bladder, saddle sensation and power",
            detail: "Any change: same-day MRI",
            tone: "warn",
          },
          {
            label: "Clinical canal stenosis, no red flags",
            detail: "Start exercise; no immediate MRI",
            tone: "good",
          },
          {
            label: "Review at 6 weeks",
            detail: "MRI if severe and surgery is acceptable",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          {
            label: "Education and walking goal",
            detail: "Benign course, flexion postures",
          },
          {
            label: "Exercise 6 weeks or more",
            detail: "Core, hips, cycling, interval walking",
            tone: "good",
          },
          {
            label: "Aids and short analgesic trial",
            detail: "Walker; stop drugs that do not improve walking",
          },
          {
            label: "Epidural steroid in selected patients",
            detail: "Short-term relief, about 3 weeks",
          },
          {
            label: "Decompression",
            detail: "Disabling after 3-6 months with matching MRI",
            tone: "decision",
          },
          {
            label: "Add fusion only for instability or deformity",
            detail: "Not routine",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Neurogenic versus vascular claudication",
        columns: ["Feature", "Neurogenic", "Vascular"],
        rows: [
          ["Relief", "Sit or stoop", "Stand still"],
          ["Distance", "Variable", "Fixed"],
          ["Standing alone", "Painful", "Painless"],
          ["Cycling", "Tolerated", "Painful"],
          ["Pulses", "Normal", "Weak or absent"],
          ["Test", "MRI", "ABPI 0.90 or less"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Symptomatic narrowing** of the lumbar canal, lateral recess or foramen that compresses nerve roots.",
            "Usually presents **after 60 years**; onset before 50 suggests a congenitally narrow canal.",
            "**L4-L5** is the commonest level.",
            "MRI narrowing without symptoms is **common and not a disease**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Degenerative**: disc bulge, facet arthritis and thick ligamentum flavum.",
            "**Degenerative spondylolisthesis** of L4 on L5 is common in older women.",
            "Others: short pedicles, **achondroplasia**, previous surgery, Paget disease, fluorosis.",
            "Bilateral carpal tunnel plus stenosis in an older man: think **transthyretin amyloid**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Extension narrows** the canal; **flexion opens** it.",
            "Walking needs more root blood flow, but **venous congestion** prevents it.",
            "The cord ends at L1-L2, so signs are **lower motor neurone** only.",
            "Brisk reflexes mean disease **higher up** the spine.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Heaviness, numbness or pain in **buttocks and legs** on standing or walking.",
            "**Sitting or bending** relieves it; standing still does not.",
            "**Shopping-trolley sign**: walks further when leaning forward.",
            "Uphill and cycling are **easier** than walking downhill.",
            "Always ask about **bladder, bowel and saddle sensation**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Examination at rest is **often normal**; repeat after walking.",
            "**Extension for 30 seconds** may reproduce leg symptoms.",
            "Straight leg raise is **usually negative**.",
            "Check **pulses, hip rotation and plantars** in everyone.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**ABPI 0.90 or less** means peripheral arterial disease.",
            "ABPI **over 1.40** is unreliable; do toe pressure.",
            "**Standing X-ray** shows a slip that a supine scan may hide.",
            "**MRI** for red flags, doubt, or planned injection or surgery.",
            "Check HbA1c, vitamin B12, creatinine and ESR for mimics.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Explain that sudden paralysis is **rare** and many remain stable.",
            "**Flexion-based exercise** for at least 6 weeks, supervised at first.",
            "Use **cycling, interval walking and a walker**.",
            "Drugs have **weak evidence**; give a short trial with a stop date.",
            "Avoid bed rest, long-term belts and **long-term opioids**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Epidural steroid** gives modest relief for about 3 weeks.",
            "Surgery for **disabling symptoms after 3-6 months** with matching MRI.",
            "**Decompression alone** is usual; fusion is for instability or deformity.",
            "Surgery helps **leg pain more than back pain**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Cauda equina syndrome**: same-day MRI and surgical referral.",
            "Power **3/5 or less**, or worsening weakness: same-day referral.",
            "Fever, cancer or weight loss: look for **infection or metastasis**.",
            "Rest pain or foot ulcer: **limb-threatening ischaemia**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **6 weeks**, then every 3-6 months.",
            "Track **walking distance, power, falls and bladder** symptoms.",
            "Refer when walking stays unacceptable and the patient **would accept surgery**.",
            "**NORDSTEN-DS**: decompression alone matched fusion at 5 years.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and injections",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg-1 g oral 6-8 hourly, max 3 g in frail", "Short trial", "Liver injury"],
            ["Diclofenac 1% gel", "Topical 3-4 times daily", "1-2 weeks", "Skin rash"],
            ["Ibuprofen", "400 mg oral TDS after food", "5-7 days", "GI bleed, AKI; avoid in CKD and heart failure"],
            ["Gabapentin", "100-300 mg at night, up to 300 mg TDS", "Stop at 4-6 weeks if no gain", "Falls, sedation; adjust to eGFR"],
            ["Epidural steroid", "Specialist injection", "Relief about 3 weeks", "Glucose rise, infection, haematoma"],
          ],
        },
        {
          heading: "Mimics of canal stenosis",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Arterial disease", "Fixed distance, weak pulses", "ABPI"],
            ["Hip osteoarthritis", "Groin pain, lost internal rotation", "X-ray"],
            ["Diabetic neuropathy", "Constant stocking burning", "Monofilament"],
            ["Cervical myelopathy", "Brisk reflexes, clumsy hands", "MRI neck"],
            ["Disc prolapse", "Worse sitting, SLR positive", "MRI if deficit"],
          ],
        },
        {
          heading: "Grading of narrowing",
          columns: ["Measure", "Cut-off", "Meaning"],
          rows: [
            ["AP canal diameter", "Under 12 mm", "Relative stenosis"],
            ["AP canal diameter", "Under 10 mm", "Absolute stenosis"],
            ["Dural sac area", "Under 75 mm2", "Marked narrowing"],
            ["Schizas grade", "C or D", "Rootlets not separable: severe"],
          ],
        },
      ],
      remember: [
        "**Stand** still for vessels, **sit** for nerves.",
        "Cycles but cannot walk: **neurogenic**.",
        "Three checks: **pulses, hips, plantars**.",
        "Upgoing plantar is **never lumbar**.",
        "Treat the **walking distance, not the MRI**.",
        "**Legs improve more than back** after decompression.",
        "ABPI over 1.40 is **not normal**; do toe pressure.",
      ],
    },
  },
};

export default revision;
