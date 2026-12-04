import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-breath-holding-spells": {
    checked: "2026-10",
    updated: [
      "NICE NG217 Epilepsies (2022): use home video, no EEG to exclude epilepsy in suspected syncope or non-epileptic events, 12-lead ECG for cardiac causes.",
      "WHO haemoglobin cut-offs (2024): anaemia at 6-23 months is now Hb under 10.5 g/dL; 24-59 months stays under 11.0 g/dL.",
      "WHO ferritin guideline (2020): iron deficiency is ferritin under 12 microgram/L in under-5s, under 30 with inflammation.",
      "ILAE 2022: breath-holding spells and reflex anoxic seizures listed as mimics to exclude before an epilepsy syndrome.",
    ],
    master: {
      heading: "Breath-holding spells - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Involuntary reflex non-epileptic event: trigger, cry, apnoea, cyanosis or pallor, loss of consciousness, recovery under 1 minute"],
        ["Epidemiology", "About 5% of children; onset 6-18 months; peak 1-2 years; gone by 5-6 years; family history 20-35%"],
        ["Types", "Cyanotic 55-60% (anger, frustration); pallid 20% (pain, fright, head bump); mixed 20%"],
        ["Mechanism", "Cyanotic: expiratory apnoea with intrapulmonary shunt. Pallid: vagal bradycardia or asystole. Anoxia over 10-15 s gives jerks"],
        ["Risk factors", "Iron deficiency (with or without anaemia), family history, autonomic dysregulation"],
        ["History clues", "Clear trigger, colour change before jerks, never in sleep, brief tiredness only; ask for phone video"],
        ["Examination", "Normal between spells; look for pallor, growth, murmur, neurology, hearing"],
        ["Differentials", "Epilepsy, long QT and arrhythmia, tet spell, vasovagal syncope, choking, GER with Sandifer, tantrum"],
        ["Investigations", "Hb and ferritin in all; ECG for pallid, mixed or atypical spells; Holter if frequent pallid; EEG only if atypical"],
        ["OPD treatment", "Reassure, side position during spell, do not reinforce; oral iron 3 mg/kg/day (trials 5 mg/kg/day for 16 weeks); deworm"],
        ["Avoid", "Antiepileptics, routine EEG, shaking or splashing water during a spell"],
        ["Refractory", "Piracetam 40 mg/kg/day in 2 doses (specialist); pacemaker for documented prolonged asystole"],
        ["Prognosis", "Benign; no epilepsy, normal IQ; 17% of pallid later get vasovagal syncope"],
        ["Refer", "Abnormal ECG, sleep or exertional spells, onset under 6 months or after 6 years, regression, family history of sudden death"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Toddler with a blue or white spell - work-up",
        steps: [
          { label: "Take the sequence and watch a phone video", detail: "Trigger, cry, apnoea, colour change, limpness, jerks, recovery time", tone: "neutral" },
          { label: "Typical features present?", detail: "Trigger, age 6 months-6 years, colour before jerks, never in sleep, recovery under 1 minute", tone: "decision" },
          { label: "Atypical: no trigger, sleep, exercise, over 1 minute", detail: "ECG, consider EEG, refer to neurology or cardiology", tone: "warn" },
          { label: "Typical cyanotic spell", detail: "Haemogram and ferritin only", tone: "good" },
          { label: "Pallid or mixed spell", detail: "Haemogram, ferritin and 12-lead ECG (QTc over 460 ms abnormal); Holter if frequent", tone: "decision" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for breath-holding spells",
        steps: [
          { label: "Reassure and educate", detail: "Involuntary, harmless, no epilepsy, outgrown by 5-6 years", tone: "good" },
          { label: "First aid plan", detail: "Side position, safe surface, time it, nothing in mouth, no shaking or water" },
          { label: "Behavioural advice", detail: "Stay calm, do not reward the spell, consistent limits" },
          { label: "Oral iron and deworming", detail: "Elemental iron 3 mg/kg/day (trials 5 mg/kg/day for 16 weeks), even without anaemia; albendazole 400 mg" },
          { label: "Piracetam for refractory severe spells", detail: "40 mg/kg/day in 2 divided doses under paediatrician", tone: "decision" },
          { label: "Pacing for documented asystole", detail: "Paediatric cardiology; rare", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Breath-holding spell versus epileptic seizure",
        columns: ["Feature", "Breath-holding spell", "Epileptic seizure"],
        rows: [
          ["Trigger", "Always", "Usually none"],
          ["In sleep", "Never", "Often"],
          ["Sequence", "Colour change, then jerks", "Jerks, then cyanosis"],
          ["Duration", "Under 1 minute", "Often longer"],
          ["After event", "Quick recovery", "Postictal confusion"],
          ["Treatment", "Reassurance and iron", "Antiepileptic drug"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **breath-holding spell** is an involuntary reflex event, not epilepsy and not a deliberate tantrum.",
            "It affects about **5% of children** and starts at **6-18 months**.",
            "Spells peak at 1-2 years and stop in almost all by **5-6 years**.",
            "A **family history** is present in 20-35% of children.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Cyanotic** (55-60%) follows anger or frustration with vigorous crying.",
            "**Pallid** (about 20%) follows sudden pain or fright, often a minor head bump.",
            "**Mixed** spells show both features in the same child.",
            "Severe spells include tonic stiffening or jerks, called **anoxic seizures**.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "Cyanotic: **expiratory apnoea** raises chest pressure and causes intrapulmonary shunting and hypoxaemia.",
            "Pallid: an exaggerated **vagal reflex** causes bradycardia or brief asystole.",
            "Brain anoxia over 10-15 seconds causes limpness and then anoxic jerks.",
            "**Iron deficiency** impairs autonomic control and is the main modifiable factor.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Sequence: **trigger, cry, apnoea, colour change**, limpness, sometimes jerks, recovery.",
            "Recovery comes within a minute with only brief tiredness.",
            "Spells **never occur in sleep** and never without a trigger.",
            "Between spells examination is normal; look for **pallor** and a heart murmur.",
            "A **phone video** of the event is the best diagnostic tool.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Epilepsy**: no trigger, jerks before cyanosis, sleep events, postictal confusion.",
            "**Long QT**: collapse with exercise, swimming or startle, family history of sudden death.",
            "**Tet spell**: deep cyanosis with fast deep breathing, not apnoea, in cyanotic heart disease.",
            "Others: vasovagal syncope, choking, reflux with Sandifer posturing, temper tantrum.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Haemogram and ferritin** in every child with spells.",
            "WHO 2024: anaemia is Hb under **10.5 g/dL** at 6-23 months, under 11.0 at 24-59 months.",
            "Ferritin under **12 microgram/L** means iron deficiency; under 30 if CRP is raised.",
            "**12-lead ECG** for pallid, mixed or atypical spells; QTc over 460 ms is abnormal.",
            "**EEG is not routine**; use it only when epilepsy is genuinely suspected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Reassure** parents: harmless, no brain damage, no epilepsy, outgrown.",
            "During a spell lay the child **on the side** and wait; never shake or splash water.",
            "Do not reward the spell; keep **discipline consistent**.",
            "Give oral **iron 3 mg/kg/day**; trials used 5 mg/kg/day for 16 weeks.",
            "Iron cut spells in **88% versus 6%** on placebo, even without anaemia.",
            "**Antiepileptics are not indicated** for anoxic jerks.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Piracetam 40 mg/kg/day** in two doses for very frequent severe spells despite iron.",
            "**Holter monitoring** for frequent pallid spells to document asystole.",
            "**Cardiac pacing** only for severe pallid spells with proven prolonged asystole.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Prognosis is excellent; **17% of pallid** spells later become vasovagal syncope.",
            "Commonest harm is **injury from falls** and a wrong epilepsy label.",
            "Red flags: spell in sleep, with exercise, over 1 minute, or family sudden death.",
            "Refer if onset under 6 months, persistence after 6 years or **developmental regression**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **4 weeks**: expect Hb to rise by at least 1 g/dL on iron.",
            "Keep a **spell diary** and videos to judge response.",
            "Continue **Anemia Mukt Bharat** IFA syrup twice weekly after treatment.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in breath-holding spells",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Elemental iron", "3 mg/kg/day orally (trials 5 mg/kg/day)", "3 months after Hb normal; trials 16 weeks", "Dark stools, constipation, tooth staining; not for thalassaemia trait"],
            ["IFA syrup (AMB)", "20 mg iron + 100 microgram folic acid, 1 mL orally twice weekly", "6-59 months, ongoing prophylaxis", "Not a treatment dose"],
            ["Albendazole", "200 mg (1-2 years), 400 mg (over 2 years) orally once", "Every 6 months", "Mild abdominal pain"],
            ["Piracetam", "40 mg/kg/day orally in 2 doses", "2-3 month specialist trial", "Irritability, sleep upset; avoid in renal impairment"],
          ],
        },
        {
          heading: "Cyanotic versus pallid spell",
          columns: ["Feature", "Cyanotic", "Pallid"],
          rows: [
            ["Trigger", "Anger, frustration", "Pain, fright, head bump"],
            ["Crying", "Vigorous", "Brief or none"],
            ["Mechanism", "Expiratory apnoea, shunt", "Vagal bradycardia or asystole"],
            ["Pulse", "Normal or fast", "Slow or absent"],
            ["Extra test", "None beyond Hb and ferritin", "12-lead ECG, Holter if frequent"],
          ],
        },
        {
          heading: "BHS versus epilepsy versus cardiac syncope",
          columns: ["Feature", "BHS", "Epilepsy", "Cardiac syncope"],
          rows: [
            ["Trigger", "Emotion or pain", "None", "Exercise, swimming, startle"],
            ["In sleep", "Never", "Often", "Possible"],
            ["Sequence", "Colour then jerks", "Jerks then colour", "Sudden collapse"],
            ["Key test", "Hb, ferritin", "EEG", "ECG with QTc"],
          ],
        },
      ],
      remember: [
        "**Colour before convulsion** is BHS; convulsion before colour is epilepsy.",
        "**No trigger, no BHS** - and never in sleep.",
        "**TRAP**: Trigger, Recovery under a minute, Age 6 months-6 years, Preceding colour change.",
        "Pallid spell = vagal asystole, so always get an **ECG for long QT**.",
        "**Iron works even without anaemia** (Daoud RCT, 88% vs 6%).",
        "Anoxic jerks need **no antiepileptic and no EEG**.",
        "Best test of all: a **phone video** of the spell.",
      ],
    },
  },
};

export default revision;
