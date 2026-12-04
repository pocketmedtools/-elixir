import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-lymphadenopathy": {
    checked: "2026-10",
    updated: [
      "Lymphoma classification per WHO-HAEM5 (2022) and International Consensus Classification (2022)",
      "Nivolumab-AVD as a preferred first-line regimen for advanced classical Hodgkin lymphoma (NCCN 2025, SWOG S1826)",
      "4-month 2HRZ(E)/2HR regimen for non-severe TB including peripheral node TB in children 3 months to 16 years (WHO 2022)",
      "Universal drug-susceptibility testing with CBNAAT or Truenat on node aspirates (NTEP 2024)",
      "Ni-kshay Poshan Yojana raised to Rs 1000 per month from November 2024 (MoHFW 2024)",
      "Urgent referral thresholds for unexplained lymphadenopathy (NICE NG12 2025)",
    ],
    master: {
      heading: "Lymphadenopathy - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Node over 1 cm (epitrochlear over 0.5 cm, inguinal over 1.5 cm); any supraclavicular node is abnormal; generalised = 2 or more non-contiguous regions"],
        ["Epidemiology", "Malignancy about 1% in primary care, 4% over age 40; node TB is the commonest extrapulmonary TB in India"],
        ["Causes (MIAMI)", "Malignancy, Infection (reactive, TB, EBV, HIV), Autoimmune (SLE, sarcoid), Miscellaneous (Kikuchi, Kawasaki), Iatrogenic (phenytoin, DRESS)"],
        ["Mechanism", "Reactive proliferation, inflammatory infiltration, metastatic infiltration, lymphoma, storage macrophages"],
        ["History", "Duration, pain, B symptoms, TB contact, HIV risk, tobacco, drugs, drainage-area symptoms"],
        ["Examination", "Site (levels I-VI), size in cm, consistency, tenderness, mobility, matting, skin; all node groups; liver and spleen; drainage area"],
        ["Size rule (Harrison)", "Under 1 cm2 reactive; 1-2.25 cm2 observe; over 2.25 cm2 biopsy if no cause"],
        ["Signs", "Virchow node (Troisier sign), Sister Mary Joseph nodule, Irish node, Delphian node; epitrochlear in syphilis"],
        ["First tests", "CBC with smear, ESR, chest X-ray, HIV test, glucose, LDH"],
        ["Tissue", "FNAC with ZN and CBNAAT for TB and carcinoma; excision biopsy for lymphoma; ENT endoscopy before excising a hard neck node"],
        ["OPD treatment", "Treat source, review 2-4 weeks; one antibiotic course; TB 2HRZE + 4HRE; no steroids or empirical ATT"],
        ["IPD", "Stridor, SVC obstruction, deep neck abscess, cytopenias, HLH, tumour lysis risk"],
        ["Refer urgently", "Supraclavicular, over 2 cm, hard or fixed, B symptoms, hepatosplenomegaly, cytopenias, persistent over 4-6 weeks"],
        ["Updates", "WHO-HAEM5 and ICC 2022; nivolumab-AVD; WHO 2022 4-month child TB regimen; Ni-kshay Poshan Rs 1000"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Neck node - OPD work-up",
        steps: [
          { label: "Is it a node?", detail: "Exclude thyroid, thyroglossal or branchial cyst, salivary gland, carotid body tumour", tone: "decision" },
          { label: "Red flag present?", detail: "Supraclavicular, over 2 cm, hard or fixed, B symptoms, hepatosplenomegaly, stridor", tone: "warn" },
          { label: "Small, tender, obvious source", detail: "Treat source, measure in cm, review in 2-4 weeks; one antibiotic course at most" },
          { label: "Persistent over 4-6 weeks: first tests", detail: "CBC with smear, ESR, chest X-ray, HIV, glucose, LDH" },
          { label: "FNAC with ZN stain and CBNAAT", detail: "Caseating granuloma or MTB detected: start NTEP regimen" },
          { label: "Lymphoma suspected or FNAC non-diagnostic", detail: "Excision or core biopsy; hard node in tobacco user: ENT endoscopy first", tone: "warn" },
          { label: "Diagnosis made and treated", detail: "Review monthly; residual nodes after ATT are not failure", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Generalised lymphadenopathy - causes",
        root: "Nodes in 2 or more non-contiguous regions",
        arms: [
          { label: "Infective", steps: ["EBV, CMV", "HIV (acute, PGL)", "TB", "Secondary syphilis", "Kala-azar, brucellosis, toxoplasma"] },
          { label: "Neoplastic", tone: "warn", steps: ["Hodgkin lymphoma", "Non-Hodgkin lymphoma", "CLL", "Acute leukaemia"] },
          { label: "Immunological", steps: ["SLE", "Rheumatoid arthritis", "Sarcoidosis", "Still disease"] },
          { label: "Drugs", steps: ["Phenytoin pseudolymphoma", "Carbamazepine or allopurinol DRESS", "Serum sickness"] },
        ],
      },
      {
        kind: "compare",
        heading: "TB lymphadenitis versus lymphoma versus metastatic carcinoma",
        columns: ["Feature", "TB lymphadenitis", "Lymphoma", "Metastatic carcinoma"],
        rows: [
          ["Age", "Child or young adult", "Young adult (Hodgkin) or older (NHL)", "Usually over 40, tobacco user"],
          ["Node", "Matted, may soften, sinus", "Discrete, rubbery, painless", "Stony hard, fixed"],
          ["Systemic", "Evening fever, weight loss", "B symptoms, pruritus", "Primary-site symptoms"],
          ["Diagnosis", "FNAC plus CBNAAT", "Excision biopsy with IHC", "ENT endoscopy, FNAC"],
          ["Treatment", "2HRZE + 4HRE", "ABVD, nivolumab-AVD, R-CHOP", "Surgery, radiotherapy, chemotherapy"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Lymphadenopathy** is a node over 1 cm; epitrochlear over 0.5 cm and inguinal over 1.5 cm.",
            "Any palpable **supraclavicular node** is abnormal at any size.",
            "**Generalised** means 2 or more non-contiguous regions and suggests systemic disease.",
            "Malignancy risk is about **1%** in primary care, rising to 4% over age 40.",
            "**Node TB** is the commonest extrapulmonary TB in India.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Remember **MIAMI**: malignancy, infection, autoimmune, miscellaneous, iatrogenic.",
            "Commonest is a **reactive node** after throat, dental or scalp infection.",
            "Serious causes: **TB, lymphoma, metastatic carcinoma, HIV**, leukaemia.",
            "Other causes: EBV, toxoplasma, cat-scratch, sarcoid, SLE, **Kikuchi disease**, phenytoin.",
            "Risk rises with **age over 40**, tobacco, B symptoms, size over 2 cm and persistence.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Nodes enlarge by **reactive proliferation**, inflammation, metastasis, lymphoma or storage macrophages.",
            "**Tenderness** means rapid capsule stretch, usually infection.",
            "TB causes **caseation**, matting, cold abscess, collar-stud abscess and sinus.",
            "**Reed-Sternberg cells** release cytokines that cause fever, sweats, pruritus and eosinophilia.",
            "Metastatic nodes follow drainage; **left supraclavicular** drains the abdomen via the thoracic duct.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask duration, pain, growth and **B symptoms**: fever over 38, drenching sweats, weight loss over 10%.",
            "Ask TB contact, HIV risk, **tobacco**, drugs, cat contact and travel.",
            "**Alcohol-induced node pain** and pruritus point to Hodgkin lymphoma.",
            "Measure **size in cm**, consistency, tenderness, mobility, matting and overlying skin.",
            "Examine **all node groups**, liver, spleen and the drainage area including the mouth.",
            "**Hard** suggests carcinoma, **rubbery** lymphoma, **matted** TB, **tender** infection.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Harrison size rule: under 1 cm2 reactive; over **2.25 cm2** biopsy if no cause.",
            "Neck levels: **I** oral cavity, **II** pharynx, **III** larynx, **IV** hypopharynx and thyroid, **V** nasopharynx.",
            "**Jones and Campbell**: discrete, periadenitis, cold abscess, collar-stud abscess, sinus.",
            "**Lugano staging**: I one region, II one side of diaphragm, III both sides, IV extranodal.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "First line: **CBC with smear**, ESR, chest X-ray, HIV test, glucose and LDH.",
            "**FNAC with ZN stain and CBNAAT** is the first tissue test for a persistent cervical node.",
            "**Excision biopsy** is needed for lymphoma; FNAC cannot subtype it.",
            "Hard neck node in a smoker: **ENT endoscopy and FNAC first**, never open excision.",
            "Ultrasound signs of malignancy: **round shape, lost fatty hilum**, necrosis, peripheral flow.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Reactive node: treat the source, measure, and **review in 2-4 weeks**.",
            "Bacterial adenitis: **amoxicillin-clavulanate 625 mg thrice daily** for 7-10 days.",
            "TB node: **2HRZE then 4HRE** daily FDC with pyridoxine, notified on Ni-kshay.",
            "EBV: supportive care; **avoid amoxicillin** and contact sports for 3-4 weeks.",
            "Never give **steroids or empirical ATT** before a diagnosis.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **stridor, SVC obstruction**, deep neck abscess, cytopenias or suspected HLH.",
            "Get **tissue before steroids** in SVC syndrome if the airway allows.",
            "**Paradoxical reaction** on ATT in about 20%: continue ATT, aspirate, repeat CBNAAT.",
            "High-grade lymphoma: prevent **tumour lysis** with fluids and allopurinol or rasburicase.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: nodes up to 1 cm normal; worry if over 2 cm or persisting over 6 weeks.",
            "Toddler with violaceous submandibular node: **NTM adenitis**; excise, do not incise.",
            "**HIV PGL**: nodes 1 cm or more at 2 extra-inguinal sites for 3 months.",
            "**Pregnancy**: FNAC and first-line ATT are safe; avoid streptomycin.",
            "**Elderly**: malignancy leads; biopsy early.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer urgently: **supraclavicular**, over 2 cm, hard, fixed, B symptoms, hepatosplenomegaly, cytopenias.",
            "Persistent unexplained node over **4-6 weeks** needs FNAC or biopsy, not more waiting.",
            "On ATT review monthly; **residual nodes** after treatment are not failure.",
            "**Ni-kshay Poshan Yojana** gives Rs 1000 per month during TB treatment.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in lymphadenopathy",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amoxicillin-clavulanate", "625 mg orally thrice daily", "7-10 days", "Diarrhoea; rash in EBV; penicillin allergy"],
            ["Cephalexin", "500 mg orally four times daily", "7-10 days", "GI upset"],
            ["Clindamycin", "300-450 mg orally thrice daily", "7-10 days", "C difficile diarrhoea"],
            ["Azithromycin", "500 mg day 1, then 250 mg days 2-5", "5 days (cat-scratch)", "QT prolongation"],
            ["HRZE fixed-dose combination", "H 5, R 10, Z 25, E 15 mg/kg orally daily", "2 months HRZE, then 4 months HRE", "Hepatitis, neuropathy (give pyridoxine), optic neuritis, drug interactions"],
          ],
        },
        {
          heading: "Node site and likely primary",
          columns: ["Site", "Drains", "Think of"],
          rows: [
            ["Level I", "Lips, tongue, floor of mouth", "Dental sepsis, oral cancer"],
            ["Levels II-III", "Pharynx, larynx", "EBV, TB, pharyngeal and laryngeal cancer"],
            ["Level V", "Nasopharynx, scalp", "TB, lymphoma, nasopharyngeal cancer"],
            ["Left supraclavicular", "Abdomen", "Gastric cancer (Troisier sign)"],
            ["Right supraclavicular", "Chest", "Lung, oesophageal cancer, TB"],
            ["Epitrochlear", "Hand and forearm", "Secondary syphilis, lymphoma"],
          ],
        },
        {
          heading: "Reactive versus sinister node",
          columns: ["Feature", "Reactive", "Sinister"],
          rows: [
            ["Size", "Under 1 cm", "Over 2 cm"],
            ["Consistency", "Soft, tender", "Hard or rubbery, painless"],
            ["Mobility", "Mobile", "Fixed or matted"],
            ["Duration", "Settles in 2-4 weeks", "Persists over 4-6 weeks"],
            ["Site", "Anterior cervical, inguinal", "Supraclavicular"],
            ["Systemic", "Local infection", "B symptoms, hepatosplenomegaly"],
          ],
        },
      ],
      remember: [
        "**MIAMI** covers every cause of lymphadenopathy.",
        "**Supraclavicular is sinister**: left for abdomen, right for chest.",
        "**FNAC for TB and carcinoma; excision for lymphoma.**",
        "**No steroids, no second antibiotic, no empirical ATT** for an undiagnosed node.",
        "Harrison: over **2.25 cm2** with no cause, biopsy.",
        "**Jones and Campbell** five stages end in a sinus.",
        "**Paradoxical reaction** on ATT: continue treatment, exclude resistance.",
      ],
    },
  },

  "symptom-approach-vitamin-b12-folate-deficiency": {
    checked: "2026-10",
    updated: [
      "Diagnostic cut-offs and treatment pathway per NICE NG239 Vitamin B12 deficiency in over 16s (March 2024)",
      "Total B12 under 180 ng/L deficient, 180-350 ng/L indeterminate, MMA over 0.45 micromol/L confirms (NICE NG239 2024)",
      "Hydroxocobalamin maintenance every 2-3 months without neurology, every 2 months with neurology (NICE NG239 2024)",
      "Periodic B12 measurement in metformin-treated patients (ADA Standards of Care 2026)",
      "Anaemia grading per WHO haemoglobin cut-off guideline (WHO 2024)",
      "ICMR-NIN Dietary Guidelines for Indians (2024) and fortified rice programme extended to December 2028 (MoHFW 2024)",
    ],
    master: {
      heading: "Vitamin B12 and folate deficiency - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "B12 under 200 pg/mL (NICE 2024: under 180 ng/L); folate under 3 ng/mL; MMA over 0.45 micromol/L confirms B12 deficiency"],
        ["Epidemiology", "Very common in India (vegetarian diet); CNNS: B12 deficiency 31% and folate deficiency 37% of adolescents"],
        ["B12 causes", "Diet, pernicious anaemia, gastrectomy, bariatric surgery, ileal disease, sprue, metformin, PPIs, nitrous oxide"],
        ["Folate causes", "Poor diet, overcooking, pregnancy, haemolysis, alcohol, methotrexate, trimethoprim, phenytoin, valproate, coeliac"],
        ["Mechanism", "Methionine synthase (methyl-folate trap, no thymidylate, megaloblasts) and methylmalonyl-CoA mutase (myelin damage, B12 only)"],
        ["Clinical features", "Anaemia, lemon-yellow pallor, glossitis, knuckle pigmentation; neuropathy, subacute combined degeneration, dementia"],
        ["Key sign", "Absent ankle jerks with extensor plantars and positive Romberg"],
        ["Blood", "MCV over 100 fL, macro-ovalocytes, hypersegmented neutrophils, low reticulocytes, very high LDH, pancytopenia"],
        ["Confirm and cause", "Serum B12, MMA, homocysteine, folate; anti-IF and parietal cell antibodies; endoscopy, coeliac serology, ferritin"],
        ["Treat B12", "Hydroxocobalamin 1 mg IM thrice weekly for 2 weeks then every 2-3 months; neurology: alternate days then every 2 months; oral 1000-2000 micrograms"],
        ["Treat folate", "Folic acid 5 mg daily for 4 months after B12 is checked or given; never folic acid alone"],
        ["IPD", "Slow transfusion with furosemide only in failure; watch potassium; reticulocyte peak day 5-7"],
        ["Prevention", "Periconceptional folic acid 400 micrograms (5 mg high risk); Anaemia Mukt Bharat IFA; fortified rice; dairy for vegetarians"],
        ["Updates", "NICE NG239 2024; ADA 2026 metformin B12 checks; WHO 2024 Hb cut-offs; ICMR-NIN 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Macrocytic anaemia or suspected B12 deficiency - work-up",
        steps: [
          { label: "MCV over 100 fL or neurological symptoms", detail: "Neuropathy, ataxia or dementia can occur with a normal CBC", tone: "decision" },
          { label: "Smear, reticulocytes, LDH", detail: "Macro-ovalocytes, hypersegmented neutrophils, high LDH suggest megaloblastic" },
          { label: "Serum B12 and folate before treatment", detail: "B12 under 180-200 deficient; 180-350 ng/L indeterminate" },
          { label: "Indeterminate B12: check MMA", detail: "MMA over 0.45 micromol/L confirms; falsely high in CKD", tone: "decision" },
          { label: "Find the cause", detail: "Diet, metformin, PPI, anti-IF antibody, coeliac serology, endoscopy" },
          { label: "Normal B12 and folate", detail: "Alcohol, liver, thyroid, reticulocytosis, MDS - refer if cytopenias", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "B12 replacement ladder",
        steps: [
          { label: "Diet-related, no neurology", detail: "Oral cyanocobalamin 50-150 micrograms daily plus dairy advice", tone: "good" },
          { label: "Malabsorption or metformin, mild", detail: "Oral 1000-2000 micrograms daily, or IM if adherence doubtful" },
          { label: "Pernicious anaemia, no neurology", detail: "Hydroxocobalamin 1 mg IM thrice weekly for 2 weeks, then every 2-3 months for life" },
          { label: "Neurological involvement", detail: "1 mg IM alternate days until no further improvement, then every 2 months", tone: "warn" },
          { label: "Severe anaemia with failure", detail: "Admit; slow packed cells with furosemide; monitor potassium", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "B12 versus folate deficiency",
        columns: ["Feature", "B12 deficiency", "Folate deficiency"],
        rows: [
          ["Stores", "3-5 years", "About 4 months"],
          ["Absorption", "Terminal ileum with intrinsic factor", "Proximal jejunum"],
          ["Neurology", "Neuropathy, SACD, dementia", "None significant"],
          ["MMA", "Raised", "Normal"],
          ["Homocysteine", "Raised", "Raised"],
          ["Treatment", "Hydroxocobalamin 1 mg IM or oral 1000-2000 micrograms", "Folic acid 5 mg daily for 4 months"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**B12 deficiency**: serum B12 under 200 pg/mL; NICE 2024 uses under 180 ng/L.",
            "**Indeterminate** B12 (180-350 ng/L) needs methylmalonic acid; over 0.45 micromol/L confirms.",
            "**Folate deficiency**: serum folate under 3 ng/mL; red cell folate shows stores.",
            "B12 stores last **3-5 years**; folate stores only about 4 months.",
            "India has very high B12 deficiency from **vegetarian diets**; CNNS found 31% in adolescents.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "B12 diet: **vegetarians, vegans**, infants of deficient vegetarian mothers.",
            "B12 gut: **pernicious anaemia**, gastrectomy, bariatric surgery, ileal resection, sprue, bacterial overgrowth.",
            "B12 drugs: **metformin**, PPIs, H2 blockers; recreational **nitrous oxide**.",
            "Folate: poor diet, overcooking, **pregnancy**, haemolysis, alcohol, coeliac disease.",
            "Antifolate drugs: **methotrexate**, trimethoprim, pyrimethamine, phenytoin, valproate.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "B12 needs acid, **intrinsic factor** and the terminal ileum; 1% is absorbed passively.",
            "**Methionine synthase** needs B12 and folate; failure traps folate and blocks DNA synthesis.",
            "Blocked DNA synthesis gives **megaloblasts** and ineffective erythropoiesis with high LDH.",
            "**Methylmalonyl-CoA mutase** needs B12 only; its failure damages myelin.",
            "**Folic acid alone** fixes the blood but not the nerves in B12 deficiency.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Anaemia symptoms with **lemon-yellow pallor**, glossitis and angular stomatitis.",
            "**Knuckle hyperpigmentation** and premature greying are common in Indian patients.",
            "Tingling feet, unsteadiness in the dark, **loss of vibration sense**, positive Romberg.",
            "**SACD**: absent ankle jerks with extensor plantars.",
            "Memory loss, depression and psychosis; **neurology can occur without anaemia**.",
            "Infants: regression, hypotonia and **tremors** at 4-6 months.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "CBC: **MCV over 100 fL**, macro-ovalocytes, hypersegmented neutrophils, low reticulocytes.",
            "**LDH very high** and indirect bilirubin raised from intramedullary haemolysis.",
            "**MMA raised in B12 only**; homocysteine raised in both deficiencies.",
            "**Anti-IF antibody** is specific but only half sensitive; parietal cell antibody is sensitive.",
            "Draw **B12 and folate before** transfusion or vitamins.",
            "B12 is falsely low in pregnancy and falsely normal with **anti-IF assay interference**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**B12 first or together** with folic acid, never folic acid alone.",
            "No neurology: **hydroxocobalamin 1 mg IM** thrice weekly for 2 weeks, then every 2-3 months.",
            "Neurology: 1 mg IM **alternate days** until no further improvement, then every 2 months.",
            "**Oral 1000-2000 micrograms daily** works, even in many with pernicious anaemia.",
            "Folate deficiency: **folic acid 5 mg daily** for 4 months.",
            "Treat **coexistent iron deficiency**, which often appears during recovery.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for Hb under 7 with **heart failure**, pancytopenia with bleeding, or progressive myelopathy.",
            "Transfuse **one unit slowly** with furosemide, only for decompensation.",
            "**Monitor potassium** for 48-72 hours; hypokalaemia follows new red cell production.",
            "Reticulocytes peak at **day 5-7**; Hb rises about 1 g/dL per week.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: **folic acid 400 micrograms** from 1 month before conception to 12 weeks.",
            "**5 mg folic acid** for previous NTD, antiepileptics, diabetes, obesity, haemoglobinopathy.",
            "**Metformin** users: check B12 periodically, especially after 4 years or with neuropathy.",
            "Elderly: check B12 in **cognitive decline**, falls, neuropathy and depression.",
            "**Bariatric surgery**: lifelong B12 and annual levels.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Check reticulocytes at **7-10 days** and Hb at 8 weeks.",
            "Refer **haematology** for non-response or suspected MDS or leukaemia.",
            "Refer **neurology** for severe or non-improving myelopathy or dementia.",
            "**Lifelong** B12 in pernicious anaemia, gastrectomy and ileal resection.",
            "Pernicious anaemia: consider **endoscopy** for gastric cancer and carcinoid risk.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE NG239 (2024)**: B12 or active B12 first, MMA if indeterminate, anti-IF in all confirmed.",
            "NICE advises **treating before results** when symptoms strongly suggest deficiency.",
            "**ADA 2026**: periodic B12 checks in metformin users.",
            "**Fortified rice** with iron, folic acid and B12 extended to 2028.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for B12 and folate deficiency",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Hydroxocobalamin", "1 mg IM thrice weekly for 2 weeks; alternate days if neurology", "Then every 2-3 months (every 2 months with neurology), lifelong if cause persists", "Injection pain, early hypokalaemia, rare anaphylaxis"],
            ["Cyanocobalamin injection", "1000 micrograms IM daily or alternate days for 1 week, then weekly for 4-8 weeks", "Then monthly for life if cause persists", "As hydroxocobalamin"],
            ["Oral cyanocobalamin", "1000-2000 micrograms daily (50-150 micrograms if dietary)", "Lifelong in malabsorption", "Needs adherence; avoid as sole start in severe neurology"],
            ["Folic acid", "5 mg orally daily", "4 months; long term in haemolysis", "Never alone in undiagnosed megaloblastic anaemia"],
            ["Folic acid (prevention)", "400 micrograms daily; 5 mg if high risk", "1 month before conception to 12 weeks", "Safe"],
          ],
        },
        {
          heading: "Causes of macrocytosis",
          columns: ["Group", "Causes", "Clue"],
          rows: [
            ["Megaloblastic", "B12, folate, methotrexate, hydroxyurea, zidovudine", "Hypersegmented neutrophils, high LDH"],
            ["Alcohol", "Marrow toxicity, folate deficiency", "Raised GGT, MCV under 110 fL"],
            ["Liver and thyroid", "Liver disease, hypothyroidism", "Round macrocytes, abnormal LFT or TSH"],
            ["Reticulocytosis", "Haemolysis, bleeding", "High reticulocyte count"],
            ["Marrow disease", "Myelodysplasia, aplastic anaemia, myeloma", "Cytopenias, dysplasia, elderly"],
          ],
        },
        {
          heading: "Laboratory cut-offs",
          columns: ["Test", "Cut-off", "Meaning"],
          rows: [
            ["Serum B12", "Under 200 pg/mL (NICE under 180 ng/L)", "Deficiency likely"],
            ["Active B12", "Under 25 pmol/L", "Deficiency likely"],
            ["Methylmalonic acid", "Over 0.45 micromol/L", "Confirms B12 deficiency"],
            ["Homocysteine", "Over 15 micromol/L", "B12 or folate deficiency"],
            ["Serum folate", "Under 3 ng/mL", "Folate deficiency"],
            ["Neutrophils", "5% with 5 lobes or any with 6", "Hypersegmentation"],
          ],
        },
      ],
      remember: [
        "**Never folic acid alone** in megaloblastic anaemia.",
        "**MMA up means B12**; homocysteine up means B12 or folate.",
        "**Absent ankle jerks plus extensor plantars**: think B12 first.",
        "**Normal CBC does not exclude** B12 neuropathy.",
        "**Day 5-7** reticulocyte peak; watch potassium early.",
        "**1% passive absorption** lets oral high-dose B12 work.",
        "**Metformin over 4 years**: check B12, keep metformin.",
      ],
    },
  },
};

export default revision;
