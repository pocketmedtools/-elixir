import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-cutaneous-vasculitis-purpura": {
    checked: "2026-12",
    updated: [
      "KDIGO 2025 IgA vasculitis: no steroids to prevent nephritis; proteinuria of 0.5 g/day or more marks higher risk",
      "IPNA 2025: recommendations for children with IgA vasculitis nephritis",
    ],
    master: {
      heading: "Master revision table - Cutaneous vasculitis and purpura",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Purpura = skin bleeding that **does not blanch**; palpable purpura = small-vessel vasculitis."],
        ["Causes", "**Idiopathic, infection, drugs**, connective tissue disease, cancer; IgA vasculitis in children."],
        ["Pathology", "Immune complexes - complement - neutrophils - **leucocytoclastic vasculitis**."],
        ["Classification", "Palpable or flat; Chapel Hill by vessel size; skin-limited or systemic."],
        ["IgA vasculitis", "**Purpura, joint pain, abdominal pain, nephritis**, with normal platelets."],
        ["Differential", "**Sepsis, dengue, rickettsia, ITP, TTP, endocarditis**, scurvy, abuse."],
        ["First tests", "**CBC and smear, creatinine, urine**, LFT, ESR/CRP; cultures if febrile."],
        ["Biopsy", "**24-48 hour lesion**; histology plus direct immunofluorescence."],
        ["Skin-only treatment", "Remove trigger, rest, compression; prednisolone if severe; **colchicine or dapsone** if chronic."],
        ["IgA vasculitis treatment", "Supportive; **steroids for severe gut pain, not to prevent nephritis**."],
        ["Emergency", "Ill with purpura: **ceftriaxone 2 g IV now**."],
        ["Red flags", "Nephritis, lung bleeding, gut bleeding, foot drop, necrosis, platelets under 20,000/microL."],
        ["Follow-up", "**BP and urine for at least 6 months**, up to 12 months."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to purpura",
        steps: [
          { label: "Press with a glass slide", detail: "Does not blanch: purpura" },
          { label: "Ill, febrile or shocked?", detail: "Ceftriaxone 2 g IV, fluids, transfer", tone: "warn" },
          { label: "CBC and smear", detail: "Low platelets: ITP, dengue, TTP, DIC, leukaemia", tone: "decision" },
          { label: "Normal platelets: feel the lesion", detail: "Flat: steroids, ageing, scurvy, pigmented purpura", tone: "decision" },
          { label: "Palpable: check organs", detail: "BP, urine, creatinine, gut, lung, nerves" },
          { label: "Biopsy adults and unusual rashes", detail: "24-48 hour lesion, histology plus DIF" },
          { label: "Skin only: remove trigger and review", detail: "Repeat urine; refer if beyond 4-6 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Skin-limited vasculitis: treatment steps",
        steps: [
          { label: "Remove trigger, rest, elevate, compress", detail: "Most settle in 3-4 weeks", tone: "good" },
          { label: "Symptom relief", detail: "Paracetamol; cetirizine 10 mg at night" },
          { label: "Painful or ulcerating", detail: "Prednisolone 0.5 mg/kg/day, taper over 3-6 weeks" },
          { label: "Chronic or relapsing", detail: "Colchicine 0.5 mg BD or dapsone 50-100 mg after G6PD" },
          { label: "Resistant", detail: "Specialist: azathioprine, methotrexate, mycophenolate", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "IgA vasculitis: what to do by organ",
        root: "IgA vasculitis confirmed clinically",
        arms: [
          { label: "Skin and joints only", tone: "good", steps: ["Rest, fluids, paracetamol", "No preventive steroids", "BP and urine follow-up"] },
          { label: "Gut or scrotum", tone: "decision", steps: ["Ultrasound and surgical review", "Prednisolone 1-2 mg/kg/day if severe"] },
          { label: "Kidney", tone: "warn", steps: ["Protein-creatinine ratio, creatinine", "ACE inhibitor or ARB", "Nephrology; biopsy"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Purpura** does not blanch on pressure.",
            "**Palpable purpura** usually means small-vessel vasculitis.",
            "**IgA vasculitis (HSP)** is the commonest childhood vasculitis.",
            "It usually affects ages **3-10**, often after a cold.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "About **half** of skin vasculitis has no known cause.",
            "Common triggers are **infection and drugs**, 7-10 days earlier.",
            "Check **hepatitis B and C, HIV and endocarditis**.",
            "Lupus, rheumatoid arthritis and **lymphoma** are other causes.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Immune complexes** settle in small venules.",
            "Neutrophils break up, giving **nuclear dust**.",
            "Inflammation and fluid make the spot **palpable**.",
            "In HSP, **IgA1** settles in skin, gut, joints and kidney.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Lesions come in **crops on the lower legs**.",
            "HSP: **purpura, joint pain, abdominal pain, nephritis**.",
            "Pain may come **before the rash**.",
            "Always check BP, abdomen, scrotum, **nerves and lungs**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Fever and spreading purpura is **sepsis** until excluded.",
            "**ITP**: well patient, flat spots, low platelets.",
            "**TTP or HUS**: low platelets, anaemia and red-cell fragments.",
            "**Scurvy**: bleeding round hairs and swollen gums.",
            "Odd bruises in a child may mean **abuse**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Everyone: **CBC, smear, creatinine and urine**.",
            "Systemic disease: **ANCA, ANA, C3, C4, hepatitis, HIV, cryoglobulins**.",
            "Biopsy a **24-48 hour lesion**, with DIF.",
            "Typical HSP in a child needs **no skin biopsy**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Stop the **trigger**; rest, elevate and compress.",
            "Severe skin disease: **prednisolone 0.5 mg/kg/day**, then taper.",
            "Chronic disease: **colchicine or dapsone**; check G6PD before dapsone.",
            "HSP: **supportive care**; steroids only for severe gut or scrotal disease.",
            "Steroids do **not** prevent nephritis (KDIGO 2025).",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Sepsis with purpura: **ceftriaxone 2 g IV at once**.",
            "Admit for **nephritis, lung or gut bleeding, foot drop or necrosis**.",
            "Severe tummy pain in HSP: **ultrasound for intussusception**.",
            "ANCA disease needs steroids with **rituximab or cyclophosphamide**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Kidney disease** decides the outcome in HSP.",
            "About **97%** of HSP kidney disease shows within 6 months.",
            "HSP **recurs in about one third**.",
            "Adults have **more kidney disease** than children.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "HSP: **BP and urine weekly for a month**, then less often.",
            "Continue for **at least 6 months**, up to 12.",
            "Refer **proteinuria, hypertension or raised creatinine** to nephrology.",
            "Refer skin disease lasting beyond **4-6 weeks**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Prednisolone (skin)", "0.5 mg/kg oral daily", "Taper over 3-6 weeks", "High glucose, infection"],
            ["Prednisolone (HSP gut)", "1-2 mg/kg daily, maximum 60 mg", "1-2 weeks, then taper", "May mask surgical signs"],
            ["Colchicine", "0.5 mg oral twice daily", "Review at 4-8 weeks", "Diarrhoea; caution in CKD"],
            ["Dapsone", "50-100 mg oral daily", "Review at 4-8 weeks", "Haemolysis; test G6PD"],
            ["Ceftriaxone", "2 g IV", "At once in suspected sepsis", "Allergy"],
          ],
        },
        {
          heading: "Palpable versus flat purpura",
          columns: ["Feature", "Palpable", "Flat"],
          rows: [
            ["Cause", "Inflamed vessel", "Platelets, clotting, fragile vessels"],
            ["Examples", "HSP, drug, ANCA, cryoglobulins", "ITP, steroids, ageing, scurvy"],
            ["Platelets", "Usually normal", "Often low"],
            ["Key test", "Urine and biopsy", "CBC and smear"],
          ],
        },
        {
          heading: "Small-vessel vasculitis clues",
          columns: ["Type", "Clue", "Test"],
          rows: [
            ["IgA vasculitis", "Child, buttocks, tummy pain", "Urine, IgA on DIF"],
            ["Cryoglobulinaemia", "Hepatitis C, neuropathy", "Low C4"],
            ["GPA", "Sinus, lung, kidney", "PR3-ANCA"],
            ["Microscopic polyangiitis", "Kidney and lung bleeding", "MPO-ANCA"],
            ["EGPA", "Asthma, eosinophils", "Eosinophil count"],
          ],
        },
      ],
      remember: [
        "**Press, feel, dip**: slide, finger, urine.",
        "HSP = **skin, joints, gut, kidney** with normal platelets.",
        "**The urine decides the outcome**, not the rash.",
        "Biopsy at **24-48 hours**.",
        "**G6PD before dapsone**.",
        "Ill plus purpura: **antibiotic first**, tests later.",
      ],
    },
  },
};

export default revision;
