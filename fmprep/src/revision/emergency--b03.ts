import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-paracetamol-overdose": {
    checked: "2026-10",
    updated: [
      "US-Canada expert consensus 2023: referral at 150 mg/kg or 10 g, SNAP two-bag NAC, staggered/massive ingestion guidance",
      "SNAP two-bag NAC regimen (RCEM 2023) now preferred over the 3-bag schedule for fewer anaphylactoid reactions",
      "EXTRIP 2023: haemodialysis supported for massive overdose with coma, acidosis or very high levels",
    ],
    master: {
      heading: "Paracetamol overdose on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Toxic ingestion at 150 mg/kg or 10 g (whichever lower); commonest cause of acute liver failure in UK/USA"],
        ["Mechanism", "Conjugation saturates, CYP2E1 makes NAPQI, glutathione depletes, zone 3 centrilobular necrosis"],
        ["Stages", "1: well (0-24 h); 2: RUQ pain, rising LFT/INR (24-72 h); 3: peak failure (72-96 h); 4: recovery or death"],
        ["Key fact", "Patient looks well early - the level and timing decide, not symptoms"],
        ["First test", "Paracetamol level at 4 h (or later), plotted on the nomogram; plus LFT, INR, creatinine, pH/lactate, glucose"],
        ["Nomogram line", "US/Australia 150 mg/L at 4 h; UK 100 mg/L since 2012; only for single acute timed ingestion"],
        ["Antidote", "N-acetylcysteine: near-100% protective within 8 h; start empirically if late or timing unknown"],
        ["NAC dose", "SNAP two-bag 200 then 100 mg/kg, or 3-bag 150+50+100 mg/kg (total 300 mg/kg over ~21 h)"],
        ["Charcoal", "1 g/kg within 1-2 h, alert patient, protected airway only"],
        ["Severe disease", "King's criteria: pH < 7.30, OR INR > 6.5 + creatinine > 300 + grade III-IV encephalopathy; lactate > 3.5"],
        ["Pitfalls", "Level before 4 h uninterpretable; do not withhold NAC in late presenter; no prophylactic FFP"],
        ["India context", "Paracetamol ALF rare here; viral (E/A) and ATT injury dominate - see the Poisoning topic"],
        ["Prognosis", "Treated early: survival near 100% with full hepatic regeneration and no chronic liver disease"],
        ["Disposition", "Admit any level on/above line, late/staggered, deranged bloods; psychiatric review after intentional overdose"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Timed single ingestion: decision flow",
        caption: "A single acute ingestion with a known time. [US-Canada Consensus 2023]",
        steps: [
          { label: "Fix time and dose; is it >150 mg/kg or 10 g?", detail: "Below threshold and well: observe; above: proceed", tone: "decision" },
          { label: "Within 1-2 h and alert?", detail: "Activated charcoal 1 g/kg (50 g) if airway safe" },
          { label: "Draw paracetamol level at 4 h (or later)", detail: "Level before 4 h cannot be interpreted", tone: "warn" },
          { label: "Plot on nomogram treatment line", detail: "On/above line (150 mg/L US; 100 mg/L UK): treat", tone: "decision" },
          { label: "Give N-acetylcysteine", detail: "SNAP 200 then 100 mg/kg, or 3-bag 300 mg/kg total" },
          { label: "Recheck ALT/INR/level at course end", detail: "Continue NAC if rising; discharge + psych review if normal", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which patient needs empirical NAC now?",
        caption: "When not to wait for the level. [US-Canada Consensus 2023]",
        root: "Suspected toxic paracetamol ingestion",
        arms: [
          {
            label: "Single, timed, presenting 4-24 h",
            tone: "neutral",
            steps: ["Draw 4-h level", "Plot on nomogram", "Treat if on/above the line"],
          },
          {
            label: "Late (>8 h) or time unknown",
            tone: "warn",
            steps: ["Start NAC now", "Send level and LFT/INR", "Stop later only if level below line and LFTs normal"],
          },
          {
            label: "Staggered or repeated supratherapeutic",
            tone: "warn",
            steps: ["Nomogram does not apply", "Treat on dose and bloods", "Start NAC if total above threshold or LFT/INR abnormal"],
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Established liver failure: escalation",
        caption: "The late or massive presenter. [Harrison 22e, EXTRIP 2023]",
        steps: [
          { label: "Continue NAC", detail: "100 mg/kg/16 h until ALT/INR improving" },
          { label: "Correct glucose and acidosis", detail: "IV dextrose; fluids; do not give prophylactic FFP" },
          { label: "Apply King's criteria", detail: "pH < 7.30, or INR > 6.5 + creatinine > 300 + encephalopathy", tone: "decision" },
          { label: "Early transplant-centre referral", detail: "Do not wait for all three criteria" },
          { label: "Consider haemodialysis", detail: "Massive level, coma or acidosis (EXTRIP 2023)", tone: "warn" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Toxic ingestion is **150 mg/kg or 10 g**, whichever is lower.",
            "It is the **commonest cause of acute liver failure** in the UK and USA.",
            "The patient often looks **well in the first 24 hours** - a trap.",
            "The **4-hour level** and the **time** decide treatment, not symptoms.",
            "Treated within **8 hours**, survival approaches 100%.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Most drug is conjugated by **glucuronidation and sulfation** safely.",
            "**CYP2E1** makes a small amount of toxic **NAPQI**, mopped up by **glutathione**.",
            "In overdose conjugation **saturates** and glutathione is **depleted**.",
            "Free NAPQI binds liver cells, causing **zone 3 centrilobular necrosis**.",
            "Injury is **delayed**, so early tests are falsely reassuring.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Stage 1 (0-24 h)**: asymptomatic or just nausea and malaise.",
            "**Stage 2 (24-72 h)**: right upper quadrant pain, rising LFT and INR.",
            "**Stage 3 (72-96 h)**: jaundice, encephalopathy, bleeding, acidosis.",
            "**Stage 4 (4 d-2 wk)**: recovery with full regeneration, or death.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Draw the **paracetamol level at 4 hours** or later - never before.",
            "Plot on the **Rumack-Matthew nomogram** treatment line.",
            "Send **AST/ALT, INR, creatinine, electrolytes, pH, lactate, glucose**.",
            "Rising **INR** is the best marker of a failing liver.",
            "The nomogram works **only for a single, timed, acute ingestion**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**N-acetylcysteine** is the antidote; give within **8 hours**.",
            "**SNAP two-bag**: 200 mg/kg over 4 h, then 100 mg/kg over 16 h.",
            "**Three-bag**: 150, 50 then 100 mg/kg - total **300 mg/kg**.",
            "Give **activated charcoal 1 g/kg** within 1 h (up to 6 h for selected poisons) if airway is safe.",
            "Correct **hypoglycaemia** with IV dextrose.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Start NAC **empirically** if late, staggered or timing unknown.",
            "Watch for **anaphylactoid reaction** in the first hour - pause and give antihistamine.",
            "At course end recheck **ALT, INR and level**; continue NAC if rising.",
            "In acute liver failure **do not give prophylactic FFP** - it hides the INR.",
            "For massive overdose consider **haemodialysis** per EXTRIP 2023.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**King's criteria**: pH under 7.30, or INR over 6.5 + creatinine over 300 + encephalopathy.",
            "**Hepatic encephalopathy and rising INR** signal impending failure.",
            "**Hypoglycaemia, acidosis and acute kidney injury** mark severe disease.",
            "Refer to a **transplant centre early** - do not wait for all criteria.",
            "Assess **ongoing suicidal intent** at the same time.",
          ],
        },
        {
          title: "Special groups and latest updates",
          points: [
            "In **pregnancy**, treat the mother with NAC as usual - it protects the fetus.",
            "**Children** rarely reach toxicity from accidental syrup; same thresholds apply.",
            "**Alcohol, malnutrition and ATT** lower the threshold - treat readily.",
            "In **India**, think viral (E/A) and ATT liver failure first - see the Poisoning topic.",
            "**US-Canada 2023** endorsed the SNAP regimen and staggered-ingestion rules.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antidote and adjuncts",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            [
              "N-acetylcysteine (SNAP)",
              "200 mg/kg over 4 h, then 100 mg/kg over 16 h IV",
              "~20 h; extend if ALT/INR rising",
              "Anaphylactoid flushing/wheeze in first hour; pause and give antihistamine",
            ],
            [
              "N-acetylcysteine (3-bag)",
              "150, then 50, then 100 mg/kg IV",
              "~21 h, total 300 mg/kg",
              "More reactions and dosing errors than SNAP",
            ],
            [
              "Activated charcoal",
              "1 g/kg (adult 50 g) PO/NG",
              "Once, within 1-2 h",
              "Aspiration if airway unprotected; not for drowsy patient",
            ],
            [
              "IV dextrose",
              "25-50 mL of 25% IV",
              "Repeat to keep glucose normal",
              "Fluid overload; phlebitis with high concentration",
            ],
          ],
        },
        {
          heading: "Clinical stages",
          columns: ["Stage", "Time", "What you see"],
          rows: [
            ["1", "0-24 h", "Well or nausea, vomiting; normal bloods"],
            ["2", "24-72 h", "RUQ pain, rising AST/ALT and INR"],
            ["3", "72-96 h", "Jaundice, encephalopathy, bleeding, acidosis"],
            ["4", "4 d-2 wk", "Full recovery, or multi-organ failure"],
          ],
        },
        {
          heading: "King's College transplant criteria",
          columns: ["Pathway", "Threshold", "Note"],
          rows: [
            ["Single marker", "Arterial pH under 7.30 after resuscitation", "Alone qualifies"],
            ["Three-part (all)", "INR over 6.5", "Combine with the next two"],
            ["Three-part (all)", "Creatinine over 300 micromol/L (3.4 mg/dL)", "With INR and encephalopathy"],
            ["Three-part (all)", "Grade III-IV encephalopathy", "Completes the triad"],
            ["Added marker", "Lactate over 3.5 mmol/L early", "Adverse prognostic sign"],
          ],
        },
      ],
      remember: [
        "**Timing decides** - 4-hour level, nomogram, NAC within 8 hours.",
        "**NAPQI is the villain, glutathione the shield, NAC refills it.**",
        "**Zone 3** necrosis - most CYP2E1, least oxygen.",
        "**When in doubt, treat** - NAC is safe, withholding it kills.",
        "**King's: pH < 7.30, OR INR>6.5 + Cr>300 + encephalopathy.**",
        "**No prophylactic FFP** - it masks the INR you need.",
        "**Nomogram only for a single, timed, acute ingestion.**",
        "**Survivors heal fully** - no chronic liver disease afterwards.",
      ],
    },
  },
};

export default revision;
