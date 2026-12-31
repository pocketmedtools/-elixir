import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "cardiovascular-hf-self-care": {
    checked: "2026-10",
    updated: [
      "ESC 2026 HF guideline: HFrEF under 50%, HFpEF 50% or more; decompensated HF replaces acute HF; section on education and self-care.",
      "TIME-HF (2026, India): nurse-coordinated, app-supported care gave 22% fewer deaths at 2 years.",
      "FRESH-UP (2025): no benefit from a routine 1,500 mL fluid limit in stable HF.",
      "ESC 2023 update: early, frequent visits with rapid titration over 6 weeks after discharge.",
    ],
    master: {
      heading: "HF self-care and follow-up on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Patient and family **maintain, monitor and manage** heart failure every day, backed by planned team contact."],
        ["Indian data", "NHFR: mean age 60, IHD 72%, **90-day mortality 14.2%**, GDMT in 47.5%."],
        ["Precipitants", "Missed drugs, salt, **NSAIDs**, infection, AF, ischaemia, anaemia, high BP."],
        ["Weight rule", "Each morning, after urine, same scale. **More than 2 kg in 3 days: extra diuretic and call.**"],
        ["Salt and fluid", "Salt under 5 g/day. **No routine fluid limit**; 1.5-2 L only if severe congestion or low sodium."],
        ["Medicines", "ARNI/ACEi, beta-blocker, MRA, SGLT2i save lives; diuretic relieves. Know the sick-day rule."],
        ["Flexible diuretic", "Furosemide 40 to 80 mg for 3 days, then back. No fall in 2 days: same-day review."],
        ["Activity and vaccines", "Walk to 30 min most days; rehabilitation; influenza yearly and pneumococcal."],
        ["Follow-up", "Within 1-2 weeks, then weeks 2, 3, 6; 3-monthly when stable; bloods 1-2 weeks after each change."],
        ["Team", "Nurse-led programme (Class I); ASHA, CHO, medical officer; NP-NCD, Jan Aushadhi, PM-JAY."],
        ["Red flags", "Rest breathlessness, SpO2 under 90%, syncope, chest pain, SBP under 90, K over 6.0."],
        ["Refer", "Two admissions a year, LVEF 35% or less at 3 months, drug intolerance, advanced HF."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Weight has gone up at home - what to do",
        steps: [
          { label: "More than 2 kg in 3 days", detail: "Repeat on the same scale", tone: "decision" },
          { label: "Any red sign?", detail: "Rest breathlessness, chest pain, faint, confusion: call 108", tone: "warn" },
          { label: "Find the cause", detail: "Missed tablets, NSAID, salt, infection, irregular pulse" },
          { label: "Extra diuretic as written", detail: "For example furosemide 40 to 80 mg for 3 days; call the team" },
          { label: "Review at 48 hours", detail: "Not falling: same-day visit, IV diuretic", tone: "decision" },
          { label: "Back to dry weight", detail: "Usual dose; K and creatinine in 1-2 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Follow-up after discharge",
        steps: [
          { label: "Before discharge", detail: "Dry weight, teach-back, written plan, date booked" },
          { label: "Week 1-2", detail: "Congestion, BP, K, creatinine; start raising doses" },
          { label: "Weeks 2, 3 and 6", detail: "Titrate all four drugs towards target" },
          { label: "Month 3", detail: "Echo; ICD if LVEF 35% or less, CRT if wide QRS", tone: "decision" },
          { label: "Every 3 months", detail: "Family physician; monthly weight and BP at health centre", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Traffic-light plan",
        root: "How am I today?",
        arms: [
          { label: "Green", tone: "good", steps: ["Weight steady", "Usual activity", "Continue medicines and walking"] },
          { label: "Amber", tone: "decision", steps: ["Over 2 kg in 3 days, swelling, extra pillow", "Extra diuretic", "Call the same day"] },
          { label: "Red", tone: "warn", steps: ["Breathless at rest, chest pain, faint", "Sit upright", "Call 108"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Self-care** means maintain, monitor and manage.",
            "NHFR India: mean age about 60, **ischaemic heart disease 72%**.",
            "**90-day mortality is 14.2%**; under half of eligible patients get full drug therapy.",
            "The first weeks after discharge are the **vulnerable phase**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Missed medicines** are the commonest avoidable cause of decompensation.",
            "Salt: pickle, papad, namkeen, packaged food, effervescent tablets.",
            "**NSAIDs**, steroids, pioglitazone, and verapamil or diltiazem in HFrEF.",
            "Infection, new AF, ischaemia, anaemia, high BP, thyroid disease.",
            "Depression, poor memory, living alone and cost.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "RAAS retains salt and water: **1 litre equals 1 kg**.",
            "Fluid builds up **days before** breathlessness.",
            "Cachexia hides fluid, so **reset the dry weight** every few months.",
            "Low sodium means excess water; do not give salt.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Read the diary; ask about pillows, night waking, swelling and stairs.",
            "**Raised JVP** is the best sign of congestion.",
            "Clear lungs do not exclude congestion.",
            "Count the pulse for a minute; check standing BP.",
            "Cold hands and drowsiness mean **low output**: refer.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "K and creatinine **1-2 weeks after each drug change**, then every 3-6 months.",
            "Accept a creatinine rise **up to 50%** if well and K is 5.5 or less.",
            "MRA: halve at K over 5.5, stop at **6.0 or more**.",
            "Hb, ferritin and TSAT yearly; NT-proBNP if in doubt.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Weigh daily**: morning, after urine, same scale, same clothes.",
            "**More than 2 kg in 3 days**: extra diuretic and call.",
            "Salt under **5 g a day**; not salt-free.",
            "**No routine fluid restriction** in stable patients.",
            "Walk most days; stop tobacco; paracetamol, not NSAIDs.",
            "Check understanding by **teach-back**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Four foundational drugs save lives; raise doses every 1-2 weeks.",
            "**Flexible diuretic**: double for 3 days, then return.",
            "**Sick day**: pause diuretic, SGLT2i, MRA and ACEi/ARNI; keep the beta-blocker.",
            "Stop SGLT2i **3 days before surgery**.",
            "No response in 2 days: torsemide or IV furosemide.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Elderly: large-print diary, carer, standing BP.",
            "CKD: more frequent potassium checks.",
            "Diabetes: avoid pioglitazone and saxagliptin.",
            "Women: contraception on ACEi, ARNI, MRA or SGLT2i.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review **within 1-2 weeks**, then weeks 2, 3 and 6.",
            "**Nurse-led programme is Class I**; ASHA and CHO can do monthly checks.",
            "Influenza yearly and pneumococcal vaccine.",
            "Refer for two admissions a year or LVEF 35% or less at 3 months.",
            "**Red flags**: rest breathlessness, SpO2 under 90%, syncope, SBP under 90.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**TIME-HF 2026 (India)**: 22% fewer deaths with nurse-coordinated care.",
            "**FRESH-UP 2025**: liberal fluid was as good, with less thirst.",
            "**SODIUM-HF 2022**: very low sodium did not reduce events.",
            "**STRONG-HF**: death or readmission 15.2% against 23.3%.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in HF follow-up",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Furosemide", "20-40 mg oral morning", "Lowest dose for dry weight", "Low K, dehydration, gout"],
            ["Ramipril", "2.5 mg oral twice daily", "To 5 mg twice daily, long term", "Cough, high K, angioedema"],
            ["Sacubitril-valsartan", "24/26-49/51 mg oral twice daily", "To 97/103 mg twice daily", "Low BP; 36 h gap after ACEi"],
            ["Bisoprolol", "1.25 mg oral daily", "To 10 mg, long term", "Bradycardia; never stop suddenly"],
            ["Spironolactone", "25 mg oral daily", "To 50 mg, long term", "High K, gynaecomastia"],
            ["Dapagliflozin", "10 mg oral daily", "Long term", "Thrush, ketoacidosis; pause if unwell"],
          ],
        },
        {
          heading: "Traffic-light plan",
          columns: ["Zone", "Signs", "Action"],
          rows: [
            ["Green", "Steady weight, usual activity", "Continue"],
            ["Amber", "Over 2 kg in 3 days, swelling, extra pillow", "Extra diuretic, call the same day"],
            ["Amber - dry", "Giddy, vomiting, 2 kg below dry weight", "Skip diuretic, call"],
            ["Red", "Rest breathlessness, chest pain, faint", "Call 108"],
          ],
        },
        {
          heading: "Swelling or breathlessness - which cause?",
          columns: ["Cause", "Weight", "Clue"],
          rows: [
            ["Worsening HF", "Rises fast", "High JVP, orthopnoea"],
            ["COPD flare", "Steady", "Wheeze, sputum"],
            ["Anaemia", "Steady", "Pallor, low ferritin or TSAT"],
            ["Pulmonary embolism", "Steady", "Sudden, clear chest"],
            ["Amlodipine", "Little change", "Ankles only, normal JVP"],
          ],
        },
      ],
      remember: [
        "**MAWDS**: Medicines, Activity, Weight, Diet, Symptoms.",
        "**2 kg in 3 days**: the number to repeat.",
        "A weight rule needs an **action** written next to it.",
        "Water tablet relieves; **four drugs save lives**.",
        "Avoid excess salt; **do not fix fluids** in stable patients.",
        "Always ask about **painkillers**.",
        "Look at the **neck veins**, not only the lungs.",
      ],
    },
  },
};

export default revision;
