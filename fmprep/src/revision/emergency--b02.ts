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
  "emergency-emergency-drugs": {
    checked: "2026-10",
    updated: [
      "AHA/ERC 2025: adrenaline 1 mg every 3-5 min and amiodarone 300/150 mg unchanged; vasopressin, calcium, bicarbonate not routine.",
      "ERC 2025: IV first, IO second in adult arrest (IVIO, PARAMEDIC-3).",
      "AHA 2025 bradycardia: atropine 1 mg to 3 mg, then pacing, dopamine or adrenaline infusion.",
      "SSC 2021: noradrenaline first-line, vasopressin second, peripheral start acceptable.",
      "NLEM 2022 availability of core resuscitation drugs noted.",
    ],
    master: {
      heading: "Emergency drugs and infusions in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Resuscitation drugs given in the first minutes of arrest, peri-arrest, shock, anaphylaxis; **10-fold and dilution errors** kill."],
        ["Receptors", "**Alpha-1** vasoconstriction; **beta-1** rate and contractility; **beta-2** bronchodilation, K+ into cells; **D1** renal vasodilation."],
        ["Adrenaline", "Arrest **1 mg IV 1:10,000** every 3-5 min (after 3rd shock in VF); anaphylaxis **0.5 mg IM 1:1000**; infusion 2-10 microgram/min; child 10 microgram/kg."],
        ["Atropine", "Bradycardia **1 mg IV (ERC 0.5 mg), max 3 mg**; not in arrest; OP poisoning **1.8-3 mg doubled every 5 min** to atropinisation; child 0.02 mg/kg."],
        ["Amiodarone", "Arrest **300 mg then 150 mg**; stable VT 300 mg over 20 min then 900 mg/24 h; in **5% dextrose**; thyroid, lung, liver toxicity."],
        ["Dopamine", "**5-20 microgram/kg/min**; D1, then beta-1, then alpha-1; renal dose myth; more arrhythmias (SOAP II); bradycardia with hypotension."],
        ["Noradrenaline / dobutamine", "NA **0.05-0.5 microgram/kg/min**, septic shock first-line, MAP 65; dobutamine **2.5-20**, low-output cardiogenic shock; vasopressin 0.03 U/min add-on."],
        ["Other drugs", "Adenosine 6-12 mg; magnesium 2 g torsades; calcium gluconate 10% 30 mL; bicarbonate 1 mmol/kg selected; naloxone 0.4 mg IV; dextrose 10% 150-200 mL."],
        ["Infusion formula", "**mL/h = dose x kg x 60 / concentration (microgram/mL)**; dopamine 200 mg/50 mL = 4000 microgram/mL; **rule of 6** in children."],
        ["Routes", "IV first, **IO** if IV fails; ET route obsolete; IM thigh for anaphylaxis; flush 20 mL after each arrest bolus."],
        ["Special groups", "Children per kg with adult ceiling; beta-blocked anaphylaxis glucagon 1-5 mg; CKD caution magnesium; pregnancy standard arrest doses."],
        ["Complications", "Arrhythmia, ischaemia, extravasation necrosis (phentolamine), lactic acidosis, hypotension with fast amiodarone."],
        ["Latest updates", "AHA/ERC 2025, SSC 2021, NLEM 2022, RCUK 2021 anaphylaxis."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Adult bradycardia drug flow",
        caption: "Peri-arrest bradycardia with adverse features. [AHA 2025, ERC 2025]",
        steps: [
          { label: "Bradycardia with shock, syncope, ischaemia or HF", detail: "Oxygen, IV access, 12-lead ECG, monitor", tone: "warn" },
          { label: "Atropine", detail: "1 mg IV (ERC 0.5 mg) every 3-5 min, max 3 mg" },
          { label: "Response?", tone: "decision" },
          { label: "No: pacing or infusion", detail: "Transcutaneous pacing, dopamine 5-20 microgram/kg/min or adrenaline 2-10 microgram/min" },
          { label: "Expert help and transvenous pacing", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing a vasoactive drug",
        caption: "Match the drug to the shock. [SSC 2021, ESC HF 2021]",
        root: "Hypotension after adequate fluid",
        arms: [
          { label: "Septic / vasodilatory", tone: "neutral", steps: ["Noradrenaline 0.05-0.5 microgram/kg/min", "Add vasopressin 0.03 U/min", "Then adrenaline"] },
          { label: "Cardiogenic, low output", tone: "decision", steps: ["Noradrenaline if MAP low", "Add dobutamine 2.5-20 microgram/kg/min", "Avoid dopamine"] },
          { label: "Anaphylactic", tone: "warn", steps: ["IM adrenaline 0.5 mg, repeat at 5 min", "Adrenaline infusion if refractory"] },
          { label: "Bradycardic", tone: "neutral", steps: ["Atropine up to 3 mg", "Dopamine or adrenaline infusion", "Pacing"] },
        ],
      },
      {
        kind: "compare",
        heading: "Adrenaline: arrest versus anaphylaxis",
        caption: "The most tested dosing contrast. [ERC 2025, RCUK 2021]",
        columns: ["Feature", "Cardiac arrest", "Anaphylaxis"],
        rows: [
          ["Strength", "1:10,000 (0.1 mg/mL)", "1:1000 (1 mg/mL)"],
          ["Adult dose", "1 mg", "0.5 mg"],
          ["Route", "IV / IO", "IM anterolateral thigh"],
          ["Repeat", "Every 3-5 min", "After 5 min"],
          ["Child", "10 microgram/kg (max 1 mg)", "0.01 mg/kg (max 0.5 mg)"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Emergency drugs are given in arrest, peri-arrest, shock, anaphylaxis, seizures and poisoning.",
            "**Ten-fold errors** and wrong dilutions are the classic fatal mistakes.",
            "Adrenaline comes as **1:1000 (1 mg/mL)**; dilute 1 mL in 10 mL for 1:10,000.",
            "Children are dosed **per kg** with an adult ceiling.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Alpha-1** constricts vessels; **beta-1** raises rate and force; **beta-2** dilates bronchi.",
            "Adrenaline in arrest works by **alpha-1** raising coronary perfusion pressure.",
            "**Noradrenaline** is mainly alpha-1; **dobutamine** mainly beta-1.",
            "Dopamine: D1 at low dose, beta-1 at 5-10, alpha-1 above 10 microgram/kg/min.",
            "Atropine blocks the vagus, so it fails in **infranodal block**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Arrest adrenaline **1 mg IV** every 3-5 minutes.",
            "Anaphylaxis adrenaline **0.5 mg IM** thigh, repeat at 5 minutes.",
            "Bradycardia atropine **1 mg IV**, maximum 3 mg.",
            "VF: adrenaline and **amiodarone 300 mg** after the 3rd shock; 150 mg after the 5th.",
            "SVT: **adenosine 6 mg** rapid push, then 12 mg.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Septic shock: **noradrenaline** 0.05-0.5 microgram/kg/min to MAP 65.",
            "Add **vasopressin** 0.03 U/min, then adrenaline if needed.",
            "Low-output cardiogenic shock: add **dobutamine** 2.5-20 microgram/kg/min.",
            "Bradycardia after atropine: **dopamine** 5-20 or adrenaline 2-10 microgram/min, or pacing.",
            "OP poisoning: atropine **doubled every 5 minutes** to atropinisation.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Formula: **mL/h = dose x kg x 60 / concentration**.",
            "Dopamine 200 mg in 50 mL gives **4000 microgram/mL**.",
            "**Rule of 6**: 6 x kg mg in 100 mL; 1 mL/h equals 1 microgram/kg/min.",
            "Use microdrip sets if no pump: drops per minute equal mL per hour.",
            "Any vasopressor infusion means **ICU or HDU** care.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Children: weight **(age + 4) x 2**; adrenaline 10 microgram/kg in arrest.",
            "Beta-blocked anaphylaxis: **glucagon** 1-5 mg IV.",
            "Elderly: lower sedative doses; watch amiodarone interactions.",
            "CKD: caution with repeated **magnesium**; hyperkalaemia more likely.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Never give **1:1000 adrenaline IV** bolus to a patient with a pulse.",
            "Vasopressor **extravasation**: stop, aspirate, infiltrate phentolamine.",
            "**Bicarbonate** inactivates catecholamines and precipitates calcium in one line.",
            "Atropine toxicity: delirium, hyperthermia, absent bowel sounds.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AHA/ERC 2025**: arrest doses unchanged; vasopressin, calcium, bicarbonate not routine.",
            "**ERC 2025**: IV first, IO second in adults.",
            "**SSC 2021**: noradrenaline first-line; peripheral start allowed.",
            "**NLEM 2022** lists the core resuscitation drugs.",
          ],
        },
      ],
      tables: [
        {
          heading: "Key emergency drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adrenaline (arrest)", "1 mg IV/IO of 1:10,000", "Every 3-5 min", "Post-ROSC tachyarrhythmia"],
            ["Adrenaline (anaphylaxis)", "0.5 mg IM of 1:1000", "Repeat at 5 min", "Never IV bolus with pulse"],
            ["Atropine", "1 mg IV (bradycardia)", "Every 3-5 min, max 3 mg", "Fails in infranodal block"],
            ["Amiodarone", "300 mg IV, then 150 mg", "Infusion 900 mg/24 h", "Hypotension; dilute in 5% dextrose"],
            ["Dopamine", "5-20 microgram/kg/min IV", "Titrate to BP and HR", "Arrhythmias; extravasation"],
            ["Noradrenaline", "0.05-0.5 microgram/kg/min IV", "Titrate to MAP 65", "Ischaemia; extravasation"],
            ["Adenosine", "6 mg rapid IV, then 12 mg", "Seconds", "Asthma, pre-excited AF"],
          ],
        },
        {
          heading: "Vasoactive comparison",
          columns: ["Drug", "Receptor", "Use"],
          rows: [
            ["Noradrenaline", "Alpha-1 more than beta-1", "Septic shock"],
            ["Adrenaline", "Beta and alpha", "Anaphylaxis, cold shock"],
            ["Dopamine", "D1, beta-1, alpha-1 by dose", "Bradycardia with hypotension"],
            ["Dobutamine", "Beta-1", "Low-output heart failure"],
          ],
        },
        {
          heading: "Infusion examples",
          columns: ["Dilution", "Patient and dose", "Rate"],
          rows: [
            ["Dopamine 200 mg/50 mL", "70 kg, 5 microgram/kg/min", "5.25 mL/h"],
            ["Dopamine 200 mg/50 mL", "60 kg, 10 microgram/kg/min", "9 mL/h"],
            ["Noradrenaline 4 mg/50 mL", "60 kg, 0.1 microgram/kg/min", "4.5 mL/h"],
            ["Dobutamine 250 mg/50 mL", "50 kg, 5 microgram/kg/min", "3 mL/h"],
          ],
        },
      ],
      remember: [
        "**Arrest 1 mg IV 1:10,000; anaphylaxis 0.5 mg IM 1:1000.**",
        "**Amiodarone 300 then 150**, in dextrose.",
        "Atropine: **max 3 mg** for bradycardia, **no ceiling** in OP poisoning.",
        "**Renal-dose dopamine is a myth.**",
        "Never forget the **60** in the infusion formula.",
        "**Adenosine 6-12-18** with a fast flush.",
        "Bicarbonate and calcium never share a line.",
      ],
    },
  },
  "emergency-medicolegal-emergency": {
    checked: "2026-10",
    updated: [
      "BNS, BNSS and BSA (2023) in force from 1 July 2024: all section numbers updated from IPC, CrPC and Evidence Act.",
      "BNS 116: grievous hurt incapacity period reduced from 20 to 15 days.",
      "BNSS 184: rape survivor's medical report to investigating officer within 7 days.",
      "MoRTH Cashless Treatment of Road Accident Victims Scheme 2025 (Rs 1.5 lakh, 7 days).",
      "NMC Professional Conduct Regulations 2023 held in abeyance; MCI 2002 regulations operative.",
    ],
    master: {
      heading: "Medicolegal cases in the ED in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Injury or ailment where the doctor thinks **police investigation is needed to fix responsibility**; doctor decides; if in doubt register; cannot be cancelled."],
        ["Which cases", "RTA, assault, firearm, **burns**, **poisoning**, sexual offences, **POCSO**, unknown unconscious, **brought dead**, custody injuries, suspicious deaths."],
        ["Duty to treat", "**Parmanand Katara 1989**; **BNSS 397** free treatment of rape/acid victims (old CrPC 357C); **BNS 200** penalty (old IPC 166B)."],
        ["Registration", "MLC register: number, time, identity, **two identification marks**, who brought; 'MLC' stamp; consent for examination."],
        ["Police intimation", "Written, to area police; note time, officer name and number; inform again at discharge, referral, **LAMA**, death."],
        ["Injury documentation", "Type, **size in cm**, site from landmarks, shape, colour, age, weapon; **simple, grievous (BNS 116), dangerous**; body diagram, photographs."],
        ["Evidence", "Clothes in **paper bags**; gastric aspirate, blood (fluoride), urine in poisoning; sexual assault kit; seal; **chain of custody**."],
        ["Dying declaration", "**BSA 26(a)**; magistrate preferred, doctor if urgent; certify **compos mentis**; own words, Q and A; no oath."],
        ["Sexual assault / POCSO", "Consent (12 years or older self); **no two-finger test**; EC and PEP; report to IO in **7 days (BNSS 184)**; POCSO **Section 19** mandatory report."],
        ["Brought dead", "No death certificate; inform police; inquest **BNSS 194**; post-mortem."],
        ["RTA and Good Samaritan", "**MV Act 134A**: no detention, no payment, identity optional; no advance deposit; cashless scheme Rs 1.5 lakh for 7 days."],
        ["Records", "MCI 2002: 3 years; **MLC until case closed**; copies within 72 h; no overwriting."],
        ["Key new sections", "Hurt BNS 114; grievous BNS 116; negligence death **BNS 106(1)**; duty to inform BNSS 33; consent BNS 25, 26, 30."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "MLC process in the emergency department",
        caption: "The order to follow and to write. [Reddy 35e, BNSS 2023]",
        steps: [
          { label: "Resuscitate and treat first", detail: "Parmanand Katara 1989; no waiting for police", tone: "warn" },
          { label: "Is it an MLC?", detail: "Doctor decides; if in doubt, register", tone: "decision" },
          { label: "Register in MLC book", detail: "Number, time, identity, two identification marks" },
          { label: "Written police intimation", detail: "Time, officer name, receipt" },
          { label: "Document and preserve", detail: "Injuries in cm, body diagram, sealed samples, chain of custody" },
          { label: "Injury report and updates", detail: "Inform police at discharge, referral, LAMA or death", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Dying declaration versus dying deposition",
        caption: "Classic viva comparison. [Reddy 35e, BSA 2023]",
        columns: ["Feature", "Dying declaration", "Dying deposition"],
        rows: [
          ["Recorded by", "Magistrate or doctor if urgent", "Magistrate only"],
          ["Oath", "No", "Yes"],
          ["Accused present", "No", "Yes"],
          ["Cross-examination", "No", "Yes"],
          ["Law", "BSA 26(a)", "Recorded deposition"],
        ],
      },
      {
        kind: "branch",
        heading: "Special MLC situations",
        caption: "What changes in each. [MoHFW 2014, POCSO 2012]",
        root: "MLC in the emergency department",
        arms: [
          { label: "Sexual assault", tone: "warn", steps: ["Informed consent", "No two-finger test", "EC, PEP, evidence kit", "Report in 7 days"] },
          { label: "Child (POCSO)", tone: "warn", steps: ["Mandatory report Section 19", "Woman doctor for girl", "Parent present"] },
          { label: "Brought dead", tone: "decision", steps: ["Declare death", "No death certificate", "Police inquest, post-mortem"] },
          { label: "Poisoning", tone: "neutral", steps: ["Treat first", "Gastric aspirate, blood, urine", "Seal and hand over"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An **MLC** needs police investigation to fix responsibility.",
            "The **attending doctor** decides; if in doubt, register it.",
            "An MLC **cannot be cancelled** once registered.",
            "From **1 July 2024**, BNS, BNSS and BSA replaced IPC, CrPC and Evidence Act.",
            "India had about **1.73 lakh** road crash deaths in 2023.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Injuries: road traffic, assault, firearm, falls in suspicious circumstances.",
            "**Burns, poisoning**, hanging, drowning and electrocution survivors.",
            "**Sexual offences** and any offence against a child under POCSO.",
            "Unknown unconscious patients, **brought dead** and custody cases.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Treat first**: Parmanand Katara 1989 forbids waiting for police.",
            "**BNSS 397**: free treatment for rape and acid attack victims.",
            "Refusal to treat such victims is punishable under **BNS 200**.",
            "**Good Samaritans** cannot be detained or forced to pay.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Register with number, time and **two identification marks**.",
            "Send **written police intimation**; record officer name and time.",
            "Record history in the **patient's own words**.",
            "Describe each injury: type, **size in cm**, site, age, weapon, nature.",
            "Seal samples and keep a **chain-of-custody** record.",
            "Inform police again at discharge, referral, LAMA or death.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Survivor **12 or older** consents for herself; under 12 a guardian consents.",
            "The **two-finger test is banned** (SC 2022).",
            "**POCSO Section 19**: doctor must report; Section 21 punishes failure.",
            "**Brought dead**: no death certificate; police inquest under BNSS 194.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Poisoning: **gastric aspirate**, blood in fluoride and plain tubes, urine.",
            "Alcohol: blood in fluoride; clean skin without alcohol swab.",
            "Sexual assault: swabs, clothes, nail scrapings in a sealed kit.",
            "Bullets: rubber-tipped forceps, cotton wrap, sealed.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Records: MCI 2002 says **3 years**; keep MLC records until the case ends.",
            "Give copies of records within **72 hours** of request.",
            "Never overwrite; strike through, initial and date.",
            "In court: facts and opinion within expertise; never guess.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "Grievous hurt is now **BNS 116**, with a 15-day incapacity limit.",
            "Death by negligence is **BNS 106(1)**; doctors face up to 2 years.",
            "**BNSS 184**: survivor report to police within 7 days.",
            "Attempted suicide is no longer an offence under the BNS.",
            "Cashless road accident scheme 2025: **Rs 1.5 lakh for 7 days**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Old and new sections",
          columns: ["Subject", "Old", "New"],
          rows: [
            ["Hurt", "IPC 319", "BNS 114"],
            ["Grievous hurt", "IPC 320", "BNS 116"],
            ["Death by negligence", "IPC 304A", "BNS 106(1)"],
            ["Non-treatment of victim", "IPC 166B", "BNS 200"],
            ["Free treatment of victims", "CrPC 357C", "BNSS 397"],
            ["Rape survivor examination", "CrPC 164A", "BNSS 184"],
            ["Police inquest", "CrPC 174", "BNSS 194"],
            ["Dying declaration", "IEA 32(1)", "BSA 26(a)"],
          ],
        },
        {
          heading: "Is it an MLC?",
          columns: ["Case", "MLC?", "Action"],
          rows: [
            ["Road traffic injury", "Yes", "Inform police"],
            ["Burns in a young married woman", "Yes", "Dying declaration if critical"],
            ["Poisoning", "Yes", "Preserve samples"],
            ["Brought dead", "Yes", "No death certificate"],
            ["Snake bite", "State policy", "Register if required for compensation"],
          ],
        },
        {
          heading: "Grievous hurt (BNS 116)",
          columns: ["Category", "Example"],
          rows: [
            ["Emasculation", "Loss of sexual capacity"],
            ["Permanent loss of sight or hearing", "Either eye or ear"],
            ["Loss or impairment of member or joint", "Amputation"],
            ["Disfigurement of head or face", "Permanent scar"],
            ["Fracture or dislocation", "Bone or tooth"],
            ["Endangering life or 15-day disability", "Severe pain, cannot do daily work"],
          ],
        },
      ],
      remember: [
        "**Treat first, paperwork later.**",
        "**If in doubt, make it an MLC.**",
        "BNS **116** grievous; BNS **106(1)** negligence; BNSS **397** free treatment.",
        "Dying declaration: **no oath, no cross-examination**.",
        "Two-finger test is **banned**.",
        "**Chain of custody**: every hand signs.",
        "Brought dead: **no death certificate**.",
      ],
    },
  },
};

export default revision;
