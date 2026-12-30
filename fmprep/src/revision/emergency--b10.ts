import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-bee-wasp-stings": {
    checked: "2026-12",
    updated: [
      "NICE NG258 (May 2026) replaced CG134 and adopted the RCUK 2021 risk-based observation periods.",
      "EAACI 2025 position paper: sting challenge is the only reliable check that venom immunotherapy works.",
      "Golden 2025 review: baseline tryptase is routine; beta blockers and ACE inhibitors do not bar immunotherapy.",
      "RCUK 2021: steroids no longer routine; antihistamines only after stabilisation.",
    ],
    master: {
      heading: "Bee, wasp and centipede stings in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Venom injury by Hymenoptera or centipede: local, allergic or toxic"],
        ["Two killers", "Anaphylaxis (any number of stings, minutes); toxicity (many stings, hours to days)"],
        ["Bee or wasp", "Bee leaves a barbed sting and sac; wasp stings repeatedly"],
        ["Venom", "Melittin, phospholipase A2, hyaluronidase; antigen 5 in vespids"],
        ["Large local reaction", "Over 10 cm for more than 24 hours"],
        ["Mueller grades", "I skin; II angioedema or gut; III airway; IV shock"],
        ["Local care", "Remove sting fast, wash, ice, paracetamol, cetirizine, tetanus check"],
        ["Anaphylaxis", "Adrenaline 0.5 mg IM thigh every 5 min, flat, oxygen, 500-1000 mL fluid"],
        ["Mass stings", "Admit 24 h or more; CK, K, creatinine, Hb every 6-12 h; fluids; dialysis"],
        ["Centipede", "Ice or hot water up to 45 C, lidocaine block; no antivenom"],
        ["Observation", "2 h, 6 h or 12 h by risk after anaphylaxis"],
        ["Refer", "Allergist, nephrologist, ophthalmologist for eye sting"],
        ["Prevention", "Avoid hives, action plan, venom immunotherapy for systemic reactors"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "First look at a sting patient",
        steps: [
          { label: "Move to safety, ABCDE", detail: "SpO2, BP, voice, wheeze, mental state" },
          { label: "Airway, breathing or circulation problem?", detail: "Yes: adrenaline 0.5 mg IM thigh now", tone: "decision" },
          { label: "Remove retained stings", detail: "Any fast method; count the marks" },
          { label: "Many stings or dark urine?", detail: "About 50 or more in adults, fewer in children: admit", tone: "warn" },
          { label: "Unseen biter?", detail: "20-minute clotting test and watch for ptosis", tone: "decision" },
          { label: "Local reaction only", detail: "Ice, paracetamol, cetirizine, tetanus check, safety advice", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Anaphylaxis after a sting",
        steps: [
          { label: "IM adrenaline", detail: "0.5 mg (0.5 mL of 1:1000), outer thigh" },
          { label: "Flat, oxygen, fluid", detail: "500-1000 mL crystalloid; child 10 mL/kg" },
          { label: "Repeat adrenaline at 5 minutes", detail: "If any ABC problem persists" },
          { label: "Adrenaline infusion", detail: "After two failed IM doses, monitored", tone: "warn" },
          { label: "Glucagon if on a beta blocker", detail: "1-2 mg IV over 5 min", tone: "warn" },
          { label: "Observe, then refer", detail: "2, 6 or 12 hours by risk", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Allergy or toxicity?",
        root: "Unwell after a sting",
        arms: [
          { label: "Allergic", tone: "warn", steps: ["Even one sting", "Minutes to an hour", "Urticaria, wheeze, shock", "IM adrenaline"] },
          { label: "Toxic", tone: "decision", steps: ["Many stings", "Hours to days", "Dark urine, high CK, AKI", "Fluids, dialysis, serial tests"] },
          { label: "Local", tone: "good", steps: ["Pain and wheal", "Large if over 10 cm and 24 hours", "Ice and antihistamine"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Hymenoptera** means bees, wasps, hornets and ants.",
            "One sting can kill by **allergy**; many stings kill by **venom dose**.",
            "A **bee** leaves its barbed sting behind; a **wasp** can sting again and again.",
            "**Centipede** bites hurt a lot but rarely cause systemic illness.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Melittin** and phospholipase A2 break red cells and muscle.",
            "**IgE** on mast cells causes anaphylaxis in sensitised people.",
            "The kidney is hurt by **pigment, shock and direct toxicity**, giving acute tubular necrosis.",
            "**Kounis syndrome** is coronary spasm from mast cell mediators.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Types: normal local, **large local**, systemic allergic, systemic toxic, delayed.",
            "Large local means **over 10 cm for more than 24 hours**.",
            "**Mueller**: I skin, II gut or angioedema, III airway, IV shock.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Allergy starts within minutes: urticaria, wheeze, stridor, vomiting, collapse.",
            "**Skin signs may be absent** in severe anaphylaxis.",
            "Toxicity: vomiting and muscle pain, then **dark urine and oliguria** over 1-3 days.",
            "A sting in the mouth can block the airway **without allergy**.",
            "Redness on day 1 is **inflammation, not cellulitis**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "A simple local reaction needs **no tests**.",
            "Mass stings: **CK, potassium, creatinine**, haemoglobin, LDH, bilirubin, ECG and dipstick.",
            "**Dipstick blood without red cells** means haemoglobin or myoglobin.",
            "Repeat every **6-12 hours** on day 1, then daily.",
            "Tryptase: early sample within 2 hours, then a **baseline after 24 hours**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Anaphylaxis: **adrenaline 0.5 mg IM** in the outer thigh; repeat every 5 minutes.",
            "Remove a bee sting **at once by any method**.",
            "Wash, ice, paracetamol, cetirizine and a tetanus check.",
            "Large local: **prednisolone 40 mg daily** for 3-5 days if disabling.",
            "Centipede: **ice**, or hot water up to 45 C; lidocaine block if severe.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit about **50 or more stings**, multiple stings in a child, or dark urine.",
            "Observe mass stings for at least **24 hours**; organ failure can come later.",
            "Give saline early and **avoid NSAIDs and aminoglycosides**.",
            "**Dialyse** for refractory potassium, acidosis, overload or uraemia.",
            "There is **no routine antivenom**; snake antivenom does not work.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Stridor, wheeze, hypotension** or collapse.",
            "No response to **two adrenaline doses**.",
            "Dark urine, oliguria, jaundice or chest pain.",
            "**Corneal sting** needs an ophthalmologist the same day.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "After anaphylaxis observe **2, 6 or 12 hours** by risk.",
            "Repeat creatinine and CK at **48-72 hours** after mass stings.",
            "Send every systemic reactor to an **allergist**.",
            "**Venom immunotherapy** prevents up to 98% of reactions; usually 5 years.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE NG258 (2026)** adopts risk-based observation times.",
            "**EAACI 2025**: sting challenge is the reliable check of immunotherapy.",
            "Steroids are **no longer routine** in anaphylaxis (RCUK 2021).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adrenaline 1:1000", "0.5 mg IM; 6-12 y 0.3 mg; under 6 y 0.15 mg", "Every 5 min as needed", "Palpitations; never delay"],
            ["Crystalloid", "500-1000 mL IV; child 10 mL/kg", "To response", "Overload"],
            ["Glucagon", "1-2 mg IV over 5 min", "Then infusion", "Vomiting"],
            ["Cetirizine", "10 mg oral daily", "3-5 days", "Drowsiness"],
            ["Prednisolone", "40 mg oral daily", "3-5 days", "High glucose"],
            ["Paracetamol", "1 g oral 6-hourly", "1-3 days", "Liver disease"],
            ["Lidocaine 1%", "Infiltrate, max 3 mg/kg", "Once", "Avoid IV injection"],
          ],
        },
        {
          heading: "Who bit or stung?",
          columns: ["Clue", "Think of"],
          rows: [
            ["Sting and sac left in skin", "Honeybee"],
            ["Repeated stings, no sting left", "Wasp or hornet"],
            ["Two close punctures, burning pain", "Centipede"],
            ["Severe pain, sweating, priapism", "Scorpion"],
            ["Bleeding, ptosis or spreading swelling", "Snake"],
          ],
        },
        {
          heading: "Observation after anaphylaxis",
          columns: ["Time", "Who"],
          rows: [
            ["2 hours", "Good response to one dose, fully resolved, safe home"],
            ["6 hours", "Two IM doses or a previous biphasic reaction"],
            ["12 hours or more", "More than two doses, severe asthma, night, or care hard to reach"],
          ],
        },
      ],
      remember: [
        "**One sting: allergy. Many stings: dose.**",
        "**B**ee leaves it **B**ehind.",
        "Fast beats fancy for sting removal.",
        "**10 cm and 24 hours** defines a large local reaction.",
        "Normal creatinine on day 1 does not clear the patient.",
        "Collapse without urticaria: think **mastocytosis**.",
        "Adrenaline, not Avil, comes first.",
      ],
    },
  },
  "emergency-methanol-toxic-alcohol": {
    checked: "2026-12",
    updated: [
      "EXTRIP 2023 added dialysis criteria for ethylene glycol; EXTRIP 2015 still applies to methanol.",
      "PAHO/WHO alert, October 2025: strengthen methanol surveillance, care and risk communication.",
      "MSF international methanol protocol version 2 (2023) for hospitals with few tests.",
      "WHO alert, October 2025: diethylene glycol in Indian cough syrups.",
    ],
    master: {
      heading: "Methanol and toxic alcohols in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Delayed high anion gap acidosis with visual loss from formic acid"],
        ["Source", "Illicit liquor, solvents; outbreaks in clusters"],
        ["Mechanism", "Alcohol dehydrogenase makes formate, which blocks cytochrome c oxidase"],
        ["Timing", "Latent period 12-24 h, longer if ethanol was also taken"],
        ["Features", "Vomiting, abdominal pain, Kussmaul breathing, snowfield vision, coma"],
        ["Fundus and brain", "Disc hyperaemia, later optic atrophy; putaminal necrosis"],
        ["Gaps", "Osmolar gap high early; anion gap high late"],
        ["Antidote", "Fomepizole 15 mg/kg then 10 mg/kg 12-hourly, or ethanol 0.8 g/kg then 0.1 g/kg/h"],
        ["Adjuncts", "Bicarbonate to pH above 7.3; folinic acid 50 mg IV 6-hourly; thiamine"],
        ["Dialysis", "Coma, seizure, visual deficit, pH 7.15 or less, anion gap over 24"],
        ["Endpoint", "Methanol under 20 mg/dL, normal pH, clinically better"],
        ["Ethylene glycol", "AKI, oxalate crystals, low calcium; add thiamine and pyridoxine"],
        ["Duty", "Medicolegal case, police, IDSP-IHIP, samples, line list"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected methanol poisoning",
        steps: [
          { label: "Ill 12-48 h after illicit liquor", detail: "Blurred vision, vomiting, deep breathing, others ill" },
          { label: "ABC, glucose, blood gas, electrolytes", detail: "Work out anion gap and osmolar gap" },
          { label: "Suspicion plus acidosis or visual loss?", detail: "Do not wait for a methanol level", tone: "decision" },
          { label: "Start antidote now", detail: "Fomepizole 15 mg/kg IV or ethanol 0.8 g/kg", tone: "good" },
          { label: "Bicarbonate and folinic acid", detail: "pH above 7.3; folinic acid 50 mg IV 6-hourly" },
          { label: "Severe features: dialyse", detail: "Coma, seizure, vision, pH 7.15 or less, gap over 24", tone: "warn" },
          { label: "Report the cluster", detail: "Police, district surveillance unit, line list" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment steps by severity",
        steps: [
          { label: "Exposed but well", detail: "Observe 24 h or more, repeat blood gas", tone: "good" },
          { label: "Antidote", detail: "Fomepizole, or ethanol to 100-150 mg/dL with hourly glucose" },
          { label: "Bicarbonate and cofactor", detail: "1-2 mmol/kg IV; folinic acid 50 mg 6-hourly" },
          { label: "Haemodialysis", detail: "Avoid heparin; fomepizole every 4 h", tone: "warn" },
          { label: "Ventilation and ICU", detail: "Keep minute ventilation high", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Methanol, ethylene glycol and isopropanol",
        columns: ["Feature", "Methanol", "Ethylene glycol", "Isopropanol"],
        rows: [
          ["Toxic product", "Formic acid", "Glycolic and oxalic acid", "Acetone"],
          ["Main organ", "Eye", "Kidney", "Brain"],
          ["Acidosis", "Severe", "Severe", "None"],
          ["Clue", "Snowfield vision", "Oxalate crystals", "Ketones only"],
          ["Cofactor", "Folinic acid", "Thiamine, pyridoxine", "None"],
          ["Antidote", "Yes", "Yes", "Not needed"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Methanol is harmless until the liver turns it into **formic acid**.",
            "The picture is **delayed acidosis with visual loss**.",
            "Indian outbreaks: **Kallakurichi 2024** (63 deaths reported) and **Majitha 2025** (27 deaths reported).",
            "**Diethylene glycol** in syrup causes AKI clusters in children.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Alcohol dehydrogenase** makes formaldehyde, which becomes formate.",
            "Formate blocks **cytochrome c oxidase**, so cells cannot use oxygen.",
            "The **optic nerve and putamen** are hit first.",
            "Ethanol taken together **lengthens the latent period**.",
            "**Folate** helps to clear formate.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Drunk, then nearly well, then ill at **12-24 hours**.",
            "Vomiting, abdominal pain, headache and **snowfield vision**.",
            "**Deep fast breathing** with a clear chest.",
            "Late: seizures, coma, fixed dilated pupils.",
            "Fundus: **disc hyperaemia** early, pale disc after weeks.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Alcoholic ketoacidosis** recovers quickly with dextrose and saline.",
            "**Ethylene glycol**: AKI, oxalate crystals, low calcium.",
            "**Isopropanol**: ketones without acidosis.",
            "Also consider DKA, lactic acidosis, salicylate and uraemia.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Blood gas, electrolytes, glucose, creatinine, ketones and ECG first.",
            "**Osmolar gap over 10** is raised; it is high early and normal late.",
            "**Anion gap** is normal early and high late.",
            "**Do not wait** for a methanol level.",
            "MRI or CT may show **putaminal necrosis**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "ABC, glucose, thiamine; **charcoal does not work**.",
            "**Fomepizole** 15 mg/kg IV, then 10 mg/kg every 12 hours.",
            "No fomepizole: **ethanol** 0.8 g/kg, then 0.1 g/kg/h, aiming for 100-150 mg/dL.",
            "**Bicarbonate** to keep pH above 7.3.",
            "**Folinic acid** 50 mg IV every 6 hours for 24-48 hours.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Dialyse for **coma, seizure or new visual deficit**.",
            "Dialyse for **pH 7.15 or less** or **anion gap over 24**.",
            "Avoid systemic **heparin**; the brain may bleed.",
            "Give fomepizole **every 4 hours** on dialysis.",
            "If ventilated, keep the **breathing rate high**.",
            "Stop when methanol is **under 20 mg/dL** and the patient is better.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children** on ethanol: hourly glucose and dextrose.",
            "**Pregnancy**: treat fully; prefer fomepizole.",
            "**Regular drinkers** need more ethanol; watch for withdrawal.",
            "**Ethylene glycol**: add thiamine and pyridoxine; calcium only for symptoms.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Permanent blindness**, parkinsonism, pancreatitis and AKI.",
            "**pH under 7.0, coma or seizures** predict death.",
            "More than one person ill means an **outbreak**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Send to a **dialysis hospital** early; start antidote first.",
            "Register a **medicolegal case**; tell police and the district surveillance unit.",
            "Check vision and fundus at **2 weeks, 1 month and 3 months**.",
            "Poison advice: **1800 116 117** (AIIMS, 24 hours).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Fomepizole", "15 mg/kg IV, then 10 mg/kg 12-hourly; 15 mg/kg after 4 doses", "Until methanol under 20 mg/dL", "Headache; 4-hourly on dialysis"],
            ["Ethanol (oral or NG)", "0.8 g/kg, then 0.1 g/kg/h", "Keep 100-150 mg/dL", "Low glucose, aspiration"],
            ["Sodium bicarbonate", "1-2 mmol/kg IV, then infusion", "To pH above 7.3", "Low potassium and calcium"],
            ["Folinic acid", "50 mg IV 6-hourly", "24-48 h", "Rare allergy"],
            ["Thiamine", "100 mg IV daily", "3-5 days", "Rare allergy"],
            ["Pyridoxine", "50-100 mg IV daily", "Ethylene glycol only", "Neuropathy if prolonged"],
          ],
        },
        {
          heading: "When to dialyse methanol poisoning (EXTRIP)",
          columns: ["Criterion", "Cut-off"],
          rows: [
            ["Clinical", "Coma, seizure, new visual deficit"],
            ["pH", "7.15 or less, or persistent acidosis"],
            ["Anion gap", "Over 24 mmol/L"],
            ["Level", "Over 70 mg/dL on fomepizole; 60 on ethanol; 50 with no antidote"],
          ],
        },
        {
          heading: "Gaps over time",
          columns: ["Stage", "Osmolar gap", "Anion gap"],
          rows: [
            ["Early", "High", "Normal"],
            ["Middle", "Raised", "Raised"],
            ["Late", "Normal", "High"],
          ],
        },
      ],
      remember: [
        "**ABCDE**: Antidote, Bicarbonate, Cofactor, Dialysis, Eye check.",
        "Methanol: **eye**. Ethylene glycol: **kidney**.",
        "Osmolar gap first, anion gap last.",
        "Antidote stops new formate; **dialysis removes old formate**.",
        "**pH predicts outcome**, not the level.",
        "Feeling well at 8 hours is the **latent period**, not recovery.",
        "One case: look for the cluster.",
      ],
    },
  },
};

export default revision;
