import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-restless-legs": {
    checked: "2026-10",
    updated: [
      "AASM 2025: gabapentinoids and IV ferric carboxymaltose strongly recommended; dopamine agonists no longer for standard use.",
      "AASM 2025: give iron at ferritin 75 ng/mL or less or TSAT below 20%; IV iron only at 75-100; children below 50.",
      "Mayo/RLS Foundation 2026 algorithm: IV iron may be considered at ferritin 75-300 ng/mL if TSAT is below 45%.",
      "Mayo/RLS Foundation 2026 algorithm: lower dopamine agonist limits (pramipexole 0.5 mg, ropinirole 2 mg, rotigotine 3 mg).",
    ],
    master: {
      heading: "Restless legs syndrome - whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Urge to move the legs, worse at rest and in the evening, relieved by movement; also called Willis-Ekbom disease"],
        ["Burden", "Significant RLS about 3% of adults; Bengaluru 2.1%; Himalayan high altitude about 12%; dialysis 15-30%; pregnancy about 21%"],
        ["Causes", "Primary (familial; MEIS1, BTBD9) or secondary: iron deficiency, CKD, pregnancy, neuropathy, drugs"],
        ["Mechanism", "Brain iron deficiency disturbs dopamine; glutamate excess causes arousal; low adenosine tone"],
        ["Criteria", "URGES: Urge, Rest, Gets better with movement, Evening, Solely not another condition - all five"],
        ["Severity", "IRLS scale 0-40: mild 1-10, moderate 11-20, severe 21-30, very severe 31-40"],
        ["Differential", "Cramp, akathisia, neuropathy, arterial disease, venous disease, canal stenosis"],
        ["Tests", "Ferritin and TSAT in all; haemoglobin, eGFR, glucose, B12, TSH; no polysomnography"],
        ["Step 1", "Stop trigger drugs; less caffeine and alcohol; exercise; treat sleep apnoea"],
        ["Step 2", "Iron: oral if ferritin 75 or less or TSAT below 20%; IV ferric carboxymaltose 1,000 mg if oral fails or ferritin 75-100"],
        ["Step 3", "Gabapentin 300 mg up to 1,200-1,800 mg, or pregabalin 75 mg up to about 300 mg, at night"],
        ["Step 4", "Specialist: low-dose dopamine agonist or low-dose opioid in selected patients"],
        ["Augmentation", "Earlier, stronger, wider symptoms; never raise the dose; iron, add another class, wean slowly"],
        ["CKD", "IV iron sucrose if ferritin below 200 and TSAT below 20%; gabapentin 100 mg after dialysis"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing restless legs syndrome",
        caption: "History makes the diagnosis; tests find the cause",
        steps: [
          { label: "Evening leg discomfort or insomnia", detail: "Ask the single screening question about restless feelings relieved by walking", tone: "neutral" },
          { label: "Are all five URGES criteria met?", detail: "Urge, Rest, Gets better with movement, Evening, not Solely another condition", tone: "decision" },
          { label: "Exclude mimics", detail: "Hard muscle: cramp. Dopamine blocker: akathisia. Absent pulses: arterial. Sensory loss: neuropathy", tone: "warn" },
          { label: "Look for triggers", detail: "Antihistamine, metoclopramide, SSRI, mirtazapine, antipsychotic, pregnancy, CKD, blood loss", tone: "neutral" },
          { label: "Send ferritin and TSAT", detail: "Morning, fasting, off iron for 24 hours. Add haemoglobin, eGFR, glucose, B12, TSH", tone: "neutral" },
          { label: "Classify", detail: "Chronic-persistent: twice a week or more. Intermittent: less than twice a week", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        caption: "Iron first, gabapentinoid next, dopamine agonist last",
        steps: [
          { label: "Remove triggers and advise on sleep", detail: "Stop culprit drugs; less caffeine and alcohol; exercise; treat sleep apnoea", tone: "good" },
          { label: "Correct iron", detail: "Ferritin 75 or less or TSAT below 20%: oral iron. Ferritin 75-100 or oral failure: IV ferric carboxymaltose 1,000 mg", tone: "good" },
          { label: "Gabapentinoid at night", detail: "Gabapentin 300 mg to 1,200-1,800 mg, or pregabalin 75 mg to about 300 mg; lower in elderly and CKD", tone: "neutral" },
          { label: "Change or combine", detail: "Try the other gabapentinoid; recheck iron and adherence; nerve stimulation if available", tone: "neutral" },
          { label: "Selected dopamine agonist", detail: "Pramipexole 0.125 mg, maximum 0.5 mg; ask about impulse control and augmentation", tone: "warn" },
          { label: "Low-dose opioid by a specialist", detail: "Methadone 2.5-20 mg or buprenorphine from 0.5 mg a day; refractory RLS only", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "What to do with the iron result",
        root: "Ferritin and TSAT",
        arms: [
          { label: "Ferritin 75 or less, or TSAT below 20%", tone: "good", steps: ["Oral ferrous sulphate daily or alternate days", "Find the cause of iron loss", "Recheck at 3 months"] },
          { label: "Ferritin 75-100 ng/mL", tone: "decision", steps: ["Oral iron is poorly absorbed", "IV ferric carboxymaltose 1,000 mg", "Recheck at 8-12 weeks"] },
          { label: "Ferritin 100-300, TSAT below 45%", tone: "neutral", steps: ["AASM 2025: not advised", "2026 algorithm: IV iron may be considered", "Usually start a gabapentinoid"] },
          { label: "TSAT 45% or more", tone: "warn", steps: ["Do not give iron", "Look for iron overload", "Start a gabapentinoid"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**RLS (Willis-Ekbom disease)** is an urge to move the legs, worse at rest and at night, relieved by movement.",
            "Clinically significant RLS affects about **3% of adults**; women about twice as often as men.",
            "**India**: 2.1% in Bengaluru, but about 12% at high altitude in the Himalaya.",
            "It affects **15-30% of dialysis patients** and about **21% of pregnant women**.",
            "**Insomnia** is the usual complaint, so ask about the legs in every poor sleeper.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Primary RLS** is familial, starts before 45 and progresses slowly; genes include MEIS1 and BTBD9.",
            "**Iron deficiency** is the main reversible cause, even with a normal haemoglobin.",
            "Other causes are **CKD, pregnancy and peripheral neuropathy**.",
            "**Culprit drugs**: antihistamines, metoclopramide, antipsychotics, SSRIs, SNRIs, tricyclics, mirtazapine and lithium.",
            "Alcohol, caffeine, long sitting and **sleep apnoea** make it worse.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Low brain iron** is the central problem, even when serum ferritin looks normal.",
            "Iron is needed by **tyrosine hydroxylase**, so dopamine signalling is disturbed.",
            "Dopamine falls in the evening, which explains the **night-time pattern**.",
            "**Glutamate excess** keeps the brain alert; gabapentinoids reduce its release.",
            "Too much dopamine drug over time causes **augmentation**.",
            "There is **no nigral cell loss**, so RLS does not become Parkinson disease.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "All **five URGES criteria** are needed: Urge, Rest, Gets better, Evening, Solely not another condition.",
            "The feeling is deep, creeping or pulling, between knee and ankle, and usually **bilateral**.",
            "The bed partner may report **kicking**, which suggests periodic limb movements.",
            "**DSM-5** needs symptoms on 3 nights a week for 3 months.",
            "The **IRLS scale** runs 0-40: mild to 10, moderate to 20, severe to 30, then very severe.",
            "**Examination is normal** in primary RLS; look for pallor, neuropathy, pulses and oedema.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Cramp**: sudden pain with a hard muscle, relieved by stretching.",
            "**Akathisia**: whole-body restlessness on a dopamine blocker, with no evening pattern.",
            "**Neuropathy**: burning feet with sensory loss, not relieved by walking.",
            "**Arterial disease**: walking brings on the pain and rest relieves it.",
            "**Venous disease**: heaviness after standing, relieved by raising the legs.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Send **ferritin and transferrin saturation** in every patient.",
            "Sample in the morning, fasting, and off iron for 24 hours.",
            "**Ferritin rises with inflammation**, so always read it with TSAT.",
            "Add haemoglobin, eGFR, glucose, B12, TSH and a pregnancy test if relevant.",
            "If iron is low, **find the source of blood loss**.",
            "**Polysomnography is not needed** unless sleep apnoea is suspected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Stop trigger drugs; use **ondansetron or domperidone** for vomiting.",
            "Advise regular sleep, exercise, stretching, and less caffeine and alcohol.",
            "**Oral iron** if ferritin is 75 ng/mL or less, or TSAT below 20%.",
            "**IV ferric carboxymaltose 1,000 mg** if oral iron fails or ferritin is 75-100.",
            "**Gabapentin** 300 mg at night, rising to 1,200-1,800 mg a day.",
            "**Pregabalin** 75 mg at night, usually about 300 mg a day.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Dopamine agonists** are not for standard use; keep pramipexole at or below 0.5 mg a day.",
            "Ask about **gambling, shopping and hypersexuality** at every visit.",
            "**Augmentation** means symptoms come earlier, are stronger, or spread to the arms.",
            "**Never raise the dose** in augmentation; check iron, add another class, then wean slowly.",
            "**Low-dose methadone or buprenorphine** is for refractory RLS under a specialist.",
            "**Clonazepam and cabergoline** should not be used to treat RLS.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Dialysis**: IV iron sucrose if ferritin is below 200 and TSAT below 20%.",
            "**Dialysis**: gabapentin 100 mg after each session, rarely above 300 mg.",
            "**Pregnancy**: treat iron deficiency; IV iron only after the first trimester; symptoms settle after delivery.",
            "**Children**: oral iron if ferritin is below 50 ng/mL.",
            "**Elderly**: gabapentin 100 mg or pregabalin 50 mg to start; watch for falls.",
            "**Inpatients**: continue evening doses; avoid metoclopramide, promethazine and haloperidol.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **4-6 weeks**; repeat ferritin and TSAT at 3 months.",
            "**Refer** for doubtful diagnosis, augmentation, refractory disease or need for opioids.",
            "Same-day help for **suicidal thoughts**, severe anaemia or gabapentin toxicity in CKD.",
            "**AASM 2025** put gabapentinoids first and moved dopamine agonists down.",
            "The **2026 algorithm** widens IV iron to ferritin 75-300 if TSAT is below 45%.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for restless legs syndrome",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ferrous sulphate", "325 mg (65 mg elemental) oral, daily or alternate days", "Recheck at 3 months", "Constipation; not if TSAT is 45% or more"],
            ["Ferric carboxymaltose", "1,000 mg IV", "Single course; recheck at 8-12 weeks", "Low phosphate, rare anaphylaxis; not in first trimester"],
            ["Gabapentin", "300 mg oral at night; 1,200-1,800 mg a day", "Long term, review regularly", "Sedation, falls; cut dose in CKD"],
            ["Pregabalin", "75 mg oral at night; about 300 mg a day", "Long term, review regularly", "Weight gain, oedema, misuse; cut dose in CKD"],
            ["Pramipexole", "0.125 mg oral 2 h before symptoms; maximum 0.5 mg", "Selected patients only", "Augmentation, impulse control disorder"],
            ["Levodopa-carbidopa", "100/25 mg oral as needed", "Intermittent use only", "Highest augmentation risk"],
            ["Methadone", "2.5-20 mg oral a day", "Specialist, refractory RLS", "QT prolongation, respiratory depression, dependence"],
          ],
        },
        {
          heading: "RLS and its mimics",
          columns: ["Condition", "Walking", "Clue"],
          rows: [
            ["Restless legs", "Relieves", "Evening urge, normal examination"],
            ["Leg cramp", "Stretching relieves", "Hard, tender muscle"],
            ["Akathisia", "Partial relief", "On a dopamine blocker"],
            ["Neuropathy", "No change", "Stocking sensory loss"],
            ["Arterial disease", "Worsens", "Absent pulses"],
            ["Canal stenosis", "Worsens", "Eased by bending forward"],
          ],
        },
        {
          heading: "Iron cut-offs in RLS",
          columns: ["Group", "Result", "Action"],
          rows: [
            ["Adult", "Ferritin 75 ng/mL or less, or TSAT below 20%", "Oral or IV iron"],
            ["Adult", "Ferritin 75-100 ng/mL", "IV iron"],
            ["Child", "Ferritin below 50 ng/mL", "Iron"],
            ["Dialysis", "Ferritin below 200 and TSAT below 20%", "IV iron sucrose"],
            ["Any", "TSAT 45% or more", "No iron"],
          ],
        },
      ],
      remember: [
        "**URGES**: Urge, Rest, Gets better, Evening, Solely not another condition.",
        "**Ferritin 75, not 15** in RLS.",
        "**Augmentation = earlier, stronger, wider.** Never raise the dose.",
        "**Walking relieves RLS and worsens claudication.**",
        "**Iron, then gabapentinoid, then specialist.** Dopamine agonists are not first line now.",
        "**Metoclopramide and antihistamines** are classic exam culprits.",
        "**Periodic limb movements** support RLS but do not prove it.",
      ],
    },
  },
};

export default revision;
