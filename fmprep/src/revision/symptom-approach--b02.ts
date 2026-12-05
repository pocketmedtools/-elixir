import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-bleeding-disorders": {
    checked: "2026-10",
    updated: [
      "ASH/ISTH/NHF/WFH VWD guideline 2021: VWF under 0.30 IU/mL diagnostic; 0.30-0.50 with bleeding is type 1; newer VWF activity assays",
      "WFH Guidelines 3rd edition 2020: prophylaxis for all severe haemophilia, low-dose prophylaxis where resources are limited, emicizumab",
      "ASH ITP 2019 and International Consensus Report 2019: observe adults at 30 x 10^9/L or more; steroids no longer than 6 weeks",
      "FDA 2023-2025: efanesoctocog alfa, marstacimab, concizumab, fitusiran and AAV gene therapies for haemophilia; rilzabrutinib 2025 for ITP",
    ],
    master: {
      heading: "Approach to a bleeding patient - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Bleeding spontaneous, prolonged, recurrent or out of proportion to trauma; defect of platelets/VWF, coagulation factors or fibrinolysis"],
        ["Epidemiology", "VWD commonest inherited (about 1 in 1000 symptomatic); haemophilia A 1 in 5000 males, B 1 in 25,000-30,000; India about 25,000 registered with HFI, most undiagnosed"],
        ["Pattern", "Mucocutaneous and immediate = platelets/VWF; deep (joints, muscles) and delayed = factors"],
        ["History", "ISTH-BAT (abnormal 4+ men, 6+ women, 3+ children); previous challenges; HMB since menarche; family tree; drugs"],
        ["Examination", "Petechiae, wet purpura, haemarthrosis, iliopsoas signs, spleen (against ITP), nodes, liver stigmata, vitals"],
        ["Screening tests", "CBC with smear, PT, aPTT, fibrinogen; mixing study corrects in deficiency, not with inhibitor"],
        ["Specific tests", "FVIII/FIX assay, inhibitor (Bethesda); VWF:Ag, VWF activity, FVIII, multimers; aggregometry; ITP exclusion (HIV, HCV, H. pylori)"],
        ["Classification", "Haemophilia severe under 1%, moderate 1-5%, mild over 5 to under 40%; VWD types 1, 2A/2B/2M/2N, 3; ITP new under 3 m, persistent 3-12 m, chronic over 12 m"],
        ["OPD treatment", "No IM, aspirin, NSAIDs; tranexamic acid 1 g tds; desmopressin 0.3 microgram/kg; factor for bleeds; hormonal therapy for HMB"],
        ["Haemophilia dosing", "FVIII = weight x rise x 0.5; FIX = weight x rise; joint 40-60%, CNS 80-100% before CT; prophylaxis for severe"],
        ["ITP treatment", "Adults: observe if 30 or more without bleeding; prednisolone 1 mg/kg up to 6 weeks or dexamethasone 40 mg x 4 days; IVIG 1 g/kg; second line TPO-RA, rituximab, splenectomy after 12 m"],
        ["Special groups", "Pregnancy targets VWF 0.50, platelets 50 for delivery, 70-80 for epidural; avoid ventouse; elderly acquired haemophilia; CKD dialysis and desmopressin"],
        ["Referral", "All suspected inherited disorders to haemophilia treatment centre; admit CNS, neck, iliopsoas bleeds, wet purpura, platelets under 20 with mucosal bleeding"],
        ["Latest", "VWD 2021, WFH 2020, ASH ITP 2019; emicizumab, anti-TFPI, fitusiran, gene therapy 2022-2025"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Bleeding patient - diagnostic pathway",
        steps: [
          { label: "Is the bleeding abnormal?", detail: "ISTH-BAT 4+ men, 6+ women, 3+ children; transfusion or re-operation after a minor procedure", tone: "decision" },
          { label: "Unstable, CNS, neck or iliopsoas bleed?", detail: "Resuscitate; in known haemophilia give factor to 80-100% before CT", tone: "warn" },
          { label: "Read the pattern", detail: "Mucocutaneous = platelets/VWF; deep and delayed = factors; check drugs" },
          { label: "Screening panel", detail: "CBC with smear, PT, aPTT, fibrinogen" },
          { label: "Interpret the grid", detail: "Low platelets: ITP work-up; isolated aPTT: mixing, FVIII/IX/XI; PT: vitamin K, liver; all normal: VWF panel, aggregometry", tone: "decision" },
          { label: "Specific diagnosis and referral", detail: "Haemophilia treatment centre for factor assays, VWF tests, genetics", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Adult ITP - treatment ladder (ASH 2019)",
        steps: [
          { label: "Platelets 30 or more, no bleeding: observe", detail: "Exclude HIV, HCV, H. pylori, drugs; repeat counts", tone: "good" },
          { label: "Under 30 or bleeding: corticosteroid", detail: "Prednisolone 1 mg/kg (max 80 mg) up to 6 weeks, or dexamethasone 40 mg/day x 4 days" },
          { label: "Rapid rise needed: IVIG", detail: "1 g/kg, repeat next day if needed; anti-D in Rh-positive" },
          { label: "Steroid-dependent or relapse: second line", detail: "TPO-RA (eltrombopag, romiplostim) or rituximab 375 mg/m2 weekly x 4" },
          { label: "Splenectomy after 12 months", detail: "Vaccinate 2 weeks before; fostamatinib, rilzabrutinib as further options" },
          { label: "Life-threatening bleed", detail: "Platelet transfusion, IVIG, IV methylprednisolone 1 g x 3 days, tranexamic acid", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Haemophilia A versus VWD versus ITP",
        columns: ["Feature", "Haemophilia A", "VWD", "ITP"],
        rows: [
          ["Inheritance", "X-linked recessive", "Autosomal dominant (mostly)", "Acquired"],
          ["Bleeding", "Joints, muscles, delayed", "Nose, gums, periods, after dental", "Petechiae, purpura, mucosal"],
          ["Platelets / PT / aPTT", "Normal / normal / prolonged", "Normal / normal / normal or prolonged", "Low / normal / normal"],
          ["First treatment", "FVIII concentrate, emicizumab", "Tranexamic acid, desmopressin", "Observe or steroids"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **bleeding disorder** causes bleeding that is spontaneous, prolonged or out of proportion to trauma.",
            "Classic trigger: **prolonged bleeding after a minor procedure** such as tooth extraction or circumcision.",
            "**VWD** is the commonest inherited bleeding disorder; about 1 in 1000 people have symptoms.",
            "**Haemophilia A** affects 1 in 5000 male births; haemophilia B about 1 in 25,000-30,000.",
            "India has about **25,000 registered** haemophilia patients; most mild cases and women with VWD are undiagnosed.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "**Platelet or VWF defects** give immediate mucocutaneous bleeding: petechiae, epistaxis, menorrhagia.",
            "**Factor defects** give deep, delayed bleeding: joints, muscles, brain.",
            "VWF carries FVIII, so **type 3 VWD** also lowers FVIII and causes joint bleeds.",
            "In **ITP**, antibodies to GPIIb/IIIa clear platelets in the spleen and suppress production.",
            "**Desmopressin** releases stored VWF and FVIII from endothelium; it cannot raise FIX.",
            "Acquired causes: **anticoagulants**, liver disease, CKD, DIC, dengue, viperine snakebite.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Haemophilia: **severe under 1%**, moderate 1-5%, mild over 5 to under 40%.",
            "VWD **type 1** partial deficiency (70-80%); type 2 dysfunctional; **type 3** absent.",
            "**Type 2B** has low platelets; desmopressin worsens it.",
            "ITP: **newly diagnosed** under 3 months, persistent 3-12 months, chronic over 12 months.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Use the **ISTH-BAT** score: abnormal 4 or more in men, 6 in women, 3 in children.",
            "Ask about past **extractions, surgery, childbirth** and whether transfusion was needed.",
            "**Heavy periods since menarche** suggest VWD; 10-20% of women with HMB have a bleeding disorder.",
            "Maternal uncles affected suggests **X-linked** haemophilia; both sexes affected suggests VWD.",
            "Look for **wet purpura**, haemarthrosis, iliopsoas signs, spleen and nodes.",
            "**Splenomegaly** argues against primary ITP.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "First line: **CBC with smear, PT, aPTT, fibrinogen**.",
            "Isolated **prolonged aPTT** with bleeding: FVIII, FIX, FXI deficiency or VWD.",
            "**Mixing study** corrects in deficiency; fails with an inhibitor or lupus anticoagulant.",
            "All tests normal with real bleeding: test **VWF panel**, platelet aggregation and FXIII.",
            "VWF **under 0.30 IU/mL** confirms VWD; 0.30-0.50 with bleeding is type 1.",
            "ITP work-up: smear, **HIV, HCV, H. pylori**, TSH; marrow only if atypical.",
            "**Bleeding time is obsolete**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "No **IM injections, aspirin or NSAIDs**; use paracetamol and SC vaccines.",
            "**Tranexamic acid** 1 g three times daily for mucosal bleeding and heavy periods.",
            "**Desmopressin** 0.3 microgram/kg for type 1 VWD and mild haemophilia A; restrict fluids.",
            "**FVIII dose** = weight x desired rise x 0.5; FIX dose = weight x desired rise.",
            "Joint bleed: raise FVIII to **40-60%** early, then rest, ice, compression, elevation.",
            "Adult ITP: observe if **30 or more** without bleeding; else prednisolone 1 mg/kg up to 6 weeks.",
            "Child ITP with skin bleeding only: **observe**; most remit in 6-12 months.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Head injury in haemophilia: factor to **80-100% before CT**.",
            "Inhibitors: bypass with **rFVIIa 90 microgram/kg** every 2-3 hours or aPCC; emicizumab prophylaxis.",
            "ITP emergency: **platelets, IVIG 1 g/kg**, IV methylprednisolone, tranexamic acid.",
            "VWD surgery: VWF concentrate to keep levels **0.50 IU/mL for 3 days**; cryoprecipitate if unavailable.",
            "**TTP**: no platelet transfusion; urgent plasma exchange.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: VWF target **0.50 IU/mL** for delivery; give tranexamic acid postpartum.",
            "Possibly affected male fetus: avoid **ventouse and scalp electrodes**; check cord blood.",
            "ITP in pregnancy: platelets **50 for delivery**, 70-80 for epidural; prednisolone or IVIG.",
            "Elderly with new bruising and prolonged aPTT: think **acquired haemophilia A**.",
            "CKD: uraemic bleeding improves with **dialysis**, anaemia correction and desmopressin.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer every suspected inherited disorder to a **haemophilia treatment centre**.",
            "Haemophilia review **every 6-12 months**: joints, inhibitors, viral tests, dental care.",
            "Second-line ITP: **TPO-RA or rituximab**; splenectomy only after 12 months.",
            "Offer **carrier testing** and genetic counselling to female relatives.",
            "Register with **NHM** for free factor and get the RPwD disability certificate.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**VWD guideline 2021**: new diagnostic cut-offs and newer VWF activity assays.",
            "**WFH 2020**: prophylaxis for all severe haemophilia; low-dose prophylaxis acceptable.",
            "New prophylaxis drugs: **emicizumab**, marstacimab, concizumab, fitusiran.",
            "**Gene therapy** approved for haemophilia B (2022) and A (2023); CMC Vellore trial in India.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in bleeding disorders",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tranexamic acid", "1 g oral 8-hourly; 10 mg/kg IV", "5-7 days", "Avoid in upper urinary tract bleeding"],
            ["Desmopressin", "0.3 microgram/kg IV/SC; 300 microgram intranasal", "12-24 hourly, max 2-3 doses", "Hyponatraemia; avoid under 2 years, type 2B, haemophilia B"],
            ["FVIII concentrate", "Weight x rise x 0.5 IU IV", "8-12 hourly on demand", "Inhibitors"],
            ["FIX concentrate", "Weight x rise IU IV", "Once daily on demand", "Inhibitors, allergy"],
            ["Emicizumab", "SC 3 mg/kg weekly x 4, then maintenance", "Long-term", "TMA with high-dose aPCC"],
            ["Prednisolone", "1 mg/kg/day oral, max 80 mg", "Up to 6 weeks with taper", "Hyperglycaemia, infection"],
            ["Dexamethasone", "40 mg/day oral", "4 days", "Insomnia, hyperglycaemia"],
            ["IVIG", "1 g/kg IV", "1-2 days", "Headache, renal injury, thrombosis"],
            ["Eltrombopag", "25-75 mg oral daily", "Titrate to platelets 50 or more", "Hepatotoxicity; avoid with dairy"],
          ],
        },
        {
          heading: "Screening grid",
          columns: ["Result", "Think of"],
          rows: [
            ["Low platelets only", "ITP, drugs, dengue, marrow failure, type 2B VWD"],
            ["Prolonged aPTT only", "Haemophilia A/B, FXI, VWD; no bleeding: FXII, lupus anticoagulant"],
            ["Prolonged PT only", "Warfarin, vitamin K deficiency, early liver disease, FVII"],
            ["PT and aPTT prolonged", "Liver disease, warfarin excess, common pathway deficiency"],
            ["All prolonged plus low platelets", "DIC, snakebite, massive transfusion"],
            ["All normal", "VWD, platelet function disorder, FXIII, vascular"],
          ],
        },
        {
          heading: "Haemophilia severity and VWD types",
          columns: ["Category", "Laboratory", "Clinical"],
          rows: [
            ["Severe haemophilia", "Under 1%", "Spontaneous joint bleeds"],
            ["Moderate haemophilia", "1-5%", "Bleeds after minor trauma"],
            ["Mild haemophilia", "Over 5 to under 40%", "Bleeds after surgery"],
            ["VWD type 1", "VWF low, function normal", "Desmopressin works"],
            ["VWD type 2", "Activity:antigen under 0.7", "2B low platelets; 2N mimics haemophilia"],
            ["VWD type 3", "VWF absent", "Joint and mucosal bleeds"],
          ],
        },
      ],
      remember: [
        "**Platelets bleed early and superficial; factors bleed late and deep.**",
        "**FVIII 1 IU/kg raises 2%; FIX 1 IU/kg raises 1%.**",
        "**Haemarthrosis means a factor defect**, not a platelet problem.",
        "Normal PT, aPTT and platelets **do not exclude** VWD.",
        "**Lupus anticoagulant** prolongs aPTT but causes clots.",
        "Desmopressin: **\"2B or not 2B, under 2, sodium low\"**.",
        "**Treat the patient, not the platelet count** in ITP.",
        "Haemophilia head injury: **factor first, CT second**.",
      ],
    },
  },
};

export default revision;
