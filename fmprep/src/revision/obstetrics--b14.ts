import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-antenatal-lab-tests": {
    checked: "2026-12",
    updated: [
      "American Thyroid Association 2026: repeat a mildly raised TSH before treating; TPO antibodies no longer decide treatment.",
      "WHO hepatitis B guideline 2024: tenofovir for all HBsAg-positive pregnant women is an option where DNA and HBeAg tests are missing.",
      "NACO September 2024: new national guidelines for elimination of vertical transmission of HIV and syphilis.",
      "WHO November 2025: first global guideline on care of diabetes in pregnancy; GDM cut-offs not changed.",
    ],
    master: {
      heading: "Antenatal tests on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Aim", "Find treatable disease early; every result has a value, a meaning and an action"],
        ["Booking", "Hb, Rh and ICT, HIV, syphilis, HBsAg, TSH, 75 g glucose, urine albumin and culture"],
        ["24-28 weeks", "Hb, repeat 75 g glucose; ICT at 28 weeks if Rh negative"],
        ["Third trimester", "Hb; HIV and syphilis again if at risk; viral loads"],
        ["Hb", "Anaemia under 11 (10.5 in second trimester); mild 10-10.9, moderate 7-9.9, severe under 7"],
        ["Low MCV", "Ferritin, HbA2; 3.5% or more is carrier; test partner"],
        ["Rh negative", "Anti-D 300 microgram at 28 weeks and within 72 hours of birth; ICT 1:16 or more: refer"],
        ["Syphilis", "VDRL is activity, TPHA is exposure; benzathine penicillin 2.4 million units IM"],
        ["HIV", "Three different tests to confirm; tenofovir, lamivudine, dolutegravir at once"],
        ["HBsAg", "DNA, HBeAg, ALT; tenofovir from about 28 weeks; baby vaccine plus HBIG"],
        ["TSH", "Upper limit about 4.0 in first trimester; treat overt, repeat mild"],
        ["Glucose", "DIPSI 75 g, 2-hour 140 mg/dL or more; overt: fasting 126, HbA1c 6.5%"],
        ["Urine", "Culture 100,000 CFU/mL: treat; albumin 1+: check BP and ratio"],
        ["Admit", "Hb under 5, platelets under 100,000 with high BP, ketoacidosis, raised INR"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Low haemoglobin in pregnancy",
        steps: [
          { label: "Hb under 11 g/dL", detail: "Under 10.5 in the second trimester", tone: "decision" },
          { label: "Under 5, or under 7 with symptoms or after 34 weeks", detail: "Admit, cross-match, packed cells", tone: "warn" },
          { label: "Look at the MCV", detail: "Low: ferritin and HbA2. High: B12 and folate" },
          { label: "HbA2 3.5% or more", detail: "Test the partner now", tone: "warn" },
          { label: "Two iron-folic acid tablets daily", detail: "60 mg iron plus 500 microgram folic acid each" },
          { label: "Repeat Hb at 4 weeks", detail: "Rise of about 1 g/dL is a response; if not, IV iron", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Syphilis serology",
        root: "VDRL and TPHA results",
        arms: [
          { label: "Both positive", tone: "warn", steps: ["Syphilis", "Benzathine penicillin today", "Treat partner", "Follow titre"] },
          { label: "VDRL positive, TPHA negative", tone: "decision", steps: ["Biological false positive", "Repeat in 4 weeks", "Think lupus, malaria"] },
          { label: "VDRL negative, TPHA positive", tone: "decision", steps: ["Past, very early or late", "Treat unless cure is proven"] },
          { label: "Both negative", tone: "good", steps: ["No syphilis or window period", "Repeat if at risk"] },
        ],
      },
      {
        kind: "compare",
        heading: "DIPSI versus fasting OGTT",
        columns: ["Point", "DIPSI (India)", "IADPSG / WHO 2013"],
        rows: [
          ["Fasting", "Not needed", "Overnight fast"],
          ["Glucose", "75 g", "75 g"],
          ["Samples", "One, at 2 hours", "Fasting, 1 hour, 2 hours"],
          ["Cut-off", "140 mg/dL", "92, 180, 153 mg/dL; any one"],
          ["Best use", "Public programme, busy OPD", "Hospitals with a laboratory"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "Antenatal tests are done at **booking, 24-28 weeks and near term**.",
          "Record on the **MCP card** and act the same day.",
          "About **52%** of pregnant Indian women are anaemic (NFHS-5).",
          "HIV, syphilis and HBsAg tests are **opt-out**, with confidential results.",
          "**TORCH** is not a routine test.",
        ] },
        { title: "Classification that matters", points: [
          "**Booking**: Hb, blood group with ICT, HIV, syphilis, HBsAg, glucose, TSH, urine.",
          "**24-28 weeks**: Hb and repeat glucose; ICT at 28 weeks if Rh negative.",
          "**Every visit**: BP and urine albumin.",
          "**By risk**: HPLC, malaria, hepatitis C, repeat HIV and syphilis.",
        ] },
        { title: "Pathophysiology", points: [
          "Plasma rises more than red cells, so **Hb falls**.",
          "Filtration rises, so creatinine is normally **0.4-0.8 mg/dL**.",
          "hCG acts on the TSH receptor, so **TSH falls** early.",
          "Placental hormones raise **insulin resistance** after 24 weeks.",
          "Alkaline phosphatase rises from the placenta; **ALT should not rise**.",
        ] },
        { title: "Blood tests: Hb and blood group", points: [
          "Anaemia: **under 11 g/dL**, or 10.5 in the second trimester.",
          "Mild 10-10.9, moderate 7-9.9, **severe under 7**.",
          "Low MCV with **HbA2 3.5% or more** is thalassaemia trait; test the partner.",
          "Rh negative with negative ICT: **anti-D 300 microgram** at 28 weeks and within 72 hours of birth.",
          "ICT **1:16 or more** needs fetal medicine referral.",
        ] },
        { title: "Infection tests", points: [
          "**VDRL** gives a titre and falls with treatment; **TPHA** stays positive.",
          "Both positive: **benzathine penicillin 2.4 million units IM** today; partner too.",
          "HIV needs **three different reactive tests** to confirm.",
          "HBsAg positive: check DNA, HBeAg and ALT; **tenofovir** from about 28 weeks by criteria.",
          "Baby of HBsAg-positive mother: **vaccine and HBIG** at birth.",
        ] },
        { title: "Thyroid and glucose tests", points: [
          "First-trimester TSH limit is about **4.0 mIU/L**.",
          "Overt hypothyroidism: treat at once. Mild rise: **repeat first**.",
          "**DIPSI**: 75 g, fed or fasting, 2-hour **140 mg/dL or more** is GDM.",
          "Fasting **126** or HbA1c **6.5%** means overt diabetes.",
          "Never judge diabetes by **urine sugar**.",
        ] },
        { title: "Treatment - first line", points: [
          "Prevent anaemia: **one iron-folic acid tablet daily for 180 days**; albendazole once.",
          "Treat anaemia: **two tablets daily**, repeat Hb at 4 weeks.",
          "Bacteriuria: nitrofurantoin or cefalexin for 5-7 days, then **repeat culture**.",
          "GDM: diet for 2 weeks, then metformin or insulin.",
        ] },
        { title: "Special groups", points: [
          "**Unbooked in labour**: all rapid tests in the first hour.",
          "**Twins**: extra blood count at 20-24 weeks.",
          "**Bariatric surgery**: no glucose drink; home readings for a week.",
          "**Tribal belts**: add sickle test.",
        ] },
        { title: "Complications and red flags", points: [
          "Hb **under 5**, or under 7 after 34 weeks: admit.",
          "Platelets **under 100,000** with high BP: severe pre-eclampsia or HELLP.",
          "Glucose 200 with ketones: **ketoacidosis**.",
          "High bilirubin or INR: hepatitis E, HELLP or **acute fatty liver**.",
        ] },
        { title: "Latest updates", points: [
          "**ATA 2026**: confirm a mild TSH rise; ignore TPO for the treatment decision.",
          "**WHO 2024**: tenofovir for all HBsAg-positive women if tests are missing.",
          "**NACO 2024**: new HIV and syphilis elimination guidelines.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs that follow a test",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Iron-folic acid", "60 mg plus 500 microgram oral, once or twice daily", "180 days", "Constipation; away from tea and calcium"],
            ["Benzathine penicillin", "2.4 million units IM", "1 dose early; 3 weekly doses late", "Anaphylaxis, Jarisch-Herxheimer"],
            ["Anti-D", "300 microgram IM", "28 weeks and after birth", "Useless if already sensitised"],
            ["Tenofovir (HBV)", "300 mg oral daily", "About 28 weeks to birth", "Creatinine; exclude HIV"],
            ["Levothyroxine", "1.6 microgram/kg oral daily if overt", "TSH every 4 weeks to 20 weeks", "4 hours apart from iron"],
            ["Nitrofurantoin MR", "100 mg oral twice daily", "5-7 days", "Not near term or in G6PD deficiency"],
          ],
        },
        {
          heading: "Cut-offs to remember",
          columns: ["Test", "Cut-off", "Meaning"],
          rows: [
            ["Hb", "Under 11 g/dL", "Anaemia"],
            ["HbA2", "3.5% or more", "Beta-thalassaemia trait"],
            ["Ferritin", "Under 30 ng/mL", "Iron deficiency"],
            ["ICT titre", "1:16 or more", "Fetal risk"],
            ["2-hour glucose (DIPSI)", "140 mg/dL or more", "GDM"],
            ["Urine culture", "100,000 CFU/mL or more", "Bacteriuria"],
            ["Protein-creatinine ratio", "0.3 or more", "Significant proteinuria"],
          ],
        },
        {
          heading: "Pregnancy changes that mislead",
          columns: ["Test", "Normal in pregnancy", "Abnormal"],
          rows: [
            ["Creatinine", "0.4-0.8 mg/dL", "1.0 mg/dL or more"],
            ["White cells", "Up to 15,000/mm3", "Rise with fever or left shift"],
            ["Alkaline phosphatase", "2-4 times higher", "Rise with high ALT"],
            ["TSH, first trimester", "Low", "Low with high free T4 and goitre"],
            ["Fibrinogen", "4-6 g/L", "2 g/L in bleeding"],
          ],
        },
      ],
      remember: [
        "**HUGS-BATH**: Hb, Urine, Glucose, Syphilis, Blood group, Australia antigen, Thyroid, HIV.",
        "**DIPSI**: 75 g, 2 hours, 140.",
        "VDRL is **activity**, TPHA is **exposure**.",
        "**Fourfold fall** means two dilutions, such as 1:32 to 1:8.",
        "One reactive HIV kit is a **screen**, not a diagnosis.",
        "Creatinine of **1.0** is abnormal in pregnancy.",
        "Carrier mother: **test the partner this week**.",
      ],
    },
  },
};

export default revision;
