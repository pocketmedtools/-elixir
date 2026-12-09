import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-suicide-self-harm": {
    checked: "2026-10",
    updated: [
      "NICE NG225 2022: no risk tools or low/medium/high categories to decide care; psychosocial assessment and safety plan for all",
      "WHO 2025: about 727,000 suicide deaths in 2021",
      "NCRB ADSI 2022: 1,70,924 suicides in India, rate 12.4 per lakh",
      "India National Suicide Prevention Strategy 2022 and Tele-MANAS 14416 (2022)",
      "Bharatiya Nyaya Sanhita 2023 dropped IPC 309; MHCA 2017 s115 unchanged",
      "VA/DoD suicide risk CPG 2024 and US National Strategy for Suicide Prevention 2024",
    ],
    master: {
      heading: "Suicide and self-harm - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Self-harm = intentional self-poisoning or self-injury irrespective of motive (NICE); suicide = death with intent"],
        ["Burden", "WHO 2025: about 727,000 deaths (2021); India NCRB 2022: 1,70,924, rate 12.4 per lakh; hanging 58%, poisoning 25%"],
        ["Strongest predictor", "Previous self-harm: 50-100 times risk in the next year; 15-20% repeat in a year"],
        ["Risk factors", "Male, elderly, depression, alcohol, psychosis, hopelessness, chronic illness, recent discharge, means at home"],
        ["Model", "Stress-diathesis; low CSF 5-HIAA; Joiner - burdensomeness, thwarted belonging, acquired capability"],
        ["High intent markers", "Planning, alone, avoids discovery, note, violent method, believed fatal"],
        ["Immediate care", "ABC, antidote (NAC, atropine), ECG, observation, MLC without delaying care"],
        ["Assessment", "Psychosocial assessment of needs; C-SSRS structures; no SAD PERSONS for decisions"],
        ["Admit if", "Ongoing intent with plan, psychosis, severe depression, no safe home, cannot engage"],
        ["Treatment", "Safety plan, means restriction, SSRI in small supplies, lithium or clozapine, CBT, DBT-A"],
        ["Follow-up", "48-72 hours, then weekly; caring contacts; Tele-MANAS 14416"],
        ["Law", "MHCA s115 presumes severe stress; BNS 2023 dropped IPC 309; BNS s226 for coercive attempts"],
        ["Prevention", "NSPS 2022 (10% fall by 2030); WHO LIVE LIFE; pesticide bans; responsible media"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "After self-harm - from arrival to discharge",
        steps: [
          { label: "Stabilise: ABC, GCS, glucose, ECG", detail: "Paracetamol level at 4 h; antidotes; close observation", tone: "warn" },
          { label: "Medically fit and sober?", detail: "Exclude delirium before psychiatric judgement", tone: "decision" },
          { label: "Psychosocial assessment", detail: "Act, current intent, mental disorder, stressors, supports, means" },
          { label: "Persistent intent, psychosis or no safe home?", detail: "Yes = psychiatric admission (MHCA)", tone: "decision" },
          { label: "Safety plan and means removal with family", detail: "Pesticides, tablets locked; 1-2 week supplies" },
          { label: "Treat cause and review in 48-72 hours", detail: "SSRI, CBT; Tele-MANAS 14416", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Intensity of response by level of concern",
        steps: [
          { label: "Passive death wish, no plan", detail: "Support, treat depression, safety plan, review 1 week" },
          { label: "Active ideation without plan", detail: "Safety plan, means counselling, review 48-72 h" },
          { label: "Ideation with plan or recent self-harm", detail: "Same-day specialist assessment, family supervision", tone: "decision" },
          { label: "Intent with plan, means or psychosis", detail: "Admission, one-to-one observation, consider ECT", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Suicide attempt vs non-suicidal self-injury",
        columns: ["Feature", "Suicide attempt", "NSSI"],
        rows: [
          ["Intent", "To die", "Relief of emotional pain"],
          ["Method", "Poisoning, hanging, lethal", "Superficial cutting, burning"],
          ["Frequency", "Usually single or few", "Repeated, often many times"],
          ["After the act", "May regret surviving", "Feels relief"],
          ["Long-term risk", "Highest suicide risk", "Also raises later suicide risk"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Self-harm** is intentional self-poisoning or self-injury, whatever the motive.",
            "**NSSI** is repeated self-injury without wish to die, usually for emotional relief.",
            "WHO 2025: about **727,000 suicide deaths** worldwide in 2021.",
            "India 2022: **1,70,924 suicides**, rate **12.4 per lakh** (NCRB ADSI).",
            "Commonest Indian methods: **hanging** (58%) and **poisoning** (25%).",
            "**Previous self-harm** is the strongest predictor of later suicide.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Mental disorder**: depression, bipolar, alcohol use, schizophrenia, personality disorder.",
            "**Demographic**: male, elderly, young adult, single, living alone, unemployed.",
            "**Clinical**: hopelessness, insomnia, agitation, chronic pain, recent psychiatric discharge.",
            "**Social in India**: family conflict, dowry, debt, crop failure, exam failure.",
            "**Lethal means** at home turn a short crisis into death.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Stress-diathesis**: lasting vulnerability plus an acute stressor.",
            "Low CSF **5-HIAA** links to impulsive, violent attempts.",
            "**Joiner**: burdensomeness and thwarted belonging create desire; repeated harm creates capability.",
            "**Lithium** cuts impulsivity; **ketamine** acts within hours via NMDA block.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about **planning, isolation, a note** and belief the act was fatal.",
            "Ask **directly in graded steps**; asking does not plant the idea.",
            "Screen for depression, psychosis, alcohol and past self-harm.",
            "Warning signs: **IS PATH WARM**.",
            "See **adolescents alone** for part of the interview.",
          ],
        },
        {
          title: "Examination",
          points: [
            "ABC, GCS, pupils, glucose first; look for **toxidromes**.",
            "Look for **ligature marks**, wrist cuts and old parallel scars.",
            "Mental state: hopelessness, psychosis; **exclude delirium** first.",
            "Assess **capacity** to consent to treatment.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No test predicts suicide**; tests guide poisoning care.",
            "**Paracetamol level at 4 hours**, salicylate, LFT, RFT, ABG.",
            "**ECG**: QRS over 100 ms in TCA overdose; QTc for citalopram.",
            "C-SSRS structures enquiry; **SAD PERSONS** must not decide care.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Psychosocial assessment** for every self-harm presentation (NICE NG225).",
            "**Safety plan**: warning signs, coping, people, professionals, safe environment.",
            "**Means restriction**: lock pesticides and tablets; prescribe 1-2 weeks at a time.",
            "Treat depression with an **SSRI**; avoid TCAs (lethal in overdose).",
            "**Lithium** in mood disorders and **clozapine** in schizophrenia reduce suicide.",
            "Brief CBT or problem-solving; **DBT-A** for repeated adolescent self-harm.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Antidotes: **NAC** for paracetamol, **atropine** titration for organophosphates.",
            "Admit for **intent with plan**, psychosis, severe depression or no safe home.",
            "One-to-one observation; remove ligature points and sharps.",
            "Register MLC but **never delay treatment** for police formalities.",
            "**Modified ECT** for severe depression with high suicide risk.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review within **48-72 hours**, then weekly for a month.",
            "If an appointment is missed, **actively contact** the person.",
            "Weekly review on antidepressants if **under 25**.",
            "Link to DMHP and **Tele-MANAS 14416**.",
            "Repetition **15-20%** in a year; suicide about **1.6%** in a year.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE NG225 2022**: no risk scores or risk categories to decide discharge.",
            "**NSPS 2022**: cut suicide mortality **10% by 2030**.",
            "**MHCA s115**: no punishment; **BNS 2023** dropped IPC 309.",
            "**WHO LIVE LIFE**: means, media, life skills, early identification.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in suicide risk",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Escitalopram", "10 mg oral OD (5 mg elderly)", "6-9 months after remission, 1-2 week supplies", "Activation; weekly review under 25"],
            ["Sertraline", "50 mg oral OD, up to 200 mg", "As above", "GI upset; safest in cardiac disease"],
            ["Lithium", "Titrate to 0.6-0.8 mmol/L", "Long term in mood disorder", "Toxic in overdose; renal and thyroid checks"],
            ["Clozapine", "Titrate to 300-450 mg/day", "Long term, specialist", "Agranulocytosis; weekly ANC 18 weeks"],
            ["Amitriptyline", "Avoid", "Not used", "Lethal in overdose"],
          ],
        },
        {
          heading: "High intent vs low intent markers",
          columns: ["Feature", "High intent", "Lower intent"],
          rows: [
            ["Planning", "Planned in advance", "Impulsive"],
            ["Setting", "Alone, avoids discovery", "In front of others"],
            ["Note or final acts", "Present", "Absent"],
            ["Belief about lethality", "Thought it would kill", "Knew it was safe"],
            ["After the act", "Regrets surviving", "Sought help at once"],
          ],
        },
        {
          heading: "Indian law and programmes",
          columns: ["Instrument", "Key point"],
          rows: [
            ["MHCA 2017 s115", "Presumed severe stress; no punishment; State must give care"],
            ["BNS 2023", "IPC 309 dropped; s226 for coercive attempts"],
            ["NSPS 2022", "10% fall by 2030; district services"],
            ["Tele-MANAS", "14416, 24-hour, regional languages"],
          ],
        },
      ],
      remember: [
        "**IS PATH WARM**: Ideation, Substance, Purposelessness, Anxiety, Trapped, Hopeless, Withdrawal, Anger, Reckless, Mood.",
        "Asking about suicide **does not plant the idea**.",
        "**No risk score** decides discharge (NICE NG225).",
        "Two anti-suicide drugs: **lithium** and **clozapine**.",
        "**Means restriction** is the best-proven prevention.",
        "Follow up in **48-72 hours**.",
        "**MHCA s115**: attempted suicide is not a crime.",
      ],
    },
  },
};

export default revision;
