import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-patient-centred-method-ice": {
    checked: "2026-10",
    updated: [
      "NICE NG197 (2021) Shared decision making: absolute risks, visual aids, decision aids and teach-back.",
      "ADA/EASD Consensus Report (2022): person-centred decision cycle for type 2 diabetes.",
      "ADA Standards of Care (2025): GLP-1 RA preferred before insulin; person-first language; screen for diabetes distress.",
      "Cochrane decision aids review (Stacey, 2024 update): better knowledge, risk perception, less decisional conflict.",
      "Motivational Interviewing 4th edition (2023): spirit of partnership, acceptance, compassion and empowerment.",
      "Tirzepatide available in India (2025) as a non-insulin injectable option.",
    ],
    master: {
      heading: "Patient-centred clinical method and ICE - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Method (Stewart, McWhinney, Western Ontario 1986) integrating the doctor's disease agenda with the patient's illness experience to find common ground"],
        ["Disease vs illness vs sickness", "Disease = abnormal structure/function (doctor); illness = personal experience (patient); sickness = social role (Parsons 1951)"],
        ["Components (2014, four)", "Explore health, disease and illness; understand the whole person; find common ground; enhance the relationship"],
        ["Original six (1995)", "Adds incorporating prevention and being realistic - mention both for full marks"],
        ["Illness experience", "FIFE: Feelings, Ideas, Function, Expectations; ICE (Pendleton 1984): Ideas, Concerns, Expectations"],
        ["Eliciting", "Uninterrupted opening (about 92 s), pick up cues, screen for further agenda, explanatory model (Kleinman)"],
        ["Whole person", "Individual; proximal context (family, work, money); distal context (culture, community, health system)"],
        ["Common ground", "Agreement on problems and priorities, goals, roles; chunk and check; teach-back; concordance"],
        ["Shared decision making", "Charles 1997 criteria; Elwyn three talks (team, option, decision); BRAN; absolute risk with icon arrays; decision aids"],
        ["Relationship models", "Emanuel 1992: paternalistic, informative, interpretive, deliberative (closest to SDM)"],
        ["Refusal - ethics", "Autonomy vs beneficence; capacity presumed, decision-specific (MHCA 2017 s4); Common Cause 2018; informed refusal documented"],
        ["Insulin refusal - steps", "Exclude crisis; ICE; correct myths; demo injection; offer GLP-1 RA or basal trial; MI; respect, document, safety-net, revisit"],
        ["Pitfalls", "Mechanical ICE; 'non-compliant' label; patient-led is not patient-centred; clinical inertia; abandoning after refusal"],
        ["Latest", "NICE NG197 2021; ADA/EASD 2022; ADA 2025; Cochrane 2024; MI 4e 2023"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Patient-centred consultation in one OPD visit",
        steps: [
          { label: "Open: uninterrupted opening statement", detail: "Most patients finish within 2 minutes" },
          { label: "Screen for the full agenda", detail: "'Something else?' until 'No'" },
          { label: "Disease arm: history, examination, tests", tone: "neutral" },
          { label: "Illness arm: FIFE / ICE and cues", detail: "Ideas, concerns, expectations, function, feelings", tone: "decision" },
          { label: "Understand the whole person and context", detail: "Family, work, money, culture, access" },
          { label: "Integrate and explain in the patient's terms", detail: "Link to their ideas; chunk and check" },
          { label: "Find common ground: problem, goals, roles", detail: "Shared decision; teach-back", tone: "good" },
          { label: "Safety-net and review date", detail: "Record ICE and agreed plan", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Patient with type 2 diabetes refusing insulin",
        caption: "Each rung is tried before moving up; refusal is respected at every rung.",
        steps: [
          { label: "Exclude crisis: DKA, HHS, pregnancy, type 1", detail: "Catabolic features or glucose 300+ with drowsiness means admit", tone: "warn" },
          { label: "Check capacity and reversible impairment", detail: "Depression, dementia, hypoglycaemia, intoxication", tone: "decision" },
          { label: "Elicit ICE about insulin", detail: "Last stage, addiction, blindness, needles, hypos, weight, cost" },
          { label: "Inform and correct misconceptions", detail: "Natural hormone; diabetes, not insulin, harms eyes and kidneys" },
          { label: "Lower the threat", detail: "Demo injection, 4 mm pen, basal 10 units at night, 4-week trial" },
          { label: "Offer alternatives by SDM", detail: "GLP-1 RA weekly or oral semaglutide; SGLT2i; pioglitazone" },
          { label: "Respect, document, safety-net, revisit", detail: "Review 2-4 weeks; HbA1c at 3 months", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Disease-centred vs patient-centred method",
        columns: ["Feature", "Disease-centred (conventional)", "Patient-centred"],
        rows: [
          ["Focus", "Diagnosis of pathology", "Diagnosis plus illness experience and context"],
          ["Patient's role", "Passive, complies", "Active partner, concordance"],
          ["Agenda", "Doctor-led questions", "Patient's full agenda, ICE, cues"],
          ["Decision", "Doctor decides", "Shared decision on problems, goals, roles"],
          ["Refusal seen as", "Non-compliance", "Informed choice to explore and revisit"],
          ["Outcome measured", "Lab values", "Lab values plus satisfaction, function, enablement"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "The **patient-centred clinical method** joins the doctor's disease agenda with the patient's illness experience.",
            "Developed at **Western Ontario** by Levenstein, McWhinney, Stewart and Brown from 1986.",
            "**Person-centred care** is one of the six WONCA core competencies of family medicine.",
            "Linked to **better recovery and fewer tests and referrals** (Stewart 2000).",
            "India: **ICMR-INDIAB 2023** found diabetes in 11.4% of adults, about 101 million people.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Disease**: abnormal structure or function, the doctor's construct.",
            "**Illness**: the patient's experience of feelings, ideas, function and meaning.",
            "**Sickness**: the social role of being unwell, after Parsons 1951.",
            "2014 model has **four components**: explore, understand the whole person, common ground, relationship.",
            "The original 1995 model had six, adding **prevention** and **being realistic**.",
            "Components are **iterative**, not a fixed sequence.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**ICE**: Ideas, Concerns, Expectations, from Pendleton 1984.",
            "**FIFE**: Feelings, Ideas, Function, Expectations, from Stewart.",
            "Allow an **uninterrupted opening**; most patients finish within two minutes.",
            "Doctors usually **interrupt within seconds** and miss most of the agenda.",
            "Pick up **cues** and screen for further agenda to avoid the doorknob concern.",
            "**Kleinman's explanatory model** shows what the patient believes about cause and treatment.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Common ground** means agreeing the problem, the goals and the roles.",
            "Explain using the patient's ideas; **chunk and check**, then teach-back.",
            "**Concordance** is agreement between equals; compliance is obedience.",
            "Elwyn's **three talks**: team talk, option talk, decision talk.",
            "Give **absolute risks** with icon arrays and the same denominator.",
            "**Decision aids** improve knowledge and reduce decisional conflict (Cochrane 2024).",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Handling refusal balances **autonomy** against beneficence and non-maleficence.",
            "**Capacity** is presumed and decision-specific: understand, appreciate, weigh, communicate.",
            "An **unwise choice** alone does not mean incapacity.",
            "India: **Common Cause 2018** made the right to refuse treatment part of Article 21.",
            "Never use **coercion or covert medication** in a capacitous adult.",
            "**Document** informed refusal: options, risks, reasons, capacity and review date.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Insulin refusal**: first exclude DKA, HHS, pregnancy and type 1 diabetes.",
            "Common fears: **last stage**, addiction, blindness, needles, hypoglycaemia, weight gain, cost.",
            "Offer a **demonstration injection** and a 4-week basal insulin trial.",
            "**GLP-1 RA** is preferred before insulin when an injectable is needed (ADA 2025).",
            "Elderly: relax HbA1c target to **below 8%** and avoid hypoglycaemia.",
            "Ramadan: plan dose cuts rather than let the patient **stop insulin silently**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Refusal with **vomiting, ketones or drowsiness** needs admission, not negotiation.",
            "Doubtful **capacity** needs reversible causes treated before accepting refusal.",
            "**Suicidal ideation** while refusing treatment needs same-day assessment.",
            "Ignoring ICE causes **unvoiced agendas**, repeat visits and unwanted prescriptions.",
            "**Patient-centred is not patient-led**; decline harmful requests with an explanation.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Continuity** lets one refusal become a series of conversations.",
            "Record **ICE and agreed goals** so the next clinician builds on them.",
            "Review a new diabetes plan in **2-4 weeks**; HbA1c at 3 months.",
            "Measure with **MPCC, PPPC** and the CARE empathy measure.",
            "Use the team: educator, pharmacist, **ASHA or CHO** at Ayushman Arogya Mandir.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE NG197 2021**: first national guideline on shared decision making.",
            "**ADA/EASD 2022**: person-centred decision cycle for type 2 diabetes.",
            "**ADA 2025**: person-first language and diabetes distress screening.",
            "**MI 4th edition 2023**: partnership, acceptance, compassion and empowerment.",
            "**Tirzepatide** launched in India in 2025, another non-insulin injectable.",
          ],
        },
      ],
      tables: [
        {
          heading: "Options when insulin is declined",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Insulin glargine", "10 units SC once daily", "Up 2 units every 3 days to fasting 80-130 mg/dL", "Hypoglycaemia, weight gain, lipohypertrophy"],
            ["Human NPH insulin", "10 units SC at bedtime", "Same titration, long-term", "Nocturnal hypoglycaemia"],
            ["Dulaglutide", "0.75-1.5 mg SC weekly", "Step up to 3 then 4.5 mg every 4 weeks", "GI upset; avoid in MTC/MEN2"],
            ["Semaglutide", "0.25 mg SC weekly or oral 3 mg daily", "SC up to 1-2 mg; oral up to 14 mg", "GI upset; take oral fasting"],
            ["Tirzepatide", "2.5 mg SC weekly", "Up 2.5 mg every 4 weeks to 15 mg", "GI upset, pancreatitis, cost"],
            ["Empagliflozin", "10-25 mg orally daily", "Long-term", "Genital infection, euglycaemic DKA"],
            ["Pioglitazone", "15-30 mg orally daily", "Long-term, max 45 mg", "Oedema, heart failure, fractures"],
          ],
        },
        {
          heading: "Disease, illness and sickness",
          columns: ["Feature", "Disease", "Illness", "Sickness"],
          rows: [
            ["Whose view", "Doctor", "Patient", "Society"],
            ["Defined by", "Signs and tests", "Feelings, ideas, function", "Sick role"],
            ["Exists alone", "Asymptomatic hypertension", "Unexplained symptoms", "Social labelling"],
            ["Found by", "History, examination, tests", "ICE, FIFE, cues", "Social and work history"],
          ],
        },
        {
          heading: "Components of the patient-centred method",
          columns: ["Component", "Key content", "Sample action"],
          rows: [
            ["Explore health, disease, illness", "Disease work-up plus FIFE", "'What do you think is causing this?'"],
            ["Understand the whole person", "Individual, proximal and distal context", "Ask about family, work, money"],
            ["Find common ground", "Problems, goals, roles", "Agree priorities for today"],
            ["Enhance the relationship", "Compassion, power sharing, continuity", "Same doctor reviews"],
          ],
        },
      ],
      remember: [
        "**Disease is what the organ has; illness is what the person has.**",
        "ICE: **Ideas, Concerns, Expectations**; FIFE adds Feelings and Function.",
        "Four components: **EU-FE** - Explore, Understand, Find common ground, Enhance.",
        "Common ground: **problem, goals, roles**.",
        "Elwyn: **team, option, decision** talk.",
        "Insulin refusal: **Explore, Inform, Offer, Trial, Respect, Document, Revisit**.",
        "**Unwise is not incapable** - capacity is presumed.",
      ],
    },
  },
};

export default revision;
