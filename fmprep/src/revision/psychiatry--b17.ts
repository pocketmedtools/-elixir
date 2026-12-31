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
};

export default revision;
