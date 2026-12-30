import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  // BEGIN symptom-approach-cbc-peripheral-smear
"symptom-approach-cbc-peripheral-smear": {
    checked: "2026-12",
    updated: [
      "WHO 2024: anaemia is Hb under 13 g/dL in men, 12 in women, 10.5 in second trimester",
      "Anemia Mukt Bharat Abhiyaan guidelines June 2026: 7x7x7 strategy with Test, Treat, Talk, Track",
      "AABB/ICTMG 2025: restrictive platelet transfusion thresholds",
    ],
    master: {
      heading: "CBC and smear in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Machine count of three cell lines with indices; the smear is the human check"],
        ["Order of reading", "Valid, lines, red cells, absolute white counts, platelets, smear, one-line conclusion"],
        ["Validity", "Hb x 3 = haematocrit within 3; MCHC over 36 or a flag needs a check"],
        ["Anaemia cut-off", "Men under 13, women under 12, pregnancy under 11 (second trimester under 10.5) g/dL"],
        ["MCV", "Under 80 micro, 80-100 normo, over 100 macro"],
        ["RDW", "High in iron and mixed deficiency; near normal in thalassaemia trait"],
        ["Mentzer index", "MCV / RBC: under 13 trait, over 13 iron deficiency"],
        ["Reticulocytes", "RPI under 2 production failure; over 2-3 bleeding or haemolysis"],
        ["White cells", "Absolute = total x % / 100; ANC under 0.5 is severe"],
        ["Smear", "Pencil iron, target thalassaemia, schistocyte TTP, spherocyte haemolysis, blast leukaemia"],
        ["Artefacts", "EDTA clumps, cold agglutinins, lipaemia, nucleated red cells, drip arm"],
        ["Refer now", "Blasts, schistocytes, febrile neutropenia, unexplained pancytopenia"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Read any CBC in seven steps",
        steps: [
          { label: "1. Is the sample valid?", detail: "Rule of three, MCHC, flags, previous CBC", tone: "decision" },
          { label: "2. How many cell lines are abnormal?", detail: "Two or three low: marrow, spleen, B12, infection", tone: "decision" },
          { label: "3. Red cells", detail: "Hb, MCV, RDW, RBC count, reticulocytes" },
          { label: "4. White cells", detail: "Absolute counts only; look for left shift and blasts" },
          { label: "5. Platelets", detail: "Number, size, clump flag" },
          { label: "6. Smear", detail: "Schistocytes or blasts: same-day referral", tone: "warn" },
          { label: "7. One sentence and one action", detail: "Name the pattern and the confirmatory test", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Anaemia by MCV: which test next",
        root: "Low haemoglobin, valid sample",
        arms: [
          { label: "MCV under 80 fL", tone: "decision", steps: ["Ferritin first", "Low: treat iron deficiency and find the loss", "Normal: HPLC for HbA2"] },
          { label: "MCV 80-100 fL", steps: ["Reticulocytes, creatinine, CRP", "High reticulocytes: bleeding or haemolysis tests", "High RDW: look for mixed deficiency"] },
          { label: "MCV over 100 fL", tone: "decision", steps: ["B12, folate, TSH, liver tests", "Alcohol and drug history", "Other lines low and B12 normal: haematology"] },
        ],
      },
      {
        kind: "compare",
        heading: "Iron deficiency versus thalassaemia trait",
        columns: ["Feature", "Iron deficiency", "Thalassaemia trait"],
        rows: [
          ["RBC count", "Low", "High, often over 5 million"],
          ["RDW", "High", "Near normal"],
          ["Mentzer index", "Over 13", "Under 13"],
          ["Smear", "Pencil cells", "Target cells, stippling"],
          ["Confirm with", "Low ferritin", "HbA2 over 3.5%"],
          ["Treatment", "Iron and source control", "No iron unless deficient; test partner"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "A **CBC** counts three cell lines and calculates indices; the **smear** checks the machine.",
          "Anaemia: Hb under **13 g/dL in men and 12 g/dL in women** (WHO 2024).",
          "Pregnancy: under 11 g/dL, but under **10.5 g/dL in the second trimester**.",
          "NFHS-5: **57% of women** and 25% of men aged 15-49 are anaemic.",
          "**Compare with the previous CBC** before judging any number.",
        ] },
        { title: "Pathophysiology", points: [
          "Poor haemoglobin filling causes extra cell divisions, giving **small pale cells**.",
          "Failed DNA synthesis in B12 or folate deficiency gives **macro-ovalocytes**.",
          "Iron supply falls gradually, so cells are unequal and **RDW is high**.",
          "Thalassaemia trait makes all cells equally small, so **RDW stays near normal**.",
          "**Schistocytes** are red cells cut by fibrin or platelet thrombi.",
        ] },
        { title: "Classification that matters", points: [
          "**Low MCV**: iron deficiency, thalassaemia, inflammation, lead, sideroblastic.",
          "**Normal MCV**: early or mixed deficiency, CKD, inflammation, bleeding, haemolysis.",
          "**High MCV**: B12, folate, alcohol, liver, thyroid, drugs, myelodysplasia.",
          "**Mentzer index** is MCV divided by RBC: under 13 trait, over 13 iron deficiency.",
          "**RPI under 2** is production failure; over 2-3 is bleeding or haemolysis.",
        ] },
        { title: "Clinical features", points: [
          "Ask about **bleeding, diet, drugs, family history** and recent transfusion.",
          "**Fever, weight loss, bone pain or bruising** with abnormal counts suggests marrow disease.",
          "Koilonychia suggests iron; smooth tongue and lost vibration sense suggest **B12 deficiency**.",
          "A very low platelet count **without bruising** may be false.",
        ] },
        { title: "Differential diagnosis", points: [
          "**Pencil cells** mean iron deficiency; target cells mean thalassaemia or liver disease.",
          "**Spherocytes** mean immune or hereditary haemolysis; do a Coombs test.",
          "**Bite cells** mean G6PD deficiency.",
          "**Teardrops with nucleated red cells** mean marrow infiltration or fibrosis.",
          "**Rouleaux** with bone pain means look for myeloma.",
          "**Hypersegmented neutrophils** mean B12 or folate deficiency.",
        ] },
        { title: "Investigations", points: [
          "Low MCV: **ferritin first**, then HPLC if ferritin is normal.",
          "High MCV: **B12, folate, TSH, liver tests** and alcohol history.",
          "Normal MCV: **reticulocytes, creatinine, CRP**; add LDH and Coombs if haemolysis likely.",
          "Convert percentages: **absolute count = total count x % / 100**.",
          "Low platelets with a clump flag: **repeat in citrate** and view the smear.",
          "**MCHC over 36** suggests spherocytes, cold agglutinins or lipaemia.",
        ] },
        { title: "Treatment - first line", points: [
          "Treat only what is confirmed; **a CBC alone is not a diagnosis**.",
          "Iron deficiency: **60-65 mg elemental iron** once daily or on alternate days.",
          "B12 deficiency: **1000 micrograms IM**; never folate alone.",
          "Mild isolated change in a well patient: **repeat in 2-4 weeks** with a smear.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "**ANC under 0.5 with fever**: cultures and piperacillin-tazobactam 4.5 g IV within 1 hour.",
          "**Schistocytes with low platelets**: urgent plasma exchange if TTP is likely.",
          "**Blasts**: same-day haematology and coagulation screen.",
          "Transfuse a stable adult at **Hb under 7 g/dL**, or under 8 with heart disease.",
        ] },
        { title: "Referral and follow-up", points: [
          "Recheck Hb **2-4 weeks** after starting iron.",
          "Refer unexplained **two-line cytopenia** or a leucoerythroblastic film.",
          "Lymphocytes persistently over **5 x 10^9/L** need flow cytometry.",
          "Offer **partner testing** when thalassaemia trait is found.",
        ] },
        { title: "Latest updates", points: [
          "**AMB 2026** uses a 7x7x7 strategy and adds Track to test, treat and talk.",
          "**WHO 2024** adjusts haemoglobin for altitude from 1000 m and for smoking.",
          "**AABB/ICTMG 2025**: transfuse platelets under 20 for lumbar puncture, under 50 for major surgery.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs that follow a confirmed CBC diagnosis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ferrous sulphate", "200 mg dried salt oral daily or alternate days", "3 months after Hb normal", "Nausea, constipation, black stools"],
            ["Vitamin B12", "1000 micrograms IM", "Loading over 2 weeks, then maintenance", "Early hypokalaemia"],
            ["Folic acid", "5 mg oral daily", "About 4 months", "Exclude or treat B12 deficiency first"],
            ["Albendazole", "400 mg oral", "Single dose", "Avoid in first trimester"],
            ["Piperacillin-tazobactam", "4.5 g IV 6-hourly", "Until recovery", "Penicillin allergy; CKD dose"],
          ],
        },
        {
          heading: "Smear finding and meaning",
          columns: ["Finding", "Meaning", "Next step"],
          rows: [
            ["Pencil cells", "Iron deficiency", "Ferritin"],
            ["Target cells", "Thalassaemia, liver disease", "HPLC, liver tests"],
            ["Spherocytes", "Haemolysis", "Coombs test"],
            ["Schistocytes", "TTP, HUS, DIC", "Admit"],
            ["Blasts", "Acute leukaemia", "Same-day referral"],
            ["Clumps", "False low platelets", "Citrate sample"],
          ],
        },
        {
          heading: "Artefacts and corrections",
          columns: ["Artefact", "Report pattern", "Correction"],
          rows: [
            ["EDTA clumping", "Low platelets", "Citrate sample"],
            ["Cold agglutinins", "High MCV, MCHC over 36", "Warm to 37 degrees C"],
            ["Nucleated red cells", "False high WBC", "Corrected WBC formula"],
            ["Drip-arm sample", "All lines low", "Redraw other arm"],
            ["Lipaemia", "False high Hb", "Fasting repeat"],
          ],
        },
      ],
      remember: [
        "**TAILS** for microcytosis: Thalassaemia, Anaemia of inflammation, Iron deficiency, Lead, Sideroblastic.",
        "**Under 13 think thalassaemia, over 13 think iron.**",
        "**Percentages mislead; absolute counts decide.**",
        "**MCHC over 36** is spherocytes or artefact, never iron deficiency.",
        "**Schistocytes plus low platelets** is an emergency, even in a patient who looks well.",
        "**Normal MCV with high RDW**: suspect combined iron and B12 deficiency.",
        "**Blood film before steroids** for every isolated low platelet count.",
      ],
    },
  },
  // END symptom-approach-cbc-peripheral-smear
};

export default revision;
