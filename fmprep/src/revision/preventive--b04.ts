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
        ["Definition", "**Anaemia** = Hb below WHO cut-off. **AMB (MoHFW 2018)** = intensified NIPI, target **3 percentage points fall a year** via **6x6x6** (revised to 7x7x7, June 2026)."],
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
            "**Ferritin under 15** microgram/L confirms iron deficiency; under 100 (WHO: under 70) counts in inflammation.",
            "**Mentzer index under 13** with normal ferritin needs HPLC for thalassaemia trait.",
            "A **1 g/dL rise in 4 weeks** on iron confirms the diagnosis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Six beneficiaries, **six interventions**, six institutional mechanisms: the 6x6x6 strategy (7x7x7 since June 2026).",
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
        "**6x6x6** (7x7x7 since June 2026): six beneficiaries, six interventions, six institutional mechanisms.",
        "Colour code: **syrup under 5, pink 5-9, blue 10-19, red women**.",
        "Pregnancy IFA is **60 mg + 500 microgram**, not the old 100 mg.",
        "**Weekly** prophylaxis, **daily** treatment.",
        "Mnemonic for interventions: **I Do Behave, Test, Fortify, Fix-causes**.",
        "WHO 2024: **10.5** for 6-23 months and the second trimester.",
        "Delayed cord clamping gives the newborn about **40-50 mg iron**.",
      ],
    },
  },
  "preventive-cold-chain": {
    checked: "2026-10",
    updated: [
      "U-WIN national rollout 2024, linked with eVIN stock and temperature data.",
      "National single-dose HPV vaccination from 28 February 2026: another freeze-sensitive vaccine in the ILR.",
      "WHO PQS catalogue 2022 onwards: solar direct-drive and remote temperature monitoring favoured.",
      "Open vial policy (MoHFW 2015) as listed in current UIP guidance 2023, including fIPV, PCV and liquid rotavirus.",
    ],
    master: {
      heading: "Master revision table - Cold chain and vaccine logistics",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Cold chain** = personnel, equipment and procedures keeping vaccine at **+2 to +8 degrees C** from manufacturer to beneficiary; -15 to -25 for ice packs and bulk OPV."],
        ["Levels", "**GMSD** (WIC, WIF), **state/regional** (WIC, WIF), **district** (large ILR, DF), **PHC cold chain point** (ILR + DF), **session site** (vaccine carrier)."],
        ["Equipment", "**ILR** +2 to +8 with 8 hours power a day; **DF** -15 to -25 freezes ice packs; cold box; carrier with **4 conditioned ice packs**; SDD fridge; loggers."],
        ["Sensitivity", "Heat: **OPV most**, Td least. Freeze: **HepB, Penta, DPT, Td, PCV, IPV, HPV**. Light: **BCG, MR, JE**."],
        ["ILR arrangement", "In baskets, never floor; **freeze-sensitive on top**, OPV/MR/BCG/JE at bottom; diluents cooled 24 hours; **no drugs or food**."],
        ["Monitoring", "Temperature log **twice daily, 7 days a week**; eVIN loggers with SMS alerts; excursion = above +8 or below +2."],
        ["VVM", "Square in circle; **stages 1-2 use** (2 first), **3-4 discard**; VVM2/7/14/30; shows heat only."],
        ["Shake test", "Adsorbed vaccines only; **frozen control same batch**; shake 10-15 seconds; **slower than control = use**, same or faster = discard."],
        ["Open vial policy", "**28 days** for OPV, DPT, Td, HepB, Penta, PCV, fIPV, liquid rota if conditions met; **BCG, MR, JE discard at 4 hours** or session end."],
        ["Reverse cold chain", "Specimens and unused vials back at +2 to +8; **AFP stool x2, 24 hours apart, within 14 days, lab within 72 hours**."],
        ["Logistics", "Requirement = target x doses x **WMF** + 25% buffer; WMF = 100/(100 - wastage %); **EEFO**; bundling; max-min stock."],
        ["Systems", "**eVIN** (2015, UNDP), **U-WIN** (2024), NCCMIS, NCCVMRC at NIHFW, **EVM** target 80% or more."],
        ["Failure response", "Keep ILR shut, shift to alternate point, check VVM, **shake-test suspect frozen stock**, report; never use doubtful vaccine."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Vaccine journey from manufacturer to child",
        steps: [
          { label: "Manufacturer to GMSD", detail: "Walk-in coolers +2 to +8; walk-in freezers -15 to -25" },
          { label: "State and regional vaccine store", detail: "WIC, WIF; refrigerated vans" },
          { label: "District vaccine store", detail: "Large ILR, DF; monthly supply" },
          { label: "PHC cold chain point", detail: "ILR stores vaccines; DF freezes ice packs; log twice daily", tone: "decision" },
          { label: "Session site", detail: "Carrier with 4 conditioned ice packs, foam pad, shade" },
          { label: "Leftover vials back the same day", detail: "AVD; OVP vials reused up to 28 days", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Is this vial safe to use?",
        steps: [
          { label: "Expiry date passed?", detail: "Yes: discard", tone: "decision" },
          { label: "VVM stage 3 or 4?", detail: "Yes: discard; stage 2 use first", tone: "decision" },
          { label: "Freeze-sensitive and possibly frozen?", detail: "Shake test against frozen control of same batch", tone: "decision" },
          { label: "Reconstituted BCG, MR or JE over 4 hours?", detail: "Yes: discard", tone: "warn" },
          { label: "Opened vial: OVP conditions met?", detail: "Under 28 days, labelled, septum dry, kept cold", tone: "decision" },
          { label: "Use the vial", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "VVM against shake test",
        columns: ["Feature", "Vaccine vial monitor", "Shake test"],
        rows: [
          ["Detects", "Cumulative heat exposure", "Freezing"],
          ["Applies to", "All vials with a VVM", "Aluminium-adsorbed vaccines only"],
          ["How read", "Square compared with circle", "Sedimentation compared with frozen control"],
          ["Use if", "Stage 1 or 2", "Suspect settles slower than control"],
          ["Discard if", "Stage 3 or 4", "Settles same or faster, with flakes"],
          ["Cannot detect", "Freezing, expiry, contamination", "Heat damage"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Cold chain** keeps vaccines at the right temperature from manufacturer to beneficiary.",
            "Its three elements are **personnel, equipment and procedures**.",
            "All UIP vaccines are stored at **+2 to +8 degrees C** at the point of use.",
            "**-15 to -25 degrees C** freezers make ice packs and hold bulk OPV at state level.",
            "**Reverse cold chain** carries specimens and unused vials back at the same temperature.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**OPV** is the most heat-sensitive vaccine; **Td** is the least.",
            "**Freeze-sensitive**: HepB, pentavalent, DPT, Td, PCV, IPV and HPV.",
            "**BCG, MR and JE** are light-sensitive and come in amber vials.",
            "Freezing is caused by **rock-hard ice packs** and vials against the ILR walls.",
            "Damage is **cumulative, irreversible and invisible**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**GMSD and state stores** use walk-in coolers and walk-in freezers.",
            "**District stores** use large ILRs and deep freezers.",
            "**PHC cold chain point**: ILR stores vaccines, deep freezer freezes ice packs.",
            "**Session site**: vaccine carrier with 4 conditioned ice packs for one day.",
            "**Solar direct-drive** fridges serve areas with under 8 hours of power.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**VVM** stages 1-2 use, stage 2 first; stages 3-4 discard.",
            "The VVM shows **heat only**, not freezing, expiry or contamination.",
            "**Shake test**: compare suspect with a frozen control from the same batch.",
            "Suspect **settling slower** than control is usable; same or faster means discard.",
            "Shake test is **not valid for IPV** or live vaccines.",
            "Log temperature **twice daily, 7 days a week**; eVIN loggers send alerts.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "ILR: vaccines in baskets, **freeze-sensitive on top**, OPV, MR, BCG, JE at bottom.",
            "Cool **diluents for 24 hours**; use only the manufacturer's matched diluent.",
            "Carrier: **4 conditioned ice packs**, foam pad, lid closed, kept in shade.",
            "**Open vial policy**: liquid multi-dose vials usable up to **28 days** if conditions met.",
            "**BCG, MR, JE**: discard 4 hours after reconstitution or at session end.",
            "Use stock by **VVM stage 2 first, then early expiry first out**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Power cut: **keep the ILR closed**; shift stock if outage exceeds holdover.",
            "Above +8 degrees C: **check every VVM** and use exposed usable vials first.",
            "Below +2 degrees C: **quarantine and shake-test** freeze-sensitive vaccines.",
            "Never use doubtful vaccine; report the excursion to the district.",
            "Set aside any vial linked to a **serious AEFI** for investigation.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Campaigns** need extra cold boxes, freezing capacity and temporary storage points.",
            "**Controlled temperature chain** lets some vaccines reach 40 degrees C briefly before use.",
            "**Ultra-cold chain** (minus 70 degrees C) was needed only for mRNA COVID vaccines.",
            "Private clinics need a **dedicated vaccine fridge**, not a domestic refrigerator.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**AFP stool**: two samples 24 hours apart within 14 days of onset.",
            "Each sample about **8 g**, kept cold, at the lab within **72 hours**.",
            "**Specimens never go** in the vaccine ILR.",
            "Requirement = target x doses x **wastage multiplication factor** + 25% buffer.",
            "**EVM assessment** targets 80% or more on each criterion.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**eVIN** (2015, UNDP) gives real-time stock and temperature at every cold chain point.",
            "**U-WIN** rolled out nationally in 2024, linking doses given to stock.",
            "**HPV vaccine** (February 2026) adds a freeze-sensitive vaccine to the ILR.",
            "WHO PQS favours **solar direct-drive** and remote temperature monitoring.",
          ],
        },
      ],
      tables: [
        {
          heading: "UIP vaccines and cold chain rules",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["BCG", "0.05 mL ID (0.1 mL after 1 month)", "4 hours after reconstitution", "Heat- and light-sensitive"],
            ["OPV", "2 drops oral", "OVP 28 days", "Most heat-sensitive (VVM2)"],
            ["Hepatitis B / Pentavalent", "0.5 mL IM thigh", "OVP 28 days", "Freeze-sensitive; shake test"],
            ["fIPV", "0.1 mL ID right arm", "OVP 28 days", "Freeze-sensitive; shake test not valid"],
            ["PCV", "0.5 mL IM thigh", "OVP 28 days", "Freeze-sensitive; shake test"],
            ["MR / JE", "0.5 mL SC", "4 hours after reconstitution", "Toxic shock if kept longer"],
            ["Td / DPT", "0.5 mL IM", "OVP 28 days", "Freeze-sensitive; Td least heat-sensitive"],
            ["HPV", "0.5 mL IM deltoid, single dose", "Single-dose vial", "Freeze-sensitive; upper basket"],
          ],
        },
        {
          heading: "Cold chain levels and equipment",
          columns: ["Level", "Equipment", "Temperature"],
          rows: [
            ["GMSD / state store", "Walk-in cooler and freezer", "+2 to +8 / -15 to -25 degrees C"],
            ["District store", "Large ILR, deep freezer", "+2 to +8 / -15 to -25 degrees C"],
            ["PHC cold chain point", "ILR and deep freezer", "+2 to +8 / -15 to -25 degrees C"],
            ["Session site", "Vaccine carrier, 4 conditioned ice packs", "+2 to +8 degrees C"],
          ],
        },
        {
          heading: "Cold chain failures - how to tell them apart",
          columns: ["Problem", "Detected by", "Action"],
          rows: [
            ["Heat exposure", "VVM stage 3-4", "Discard"],
            ["Freezing", "Shake test, freeze indicator", "Discard if test fails"],
            ["Light damage", "Not detectable", "Amber vials, shade"],
            ["Contamination after reconstitution", "Not visible", "4-hour discard rule"],
          ],
        },
      ],
      remember: [
        "**VVM shows heat, shake test shows freezing.**",
        "VVM **stage 3: square equals circle** - discard point.",
        "**OPV** most heat-sensitive; **Td** least; **HepB and Penta** most freeze-sensitive.",
        "PHC deep freezer **only freezes ice packs**.",
        "**28 days** open vial policy; **4 hours** for BCG, MR, JE.",
        "AFP stool: **2 samples, 24 hours apart, 14 days, 72 hours**.",
        "Ice packs in carriers must be **conditioned** - water sloshes.",
      ],
    },
  },
};

export default revision;
