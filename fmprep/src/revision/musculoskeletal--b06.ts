import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-dmards-monitoring": {
    checked: "2026-10",
    updated: [
      "BSR csDMARD guideline 2025: risk-stratified monitoring (week 2, monthly to 3-6 months, then 3-monthly); FIB-4 and elastography for methotrexate liver risk",
      "EULAR RA 2025: methotrexate plus short glucocorticoid bridge, taper steroids as fast as feasible, JAK inhibitors only after risk assessment",
      "EMA PRAC 2023: restrict JAK inhibitors in people 65+, smokers, or with cardiovascular or cancer risk",
      "ESE/Endocrine Society 2024: glucocorticoid-induced adrenal insufficiency - taper to physiological dose, morning cortisol cut-offs, sick-day rules",
      "ACR 2022 GIOP: bone protection for prednisolone 2.5 mg or more for 3 months or longer",
      "ACR 2022 vaccination: recombinant zoster vaccine on immunosuppression; hold methotrexate 2 weeks after influenza vaccine",
      "EULAR 2022 infection screening: HBV, HCV, HIV, TB screening; PJP prophylaxis with high-dose steroids",
      "BSR 2022 pregnancy: stop methotrexate 1 month before conception; paternal methotrexate compatible",
    ],
    master: {
      heading: "Master revision table - DMARD and immunosuppressant monitoring",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Pre-treatment screen, scheduled blood and clinical surveillance, and **acting on thresholds** for csDMARDs, immunosuppressants and steroids - under **shared care**."],
        ["Classification", "**csDMARD** (MTX, SSZ, HCQ, LEF), **bDMARD** (TNF, IL-6R, IL-17, abatacept, rituximab), **tsDMARD** (JAK inhibitors); immunosuppressants AZA, MMF, CsA, tacrolimus, CYC."],
        ["Mechanism and toxicity", "MTX antifolate (mucositis, marrow, liver; folate protects); LEF teriflunomide half-life 2 weeks (washout); AZA via TPMT/xanthine oxidase; HCQ binds retinal melanin."],
        ["Baseline screen", "CBC, creatinine/eGFR, ALT/AST, albumin, **HBV/HCV/HIV**, chest X-ray (MTX), FIB-4 if liver risk, **TPMT** (AZA), **G6PD** (SSZ), eye exam (HCQ), pregnancy plan, vaccines."],
        ["Monitoring schedule", "**Week 2, monthly for 3-6 months, then every 3 months** (BSR 2025); extra test 2 weeks after dose rise; SSZ can stop after 12 stable months; HCQ eyes only."],
        ["Action thresholds", "**WBC under 3.5, neutrophils under 1.6, platelets under 140, ALT/AST over 100**, albumin under 35, MCV over 105, creatinine rise over 30% - withhold and discuss."],
        ["Drug specifics", "LEF - BP and weight; HCQ - max **5 mg/kg actual weight**, OCT plus autofluorescence yearly from year 5; AZA - **never with allopurinol**; MTX - **never with co-trimoxazole**."],
        ["Steroids", "BP, glucose, weight, eyes; **2.5 mg for 3 months** - calcium, vitamin D, bisphosphonate if risk; steroid card and sick-day rules; taper then 9 am cortisol."],
        ["Steroid sparing", "MTX in RA, PMR, GCA; AZA or MMF in SLE and vasculitis; tocilizumab in GCA; aim for **5 mg or less** within 3-6 months."],
        ["Emergency", "MTX toxicity: stop, **folinic acid 15 mg 6-hourly**, G-CSF, antibiotics for febrile neutropenia; pneumonitis - steroids, never rechallenge; adrenal crisis - hydrocortisone 100 mg IV."],
        ["Special groups", "Pregnancy-safe: **HCQ, SSZ, AZA**, CsA, tacrolimus; stop MTX 1 month, MMF 6 weeks before; LEF cholestyramine washout; CKD - avoid MTX under eGFR 30."],
        ["Infection", "TB screen and TPT before biologics or high-dose steroids; HBsAg-positive - antiviral prophylaxis; recombinant zoster vaccine; ivermectin for Strongyloides risk."],
        ["Latest updates", "BSR 2025, EULAR RA 2025, EMA JAK 2023, ESE/ES adrenal 2024, ACR GIOP and vaccine 2022, BSR pregnancy 2022."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acting on a monitoring blood result",
        caption: "BSR 2025 framework for methotrexate, leflunomide, sulfasalazine, azathioprine, mycophenolate",
        steps: [
          { label: "Scheduled CBC, creatinine, ALT/AST, albumin", detail: "Week 2, monthly to 3-6 months, then 3-monthly" },
          { label: "Any value past threshold or a falling trend?", detail: "WBC under 3.5, neutrophils under 1.6, platelets under 140, ALT over 100", tone: "decision" },
          { label: "Severe: fever with mucositis, neutrophils under 1.0, platelets under 50", detail: "Stop drug, admit, folinic acid for MTX, antibiotics", tone: "warn" },
          { label: "Moderate: withhold drug and call rheumatologist", detail: "Check alcohol, co-trimoxazole, NSAIDs, infection, B12/folate", tone: "warn" },
          { label: "Repeat bloods in 1-2 weeks", detail: "Restart at lower dose when values recover" },
          { label: "Normal: continue and record in patient booklet", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Glucocorticoid exposure and what it adds",
        steps: [
          { label: "Short course under 3-4 weeks", detail: "Stop without taper; no adrenal testing", tone: "good" },
          { label: "5 mg or more for over 4 weeks", detail: "Steroid card, sick-day rules, planned taper" },
          { label: "2.5 mg or more for 3 months or longer", detail: "Calcium, vitamin D, FRAX; oral bisphosphonate if moderate-high risk" },
          { label: "Taper reaches 4-5 mg prednisolone", detail: "9 am cortisol: over 300 nmol/L recovered; under 150 continue", tone: "decision" },
          { label: "High dose plus another immunosuppressant", detail: "TB screen, HBV, PJP prophylaxis, Strongyloides cover", tone: "warn" },
          { label: "Add steroid-sparing agent early", detail: "MTX, AZA, MMF or tocilizumab to reach 5 mg or less", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Drug-specific monitoring at a glance",
        columns: ["Drug", "Blood tests", "Extra check", "Pregnancy"],
        rows: [
          ["Methotrexate", "Standard BSR schedule", "Cough, alcohol, co-trimoxazole", "Stop 1 month before"],
          ["Leflunomide", "Standard BSR schedule", "BP and weight", "Cholestyramine washout"],
          ["Sulfasalazine", "Standard; stop after 12 stable months", "G6PD, sore throat", "Compatible with folic acid 5 mg"],
          ["Hydroxychloroquine", "None routinely", "OCT and autofluorescence; fields confirm", "Compatible - continue"],
          ["Azathioprine", "Standard BSR schedule", "TPMT/NUDT15, allopurinol", "Compatible"],
          ["Mycophenolate", "Standard BSR schedule", "Contraception", "Stop 6 weeks before"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**DMARDs** slow joint damage; NSAIDs and analgesics only relieve symptoms.",
            "Monitoring means a **baseline screen**, scheduled tests and **acting on thresholds**.",
            "**Shared care**: rheumatologist starts the drug; family physician continues, tests and acts.",
            "**Methotrexate** is the anchor drug and the one most often monitored in primary care.",
            "**Hydroxychloroquine retinopathy** reaches about 20% after 20 years of use.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**csDMARDs**: methotrexate, sulfasalazine, hydroxychloroquine, leflunomide.",
            "**bDMARDs**: TNF, IL-6R, IL-17 inhibitors, abatacept, rituximab; **tsDMARDs**: JAK inhibitors.",
            "**Immunosuppressants**: azathioprine, mycophenolate, ciclosporin, tacrolimus, cyclophosphamide.",
            "**No blood monitoring**: hydroxychloroquine only - but it needs eye screening.",
            "**Steroid bands**: low up to 7.5 mg, medium 7.5-30 mg, high 30-100 mg prednisolone.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Methotrexate depletes folate, so **folic acid** prevents mucositis and liver toxicity.",
            "Methotrexate is **renally excreted**; CKD, NSAIDs and trimethoprim raise its level.",
            "**Teriflunomide** recirculates and persists up to 2 years, hence cholestyramine washout.",
            "Azathioprine is cleared by **TPMT and xanthine oxidase**; blocking either floods the marrow.",
            "Hydroxychloroquine **binds retinal melanin** and accumulates, so dose by actual body weight.",
            "Steroids cause **osteoblast apoptosis**; fracture risk rises within 3-6 months.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Baseline**: CBC, creatinine, ALT/AST, albumin, HBV, HCV, HIV serology.",
            "**Methotrexate**: chest X-ray; FIB-4 and elastography if liver risk factors.",
            "**Azathioprine**: TPMT and NUDT15; **sulfasalazine**: G6PD where common.",
            "**Schedule**: week 2, monthly for 3-6 months, then every 3 months (BSR 2025).",
            "**HCQ eyes**: baseline in year 1, yearly after 5 years with OCT and autofluorescence; fields confirm.",
            "Asian patients show **pericentral** damage, so use a 24-2 or 30-2 field.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Methotrexate **15 mg once weekly**, rising to 20-25 mg, with folic acid 5 mg weekly.",
            "Write the **named weekly day** on the prescription; use only 2.5 mg tablets.",
            "**Never** give co-trimoxazole with methotrexate; never allopurinol with full-dose azathioprine.",
            "Leflunomide: check **BP and weight** at every visit.",
            "Hydroxychloroquine maximum **5 mg/kg actual body weight**; reduce in CKD.",
            "Vaccinate: influenza, pneumococcal, **recombinant zoster**; live vaccines before starting.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Withhold and discuss** if WBC under 3.5, neutrophils under 1.6, platelets under 140, ALT over 100.",
            "Also act on albumin under 35, MCV over 105 or creatinine rise over 30%.",
            "A **falling trend** over three tests needs action even within the normal range.",
            "Withhold DMARDs during **serious infection**; restart after recovery.",
            "Steroids: start a **steroid-sparing agent** early and aim for 5 mg or less.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Methotrexate toxicity: stop drug, **folinic acid 15 mg every 6 hours** until recovery.",
            "Add **G-CSF**, fluids and antibiotics within 1 hour for febrile neutropenia.",
            "Methotrexate pneumonitis: HRCT, exclude infection, prednisolone 1 mg/kg, **never rechallenge**.",
            "Adrenal crisis: **hydrocortisone 100 mg IV or IM**, then 200 mg over 24 hours.",
            "Surgery: continue csDMARDs; hold biologics one interval, **JAK inhibitors 3 days**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy-safe: **HCQ, SSZ, azathioprine**, ciclosporin, tacrolimus, low-dose prednisolone.",
            "Stop methotrexate **1 month** and mycophenolate **6 weeks** before conception.",
            "Leflunomide needs **cholestyramine 8 g three times daily for 11 days**.",
            "CKD: **avoid methotrexate** below eGFR 30; reduce at 30-60.",
            "Diabetes on morning prednisolone: expect **afternoon hyperglycaemia**; use morning NPH insulin.",
            "HBsAg-positive patients need **antiviral prophylaxis** before biologics or high-dose steroids.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Mouth ulcers, sore throat, fever** on methotrexate: same-day CBC.",
            "**New dry cough or breathlessness** on methotrexate: stop and image urgently.",
            "**Daily methotrexate** taken by mistake: admit for folinic acid rescue.",
            "**Vomiting and collapse** on long-term steroids: treat as adrenal crisis.",
            "**Fever on biologics or high-dose steroids**: exclude TB and opportunistic infection.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**BSR 2025**: risk-stratified monitoring; FIB-4 and elastography for methotrexate liver risk.",
            "**EMA 2023**: JAK inhibitors avoided in 65+, smokers, cardiovascular or cancer risk if alternatives exist.",
            "**ESE/ES 2024**: taper to 4-5 mg, then morning cortisol; over 300 nmol/L means recovery.",
            "**ACR 2022**: bone protection at 2.5 mg for 3 months; zoster vaccine on immunosuppression.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Methotrexate", "15-25 mg orally or SC once weekly; folic acid 5 mg weekly", "Long-term; effect by 3-6 months", "Mucositis, cytopenias, hepatitis, pneumonitis; avoid co-trimoxazole, eGFR under 30, pregnancy"],
            ["Hydroxychloroquine", "200-400 mg daily, max 5 mg/kg actual weight", "Long-term", "Retinopathy, QT prolongation, hypoglycaemia; eye screening"],
            ["Sulfasalazine EC", "500 mg daily rising to 1 g twice daily", "Long-term", "Agranulocytosis early, rash, G6PD haemolysis, orange urine, oligospermia"],
            ["Leflunomide", "10-20 mg daily", "Long-term", "Hypertension, diarrhoea, hepatitis, neuropathy; washout before pregnancy"],
            ["Azathioprine", "1-2.5 mg/kg/day per TPMT", "Long-term", "Marrow suppression; never with full-dose allopurinol or febuxostat"],
            ["Mycophenolate", "1-1.5 g twice daily", "Long-term", "Diarrhoea, cytopenias, teratogenic - stop 6 weeks before conception"],
            ["Folinic acid", "15 mg IV or orally every 6 hours", "Until counts recover", "Methotrexate antidote"],
          ],
        },
        {
          heading: "BSR action thresholds",
          columns: ["Test", "Withhold and discuss if", "Exclude first"],
          rows: [
            ["WBC", "Under 3.5 x 10^9/L", "Viral infection, SLE, Felty's"],
            ["Neutrophils", "Under 1.6 x 10^9/L", "Benign ethnic neutropenia"],
            ["Platelets", "Under 140 x 10^9/L", "SLE, ITP, dengue"],
            ["ALT or AST", "Over 100 U/L (or 3 times the limit)", "Fatty liver, alcohol, hepatitis, ATT"],
            ["Albumin", "Unexplained under 35 g/L", "Nephrotic syndrome, active disease"],
            ["MCV", "Over 105 fL", "B12, folate, alcohol, thyroid"],
            ["Creatinine", "Rise over 30% in 12 months", "NSAIDs, dehydration, ciclosporin"],
          ],
        },
        {
          heading: "New cough on immunosuppression - differential",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["Methotrexate pneumonitis", "Subacute, first year, fever, hypoxia", "HRCT ground-glass; infection excluded"],
            ["RA-associated ILD", "Slow over months, crackles", "HRCT UIP or NSIP, low DLCO"],
            ["Pulmonary TB", "Weeks of cough, weight loss, on anti-TNF or steroids", "Sputum CBNAAT"],
            ["Pneumocystis pneumonia", "Rapid hypoxia on high-dose steroids", "Induced sputum PCR, LDH"],
          ],
        },
      ],
      remember: [
        "**Folic prevents, folinic rescues** methotrexate toxicity.",
        "**Methotrexate killers**: daily dosing, co-trimoxazole, CKD.",
        "**3.5-1.6-140-100**: WBC, neutrophils, platelets, ALT thresholds.",
        "**HCQ: eyes, not blood**; 5 mg/kg actual weight.",
        "**Leflunomide: BP, weight, washout.**",
        "**Azathioprine: TPMT before, allopurinol never** at full dose.",
        "**Pregnancy-safe trio**: HCQ, SSZ, azathioprine.",
        "**2.5 mg for 3 months** means bone protection.",
      ],
    },
  },
};

export default revision;
