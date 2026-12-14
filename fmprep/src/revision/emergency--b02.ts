import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-emergency-airway": {
    checked: "2026-10",
    updated: [
      "DAS 2025 adult unanticipated difficult intubation guideline: videolaryngoscope default, limited attempts, scalpel-bougie-tube FONA.",
      "SCCM 2023 RSI guideline: no first-pass difference between succinylcholine and rocuronium; no preferred induction agent.",
      "DEVICE trial 2023 and PREOXI trial 2024: videolaryngoscopy and NIV preoxygenation reflected.",
      "AHA/ERC 2025: 1 breath every 6 s with advanced airway; back blows added for adult choking (AHA 2025).",
    ],
    master: {
      heading: "Emergency airway management in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Stepwise **opening, protection and oxygenation** of the airway; aim is **oxygenation, not the tube**; tongue fall is the commonest obstruction in the unconscious."],
        ["Indications for definitive airway", "Failure to **maintain/protect** airway, failure of **oxygenation/ventilation**, **anticipated course**; GCS 8 or below in head injury."],
        ["Assessment", "Look-listen-feel; snoring (tongue), gurgling (fluid), stridor (larynx); **LEMON, MOANS, RODS, SMART**; Mallampati I-IV, Cormack-Lehane 1-4; shock index over 0.9."],
        ["Positioning", "**Head tilt-chin lift**; **jaw thrust + MILS** in trauma; sniffing (35 deg flexion, 15 deg extension); **ramp** ear to sternal notch in obesity."],
        ["Adjuncts", "**OPA** incisor to jaw angle, no gag reflex; **NPA** nostril to tragus, tolerated with gag, caution basal skull fracture; Yankauer suction."],
        ["Bag-mask", "**Two-person** grip, O2 15 L/min with reservoir, **500-600 mL over 1 s**, 10/min with pulse; 30:2 in CPR; avoid gastric inflation."],
        ["Supraglottic airway", "**i-gel** 3 (30-60 kg), 4 (50-90 kg), 5 (over 90 kg); rescue after failed intubation; not full aspiration protection."],
        ["RSI", "7 Ps, **SOAP-ME**; preoxygenate 3 min (NIV if hypoxaemic); **ketamine 1-2 mg/kg**; **succinylcholine 1.5 mg/kg** or **rocuronium 1.2 mg/kg**; ETT 7-8 mm; depth 21/23 cm."],
        ["Confirmation", "**Waveform capnography** over 6 breaths - no trace = wrong place; X-ray tip 3-5 cm above carina."],
        ["Failed airway", "DAS plan A (tube), B (SGA), C (facemask), D (**front-of-neck access**); declare **CICO**; scalpel-bougie-tube, 6.0 cuffed tube."],
        ["Special groups", "Pregnancy smaller tube, uterine displacement; child (age/4)+3.5 cuffed; head injury avoid SpO2 under 90 and SBP under 90; OP poisoning avoid succinylcholine."],
        ["Complications", "Oesophageal intubation, right bronchus intubation, hypotension, hypoxaemia, arrest, aspiration, hyperkalaemia with succinylcholine."],
        ["Latest updates", "DAS 2025, SCCM RSI 2023, DEVICE 2023, PREOXI 2024, AHA/ERC 2025."],
      ],
    },
    flows: [
      {
        kind: "ladder",
        heading: "Airway escalation ladder",
        caption: "Move up only when the step below fails. [ERC 2025, DAS 2025]",
        steps: [
          { label: "Position and suction", detail: "Head tilt-chin lift or jaw thrust; Yankauer suction" },
          { label: "Adjunct + oxygen", detail: "OPA (no gag) or NPA (gag present); O2 15 L/min" },
          { label: "Two-person bag-mask ventilation", detail: "500-600 mL over 1 s, 10/min, reservoir attached" },
          { label: "Supraglottic airway", detail: "i-gel sized by weight", tone: "decision" },
          { label: "RSI and tracheal tube", detail: "Ketamine + succinylcholine or rocuronium; capnography" },
          { label: "Front-of-neck access", detail: "Declare CICO; scalpel-bougie-tube", tone: "warn" },
        ],
      },
      {
        kind: "flow",
        heading: "DAS failed intubation plan",
        caption: "Adult unanticipated difficult intubation. [DAS 2025]",
        steps: [
          { label: "Plan A: facemask and intubation", detail: "Videolaryngoscope, bougie; limited attempts" },
          { label: "Failed intubation - call for help", tone: "decision" },
          { label: "Plan B: supraglottic airway", detail: "Second-generation SGA; oxygenate" },
          { label: "Plan C: final facemask attempt", detail: "Two-person; wake or continue if oxygenating", tone: "decision" },
          { label: "Plan D: front-of-neck access", detail: "CICO declared; scalpel-bougie-tube cricothyroidotomy", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "OPA versus NPA",
        caption: "The adjunct viva. [ERC 2025]",
        columns: ["Feature", "Oropharyngeal airway", "Nasopharyngeal airway"],
        rows: [
          ["Sizing", "Incisors to angle of mandible", "Nostril to tragus"],
          ["Gag reflex", "Must be absent", "Tolerated"],
          ["Insertion", "Inverted then rotate 180 deg (adult)", "Lubricated, bevel to septum"],
          ["Caution", "Vomiting, laryngospasm if awake", "Basal skull fracture, coagulopathy"],
          ["Best use", "Deeply unconscious, BVM", "Seizure, trismus, semi-conscious"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Airway care means **open, protect, oxygenate**, in that order.",
            "In the unconscious patient the **tongue** is the commonest cause of obstruction.",
            "Brain injury starts within **4-6 minutes** of complete obstruction.",
            "The goal is **oxygenation**, not the tube.",
            "Peri-intubation adverse events occur in about **4 of 10** critically ill patients.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**LEMON** predicts difficult laryngoscopy; **MOANS** difficult bag-mask ventilation.",
            "**Mallampati** III-IV and **Cormack-Lehane** 3-4 mean a difficult view.",
            "**RODS** predicts difficult SGA; **SMART** difficult cricothyroidotomy.",
            "**Physiologically difficult** airway: hypoxaemia, hypotension, shock index over 0.9, acidosis.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Snoring** means tongue; **gurgling** means fluid; **stridor** means larynx.",
            "**See-saw breathing** with silence means complete obstruction.",
            "A patient who **talks normally** has a patent airway for now.",
            "Normal SpO2 on high-flow oxygen can hide rising **CO2**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Head tilt-chin lift**; use **jaw thrust** if spine injury is possible.",
            "**OPA** only without a gag reflex; **NPA** if gag present.",
            "Oxygen **15 L/min** by non-rebreather, then target SpO2 94-98%.",
            "**Two-person bag-mask**: 500-600 mL over 1 second, 10 breaths per minute.",
            "Use an **i-gel** if bag-mask fails or intubation fails.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Prepare with **SOAP-ME** and say the failed-airway plan aloud.",
            "Preoxygenate **3 minutes**; use NIV if hypoxaemic; nasal oxygen during apnoea.",
            "Induce with **ketamine 1-2 mg/kg**; paralyse with succinylcholine 1.5 mg/kg or rocuronium 1.2 mg/kg.",
            "Use a **videolaryngoscope** and bougie; ETT 7-7.5 mm women, 7.5-8 mm men.",
            "Confirm with **waveform capnography**: no trace means wrong place.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Follow **DAS plans A to D**; declare **CICO** early.",
            "Front-of-neck access: **scalpel-bougie-tube** with a 6.0 cuffed tube.",
            "After intubation: secure, X-ray, sedate, ventilate **6-8 mL/kg** predicted weight.",
            "Sudden deterioration on ventilator: think **DOPE**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: fast desaturation, smaller tube, uterine displacement.",
            "**Children**: tube (age/4)+3.5 cuffed; needle cricothyroidotomy under about 8-12 years.",
            "**Head injury**: avoid SpO2 under 90% and SBP under 90 mmHg.",
            "**OP poisoning** and old burns: avoid succinylcholine.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Oesophageal intubation** is the most lethal and preventable error.",
            "Unilateral breath sounds suggest **right bronchus** intubation.",
            "Post-intubation **hypotension** affects about one in four; give fluid and vasopressor.",
            "Red flags: stridor at rest, drooling, inhalation burns, GCS 8 or below with vomiting.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**DAS 2025**: videolaryngoscope default and scalpel-bougie-tube rescue.",
            "**SCCM 2023**: succinylcholine and rocuronium equal for first-pass success.",
            "**PREOXI 2024**: NIV preoxygenation reduced hypoxaemia.",
            "**AHA 2025**: back blows plus abdominal thrusts for adult choking.",
          ],
        },
      ],
      tables: [
        {
          heading: "RSI drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ketamine", "1-2 mg/kg IV", "10-15 min", "Raises BP; preferred in shock and asthma"],
            ["Etomidate", "0.2-0.3 mg/kg IV", "3-5 min", "Adrenal suppression, myoclonus"],
            ["Propofol", "1-2 mg/kg IV", "5-10 min", "Hypotension; reduce or avoid in shock"],
            ["Succinylcholine", "1.5 mg/kg IV", "6-10 min", "Hyperkalaemia; avoid in old burns, crush, OP poisoning"],
            ["Rocuronium", "1.2 mg/kg IV", "45-60 min", "Long paralysis; sugammadex 16 mg/kg reverses"],
          ],
        },
        {
          heading: "Airway grades",
          columns: ["Grade", "Mallampati (view with mouth open)", "Cormack-Lehane (laryngoscopy)"],
          rows: [
            ["1 / I", "Soft palate, fauces, uvula, pillars", "Full glottis"],
            ["2 / II", "Soft palate, fauces, uvula", "Posterior glottis"],
            ["3 / III", "Soft palate, base of uvula", "Epiglottis only"],
            ["4 / IV", "Hard palate only", "No laryngeal structure"],
          ],
        },
        {
          heading: "Noisy breathing differential",
          columns: ["Sound", "Level", "Fix"],
          rows: [
            ["Snoring", "Pharynx (tongue)", "Positioning, OPA/NPA"],
            ["Gurgling", "Fluid in airway", "Suction, recovery position"],
            ["Stridor", "Larynx/trachea", "Oxygen, senior help, treat cause"],
            ["Wheeze", "Lower airways", "Bronchodilator"],
          ],
        },
      ],
      remember: [
        "**No trace = wrong place.**",
        "**LEMON** laryngoscopy, **MOANS** bag-mask, **RODS** SGA, **SMART** cricothyroidotomy.",
        "**SOAP-ME** before intubation; **DOPE** when the ventilated patient crashes.",
        "OPA: incisor to jaw angle. NPA: nostril to tragus.",
        "**Resuscitate before you intubate.**",
        "Airway beats C-spine when jaw thrust fails.",
        "Child ETT: (age/4)+4 uncuffed, depth (age/2)+12 cm.",
      ],
    },
  },
};

export default revision;
