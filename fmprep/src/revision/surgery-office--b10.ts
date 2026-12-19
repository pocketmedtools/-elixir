import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-tb-lymphadenitis-cold-abscess": {
    checked: "2026-10",
    updated: [
      "WHO consolidated guidelines Module 3 Diagnosis 2024: Xpert Ultra or Truenat as initial test on lymph node aspirates.",
      "WHO consolidated guidelines Module 4 Treatment 2025: 6-month HRZE/HR for drug-sensitive TB outside meningitis and bone or joint TB.",
      "NTEP 2024: daily 2HRZE/4HRE weight-band FDCs, universal drug susceptibility testing, BPaLM for rifampicin-resistant TB.",
      "Ni-kshay Poshan Yojana raised to Rs 1000 per month from November 2024 (India TB Report 2025).",
      "WHO Module 5 2022: 4-month regimen for non-severe paediatric TB including peripheral node TB.",
    ],
    master: {
      heading: "Cervical TB lymphadenitis and cold abscess - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Chronic granulomatous M. tuberculosis infection of neck nodes (scrofula); commonest EPTB in India"],
        ["Epidemiology", "India about a quarter of global TB; EPTB about 1 in 5 notifications; young adults, female predominance"],
        ["Pathogenesis", "Tonsil or lung focus; Th1 IFN-gamma granuloma; caseation, periadenitis, liquefaction into cold abscess"],
        ["Staging", "Jones and Campbell: 1 discrete, 2 matted, 3 softening, 4 collar-stud abscess, 5 sinus"],
        ["Clinical features", "Painless matted nodes at levels II and V; fever and weight loss in only a third to a half"],
        ["Cold abscess", "Soft, fluctuant, non-tender, not warm, transillumination negative"],
        ["Differentials", "Lymphoma, metastatic SCC, NTM, reactive nodes, Kikuchi, sarcoidosis, branchial cyst"],
        ["Investigations", "FNAC plus ZN plus CBNAAT on aspirate; culture and DST; excision biopsy if inconclusive; CXR, HIV, sugar"],
        ["Drug treatment", "NTEP 2HRZE/4HRE daily by weight band, pyridoxine; 6 months is enough"],
        ["Aspiration", "Wide-bore needle, healthy skin, non-dependent site, oblique zig-zag track; never incise"],
        ["Surgery", "Excise collar-stud abscess or sinus under ATT; complete excision for NTM; external drainage of chronic retropharyngeal abscess"],
        ["Paradoxical reaction", "20-25% at 3 weeks to 3 months; continue ATT, aspirate, exclude resistance"],
        ["Programme", "Ni-kshay notification, Ni-kshay Poshan Yojana Rs 1000/month, contact screening and TPT"],
        ["Follow-up", "Monthly review, LFT if symptoms, vision for ethambutol, post-treatment review to 2 years"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Chronic neck node work-up",
        caption: "From a painless neck lump to a microbiological diagnosis",
        steps: [
          { label: "Neck node over 1.5 cm for more than 4 weeks", detail: "History, all node groups, ENT examination, chest, spine", tone: "neutral" },
          { label: "Hard fixed node, smoker over 40?", detail: "ENT pathway for occult primary before any excision", tone: "warn" },
          { label: "FNAC of node or aspirate of abscess", detail: "Cytology, ZN stain, CBNAAT or Truenat on the same sample", tone: "neutral" },
          { label: "Caseating granuloma or MTB detected?", detail: "Check rifampicin result", tone: "decision" },
          { label: "Inconclusive or lymphoma suspected", detail: "Excision biopsy: fresh tissue for CBNAAT and culture, formalin for histology", tone: "warn" },
          { label: "Baseline before ATT", detail: "Chest X-ray, HIV, blood sugar, LFT, creatinine, weight", tone: "neutral" },
          { label: "Start 2HRZE/4HRE and notify on Ni-kshay", detail: "Rifampicin resistant: DR-TB centre", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder in TB lymphadenitis",
        steps: [
          { label: "ATT 2HRZE/4HRE daily", detail: "Weight-band FDC, pyridoxine 10-25 mg, nutrition support", tone: "good" },
          { label: "Fluctuant node or cold abscess", detail: "Wide-bore non-dependent oblique aspiration, repeat as needed", tone: "neutral" },
          { label: "Paradoxical enlargement", detail: "Continue ATT, aspirate, repeat CBNAAT and culture", tone: "decision" },
          { label: "Severe paradoxical reaction", detail: "Prednisolone about 0.5-1 mg/kg tapered over 4-6 weeks", tone: "decision" },
          { label: "Collar-stud abscess or sinus", detail: "Excise tract, abscess and node under ATT cover", tone: "warn" },
          { label: "Progressive disease on adequate ATT", detail: "Exclude resistance, then excise; DR-TB regimen if resistant", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Cold abscess versus pyogenic abscess",
        columns: ["Feature", "Cold abscess", "Pyogenic abscess"],
        rows: [
          ["Cause", "Tuberculosis", "Staphylococcus aureus, streptococci"],
          ["Onset", "Weeks to months", "Days"],
          ["Heat, redness, tenderness", "Absent", "Present"],
          ["Pus", "Thin, caseous, few bacilli", "Thick, creamy, many organisms"],
          ["Drainage", "Non-dependent oblique aspiration", "Incision and drainage at dependent point"],
          ["Incision", "Contraindicated (sinus)", "Treatment of choice"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Scrofula** is tuberculous infection of the neck lymph nodes.",
            "It is the **commonest extrapulmonary TB** in India, about a third of EPTB cases.",
            "Peak age **20-40 years**, more common in **women** than men.",
            "A **cold abscess** is caseous pus with no heat, redness or tenderness.",
            "Commonest nodes involved are **level II** (jugulodigastric) and **level V** (posterior triangle).",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Bacilli arrive from the **tonsils** or by spread from an old **lung focus**.",
            "**IFN-gamma and TNF-alpha** build epithelioid granulomas with Langhans giant cells.",
            "**Caseation** and periadenitis make the nodes enlarge and become **matted**.",
            "Liquefied caseous material forms a **cold abscess**; little neutrophil response, so no heat.",
            "Pus bursting through deep fascia forms a **collar-stud abscess**; skin breakdown forms a sinus.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Jones and Campbell stage 1**: firm, mobile, discrete nodes.",
            "**Stage 2**: matted nodes fixed by periadenitis.",
            "**Stage 3**: central softening from abscess formation.",
            "**Stage 4**: collar-stud abscess through the deep cervical fascia.",
            "**Stage 5**: sinus with undermined bluish edges.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Painless neck swelling** for weeks to months, often several nodes on one side.",
            "Fever and weight loss in only **a third to a half**; absence does not exclude TB.",
            "Cold abscess is **soft, fluctuant, non-tender** and does not transilluminate.",
            "Always examine **mouth, nasopharynx, chest and spine** for the source or spread.",
            "**Chronic retropharyngeal abscess** from cervical spine TB bulges in the midline.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Lymphoma**: rubbery discrete nodes, B symptoms; needs excision biopsy.",
            "**Metastatic SCC**: hard fixed nodes in older smokers; find the primary first.",
            "**NTM**: well child, violaceous submandibular node; excise, ATT does not work.",
            "**Kikuchi disease**: young woman, tender nodes, necrosis without granulomas.",
            "**Branchial cyst**: anterior border of sternomastoid, cholesterol crystals on aspiration.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**FNAC** shows caseating granulomas; about 80% sensitive but not specific alone.",
            "**ZN stain** of aspirate is positive in only 25-50% because disease is paucibacillary.",
            "**CBNAAT or Truenat** on aspirate detects TB and rifampicin resistance in hours.",
            "**Excision biopsy** when FNAC is inconclusive; send fresh tissue in saline for culture.",
            "Baseline **chest X-ray, HIV, blood sugar, LFT and creatinine** before ATT.",
            "**Mantoux and IGRA** do not diagnose active TB in adults.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "NTEP regimen **2HRZE/4HRE** daily for 6 months using weight-band FDCs.",
            "Adult FDC tablets: **2, 3, 4, 5, 6** for weight bands 25-34 up to over 75 kg.",
            "Give **pyridoxine** in diabetes, HIV, pregnancy, alcohol use and malnutrition.",
            "**Aspirate a cold abscess** with a wide-bore needle through healthy skin, non-dependent, oblique track.",
            "**Never incise** a cold abscess; it leaves a chronic discharging sinus.",
            "Notify on **Ni-kshay** and enrol in Ni-kshay Poshan Yojana, Rs 1000 per month.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Paradoxical reaction** in 20-25%: continue ATT, aspirate, retest to exclude resistance.",
            "**Prednisolone** only for severe paradoxical reaction or pressure symptoms.",
            "**Collar-stud abscess or sinus**: excise tract, abscess and node under ATT cover.",
            "**Chronic retropharyngeal abscess**: external drainage behind the sternomastoid, not through the mouth.",
            "**Rifampicin resistance**: refer to DR-TB centre for the 6-month BPaLM regimen.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**HIV**: ART within 2 weeks if CD4 under 50, otherwise within 8 weeks.",
            "**Pregnancy**: standard regimen is safe; avoid streptomycin.",
            "**CKD**: pyrazinamide and ethambutol three times weekly when clearance is under 30.",
            "**Children**: WHO 2022 allows 4 months for non-severe node TB.",
            "**Rifampicin** reduces oral contraceptive and sulfonylurea levels.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Hepatitis**: stop drugs if ALT over 5 times normal, or over 3 times with symptoms.",
            "**Ethambutol** can cause optic neuritis; ask about vision and colour every visit.",
            "**Residual nodes** at the end in about 10% do not mean failure.",
            "Stridor, back pain with weakness, or a hard node in a smoker need **urgent referral**.",
            "Screen household **contacts** and offer preventive treatment (6H or 3HP).",
          ],
        },
      ],
      tables: [
        {
          heading: "Anti-TB drugs (NTEP, drug-sensitive)",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Isoniazid", "5 mg/kg oral daily, max 300 mg", "6 months", "Hepatitis, neuropathy (pyridoxine)"],
            ["Rifampicin", "10 mg/kg oral daily, max 600 mg", "6 months", "Hepatitis, orange urine, enzyme induction"],
            ["Pyrazinamide", "25 mg/kg oral daily", "2 months", "Hepatitis, hyperuricaemia, arthralgia"],
            ["Ethambutol", "15 mg/kg oral daily", "6 months (NTEP)", "Optic neuritis, colour vision loss"],
            ["Pyridoxine", "10-25 mg oral daily", "Throughout ATT", "Safe; prevents isoniazid neuropathy"],
            ["Prednisolone", "About 0.5-1 mg/kg/day, tapered", "4-6 weeks", "Only severe paradoxical reaction; hyperglycaemia"],
          ],
        },
        {
          heading: "Jones and Campbell staging",
          columns: ["Stage", "Finding", "Action"],
          rows: [
            ["1", "Firm, mobile, discrete nodes", "FNAC plus CBNAAT, ATT"],
            ["2", "Matted nodes (periadenitis)", "ATT"],
            ["3", "Central softening", "ATT plus aspiration"],
            ["4", "Collar-stud abscess", "ATT plus aspiration or excision"],
            ["5", "Sinus", "ATT plus excision of tract and node"],
          ],
        },
        {
          heading: "Chronic neck node look-alikes",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["TB lymphadenitis", "Matted, fluctuant, sinus", "FNAC plus CBNAAT"],
            ["NTM", "Well child, violaceous skin", "Culture; excise"],
            ["Lymphoma", "Rubbery, B symptoms", "Excision biopsy"],
            ["Metastatic SCC", "Hard, fixed, smoker", "ENT examination, FNAC"],
            ["Kikuchi disease", "Young woman, tender nodes", "Histology: necrosis, no granuloma"],
          ],
        },
      ],
      remember: [
        "**5 Fs of staging**: Firm, Fixed, Fluctuant, Fascia breached, Fistula.",
        "**Cold abscess**: tumor without calor, rubor or dolor.",
        "**Aspirate, never incise**: healthy skin, non-dependent site, zig-zag track.",
        "**Every aspirate goes for CBNAAT**, not just cytology.",
        "**6 months is enough** for node TB; residual nodes are not failure.",
        "**Paradoxical reaction**: keep ATT going, aspirate, exclude resistance.",
        "**NTEP keeps ethambutol** in the continuation phase (4HRE).",
        "**Chronic retropharyngeal abscess**: midline, from spine, drained externally.",
      ],
    },
  },
};

export default revision;
