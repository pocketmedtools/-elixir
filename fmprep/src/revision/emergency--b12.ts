import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"emergency-peri-arrest-arrhythmias": {
    checked: "2026-12",
    updated: [
      "AHA 2025: first shock for atrial fibrillation at least 200 J; otherwise follow the device setting or use the maximum",
      "AHA 2025: sotalol removed from the tachycardia algorithm; term changed to narrow-complex tachycardia",
      "AHA 2025: polymorphic VT is always unstable and is defibrillated at once",
      "Resuscitation Council UK 2025: no major adult ALS change since 2021; adenosine 6, 12, 18 mg kept",
    ],
    master: {
      heading: "Peri-arrest arrhythmias in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Fast or slow rhythm with a pulse that causes or threatens circulatory collapse"],
        ["Unstable features", "Shock, syncope, ischaemia, severe heart failure"],
        ["First steps", "ABCDE, pulse, oxygen if hypoxic, monitor, IV, pads, 12-lead if no delay"],
        ["Unstable tachycardia", "Synchronised shock: AF and flutter 200 J, regular narrow and monomorphic VT 100 J, escalate"],
        ["Polymorphic VT", "Unsynchronised defibrillation; magnesium 2 g if torsades"],
        ["Stable narrow regular", "Modified Valsalva, adenosine 6 mg then 12 mg"],
        ["Stable broad regular", "Treat as VT: amiodarone 150 mg over 10 minutes; never verapamil"],
        ["Pre-excited AF", "Cardiovert; no adenosine, verapamil, beta-blocker or digoxin"],
        ["Unstable bradycardia", "Atropine 1 mg every 3-5 minutes to 3 mg"],
        ["Atropine fails", "Transcutaneous pacing, adrenaline 2-10 microgram/min or dopamine 5-20 microgram/kg/min"],
        ["Capture", "Electrical on ECG plus mechanical at the femoral pulse"],
        ["Causes to fix", "Potassium, magnesium, ischaemia, hypoxia, drugs, oleander, organophosphate"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Tachycardia with a pulse",
        steps: [
          { label: "ABCDE, monitor, IV, pads", detail: "No pulse means CPR and the arrest algorithm" },
          { label: "Unstable because of the rhythm?", detail: "Shock, syncope, ischaemia, severe heart failure", tone: "decision" },
          { label: "Yes: synchronised cardioversion", detail: "Up to 3 shocks; polymorphic VT gets an unsynchronised shock", tone: "warn" },
          { label: "No: 12-lead, read the QRS", detail: "Narrow or broad (0.12 s), regular or irregular", tone: "decision" },
          { label: "Narrow regular", detail: "Modified Valsalva, adenosine 6 mg then 12 mg" },
          { label: "Broad regular", detail: "Amiodarone 150 mg IV over 10 minutes" },
          { label: "Sinus rhythm restored", detail: "Repeat ECG, correct K and Mg, find the cause", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Unstable bradycardia",
        steps: [
          { label: "Oxygen, IV, monitor, find the cause", detail: "Potassium, drugs, toxin, inferior MI" },
          { label: "Atropine 1 mg IV", detail: "Repeat every 3-5 minutes, maximum 3 mg" },
          { label: "Transcutaneous pacing", detail: "60-80/min; raise current until capture, then add 5-10 mA", tone: "warn" },
          { label: "Adrenaline or dopamine infusion", detail: "2-10 microgram/min or 5-20 microgram/kg/min" },
          { label: "Transvenous pacing", detail: "Cardiology; permanent pacemaker if infranodal block", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Synchronised shock or defibrillation?",
        columns: ["Point", "Synchronised", "Unsynchronised"],
        rows: [
          ["Pulse", "Present", "Absent, or polymorphic VT"],
          ["Timing", "On the R wave", "Immediately"],
          ["Used for", "AF, flutter, SVT, monomorphic VT", "VF, pulseless VT, polymorphic VT"],
          ["Common error", "Not pressing SYNC again", "Leaving SYNC on, so no shock"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A peri-arrest rhythm is fast or slow, has a **pulse**, and threatens arrest.",
            "Tachycardia that causes collapse is usually **150/min or more**; bradycardia is usually under 50/min.",
            "A rate of 100-150/min in a sick patient is often sinus tachycardia. Treat the cause.",
            "Decide stability first; the exact rhythm name comes second.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Heart: acute MI, old scar, cardiomyopathy, mitral stenosis.",
            "Blood: high or low **potassium**, low magnesium, hypoxia, acidosis.",
            "Drugs: beta-blockers, verapamil, digoxin, amiodarone and QT-prolonging drugs.",
            "Indian toxins: yellow oleander, organophosphate, aluminium phosphide, aconite.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Fast rates shorten **diastole**, so filling and coronary flow both fall.",
            "A shock ends re-entry; it does not help automatic rhythms such as sinus tachycardia.",
            "A shock on the T wave can cause VF, so **synchronise to the R wave**.",
            "Atropine helps the AV node, not the His-Purkinje system.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Four unstable features: **shock, syncope, ischaemia, severe heart failure**.",
            "Cannon A waves in the neck suggest AV dissociation, so think of VT.",
            "Look for a fistula arm, pinpoint pupils, secretions and a pacemaker scar.",
            "A normal blood pressure does not exclude VT.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "ECG questions: fast or slow, QRS over **0.12 s** or not, regular or irregular.",
            "Regular rate near 150/min suggests **atrial flutter with 2:1 block**.",
            "Bedside glucose and blood gas potassium come before laboratory results.",
            "Repeat the 12-lead ECG after conversion to look for MI, delta wave and long QT.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Unstable tachycardia: **synchronised cardioversion** with quick light sedation.",
            "Energy: AF and flutter 200 J; regular narrow and monomorphic VT 100 J; then escalate.",
            "Stable regular narrow rhythm: modified Valsalva, then **adenosine 6 mg, then 12 mg**.",
            "Stable VT: **amiodarone 150 mg IV over 10 minutes**.",
            "Unstable bradycardia: **atropine 1 mg IV** every 3-5 minutes, maximum 3 mg.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Three failed shocks: give amiodarone 300 mg over 10-20 minutes and shock again.",
            "Atropine fails: start **transcutaneous pacing** or an adrenaline infusion at once.",
            "Pacing: 60-80/min, raise current until capture, then add 5-10 mA.",
            "Prove mechanical capture at the **femoral pulse**, not the carotid.",
            "Torsades: magnesium 2 g IV, potassium 4.5-5 mmol/L, stop QT drugs.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Dialysis patient with a slow broad rhythm: give **calcium gluconate 10% 30 mL** first.",
            "Pre-excited AF: cardiovert, and avoid all AV-nodal blockers.",
            "Pregnancy: cardioversion and adenosine are safe; displace the uterus to the left.",
            "Child: cardiovert at 0.5-1 J/kg, then 2 J/kg.",
            "Child under 60/min with poor perfusion after oxygen: start **CPR**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Shocks can cause burns, VF, embolism and post-shock bradycardia.",
            "Mobitz II, broad complete block and pauses over 3 seconds can end in asystole.",
            "Verapamil in VT can cause fatal hypotension.",
            "Admit all VT, high-grade block, syncope, ischaemia and poisoning.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "AHA 2025: first AF shock of **at least 200 J**.",
            "AHA 2025: use the device energy, or maximum if unknown.",
            "AHA 2025: sotalol is out of the algorithm.",
            "UK 2025 still allows a third adenosine dose of 18 mg.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in peri-arrest arrhythmia",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adenosine", "6 mg rapid IV, then 12 mg", "Seconds; 1-2 min between doses", "Chest tightness; avoid in asthma, pre-excited AF"],
            ["Atropine", "1 mg IV", "Every 3-5 min, max 3 mg", "Poor effect in infranodal block"],
            ["Amiodarone", "150 mg IV over 10 min (300 mg after failed shocks)", "Then 1 mg/min for 6 h", "Hypotension, phlebitis; avoid in long QT"],
            ["Adrenaline", "2-10 microgram/min IV", "Until paced", "Ischaemia, ectopics"],
            ["Dopamine", "5-20 microgram/kg/min IV", "Until paced", "Tachycardia, extravasation"],
            ["Magnesium sulphate", "2 g IV over 10 min", "Repeat or infuse if recurrent", "Hypotension; care in renal failure"],
            ["Calcium gluconate 10%", "30 mL IV over 5-10 min", "Repeat if ECG abnormal", "Tissue injury if it leaks"],
          ],
        },
        {
          heading: "Rhythm and action",
          columns: ["Rhythm", "Unstable", "Stable"],
          rows: [
            ["Narrow regular", "Sync shock 100 J", "Valsalva, adenosine"],
            ["AF", "Sync shock 200 J or more", "Rate control, anticoagulation"],
            ["Monomorphic VT", "Sync shock 100 J, escalate", "Amiodarone"],
            ["Polymorphic VT", "Defibrillate", "Magnesium, correct potassium"],
            ["Pre-excited AF", "Sync shock", "Procainamide or planned shock"],
          ],
        },
        {
          heading: "VT or SVT with aberrancy",
          columns: ["Feature", "VT", "SVT with aberrancy"],
          rows: [
            ["History", "Old MI, cardiomyopathy", "Young, known SVT"],
            ["P waves", "Dissociated; fusion beats", "Linked to QRS"],
            ["Axis", "North-west", "Normal"],
            ["Chest leads", "Concordant", "Normal transition"],
          ],
        },
      ],
      remember: [
        "**SSIF**: Shock, Syncope, Ischaemia, Failure.",
        "Fast and unstable: shock. Slow and unstable: atropine, then pace.",
        "Broad and fast is VT until proved otherwise.",
        "Press **SYNC** before every shock.",
        "Capture on the screen is not a pulse in the groin.",
        "**BRASH**: Bradycardia, Renal failure, AV-node blocker, Shock, Hyperkalaemia.",
        "Adenosine: big vein, fast push, big flush.",
      ],
    },
  },
};

export default revision;
