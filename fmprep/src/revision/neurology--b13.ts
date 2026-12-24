import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-snakebite-neurotoxic": {
    checked: "2026-12",
    updated: [
      "NAPSE 2024: national snakebite action plan with surveillance and reporting",
      "UP Snakebite STG 2024: atropine 0.6 mg plus neostigmine 1.5 mg IV, and a warning against excess ASV",
      "BRAVO 2024: oral varespladib did not meet its primary endpoint; not standard care",
    ],
    master: {
      heading: "Neurotoxic envenomation on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acute descending flaccid paralysis with clear mind from venom at the neuromuscular junction"],
        ["Snakes", "Cobra and common krait; Russell's viper in some regions"],
        ["Mechanism", "Cobra: postsynaptic competitive block. Krait: presynaptic terminal destruction"],
        ["First signs", "Ptosis, blurred vision, diplopia, then dysphagia and nasal voice"],
        ["Danger signs", "Pooled saliva, broken neck sign, breath count under 20, paradoxical breathing"],
        ["Tests", "Clinical diagnosis; 20WBCT, ABG, sodium, potassium, ECG"],
        ["Step 1", "Suction, oxygen, bag-valve-mask, early intubation"],
        ["Step 2", "ASV 10 vials IV over about 1 hour; same in children; no skin test"],
        ["Step 3", "Atropine 0.6 mg then neostigmine 1.5 mg IV if cobra or unknown; not in confirmed krait"],
        ["Repeat", "Second 10 vials at 1-2 hours if no better; maximum 20 vials"],
        ["Ventilation", "Cobra 1-2 days, krait several days; full recovery expected"],
        ["Traps", "Fixed pupils are not brain death; oxygen hides CO2 retention"],
        ["Prevention", "Cot, tucked-in mosquito net, torch, rodent control"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Unexplained ptosis at dawn: reaching the diagnosis",
        steps: [
          { label: "Ptosis, diplopia or bulbar signs, clear mind", tone: "warn", detail: "Check airway and breath count first" },
          { label: "Floor sleeping, night onset, abdominal pain?", tone: "decision", detail: "Yes: krait until proved otherwise, even with no bite mark" },
          { label: "Look at pupils and secretions", detail: "Pinpoint and wet: organophosphate. Large and dry: krait or botulism" },
          { label: "Local swelling and 20WBCT", tone: "decision", detail: "Swelling: cobra. No swelling: krait. Blood not clotting: Russell's viper" },
          { label: "Treat as neurotoxic envenomation", tone: "good", detail: "ASV 10 vials; do not wait for tests" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for neuroparalysis",
        steps: [
          { label: "Airway", tone: "warn", detail: "Suction, oxygen, bag-valve-mask; nil by mouth" },
          { label: "ASV 10 vials IV", detail: "About 1 hour; adrenaline 0.5 mg IM drawn up" },
          { label: "Atropine 0.6 mg + neostigmine 1.5 mg IV", tone: "decision", detail: "Cobra or unknown; if better, 0.5 mg every 30 min for 5 doses" },
          { label: "Reassess at 1-2 hours", tone: "decision", detail: "No better or worse: second and last 10 vials" },
          { label: "Intubate and ventilate", tone: "warn", detail: "Pooling, vital capacity under 15 mL/kg, PaCO2 over 45 mmHg" },
          { label: "Wean", tone: "good", detail: "Neck lift 5 seconds, strong cough, swallows saliva" },
        ],
      },
      {
        kind: "compare",
        heading: "Cobra versus krait",
        columns: ["Feature", "Cobra", "Krait"],
        rows: [
          ["Pain and swelling", "Marked, may necrose", "Little or none"],
          ["Onset", "Minutes to 3 hours", "Often 6-12 hours"],
          ["Block", "Postsynaptic", "Presynaptic"],
          ["Neostigmine", "Helps", "No benefit"],
          ["Ventilation", "Hours to 2 days", "Several days or more"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Descending flaccid paralysis with a clear mind** after an elapid bite.", "Main snakes are the **common krait** and the **spectacled cobra**.", "Death is from **respiratory paralysis**, often before reaching a ventilator.", "Any ptosis after a bite counts as **systemic envenomation**."] },
        { title: "Pathophysiology", points: ["**Cobra toxin** blocks the postsynaptic acetylcholine receptor, like curare.", "**Krait toxin** destroys the presynaptic nerve ending.", "ASV binds only venom still in the blood, so give it early.", "Krait recovery needs the terminals to **regrow over days**.", "Eye muscles fail first and the **diaphragm fails last**."] },
        { title: "Clinical features", points: ["**5 Ds**: diplopia, dysarthria, dysphonia, dysphagia, dyspnoea.", "**2 Ps**: ptosis and paralysis.", "Krait: woke at night with **abdominal pain**, no bite mark.", "Cobra: painful swollen bite, then ptosis **within about 3 hours**."] },
        { title: "Examination", points: ["Measure the **lid gap in mm** and repeat it.", "**Broken neck sign** means respiratory failure is near.", "A **single breath count under 20** or falling is worrying.", "Pooled saliva and a nasal voice mean the airway is unsafe.", "Sensation stays **normal**."] },
        { title: "Differential diagnosis", points: ["**Organophosphate**: pinpoint pupils, secretions, fasciculation.", "**Botulism**: dry mouth, constipation, several people ill.", "**Guillain-Barre**: ascending, reflexes lost, over days.", "**Hypokalaemic paralysis** spares eyes and swallowing.", "**Myasthenia**: long history, normal pupils."] },
        { title: "Investigations", points: ["The diagnosis is **clinical**; never wait for tests.", "Do the **20WBCT** in every bite.", "**PaCO2 over 45 mmHg** means ventilatory failure.", "Check **sodium and potassium daily** in krait bite."] },
        { title: "Treatment - first line", points: ["**Airway first**: suction, oxygen, bag-valve-mask.", "**ASV 10 vials IV** over about 1 hour, same dose in children.", "No skin test; keep **adrenaline 0.5 mg IM** ready.", "**Atropine 0.6 mg then neostigmine 1.5 mg IV** if cobra or unknown.", "If it works, give 0.5 mg every 30 minutes for 5 doses."] },
        { title: "Inpatient / emergency care", points: ["Repeat **10 vials once** at 1-2 hours if no better.", "**Never exceed 20 vials** for a neurotoxic bite.", "Intubate early for pooling or a vital capacity under **15 mL/kg**.", "Ventilate for days if needed; **full recovery is the rule**.", "The patient is awake: **sedate, treat pain and talk to him**."] },
        { title: "Complications and red flags", points: ["**Hypoxic brain injury** causes most permanent disability.", "Watch for **aspiration pneumonia**.", "**Fixed pupils are not brain death** in krait bite.", "Too much neostigmine causes secretions, wheeze and bradycardia."] },
        { title: "Latest updates", points: ["**NAPSE 2024** is the national snakebite action plan.", "**MoHFW 2017** advises no neostigmine in confirmed krait bite.", "**Varespladib** failed its main endpoint in BRAVO 2024; still under trial.", "Prevent krait bite with a **cot and tucked-in net**."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Polyvalent ASV", "10 vials IV", "About 1 hour; repeat once; maximum 20 vials", "Anaphylaxis, serum sickness"],
            ["Atropine", "0.6 mg IV; child 0.05 mg/kg", "Before neostigmine", "Tachycardia"],
            ["Neostigmine", "1.5 mg IV; child 0.04 mg/kg", "Then 0.5 mg every 30 min for 5 doses if better", "Bradycardia, bronchospasm; not in confirmed krait"],
            ["Adrenaline 1:1000", "0.5 mg IM; child 0.01 mg/kg", "Repeat every 5-10 min if needed", "Tremor, palpitation"],
          ],
        },
        {
          heading: "Pupils and pattern",
          columns: ["Condition", "Pupils", "Clue"],
          rows: [
            ["Krait", "Large, sluggish", "Night bite, abdominal pain"],
            ["Organophosphate", "Pinpoint", "Secretions, fasciculation"],
            ["Botulism", "Large", "Dry mouth, shared food"],
            ["Myasthenia", "Normal", "Fatigable for weeks"],
          ],
        },
        {
          heading: "When to ventilate",
          columns: ["Test", "Prepare", "Act"],
          rows: [
            ["Breath count", "Under 20", "Under 10-15 or falling fast"],
            ["Vital capacity", "15-20 mL/kg", "Under 15 mL/kg"],
            ["PaCO2", "Normal despite fast breathing", "Over 45 mmHg"],
            ["Swallow", "Nasal voice", "Pooled saliva"],
          ],
        },
      ],
      remember: [
        "**Airway, ASV, Atropine-neostigmine** - three As in order.",
        "Cobra is curable with neostigmine; krait keeps you on the ventilator.",
        "**10 plus 10, then stop.**",
        "Ptosis is first in and last out.",
        "No swelling plus paralysis is krait.",
        "Bleeding plus ptosis is Russell's viper.",
        "Fixed pupils after krait bite: keep ventilating.",
      ],
    },
  },
};

export default revision;
