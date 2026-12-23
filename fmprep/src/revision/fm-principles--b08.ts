import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-quality-patient-safety": {
    checked: "2026-10",
    updated: [
      "WHO Global Patient Safety Report 2024: only about one third of countries have a national action plan",
      "NABH hospital standards, 6th edition, in force from 1 January 2025",
      "World Patient Safety Day 2026: safe care for noncommunicable diseases",
      "AGS Beers Criteria 2023: aspirin and warfarin starting advice changed for older adults",
    ],
    master: {
      heading: "Quality improvement and patient safety in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Quality", "Care that raises the chance of desired outcomes; STEEEP: safe, timely, effective, efficient, equitable, patient-centred"],
        ["Patient safety", "Organised effort to reduce avoidable harm; 1 in 10 harmed overall, up to 4 in 10 in primary care, up to 80% avoidable (WHO)"],
        ["Key terms", "Error, adverse event, near miss, sentinel event, never event; an error need not harm, and harm need not mean error"],
        ["Mechanism", "Swiss cheese model: active failures at the sharp end plus latent conditions in the system"],
        ["Error types", "Slip, lapse, mistake (rule or knowledge based), violation"],
        ["Model for Improvement", "Aim, measure, change; then Plan, Do, Study, Act in small repeated cycles"],
        ["Measures", "Outcome, process, balancing; run chart shift 6 points, trend 5 points"],
        ["Tools", "Driver diagram, fishbone, Pareto, process map; RCA looks back, FMEA looks forward"],
        ["After an incident", "Safe patient, keep evidence, disclose, report, analyse, act, support staff"],
        ["Just culture", "Console human error, coach at-risk behaviour, discipline reckless behaviour"],
        ["Medication safety", "High-risk situations, polypharmacy, transitions of care; reconcile, write units in full, know the eGFR"],
        ["India", "NPSIF 2018-2025, NQAS, Kayakalp, LaQshya, MusQan, NABH 6th edition, PvPI 1800-180-3024"],
        ["Finish with", "One worked PDSA from your OPD with numbers and dates"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "What to do after a patient safety incident",
        steps: [
          { label: "Make the patient safe", detail: "Stop the drug or procedure, treat the harm, call for help", tone: "warn" },
          { label: "Secure the evidence", detail: "Keep vial, syringe and chart; write a timed factual note" },
          { label: "Disclose to patient and family", detail: "What happened, sorry, what next, named contact" },
          { label: "Report", detail: "In-charge and incident form; ADR to PvPI, AEFI to the medical officer" },
          { label: "Was there severe harm or high potential?", detail: "Yes: full RCA. No: brief local review", tone: "decision" },
          { label: "Find root causes", detail: "Timeline, five whys, fishbone, latent conditions" },
          { label: "Act with strong measures", detail: "Remove hazard or force the right step; owner and date" },
          { label: "Feed back and support staff", detail: "Share the lesson without names; care for the second victim", tone: "good" },
        ],
      },
      {
        kind: "cycle",
        heading: "PDSA cycle - example: BP recording in the OPD",
        caption: "First answer three questions: aim, measure, change",
        steps: [
          { label: "Plan", detail: "Nurse records BP at triage; predict 8 of 10 done" },
          { label: "Do", detail: "One session, ten patients; note problems" },
          { label: "Study", detail: "Compare with prediction; plot on run chart", tone: "decision" },
          { label: "Act", detail: "Adopt, adapt or abandon; then a larger cycle", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "QI, audit and research",
        columns: ["Feature", "QI", "Audit", "Research"],
        rows: [
          ["Question", "How to do it better here?", "Is the standard met?", "What is right to do?"],
          ["Method", "Repeated PDSA", "Standard and re-audit", "Fixed protocol"],
          ["Data", "Run chart", "Per cent meeting standard", "P value, CI"],
          ["Ethics approval", "Usually not needed", "Usually not needed", "Needed"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Quality has six domains: **safe, timely, effective, efficient, equitable, patient-centred (STEEEP)**.",
            "**Patient safety** is organised work to reduce avoidable harm.",
            "WHO: **1 in 10** patients is harmed; in primary care up to **4 in 10**.",
            "Up to **80%** of primary care harm can be avoided.",
            "**Near miss** did not reach the patient; **adverse event** caused harm.",
            "**Sentinel event** means death, permanent harm or severe harm.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Task**: no protocol, look-alike drugs and unclear handwriting.",
            "**Person**: fatigue, interruption, bias and knowledge gap.",
            "**Team**: poor handover and fear of speaking up.",
            "**Organisation**: overcrowding, stock-outs and blame culture.",
            "**Transitions of care** and **polypharmacy** are the riskiest settings.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Swiss cheese model**: harm occurs when holes in several defences line up.",
            "**Active failures** happen at the sharp end; **latent conditions** wait in the system.",
            "**Donabedian**: structure, process, outcome.",
            "The system approach asks **why** defences failed, not who failed.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Slip**: attention fails. **Lapse**: memory fails.",
            "**Mistake**: the plan itself is wrong. **Violation**: the rule is broken on purpose.",
            "**NCC MERP A to I**: from potential error up to death.",
            "**Just culture**: console, coach or discipline according to behaviour.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Use three measures: **outcome, process and balancing**.",
            "**Run chart** shift: 6 or more points on one side of the median.",
            "**Run chart** trend: 5 or more points in one direction.",
            "**Control chart** adds limits at 3 sigma.",
            "**RCA** is reactive; **FMEA** is proactive.",
            "Incident reports show hazards, **not the true rate**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Start with three questions: **aim, measure, change**.",
            "The aim must have **a number and a date**.",
            "**Plan** and predict; **Do** a small test with a few patients.",
            "**Study** against the prediction; **Act** to adopt, adapt or abandon.",
            "Repeat on a larger scale, then build the step into routine work.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Medication safety: reconcile the list at **every transition**.",
            "Write **units in full**, and avoid trailing zeros.",
            "**Strong actions** remove the hazard; training alone is weak.",
            "Report every suspected reaction to **PvPI: 1800-180-3024**.",
            "Review over-65s on five or more drugs with **Beers or STOPP/START**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Surgical checklist**: sign in, time out, sign out.",
            "In the original trial deaths fell from **1.5% to 0.8%**.",
            "Hand over with **SBAR**, and read back verbal orders.",
            "**NEWS2** of 5 or more needs urgent review.",
            "Keep concentrated potassium out of ward stock.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Daily methotrexate in error: **stop, give folinic acid, admit**.",
            "Sulfonylurea hypoglycaemia recurs: **observe for 24 hours or more**.",
            "Never alter a record after an event.",
            "The clinician is the **second victim** and needs support.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO action plan 2021-2030**: 7 objectives and 35 strategies.",
            "**NPSIF 2018-2025**: India's framework with 6 objectives.",
            "**NABH 6th edition** applies from January 2025.",
            "Over **50,000** public facilities had NQAS certification by December 2025.",
            "**World Patient Safety Day** is 17 September.",
          ],
        },
      ],
      tables: [
        {
          heading: "High-alert and rescue drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Methotrexate", "7.5-15 mg oral once a WEEK", "Long term with CBC, LFT, creatinine", "Never daily; folic acid 5 mg weekly; avoid in pregnancy"],
            ["Warfarin", "5 mg oral once daily, then by INR", "INR 2-3 for AF or VTE", "Bleeding; many interactions"],
            ["Insulin (basal)", "10 units or 0.1-0.2 units/kg SC daily", "Raise 2 units every 3 days", "Write units; match U-40 syringe to vial"],
            ["Dextrose", "25 g IV (100 mL of 25%)", "Recheck at 15 minutes", "Give thiamine in alcohol use"],
            ["Adrenaline", "0.5 mg IM thigh; child 0.01 mg/kg", "Repeat every 5 minutes", "Not as an IV bolus in the clinic"],
            ["Naloxone", "0.4 mg IV or IM", "Repeat every 2-3 minutes", "Re-sedation, withdrawal"],
          ],
        },
        {
          heading: "Error types and remedies",
          columns: ["Type", "Example", "Remedy"],
          rows: [
            ["Slip", "Wrong look-alike vial picked", "Separate storage, labels"],
            ["Lapse", "Abnormal result forgotten", "Pending-result register"],
            ["Mistake", "Wrong rule or diagnosis", "Protocol, supervision"],
            ["Violation", "Needle recapped", "Remove the reason, just culture"],
          ],
        },
        {
          heading: "Terms easily confused",
          columns: ["Term", "Reached patient?", "Harm?", "Action"],
          rows: [
            ["Near miss", "No", "No", "Report and learn"],
            ["No-harm event", "Yes", "No", "Report, monitor, disclose"],
            ["Adverse event", "Yes", "Yes", "Treat, disclose, analyse"],
            ["Sentinel event", "Yes", "Death or severe harm", "Immediate RCA"],
          ],
        },
      ],
      remember: [
        "**STEEEP** for quality; **PDSA** for change; **RCA** for the past; **FMEA** for the future.",
        "**Six shift, five trend** on a run chart.",
        "Console, coach, discipline: **just culture**.",
        "PDSA without a **numbered, dated aim** loses marks.",
        "**More incident reports** often means better culture.",
        "Three targets of Medication Without Harm: **high-risk situations, polypharmacy, transitions**.",
        "Every answer ends with **one example from your own clinic**.",
      ],
    },
  },
};

export default revision;
