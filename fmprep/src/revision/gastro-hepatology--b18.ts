import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gastro-hepatology-hepatitis-a-e": {
    checked: "2026-12",
    updated: [
      "WHO hepatitis E fact sheet June 2026: vaccine licensed in China and other countries and used in outbreak response",
      "WHO SAGE background paper 2024: second HEV vaccine (Zydus) in clinical trials; more research asked for in pregnancy",
      "Kerala 2024-2025 hepatitis A outbreaks show the shift to adult disease",
    ],
    master: {
      heading: "Hepatitis A and E in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Faeco-oral RNA viruses causing acute, usually self-limiting hepatitis"],
        ["Incubation", "HAV 15-50 days (mean 28); HEV 2-8 weeks (mean about 40 days)"],
        ["Who is at risk", "HAV: older adults, liver disease; HEV: pregnancy, cirrhosis, transplant"],
        ["Course", "Prodrome, jaundice, recovery in 4-8 weeks; HAV can relapse or be cholestatic"],
        ["Diagnosis", "IgM anti-HAV, IgM anti-HEV; always HBsAg; HEV RNA if immunosuppressed"],
        ["Severity", "INR and mental state; not ALT"],
        ["Home care", "Normal diet, fluids, rest by tiredness, paracetamol maximum 2 g a day"],
        ["Avoid", "Alcohol, herbal remedies, NSAIDs, steroids, diet bans"],
        ["Admit", "INR 1.5 or more, drowsy, bleeding, vomiting, pregnant, cirrhosis"],
        ["Pregnancy", "HEV third trimester mortality 20-25%; tertiary care; no ribavirin"],
        ["Vaccine", "HAV: 2 inactivated doses or 1 live dose; contacts within 2 weeks"],
        ["Outbreak", "Line list, spot map, find the leak, chlorinate, report on IHIP"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute jaundice: home, ward or liver centre",
        steps: [
          { label: "Acute jaundice, high ALT", detail: "LFT, INR, glucose, HBsAg, IgM anti-HAV and anti-HEV" },
          { label: "Drowsy, confused or flapping tremor?", detail: "With INR 1.5 or more: acute liver failure, transfer today", tone: "warn" },
          { label: "Pregnant or known cirrhosis?", detail: "Admit even if well", tone: "decision" },
          { label: "INR 1.5 or more, vomiting, bleeding?", detail: "Admit; vitamin K 10 mg IV, repeat INR in 12-24 hours", tone: "decision" },
          { label: "Home care", detail: "Normal food, no alcohol, paracetamol maximum 2 g a day", tone: "good" },
          { label: "Review in 3-7 days", detail: "Repeat INR and check mental state" },
        ],
      },
      {
        kind: "flow",
        heading: "Jaundice outbreak steps",
        steps: [
          { label: "Verify the cluster and report", detail: "IDSP-IHIP, same day" },
          { label: "Case definition and line list", detail: "Date of onset, address, water source" },
          { label: "Confirm the virus", detail: "IgM anti-HEV and anti-HAV in a sample of cases" },
          { label: "List pregnant women and cirrhosis patients", detail: "Safe water and early testing", tone: "warn" },
          { label: "Find and repair the source", detail: "Spot map, pipe and sewer check" },
          { label: "Make water safe", detail: "Residual chlorine at least 0.5 mg/L, or boil", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Hepatitis A against hepatitis E",
        columns: ["Feature", "Hepatitis A", "Hepatitis E"],
        rows: [
          ["Usual patient", "Child or young adult", "Adult 15-40"],
          ["Route", "Contact, food, water", "Water"],
          ["Danger group", "Over 50, liver disease", "Pregnancy, cirrhosis"],
          ["Chronic?", "Never", "Only if immunosuppressed"],
          ["Vaccine", "Available privately", "Not in India's programme"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "Both are **faeco-oral RNA viruses** that cause acute hepatitis.",
          "**Hepatitis E** is the leading cause of acute hepatitis in Indian adults.",
          "**Hepatitis A** is shifting to adults, who become sicker than children.",
          "Incubation: **HAV about 28 days, HEV about 40 days**.",
        ] },
        { title: "Pathophysiology", points: [
          "**Immune cells**, not the virus, injure the hepatocytes.",
          "Stool virus **peaks before jaundice** begins.",
          "**Pregnancy hormones and immune change** may explain severe hepatitis E.",
          "**Cirrhosis** leaves little reserve, so mild infection can cause liver failure.",
        ] },
        { title: "Clinical features", points: [
          "Poor appetite, nausea and mild fever, then **dark urine and yellow eyes**.",
          "**Fever usually stops** when jaundice appears; if not, look for another infection.",
          "**Relapsing hepatitis A** occurs in 3-20% and recovers fully.",
          "**Cholestatic form**: itching and jaundice for over 3 months, with good outcome.",
          "Check for **sleep reversal, asterixis and a shrinking liver**.",
        ] },
        { title: "Investigations", points: [
          "**IgM** means acute infection; **IgG** alone means past infection or vaccine.",
          "Always send **HBsAg**.",
          "**INR** is the best simple guide to severity; ALT is not.",
          "INR that **corrects with vitamin K** means cholestasis, not failure.",
          "Use **HEV RNA** in transplant patients.",
        ] },
        { title: "Treatment - first line", points: [
          "**Normal balanced diet**; no ban on oil, turmeric or protein.",
          "**Rest by tiredness**, not strict bed rest.",
          "**Paracetamol maximum 2 g a day**; no NSAIDs, alcohol or herbal medicine.",
          "**No steroids or liver tonics**.",
          "Review in **3-7 days** and teach danger signs.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "Admit for **INR 1.5 or more**, vomiting, bleeding, pregnancy or cirrhosis.",
          "**Encephalopathy plus INR 1.5 or more** is acute liver failure: transfer the same day.",
          "Give dextrose, avoid sedatives, and check **glucose every 2-4 hours**.",
          "Do not give **plasma** only to improve the INR.",
        ] },
        { title: "Special groups", points: [
          "**Hepatitis E in the third trimester** can kill 20-25% of women.",
          "**Ribavirin** is contraindicated in pregnancy.",
          "**Early delivery** has not been shown to save the mother.",
          "**Transplant patients**: lower immunosuppression, then ribavirin for 12 weeks.",
        ] },
        { title: "Referral and follow-up", points: [
          "Repeat LFT at **4-6 weeks** and then monthly until normal.",
          "**Food handlers** stay off work for 7 days after jaundice begins.",
          "Enzymes raised beyond **6 months** need another diagnosis.",
        ] },
        { title: "Prevention", points: [
          "**Hepatitis A vaccine**: two inactivated doses 6-12 months apart, or one live dose.",
          "Vaccinate contacts **within 2 weeks** of exposure.",
          "**Residual chlorine at least 0.5 mg/L** after 30 minutes, or boil water.",
          "Report clusters on **IDSP-IHIP** the same day.",
        ] },
        { title: "Latest updates", points: [
          "**WHO 2026**: hepatitis E vaccine is licensed in China and other countries.",
          "**Kerala 2025**: media counts passed 31,000 hepatitis A infections.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs and vaccines at a glance",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg oral, maximum 2 g/day", "Few days", "Avoid if INR rising"],
            ["Vitamin K", "10 mg slow IV", "Repeat INR at 12-24 hours", "Rare anaphylaxis"],
            ["Cholestyramine", "4 g oral 1-2 times daily", "While itching", "Separate from other drugs"],
            ["Ribavirin", "600-800 mg/day oral", "12 weeks, chronic HEV", "Haemolysis; not in pregnancy"],
            ["Hepatitis A vaccine, inactivated", "IM", "2 doses, 6-12 months apart", "Sore arm"],
            ["Hepatitis A vaccine, live", "0.5 mL SC", "Single dose", "Not in pregnancy or immunosuppression"],
          ],
        },
        {
          heading: "Myth and fact",
          columns: ["Myth", "Fact"],
          rows: [
            ["No oil or turmeric", "Both are safe in usual amounts"],
            ["No protein", "Protein is needed for recovery"],
            ["Bed rest for weeks", "Rest by tiredness"],
            ["Glucose drip cures jaundice", "Needed only if the patient cannot drink"],
            ["Yellow eyes mean infectious", "Infectivity falls about a week after jaundice starts"],
          ],
        },
        {
          heading: "Where to treat",
          columns: ["Place", "Who"],
          rows: [
            ["Home", "Alert, eating, INR under 1.5"],
            ["Ward", "Pregnant, cirrhosis, vomiting, INR 1.5 or more"],
            ["Liver centre", "Any encephalopathy with raised INR"],
          ],
        },
      ],
      remember: [
        "**Vowels from the bowels**: A and E are faeco-oral.",
        "**E for expectant mothers.**",
        "**INR and orientation** decide danger, not ALT.",
        "**Falling ALT with rising INR** is a bad sign.",
        "**Good food is the medicine.**",
        "Encephalopathy plus INR 1.5 or more is **acute liver failure**.",
        "**Always send HBsAg.**",
      ],
    },
  },
};

export default revision;
