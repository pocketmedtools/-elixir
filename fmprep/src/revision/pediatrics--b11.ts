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
  "pediatrics-iv-fluids-children": {
    checked: "2026-10",
    updated: [
      "Phoenix Sepsis Criteria 2024 (JAMA): sepsis is Phoenix score 2 or more; septic shock needs 1 or more cardiovascular point; SIRS dropped.",
      "Surviving Sepsis Campaign paediatric 2020: 10-20 mL/kg boluses up to 40-60 mL/kg with ICU; no bolus without ICU unless hypotensive; balanced crystalloids.",
      "AAP Clinical Practice Guideline 2018: isotonic maintenance with dextrose and KCl for 28 days to 18 years.",
      "NICE NG29 updated 2020: bolus 10 mL/kg over under 10 minutes; restrict to 50-80% in ADH states.",
      "ISPAD 2022 DKA: deficit over 24-48 hours with 0.45-0.9% saline; PECARN FLUID trial reassurance.",
      "NCVBDC dengue guideline 2023 and WHO arboviral guideline 2025: crystalloid-first, haematocrit-guided fluids.",
      "PALS 2025: reassess after every 10-20 mL/kg bolus; early vasoactive drugs.",
    ],
    master: {
      heading: "Master revision table - Intravenous fluids in children",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "IV fluid is a drug: **five Rs** - resuscitation, routine maintenance, replacement, redistribution, reassessment (NICE NG29)."],
        ["Physiology", "TBW **75-80% at term, 60% by 1 year**; Holliday-Segar 1 mL water per kcal; **non-osmotic ADH** in illness."],
        ["Maintenance volume", "**100/50/20 mL/kg/day** or **4-2-1 mL/kg/h**; max about 2000 (girls) / 2500 mL (boys); 25 kg = **65 mL/h**."],
        ["Maintenance fluid", "**Isotonic + 5% dextrose + KCl 20 mmol/L** (AAP 2018); restrict to **50-80%** in meningitis, pneumonia, post-op."],
        ["Hypotonic fluids", "**N/5 (Na 31), N/2 (77), Isolyte-P (about 25)** - not default; 5% dextrose = free water."],
        ["Shock recognition", "**Cold hands + CRT over 3 s + weak fast pulse** (ETAT); hypotension late: SBP under 70 + 2 x age."],
        ["Shock bolus", "**10-20 mL/kg** balanced crystalloid over 5-20 min; reassess **liver, chest, CRT** each time; IO after **90 s**."],
        ["SSC 2020", "With ICU up to **40-60 mL/kg** in hour 1; no ICU + no hypotension: **no bolus** (FEAST); no ICU + hypotension: up to 40 mL/kg."],
        ["Refractory shock", "**Adrenaline 0.05-0.3 microgram/kg/min** (cold) or noradrenaline (warm); antibiotics within **1 h**; glucose, calcium."],
        ["Special boluses", "SAM **15 mL/kg over 1 h**; neonate **10 mL/kg**; cardiac **5-10 mL/kg slowly**; haemorrhage: early blood."],
        ["Replacement", "Deficit = **% x kg x 10**; Plan C **100 mL/kg RL**; hypernatraemia: lower Na **10-12 mmol/L/day max**; DKA deficit over **24-48 h**."],
        ["Neonate", "Day 1 **60-80 mL/kg/day 10% dextrose**, rising to 150 by day 5-7; **GIR = % x mL/kg/day / 144**, target 4-6."],
        ["Monitoring", "Na/K/glucose **every 24 h** (4-6 h if abnormal), daily weight, urine **1 mL/kg/h or more**, overload signs."],
        ["Hyponatraemic seizure", "**3% saline 2 mL/kg** (max 100 mL) over 10 min, repeat up to twice; rise 4-6 then no more than 8-10 mmol/L/24 h."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Fluid resuscitation in paediatric septic shock (SSC 2020)",
        caption: "Every bolus is followed by a bedside reassessment.",
        steps: [
          { label: "Recognise shock: cold hands, CRT over 3 s, weak fast pulse", tone: "decision", detail: "Check glucose; oxygen" },
          { label: "IV access or intraosseous within 90 seconds", detail: "Blood culture, lactate; antibiotics within 1 hour" },
          { label: "ICU available, or hypotension present?", tone: "decision", detail: "No ICU and normotensive: no bolus, maintenance only" },
          { label: "Bolus 10-20 mL/kg balanced crystalloid", detail: "Over 5-20 minutes by push-pull syringe" },
          { label: "Reassess: HR, CRT, BP, urine, liver, chest", tone: "warn", detail: "Stop if hepatomegaly or crepitations appear" },
          { label: "Repeat up to 40-60 mL/kg in first hour", detail: "Up to 40 mL/kg if no ICU but hypotensive" },
          { label: "Still in shock: adrenaline or noradrenaline", tone: "warn", detail: "Adrenaline 0.05-0.3 microgram/kg/min; refer PICU" },
          { label: "Perfusion restored", tone: "good", detail: "Maintenance isotonic fluid, monitor sodium and glucose" },
        ],
      },
      {
        kind: "ladder",
        heading: "Writing a maintenance fluid prescription",
        steps: [
          { label: "Weigh the child", detail: "Estimate (age + 4) x 2 only if scale unavailable" },
          { label: "Calculate Holliday-Segar volume", detail: "100/50/20 mL/kg/day or 4-2-1 mL/kg/h" },
          { label: "Restrict to 50-80% if ADH risk", tone: "decision", detail: "Meningitis, pneumonia, bronchiolitis, post-op, head injury" },
          { label: "Choose isotonic fluid with 5% dextrose", tone: "good", detail: "NS or balanced solution; not N/5 or Isolyte-P by default" },
          { label: "Add KCl 20 mmol/L after urine output", tone: "warn", detail: "Never a bolus; max about 40 mmol/L peripherally" },
          { label: "Add deficit and ongoing losses", detail: "Deficit = % dehydration x kg x 10" },
          { label: "Monitor and review every 12-24 h", detail: "Na, K, glucose daily; weight; input-output" },
        ],
      },
      {
        kind: "compare",
        heading: "Isotonic versus hypotonic maintenance fluid",
        columns: ["Feature", "Isotonic (NS, RL, Plasma-Lyte)", "Hypotonic (N/5, N/2, Isolyte-P)"],
        rows: [
          ["Sodium (mmol/L)", "131-154", "25-77"],
          ["Effect with high ADH", "Sodium preserved", "Free water retained, sodium falls"],
          ["Main risk", "Overload, hyperchloraemia", "Hyponatraemic encephalopathy"],
          ["Current use", "Default for 28 days-18 years", "Hypernatraemia, neonates, free-water losses"],
          ["Guideline", "AAP 2018, NICE NG29", "UK NPSA withdrew 0.18% saline in 2007"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Prescribe IV fluid **like a drug**: type, additives, rate, duration and review time.",
            "NICE five Rs: **resuscitation, routine maintenance, replacement, redistribution, reassessment**.",
            "Use the **gut first**; IV fluid is a bridge, not a treatment.",
            "**FEAST 2011**: boluses raised mortality in febrile African children without hypotension.",
            "Most dehydration is still treated with **ORS**, not drips.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Body water is **75-80% at term** and about 60% by 1 year.",
            "Holliday-Segar links water to **energy use**: 1 mL per kcal.",
            "Sick children release **ADH without an osmotic trigger** and keep free water.",
            "So hypotonic fluid lowers sodium and can cause **brain swelling**.",
            "**5% dextrose becomes free water** once glucose is used.",
            "In sepsis the **glycocalyx** is damaged, so boluses leak into tissues.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Isotonic**: 0.9% saline, Ringer lactate, Plasma-Lyte (sodium 131-154).",
            "**Hypotonic**: N/2 (77), N/5 (31), Isolyte-P (about 25).",
            "**Hypertonic**: 3% saline for hyponatraemic seizures and raised ICP.",
            "**Colloids**: albumin not first line; **starches are contraindicated** in sepsis.",
            "Shock is compensated (normal BP) or **hypotensive** (late, dangerous).",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Weigh the child** before writing any fluid order.",
            "ETAT shock: **cold hands, CRT over 3 seconds, weak fast pulse**.",
            "Hypotension at 1-10 years: systolic under **70 + 2 x age**.",
            "Overload signs: **bigger liver, new crepitations, raised JVP, gallop**, puffy eyes.",
            "Hepatomegaly and gallop at arrival suggest **cardiogenic shock**: give small slow boluses.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Baseline **sodium, potassium, urea, creatinine and glucose**.",
            "Repeat electrolytes **every 24 hours**, or 4-6-hourly if abnormal.",
            "Glucose **6-hourly in infants**, hourly in DKA.",
            "Urine output target **1 mL/kg/hour** or more; daily weight.",
            "Dengue: a **20% rise in haematocrit** means plasma leak.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Maintenance: **100/50/20 mL/kg/day** or **4-2-1 mL/kg/hour**.",
            "Use **isotonic fluid with 5% dextrose** and potassium (AAP 2018).",
            "Give **50-80%** in meningitis, pneumonia, bronchiolitis, post-op or head injury.",
            "Add **KCl 20 mmol/L** only after the child passes urine.",
            "Microdrip set: **drops per minute equals mL per hour**.",
            "Deficit in mL = **% dehydration x weight x 10**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Shock bolus: **10-20 mL/kg** isotonic crystalloid over 5-20 minutes.",
            "**Reassess after every bolus**: liver, chest, CRT, heart rate, urine.",
            "With ICU: up to **40-60 mL/kg** in the first hour.",
            "No ICU and no hypotension: **no bolus**, maintenance and antibiotics.",
            "No IV access in **90 seconds**: go intraosseous.",
            "Refractory shock: **adrenaline 0.05-0.3 microgram/kg/min** or noradrenaline.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**SAM shock**: 15 mL/kg over 1 hour, RL with 5% dextrose.",
            "**Neonate**: 10% dextrose 60-80 mL/kg/day on day 1, rising to 150.",
            "Neonatal bolus **10 mL/kg**; GIR = % x mL/kg/day / 144.",
            "**Heart disease**: 5-10 mL/kg slowly; AKI: insensible loss plus urine.",
            "**DKA**: 10-20 mL/kg then deficit over 24-48 hours (ISPAD 2022).",
            "**Dengue**: 10-20 mL/kg over 1 hour, step down by haematocrit.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Hospital-acquired hyponatraemia**: headache, vomiting, seizure, arrest.",
            "Hyponatraemic seizure: **3% saline 2 mL/kg** over 10 minutes, repeat up to twice.",
            "Correct chronic sodium by **no more than 8-10 mmol/L** in 24 hours.",
            "Overload: pulmonary oedema, longer ventilation, higher death rate.",
            "Refer to PICU if shock persists after **40 mL/kg** or sodium under 125.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Phoenix Sepsis Criteria 2024** replaced SIRS-based child sepsis definitions.",
            "**SSC paediatric 2020**: balanced crystalloids, ICU-dependent bolus advice.",
            "**NICE NG29 2020**: 10 mL/kg boluses; **AAP 2018**: isotonic maintenance.",
            "**ISPAD 2022** DKA and **NCVBDC 2023** dengue fluid plans.",
          ],
        },
      ],
      tables: [
        {
          heading: "Fluids and drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Crystalloid bolus (RL, Plasma-Lyte, NS)", "10-20 mL/kg IV/IO over 5-20 min", "Repeat after reassessment, up to 40-60 mL/kg in hour 1", "Overload; no bolus without hypotension if no ICU"],
            ["Isotonic maintenance + 5% dextrose", "100/50/20 mL/kg/day", "Review every 12-24 h", "Restrict to 50-80% in ADH states"],
            ["Potassium chloride", "20 mmol/L in maintenance", "While on IV fluid, after urine output", "Never a bolus; hyperkalaemia"],
            ["10% dextrose", "2-5 mL/kg IV (neonate 2 mL/kg)", "Recheck glucose in 15-30 min", "Hyperglycaemia, extravasation"],
            ["3% saline", "2 mL/kg (max 100 mL) over 10 min", "Up to 3 doses for seizures", "Overcorrection; demyelination"],
            ["Adrenaline infusion", "0.05-0.3 microgram/kg/min IV/IO", "Titrate to perfusion", "Arrhythmia, ischaemia, lactate rise"],
          ],
        },
        {
          heading: "Holliday-Segar maintenance",
          columns: ["Weight", "Per day", "Per hour"],
          rows: [
            ["First 10 kg", "100 mL/kg", "4 mL/kg/h"],
            ["Next 10 kg", "50 mL/kg", "2 mL/kg/h"],
            ["Each kg over 20", "20 mL/kg", "1 mL/kg/h"],
            ["Example 25 kg", "1600 mL", "65 mL/h"],
          ],
        },
        {
          heading: "Bolus by situation",
          columns: ["Situation", "Bolus", "Note"],
          rows: [
            ["Septic shock with ICU", "10-20 mL/kg", "Up to 40-60 mL/kg in first hour"],
            ["Febrile, no hypotension, no ICU", "None", "Maintenance and antibiotics (FEAST)"],
            ["SAM with shock", "15 mL/kg over 1 h", "RL with 5% dextrose; then blood if no response"],
            ["Neonate", "10 mL/kg", "Avoid rapid boluses in preterms"],
            ["Cardiogenic", "5-10 mL/kg slowly", "Early inotrope"],
            ["Plan C diarrhoea", "RL 100 mL/kg", "Infant over 6 h, older child over 3 h"],
          ],
        },
      ],
      remember: [
        "**4-2-1 per hour = 100-50-20 per day**.",
        "**Isotonic for maintenance** - N/5 is history for sick children.",
        "**Bolus, reassess, repeat** - feel the liver every time.",
        "**FEAST**: no bolus without hypotension when there is no ICU.",
        "**5% dextrose is free water**.",
        "**KCl after urine**, never as a push.",
        "**SAM: 15 over 1** - 15 mL/kg over 1 hour.",
        "**GIR = % x mL/kg/day / 144**.",
      ],
    },
  },
};

export default revision;
