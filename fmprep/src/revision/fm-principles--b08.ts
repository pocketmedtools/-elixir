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
  "fm-principles-uncertainty-diagnosis": {
    checked: "2026-10",
    updated: [
      "WHO World Patient Safety Day 2024: improving diagnosis for patient safety",
      "Surviving Sepsis Campaign 2026: antibiotics ideally within 1 hour in shock or probable sepsis, 3 hours in possible sepsis",
      "ESC 2023: 0/1 h or 0/2 h high-sensitivity troponin algorithm in acute chest pain",
    ],
    master: {
      heading: "Uncertainty and diagnostic reasoning in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Perception that an accurate explanation cannot yet be given; normal in early, undifferentiated illness"],
        ["Quote", "Marinker: tolerate uncertainty, explore probability, marginalise danger"],
        ["Causes", "Disease, patient, doctor and system; Beresford: technical, personal, conceptual"],
        ["How we think", "System 1 pattern recognition and System 2 analytical; hypothetico-deductive method"],
        ["Bayes", "Post-test odds = pre-test odds x LR; rare disease gives more false positives"],
        ["Threshold approach", "Test only between test and treatment thresholds"],
        ["Murtagh", "Probable, serious, pitfalls, masquerades, hidden message"],
        ["Heuristics and biases", "Availability, representativeness, anchoring, premature closure, confirmation, attribution"],
        ["Debiasing", "What else? What does not fit? Two problems? Rules, second opinion, follow-up"],
        ["Test of time", "No red flag, known natural history, dated review, safety net"],
        ["Test of treatment", "Safe drug, clear end point, stop date; no steroids or quinolones blindly"],
        ["In the consultation", "Treat, test, wait, refer or consult; share uncertainty; record"],
        ["Never wait", "Thunderclap headache, rest chest pain, torsion, ectopic, sepsis, febrile young infant"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Safe diagnostic approach to an unclear symptom",
        steps: [
          { label: "Open history, vital signs, focused examination", detail: "Ask why now; ideas, concerns, expectations" },
          { label: "Any red flag or abnormal vital sign?", detail: "Yes: stabilise and refer now", tone: "warn" },
          { label: "Write the problem in one line", detail: "Age, risk, time course, syndrome" },
          { label: "Likely, serious, pitfalls, masquerades, message", detail: "Murtagh's five questions" },
          { label: "Where is the probability?", detail: "Below test threshold: wait. Between: test. Above: treat", tone: "decision" },
          { label: "Share the doubt and the plan", detail: "What I expect, by when, what would worry me" },
          { label: "Safety net and dated review", detail: "24-48 h for fever; 2-4 weeks for fatigue or a node", tone: "good" },
          { label: "Not as expected at review?", detail: "Diagnostic time-out, second opinion or referral", tone: "decision" },
        ],
      },
      {
        kind: "ladder",
        heading: "Ladder for managing uncertainty",
        steps: [
          { label: "Explain and relieve symptoms", detail: "Paracetamol, fluids, honest explanation", tone: "good" },
          { label: "Test of time", detail: "Known natural history, review date, safety net" },
          { label: "Targeted test or clinical rule", detail: "Only if the result changes the plan" },
          { label: "Test of treatment", detail: "One safe drug, one end point, one stop date" },
          { label: "Colleague or specialist opinion", detail: "Third visit or unexpected course", tone: "decision" },
          { label: "Admit and observe", detail: "Feared disease is fast or vital signs abnormal", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "The threshold approach",
        root: "Probability of disease after history and examination",
        arms: [
          { label: "Below test threshold", tone: "good", steps: ["Do not test", "Do not treat", "Safety net and review"] },
          { label: "Between thresholds", tone: "decision", steps: ["Test", "Use the likelihood ratio", "Decide again"] },
          { label: "Above treatment threshold", tone: "warn", steps: ["Treat now", "Test only to guide treatment", "Do not wait for proof"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Uncertainty** is normal in primary care because illness is seen early.",
            "Marinker: **tolerate uncertainty, explore probability, marginalise danger**.",
            "A firm diagnosis is reached for only **about half** of new symptoms.",
            "**History** gives the diagnosis in about three quarters of outpatients.",
            "**Diagnostic error** affects about 1 in 20 adult outpatients a year (US data).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Disease**: early, atypical, rare or more than one.",
            "**Patient**: very young, old, language barrier, hidden agenda.",
            "**Doctor**: fatigue, bias, overconfidence, fear of litigation.",
            "**System**: short visits, no records, poor access to tests.",
            "Beresford: **technical, personal and conceptual** uncertainty.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**System 1** is fast and pattern-based; **System 2** is slow and analytical.",
            "**Hypothetico-deductive** method: form 2-5 hypotheses early and test them.",
            "**Bayes**: pre-test odds x likelihood ratio = post-test odds.",
            "A **2% prior** with LR 9 becomes only about 16%.",
            "A sense of **alarm** in a sick child deserves action.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Heneghan's stages: **initiation, refinement, final definition**.",
            "**Availability**: the recent case comes to mind first.",
            "**Representativeness**: the classic picture replaces probability.",
            "**Anchoring**: the first impression is not revised.",
            "**Premature closure**: the search stops too early.",
            "**Attribution error**: the person is blamed instead of the disease.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Murtagh asks: **probable, serious, pitfalls, masquerades, message**.",
            "Seven masquerades: **depression, diabetes, drugs, anaemia, thyroid, spine, urine**.",
            "In India add **TB, HIV, enteric fever and B12 deficiency**.",
            "**Occam** for the young; **Hickam** for the elderly.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Test only if the result **will change the plan**.",
            "**LR+ above 10** or **LR- below 0.1** usually settles the question.",
            "Between the thresholds test; below, wait; above, treat.",
            "Use rules: **Marburg, Wells, CRB-65, Centor, Ottawa**.",
            "NICE cancer referral uses a predictive value of **3%**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **time** only with no red flag, known course and dated review.",
            "Sore throat lasts **1 week**; acute cough lasts **3-4 weeks**.",
            "Cough for **2 weeks or more** needs a TB test in India.",
            "Share the doubt honestly and say what you have excluded.",
            "**Safety net**: what to expect, what to watch, when and where to return.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Test of treatment** needs one safe drug, one end point, one stop date.",
            "Never give **steroids** for undiagnosed fever or node.",
            "Avoid **fluoroquinolones** in undiagnosed chronic cough.",
            "**Time-out**: what else, what does not fit, two problems?",
            "Third visit without a diagnosis: **rethink or refer**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Stabilise first; the **label can wait**.",
            "Shock or probable sepsis: antibiotics ideally **within 1 hour**.",
            "Possible sepsis without shock: decide **within 3 hours**.",
            "Chest pain: **ECG within 10 minutes** and serial troponin.",
            "At handover, say clearly what is **not known**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Never wait with **thunderclap headache, torsion, ectopic or rest chest pain**.",
            "Fever in an infant **under 3 months** needs same-day referral.",
            "Unexplained **abnormal vital signs** mean the visit is not over.",
            "Over-testing leads to **false positives, cost and harm**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Test of treatment",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pantoprazole (reflux)", "40 mg oral once daily before breakfast", "4-8 weeks", "Not if alarm features"],
            ["Budesonide (asthma)", "200 microgram inhaled twice daily", "4-8 weeks with PEF or spirometry", "Thrush; rinse the mouth"],
            ["Oral iron", "60 mg elemental oral daily or alternate days", "Hb up about 1 g/dL in 2 weeks", "Find the cause of loss"],
            ["Prednisolone (PMR)", "15 mg oral once daily", "Response within 1 week", "Exclude infection and temporal arteritis"],
            ["Doxycycline (scrub typhus)", "100 mg oral twice daily", "7 days", "Azithromycin in pregnancy"],
          ],
        },
        {
          heading: "Bias and antidote",
          columns: ["Bias", "OPD example", "Antidote"],
          rows: [
            ["Availability", "All fever is dengue", "Think of base rate"],
            ["Representativeness", "No classic pain, so not MI", "Recall atypical forms"],
            ["Anchoring", "Old acidity, new MI", "List what does not fit"],
            ["Premature closure", "Viral label, stiff neck missed", "Ask what else"],
            ["Attribution error", "Anxious woman with PE", "Vital signs first"],
          ],
        },
        {
          heading: "Can I wait?",
          columns: ["Presentation", "Wait?", "Plan"],
          rows: [
            ["Fever day 2, well", "Yes", "Review in 24-48 h"],
            ["Cough 1 week, clear chest", "Yes", "TB test if 2 weeks"],
            ["Fatigue, no red flag", "Short", "Few tests, 2-4 weeks"],
            ["Sudden severe headache", "No", "CT and transfer"],
            ["Testicular pain", "No", "Explore within about 6 h"],
            ["Pain with missed period", "No", "Pregnancy test, scan"],
          ],
        },
      ],
      remember: [
        "**LR 2, 5, 10** add 15, 30 and 45% to probability.",
        "**3 D's and TASU**: Depression, Diabetes, Drugs, Thyroid, Anaemia, Spine, Urine.",
        "Waiting without a **safety net** is neglect.",
        "**Treat, test, wait, refer or ask** - the five choices.",
        "Treatment threshold = **harm / (harm + benefit)**.",
        "**Three visits**, no diagnosis: start again.",
        "Always add **one bias with one OPD example**.",
      ],
    },
  },
};

export default revision;
