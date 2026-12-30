import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"fm-principles-communication-cultural": {
    checked: "2026-12",
    updated: [
      "IDF-DAR 2026 update: fasting risk cut-offs low 0-3, moderate 3.5-6, high above 6",
      "Vick 2026 meta-analysis: teach-back improves self-efficacy and short-term adherence, not clearly knowledge",
      "EAC-PM December 2024: internal migrants estimated at 40.2 crore (28.9%)",
      "PIB 2026: PM-JAY now runs in all 36 states and union territories",
    ],
    master: {
      heading: "Cultural competence and communication in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Attitude, knowledge, skill and system support for safe, respectful, equally effective care across cultures"],
        ["Humility", "Lifelong self-critique, shared power, community partnership (Tervalon 1998)"],
        ["Indian context", "121 languages; 45.6 crore migrants in 2011, 40.2 crore estimated in 2023"],
        ["Models", "LEARN, Kleinman questions, 16-item Cultural Formulation Interview"],
        ["Interpreter", "Trained, briefed, triangle seating, speak to the patient; never a child"],
        ["Errors", "12% professional, 22% ad hoc, 20% no interpreter (clinically important share)"],
        ["Check", "Chunk and check with teach-back"],
        ["Examination", "Explain, consent, chaperone, minimum exposure"],
        ["Fasting", "Plan 6-8 weeks ahead; break if glucose under 70 or over 300 mg/dL"],
        ["Migrants", "TB, malaria, ANC, vaccines, injury, mood; portable PM-JAY and ration card"],
        ["Pitfalls", "Stereotyping, cultural blindness, blaming non-compliance"],
        ["Audit", "Language recorded, interpreter used, teach-back noted, default rates by group"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Patient does not share your language",
        steps: [
          { label: "Is this an emergency?", detail: "Yes: treat first with any helper; repeat history later", tone: "decision" },
          { label: "Identify the preferred language", detail: "Record it on the case sheet" },
          { label: "Call a trained interpreter", detail: "In person, phone or video", tone: "good" },
          { label: "Do not use a child", detail: "Avoid relatives for abuse, sexual or mental health history", tone: "warn" },
          { label: "Brief, seat in a triangle, face the patient" },
          { label: "Exclude red flags, then agree the plan", tone: "decision" },
          { label: "Teach-back and pictorial instructions", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "LEARN: steps to an agreed plan",
        steps: [
          { label: "Listen", detail: "What do you call it? What caused it? What do you fear?" },
          { label: "Explain", detail: "Your view in three plain points" },
          { label: "Acknowledge", detail: "Where we agree and where we differ" },
          { label: "Recommend", detail: "Best treatment, fitted to work, food and fasting" },
          { label: "Negotiate", detail: "Keep harmless practices, modify risky, stop dangerous", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Cultural competence and cultural humility",
        columns: ["Feature", "Competence", "Humility"],
        rows: [
          ["Goal", "Acquire knowledge and skill", "Keep learning and self-questioning"],
          ["Expert", "Doctor", "Patient, about own life"],
          ["Risk", "Stereotyping", "Hard to measure"],
          ["Key phrase", "I know about your customs", "Please tell me what matters to you"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Cultural competence**: attitude, knowledge, skill and system support for equal care across cultures.", "**Cultural humility**: lifelong self-critique and shared power.", "**Cultural safety** is judged by the patient.", "India has **121 languages** (Census 2011).", "About **40.2 crore** internal migrants were estimated for 2023."] },
        { title: "Causes and risk factors", points: ["**Language**, low literacy, poverty and past disrespect.", "At risk: migrants, tribal, transgender, disabled and women without privacy.", "Doctor factors: **bias, jargon, hurry**.", "System factors: no interpreter and rigid OPD hours."] },
        { title: "Pathophysiology", points: ["Doctor's **disease** model and patient's **illness** model are never compared.", "**40-80%** of information is forgotten at once.", "Clinically important errors: **12%** professional, **22%** ad hoc interpreters.", "Humiliation leads to delay and late presentation."] },
        { title: "Clinical features", points: ["Ask the patient's **name and cause** for the problem.", "Ask about **healers, fasting, food rules** and who decides.", "Migration history: **from where, doing what, leaving when**.", "Idioms such as 'gas' may hide **angina or depression**."] },
        { title: "Examination", points: ["**Explain, ask, then touch.**", "Offer a **chaperone** and minimum exposure.", "On dark skin check **conjunctiva, palate and nail beds**.", "A nod may only mean 'I hear you'."] },
        { title: "Differential diagnosis", points: ["**Dhat**: screen for depression, UTI and diabetes.", "**Possession**: exclude encephalitis, epilepsy and postpartum psychosis.", "A belief shared by the community is **not a delusion**.", "'Non-compliance' may be **fasting or cost**."] },
        { title: "Treatment - first line", points: ["**LEARN**: Listen, Explain, Acknowledge, Recommend, Negotiate.", "Brief a **trained interpreter**; speak to the patient in short sentences.", "**Chunk and check** with teach-back.", "Use pictures and local-language labels."] },
        { title: "Special groups", points: ["Fasting: plan **6-8 weeks** ahead; break if glucose under 70 or over 300.", "Migrants: **PM-JAY and ration card are portable**.", "TB: transfer on **Ni-kshay** before travel.", "Transgender: use the **chosen name and pronoun**.", "Women: create time **alone**."] },
        { title: "Complications and red flags", points: ["**Emergency care never waits** for an interpreter or papers.", "Relative who blocks a private talk: suspect **abuse or trafficking**.", "Odd behaviour with **fever or fits** needs admission.", "Consent in an unknown language is **not valid**."] },
        { title: "Latest updates", points: ["**IDF-DAR 2026** risk cut-offs: 0-3, 3.5-6, above 6.", "**2026** meta-analysis: teach-back helps self-efficacy and adherence.", "**PM-JAY** runs in all 36 states and union territories."] },
      ],
      tables: [
        {
          heading: "Diabetes drugs in Ramadan",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Metformin", "500 mg-1 g oral at iftar, and at suhoor if twice daily", "Whole month, total unchanged", "Diarrhoea; avoid if eGFR under 30"],
            ["Gliclazide MR", "30-120 mg oral at iftar", "Reduce if control is tight", "Hypoglycaemia"],
            ["Dapagliflozin", "10 mg oral at iftar", "Do not start just before Ramadan", "Dehydration, ketoacidosis"],
            ["Basal insulin", "Subcutaneous at iftar, 15-30% less", "Titrate to pre-iftar glucose", "Late-day hypoglycaemia"],
            ["Premixed insulin", "Usual morning dose at iftar; half evening dose at suhoor", "Review every 3 days", "High hypoglycaemia risk"],
          ],
        },
        {
          heading: "Who may interpret?",
          columns: ["Person", "Use", "Problem"],
          rows: [
            ["Trained interpreter", "Consent, bad news, mental health", "Availability"],
            ["Bilingual staff", "Routine care", "Untested fluency"],
            ["Adult relative", "Logistics only", "Edits or controls"],
            ["Child", "Never", "Trauma and errors"],
          ],
        },
        {
          heading: "Idiom and what to exclude",
          columns: ["Idiom", "Exclude", "Test"],
          rows: [
            ["Semen loss, weakness", "Depression, UTI, diabetes", "Mood screen, urine, glucose"],
            ["Possession", "Encephalitis, epilepsy, psychosis", "Temperature, orientation, EEG"],
            ["Ghabrahat", "Acute coronary syndrome", "ECG in 10 minutes"],
          ],
        },
      ],
      remember: ["**LEARN**: Listen, Explain, Acknowledge, Recommend, Negotiate.", "Speak to the **patient**, not the interpreter.", "**Never a child** as interpreter.", "**A nod is not consent.**", "Same treatment for all is **cultural blindness**.", "Migrant: **from where, doing what, leaving when**.", "Reward is for a **method of asking**, not a list of customs."],
    },
  },
"fm-principles-teaching-learning-fm": {
    checked: "2026-12",
    updated: [
      "WONCA 2025: revised Global Standards for postgraduate family medicine education",
      "NMC PGMER 2023 and April 2024 FAQ: 80% attendance and 3-month district residency before the final examination",
      "NBEMS FAT 2026: theory plus workplace-based clinical assessment",
      "RCGP August 2026: workplace-based assessment changes in UK GP training",
    ],
    master: {
      heading: "Teaching and learning in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Planned, supervised learning around real patients, from 'knows' to 'does'"],
        ["Domains", "Cognitive, psychomotor, affective"],
        ["Adult learning", "Self-directed, experience, relevance, internal motivation (Knowles)"],
        ["Kolb", "Experience, reflect, conceptualise, experiment"],
        ["Miller", "Knows, knows how, shows how, does"],
        ["One-minute preceptor", "Commitment, evidence, general rule, reinforce, correct"],
        ["SNAPPS", "Summarise, Narrow, Analyse, Probe, Plan, Select"],
        ["Feedback", "Pendleton, Ask-Tell-Ask, SBI; soon, private, specific"],
        ["Workplace tools", "Mini-CEX, DOPS, case-based discussion, multisource feedback"],
        ["Portfolio", "Selected evidence plus reflection; review every 3-6 months"],
        ["Indian rules", "PGMER 2023: 80% attendance, 3-month district posting; NBEMS FAT"],
        ["Programme evaluation", "Kirkpatrick: reaction, learning, behaviour, results"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "One-minute preceptor in the OPD",
        steps: [
          { label: "Learner presents the case", detail: "One to two minutes, no interruption" },
          { label: "Get a commitment", detail: "What do you think is going on?", tone: "decision" },
          { label: "Probe for evidence", detail: "What supports it? What else?" },
          { label: "Teach one general rule" },
          { label: "Reinforce what was right", detail: "Name the behaviour", tone: "good" },
          { label: "Correct mistakes", detail: "Privately, with the better way", tone: "warn" },
          { label: "Set the next learning step" },
        ],
      },
      {
        kind: "ladder",
        heading: "Levels of entrustment",
        steps: [
          { label: "1. Observes only" },
          { label: "2. Acts with direct supervision", detail: "Teacher in the room" },
          { label: "3. Acts with indirect supervision", detail: "Teacher quickly available" },
          { label: "4. Acts unsupervised", tone: "good" },
          { label: "5. Supervises juniors", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Learner in difficulty: find the cause",
        root: "Repeated poor performance",
        arms: [
          { label: "Knowledge or skill", steps: ["Test and observe", "Focused reading, skills laboratory", "Re-observe in 2-4 weeks"] },
          { label: "Attitude", tone: "decision", steps: ["Specific examples, privately", "Written expectations", "Formal process if repeated"] },
          { label: "Health or distress", tone: "warn", steps: ["Ask about mood, sleep, suicide, alcohol", "Confidential treatment", "Adjust duties"] },
          { label: "Environment", steps: ["Check workload, harassment, supervision", "Change the system"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Clinical teaching moves the learner from **'knows' to 'does'**.", "Three domains: **cognitive, psychomotor, affective**.", "**Competency** joins knowledge, skill, attitude and communication.", "A curriculum is the whole plan; a **syllabus** is only content."] },
        { title: "Pathophysiology", points: ["**Knowles**: adults are self-directed and want relevance.", "**Kolb**: experience, reflect, conceptualise, experiment.", "**Cognitive load**: teach one or two points per patient.", "**Self-testing with spacing** beats re-reading."] },
        { title: "Classification that matters", points: ["**Miller**: knows, knows how, shows how, does.", "**Dreyfus**: novice to expert in five stages.", "**EPA**: a task handed over once competence is shown.", "**Kirkpatrick**: reaction, learning, behaviour, results."] },
        { title: "Examination", points: ["**Mini-CEX**: one focused encounter, 15-20 minutes, then feedback.", "**DOPS** for procedures; **case-based discussion** for reasoning.", "**Multisource feedback** for professionalism.", "Do not take over unless **safety** demands it."] },
        { title: "Investigations", points: ["**Formative** guides; **summative** decides.", "**Validity**: right thing measured. **Reliability**: result repeats.", "**Blueprint** the paper to the curriculum.", "Acceptable difficulty index is about **30-70%**."] },
        { title: "Treatment - first line", points: ["**One-minute preceptor**: commit, evidence, rule, right, wrong.", "**SNAPPS** is led by the learner.", "**Pendleton**: learner first, positives first.", "Feedback: **soon, specific, private**, two or three points."] },
        { title: "Treatment - next steps", points: ["**Logbook** counts cases; **portfolio** shows growth.", "**Gibbs** or 'What, So what, Now what' for reflection.", "**Anonymise** every entry.", "Review with a mentor every **3-6 months**."] },
        { title: "Special groups", points: ["Learner in difficulty: **knowledge, skill, attitude, health, environment**.", "ASHA and nurses: demonstration and **return demonstration**.", "Emergency skills: monthly **mock drill** with debrief."] },
        { title: "Complications and red flags", points: ["**Suicidal trainee**: same-day confidential help.", "**Unsafe act**: stop it at once.", "Harassment goes to the **statutory committee**.", "**Hidden curriculum**: learners copy what seniors do."] },
        { title: "Latest updates", points: ["**PGMER 2023**: 80% attendance and 3-month district residency.", "**FAT 2026**: theory plus workplace-based clinical assessment.", "**WONCA 2025** revised its postgraduate standards."] },
      ],
      tables: [
        {
          heading: "Emergency doses to drill",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adrenaline (anaphylaxis)", "0.5 mg IM outer thigh", "Repeat every 5 min", "Not as an IV bolus"],
            ["Adrenaline (arrest)", "1 mg IV or IO", "Every 3-5 min", "Keep compressions going"],
            ["Midazolam (fits)", "10 mg IM if over 40 kg", "Single dose", "Respiratory depression"],
            ["Dextrose 25%", "50-100 mL IV", "Recheck in 10-15 min", "Extravasation"],
            ["Magnesium sulphate", "4 g IV + 10 g deep IM", "Then 5 g IM every 4 h for 24 h", "Knee jerk, breathing, urine"],
          ],
        },
        {
          heading: "Miller's levels and tools",
          columns: ["Level", "Tool", "Example"],
          rows: [
            ["Knows", "MCQ", "Lists drugs"],
            ["Knows how", "Viva, case question", "Plans treatment"],
            ["Shows how", "OSCE, simulation", "Teaches inhaler use"],
            ["Does", "Mini-CEX, DOPS, audit", "Runs the NCD clinic"],
          ],
        },
        {
          heading: "Logbook and portfolio",
          columns: ["Feature", "Logbook", "Portfolio"],
          rows: [
            ["Shows", "Exposure", "Growth"],
            ["Content", "Numbers and signatures", "Evidence with reflection"],
            ["Weakness", "Counting is not competence", "Needs time and honesty"],
          ],
        },
      ],
      remember: ["**Commit, evidence, rule, right, wrong.**", "**SNAPPS**: Summarise, Narrow, Analyse, Probe, Plan, Select.", "**Logbook counts, portfolio reflects.**", "**Assessment drives learning.**", "**What? So what? Now what?**", "Assess the learner; **evaluate the programme**.", "Praise in public, **correct in private**."],
    },
  },
};

export default revision;
