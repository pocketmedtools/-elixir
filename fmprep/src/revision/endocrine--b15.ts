import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "endocrine-thyroid-subclinical": {
    checked: "2026-10",
    updated: [
      "ATA 2026 pregnancy guideline: timing, not anti-TPO, decides treatment of mild subclinical hypothyroidism; repeat the test first.",
      "ATA 2026: no levothyroxine for euthyroid anti-TPO-positive women, including those with infertility or recurrent loss.",
      "RCOG 2025: treat TSH above 10 in pregnancy; milder disease can be considered, with anti-TPO still given weight.",
      "2025 review of thyroid disease in older adults: no treatment below TSH 7; individualise from 7 to 9.9.",
    ],
    master: {
      heading: "Subclinical thyroid disease - whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Persistently abnormal TSH with normal free T4 and T3; a laboratory diagnosis"],
        ["Indian burden", "Subclinical hypothyroidism 8.02% and anti-TPO 21.85% in an eight-city survey"],
        ["Causes of high TSH", "Hashimoto, after radioiodine or surgery, lithium, amiodarone, recovery from illness, obesity, age"],
        ["Causes of low TSH", "Excess levothyroxine, toxic nodules, Graves disease, thyroiditis, first trimester, steroids"],
        ["Mechanism", "Two-fold change in free T4 gives about a 100-fold change in TSH, so TSH moves first"],
        ["Grades", "High TSH: below 10 mild, 10 or more severe. Low TSH: 0.1-0.39 grade 1, below 0.1 grade 2"],
        ["Tests", "Repeat in 2-3 months. High TSH: anti-TPO, lipids. Low TSH: T3, ECG, DXA, antibody, uptake scan"],
        ["Treat high TSH", "TSH 10 or more under 70; 6-month trial under 65 with symptoms; otherwise observe"],
        ["Treat low TSH", "TSH below 0.1 at 65 or over, or with heart disease, osteoporosis, menopause or symptoms"],
        ["Elderly", "TRUST: no benefit; do not treat below 7; start 25 mcg if needed; avoid a low TSH"],
        ["Pregnancy", "TSH above 10 treat; mild and persistent, up to the first trimester, may be considered; later, do not start (ATA 2026)"],
        ["Risks", "High TSH: overt disease 4.3% a year with antibodies, coronary events at 10 or more. Low TSH: AF and hip fracture"],
        ["Follow-up", "High TSH: 6-monthly for 2 years, then yearly. Low TSH: 6-monthly. On levothyroxine: yearly"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Abnormal TSH with a normal free T4",
        caption: "Confirm, find the cause, grade, then decide",
        steps: [
          { label: "One abnormal TSH, normal free T4", detail: "Do not label or treat yet", tone: "neutral" },
          { label: "Review the context", detail: "Pregnancy, recent illness, contrast, levothyroxine, amiodarone, lithium, steroids, biotin", tone: "neutral" },
          { label: "Is it urgent?", detail: "TSH below 0.1 with AF, pregnancy with TSH above 10, or suspected adrenal or pituitary disease: act now", tone: "warn" },
          { label: "Repeat in 2-3 months", detail: "TSH and free T4; add anti-TPO if TSH is high, T3 if TSH is low", tone: "decision" },
          { label: "Grade it", detail: "High: below 10, or 10 or more. Low: 0.1-0.39, or below 0.1", tone: "decision" },
          { label: "Treat or observe", detail: "Use age, symptoms, heart, bone and pregnancy to decide", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Raised TSH: who gets levothyroxine",
        root: "Confirmed subclinical hypothyroidism",
        arms: [
          { label: "TSH 10 or more, under 70", tone: "good", steps: ["Offer levothyroxine", "About 1.5 mcg/kg if young with no heart disease", "TSH at 6-8 weeks"] },
          { label: "TSH below 10, under 65, symptoms", tone: "decision", steps: ["Look for other causes", "Consider a 6-month trial of 25-50 mcg", "Stop if no better"] },
          { label: "Older adult", tone: "neutral", steps: ["Below 7: do not treat", "7-9.9: individualise", "10 or more over 70: consider, start 25 mcg"] },
          { label: "Pregnancy", tone: "warn", steps: ["Above 10: treat", "Mild, first trimester: may be considered", "Mild, later: do not start (ATA 2026)"] },
        ],
      },
      {
        kind: "compare",
        heading: "Subclinical hypothyroidism versus hyperthyroidism",
        columns: ["Feature", "Hypothyroidism (high TSH)", "Hyperthyroidism (low TSH)"],
        rows: [
          ["Commonest cause", "Hashimoto thyroiditis", "Excess levothyroxine; toxic nodules"],
          ["Extra test", "Anti-TPO, lipids", "T3, ECG, DXA, uptake scan"],
          ["Main danger", "Overt disease, coronary events", "AF, hip fracture"],
          ["Treat at", "TSH 10 or more", "TSH below 0.1 with age or risk factors"],
          ["Elderly", "Usually observe", "Usually treat if below 0.1"],
          ["Treatment", "Levothyroxine", "Lower the dose, radioiodine or carbimazole"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Subclinical disease** is a persistently abnormal TSH with normal free T4 and T3.",
            "It is a **laboratory diagnosis**; one abnormal test is not enough.",
            "**India**: raised TSH with normal T4 in 8.02% of adults in eight cities.",
            "**Anti-TPO** was positive in 21.85% of the same Indian adults.",
            "**TSH moves first**: a two-fold T4 change alters TSH about 100-fold.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**High TSH**: Hashimoto thyroiditis, radioiodine, thyroid surgery, lithium and amiodarone.",
            "**High TSH, not disease**: recovery from illness, obesity, old age and assay interference.",
            "**Low TSH**: too much levothyroxine is the commonest cause.",
            "**Low TSH, own thyroid**: toxic nodules in the old, Graves disease in the young.",
            "**Low TSH, not disease**: first trimester, steroids, severe illness and biotin.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Mild high TSH**: above the range but below 10; about 90% of cases.",
            "**Severe high TSH**: 10 or more.",
            "**Low TSH grade 1**: 0.1-0.39.",
            "**Low TSH grade 2**: below 0.1.",
            "Always add **cause** (own thyroid or tablets) and **course** (transient or persistent).",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Most patients feel well** and are found on a health check.",
            "Tiredness and weight gain are **common with a normal TSH too**.",
            "With low TSH, ask about palpitations, tremor, weight loss and fractures.",
            "**Feel the pulse** for atrial fibrillation in every patient with a low TSH.",
            "Feel for **goitre and nodules**, and look for eye signs and a neck scar.",
            "Ask every woman about **pregnancy or plans for pregnancy**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Repeat TSH and free T4 in 2-3 months** before labelling.",
            "**High TSH**: add anti-TPO once, and check lipids.",
            "**Low TSH**: always add T3, or T3 toxicosis will be missed.",
            "**TSH below 0.1**: do ECG and DXA, and find the cause.",
            "**TSH-receptor antibody** points to Graves disease; an uptake scan shows hot nodules.",
            "Do not test during acute illness; repeat **6 weeks after recovery**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**High TSH, 10 or more, under 70**: offer levothyroxine.",
            "**High TSH below 10, under 65, with symptoms**: consider a 6-month trial, then stop if no better.",
            "**High TSH below 10, no symptoms**: observe.",
            "**Dose**: 25-50 mcg a day; 25 mcg in the elderly or heart disease.",
            "Check TSH at **6-8 weeks**; aim for 0.5-2.5; over 70 accept 4-6 (ATA); some quote 1-5.",
            "**BMJ 2019** advises against routine treatment in adults.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Low TSH on levothyroxine**: cut the dose by 12.5-25 mcg.",
            "**TSH below 0.1 at 65 or over**: treat.",
            "**TSH below 0.1, younger**: treat if heart disease, osteoporosis, menopause or symptoms.",
            "**TSH 0.1-0.39**: consider treatment over 65; observe the young.",
            "**Toxic nodules**: radioiodine. **Graves disease**: carbimazole 5-10 mg a day.",
            "**Beta-blocker** for palpitations; carbimazole patients must report fever or sore throat.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: TRUST showed no symptom benefit; do not treat TSH below 7.",
            "**Elderly**: a low TSH is more dangerous than a slightly high one.",
            "**Pregnancy, TSH above 10**: treat with levothyroxine.",
            "**Pregnancy, mild and persistent**: may be considered before conception or in the first trimester.",
            "**After the first trimester**: do not start levothyroxine for mild disease (ATA 2026).",
            "**Normal TSH with anti-TPO**: no levothyroxine; check TSH 3-6 monthly before conception.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**High TSH with antibodies** becomes overt disease in 4.3% a year.",
            "**Coronary events** rise when TSH is 10 or more.",
            "**Low TSH** raises atrial fibrillation risk (hazard ratio 1.68) and hip fracture.",
            "**Admit** for low TSH with fast AF, heart failure, fever or agitation.",
            "**Check cortisol before levothyroxine** if there is hypotension, weight loss or low sodium.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Untreated high TSH**: every 6 months for 2 years, then yearly.",
            "**Untreated low TSH**: every 6 months.",
            "**Refer** for TSH below 0.1, nodules, Graves disease, children or odd results.",
            "**Do not screen healthy adults**; test those with a reason.",
            "**ATA 2026** dropped anti-TPO from the pregnancy decision; RCOG 2025 still gives it weight.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in subclinical thyroid disease",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Levothyroxine", "25-50 mcg oral daily on an empty stomach", "TSH at 6-8 weeks; stop if a trial fails", "AF and bone loss if excessive"],
            ["Levothyroxine, elderly or heart disease", "25 mcg oral daily; raise by 12.5-25 mcg", "Every 4-6 weeks", "Angina, arrhythmia"],
            ["Levothyroxine, pregnancy", "25-50 mcg oral if mild; about 1.6 mcg/kg if TSH is above 10", "TSH every 4 weeks to mid-pregnancy", "Keep iron and calcium 4 hours apart"],
            ["Carbimazole", "5-10 mg oral daily", "Recheck at 4-6 weeks", "Agranulocytosis, rash; avoid in the first trimester"],
            ["Propranolol", "10-40 mg oral 3-4 times daily", "Until controlled", "Asthma, heart block"],
            ["Radioiodine", "Single oral activity", "Lifelong thyroid tests", "Not in pregnancy or breastfeeding"],
          ],
        },
        {
          heading: "When to treat",
          columns: ["TSH (mIU/L)", "Under 65", "65 and over"],
          rows: [
            ["10 or more", "Treat", "Treat under 70; individualise over 70"],
            ["Above range to 9.9", "Observe, or trial if symptoms", "Observe; individualise at 7-9.9"],
            ["0.1-0.39", "Observe", "Consider"],
            ["Below 0.1", "Treat if risk factors or symptoms", "Treat"],
          ],
        },
        {
          heading: "TSH patterns not to confuse",
          columns: ["TSH", "Free T4", "Meaning"],
          rows: [
            ["High", "Normal", "Subclinical hypothyroidism"],
            ["High", "Low", "Overt primary hypothyroidism"],
            ["Low", "Normal, T3 normal", "Subclinical hyperthyroidism"],
            ["Low", "Normal, T3 high", "T3 toxicosis (overt)"],
            ["Low or normal", "Low", "Central hypothyroidism or severe illness"],
          ],
        },
      ],
      remember: [
        "**10 and 0.1** are the two treatment numbers.",
        "**Repeat before you treat.**",
        "**Low TSH: always ask for T3.**",
        "**TRUST**: treating mild disease in older adults does not help symptoms.",
        "**High TSH in the old: watch. Low TSH in the old: act.**",
        "**Cortisol before thyroxine** if adrenal failure is possible.",
        "**ATA 2026**: timing, not anti-TPO, decides in pregnancy.",
        "**Levothyroxine is not a slimming drug.**",
      ],
    },
  },
};

export default revision;
