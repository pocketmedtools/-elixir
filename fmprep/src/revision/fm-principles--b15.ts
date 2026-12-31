import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"fm-principles-diagnostic-test-appraisal": {
    checked: "2026-12",
    updated: [
      "QUADAS-3 (Annals of Internal Medicine, 2026): domains are participants, index test, target condition and analysis",
      "STARD-AI (2025): reporting guideline for accuracy studies of artificial intelligence tests",
    ],
    master: {
      heading: "Diagnostic test appraisal in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Question", "**PIRT**: participants, index test, reference standard, target condition"],
        ["Best design", "Cross-sectional, consecutive patients with diagnostic doubt, all verified"],
        ["Validity", "Right spectrum, sound reference standard for all, blind reading, cut-off fixed in advance"],
        ["Spectrum bias", "Severe cases and healthy controls: sensitivity and specificity both too high"],
        ["Verification bias", "Mainly positives verified: sensitivity too high, specificity too low"],
        ["LR+", "Sensitivity/(1 - specificity); over 10 is a large shift"],
        ["LR-", "(1 - sensitivity)/specificity; under 0.1 is a large shift"],
        ["Post-test probability", "Odds = p/(1 - p); multiply by LR; back to p = odds/(1 + odds)"],
        ["Thresholds", "Below: leave. Between: test. Above: treat"],
        ["Treatment threshold", "Harm/(harm + benefit)"],
        ["Apply", "Available, reproducible, crosses a threshold, acceptable to the patient"],
        ["Tools", "STARD 2015 to report, QUADAS-3 to appraise"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Appraising a diagnostic study",
        steps: [
          { label: "Frame the question", detail: "PIRT; triage, add-on or replacement test" },
          { label: "Right patients?", detail: "Consecutive, with diagnostic doubt; not severe cases against healthy people", tone: "decision" },
          { label: "Reference standard sound and given to all?", detail: "If only positives were verified, suspect verification bias", tone: "decision" },
          { label: "Read blind, cut-off fixed, nobody missing?", tone: "decision" },
          { label: "Extract the 2x2 table", detail: "Sensitivity, specificity, LR+ and LR- with 95% CI" },
          { label: "Apply to my patient", detail: "Pre-test probability x LR, using odds; does it cross a threshold?", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Threshold approach",
        caption: "Example zone for LR+ 8, LR- 0.22 and a 20% treatment threshold: test between 3% and 53%",
        root: "Estimate the probability of disease",
        arms: [
          { label: "Below testing threshold", tone: "neutral", steps: ["No test, no treatment", "Safety-net and review"] },
          { label: "Between the thresholds", tone: "decision", steps: ["Do the test", "Positive: treat", "Negative: withhold and review"] },
          { label: "Above test-treatment threshold", tone: "warn", steps: ["Treat now", "Do not wait for the result", "Refer if serious"] },
        ],
      },
      {
        kind: "compare",
        heading: "Spectrum bias and verification bias",
        columns: ["Point", "Spectrum bias", "Verification bias"],
        rows: [
          ["Problem", "Who enters the study", "Who gets the reference test"],
          ["Sensitivity", "Too high", "Too high"],
          ["Specificity", "Too high", "Too low"],
          ["Clue", "Cases against healthy controls", "Only positives had biopsy or scope"],
          ["Remedy", "Consecutive suspected patients", "Verify all or a random sample"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "A diagnostic study compares an **index test** with a **reference standard**.",
          "Ask: is it **valid**, what are the **results**, will it help **my patient**?",
          "Frame with **PIRT**: participants, index test, reference standard, target condition.",
          "Best design: **consecutive patients** with diagnostic doubt, all given both tests.",
        ] },
        { title: "Validity and bias", points: [
          "**Spectrum bias**: severe cases and healthy controls make both values too high.",
          "**Partial verification bias**: mainly positives verified; sensitivity too high, specificity too low.",
          "**Differential verification**: positives and negatives get different reference standards.",
          "**Incorporation bias**: the index test is part of the reference standard.",
          "**Review bias**: the reader knows the other result; blind both readers.",
          "The **cut-off must be fixed** before the data are seen.",
        ] },
        { title: "2x2 table", points: [
          "Reference standard across the top, index test down the side.",
          "**Sensitivity a/(a+c)**; **specificity d/(b+d)**: read down the columns.",
          "**PPV a/(a+b)**; **NPV d/(c+d)**: read along the rows; they change with prevalence.",
          "Sensitivity and specificity vary with **spectrum**, not with prevalence itself.",
        ] },
        { title: "Likelihood ratios", points: [
          "**LR+ = sensitivity/(1 - specificity)**; **LR- = (1 - sensitivity)/specificity**.",
          "Over 10 or under 0.1 is a **large** shift; near 1 is useless.",
          "Use **multilevel LRs** for ferritin and scores; one cut-off loses information.",
          "Multiply LRs in sequence only when the tests are **independent**.",
        ] },
        { title: "Post-test probability", points: [
          "Odds = p/(1 - p). Multiply by LR. Probability = odds/(1 + odds).",
          "Pre-test 20% with LR+ 8 gives **67%**; with LR- 0.22 it gives **5%**.",
          "**Fagan nomogram**: ruler from pre-test through LR to post-test.",
          "LR 2, 5, 10 add about **15, 30, 45** percentage points.",
        ] },
        { title: "Thresholds", points: [
          "**Testing threshold**: below it, neither test nor treat.",
          "**Test-treatment threshold**: above it, treat without testing.",
          "Treatment threshold = **harm/(harm + benefit)**; a benefit four times the harm gives 20%.",
          "Serious disease with safe treatment has a **low** threshold.",
        ] },
        { title: "OPD examples", points: [
          "**PHQ-9 of 10 or more**: sensitivity 88%, specificity 85%; LR+ about 5.9.",
          "**Centor 0 to 4**: streptococcus in 7, 12, 21, 38 and 57%.",
          "**Exercise ECG** at 10% pre-test: a positive gives only 25%.",
          "**NS1 negative in an outbreak** does not exclude dengue; follow warning signs.",
        ] },
        { title: "Latest updates", points: [
          "**QUADAS-3 (2026)**: participants, index test, target condition, analysis.",
          "It judges **each estimate** against an ideal test accuracy trial.",
          "**STARD-AI (2025)** covers reporting of artificial intelligence tests.",
        ] },
      ],
      tables: [
        { heading: "Likelihood ratio guide", columns: ["LR+", "LR-", "Shift"], rows: [
          ["Over 10", "Under 0.1", "Large"], ["5-10", "0.1-0.2", "Moderate"], ["2-5", "0.2-0.5", "Small"], ["1-2", "0.5-1", "Negligible"],
        ] },
        { heading: "One test (LR+ 8, LR- 0.22), different patients", columns: ["Pre-test", "Positive", "Negative"], rows: [
          ["2%", "14%", "0.5%"], ["10%", "47%", "2%"], ["20%", "67%", "5%"], ["50%", "89%", "18%"], ["90%", "99%", "67%"],
        ] },
        { heading: "Biases", columns: ["Bias", "Effect", "Remedy"], rows: [
          ["Spectrum", "Both too high", "Consecutive suspected patients"],
          ["Partial verification", "Sensitivity high, specificity low", "Verify all"],
          ["Incorporation", "Both too high", "Independent reference standard"],
          ["Review", "Usually too high", "Blinding"],
        ] },
      ],
      remember: [
        "**PIRT** for a test question, PICO for a treatment question.",
        "Multiply **odds**, not probability, by LR.",
        "Work-up bias: **sensitivity up, specificity down**.",
        "**2-5-10 gives 15-30-45**.",
        "Tests help most when you are **half sure**.",
        "**STARD reports, QUADAS appraises**.",
      ],
    },
  },
"fm-principles-thesis-writing-publication": {
    checked: "2026-12",
    updated: [
      "NBEMS notice, 23 October 2026: revised thesis timelines and penalties for the 2025 admission session onwards",
      "NBEMS: Basic Course in Biomedical Research needed before thesis submission from the 2025 batch",
      "ICMJE January 2026: new Section V on artificial intelligence; AI cannot be an author and its use is disclosed",
    ],
    master: {
      heading: "Protocol, thesis and paper in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Question", "**FINER**: feasible, interesting, novel, ethical, relevant"],
        ["Protocol order", "Title, synopsis, introduction, review, aim and objectives, methods, references, annexures"],
        ["NBEMS limits", "Title 120 characters; synopsis 250-300; introduction 300-500; review 800-1000; objectives 200; methods 1200-1600 words; 10-25 references"],
        ["Approval", "Hospital ethics committee before recruitment; NBEMS does not approve the protocol"],
        ["Timeline", "Revised for the 2025 session onwards; read the current notice"],
        ["Literature search", "MeSH plus free text; OR within, AND between concepts; search diary"],
        ["Writing the review", "Matrix, themes, comparison, gap"],
        ["Thesis", "IMRAD; one table per objective; conclusion answers objectives only"],
        ["Vancouver", "Numbered by first citation; Authors. Title. Journal. Year;Vol(Issue):Pages"],
        ["Plagiarism", "Level 0 to 10%; 1 to 40%; 2 to 60%; 3 above 60%"],
        ["Authorship", "Contribute, draft or revise, approve, be accountable: all four"],
        ["Paper", "One message, one journal at a time, right checklist, avoid predatory journals"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From idea to accepted thesis",
        steps: [
          { label: "Question", detail: "FINER; count eligible patients in one month" },
          { label: "Literature search and gap", detail: "MeSH and free text; literature matrix" },
          { label: "Protocol", detail: "Within NBEMS word limits; dummy tables ready" },
          { label: "Ethics approval obtained?", detail: "No recruitment before it", tone: "decision" },
          { label: "Protocol to NBEMS through the hospital", detail: "Check the time limit for your batch", tone: "warn" },
          { label: "Collect and enter data weekly", detail: "Back up; report problems early" },
          { label: "Analyse and write", detail: "Methods, results, discussion, introduction, abstract" },
          { label: "Similarity check, submit, correct if asked", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Is this person an author?",
        steps: [
          { label: "Substantial contribution to design or data?", detail: "If no, acknowledge", tone: "decision" },
          { label: "Drafted or critically revised?", detail: "If no, acknowledge", tone: "decision" },
          { label: "Approved the final version?", tone: "decision" },
          { label: "Accountable for the work?", detail: "An AI tool fails here", tone: "decision" },
          { label: "All four met: author", detail: "Agree the order before writing", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Protocol, thesis and paper",
        columns: ["Point", "Protocol", "Thesis", "Paper"],
        rows: [
          ["Tense", "Future", "Past", "Past"],
          ["Results", "Dummy tables", "Complete", "One message"],
          ["Judge", "Guide and committees", "Assessors", "Peer reviewers"],
          ["Usual fault", "Vague methods", "Objectives and results do not match", "Too long"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Protocol**: the plan, in the future tense, that another doctor could repeat.",
          "**Thesis**: the full account, in the past tense, examined for the degree.",
          "**Paper**: one message for peer review.",
          "Choose the question with **FINER**; feasibility fails most often.",
        ] },
        { title: "Protocol", points: [
          "Order: title, synopsis, introduction, review, objectives, methods, references, annexures.",
          "**Aim** is broad; **objectives** are measurable. Never write 'to study'.",
          "Make the **data form and dummy tables** before starting.",
          "NBEMS title limit is **120 characters**; methods 1200-1600 words; 10-25 references.",
          "**Ethics approval comes before recruitment**; NBEMS does not approve the protocol.",
        ] },
        { title: "NBEMS timing", points: [
          "**New timelines** apply from the 2025 admission session (notice of October 2026).",
          "Older rule: protocol by 180 days and thesis by 26 months for the 3-year course.",
          "A late thesis can cost **eligibility for the final examination**.",
          "2025 batch onwards: complete the **Basic Course in Biomedical Research** first.",
        ] },
        { title: "Review of literature", points: [
          "Combine **MeSH and free text**; OR joins synonyms, AND joins concepts.",
          "Keep a **search diary** and a reference manager.",
          "Make a **literature matrix**, then write by theme and not by author.",
          "End with the **gap** your study fills.",
        ] },
        { title: "Writing the thesis", points: [
          "Write **methods first and the abstract last**.",
          "Results: participant flow, baseline table, then **one table per objective**.",
          "Give the estimate with **95% CI and exact p value**.",
          "Discussion: finding, comparison, explanation, limitations, meaning.",
          "The conclusion **answers only the objectives**.",
        ] },
        { title: "Vancouver style", points: [
          "**Numbered in order of first citation**; reuse the same number.",
          "Authors. Title. Journal. Year;Volume(Issue):Pages.",
          "Harvard and APA use **author and year**, with an alphabetical list.",
        ] },
        { title: "Plagiarism", points: [
          "Using others' words, ideas or data **without credit**.",
          "Changing a few words is **still plagiarism**.",
          "UGC 2018: up to 10% no penalty; above 60% registration is cancelled.",
          "A similarity score is **not a verdict**; a person must read the report.",
        ] },
        { title: "Authorship and publication", points: [
          "ICMJE: contribute, draft or revise, approve, be accountable. **All four**.",
          "**Gift author** did not contribute; **ghost author** did but is not named.",
          "Submit to **one journal at a time**.",
          "Fast acceptance for a fee suggests a **predatory journal**.",
        ] },
        { title: "Latest updates", points: [
          "**ICMJE January 2026** has a new section on artificial intelligence.",
          "AI is **never an author**; disclose its use and check every reference.",
          "**CONSORT 2025** is the current trial checklist.",
        ] },
      ],
      tables: [
        { heading: "NBEMS protocol limits", columns: ["Section", "Limit"], rows: [
          ["Title", "120 characters with spaces"], ["Synopsis", "250-300 words"], ["Introduction", "300-500 words"], ["Review of literature", "800-1000 words"], ["Aim and objectives", "Up to 200 words"], ["Material and methods", "1200-1600 words"], ["References", "10-25, ICMJE style"],
        ] },
        { heading: "UGC 2018 levels for students", columns: ["Level", "Similarity", "Penalty"], rows: [
          ["0", "Up to 10%", "None"], ["1", "Above 10-40%", "Resubmit within 6 months"], ["2", "Above 40-60%", "Debarred for one year"], ["3", "Above 60%", "Registration cancelled"],
        ] },
        { heading: "Reporting checklists", columns: ["Study", "Checklist"], rows: [
          ["Observational", "STROBE"], ["Randomised trial", "CONSORT 2025"], ["Systematic review", "PRISMA 2020"], ["Diagnostic accuracy", "STARD 2015"], ["Qualitative", "COREQ or SRQR"], ["Case report", "CARE"],
        ] },
      ],
      remember: [
        "**FINER** question, **IMRAD** thesis, **ICMJE** authors.",
        "One objective, one table, one paragraph of discussion.",
        "**OR widens, AND narrows** a search.",
        "Methods first, abstract last.",
        "Vancouver by **number**, Harvard by **name**.",
        "Similarity is a number; **plagiarism is a judgement**.",
      ],
    },
  },
};

export default revision;
