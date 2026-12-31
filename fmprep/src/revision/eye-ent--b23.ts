import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// BEGIN eye-ent-vestibular-neuritis-migraine
  "eye-ent-vestibular-neuritis-migraine": {
    checked: "2026-12",
    updated: [
      "Barany Society 2022: new criteria for acute unilateral vestibulopathy (vestibular neuritis)",
      "Barany Society 2021 literature update: adult vestibular migraine criteria unchanged; childhood criteria added",
      "GRACE-3 2023: HINTS by trained clinicians before routine MRI; short steroids are an option in neuritis",
      "APTA 2022: supervised rehabilitation with stated daily exercise times",
      "Cochrane 2023: weak evidence for acute and preventive drugs in vestibular migraine",
    ],
    master: {
      heading: "Vestibular neuritis and vestibular migraine in one table",
      columns: ["Heading", "What to write"],
      rows: [
        [
          "Definitions",
          "Neuritis: one attack over 24 hours, normal hearing. Vestibular migraine: repeated attacks with migraine features.",
        ],
        [
          "Cause",
          "Neuritis: probably herpes simplex type 1 in the nerve. Migraine: abnormal brain processing of motion.",
        ],
        [
          "Mechanism of signs",
          "One side silent; eyes drift to the bad side; nystagmus beats away; patient falls towards it.",
        ],
        [
          "Neuritis criteria",
          "At least 24 hours of vertigo, one-direction nystagmus, one-sided VOR loss, no central or hearing signs.",
        ],
        ["Migraine criteria", "5 episodes, 5 minutes to 72 hours, migraine history, features in 50%."],
        [
          "HINTS",
          "Use only in constant vertigo with nystagmus. Normal impulse, changing nystagmus or skew means stroke.",
        ],
        ["Differential", "Stroke, BPPV, Meniere's disease, TIA, PPPD, postural hypotension."],
        ["Tests", "Glucose, ECG, audiometry. MRI DWI if HINTS is central or unclear. CT misses early stroke."],
        ["Neuritis treatment", "Prochlorperazine or cinnarizine up to 3 days. Prednisolone optional. No antiviral."],
        [
          "Rehabilitation",
          "Gaze exercises 3 times daily, 12 minutes in total; Cawthorne-Cooksey; balance for 6 weeks.",
        ],
        ["Migraine attack", "Dark room, paracetamol or NSAID, antiemetic. Triptan mainly for headache."],
        [
          "Migraine preventers",
          "Propranolol, amitriptyline, topiramate, venlafaxine, short flunarizine. Review at 8-12 weeks.",
        ],
        ["Refer", "Any central sign, cannot stand, new deafness, no better at 1 week, two preventers failed."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Continuous vertigo with nystagmus: is it stroke?",
        steps: [
          {
            label: "Constant vertigo, vomiting, nystagmus",
            detail: "HINTS is valid only now",
            tone: "neutral",
          },
          {
            label: "Any limb, speech, swallow or eye-movement sign?",
            detail: "Yes: stroke pathway at once",
            tone: "warn",
          },
          {
            label: "Can the patient sit and stand?",
            detail: "Cannot stand unaided: suspect cerebellar stroke",
            tone: "decision",
          },
          {
            label: "Head impulse, nystagmus, skew, hearing",
            detail: "Any one central sign means stroke until proved otherwise",
            tone: "decision",
          },
          {
            label: "Central or unclear",
            detail: "MRI DWI with angiography; repeat if early scan is normal",
            tone: "warn",
          },
          {
            label: "All peripheral and hearing normal",
            detail: "Vestibular neuritis: 3-day sedative and early exercises",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Vestibular migraine: treatment steps",
        steps: [
          {
            label: "Diary and triggers",
            detail: "Sleep, meals, water, exercise for 8 weeks",
            tone: "neutral",
          },
          {
            label: "Treat attacks",
            detail: "Paracetamol 1 g or naproxen 500 mg plus metoclopramide 10 mg",
            tone: "neutral",
          },
          {
            label: "First preventer, chosen by other illness",
            detail: "Propranolol 20 mg twice daily or amitriptyline 10 mg at night; raise slowly",
            tone: "decision",
          },
          {
            label: "Judge at 8-12 weeks at target dose",
            detail: "Aim: attacks down by 50%",
            tone: "decision",
          },
          {
            label: "Change to a second preventer",
            detail: "Topiramate, venlafaxine or a short flunarizine course",
            tone: "neutral",
          },
          {
            label: "Two preventers failed: refer",
            detail: "CGRP antibody may be tried by a specialist",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Neuritis or vestibular migraine?",
        columns: ["Feature", "Vestibular neuritis", "Vestibular migraine"],
        rows: [
          ["Attacks", "Single", "Five or more"],
          ["Duration", "Days, more than 24 hours", "5 minutes to 72 hours"],
          ["Hearing", "Normal", "Usually normal"],
          ["Head impulse", "Abnormal on one side", "Usually normal"],
          ["Light and sound sensitivity", "Absent", "Common"],
          ["Main treatment", "Short sedative, then exercises", "Trigger control and preventer"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Vestibular neuritis**: one attack of constant vertigo for more than 24 hours, normal hearing.",
            "New name: **acute unilateral vestibulopathy**.",
            "**Labyrinthitis** is neuritis with hearing loss.",
            "**Vestibular migraine**: repeated vertigo caused by migraine, with or without headache.",
            "About **1% of adults** get vestibular migraine; most are women aged 20-50.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "One balance nerve goes silent, so the brain feels false turning.",
            "Eyes drift to the bad side; **fast phase beats away from it**.",
            "Lost vestibulo-ocular reflex gives the **abnormal head impulse**.",
            "The brain adjusts over weeks if the patient **keeps moving**.",
            "Sedatives and bed rest slow this recovery.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Neuritis criteria: **24 hours or more**, one-direction nystagmus, one-sided reflex loss, no central or hearing signs.",
            "Between 3 and 24 hours it is **\"in evolution\"**: keep looking for stroke.",
            "Migraine criteria: **at least 5 episodes of 5 minutes to 72 hours**.",
            "Add a migraine history, and migraine features in **at least 50%** of attacks.",
            "**Probable** migraine: only the history or only the features are present.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Neuritis: vertigo at rest, vomiting, veering to one side, worst in the first 2 days.",
            "Worse with movement **does not mean BPPV**.",
            "Migraine: vertigo with **light and sound sensitivity**, aura or headache.",
            "Busy scenes and traffic can bring on dizziness in vestibular migraine.",
            "Always ask about **double vision, speech, swallowing, weakness and deafness**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Use **HINTS** only in constant vertigo with nystagmus.",
            "**Normal head impulse** in constant vertigo suggests stroke.",
            "**Direction-changing or vertical nystagmus** is central.",
            "**Skew** on the cover test is central.",
            "New deafness may be **AICA stroke**.",
            "A patient who **cannot stand** needs stroke care.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Both diagnoses are clinical.",
            "Check glucose, standing BP and ECG in older patients.",
            "**CT misses** most early cerebellar strokes.",
            "**MRI DWI** if HINTS is central or unclear; may be normal in the first 48 hours.",
            "Do **audiometry** in repeated vertigo or any hearing symptom.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Neuritis: **prochlorperazine 5-10 mg three times daily for up to 3 days**.",
            "Prednisolone is **optional**; start within 3 days if used.",
            "No antivirals and no long-term cinnarizine or betahistine.",
            "Migraine attack: dark room, **paracetamol 1 g or naproxen 500 mg**, metoclopramide 10 mg.",
            "Triptans help headache more than vertigo.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Gaze exercises** 3 times daily, at least 12 minutes in total.",
            "**Cawthorne-Cooksey**: lying, sitting, standing, then moving.",
            "Start a migraine preventer for about 3 or more disabling attacks a month.",
            "**Propranolol** for hypertension or anxiety; **amitriptyline** for poor sleep; **topiramate** for obesity.",
            "Judge at **8-12 weeks**; continue 6-12 months if it works.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Elderly: half-dose sedative for 1-3 days; watch for falls.",
            "Parkinson disease: **avoid prochlorperazine, metoclopramide, cinnarizine and flunarizine**.",
            "Pregnancy: paracetamol; **no valproate or topiramate**.",
            "Asthma: no propranolol.",
            "Child with repeated vertigo and normal hearing: think of migraine.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Same day: any central sign, new deafness, cannot stand, severe headache.",
            "Review neuritis at 48 hours, 1 week and 4-6 weeks.",
            "Late brief spells mean **BPPV**; daily dizziness for 3 months means **PPPD**.",
            "No driving during vertigo or while on sedatives.",
            "Refer migraine after **two failed preventers**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            [
              "Prochlorperazine",
              "5-10 mg oral three times daily; 12.5 mg deep IM once",
              "Up to 3 days",
              "Dystonia, sedation; avoid in Parkinson disease",
            ],
            ["Cinnarizine", "25 mg oral three times daily", "Up to 3 days", "Parkinsonism with long use"],
            ["Prednisolone (optional)", "1 mg/kg, maximum 60 mg, oral", "5 days, then taper", "High glucose, gastritis"],
            ["Propranolol", "20 mg twice daily, up to 80-160 mg a day", "Trial of 8-12 weeks", "Asthma, heart block"],
            ["Amitriptyline", "10-50 mg oral at night", "Trial of 8-12 weeks", "Dry mouth, retention, glaucoma"],
            [
              "Topiramate",
              "25 mg at night, up to 50 mg twice daily",
              "Trial of 8-12 weeks",
              "Stones, glaucoma; never in pregnancy",
            ],
            [
              "Flunarizine",
              "5-10 mg oral at night",
              "2-3 months, stop within 6 months",
              "Depression, weight gain, parkinsonism",
            ],
          ],
        },
        {
          heading: "HINTS plus",
          columns: ["Sign", "Neuritis", "Stroke"],
          rows: [
            ["Head impulse", "Abnormal on one side", "Normal"],
            ["Nystagmus", "One direction", "Changes direction or vertical"],
            ["Skew", "Absent", "Present"],
            ["Hearing", "Normal", "May be lost (AICA)"],
            ["Standing", "Possible with help", "Often impossible"],
          ],
        },
        {
          heading: "Vertigo by duration",
          columns: ["Condition", "Duration", "Clue"],
          rows: [
            ["BPPV", "Under 1 minute", "Rolling over in bed"],
            ["Vestibular migraine", "5 minutes to 72 hours", "Light and sound sensitivity"],
            ["Meniere's disease", "20 minutes to 12 hours", "Hearing loss, tinnitus, fullness"],
            ["Neuritis", "Days, once", "Abnormal head impulse"],
            ["PPPD", "3 months or more", "Worse upright and in busy places"],
          ],
        },
      ],
      remember: [
        "**INFARCT**: Impulse Normal, Fast phase Alternates, Refixation on Cover Test.",
        "A **normal** head impulse in constant vertigo is **bad news**.",
        "**Beats away, falls towards** the lesion.",
        "**5-5-50**: 5 episodes, from 5 minutes (to 72 hours), 50% with migraine features.",
        "**3 days of sedative, 6 weeks of exercise.**",
        "Normal CT does not exclude cerebellar stroke.",
        "A second \"neuritis\" is probably migraine.",
      ],
    },
  },
// END eye-ent-vestibular-neuritis-migraine
};

export default revision;
