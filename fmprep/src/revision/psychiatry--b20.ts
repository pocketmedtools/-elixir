import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-lithium-practice": {
    checked: "2026-12",
    updated: [
      "IGSLi/ISBD expert renal algorithm for lithium (2026): planned monitoring and early nephrology referral",
      "Indian Psychiatric Society guidelines updated in January 2026 (bipolar disorder included)",
      "EXTRIP 2015 dialysis criteria remain in use",
    ],
    master: {
      heading: "Lithium in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Kidney-cleared mood stabiliser with a narrow therapeutic index"],
        ["Handling", "Not metabolised, not bound; reabsorbed with sodium in the proximal tubule"],
        ["Level", "12 hours after last dose, 5-7 days after a change; not a lithium-heparin tube"],
        ["Target", "0.6-0.8 mmol/L maintenance; 0.4-0.8 at 60-79 years; 0.4-0.7 at 80 or over"],
        ["Raised by", "Thiazide, ACE inhibitor, ARB, NSAID, dehydration, low salt, AKI"],
        ["Safer choices", "Paracetamol for pain; amlodipine for BP"],
        ["Toxic signs", "Coarse tremor, ataxia, slurred speech, jerks, vomiting, confusion, seizure"],
        ["Types", "Acute, acute-on-chronic, chronic (brain signs at a modest level)"],
        ["First care", "Stop culprits, level now, creatinine, sodium, ECG, isotonic saline"],
        ["Dialysis", "Above 4.0 with impaired kidneys; coma, seizure or arrhythmia at any level; over 36 h to reach 1.0"],
        ["Organs", "TSH: levothyroxine and continue; calcium with PTH; eGFR: early nephrology"],
        ["Prevention", "Sick-day rule, card, level after each interacting drug"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Lithium user who is shaky or vomiting",
        steps: [
          { label: "Coarse tremor, ataxia, vomiting or confusion?", tone: "decision" },
          { label: "Hold lithium and culprit drugs", detail: "NSAID, thiazide, ACE inhibitor, ARB", tone: "warn" },
          { label: "Level now with time of last dose", detail: "Creatinine, sodium, glucose, calcium, ECG" },
          { label: "Brain signs, AKI, overdose or above 1.5?", detail: "Yes: admit. No: fluids and repeat within 24 h", tone: "decision" },
          { label: "Isotonic saline", detail: "Sodium 4-6 hourly if polyuric; level 6-hourly" },
          { label: "Meets dialysis criteria?", detail: "Above 4.0 with impaired kidneys, or coma, seizure, arrhythmia", tone: "decision" },
          { label: "Dialyse, then watch 12 h for rebound", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Safe prescribing for pain and BP on lithium",
        steps: [
          { label: "Paracetamol; amlodipine", detail: "500 mg-1 g up to 6-hourly; 5-10 mg daily", tone: "good" },
          { label: "Topical agent, heat, physiotherapy" },
          { label: "Loop diuretic if needed for fluid", detail: "Level and electrolytes after starting" },
          { label: "ACE inhibitor or ARB for a strong reason", detail: "Lower lithium if advised; weekly level at first", tone: "warn" },
          { label: "NSAID or thiazide", detail: "Avoid; if unavoidable, specialist plan and early level", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Side effect or toxicity?",
        columns: ["Feature", "Side effect", "Toxicity"],
        rows: [
          ["Tremor", "Fine, steady for months", "Coarse, new, irregular"],
          ["Gut", "Mild nausea or loose stool", "Repeated vomiting or diarrhoea"],
          ["Walk and speech", "Normal", "Unsteady, slurred"],
          ["Mind", "Clear", "Drowsy, confused"],
          ["Action", "Routine level and TSH", "Stop and send today"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Lithium has a **narrow therapeutic index**.",
            "Usual maintenance target is **0.6-0.8 mmol/L**.",
            "Toxicity is likely above **1.5 mmol/L**, but signs can appear lower.",
            "In one large study, **3.9%** of older users were admitted with toxicity.",
            "The culprit is often a **new prescription** from another doctor.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Drugs**: thiazide, NSAID, ACE inhibitor, ARB.",
            "**Dryness**: diarrhoea, fever, heat, fasting, low-salt diet.",
            "**Kidney**: AKI, CKD, old age.",
            "**Errors and overdose**: wrong strength, double dose, self-harm.",
            "Risk is highest in the **first month** of an interacting drug.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Lithium follows **sodium** in the proximal tubule.",
            "Thiazides cause salt loss, so more lithium is **reabsorbed**.",
            "NSAIDs, ACE inhibitors and ARBs lower **filtration**.",
            "It enters and leaves the **brain slowly**.",
            "Blocked ADH action gives **diabetes insipidus**, then more dehydration.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Early**: nausea, loose stools, coarse tremor, weakness.",
            "**Moderate**: ataxia, slurred speech, jerks, confusion.",
            "**Severe**: seizure, coma, arrhythmia, kidney failure.",
            "**Chronic toxicity** shows brain signs at a modest level.",
            "**SILENT**: cerebellar signs lasting 2 months or more.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Routine level: **12 hours** after the last dose.",
            "Take it **5-7 days** after a dose change.",
            "In suspected toxicity take a level **now**, then 6-hourly.",
            "Never use a **lithium-heparin** tube.",
            "Add creatinine, sodium, calcium, TSH, glucose and **ECG**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop** lithium and every culprit drug.",
            "Give **isotonic saline**; watch sodium closely.",
            "**Charcoal** does not bind lithium.",
            "**Never force diuresis** with furosemide or a thiazide.",
            "Pain: **paracetamol**. Blood pressure: **amlodipine**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Dialyse** if above 4.0 mmol/L with impaired kidneys.",
            "**Dialyse at any level** for coma, seizure or dangerous arrhythmia.",
            "Consider it if reaching 1.0 mmol/L will take over **36 hours**.",
            "Recheck levels for **12 hours** because of rebound.",
            "**Whole-bowel irrigation** helps large slow-release overdoses.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Older adults**: low start and lower target.",
            "**After childbirth** clearance falls quickly, so toxicity can follow.",
            "**Major surgery**: stop about 24 hours before.",
            "**Hypothyroid**: add levothyroxine and continue lithium.",
            "**Fasting**: plan ahead; avoid if CKD or recent toxicity.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Restart only when **signs, kidneys and cause** are settled.",
            "**Sick-day rule**: stop, ORS, call, level.",
            "**Never double** a missed dose.",
            "Refer for **falling eGFR**, high calcium or pregnancy plans.",
            "Do not stop long-term lithium **suddenly** without a psychiatric plan.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to know",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lithium carbonate", "300 mg oral twice daily; less if older", "Long term, by level", "Tremor, thirst, thyroid, calcium, kidney"],
            ["Paracetamol", "500 mg-1 g oral up to 6-hourly", "Short course", "Maximum 4 g/day; less in liver disease"],
            ["Amlodipine", "5-10 mg oral daily", "Long term", "Ankle swelling"],
            ["Propranolol", "10-20 mg oral 2-3 times daily", "Fine tremor", "Not in asthma or heart block"],
            ["Isotonic saline", "IV by volume status", "Until rehydrated", "Rising sodium, overload"],
          ],
        },
        {
          heading: "Level changers",
          columns: ["Change", "Drug or state", "Action"],
          rows: [
            ["Up", "Thiazide (25-40%)", "Avoid"],
            ["Up", "NSAID, COX-2 inhibitor", "Paracetamol"],
            ["Up", "ACE inhibitor, ARB", "Amlodipine or weekly level"],
            ["Up", "Dehydration, AKI", "Hold and test"],
            ["Down", "Caffeine, theophylline, high salt", "Keep steady"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Lithium toxicity", "Coarse tremor, ataxia", "Level"],
            ["Serotonin syndrome", "Clonus, hours", "Clinical"],
            ["NMS", "Rigidity, fever, days", "CK"],
            ["Stroke", "Sudden, one-sided", "Imaging"],
            ["Hypothyroidism", "Slow, tired", "TSH"],
          ],
        },
      ],
      remember: [
        "**DAN Dries**: Diuretic, ACE inhibitor or ARB, NSAID, Dehydration.",
        "Time the tablet, then time the tube: 12 hours apart.",
        "Fine is fine; coarse is a crisis.",
        "Where sodium goes, lithium goes.",
        "Above 4 with impaired kidneys, or coma, convulsion or cardiac arrhythmia at any level: dialyse.",
        "Paracetamol for pain, amlodipine for pressure.",
        "The level falls, then rebounds.",
      ],
    },
  },
  "psychiatry-clozapine-lai": {
    checked: "2026-12",
    updated: [
      "EMA review 2025: ANC-only monitoring, less frequent after year 1",
      "FDA June 2025: clozapine REMS ended; ANC checks still advised",
      "Indian Psychiatric Society guidelines updated in January 2026 (schizophrenia included)",
    ],
    master: {
      heading: "Clozapine and depots in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Clozapine indication", "Failure of two adequate antipsychotic trials; persistent suicidal behaviour in schizophrenia"],
        ["Start", "ANC at least 1.5; 12.5 mg day 1; slow steps; usual 300-450 mg/day"],
        ["Counts", "Weekly 18 weeks, monthly to 1 year, 12-weekly, yearly after 2 clear years (EMA 2025)"],
        ["ANC action", "1.0-1.5 call today; 0.5-1.0 hold; below 0.5 stop and admit"],
        ["Bowel", "Stool chart; senna plus polyethylene glycol; not isabgol alone"],
        ["Heart", "First 4 weeks: CRP, troponin, pulse, temperature"],
        ["Smoking", "Stopping raises level; plan 25-30% dose cut; NRT does not prevent it"],
        ["Missed clozapine", "Over 48 h: 12.5 mg; over 72 h: weekly counts too"],
        ["LAI start", "Oral tolerance, consent, test dose for oils, Z-track, register"],
        ["Oral cover", "Risperidone 3 weeks; aripiprazole 14 days; paliperidone none"],
        ["Missed LAI", "Paliperidone under 6 weeks give now; 6 weeks to 6 months two doses; over 6 months restart"],
        ["Olanzapine pamoate", "Observe 3 hours after each dose"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Fever or sore throat on clozapine",
        steps: [
          { label: "Temperature, throat, pulse, chest, abdomen" },
          { label: "Same-day ANC", detail: "Add CRP, troponin and ECG in the first 8 weeks", tone: "decision" },
          { label: "ANC below 0.5, or unwell", detail: "Stop, admit, antibiotics within 1 hour", tone: "warn" },
          { label: "ANC 0.5-1.0", detail: "Hold; daily count; hospital review", tone: "warn" },
          { label: "ANC 1.0-1.5", detail: "Call psychiatrist and haematologist today", tone: "decision" },
          { label: "Troponin over 2 x limit or CRP over 100", detail: "Stop; cardiology", tone: "warn" },
          { label: "All normal", detail: "Treat the infection, watch clozapine level, recheck", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Clozapine constipation plan",
        steps: [
          { label: "Prevent", detail: "Stool chart, water, walking, stop anticholinergics", tone: "good" },
          { label: "Stimulant laxative", detail: "Senna 15 mg or bisacodyl 5-10 mg at night" },
          { label: "Add osmotic laxative", detail: "Polyethylene glycol 17 g daily or lactulose 15-30 ml" },
          { label: "No stool for 3 days", detail: "Examine; rectal treatment; call psychiatrist", tone: "decision" },
          { label: "Pain, vomiting or distension", detail: "Hold clozapine; imaging and surgeon now", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Missed dose: tablet or injection?",
        root: "Date and time of last dose",
        arms: [
          {
            label: "Clozapine under 48 h",
            tone: "good",
            steps: ["Resume usual dose"],
          },
          {
            label: "Clozapine over 48 h",
            tone: "warn",
            steps: ["Restart 12.5 mg once or twice daily", "Over 72 h: weekly ANC again"],
          },
          {
            label: "Monthly paliperidone",
            tone: "decision",
            steps: ["Under 6 weeks: usual dose now", "6 weeks to 6 months: two deltoid doses", "Over 6 months: full start"],
          },
          {
            label: "Other LAI",
            steps: ["Check product table", "Consider oral cover", "Never double the dose"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Resistant schizophrenia**: two adequate antipsychotic trials have failed.",
            "**Clozapine** is the drug of choice for it.",
            "**LAIs** are slow-release injections every 2 weeks to 6 months.",
            "India has **no central clozapine blood service**; keep your own recall.",
            "Offer an LAI as a **choice**, not a punishment.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Muscarinic block** slows the whole gut.",
            "**Neutropenia** is not dose related.",
            "**Smoke** induces CYP1A2; nicotine does not.",
            "**Infection** raises clozapine levels.",
            "Tolerance fades after **48 hours** without tablets.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "ANC **1.0-1.5** is mild, **0.5-1.0** moderate, **below 0.5** severe.",
            "**Decanoates** are first-generation depots.",
            "**Acetate** acts for 2-3 days only and is not a depot.",
            "Risperidone, paliperidone, aripiprazole and olanzapine are **second-generation** LAIs.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask **fever, stool days, chest pain, smoking and missed doses** every visit.",
            "**Myocarditis**: fever, fast pulse, breathlessness in the first weeks.",
            "**High level**: drowsy, drooling, jerks, fits.",
            "**LAI effects**: stiffness, restlessness, high prolactin.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**ANC** weekly for 18 weeks, monthly to 1 year, then 12-weekly.",
            "**Yearly** ANC after 2 clear years in the EMA scheme.",
            "**CRP and troponin** weekly for the first 4 weeks where possible.",
            "**Clozapine level** 350 ng/mL or more favours response.",
            "Take a level when **smoking changes** or infection occurs.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Clozapine starts at **12.5 mg** and rises slowly.",
            "Start laxatives early: **senna plus polyethylene glycol**.",
            "Avoid **isabgol alone** and avoid trihexyphenidyl.",
            "Before an oily depot, give a **test dose**.",
            "Use **Z-track**, rotate sides, never IV.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Clozapine gap **over 48 hours**: restart at 12.5 mg.",
            "Quitting smoking: plan about **25-30%** dose cut and repeat the level.",
            "Paliperidone **under 6 weeks**: give the usual dose now.",
            "**Oral cover**: risperidone 3 weeks, aripiprazole 14 days.",
            "Never give a **double** depot dose.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**ANC below 0.5**: stop, admit, antibiotics if febrile.",
            "**Bowel pain or vomiting**: imaging and surgeon.",
            "**Suspected myocarditis**: stop, troponin, echo, cardiology.",
            "**Olanzapine pamoate**: watch 3 hours each time.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Breastfeeding**: avoid on clozapine.",
            "**TB treatment**: rifampicin lowers clozapine; call the psychiatrist.",
            "**Parkinson disease**: avoid first-generation depots.",
            "**Asian patients**: slower rise and lower dose.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**EMA 2025**: ANC only, fewer counts after year 1.",
            "**FDA 2025**: REMS ended, monitoring still advised.",
            "**IPS 2026**: updated Indian schizophrenia guidance.",
            "Write **one scheme** on the file and follow it.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to know",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Clozapine", "12.5 mg oral, up to 300-450 mg/day", "Long term", "ANC, bowel, heart, seizures"],
            ["Fluphenazine decanoate", "Test 12.5 mg, then 12.5-50 mg IM", "Every 2-4 weeks", "Stiffness"],
            ["Haloperidol decanoate", "50-300 mg IM", "Every 4 weeks", "Stiffness, QTc"],
            ["Paliperidone palmitate", "150 mg, then 100 mg day 8, then 25-150 mg IM", "Monthly", "Prolactin; kidney"],
            ["Aripiprazole LAI", "400 mg IM", "Monthly; 14 days oral", "Restlessness"],
            ["Olanzapine pamoate", "150-300 mg IM", "Every 2 weeks", "3-hour observation"],
          ],
        },
        {
          heading: "Fever on clozapine",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["Neutropenia", "Sore throat, ulcers", "ANC"],
            ["Myocarditis", "Fast pulse, chest pain", "Troponin, CRP, echo"],
            ["NMS", "Rigidity", "CK"],
            ["Pneumonia", "Drooling, crackles", "X-ray"],
            ["Benign fever", "Well, early weeks", "All tests normal"],
          ],
        },
        {
          heading: "Level movers",
          columns: ["Change", "Level", "Action"],
          rows: [
            ["Stops smoking", "Up", "Cut dose, repeat level"],
            ["Restarts smoking", "Down", "Review dose"],
            ["Ciprofloxacin, fluvoxamine", "Up", "Avoid or cut"],
            ["Rifampicin", "Down", "Specialist plan"],
            ["Infection", "Up", "Level and ANC"],
          ],
        },
      ],
      remember: [
        "**BCSM**: Blood, Colon, Smoking, Myocardium.",
        "Two days missed, twelve point five.",
        "Fever means count today.",
        "It is the smoke, not the nicotine.",
        "Acetate for days, decanoate for weeks.",
        "Pamoate: three hours in the chair.",
        "REMS ended; blood tests did not.",
      ],
    },
  },
};

export default revision;
