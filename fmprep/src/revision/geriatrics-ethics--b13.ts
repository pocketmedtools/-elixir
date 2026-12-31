import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-consumer-protection-negligence": {
    checked: "2026-12",
    updated: [
      "Kumud Lall 2026: negligence claim survives the doctor's death; award limited to the estate",
      "Supriya Kumari 2026: expert panel in a criminal case must include a peer specialist",
      "Neeraj Sud 2024: a poor surgical outcome is not proof of negligence",
      "e-Jagriti portal replaced e-Daakhil from 1 January 2025",
    ],
    master: {
      heading: "Medical negligence and consumer law on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Breach of duty of care, judged by the ordinary competent doctor, that directly causes damage"],
        ["4 Ds", "Duty, Dereliction, Direct causation, Damage"],
        ["Bolam 1957", "Not negligent if a responsible body of doctors would accept the practice"],
        ["Bolitho 1997", "That opinion must withstand logical analysis"],
        ["Jacob Mathew 2005", "Crime only if gross; independent opinion of the same branch; no routine arrest"],
        ["Criminal section", "BNS 106(1); registered doctor in a medical procedure: up to 2 years with fine"],
        ["Consumer law", "Paid care covered (V P Shantha); care free to all is excluded"],
        ["Jurisdiction", "District to Rs 50 lakh, State to Rs 2 crore, National above; by fee paid"],
        ["Time limits", "Complaint 2 years; written version 30 + 15 days; appeal 45 days to the State Commission"],
        ["Vicarious liability", "Clinic or hospital answers for staff and usually visiting consultants"],
        ["Legal notice", "Insurer, lawyer, secure record; no alteration, no admission"],
        ["Indemnity", "Claims-made; renew without a gap; add establishment cover"],
        ["Prevention", "5 Cs: competence, communication, consent, charting, cover"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Is it negligence?",
        steps: [
          { label: "Was there a duty of care?", detail: "Starts when the patient is accepted, including by phone or video", tone: "decision" },
          { label: "Was the standard breached?", detail: "Bolam, checked by Bolitho", tone: "decision" },
          { label: "Did the breach cause the harm?", detail: "'But for' test on the balance of probabilities", tone: "decision" },
          { label: "Is there real damage?", detail: "Physical, mental or financial", tone: "decision" },
          { label: "All four yes: civil negligence", detail: "Compensation by Commission or court", tone: "warn" },
          { label: "Gross or reckless as well: criminal case possible", detail: "Jacob Mathew safeguards; BNS 106(1)", tone: "warn" },
        ],
      },
      {
        kind: "flow",
        heading: "You receive a legal notice",
        steps: [
          { label: "Note the date; keep the envelope", detail: "Lawyer's letter or Commission notice?", tone: "decision" },
          { label: "Inform the insurer and lawyer the same day", detail: "In writing" },
          { label: "Lock the original record and copy it", detail: "Never add, alter or back-date", tone: "warn" },
          { label: "Write a private chronology", detail: "Facts, times, supporting guideline" },
          { label: "Reply through the lawyer", detail: "Commission complaint: 30 days, at most 45" },
          { label: "Review the event and fix the system", detail: "Support the staff involved", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Civil versus criminal negligence",
        columns: ["Feature", "Civil", "Criminal"],
        rows: [
          ["Fault", "Ordinary negligence", "Gross negligence or recklessness"],
          ["Proof", "Balance of probabilities", "Beyond reasonable doubt"],
          ["Test", "Bolam and Bolitho", "Jacob Mathew"],
          ["Result", "Compensation", "Fine or imprisonment"],
          ["Employer liable?", "Yes, vicariously", "Not for another's independent act"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Negligence** is a breach of the duty of care that directly causes damage.", "Prove the **4 Ds**: duty, dereliction, direct causation and damage.", "A **poor result alone is not negligence** (Supreme Court 2024).", "An error of judgement between accepted choices is not negligence.", "Consumer law calls it **deficiency in service**."] },
        { title: "Causes and risk factors", points: ["Missed heart attack, sepsis, ectopic pregnancy, torsion or cancer.", "Late referral, or referral without a letter.", "Allergy not asked, wrong dose, or no monitoring.", "Blanket consent, or practice outside one's own training.", "**Poor communication** often turns an error into a claim."] },
        { title: "Classification that matters", points: ["**Civil**: ordinary negligence, balance of probabilities, compensation.", "**Criminal**: gross negligence, beyond reasonable doubt, fine or prison.", "**Disciplinary**: medical council, no money for the patient.", "**Contributory negligence** by the patient reduces the award.", "**Res ipsa loquitur** fits a retained swab, not every bad outcome."] },
        { title: "Standard of care", points: ["**Bolam**: a responsible body of doctors would accept the practice.", "**Bolitho**: that opinion must be logical.", "Judge by knowledge at the time of the event.", "Following a guideline, or noting why you departed from it, is the best defence.", "Consent in India needs **adequate information** (Samira Kohli 2008)."] },
        { title: "Vicarious liability", points: ["The employer answers for staff during their work.", "A clinic owner is liable for the nurse, compounder and locum.", "Hospitals are usually liable for **visiting consultants**.", "It is civil liability; criminal guilt stays personal."] },
        { title: "Consumer Protection Act 2019", points: ["Paid care is covered; care **free to everyone** is not.", "District to **Rs 50 lakh**, State to **Rs 2 crore**, National above.", "Count the **fee paid**, not the compensation claimed.", "Complain within **2 years**; file on e-Jagriti.", "Written version in **30 days plus 15**; the limit is mandatory.", "Appeal to the State Commission in **45 days** with a 50% deposit."] },
        { title: "Criminal negligence", points: ["**Jacob Mathew 2005**: only gross negligence is a crime.", "Police need an independent opinion, preferably from a government doctor of the same branch.", "**No routine arrest** of the doctor.", "**BNS 106(1)**: up to 2 years with fine for a registered doctor in a procedure."] },
        { title: "Legal notice and indemnity", points: ["Tell the **insurer and lawyer** the same day.", "Lock the original record; **never alter notes**.", "Reply with facts through the lawyer, with no admission or anger.", "Policies are **claims-made**, so renew without a gap.", "Take separate **establishment cover** for staff."] },
        { title: "Latest updates", points: ["**Kumud Lall 2026**: the claim survives the doctor's death; only the estate pays.", "**Supriya Kumari 2026**: the expert panel must include a peer specialist.", "**Neeraj Sud 2024**: worsening after surgery does not prove negligence.", "**e-Jagriti** replaced e-Daakhil in January 2025."] },
      ],
      tables: [
        {
          heading: "High-risk drugs behind claims",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Benzathine penicillin", "1.2 million units deep IM (adult)", "Every 3-4 weeks for prophylaxis", "Anaphylaxis; ask allergy, observe"],
            ["Adrenaline", "0.5 mg IM in an adult", "Repeat every 5 minutes if needed", "Must be ready wherever injections are given"],
            ["Methotrexate", "7.5-25 mg oral once a week", "Long term with folic acid", "Daily dosing error can kill"],
            ["Gentamicin", "5 mg/kg IV once daily", "Short course", "Kidney and ear damage; reduce in CKD"],
            ["Warfarin", "About 5 mg oral daily to start", "Titrate to INR", "Bleeding; written INR plan"],
          ],
        },
        {
          heading: "Landmark cases",
          columns: ["Case", "Point"],
          rows: [
            ["Bolam 1957", "Responsible body of opinion"],
            ["Bolitho 1997", "Opinion must be logical"],
            ["V P Shantha 1995", "Paid medical care is a consumer service"],
            ["Jacob Mathew 2005", "Gross negligence for crime"],
            ["Hilli 2020", "45-day limit is mandatory"],
            ["Kumud Lall 2026", "Claim survives against the estate"],
          ],
        },
        {
          heading: "Negligence or not?",
          columns: ["Event", "Example", "Result"],
          rows: [
            ["Known complication", "Haematoma after a correct injection", "Not negligence if explained"],
            ["Error of judgement", "One of two accepted options failed", "Not negligence"],
            ["Civil negligence", "No ECG in typical chest pain", "Compensation"],
            ["Gross negligence", "Ignoring a recorded drug anaphylaxis", "Criminal case possible"],
          ],
        },
      ],
      remember: ["**4 Ds**: Duty, Dereliction, Direct causation, Damage.", "**Bolam = body; Bolitho = brain** (is it logical?).", "**5 Cs** of prevention: competence, communication, consent, charting, cover.", "**30 + 15 = 45 days** for the written version.", "**Fee paid, not claim made**, decides the Commission.", "**Notice = insurer, lawyer, record room.**", "Claims-made policy: **a gap is a hole**."],
    },
  },
  "geriatrics-ethics-death-certification-mccd": {
    checked: "2026-12",
    updated: [
      "RBD Amendment Act 2026 (in force 1 October 2026): DM or SDM order for 1-2 years' delay, Judicial Magistrate First Class beyond 2 years",
      "RBD Amendment Act 2023: free certificate from every institution, copy to the nearest relative",
      "MCCD Report 2024: about 23.1% of registered deaths medically certified",
    ],
    master: {
      heading: "MCCD on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Attending doctor's statement of the disease chain that led to death"],
        ["Law", "Registration of Births and Deaths Act 1969, amended 2023 and 2026"],
        ["Forms", "Form 4 institutional; Form 4A non-institutional; Form 2 is the death report"],
        ["Part I", "(a) immediate, (b) antecedent, (c) underlying; one cause per line with interval"],
        ["Part II", "Contributing conditions outside the chain"],
        ["Underlying cause", "Lowest used line; this is what statistics count"],
        ["Common errors", "Mode of dying, vague term, reversed order, abbreviation, blank interval"],
        ["Who certifies", "Doctor who attended the last illness; free of charge"],
        ["Do not certify", "Unnatural, unexpected, unexplained or unattended death"],
        ["Police", "Written intimation; inquest under BNSS 194 (police) or 196 (magistrate)"],
        ["Registration", "21 days free; 1-2 years DM or SDM; over 2 years Judicial Magistrate First Class"],
        ["Family", "Copy of MCCD, registration advice, bereavement follow-up"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Called to a death: certify or report?",
        steps: [
          { label: "Verify death", detail: "Observe 5 minutes; exclude hypothermia and overdose" },
          { label: "Ask, and examine the whole body and scene", detail: "Last seen alive, medicines, fall, marks, containers" },
          { label: "Any sign of an unnatural death?", detail: "Yes: no MCCD, written police intimation", tone: "warn" },
          { label: "Did I attend the last illness?", detail: "No: the treating doctor certifies; police if unexplained", tone: "decision" },
          { label: "Am I satisfied about the cause?", detail: "No: do not guess, report", tone: "decision" },
          { label: "Issue Form 4 or Form 4A", detail: "Copy to relative; register within 21 days", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Building the cause chain",
        caption: "Example: diabetic foot",
        steps: [
          { label: "Line (a): what directly caused death?", detail: "Septic shock, 1 day" },
          { label: "Line (b): due to what?", detail: "Infected diabetic foot gangrene, 3 weeks" },
          { label: "Line (c): due to what?", detail: "Type 2 diabetes mellitus, 15 years: underlying cause", tone: "good" },
          { label: "Part II: what else contributed?", detail: "Chronic kidney disease" },
          { label: "Check: read upward, intervals grow downward", detail: "No mode of dying anywhere", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "MCCD versus death certificate",
        columns: ["Feature", "MCCD", "Death certificate"],
        rows: [
          ["Issued by", "Attending doctor", "Registrar"],
          ["Nature", "Medical", "Legal"],
          ["Shows cause?", "Yes", "No"],
          ["Used for", "Registration and statistics", "Pension, insurance, property"],
          ["Form", "Form 4 or 4A", "Issued after registration"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Verify** (is he dead?), **certify** (why?), **register** (legal record).", "The doctor writes the **MCCD**; the Registrar issues the **death certificate**.", "**Underlying cause** is the disease that started the chain.", "Only about **23.1%** of registered deaths in India were medically certified in 2024."] },
        { title: "The law", points: ["**RBD Act 1969** makes registration compulsory.", "Every institution gives the MCCD **free**, with a copy to the nearest relative.", "At home, the doctor who **attended the last illness** certifies.", "**Form 4** for institutions, **Form 4A** elsewhere; stillbirth has its own form."] },
        { title: "Filling Part I and Part II", points: ["Line (a) is the immediate cause; then ask **'due to what?'**", "The **lowest used line** is the underlying cause.", "Write **one cause per line** with its interval.", "Intervals must **lengthen downward**.", "**Part II** is for contributors outside the chain.", "Name site, type and organism, with no abbreviations."] },
        { title: "Common errors", points: ["**Cardiac arrest** and respiratory failure are modes of dying.", "Sepsis or renal failure without a cause below is incomplete.", "Stroke below hypertension is the **wrong order**.", "Blank intervals, two causes on a line, missing registration number."] },
        { title: "Confirming death", points: ["Observe **5 minutes**: no pulse, heart sounds, breath sounds or effort.", "Check pupils, corneal reflex and response to pain.", "Exclude **hypothermia and overdose** first.", "Examine the whole body and record the time."] },
        { title: "When not to certify", points: ["**Four U's**: unnatural, unexpected, unexplained, unattended.", "An **old injury** in the chain still makes it reportable.", "Procedure-related, custodial and suspicious deaths of married women are reported.", "**Brought dead** with unknown cause: confirm death, inform police."] },
        { title: "Home death and police", points: ["Ask when last seen alive, illness, medicines, fall and quarrel.", "Another doctor's patient: **that doctor certifies**.", "Suspicion: no MCCD, **written police intimation**, keep the acknowledged copy.", "Police inquest is **BNSS 194**; magistrate's inquest is **BNSS 196**.", "Do not move or clean anything suspicious."] },
        { title: "Referral and follow-up", points: ["Register within **21 days** at the place of death.", "Notify maternal, child and infectious deaths to their programmes.", "Warn about a **pacemaker** before cremation.", "Contact the bereaved family within a few weeks."] },
        { title: "Latest updates", points: ["From **1 October 2026**, a delay of 1-2 years needs a DM or SDM order.", "Beyond **2 years**, a Judicial Magistrate First Class must order registration.", "Since October 2023, the relative gets a copy of the MCCD."] },
      ],
      tables: [
        {
          heading: "Certify or report?",
          columns: ["Situation", "MCCD", "Action"],
          rows: [
            ["Known cancer, you attended", "Form 4A", "Register in 21 days"],
            ["Natural hospital death", "Form 4", "Registrar and relative's copy"],
            ["Another doctor's patient", "Not by you", "That doctor certifies"],
            ["Injury, poison, burns", "No", "Police and inquest"],
            ["Brought dead, unknown", "No", "Police intimation"],
          ],
        },
        {
          heading: "Wrong and right entries",
          columns: ["Wrong", "Right"],
          rows: [
            ["Cardiac arrest", "Acute myocardial infarction due to coronary artery disease"],
            ["Sepsis", "Septic shock due to pyelonephritis"],
            ["CVA", "Cerebral infarction due to atrial fibrillation"],
            ["Renal failure", "Chronic kidney disease due to diabetes"],
          ],
        },
        {
          heading: "Late registration",
          columns: ["Delay", "Need"],
          rows: [
            ["Up to 21 days", "Free"],
            ["22-30 days", "Late fee"],
            ["31 days-1 year", "Fee and District Registrar's permission"],
            ["1-2 years", "DM, SDM or authorised Executive Magistrate"],
            ["Over 2 years", "Judicial Magistrate First Class"],
          ],
        },
      ],
      remember: ["**Verify, certify, register.**", "**4 = four walls of the hospital; 4A = away.**", "**'Due to what?' twice.**", "**Lowest line = underlying cause.**", "**Four U's** you never certify.", "**Everyone's heart stops; write why.**", "**Injury anywhere in the chain = police.**"],
    },
  },
};

export default revision;
