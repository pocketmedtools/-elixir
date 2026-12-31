import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"psychiatry-antidepressant-side-effects-stopping": {
    checked: "2026-12",
    updated: [
      "MHRA October 2026: boxed leaflet warning on suicidal thoughts, patient card, and persistent sexual dysfunction (PSSD) named.",
      "Lancet Psychiatry 2025 (76 trials): slow taper plus psychological support close to continued treatment for preventing relapse.",
      "JAMA Psychiatry 2025: average withdrawal symptoms small at 1 week; later low mood suggests relapse.",
      "NICE NG222 2022: staged proportional reduction, smaller steps at low dose.",
    ],
    master: {
      heading: "Stopping and switching antidepressants at a glance",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "New symptoms within days of stopping or cutting a drug taken for about 4-6 weeks or more"],
        ["How common", "31% against 17% after placebo; severe in about 3%"],
        ["Worst drugs", "Paroxetine, venlafaxine; fluoxetine least"],
        ["Symptoms", "FINISH: flu-like, insomnia, nausea, imbalance, sensory, hyperarousal"],
        ["Mechanism", "Down-regulated receptors; hyperbolic dose and transporter occupancy curve"],
        ["Relapse", "Weeks later, mood first; 56% after stopping, 39% on maintenance at 52 weeks"],
        ["When to stop", "Well 6-9 months; 2 years or more after repeated or severe episodes"],
        ["How to taper", "About 50% a month, then 25% or less; symptoms settle before the next cut"],
        ["If symptoms", "Return to last dose, relief in 1-3 days, slower taper; fluoxetine bridge"],
        ["Switching", "Direct, cross-taper, or washout"],
        ["MAOI gap", "2 weeks; 5 weeks after fluoxetine"],
        ["Sexual effects", "Ask; lower dose, switch to bupropion or mirtazapine, or sildenafil"],
        ["Sodium", "SIADH in first month; under 125 or confused, admit; then mirtazapine"],
        ["Follow-up", "1-2 weeks after each cut; 3 and 6 months after the last dose"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "New symptoms after stopping or changing an antidepressant",
        steps: [
          { label: "Ask suicide question; check pulse, temperature, clonus", detail: "Any danger sign: same-day hospital care", tone: "warn" },
          { label: "Clonus, fever or agitation?", detail: "Serotonin syndrome: stop all serotonergic drugs, admit", tone: "warn" },
          { label: "Confused or drowsy?", detail: "Check sodium; admit if below 125 mmol/L or symptomatic", tone: "decision" },
          { label: "Onset within days, dizzy, brain zaps?", detail: "Discontinuation: hold, or return to last dose", tone: "decision" },
          { label: "Onset after weeks, low mood returning?", detail: "Relapse: repeat PHQ-9, restart full dose, add therapy", tone: "decision" },
          { label: "Review in 1-2 weeks", detail: "Relief in 1-3 days after restarting confirms withdrawal", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Tapering ladder",
        caption: "Move down only when symptoms have settled",
        steps: [
          { label: "Ready?", detail: "Well 6-9 months or longer, stable life, baseline PHQ-9" },
          { label: "Plan and support", detail: "Written dates, family contact, CBT or counselling" },
          { label: "Cut to about 50% of the dose", detail: "Hold about 4 weeks" },
          { label: "Cut 50% again to the smallest tablet", detail: "For example sertraline 25 mg" },
          { label: "Smaller cuts near the end", detail: "25%, 10% or 5%, with liquid or halved tablets", tone: "warn" },
          { label: "Stop and follow up", detail: "Review at 3 and 6 months", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing the switching method",
        root: "Which two drugs?",
        arms: [
          { label: "Direct switch", tone: "good", steps: ["SSRI to another SSRI or SNRI", "Next day at usual dose"] },
          { label: "Cross-taper", tone: "neutral", steps: ["SSRI or SNRI to mirtazapine", "1-4 weeks overlap", "TCA: very low dose, ECG"] },
          { label: "Gap", tone: "decision", steps: ["From fluoxetine: 4-7 days", "To clomipramine: stop first drug, no overlap"] },
          { label: "Washout for MAOI", tone: "warn", steps: ["2 weeks after most drugs", "3 weeks after clomipramine or imipramine", "5 weeks after fluoxetine"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Discontinuation symptoms** start within days of stopping, missing or cutting an antidepressant.",
            "They affect **31%**, against 17% after placebo; about **3%** are severe.",
            "This is **not addiction**: there is no craving or dose escalation.",
            "**Relapse** by 52 weeks was 56% after stopping and 39% on maintenance (ANTLER 2021).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Short half-life drugs are worst: **paroxetine and venlafaxine**.",
            "**Fluoxetine** is easiest to stop because it clears slowly.",
            "Long use, high dose and sudden stopping raise the risk.",
            "Think of missed drugs after **surgery, vomiting, travel or admission**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Serotonin receptors have **down-regulated**; they recover over weeks after the drug leaves in days.",
            "Dose and transporter block follow a **hyperbolic curve**.",
            "The last few milligrams cause the biggest fall, so **final steps must be smallest**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**FINISH**: flu-like, insomnia, nausea, imbalance, sensory shocks, hyperarousal.",
            "Onset is usually **2-4 days** after the last dose.",
            "Examination is usually normal; **clonus means serotonin toxicity**, not withdrawal.",
            "Always ask about **suicidal thoughts** and signs of mania.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Relapse** comes weeks later with low mood, guilt and loss of interest.",
            "**Serotonin syndrome** follows an added or raised drug within 24 hours.",
            "**Low sodium** gives lethargy and confusion while on the drug.",
            "Also consider benzodiazepine withdrawal, labyrinthitis, influenza and hypoglycaemia.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Taper when well for **6-9 months**, or 2 years after repeated episodes.",
            "Cut by a **proportion of the last dose**, such as 50% a month.",
            "Use **25%, 10% or 5%** steps near the end.",
            "Make the next cut only when symptoms have **settled or are tolerable**.",
            "**Slow taper plus psychological support** best prevents relapse after stopping.",
            "If symptoms trouble the patient, **return to the last dose**, then go slower.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Difficult taper: change to **fluoxetine 20 mg**, settle, then stop.",
            "SSRI to SSRI is a **direct switch**; SSRI to mirtazapine is a **cross-taper**.",
            "Leave **4-7 days after fluoxetine** before another antidepressant.",
            "MAOI gap: **2 weeks**, or **5 weeks after fluoxetine**.",
            "Do not overlap **clomipramine** with an SSRI or SNRI.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Sexual effects**: ask, wait, lower the dose, then change to bupropion or mirtazapine.",
            "**Sildenafil 50 mg** helps erection; never give it with nitrates.",
            "**Over 65**: check sodium at 2-4 weeks, and earlier if unwell.",
            "After hyponatraemia choose **mirtazapine** and recheck sodium at 1-2 weeks.",
            "**Pregnancy**: do not stop suddenly; review within the week.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review **1-2 weeks after each cut**, then at 3 and 6 months.",
            "Admit for suicidal intent, serotonin syndrome, or sodium **below 125 mmol/L**.",
            "Refer after **two failed tapers**, or with bipolar disorder or psychosis.",
            "Write down the patient's **relapse signature** and share it with family.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**2025**: 76 trials favour slow tapering with psychological support.",
            "**October 2026**: MHRA adds a boxed warning, patient card and the term PSSD.",
            "Evidence in **long-term users** is still thin, so follow the patient's symptoms.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table: tapering",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline", "50-200 mg oral daily", "Halve monthly to 25, then 12.5 mg", "Loose stools, low sodium"],
            ["Escitalopram", "10-20 mg oral daily", "20, 10, 5, 2.5 mg", "QT prolongation"],
            ["Fluoxetine", "20-60 mg oral daily", "Down to 20 mg, then stop", "5 weeks before MAOI"],
            ["Paroxetine", "20-50 mg oral daily", "Several months, tiny last steps", "Worst SSRI for withdrawal"],
            ["Venlafaxine XR", "75-225 mg oral daily", "150, 75, 37.5 mg, then bridge", "Blood pressure; do not crush"],
            ["Mirtazapine", "15-45 mg oral at night", "15 mg steps, then 7.5 mg", "Rebound insomnia"],
          ],
        },
        {
          heading: "Withdrawal or relapse",
          columns: ["Feature", "Withdrawal", "Relapse"],
          rows: [
            ["Onset", "2-4 days", "Weeks to months"],
            ["Symptoms", "Dizzy, shocks, nausea, dreams", "Low mood, guilt, no interest"],
            ["After restarting", "Better in 1-3 days", "Better in 2-6 weeks"],
            ["Action", "Last dose, slower taper", "Full dose and therapy"],
          ],
        },
        {
          heading: "Cross-taper table",
          columns: ["From", "To", "Method"],
          rows: [
            ["SSRI", "SSRI or SNRI", "Direct, next day"],
            ["SSRI or SNRI", "Mirtazapine", "Cross-taper 1-4 weeks"],
            ["Fluoxetine", "Other antidepressant", "Wait 4-7 days, start low"],
            ["SSRI", "TCA", "Very low TCA dose, ECG"],
            ["SSRI or SNRI", "Clomipramine", "Stop first, no overlap"],
            ["Most drugs", "MAOI", "2 weeks clear; fluoxetine 5 weeks"],
          ],
        },
      ],
      remember: [
        "**Days and dizzy** is withdrawal; **weeks and weepy** is relapse.",
        "**FINISH** lists the symptoms.",
        "Restarting is both **test and treatment**.",
        "Cut by **proportion**, and slow down at the end.",
        "**Fluoxetine: 5 weeks** before an MAOI.",
        "Confused older patient on an SSRI: **check sodium**.",
        "Never skip doses to help sex; **change the drug**.",
      ],
    },
  },
"psychiatry-suicide-safety-planning": {
    checked: "2026-12",
    updated: [
      "Gazette order S.O. 5234(E), September 2026: paraquat registration cancelled in India (stock may remain).",
      "NCRB ADSI 2024 (released 2026): 1,70,746 suicide deaths, 12.2 per lakh.",
      "SPIRIT trial, Gujarat, 2025: integrated village programme showed no significant effect on its primary outcome.",
      "NICE NG225 2022: no risk scores for prediction; needs assessment and safety plan for all.",
    ],
    master: {
      heading: "Safety planning at a glance",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Written, personal six-step list made together for use in a suicidal crisis"],
        ["Who", "Anyone with suicidal thoughts or self-harm who is safe enough to go home"],
        ["Evidence", "3.03% against 5.29% suicidal behaviour at 6 months; NNT 16 in meta-analysis"],
        ["Step 1", "Warning signs"],
        ["Step 2", "Own coping"],
        ["Step 3", "People and places that distract"],
        ["Step 4", "People to ask for help"],
        ["Step 5", "Professionals: clinic, Tele-MANAS 14416, 112"],
        ["Step 6", "Safer home: means removed today by a named person"],
        ["Pesticides", "Out of the house; a home lock box alone is not enough"],
        ["Follow-up", "Call within 72 hours; weeks 1, 2, 4, 7, 11; then monthly"],
        ["Family", "With consent: watch signs, keep means away, listen without blame"],
        ["Admit", "Intent, psychosis, cannot plan, serious attempt, unsafe home"],
        ["Law", "MHCA 2017 section 115: no punishment; section 89: supported admission"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suicidal thoughts disclosed: what to do today",
        steps: [
          { label: "Private talk, ask directly", detail: "Thoughts, intent, plan, means, supports" },
          { label: "Any poisoning or injury?", detail: "Treat first, even if denied", tone: "warn" },
          { label: "Intent, psychosis or unsafe home?", detail: "Stay with the person; same-day psychiatry or admission", tone: "warn" },
          { label: "Able to make a plan together?", detail: "If not, do not send home", tone: "decision" },
          { label: "Write six steps and remove means", detail: "Named relative, same day" },
          { label: "Treat cause, give 1-2 weeks of drugs", detail: "Depression, alcohol, pain, debt" },
          { label: "Call within 72 hours, visit in 1 week", detail: "Date and name in the notes", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "The six-step safety plan",
        caption: "If in danger, go straight to step 5",
        steps: [
          { label: "1. Warning signs", detail: "Awake at 3 am thinking of the loan" },
          { label: "2. What I can do alone", detail: "Walk, bathe, pray, music, slow breathing" },
          { label: "3. People and places that distract", detail: "Tea shop, temple, cousin's house" },
          { label: "4. People I can ask for help", detail: "Names and numbers; one rung from the clinic", tone: "decision" },
          { label: "5. Professionals", detail: "Clinic, Tele-MANAS 14416, emergency 112", tone: "warn" },
          { label: "6. Safer home", detail: "Pesticides and tablets removed today", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Safety plan or no-suicide contract",
        columns: ["Feature", "Safety plan", "No-suicide contract"],
        rows: [
          ["Content", "What to do in a crisis", "What not to do"],
          ["Made by", "Person and clinician together", "Clinician asks for a promise"],
          ["Means", "Removed as part of the plan", "Not addressed"],
          ["Evidence", "Less suicidal behaviour", "No proven benefit"],
          ["Use", "Everyone at risk going home", "Do not use"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **safety plan** is a one-page, six-step list in the person's own words.",
            "It follows the assessment; it does **not replace** it.",
            "India had **1,70,746 suicide deaths in 2024**, 12.2 per lakh.",
            "Suicidal behaviour fell to **3.03% from 5.29%** with planning plus calls.",
            "Meta-analysis: **NNT 16** for behaviour, but no clear effect on thoughts.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Highest risk is the **first week to three months** after an attempt or discharge.",
            "Look for alcohol, sleeplessness, pain, debt, quarrels, violence and loss.",
            "**Easy access to means** and being alone make a crisis more dangerous.",
            "Write down **reasons for living**: children, faith, friends, work.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "A crisis **rises and falls like a wave**; the plan gets the person past the peak.",
            "Thinking narrows in crisis, so options must be **written when calm**.",
            "**Distance and delay** save lives; most people do not change method.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Hopelessness, agitation or sudden calm** means more than a home plan is needed.",
            "Voices or fixed false beliefs mean **psychosis**: refer the same day.",
            "Drowsy, vomiting or sweating: **assume poisoning** until excluded.",
            "If intoxicated, keep safe and make the plan **when sober**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Six steps: **signs, self, social, support, services, safe home**.",
            "Make each entry **specific**, with names, places and numbers.",
            "In danger, **skip to step 5**: clinic, Tele-MANAS 14416 or 112.",
            "Read it aloud, give a copy, **photograph it** on the phone and set a date.",
            "Never use a **no-suicide contract**.",
            "Treat depression, alcohol use, pain and social stress as well.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Pesticides out of the house** today, taken by a named relative.",
            "A **home lock box alone** did not reduce poisoning in 180 Sri Lankan villages.",
            "Dispense **1-2 weeks** of medicines; a relative holds them; avoid tricyclics.",
            "No alcohol at home for now, and **someone stays** in the first days.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **intent, serious attempt, psychosis**, or inability to make a plan.",
            "Keep **constant observation** while intent is high.",
            "Discharge only with a plan, means removed, limited drugs and a **named appointment**.",
            "**Section 115** of MHCA 2017 protects from punishment; section 89 covers supported admission.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Adolescents**: plan with them, share the safety part with a parent, add school.",
            "**Postpartum**: ask about harm to the baby; same-day specialist advice.",
            "**Farmers**: ask about debt and stored chemicals before the spraying season.",
            "**Violence at home**: choose another ally; women's helpline 181, Childline 1098.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Call within 72 hours**, visit at 1 week.",
            "Contacts at **weeks 1, 2, 4, 7 and 11**, then monthly to 3-6 months.",
            "At each contact: safety today, steps used, **means still away**, next date.",
            "No answer: call again that day, then the relative, then a **home visit**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**September 2026**: India cancelled paraquat registration; old stock may remain.",
            "**Tele-MANAS**: 24 hours, 20 languages, app and video since October 2024.",
            "**NICE 2022**: do not use scores to predict suicide or decide care.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table: medicines in a person at risk",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline", "50 mg oral daily, up to 200 mg", "6-9 months after recovery", "Weekly review under 25 years"],
            ["Escitalopram", "10 mg oral daily, up to 20 mg", "6-9 months after recovery", "QT prolongation, low sodium"],
            ["Fluoxetine (adolescent)", "10 mg, then 20 mg oral daily", "Specialist advice", "Early agitation"],
            ["Lithium", "Oral, dose by level, specialist", "Long term", "Toxic in overdose; relative holds"],
            ["Tricyclics, take-home benzodiazepines", "Avoid", "None", "Overdose danger; loss of restraint"],
          ],
        },
        {
          heading: "Where should this person be tonight?",
          columns: ["Finding", "Home with plan", "Admit"],
          rows: [
            ["Intent", "None now", "Present"],
            ["Mental state", "Calm, takes part", "Psychosis, agitation"],
            ["Home", "Reliable adult, means removed", "Alone, unsafe"],
            ["Attempt", "None or minor with regret", "Serious or concealed"],
          ],
        },
        {
          heading: "Means restriction",
          columns: ["Means", "Action", "Who"],
          rows: [
            ["Pesticides", "Out of house; shared store or dealer", "Relative, today"],
            ["Medicines", "Clear old stock, 1-2 weeks only", "Relative holds"],
            ["Alcohol", "None at home for now", "Family"],
            ["Other named means", "Remove or block access", "Family, before going home"],
          ],
        },
      ],
      remember: [
        "Six S: **Signs, Self, Social, Support, Services, Safe home**.",
        "**A promise is not a plan.**",
        "**Distance beats a lock** for pesticides.",
        "**72 hours** to the first call.",
        "**Tele-MANAS 14416**; emergency 112.",
        "A plan without **means removal** is half a plan.",
        "The marks go for a **name and a date**.",
      ],
    },
  },
"psychiatry-perinatal-psychotropics": {
    checked: "2026-12",
    updated: [
      "MHRA 2024-2025: valproate restricted under 55 years, contraception advice for men, two-specialist rule for new users.",
      "MHRA June 2024: topiramate needs a pregnancy prevention programme.",
      "ACOG 2023: SSRIs first line for perinatal depression and anxiety.",
      "FDA label 2026: zuranolone, no driving for 12 hours after a dose, contraception until 1 week after.",
    ],
    master: {
      heading: "Perinatal psychotropics at a glance",
      columns: ["Heading", "What to write"],
      rows: [
        ["Principle", "Balance harm of illness against harm of drug; one drug, lowest effective dose"],
        ["Background risk", "Major birth defects 2-3% without any drug"],
        ["Depression, anxiety", "Sertraline or escitalopram; do not start paroxetine"],
        ["SSRI risks", "PPHN 3 against 1.2 per 1000; adaptation up to 30%, mostly mild"],
        ["Valproate", "Do not use: defects 11%, developmental disorders 30-40%"],
        ["Lithium", "Heart defects 2.41% against 1.15%; specialist only"],
        ["Lithium checks", "4-weekly, weekly from week 36, stop in labour, level at 12 hours"],
        ["Bipolar, psychosis", "Quetiapine or olanzapine; check weight and glucose"],
        ["Avoid", "Carbamazepine, topiramate, regular benzodiazepines"],
        ["Breastfeeding", "Sertraline, olanzapine, quetiapine yes; clozapine no; lithium usually no"],
        ["Folic acid", "400 micrograms for all; 5 mg with antiepileptics"],
        ["Newborn", "Observe 48 hours; exclude sepsis and low glucose"],
        ["Planning", "Contraception, stable 3-6 months, birth plan by 32 weeks"],
        ["Refer", "Bipolar disorder, past postpartum psychosis, lithium, clozapine, valproate"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Positive pregnancy test on a psychotropic drug",
        steps: [
          { label: "See within days; do not stop suddenly", detail: "Weeks of exposure, illness severity, suicide question" },
          { label: "Is the drug valproate?", detail: "Same-day specialist call; in epilepsy never stop suddenly", tone: "warn" },
          { label: "Lithium, carbamazepine, topiramate or clozapine?", detail: "Urgent specialist review", tone: "decision" },
          { label: "SSRI or antipsychotic, and well?", detail: "Usually continue at the lowest effective dose", tone: "good" },
          { label: "Mild illness, long well, wishes to stop?", detail: "Slow taper with therapy and close review", tone: "decision" },
          { label: "Folic acid, anomaly scan, shared plan", detail: "5 mg with antiepileptics; fetal echo if lithium" },
          { label: "Birth and feeding plan by 32 weeks", detail: "Obstetrician and paediatrician informed", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Lithium from conception to postpartum",
        steps: [
          { label: "Before pregnancy", detail: "Specialist decision; kidney, thyroid, calcium" },
          { label: "First trimester", detail: "Lowest effective dose; heart defects 2.41% against 1.15%", tone: "warn" },
          { label: "Weeks 18-22", detail: "Anomaly scan and fetal echocardiogram" },
          { label: "Up to week 36", detail: "Level every 4 weeks" },
          { label: "From week 36", detail: "Level every week", tone: "decision" },
          { label: "Labour", detail: "Stop, give fluids, level 12 hours after last dose", tone: "warn" },
          { label: "After birth", detail: "Pre-pregnancy dose, early level, no NSAIDs", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Psychotropics sorted by pregnancy advice",
        root: "Which drug is she taking?",
        arms: [
          { label: "Usually continue", tone: "good", steps: ["Sertraline, escitalopram", "Quetiapine, olanzapine", "Lamotrigine with levels"] },
          { label: "Specialist decision", tone: "decision", steps: ["Lithium", "Clozapine", "Two or more drugs"] },
          { label: "Avoid if possible", tone: "warn", steps: ["Carbamazepine, topiramate", "Starting paroxetine", "Regular benzodiazepines"] },
          { label: "Do not use", tone: "warn", steps: ["Valproate for mental illness", "Change before conception"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Perinatal** runs from planning a pregnancy to 1 year after birth.",
            "Major birth defects occur in **2-3%** without any drug.",
            "**Untreated illness harms too**: poor care, preterm birth, poor bonding and suicide.",
            "Organs form by **8-10 weeks**, often before the first visit.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Nearly all psychotropics **cross the placenta**.",
            "**Lithium and lamotrigine levels fall** in pregnancy and rise within days of delivery.",
            "**Olanzapine and clozapine** levels may rise as CYP1A2 slows.",
            "A **relative infant dose under 10%** is usually acceptable in breastfeeding.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Do not use**: valproate.",
            "**Avoid if possible**: carbamazepine, topiramate, regular benzodiazepines, starting paroxetine.",
            "**Specialist**: lithium and clozapine.",
            "**First choices**: sertraline, escitalopram, quetiapine, olanzapine.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Neonatal adaptation**: jittery, irritable, poor feeding in the first 48 hours.",
            "**PPHN**: blue, breathless baby in the first hours; call the NICU.",
            "**Always exclude sepsis and low glucose** first.",
            "Coarse tremor, vomiting and unsteady gait in the mother mean **lithium toxicity**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Pregnancy test** before valproate, carbamazepine, topiramate or lithium.",
            "Lithium level **every 4 weeks**, then **weekly from week 36**.",
            "**Anomaly scan** at 18-20 weeks; fetal echo after lithium.",
            "**Glucose test** at booking and 24-28 weeks on olanzapine or quetiapine.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Mild illness: **therapy, sleep protection and family support** first.",
            "**Continue the drug that works**, except valproate.",
            "New treatment: **sertraline 25-50 mg** daily, raised to 200 mg if needed.",
            "Never stop suddenly; review **within days** of a positive test.",
            "**Folic acid 5 mg** daily with antiepileptic drugs, 400 micrograms for others.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Valproate**: defects 11%, developmental disorders up to 30-40%; no safe dose.",
            "Bipolar disorder: **quetiapine or olanzapine**; lamotrigine prevents depression.",
            "**Lithium**: heart defects 2.41% against 1.15%; stop in labour.",
            "**ECT** is safe for severe depression, catatonia or mania.",
            "Benzodiazepines: **few days only**, and not near delivery.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Breastfeeding**: sertraline, olanzapine and quetiapine are preferred.",
            "**Avoid clozapine**, and usually lithium, while breastfeeding.",
            "**Fluoxetine** builds up in the baby.",
            "**Epilepsy on valproate**: never stop suddenly; urgent neurology review.",
            "**Men on valproate**: contraception during and for 3 months after.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **bipolar disorder, past postpartum psychosis**, lithium, clozapine and valproate users.",
            "Write a **birth plan by 32 weeks** and tell the labour ward.",
            "Observe the newborn for **at least 48 hours**.",
            "Review the mother at **1 and 6 weeks**, and correct raised doses.",
            "Admit for **suicidal intent, psychosis** or thoughts of harming the baby.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**MHRA 2024-2025** tightened valproate rules for everyone under 55.",
            "**Topiramate** joined the pregnancy prevention rules in June 2024.",
            "**Indian valproate labels (2026)** also restrict use in women who could conceive.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline", "25-200 mg oral daily", "6-12 months after recovery", "Newborn adaptation"],
            ["Escitalopram", "5-20 mg oral daily", "6-12 months after recovery", "QT prolongation"],
            ["Quetiapine", "25-50 mg at night, raised to 300 mg or more", "Specialist plan", "Sedation, diabetes"],
            ["Olanzapine", "5-20 mg oral at night", "Specialist plan", "Weight, diabetes"],
            ["Lithium", "Oral, by level", "Specialist plan", "Heart defects, toxicity"],
            ["Valproate", "Do not use", "Change before pregnancy", "11% defects, 30-40% developmental"],
          ],
        },
        {
          heading: "Risk figures",
          columns: ["Exposure", "Outcome", "With drug", "Without"],
          rows: [
            ["Valproate", "Birth defect", "11%", "2-3%"],
            ["Lithium", "Heart defect", "2.41%", "1.15%"],
            ["Late SSRI", "PPHN", "3 per 1000", "1.2 per 1000"],
            ["Late SSRI", "Adaptation", "Up to 30%", "Uncommon"],
          ],
        },
        {
          heading: "Breastfeeding",
          columns: ["Drug", "Advice", "Watch"],
          rows: [
            ["Sertraline", "Preferred", "Feeding"],
            ["Fluoxetine", "Less suitable", "Irritability"],
            ["Olanzapine, quetiapine", "Preferred antipsychotics", "Sleepiness"],
            ["Lamotrigine", "With care", "Rash, apnoea"],
            ["Lithium", "Usually avoid", "Low tone, dehydration"],
            ["Clozapine", "Avoid", "White cells, seizures"],
          ],
        },
      ],
      remember: [
        "**Well mother, well baby.**",
        "**Continue what works, except valproate.**",
        "Lithium **4, 36, 12**: 4-weekly, weekly from 36, level at 12 hours.",
        "Quote **2-3% background risk** first.",
        "Levels **fall in pregnancy, rise after birth**.",
        "**Sertraline** suits both pregnancy and breastfeeding.",
        "Adaptation settles; **PPHN and sepsis do not wait**.",
      ],
    },
  },
};

export default revision;
