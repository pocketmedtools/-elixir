import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-family-counselling-conference": {
    checked: "2026-12",
    updated: [
      "Supreme Court of India, Harish Rana (March 2026): assisted nutrition and hydration is medical treatment, under the medical board process",
      "SCCM 2024: suggests a standardised structure for interdisciplinary family conferences",
      "Digital Personal Data Protection Rules 2025: phased start over about 18 months",
    ],
    master: {
      heading: "Family conference on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Planned meeting of patient, family and team with purpose, facilitator, plan and record"],
        ["Indications", "Serious diagnosis, change of goals, discharge, poor control, mental illness, conflict, carer strain"],
        ["Do not convene", "Partner violence, child sexual abuse, patient refusal, acute psychosis, emergency"],
        ["Levels", "1 minimal, 2 information, 3 feelings, 4 planned intervention, 5 therapy"],
        ["PRACTICE", "Presenting problem, Roles, Affect, Communication, Time, Illness history, Coping, Ecology"],
        ["Prepare", "Consent, one purpose, right people, team huddle, private room, 30-60 minutes"],
        ["Conduct", "Join, set goals, ask, tell, respond, options, plan, close"],
        ["VALUE", "Value, Acknowledge, Listen, Understand the person, Elicit questions"],
        ["Conflict", "Identify facts, feelings, values, money or old quarrel; common ground; time-limited trial"],
        ["Confidentiality", "Permission first; nominated representative in mental illness; legal exceptions"],
        ["Follow-up", "Same-day record, call in 1 week, review in 2-4 weeks"],
        ["Refer", "Conflict after 2-3 meetings, psychosis, severe depression, dependence, violence"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Running a family conference",
        steps: [
          { label: "Is it safe and wanted?", detail: "Consent given; no violence, abuse or acute psychosis", tone: "decision" },
          { label: "Prepare", detail: "One purpose, right people, team agrees the facts, 30-60 minutes" },
          { label: "Join and set goals", detail: "Greet each by name; ground rules; finishing time" },
          { label: "Ask, then tell", detail: "What do you understand? Short plain facts" },
          { label: "Respond to feelings and disagreement", detail: "Name the emotion; hear the quiet member" },
          { label: "Agree who does what by when", detail: "One spokesperson and one phone number", tone: "good" },
          { label: "Record and review", detail: "Same day; phone 1 week; review 2-4 weeks" },
        ],
      },
      {
        kind: "ladder",
        heading: "Levels of physician involvement",
        steps: [
          { label: "1. Minimal emphasis on family", detail: "Practical or legal contact only" },
          { label: "2. Information and advice", detail: "Every family physician" },
          { label: "3. Feelings and support", detail: "Every family physician", tone: "good" },
          { label: "4. Assessment and planned intervention", detail: "Trained family physician; conference" },
          { label: "5. Family therapy", detail: "Refer to a trained therapist", tone: "decision" },
        ],
      },
      {
        kind: "branch",
        heading: "What kind of conflict is it?",
        root: "Disagreement in the room",
        arms: [
          { label: "Facts", steps: ["Give one clear account", "Joint call with the specialist"] },
          { label: "Feelings", steps: ["Name the emotion", "Pause before more data"] },
          { label: "Values", tone: "decision", steps: ["Ask what the patient would want", "Time-limited trial with a review date"] },
          { label: "Money or old quarrel", steps: ["State costs and schemes openly", "Park the past"] },
          { label: "Hidden violence", tone: "warn", steps: ["Stop joint work", "See alone and plan safety"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "A family conference is **planned**: purpose, people, place, plan and paper record.",
          "Family counselling is **brief and problem-focused**; family therapy treats the system.",
          "The **patient is the client**, so consent decides who attends.",
          "The carer is the **hidden second patient**.",
        ] },
        { title: "Indications and contraindications", points: [
          "Convene for **serious diagnosis**, change of goals, discharge of a dependent patient or carer strain.",
          "Also for poor control at home, mental illness, alcohol use and **family disagreement**.",
          "**Never meet jointly** when partner violence is suspected.",
          "Delay for patient refusal, acute psychosis, intoxication or an emergency.",
        ] },
        { title: "Pathophysiology", points: [
          "**Homeostasis**: families pull members back to old habits.",
          "**Circular causation**: a loop keeps the problem going, so nobody is to blame.",
          "**Triangulation**: two people in conflict pull in a third, sometimes the doctor.",
          "High **expressed emotion** raises relapse in schizophrenia; family psychoeducation lowers it.",
        ] },
        { title: "Classification that matters", points: [
          "Doherty and Baird: **five levels** of physician involvement.",
          "Level 1 minimal, level 2 information, level 3 **feelings and support**.",
          "Level 4 is **systematic assessment and planned intervention**; level 5 is family therapy.",
          "All family physicians need **levels 2 and 3**.",
        ] },
        { title: "PRACTICE assessment", points: [
          "**P**resenting problem and **R**oles: how each sees it, and who does what.",
          "**A**ffect and **C**ommunication: the mood, and who speaks for whom.",
          "**T**ime in life cycle and **I**llness history: stage, and past deaths and beliefs.",
          "**C**oping and **E**cology: what helped before; money, work, faith and services.",
        ] },
        { title: "Steps of the conference", points: [
          "**Before**: consent, one purpose, right people, team huddle, private room.",
          "**Open**: greet all by name, state purpose, time and ground rules.",
          "**Ask before telling**, starting with the quietest member.",
          "Give short facts, respond to emotion and invite disagreement.",
          "Find strengths, list options and **recommend**.",
          "Write **who does what by when**, then check with teach-back.",
        ] },
        { title: "Conflict and confidentiality", points: [
          "Find the type first: **facts, feelings, values, money or old quarrel**.",
          "Return to **common ground** and the patient's wishes; never vote.",
          "Offer a **time-limited trial**, second opinion or ethics committee.",
          "Share a competent adult's information **only with permission**.",
          "MHCA 2017 section 23 allows release to the **nominated representative** for his or her duties.",
          "POCSO reporting does not wait for family consent.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "**VALUE** conferences took about 30 against 20 minutes and lowered relatives' distress at three months.",
          "Give prognosis as a **range** and make a recommendation.",
          "Withdrawal of life support needs **primary and secondary medical boards**.",
          "The Supreme Court in 2026 held **assisted nutrition is medical treatment**.",
        ] },
        { title: "Referral and follow-up", points: [
          "Record the same day; phone in **1 week**; review in **2-4 weeks**.",
          "Refer if the same conflict defeats **2-3 meetings**.",
          "Refer psychosis, severe depression, dependence and eating disorders.",
          "Helplines: Tele-MANAS **14416**, women **181**, child **1098**, elder **14567**.",
        ] },
      ],
      tables: [
        {
          heading: "Medicines often settled at a palliative conference",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Morphine", "2.5-5 mg oral 4-hourly if opioid-naive", "Titrate every 1-2 days; rescue one-sixth of daily dose", "Constipation, drowsiness; care in renal failure"],
            ["Bisacodyl", "5-10 mg oral at night", "As long as the opioid", "Cramps; not in obstruction"],
            ["Haloperidol", "0.5-1.5 mg oral or SC at night", "Review in 24-48 hours", "Stiffness, long QT; avoid in Parkinson's"],
            ["Midazolam", "2.5-5 mg SC as needed", "Terminal phase, palliative team", "Sedation, respiratory depression"],
            ["Sertraline", "50 mg oral daily", "At least 6 months after recovery", "Nausea, low sodium, bleeding with NSAIDs"],
          ],
        },
        {
          heading: "Levels of involvement",
          columns: ["Level", "Core act", "Who"],
          rows: [
            ["1", "Practical or legal contact", "Any doctor"],
            ["2", "Information and advice", "Every family physician"],
            ["3", "Feelings and support", "Every family physician"],
            ["4", "Assessment and planned intervention", "Trained family physician"],
            ["5", "Family therapy", "Family therapist"],
          ],
        },
        {
          heading: "Family counselling or family therapy?",
          columns: ["Feature", "Family counselling", "Family therapy"],
          rows: [
            ["Focus", "A health problem", "The family system"],
            ["Sessions", "One to a few", "Many"],
            ["Done by", "Family physician", "Trained therapist"],
            ["Family function", "Mostly healthy, under stress", "Seriously disturbed"],
          ],
        },
      ],
      remember: [
        "5 Ps: **purpose, people, place, plan, paper**.",
        "**PRACTICE** for assessment, **VALUE** for communication.",
        "Ask before you tell; quietest first.",
        "Violence suspected means **no joint meeting**.",
        "'What would the patient say if he could join us?'",
        "Levels 2 and 3 for all, 4 with training, 5 refer.",
        "No record, no conference.",
      ],
    },
  },
};

export default revision;
