import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-compliance-adherence": {
    checked: "2026-10",
    updated: [
      "AHA/ACC 2025: two-drug single pill preferred in stage 2 hypertension, once-daily dosing favoured",
      "ESC 2024: single-pill combinations; take BP drugs at the most convenient time of day",
      "WHO Essential Medicines List 2023: cardiovascular polypills added",
      "NTEP: Ni-kshay Poshan support raised to Rs 1000 a month from November 2024",
    ],
    master: {
      heading: "Medication adherence - whole answer in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Medicine-taking that corresponds with **agreed** recommendations (WHO 2003)"],
        ["Terms", "Compliance = obeys; adherence = agrees and acts; concordance = shared consultation; persistence = duration"],
        ["Phases", "Initiation, implementation, discontinuation"],
        ["Burden", "About 50% worldwide; India hypertension non-adherence about 48%"],
        ["Barriers", "Five: socio-economic, health system, condition, therapy, patient"],
        ["Types", "Unintentional (cannot) and intentional (chooses not to)"],
        ["Ask", "'In the last 7 days, how many doses did you miss?' - no blame"],
        ["Measure", "Direct: observed dose, drug level. Indirect: recall, Morisky, pill count, PDC, electronic box"],
        ["Cut-off", "80% or more of doses"],
        ["Improve", "SIMPLE: Simplify, Impart, Modify, Patient and family, Leave bias, Evaluate"],
        ["System", "Supply, 30-90 day refills, Jan Aushadhi, recall list, ASHA"],
        ["Programme", "NTEP treatment supporter, 99DOTS, MERM; IHCI"],
        ["Danger", "Restarting all drugs together; sudden stopping of clonidine, steroid, anti-seizure drug"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Target not reached - check adherence first",
        steps: [
          { label: "Confirm the reading", detail: "Right cuff, home BP, repeat HbA1c or peak flow" },
          { label: "Ask without blame", detail: "Doses missed in the last 7 days" },
          { label: "Cross-check", detail: "Brown bag, pill count, refill dates; adherent if 80% or more" },
          { label: "Doses missed?", detail: "Yes: find the reason. No: look for other causes", tone: "decision" },
          { label: "Remedy matched to the reason", detail: "Simplify, supply, change drug or talk about beliefs" },
          { label: "Review in 2-4 weeks", detail: "If adherent and still high, intensify or refer", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Ladder to improve adherence",
        steps: [
          { label: "Agree the need", detail: "Shared decision, purpose of each drug" },
          { label: "Simplify", detail: "Deprescribe, once daily, single-pill combination" },
          { label: "Make it affordable", detail: "Generics, Jan Aushadhi, 30-90 day supply" },
          { label: "Teach-back and written plan", detail: "Local language or pictograms" },
          { label: "Cues and support", detail: "Alarm, pill box, family member, ASHA" },
          { label: "Observed or long-acting therapy", detail: "TB treatment supporter; depot injection", tone: "decision" },
        ],
      },
      {
        kind: "branch",
        heading: "Why is the dose missed?",
        root: "Non-adherence",
        arms: [
          { label: "Unintentional - cannot", steps: ["Forgets: alarm, once daily", "Cannot afford: generic, public supply", "Cannot see or open: pill box, family"] },
          { label: "Intentional - chooses not to", tone: "decision", steps: ["Side effect: change the drug", "Fear or belief: explore ICE", "Feels well: explain silent damage"] },
          { label: "System - not available", tone: "warn", steps: ["Stock-out: buffer stock", "Lost to follow-up: phone, then home visit"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Adherence**: medicine-taking that matches recommendations agreed with the provider.",
            "**Compliance** means obeying orders; it is an outdated word that blames the patient.",
            "**Concordance** describes the shared consultation, not the patient.",
            "Three phases: **initiation, implementation and discontinuation**.",
            "About **50%** adhere to long-term treatment; Indian non-adherence in hypertension is about 48%.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Socio-economic**: cost, wage loss, distance, low literacy.",
            "**Health system**: stock-outs, short visits, no recall of defaulters.",
            "**Condition**: silent disease, depression, dementia.",
            "**Therapy**: many tablets, frequent doses, side effects, long course.",
            "**Patient**: forgetting, fear, beliefs, stigma, alcohol.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Unintentional**: the patient cannot - forgets, cannot afford, cannot see.",
            "**Intentional**: the patient decides not to, because of beliefs or side effects.",
            "**Primary**: never started. **Secondary**: started but missed or stopped.",
            "**Over-use** of relievers or painkillers is also non-adherence.",
            "**Therapeutic inertia** is the doctor's side of the same problem.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask: 'In the **last 7 days**, how many doses did you miss?'",
            "Start by normalising: many people find daily tablets difficult.",
            "**Brown bag**: ask the patient to bring every medicine, including herbal ones.",
            "Clues: late refills, left-over tablets, fast pulse on a beta-blocker.",
            "Always ask about **cost, side effects, mood and memory**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Direct**: observed dosing, drug level, urine metabolite.",
            "**Indirect**: recall, Morisky scale, pill count, refill record, electronic box.",
            "Pill count = tablets taken divided by tablets due, times 100.",
            "**80% or more** is the usual cut-off for adherence.",
            "No gold standard exists, so **combine two methods**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Simplify**: stop unneeded drugs, use once-daily and single-pill combinations.",
            "**Explain** purpose, duration and side effects; confirm with **teach-back**.",
            "**Write** in the local language or use sun and moon pictures.",
            "**Reduce cost** with generics, Jan Aushadhi and public supply.",
            "**Review early**, within 2-4 weeks of a new drug.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Forgetting: alarm, pill box, link to a daily habit.",
            "Side effects: change the drug, do not lecture.",
            "Fear: explore **ideas, concerns and expectations**; offer a time-limited trial.",
            "Severe mental illness: **long-acting injection** and family support.",
            "TB: **treatment supporter**, 99DOTS or MERM box.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Giving all unused drugs together in hospital can cause **sudden hypotension**.",
            "Never stop suddenly: **clonidine, beta-blocker, steroid, anti-seizure drug, benzodiazepine**.",
            "Stopping antiplatelets early after a stent risks **stent thrombosis**.",
            "Irregular TB or HIV treatment breeds **drug resistance**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Record doses missed in 7 days, not just the word 'regular'.",
            "Make a **defaulter list**, phone first, then send the ASHA.",
            "TB lost to follow-up: interruption of **2 consecutive months or more**.",
            "Refer if uncontrolled despite proven adherence.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AHA/ACC 2025**: two drugs in a single pill for stage 2 hypertension.",
            "**ESC 2024**: take BP tablets at the most convenient time of day.",
            "**SECURE 2022**: polypill after MI cut events from 12.7% to 9.5%.",
            "**UMPIRE 2013**: fixed-dose combination raised adherence from 65% to 86%.",
          ],
        },
      ],
      tables: [
        {
          heading: "Adherence-friendly drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Telmisartan + amlodipine", "40/5 mg oral once daily", "Long term", "Oedema, high potassium; not in pregnancy"],
            ["Metformin extended-release", "500 mg oral with dinner, up to 2 g", "Long term", "Stop if eGFR under 30"],
            ["TLD (HIV)", "300/300/50 mg oral once daily", "Lifelong", "Insomnia; separate antacid and iron"],
            ["Anti-TB fixed-dose tablets", "By weight band, once daily", "2 HRZE + 4 HRE", "Hepatitis, visual change"],
            ["Benzathine penicillin", "12 lakh units deep IM", "Every 3 weeks", "Anaphylaxis"],
            ["Fluphenazine decanoate", "12.5-25 mg deep IM", "Every 2-4 weeks", "Extrapyramidal effects"],
          ],
        },
        {
          heading: "Compliance, adherence and concordance",
          columns: ["Point", "Compliance", "Adherence", "Concordance"],
          rows: [
            ["Meaning", "Follows orders", "Follows an agreed plan", "Reaches an agreement"],
            ["Patient's role", "Passive", "Active", "Equal partner"],
            ["Describes", "Patient behaviour", "Patient behaviour", "Consultation"],
            ["If it fails", "Patient blamed", "Cause looked for", "Discussion reopened"],
          ],
        },
        {
          heading: "How to measure",
          columns: ["Method", "Good point", "Weak point"],
          rows: [
            ["Observed dose", "Most accurate", "Needs staff"],
            ["Drug level", "Objective", "Costly"],
            ["7-day recall", "Free and quick", "Over-estimates"],
            ["Pill count", "Gives a percentage", "Tablets may be thrown away"],
            ["Refill record (PDC)", "Good for a clinic", "Bought is not swallowed"],
            ["Electronic box", "Shows timing", "Opening is not taking"],
          ],
        },
      ],
      remember: [
        "**SIMPLE**: Simplify, Impart, Modify, Patient and family, Leave bias, Evaluate.",
        "**SHCTP**: Socio-economic, Health system, Condition, Therapy, Patient.",
        "**79-69-65-51**: per cent of doses taken with 1, 2, 3 and 4 doses a day.",
        "**Forgetting needs a system; fear needs a conversation.**",
        "Check adherence **before adding a drug**.",
        "Drugs do not work in patients who do not take them.",
        "The patient who admits missed doses is usually right.",
      ],
    },
  },
  "fm-principles-time-management-opd": {
    checked: "2026-10",
    updated: [
      "WHO/ICRC/MSF Interagency Integrated Triage Tool: vital-sign limits used for the three-colour triage",
      "MoHFW 2024: ABHA-based Scan and Share registration figures",
      "IPHS 2022 replaces IPHS 2012 for PHC standards",
    ],
    master: {
      heading: "High-volume OPD - whole answer in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Matching demand to capacity so the sickest are seen first and all are seen safely"],
        ["Size", "Primary care visit in India about 2 minutes (BMJ Open 2017); IPHS 2012 norm 40 patients per doctor per day"],
        ["Causes", "Peaks, refills, 3-day supplies, late start, one bottleneck, doctor doing all tasks"],
        ["Queue rule", "Number inside = arrival rate x time inside (Little's law)"],
        ["Triage", "Red now, yellow front of queue, green by token"],
        ["High-risk signs", "HR under 60 or over 130, RR under 10 or over 30, temp under 36 or over 39 C, SpO2 under 92%, not alert"],
        ["Stream", "Acute, chronic, fast track, mother and child, cough area"],
        ["Delegate", "Nurse or CHO: vitals, refills, foot check; pharmacist: dose talk; ASHA: defaulters"],
        ["Consult", "Housekeeping, listen, 'something else?', ICE, red flags, safety net"],
        ["Prevent", "30-90 day supply, 3-monthly review, eSanjeevani, down-referral"],
        ["Measure", "Median wait, left unseen, 72-hour returns, run chart"],
        ["Own time", "Eisenhower matrix, breaks every 90-120 minutes, HALT"],
        ["Law", "Emergency care cannot be refused; separate queue for senior citizens; priority for disabled"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Patient flow in a busy OPD",
        steps: [
          { label: "Entry and triage nurse", detail: "Under 1 minute: complaint, danger signs, vitals" },
          { label: "Any danger sign?", detail: "Yes: red, straight to emergency corner", tone: "decision" },
          { label: "Assign stream", detail: "Acute, chronic, fast track, mother and child, cough area" },
          { label: "Prepare while waiting", detail: "BP, glucose, ECG, reports in hand" },
          { label: "Doctor or nurse protocol", detail: "Refill by nurse if BP under 140/90 and no symptoms" },
          { label: "Pharmacy and exit", detail: "30-90 day supply, safety net, review date", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Steps to cut the waiting time",
        steps: [
          { label: "Measure", detail: "Time stamps on 30-50 slips; visits by hour and reason" },
          { label: "Find the bottleneck", detail: "Longest wait before a step", tone: "decision" },
          { label: "Remove needless visits", detail: "Longer supply, tele-follow-up, reports by phone" },
          { label: "Share tasks", detail: "Standing orders for nurse, CHO, pharmacist" },
          { label: "Smooth arrivals", detail: "Staggered or wave appointments, same-day slots kept free" },
          { label: "Add capacity only then", detail: "Extra room, session or doctor" },
        ],
      },
      {
        kind: "compare",
        heading: "OPD triage and disaster triage",
        columns: ["Point", "OPD triage", "Disaster triage"],
        rows: [
          ["Aim", "Best for each patient", "Most lives saved"],
          ["First", "Sickest", "Critical but salvageable"],
          ["Moribund", "Resuscitate", "Expectant (black)"],
          ["Tool", "IITT, ETAT, NEWS2", "START, SALT"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Triage** is sorting by urgency of need, not by order of arrival.",
            "Average primary care visit in India is about **2 minutes** (BMJ Open 2017).",
            "IPHS 2012 expected at least **40 patients per doctor per day**.",
            "Crowding is a **mismatch of demand and capacity**, not laziness.",
            "The **bottleneck** sets the speed of the whole clinic.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Morning and Monday **peaks**, and seasonal fever.",
            "Visits only for **refills, reports, injections and certificates**.",
            "**Failure demand**: short supply or an unclear plan brings the patient back.",
            "Late start, interruptions, and the doctor doing nurse tasks.",
            "Minor illness bypassing the nearby health centre.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Red**: airway, breathing, circulation or consciousness problem; see now.",
            "**Yellow**: high-risk vital sign or severe pain; front of the queue.",
            "**Green**: stable; by token. Refills go to a **fast track**.",
            "Children: **ETAT** uses emergency, priority and non-urgent.",
            "**NEWS2**: 5-6 urgent review; 7 or more emergency.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Bring in at once: chest pain, breathlessness, fits, fainting, bleeding, one-sided weakness.",
            "Ask every woman aged 15-49 about **pregnancy**.",
            "Child danger signs: **cannot drink, vomits everything, fits, lethargy**.",
            "Cough of 2 weeks or more: **mask and separate area**.",
            "'Gastritis' with sweating needs an **ECG within 10 minutes**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Adults: BP, pulse, respiratory rate, temperature and **SpO2**.",
            "High risk: heart rate **under 60 or over 130**; respiratory rate **under 10 or over 30**.",
            "High risk: temperature under 36 or over 39 C; **SpO2 under 92%**; not alert.",
            "Fast breathing: 60 under 2 months, 50 at 2-11 months, 40 at 1-5 years.",
            "**Re-triage** anyone waiting over an hour.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Stamp times on **30-50 slips** to find the longest wait.",
            "Count visits by **hour and reason** for two weeks.",
            "Track median wait and patients who left unseen.",
            "Safety check: **72-hour returns** and missed red flags.",
            "**Little's law**: number inside equals arrival rate times time inside.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Triage** at the door by a trained nurse in under one minute.",
            "**Stream**: acute, chronic, fast track, mother and child, cough area.",
            "**Delegate** vitals, protocol refills, foot checks and vaccines.",
            "**Prepare** the patient: tests and history slip before the doctor.",
            "Hold a **five-minute huddle** before starting.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Clear your mind, then listen; most patients finish in **under 2 minutes**.",
            "Ask 'Is there **something else**?' at the start.",
            "Ask one ICE question and one or two **red-flag** questions.",
            "End with a **safety net**, teach-back and review date.",
            "Take a **5-minute break** every 90-120 minutes.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Stop the clinic; start **ABCDE** and call 108.",
            "Give the **first dose** before transfer.",
            "Assign one person to the crowd and relatives.",
            "Emergency care **cannot be refused** for money or police papers.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Give **30-90 days** of medicine to stable patients.",
            "At target: review every **3 months**.",
            "Use **eSanjeevani** or phone for stable follow-up.",
            "Send stable patients back to the **Ayushman Arogya Mandir**.",
            "**Scan and Share** cut registration waits from 30-40 to 5-10 minutes.",
          ],
        },
      ],
      tables: [
        {
          heading: "First-dose drugs at triage",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adrenaline", "0.5 mg IM thigh; child 0.01 mg/kg", "Repeat every 5 minutes", "Palpitations"],
            ["Aspirin", "300 mg chewed", "Once, then 75 mg daily", "Active bleeding"],
            ["Dextrose 25%", "50-100 mL IV if drowsy", "Recheck in 15 minutes", "Vein irritation"],
            ["Salbutamol", "4-10 puffs by spacer or 2.5-5 mg nebulised", "Every 20 minutes for 1 hour", "Fast pulse"],
            ["Midazolam", "10 mg IM if over 40 kg", "Once", "Slow breathing"],
            ["Magnesium sulphate", "4 g IV + 10 g deep IM", "Then 5 g IM every 4 hours for 24 hours", "Check knee jerk, breathing, urine"],
          ],
        },
        {
          heading: "Three-colour triage",
          columns: ["Colour", "Example", "Seen"],
          rows: [
            ["Red", "Fits, shock, chest pain with sweating", "Now"],
            ["Yellow", "SpO2 under 92%, severe pain, sick infant", "Front of the queue"],
            ["Green", "Cold, stable follow-up", "By token"],
            ["Fast track", "Refill, dressing, report", "Nurse counter"],
          ],
        },
        {
          heading: "Eisenhower matrix",
          columns: ["Type of work", "Example", "Action"],
          rows: [
            ["Urgent, important", "Chest pain", "Do now"],
            ["Important, not urgent", "Screening, records, rest", "Schedule"],
            ["Urgent, not important", "Routine calls", "Delegate or batch"],
            ["Neither", "Duplicate registers", "Drop"],
          ],
        },
      ],
      remember: [
        "**TSDC-PM**: Triage, Stream, Delegate, Consult, Prevent, Measure.",
        "**Need before number**: tokens rank only equals.",
        "**80% busy is smooth, 95% busy is chaos.**",
        "**Something else** works better than anything else.",
        "**HALT**: Hungry, Angry, Late, Tired - pause before deciding.",
        "Do only what **only you** can do.",
        "Short visit, yes; **no safety net**, never.",
      ],
    },
  },
};

export default revision;
