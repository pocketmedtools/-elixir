import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-childhood-poisoning": {
    checked: "2026-10",
    updated: [
      "ESPGHAN position paper on button battery ingestion 2021: oesophageal removal within 2 hours, honey/sucralfate mitigation, endoscopy for gastric cells 20 mm or larger in under-5s.",
      "NASPGHAN button battery algorithm 2021: CT/MRI after removal when injury is deep, to look for vascular injury.",
      "US Reese's Law 2022 and CPSC rule 2023: child-resistant battery compartments and warnings.",
      "US/Canada acetaminophen poisoning consensus statement 2023: 150 mg/L 4-hour line, two-bag NAC regimens accepted.",
      "WHO Global Status Report on Drowning Prevention 2024: drowning a leading killer at 1-4 years.",
      "NAPSE 2024: national action plan to halve snakebite deaths by 2030.",
    ],
    master: {
      heading: "Master revision table - Poisoning and accidents in children",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Mostly **unintentional exploratory ingestion at 1-5 years**; adolescents **intentional**; India: **kerosene, iron, pesticides, corrosives, drugs**."],
        ["General principles", "**ABCDE, glucose**, five Ws, worst-case dose, **toxidrome**, selective decontamination, antidote, observe, safeguard."],
        ["Decontamination", "No emesis (ipecac obsolete); **charcoal 1 g/kg within 1 h**; not for **PHAILS**; **WBI** for iron, lithium, packets."],
        ["Kerosene", "**Aspiration** (low viscosity, surface tension); cough, tachypnoea; **CXR at 6 h**; no lavage, charcoal, steroids or antibiotics; oxygen, CPAP."],
        ["Iron dose", "Elemental: sulphate **20%**, fumarate **33%**, gluconate **12%**; under **20 mg/kg** safe, over **60** systemic, over **120** lethal."],
        ["Iron stages", "**GI 0-6 h, latent 6-24 h, shock-acidosis 6-72 h, hepatic 12-96 h, pyloric stricture 2-8 weeks**."],
        ["Iron treatment", "Serum iron 4-6 h **over 500 microgram/dL**; fluids, WBI, **desferrioxamine 15 mg/kg/h IV**, vin rose urine, avoid beyond 24 h (ARDS)."],
        ["Button battery", "**20 mm lithium**; hydroxide burn in **2 h**; **double-ring sign**; honey **10 mL every 10 min x6** (age 1+, within 12 h); remove oesophageal battery **within 2 h**."],
        ["Gastric battery", "Endoscopy if **under 5 y and 20 mm or larger** or symptomatic; else X-ray in **7-14 days**; nose/ear: **no drops**."],
        ["Other antidotes", "**NAC** for paracetamol (150 mg/kg toxic), **atropine 0.02 mg/kg + pralidoxime** for OP, **naloxone 0.1 mg/kg** for opioid."],
        ["Accidents", "Drowning **5 rescue breaths** then 15:2; burns **cool water 20 min**; dog bite wash **15 min** + PEP; scorpion **prazosin**."],
        ["Prevention", "**Haddon matrix**, three Es (engineering best), locked storage, original containers, child-resistant packs, IFA counselling."],
        ["Latest", "**ESPGHAN 2021, NASPGHAN 2021**, Reese's Law 2022, **NAC consensus 2023**, WHO drowning report 2024."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Kerosene (hydrocarbon) ingestion",
        caption: "The danger is aspiration - nothing that makes the child vomit.",
        steps: [
          { label: "History: kerosene drunk, cough or gag?", tone: "decision", detail: "Cough at ingestion marks aspiration" },
          { label: "No emesis, no lavage, no charcoal", tone: "warn", detail: "Remove soaked clothes, wash skin" },
          { label: "ABC, SpO2, respiratory rate", detail: "Oxygen to keep SpO2 at or above 94%" },
          { label: "Observe and chest X-ray at about 6 hours", tone: "decision", detail: "Early films may be normal" },
          { label: "Asymptomatic and normal film: discharge", tone: "good", detail: "Safety counselling, review if fever or breathlessness" },
          { label: "Symptoms or infiltrates: admit", tone: "warn", detail: "Oxygen, CPAP or ventilation; no steroids or prophylactic antibiotics" },
        ],
      },
      {
        kind: "ladder",
        heading: "Iron poisoning - escalation by dose and toxicity",
        steps: [
          { label: "Under 20 mg/kg elemental, asymptomatic", tone: "good", detail: "Observe 6 hours, counsel" },
          { label: "20-60 mg/kg or GI symptoms", detail: "Admit, serum iron at 4-6 h, abdominal X-ray, IV fluids" },
          { label: "Tablets on X-ray", tone: "decision", detail: "Whole bowel irrigation with PEG-ELS" },
          { label: "Serum iron over 500, shock, acidosis, coma", tone: "warn", detail: "Desferrioxamine 15 mg/kg/h IV" },
          { label: "Liver failure or ARDS", tone: "warn", detail: "PICU; monitor INR, glucose; follow for pyloric stricture at 2-8 weeks" },
        ],
      },
      {
        kind: "branch",
        heading: "Suspected button battery ingestion - act by location",
        root: "X-ray neck to anus (AP and lateral)",
        arms: [
          {
            label: "Oesophagus",
            tone: "warn",
            steps: [
              "Emergency endoscopic removal, ideally within 2 hours",
              "Honey 10 mL every 10 min (age 1+) or sucralfate while waiting",
              "Grade injury; CT/MRI if deep",
              "Watch for haematemesis up to 4 weeks",
            ],
          },
          {
            label: "Stomach or beyond",
            tone: "decision",
            steps: [
              "Endoscopy if under 5 years and 20 mm or larger, or symptoms",
              "Otherwise repeat X-ray in 7-14 days",
              "Return at once for pain, vomiting, blood",
            ],
          },
          {
            label: "Nose or ear",
            tone: "warn",
            steps: ["Urgent removal within hours", "No drops", "ENT review for septal or canal injury"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Childhood poisoning is mostly **unintentional exploratory ingestion** at 1-5 years.",
            "Adolescent poisoning is more often **intentional self-harm** and needs psychiatric review.",
            "In India the common agents are **kerosene, iron, pesticides, corrosives** and household medicines.",
            "**Drowning** is a leading cause of injury death at 1-4 years (WHO 2024).",
            "Most ingestions are small; deaths come from hydrocarbons, iron, OP, corrosives, batteries and opioids.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Kerosene in soft-drink bottles** is the classic Indian cause.",
            "The mother's **red IFA tablets** look like sweets and cause iron poisoning.",
            "**20 mm lithium coin cells** from remotes cause the worst battery injuries.",
            "Family stress, visitors with medicines, house moves and a previous ingestion raise risk.",
            "Poisoning in an infant or without a clear story suggests **abuse or neglect**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Kerosene harms by **aspiration**: low viscosity and surface tension let it spread in airways.",
            "It dissolves **surfactant**, causing collapse, hypoxaemia and chemical pneumonitis.",
            "Iron **corrodes the gut**, then poisons mitochondria, causing lactic acidosis and shock.",
            "Portal iron causes **periportal liver necrosis**; healing gives pyloric stricture.",
            "A lodged battery makes **hydroxide** at its negative pole; the burn starts within 2 hours.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask **what, when, how much, who saw** and what first aid was done.",
            "Kerosene: **cough and choking**, tachypnoea, crepitations, fever, drowsiness.",
            "Iron: vomiting, haematemesis, then a **deceptive latent phase**, then shock and acidosis.",
            "Battery: often unwitnessed; **drooling, feed refusal, dysphagia**, stridor, later haematemesis.",
            "Use **toxidromes**: OP gives miosis and secretions; Datura gives dry hot skin and dilated pupils.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Kerosene: **chest X-ray at about 6 hours**.",
            "Iron: **serum iron at 4-6 hours**; over 500 microgram/dL is severe.",
            "Iron: abdominal X-ray shows **radio-opaque tablets**.",
            "Battery: X-ray neck to anus; **double-ring sign** on AP, step-off on lateral.",
            "Paracetamol: 4-hour level; treat at **150 mg/L** (UK line 100 mg/L).",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**No induced vomiting**; ipecac is obsolete.",
            "**Activated charcoal 1 g/kg** within 1 hour for bound drugs only.",
            "Charcoal does not bind **PHAILS**: pesticides, hydrocarbons, acids/alkalis, iron, lithium, solvents.",
            "Kerosene: **no lavage, no charcoal**, oxygen, observe 6 hours.",
            "Battery: **honey 10 mL every 10 minutes**, up to 6 doses, if 1 year or older and within 12 hours.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Iron systemic toxicity: **desferrioxamine 15 mg/kg/hour IV**; urine turns vin rose.",
            "Avoid desferrioxamine beyond **24 hours** because of ARDS risk.",
            "**Whole bowel irrigation** with PEG-ELS when iron tablets are seen on X-ray.",
            "Oesophageal battery: **endoscopic removal within 2 hours**.",
            "Kerosene pneumonitis: oxygen, CPAP; **no steroids or prophylactic antibiotics**.",
            "OP: **atropine 0.02 mg/kg**, doubling, plus pralidoxime 25-50 mg/kg then infusion.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Kerosene: ARDS, **pneumatocele**, pneumothorax, secondary pneumonia.",
            "Iron: shock, liver failure, **pyloric stricture** at 2-8 weeks.",
            "Battery: perforation, TEF, **aorto-oesophageal fistula** up to 4 weeks later.",
            "Any seizure, coma, arrhythmia or acidosis means **PICU referral**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Gastric battery: endoscopy if **under 5 years and 20 mm or larger**, else X-ray in 7-14 days.",
            "Nose or ear battery: **urgent removal, no drops**.",
            "Every poisoning visit is a **safety-counselling visit**.",
            "Adolescent self-poisoning: psychiatric assessment and **Tele-MANAS 14416**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESPGHAN 2021** and **NASPGHAN 2021** button battery guidance.",
            "**Reese's Law 2022** mandates secured battery compartments in the USA.",
            "**NAC consensus 2023** accepts two-bag regimens for paracetamol.",
            "Prevention follows the **Haddon matrix**; engineering such as child-resistant packs works best.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antidotes and decontamination",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Activated charcoal", "1 g/kg oral or NG, max 50 g", "Single dose within 1 h", "Aspiration; not for hydrocarbons, corrosives, iron, lithium"],
            ["Desferrioxamine", "15 mg/kg/hour IV", "Until acidosis clears; avoid beyond 24 h", "Hypotension if fast, ARDS, Yersinia; vin rose urine"],
            ["PEG-ELS (WBI)", "500 mL/h (9 mo-6 y), 1000 mL/h (6-12 y)", "Until effluent clear", "Not in ileus, perforation, unprotected airway"],
            ["N-acetylcysteine", "150 mg/kg 1 h, 50 mg/kg 4 h, 100 mg/kg 16 h IV", "21 h, extend if needed", "Anaphylactoid reaction; pause and slow"],
            ["Atropine", "0.02 mg/kg IV (min 0.1 mg), double every 5 min", "Until chest dry, then infusion", "Over-atropinisation: fever, delirium"],
            ["Honey / sucralfate", "Honey 10 mL every 10 min x6; sucralfate 1 g every 10 min x3", "Within 12 h of battery ingestion", "Not under 1 year (honey); never delay endoscopy"],
          ],
        },
        {
          heading: "Iron poisoning stages",
          columns: ["Stage", "Time", "Features"],
          rows: [
            ["I GI", "0-6 h", "Vomiting, haematemesis, diarrhoea"],
            ["II Latent", "6-24 h", "Looks better - a trap"],
            ["III Shock", "6-72 h", "Shock, metabolic acidosis, coma"],
            ["IV Hepatic", "12-96 h", "Liver necrosis, bleeding, hypoglycaemia"],
            ["V Stricture", "2-8 weeks", "Gastric outlet obstruction"],
          ],
        },
        {
          heading: "Battery versus coin on X-ray",
          columns: ["Feature", "Button battery", "Coin"],
          rows: [
            ["AP view", "Double-ring (halo) sign", "Uniform disc"],
            ["Lateral view", "Step-off at edge", "Flat edge"],
            ["Oesophagus", "Remove within 2 h", "Remove within 12-24 h if well"],
            ["Injury", "Alkaline electrical burn", "Pressure necrosis"],
          ],
        },
      ],
      remember: [
        "**Kerosene kills by aspiration** - no emesis, lavage or charcoal; CXR at 6 hours.",
        "**PHAILS** - what charcoal cannot bind.",
        "Iron: **20 safe, 60 systemic, 120 lethal** (mg/kg elemental); serum iron over 500 means desferrioxamine.",
        "**Desferrioxamine 15 mg/kg/h**, vin rose urine, stop before 24 hours.",
        "Battery: **2 hours to burn**, double-ring sign, honey 10 mL every 10 minutes.",
        "Drowning: **5 rescue breaths first**.",
        "Prevention: **engineering beats education**.",
      ],
    },
  },
};

export default revision;
