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
};

export default revision;
