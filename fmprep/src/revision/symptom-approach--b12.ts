import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-iron-studies-interpretation": {
    checked: "2026-12",
    updated: [
      "ASH 2026 iron deficiency diagnosis guideline: adult ferritin limit 30 ng/mL or less, not 15.",
      "ASH 2026: use ferritin with TSAT in adults with anaemia of inflammation (under 100 ng/mL or TSAT under 20%).",
    ],
    master: {
      heading: "Iron studies on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Two questions", "Ferritin = stores; TSAT = supply to the marrow"],
        ["TSAT", "Serum iron / TIBC x 100; low under 20%, high over 45%"],
        ["Healthy adult", "Ferritin 30 ng/mL or less = iron deficiency (ASH 2026); WHO keeps 15"],
        ["High-risk adult", "Up to 50 ng/mL may count: heavy periods, symptoms, planned surgery or pregnancy"],
        ["Inflamed adult", "Ferritin under 100 ng/mL or TSAT under 20%"],
        ["Mechanism", "IL-6 raises hepcidin; ferroportin lost; iron locked in macrophages"],
        ["Best separator", "TIBC high in deficiency, low or normal in inflammation"],
        ["Raised ferritin", "Check TSAT, CRP, alcohol, fatty liver, hepatitis, transfusion"],
        ["Overload", "TSAT over 45% twice: HFE test, MRI iron, refer"],
        ["Pitfalls", "Fever, same-day iron tablet, IV iron in the last 4-8 weeks"],
        ["Always", "Find the cause: periods, GI loss, malabsorption; endoscopy in men and after menopause"],
        ["Emergency", "Ferritin in thousands with fever and cytopenia = HLH"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Reading a ferritin report",
        steps: [
          { label: "Ferritin 30 ng/mL or less", detail: "Iron deficiency confirmed; look for the cause", tone: "good" },
          { label: "Ferritin 30-100", detail: "Check CRP and TSAT; under 20% makes deficiency likely", tone: "decision" },
          { label: "Ferritin over 100 with low TSAT", detail: "Anaemia of inflammation; treat the disease" },
          { label: "Ferritin over 200 (women) or 300 (men)", detail: "Repeat fasting with TSAT, CRP, LFT, glucose", tone: "decision" },
          { label: "TSAT over 45% on repeat", detail: "Suspect overload; HFE test and referral", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Acting on the result",
        steps: [
          { label: "Correct the sample problem", detail: "No acute illness, no tablet that day, no recent IV iron" },
          { label: "Treat low stores and find the source", detail: "Elemental iron 60-65 mg daily or alternate days" },
          { label: "Endoscopy where indicated", detail: "Men and postmenopausal women with iron deficiency anaemia", tone: "warn" },
          { label: "Review at 2-4 weeks and 3 months", detail: "Hb first, then ferritin over 50 ng/mL", tone: "good" },
          { label: "Refer", detail: "No response, TSAT over 45%, or ferritin over 1000 ng/mL", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Raised ferritin divided by TSAT",
        root: "Raised ferritin: check fasting TSAT",
        arms: [
          { label: "TSAT low or normal", tone: "neutral", steps: ["Infection or inflammation", "MASLD, alcohol, CKD, cancer", "Treat the cause, repeat in 3-6 months"] },
          { label: "TSAT over 45%", tone: "warn", steps: ["HFE haemochromatosis", "Transfusion or iron-loading anaemia", "Refer; MRI iron"] },
          { label: "Ferritin in thousands, ill", tone: "warn", steps: ["HLH, adult Still, sepsis, liver failure", "Admit the same day"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Ferritin** shows iron stores; **TSAT** shows iron reaching the marrow.", "**Iron deficiency** can exist with a completely normal haemoglobin.", "A **low ferritin** has only one meaning: iron deficiency.", "A **normal ferritin** does not exclude deficiency when CRP is high."] },
        { title: "Causes and risk factors", points: ["Low stores: **heavy periods**, pregnancy, GI bleeding, hookworm, poor intake, coeliac disease.", "High ferritin with normal TSAT: **inflammation, fatty liver, alcohol**, CKD, cancer.", "High ferritin with high TSAT: **haemochromatosis**, transfusions, iron-loading anaemia, excess iron."] },
        { title: "Pathophysiology", points: ["**Hepcidin** destroys ferroportin, the only door for iron to leave cells.", "**IL-6** raises hepcidin, so iron is trapped in macrophages.", "Ferritin is an **acute-phase protein**, so it rises with infection.", "Transferrin is a **negative acute-phase protein**, so TIBC falls in inflammation.", "In haemochromatosis **hepcidin is too low**, and TSAT rises before ferritin."] },
        { title: "Classification that matters", points: ["**Stage 1**: ferritin low, everything else normal.", "**Stage 2**: TIBC up and TSAT under 20%, haemoglobin still normal.", "**Stage 3**: haemoglobin falls, then MCV falls and RDW rises.", "**Absolute** deficiency means empty stores; **functional** means stores are locked."] },
        { title: "Clinical features", points: ["Ask **periods, piles, black stool**, NSAIDs, diet, pregnancy and past iron.", "Look for pallor, koilonychia, angular cheilitis and a **source of loss**.", "Overload clues: **bronze skin**, large liver, diabetes, painful 2nd and 3rd knuckles.", "Many patients with low stores have **no signs** at all."] },
        { title: "Investigations", points: ["Healthy adult or pregnancy: **30 ng/mL or less** is deficient (ASH 2026).", "Heavy periods, symptoms or planned surgery: **50 or less** may count.", "Inflammation: **under 100, or TSAT under 20%**; order both.", "Do not order **serum iron alone**; it changes hour to hour.", "Take a morning sample with **no iron tablet** that day.", "Wait **4-8 weeks after IV iron** before testing ferritin."] },
        { title: "Treatment - first line", points: ["Low ferritin: give iron and **find the cause** at the same visit.", "Treat deficiency without anaemia if **symptomatic, pregnant or bleeding heavily**.", "Anaemia of inflammation: **treat the disease**, not the number.", "Mild high ferritin, normal TSAT: cut alcohol, lose weight, repeat in **3-6 months**."] },
        { title: "Special groups", points: ["**Pregnancy**: TIBC rises normally, so trust ferritin more than TSAT.", "**Heart failure**: under 100, or 100-299 with TSAT under 20%.", "**Elderly**: ferritin of 30-100 may hide deficiency; think of colon cancer.", "**Thalassaemia trait**: give iron only if ferritin is low."] },
        { title: "Complications and red flags", points: ["Fever, low counts, large spleen and ferritin in thousands: **HLH**, admit.", "Iron deficiency with weight loss or bowel change: **urgent cancer pathway**.", "**TSAT over 45%** with ferritin over 1000: risk of liver fibrosis."] },
        { title: "Referral and follow-up", points: ["Haemoglobin at **2-4 weeks**; ferritin 3 months after haemoglobin normalises.", "Aim for ferritin **over 50 ng/mL** before stopping iron.", "**Endoscopy** for men and postmenopausal women with iron deficiency anaemia.", "Test **first-degree relatives** in HFE haemochromatosis."] },
      ],
      tables: [
        {
          heading: "Drugs that follow the report",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ferrous sulphate", "60-65 mg elemental iron oral, daily or alternate days", "3 months after Hb normalises", "Nausea, constipation, black stool"],
            ["Ferric carboxymaltose", "IV, maximum 1000 mg over 15 minutes", "Second dose after 7 days if needed", "Low phosphate; avoid in first trimester"],
            ["Iron sucrose", "200 mg IV per sitting", "To calculated deficit", "Hypotension; avoid in active serious infection"],
            ["Deferasirox film-coated", "14-28 mg/kg oral once daily", "Long term, specialist", "Kidney and liver injury"],
          ],
        },
        {
          heading: "Iron study patterns",
          columns: ["Test", "Iron deficiency", "Inflammation", "Thalassaemia trait", "Overload"],
          rows: [
            ["Serum iron", "Low", "Low", "Normal", "High"],
            ["TIBC", "High", "Low or normal", "Normal", "Low or normal"],
            ["TSAT", "Under 20%", "Low or low-normal", "Normal", "Over 45%"],
            ["Ferritin", "30 or less", "Normal or high", "Normal", "High"],
          ],
        },
        {
          heading: "Ferritin limits to memorise",
          columns: ["Patient", "Deficient if"],
          rows: [
            ["Healthy, menstruating or pregnant adult", "30 ng/mL or less"],
            ["Heavy bleeding or symptoms", "50 ng/mL or less may apply"],
            ["Inflammation", "Under 100 ng/mL or TSAT under 20%"],
            ["Child 9 months to 4 years", "20 ng/mL or less"],
          ],
        },
      ],
      remember: [
        "**30 - 50 - 100**: healthy, high-risk, inflamed.",
        "**Ferritin is the store room, TSAT is the delivery van.**",
        "TIBC goes **up** in deficiency and **down** in inflammation.",
        "**Low MCV is a late sign**; ferritin falls first and recovers last.",
        "**Overload is a TSAT diagnosis**, over 45%.",
        "Ferritin 8 ng/mL needs **no further iron tests**, only a cause.",
      ],
    },
  },
};

export default revision;
