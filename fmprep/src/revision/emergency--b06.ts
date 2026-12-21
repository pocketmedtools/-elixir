import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-electrical-lightning": {
    checked: "2026-10",
    updated: [
      "ERC 2021 and ERC 2025 Special Circumstances: standard ALS, early ventilation, prolonged resuscitation and reverse triage for lightning.",
      "ERC 2021: asymptomatic low-voltage patients with a normal ECG and no LOC need no monitoring.",
      "AHA 2025 CPR and ECC: early airway control when face or neck burns threaten the airway.",
      "American Burn Association referral guidelines 2022: all high-voltage and lightning injuries go to a burn centre.",
      "ATLS 10th edition: 4 mL/kg/%TBSA for electrical burns, urine target 1-1.5 mL/kg/h until pigment clears.",
      "India: Damini lightning app (IITM) and IMD nowcasts with state lightning action plans under NDMA guidance.",
    ],
    master: {
      heading: "Electrical and lightning injuries on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Tissue injury from current; low voltage under 1000 V, high voltage 1000 V or more, lightning (massive DC, milliseconds)"],
        ["Indian burden", "Electrocution over 10,000 deaths/year; lightning about 2,500-3,000/year, farmers, monsoon (NCRB ADSI 2022)"],
        ["Physics", "I = V/R; heat = I-squared x R x time; bone highest resistance cooks muscle (iceberg effect)"],
        ["AC versus DC", "AC: tetany (let-go 6-9 mA), VF at 50-100 mA; DC/lightning: throw, asystole, respiratory arrest"],
        ["Lightning mechanisms", "Direct strike, side flash, contact, ground current (commonest), upward streamer, blast"],
        ["Signs", "Entry/exit wounds, kissing burns; Lichtenberg figures, keraunoparalysis, ruptured eardrums in lightning"],
        ["Investigations", "ECG in all; CK, urine myoglobin, K, creatinine, troponin (not CK-MB); beta-hCG and CTG"],
        ["Scene", "Switch off the source; lightning victims safe to touch; reverse triage; BLS with early ventilation"],
        ["Low-risk discharge", "Low voltage, no LOC, normal ECG, no symptoms, no significant burn, not pregnant"],
        ["Monitor 24 h", "High voltage, LOC, arrest, abnormal ECG, chest pain, big burns, heart disease, pregnancy"],
        ["Fluids", "Ringer's lactate 4 mL/kg/%TBSA; urine 1-1.5 mL/kg/h until clear; mannitol/bicarbonate not routine"],
        ["Limb and burns", "Hourly limb checks, escharotomy, fasciotomy, serial debridement; tetanus prophylaxis"],
        ["Complications", "AKI, amputation, cataract, delayed myelopathy, deafness, PTSD; delayed lip bleed in children"],
        ["Prevention", "When thunder roars go indoors; Damini app; RCCB/ELCB, earthing, switch off before repair"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Electrical injury: who goes home, who is monitored",
        caption: "ERC 2021 low-risk criteria decide disposition.",
        steps: [
          { label: "Make the scene safe", detail: "Switch off mains; stay back from high-voltage lines", tone: "warn" },
          { label: "ABCDE and BLS/ALS if arrested", detail: "Early AED; spinal care after a fall" },
          { label: "12-lead ECG for every patient", detail: "Look for arrhythmia, ST-T change, long QT" },
          { label: "Low voltage, no LOC, normal ECG, no burns, not pregnant?", tone: "decision" },
          { label: "Yes: discharge with advice", detail: "Return for palpitations, dark urine, limb swelling", tone: "good" },
          { label: "No: admit, 24 h cardiac monitoring", detail: "CK, K, creatinine, troponin, urine myoglobin", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "High-voltage injury: escalation in hospital",
        steps: [
          { label: "IV Ringer's lactate", detail: "4 mL/kg/%TBSA; visible TBSA underestimates injury" },
          { label: "Catheter and hourly urine", detail: "1-1.5 mL/kg/h until pigment clears, then 0.5 mL/kg/h" },
          { label: "Correct hyperkalaemia", detail: "Calcium gluconate 10% 10 mL IV; insulin-dextrose", tone: "warn" },
          { label: "Hourly limb checks", detail: "Escharotomy, fasciotomy if delta pressure under 30 mmHg", tone: "decision" },
          { label: "Serial debridement at 48-72 h", detail: "Necrosis declares itself late" },
          { label: "Burn centre referral", detail: "All high-voltage and lightning injuries (ABA 2022)", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Low voltage versus high voltage versus lightning",
        columns: ["Feature", "Low voltage", "High voltage", "Lightning"],
        rows: [
          ["Current", "AC household 230 V", "AC lines, 1000 V or more", "DC, millions of volts"],
          ["Cardiac", "VF", "Asystole or VF", "Asystole plus apnoea"],
          ["Deep injury", "Rare", "Extensive", "Rare (flashover)"],
          ["Skin sign", "Small entry/exit", "Deep wounds, kissing burns", "Lichtenberg figures"],
          ["Disposition", "Home if low risk", "Admit, burn centre", "Admit, burn centre"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Electrical injury** is tissue damage from current passing through the body.",
            "**Low voltage** is under 1000 V; **high voltage** is 1000 V or more.",
            "**Lightning** is a massive direct-current flash lasting milliseconds.",
            "India loses over 10,000 lives a year to **electrocution** (NCRB ADSI 2022).",
            "**Lightning** kills about 2,500-3,000 Indians a year, mostly farmers in the monsoon.",
            "Up to **70%** of lightning survivors have long-term sequelae.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Current follows **Ohm's law**: current equals voltage divided by resistance.",
            "Heat equals current squared times resistance times time, so **contact time** matters.",
            "**Bone** has the highest resistance and cooks the muscle around it.",
            "Small skin wounds hide deep necrosis: the **iceberg effect**.",
            "**AC** causes tetany and VF; **DC** and lightning cause asystole.",
            "Dead muscle releases **myoglobin** and potassium, causing AKI and hyperkalaemia.",
            "After lightning the heart restarts, but **respiratory arrest** persists and causes a second arrest.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "By voltage: **low, high, lightning**.",
            "By mechanism: true current, **arc**, flash, flame and blunt trauma.",
            "Lightning: direct strike, side flash, contact, **ground current**, upward streamer, blast.",
            "**Ground current** is the commonest lightning mechanism; direct strike is the most lethal.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask voltage, AC or DC, contact time, water, a fall and **loss of consciousness**.",
            "**Entry and exit wounds** and kissing burns at the flexor creases.",
            "**Dark urine**, muscle pain and tense limbs mean rhabdomyolysis or compartment syndrome.",
            "**Lichtenberg figures** are fern-like marks, pathognomonic of lightning, fading within a day.",
            "**Keraunoparalysis**: cold, pulseless, paralysed legs that recover within hours.",
            "Ruptured **eardrums** are common; fixed dilated pupils do not mean death.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**12-lead ECG** in every patient.",
            "**CK** above 5 times normal suggests rhabdomyolysis.",
            "Urine dipstick blood positive with no red cells means **myoglobinuria**.",
            "Use **troponin**, not CK-MB, for myocardial injury.",
            "**Beta-hCG** and fetal monitoring in women of reproductive age.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Make the scene safe: **switch off the mains** before touching the victim.",
            "Lightning victims carry **no charge** and can be touched at once.",
            "**Reverse triage**: resuscitate the apparently dead first in lightning.",
            "Standard BLS and ALS, with **early and prolonged ventilation**.",
            "Discharge only **low-risk** patients: low voltage, no LOC, normal ECG, no symptoms, not pregnant.",
            "Give **tetanus prophylaxis** and cool burns with running water for 20 minutes.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Monitor for **24 hours** after high voltage, LOC, arrest, abnormal ECG, big burns or pregnancy.",
            "Give **Ringer's lactate** 4 mL/kg/%TBSA and titrate to urine output.",
            "Target urine **1-1.5 mL/kg/h** until the pigment clears.",
            "Treat **hyperkalaemia** quickly with calcium gluconate and insulin-dextrose.",
            "Check limbs hourly; **fasciotomy** for compartment syndrome.",
            "Mannitol and bicarbonate are **not routine**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: fetal risk even at low voltage; obstetric review and CTG.",
            "**Children**: lip burns from cords may bleed at **5-14 days**.",
            "Check **pacemakers and ICDs** after a significant shock.",
            "CKD and diabetes raise the risk of **AKI** from rhabdomyolysis.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**AKI**, amputation, cataract and delayed spinal cord damage.",
            "**PTSD**, memory loss and chronic pain in survivors.",
            "Red flags: high voltage, LOC, abnormal ECG, **dark urine**, tense limb, pregnancy.",
            "Refer all high-voltage and lightning injuries to a **burn centre**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ERC 2025** keeps standard ALS and reverse triage for lightning.",
            "**ABA 2022** sends all high-voltage and lightning injuries to a burn centre.",
            "**ATLS 10e** uses 4 mL/kg/%TBSA and a pigment-clearing urine target.",
            "**Damini app** and IMD nowcasts give lightning alerts across India.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and fluids",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ringer's lactate", "4 mL/kg/%TBSA IV in 24 h", "Titrate to urine 1-1.5 mL/kg/h", "Fluid overload in elderly and CKD"],
            ["Adrenaline", "1 mg IV/IO in arrest", "Every 3-5 min", "Post-ROSC arrhythmia"],
            ["Amiodarone", "300 mg IV, then 150 mg", "After 3rd and 5th shock", "Hypotension, bradycardia"],
            ["Calcium gluconate 10%", "10 mL IV over 5-10 min", "Repeat if ECG changes persist", "Extravasation necrosis"],
            ["Td and TIG", "Td 0.5 mL IM; TIG 250 IU IM", "Single dose", "TIG at a separate site"],
          ],
        },
        {
          heading: "Disposition after an electrical shock",
          columns: ["Situation", "Decision", "Checks"],
          rows: [
            ["Low voltage, no LOC, normal ECG, no symptoms, not pregnant", "Discharge", "Safety-net advice"],
            ["LOC, arrest or arrhythmia", "Admit", "24 h ECG monitoring"],
            ["High voltage or lightning", "Admit, burn centre", "CK, K, creatinine, urine output"],
            ["Pregnancy", "Obstetric review", "CTG and ultrasound"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Finding", "Electrical cause", "Look-alike", "Clue"],
          rows: [
            ["Pulseless cold legs", "Keraunoparalysis", "Compartment syndrome", "Recovers in hours, soft compartments"],
            ["Branching red marks", "Lichtenberg figures", "Burn or bruise", "Fern pattern, fades in a day"],
            ["Torn clothes in a field", "Lightning", "Assault", "Storm, ruptured eardrums"],
            ["Dark urine", "Myoglobinuria", "Haematuria", "No red cells on microscopy"],
          ],
        },
      ],
      remember: [
        "**The skin lies**: small wounds, deep necrosis.",
        "**Reverse triage** in lightning: the apparently dead first.",
        "**AC = tetany + VF; DC = throw + asystole.**",
        "**Lichtenberg figures** are pathognomonic of lightning, not burns.",
        "**Keraunoparalysis** recovers in hours: no fasciotomy.",
        "**CK-MB is useless** here; use troponin.",
        "**When thunder roars, go indoors.**",
      ],
    },
  },
};

export default revision;
