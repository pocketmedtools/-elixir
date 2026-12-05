import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-anaemia-mukt-bharat": {
    checked: "2026-10",
    updated: [
      "WHO 2024 Hb cut-off guideline: 6-23 months under 10.5 g/dL, second trimester under 10.5 g/dL, venous sampling for surveys.",
      "WHO 2023 Accelerating anaemia reduction framework: multi-cause, multi-sector action.",
      "Rice fortification universal by March 2024 and extended to December 2028 (Union Cabinet 2024).",
      "National Sickle Cell Anaemia Elimination Mission 2023: screen 7 crore aged 0-40, eliminate by 2047.",
      "MoHFW 2023 scale-up of IV ferric carboxymaltose for moderate-severe anaemia in pregnancy and postpartum.",
    ],
    master: {
      heading: "Master revision table - Anaemia Mukt Bharat",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Anaemia** = Hb below WHO cut-off. **AMB (MoHFW 2018)** = intensified NIPI, target **3 percentage points fall a year** via **6x6x6**."],
        ["Burden", "**NFHS-5**: children 6-59 months **67.1%**, women **57.0%**, pregnant **52.2%**, adolescent girls **59.1%**, men 25.0%. CNNS (venous) lower. Severe public health problem (40% or more)."],
        ["Causes", "**Iron deficiency** (diet, demand, hookworm, menorrhagia), folate/B12, **malaria, haemoglobinopathy, fluorosis**, infection, early cord clamping, short spacing."],
        ["Cut-offs (WHO 2024)", "6-23 months **under 10.5**; 24-59 months under 11; 5-11 years under 11.5; women under 12; men under 13; pregnancy under 11 (2nd trimester **under 10.5**)."],
        ["Six beneficiaries", "6-59 months, 5-9 years, 10-19 years, women 20-49, pregnant women, lactating mothers."],
        ["Six interventions", "**IFA**, **deworming**, **BCC + delayed cord clamping**, **digital test and treat**, **fortified foods**, **malaria/haemoglobinopathy/fluorosis**."],
        ["Six institutions", "Intra-ministerial coordination, National AMB Unit, **NCEAR-A (AIIMS)**, convergence, supply chain, **AMB dashboard/index**."],
        ["IFA prophylaxis", "Syrup 1 mL (20 mg + 100 microgram) twice weekly; **pink** 45 + 400 weekly (5-9); **blue** 60 + 500 weekly (10-19); **red** 60 + 500 weekly (women), daily 180 days pregnancy and 180 days postpartum."],
        ["Deworming", "Albendazole **400 mg** biannually (200 mg at 12-24 months); NDD **10 Feb and 10 Aug**; once in pregnancy after first trimester."],
        ["Treatment", "Children **3 mg/kg/day for 2 months**; adults **2 IFA daily for 3 months**; recheck at 1 month (expect 1 g/dL rise); IV **FCM** 20 mg/kg up to 1 g if no response."],
        ["Severe anaemia", "Refer FRU. Pregnancy Hb 5-6.9: under 34 weeks IV iron; **34 weeks or more transfuse**; Hb under 5 or failure: transfuse. Child: Hb under 4, or under 6 with distress."],
        ["Community measures", "**Fortified rice** (PDS, ICDS, PM POSHAN), double fortified salt, sanitation, footwear, diet diversity, birth spacing, sickle cell screening."],
        ["Latest updates", "WHO 2024 cut-offs; WHO 2023 framework; rice fortification to 2028; sickle cell mission 2023; FCM scale-up."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Community anaemia screening to treatment",
        steps: [
          { label: "Screen with digital haemoglobinometer", detail: "T3 camp, school, Ayushman Arogya Mandir, ANC visit" },
          { label: "Classify by WHO cut-off and severity", detail: "Pregnancy mild 10-10.9, moderate 7-9.9, severe under 7", tone: "decision" },
          { label: "Normal Hb", detail: "Continue age-wise IFA prophylaxis and deworming", tone: "good" },
          { label: "Mild or moderate", detail: "2 IFA daily 3 months (child 3 mg/kg/day); deworm; malaria test" },
          { label: "Recheck at 1 month", detail: "Rise of 1 g/dL or more confirms iron deficiency", tone: "decision" },
          { label: "No response", detail: "IV FCM; check adherence, HPLC, B12, blood loss", tone: "warn" },
          { label: "Severe anaemia", detail: "Refer to FRU for IV iron or transfusion", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Anaemia in pregnancy - escalation by Hb and gestation",
        steps: [
          { label: "Hb 11 or more: prophylaxis", detail: "Red IFA daily from 4th month for 180 days + calcium" },
          { label: "Mild 10-10.9: oral treatment", detail: "Two IFA tablets daily, recheck at 1 month" },
          { label: "Moderate 7-9.9: oral, then IV iron", detail: "FCM 20 mg/kg up to 1,000 mg after first trimester", tone: "decision" },
          { label: "Severe 5-6.9 under 34 weeks", detail: "Admit at FRU, investigate, IV iron", tone: "warn" },
          { label: "Severe at 34 weeks, Hb under 5, or failure", detail: "Packed red cells, facility delivery, prepare for PPH", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Iron deficiency against thalassaemia trait",
        columns: ["Feature", "Iron deficiency", "Beta-thalassaemia trait"],
        rows: [
          ["RBC count", "Low", "High (over 5 million)"],
          ["Mentzer index (MCV/RBC)", "Over 13", "Under 13"],
          ["RDW", "High", "Normal"],
          ["Ferritin", "Under 15 microgram/L", "Normal"],
          ["Confirm", "Response to iron", "HbA2 over 3.5% on HPLC"],
          ["Action", "Iron, deworm, find blood loss", "No iron; partner screening, counselling"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Anaemia** is haemoglobin below the WHO cut-off for age, sex and pregnancy.",
            "**Anaemia Mukt Bharat** (MoHFW 2018) intensified the National Iron Plus Initiative.",
            "Target: **3 percentage points fall per year** in children, adolescents and women.",
            "**NFHS-5**: children 67.1%, women 57.0%, pregnant women 52.2%, adolescent girls 59.1%.",
            "Prevalence of **40% or more** is a severe public health problem by WHO.",
            "**CNNS** used venous blood and found lower prevalence than NFHS.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Iron deficiency** is the commonest cause, but not the only one.",
            "Non-haem iron absorption is blocked by **tea, phytates and calcium**; vitamin C helps.",
            "**Hookworm**, menorrhagia, frequent pregnancies and early cord clamping deplete iron.",
            "**Malaria, haemoglobinopathies and fluorosis** are the non-nutritional causes AMB names.",
            "**Hepcidin** rises after each dose, which supports weekly or alternate-day dosing.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "WHO 2024: **6-23 months under 10.5**, 24-59 months under 11.0 g/dL.",
            "5-11 years under 11.5; women under 12.0; men under 13.0 g/dL.",
            "Pregnancy under 11.0, but **second trimester under 10.5 g/dL**.",
            "Pregnancy severity: **mild 10-10.9, moderate 7-9.9, severe under 7**.",
            "Non-pregnant women: mild 11-11.9, moderate 8-10.9, severe under 8.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Most cases are **asymptomatic**, so screening finds them.",
            "Fatigue, breathlessness, palpitations and poor concentration are common complaints.",
            "**Pica**, koilonychia, angular stomatitis and glossitis suggest iron deficiency.",
            "Breathlessness at rest or oedema means **anaemic heart failure**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Digital haemoglobinometer** for screening at T3 camps and health centres.",
            "CBC with indices, smear, **malaria RDT** and stool for ova at PHC.",
            "**Ferritin under 15** microgram/L confirms iron deficiency; under 70 counts in inflammation.",
            "**Mentzer index under 13** with normal ferritin needs HPLC for thalassaemia trait.",
            "A **1 g/dL rise in 4 weeks** on iron confirms the diagnosis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Six beneficiaries, **six interventions**, six institutional mechanisms: the 6x6x6 strategy.",
            "Prophylaxis is **weekly** for non-pregnant groups and daily in pregnancy and lactation.",
            "Pregnancy: **red tablet daily from 4th month** for 180 days and 180 days postpartum.",
            "Treatment: **two IFA daily for 3 months**; children 3 mg/kg/day for 2 months.",
            "**Albendazole 400 mg** twice a year; once in pregnancy after first trimester.",
            "Take IFA after food; **avoid tea** within an hour; expect black stools.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "No response or intolerance: **IV ferric carboxymaltose** up to 1,000 mg per dose.",
            "Severe anaemia in pregnancy under 34 weeks: admit and give **IV iron**.",
            "At **34 weeks or more**, or Hb under 5, give packed red cells.",
            "Child: transfuse at Hb under 4, or **under 6 with distress**, 10 mL/kg.",
            "Draw ferritin, B12 and HPLC samples **before transfusion**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Adolescent girls** are central; WIFS and T3 camps reach them in school.",
            "Thalassaemia trait: **no iron** without deficiency; offer partner screening.",
            "Elderly or men with iron deficiency need **GI work-up** for malignancy.",
            "Malaria areas: give IFA with **malaria testing and prevention**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Recheck Hb **at 1 month** and at the end of treatment.",
            "Failure: check adherence, blood loss, malabsorption, B12 and thalassaemia.",
            "Monitor through the monthly **AMB index** and dashboard from HMIS.",
            "Community: **fortified rice**, double fortified salt, sanitation, footwear, birth spacing.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2024** lowered cut-offs for 6-23 months and the second trimester.",
            "Rice fortification universal by 2024, **extended to December 2028**.",
            "**Sickle cell mission 2023** screens 7 crore people aged 0-40.",
            "MoHFW scaled up **FCM** for moderate and severe anaemia in pregnancy.",
          ],
        },
      ],
      tables: [
        {
          heading: "AMB drug chart",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["IFA syrup", "1 mL (20 mg iron + 100 microgram FA) orally", "Twice weekly, 6-59 months", "Dark stools; store safely"],
            ["IFA pink tablet", "45 mg iron + 400 microgram FA orally", "Weekly, 5-9 years", "Nausea; give after food"],
            ["IFA blue tablet", "60 mg iron + 500 microgram FA orally", "Weekly, 10-19 years", "Constipation; avoid tea"],
            ["IFA red tablet", "60 mg iron + 500 microgram FA orally", "Weekly women; daily 180 days pregnancy and postpartum", "GI upset, black stools"],
            ["Treatment IFA", "2 tablets daily; child 3 mg/kg/day", "3 months adult; 2 months child", "Try alternate days if intolerant"],
            ["Albendazole", "400 mg chewable (200 mg at 12-24 months)", "Every 6 months; once in pregnancy", "Not in first trimester"],
            ["Ferric carboxymaltose", "20 mg/kg, max 1,000 mg IV over 15 minutes", "Single dose, repeat at 1 week", "Not first trimester; hypophosphataemia"],
          ],
        },
        {
          heading: "WHO 2024 Hb cut-offs (g/dL)",
          columns: ["Group", "Anaemia below", "Severe below"],
          rows: [
            ["6-23 months", "10.5", "7.0"],
            ["24-59 months", "11.0", "7.0"],
            ["5-11 years", "11.5", "8.0"],
            ["Women and 12-14 years", "12.0", "8.0"],
            ["Men", "13.0", "8.0"],
            ["Pregnancy 1st and 3rd trimester", "11.0", "7.0"],
            ["Pregnancy 2nd trimester", "10.5", "7.0"],
          ],
        },
        {
          heading: "Differential diagnosis of microcytic anaemia",
          columns: ["Condition", "Key finding", "Confirm"],
          rows: [
            ["Iron deficiency", "Low RBC count, high RDW", "Ferritin under 15; response to iron"],
            ["Thalassaemia trait", "High RBC count, Mentzer under 13", "HbA2 over 3.5% on HPLC"],
            ["Anaemia of inflammation", "Ferritin normal or high", "CRP; underlying disease"],
            ["Sickle cell disease", "Haemolysis, crises", "Solubility test, HPLC"],
          ],
        },
      ],
      remember: [
        "**6x6x6**: six beneficiaries, six interventions, six institutional mechanisms.",
        "Colour code: **syrup under 5, pink 5-9, blue 10-19, red women**.",
        "Pregnancy IFA is **60 mg + 500 microgram**, not the old 100 mg.",
        "**Weekly** prophylaxis, **daily** treatment.",
        "Mnemonic for interventions: **I Do Behave, Test, Fortify, Fix-causes**.",
        "WHO 2024: **10.5** for 6-23 months and the second trimester.",
        "Delayed cord clamping gives the newborn about **40-50 mg iron**.",
      ],
    },
  },
};

export default revision;
