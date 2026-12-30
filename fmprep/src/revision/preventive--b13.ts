import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-screening-schedule-adult": {
    checked: "2026-12",
    updated: [
      "USPSTF 2025: DXA for all women aged 65 or more and younger postmenopausal women at risk; men insufficient evidence",
      "USPSTF 2024: mammography every 2 years from 40 to 74",
      "CSI 2024: first lipid profile at about 18; lipoprotein(a) once",
      "Endocrine Society 2024: no routine vitamin D testing in healthy adults",
      "Labour Codes 2025: free annual health check-up for workers above 40",
    ],
    master: {
      heading: "Periodic health examination in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Planned preventive visit for a well adult; services chosen by age, sex and risk"],
        ["Evidence", "Cochrane 2019: RR for death 1.00; more diagnoses, no fewer deaths"],
        ["Harm", "20 tests give a 64% chance of a false alarm; cascade; overdiagnosis"],
        ["Risk grouping", "Average, raised, high or genetic; CBAC from 30; CVD score from 40"],
        ["18-29", "BP, BMI, tobacco, alcohol, mood, HIV once, lipids once, HPV catch-up"],
        ["30-39", "NP-NCD: BP and glucose yearly; oral, breast and cervix every 5 years"],
        ["40-64", "CVD risk, mammography talk, FIT from 45, zoster and pneumococcal at 50"],
        ["65 and over", "Falls, vision, hearing, medicines, DXA in women"],
        ["Avoid", "Tumour markers, whole-body scan, TMT, vitamin D, routine TSH and uric acid"],
        ["Counsel", "5As for tobacco, activity, salt, alcohol; safety"],
        ["Follow-up", "Named contact, date, confirmatory test, recall interval"],
        ["Refer", "Lump, ulcer over 2 weeks, bleeding, positive FIT, BP 180/110 with symptoms"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Adult asks for a full body check-up",
        steps: [
          { label: "Any symptom or red flag?", detail: "Weight loss, bleeding, lump, cough 2 weeks or more: diagnose, do not screen", tone: "decision" },
          { label: "Assess risk", detail: "Age, sex, family history, tobacco, alcohol, BMI, waist, CBAC from 30" },
          { label: "Check BP, mouth, BMI and waist", detail: "BP 140/90 or more: confirm on another day" },
          { label: "Choose tests from the age-sex table", detail: "Glucose from 30, CVD risk from 40, FIT from 45, DXA in women from 65" },
          { label: "Decline low-value tests", detail: "Tumour markers, whole-body scan, TMT, vitamin D", tone: "warn" },
          { label: "Vaccinate and counsel today", detail: "One or two behaviours with the 5As" },
          { label: "Written plan and recall date", detail: "Named person gives the results", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "What is added at each age",
        steps: [
          { label: "18 years", detail: "BP, BMI, tobacco, alcohol, mood, one lipid profile" },
          { label: "30 years", detail: "Yearly BP and glucose; oral, breast and cervix every 5 years" },
          { label: "40 years", detail: "CVD risk, eye check, mammography discussion" },
          { label: "45 years", detail: "Colorectal screening to 75 where available" },
          { label: "50 years", detail: "Pneumococcal and zoster vaccines; low-dose CT talk in heavy smokers" },
          { label: "65 years", detail: "DXA in women; falls, vision, hearing, medicines" },
          { label: "Over 75 years", detail: "Individualise; stop most cancer screening", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Package check-up against periodic health examination",
        columns: ["Point", "Commercial package", "Periodic health examination"],
        rows: [
          ["Basis", "Same list for all", "Age, sex and risk"],
          ["Main content", "Blood tests and scans", "BP, counselling, vaccines, few tests"],
          ["Evidence", "No fall in deaths", "Each item has its own evidence"],
          ["Main harm", "False alarms and cascades", "Small, explained beforehand"],
          ["Follow-up", "Report handed over", "Named contact and recall date"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Periodic health examination**: planned preventive visit for a well adult, chosen by age, sex and risk.",
          "**Cochrane 2019**: general checks give RR 1.00 for death, with more diagnoses.",
          "Individual services **do work**: BP, glucose, cervix, breast, bowel, tobacco advice.",
          "Best strategy is **selective, risk-based and opportunistic**.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Raised risk**: tobacco, obesity, previous GDM, PCOS, early family disease, HIV.",
          "**CBAC** score above 4 means priority, but everyone aged 30 and over is screened.",
          "Use a **cardiovascular risk score** from 40; charts under-call young South Asians.",
          "**Genetic risk** needs specialist surveillance, not the ordinary schedule.",
        ] },
        { title: "Clinical features", points: [
          "Ask about **red flags first**; any symptom means diagnosis, not screening.",
          "Take family history with **age at diagnosis**.",
          "Use **PHQ-2** (3 or more is positive) and **AUDIT-C**.",
          "Ask about contraception, STI risk, violence, falls, safety, vaccines and medicines.",
        ] },
        { title: "Examination", points: [
          "**BP from 18 years** is grade A; confirm 140/90 or more on another day.",
          "**BMI 23** is overweight and **25** obese; waist limits are 90 cm men, 80 cm women.",
          "**Oral examination** matters most in tobacco and areca users.",
          "Routine rectal and bimanual examination have **no screening value**.",
        ] },
        { title: "Investigations", points: [
          "**Glucose** from 30 in India; USPSTF screens overweight adults at 35-70.",
          "**Lipids** at about 18, non-fasting is fine; lipoprotein(a) once.",
          "**Cervix**: VIA every 5 years at 30-65, or HPV DNA where available.",
          "**Mammography** every 2 years at 40-74 where quality is assured.",
          "**FIT or colonoscopy** at 45-75; any positive FIT needs colonoscopy.",
          "**DXA** for all women aged 65 or more.",
          "**PSA** only after shared decision at 55-69.",
        ] },
        { title: "Complications and red flags", points: [
          "**Twenty tests** give a 64% chance of at least one false alarm.",
          "**Avoid** tumour markers, whole-body scans, treadmill tests and vitamin D levels.",
          "Low prevalence means **low PPV**: 8% at 1% prevalence with a 90/90 test.",
          "Harms are **cascade testing, overdiagnosis**, cost and worry.",
        ] },
        { title: "Treatment - first line", points: [
          "Use the **5As** for one or two behaviours only.",
          "Give **due vaccines** the same day.",
          "**Folic acid 400 microgram** daily before conception.",
          "Consider a **statin** by cardiovascular risk; do not start aspirin at 60 or over.",
        ] },
        { title: "Special groups", points: [
          "**Workers above 40**: free annual check-up by law since November 2025.",
          "**HIV**: cervical screening from 25 and TB symptom screen each visit.",
          "**Over 75**: function, falls, medicines and vaccines first.",
          "**Limited life expectancy** removes the benefit of cancer screening.",
        ] },
        { title: "Referral and follow-up", points: [
          "**Same day**: BP 180/110 with symptoms, ill with high glucose, suicidal intent.",
          "**Within a week**: oral ulcer over 2 weeks, hard breast lump, visible cervical lesion.",
          "Normal BP under 40: recheck in **3-5 years**; yearly from 40.",
          "Every test needs a **named person and date** for the result.",
        ] },
        { title: "Latest updates", points: [
          "**USPSTF 2024**: mammography starts at 40. **USPSTF 2025**: DXA advice confirmed.",
          "**CSI 2024**: first Indian national lipid guideline.",
          "**HPV vaccine** national programme for girls aged 14 began in February 2026.",
        ] },
      ],
      tables: [
        {
          heading: "Preventive drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Folic acid", "400 microgram oral daily; 5 mg if high risk", "1 month before conception to 12 weeks", "Check B12 if anaemic"],
            ["Atorvastatin", "10-20 mg oral daily", "Long term by CVD risk", "Myalgia; avoid in pregnancy"],
            ["Aspirin", "75 mg oral daily, selected people", "Do not start at 60 or over", "Bleeding"],
            ["Nicotine gum", "2 mg or 4 mg", "12 weeks with taper", "Hiccups; chew and park"],
            ["Varenicline", "Build up to 1 mg twice daily", "12 weeks", "Nausea, vivid dreams; CKD dose"],
          ],
        },
        {
          heading: "Age-sex table",
          columns: ["Age", "Everyone", "Women", "Men"],
          rows: [
            ["18-29", "BP, BMI, tobacco, mood, lipids once", "Contraception, folic acid", "Safety, alcohol"],
            ["30-39", "BP and glucose yearly, oral every 5 years", "VIA and breast examination every 5 years", "Tobacco"],
            ["40-64", "CVD risk, FIT from 45, vaccines at 50", "Mammography; DXA if risk", "PSA talk from 55"],
            ["65 and over", "Falls, senses, medicines", "DXA for all", "AAA scan once if ever smoked"],
          ],
        },
        {
          heading: "Low-value tests and their right use",
          columns: ["Test", "Problem", "Right use"],
          rows: [
            ["Vitamin D", "No proven benefit", "Osteomalacia, malabsorption, CKD"],
            ["Tumour markers", "False positives and negatives", "Follow-up of known cancer"],
            ["Treadmill test", "False positives", "Symptoms with intermediate risk"],
            ["Whole-body scan", "Incidental findings, radiation", "A clear clinical question"],
          ],
        },
      ],
      remember: [
        "**ABCDE**: Assess risk, Body measurements, Cancer screening, Doses, Education.",
        "**18 pressure, 35 sugar, 40 breast, 45 bowel**: USPSTF starting ages.",
        "**India 30**: BP, sugar, mouth, breast, cervix.",
        "**RR 1.00**: general check-ups do not cut deaths.",
        "**A symptom ends screening.**",
        "**Positive FIT means colonoscopy.**",
        "**65 means bones** for every woman.",
      ],
    },
  },
};

export default revision;
