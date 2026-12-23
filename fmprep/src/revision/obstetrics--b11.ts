import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-nutrition-obesity-pregnancy": {
    checked: "2026-10",
    updated: [
      "NICE NG247 (2025): raised BMI alone needs only 400 microgram folic acid; RCOG 2018 had advised 5 mg at BMI 30 or more",
      "MHRA (2025): stop semaglutide 2 months and tirzepatide 1 month before conception",
      "ICMR-NIN Dietary Guidelines 2024 with ICMR-NIN 2020 nutrient needs",
      "NFHS-6 (2023-24): overweight or obese women 30.7%, up from 24.0%",
    ],
    master: {
      heading: "Obesity and nutrition in pregnancy on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Obesity: BMI 30 or more (25 or more for Indians); thin: under 18.5"],
        ["Burden", "NFHS-6: 30.7% of women overweight or obese; NFHS-5: 52.2% of pregnant women anaemic"],
        ["Weight gain", "Thin 12.5-18, normal 11.5-16, overweight 7-11.5, obese 5-9 kg"],
        ["Extra food", "350 kcal/day in 2nd and 3rd trimesters; 600 kcal/day in early lactation"],
        ["Extra protein", "9.5 g/day in 2nd, 22 g/day in 3rd trimester"],
        ["Supplements", "Folic acid 400 microgram, IFA for 180 days, calcium 500 mg + D3 twice daily"],
        ["Folic acid 5 mg", "Past NTD, diabetes, antiepileptics, haemolytic anaemia"],
        ["Risks to mother", "GDM, pre-eclampsia, VTE, caesarean, PPH, wound infection"],
        ["Risks to baby", "NTD, macrosomia, shoulder dystocia, stillbirth, later obesity"],
        ["Tests", "BMI, BP with large cuff, early glucose test, DIPSI at 24-28 weeks, growth scans"],
        ["Birth plan", "Hospital with theatre; anaesthetic review at BMI 40; no caesarean for obesity alone"],
        ["After birth", "Early walking, LMWH by score, breastfeeding help, weight plan"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Booking visit: from BMI to plan",
        steps: [
          { label: "Measure height, weight and BP", detail: "Large cuff if arm is over 33 cm" },
          { label: "Which BMI group?", detail: "Under 18.5, normal, 25-29.9, 30 or more", tone: "decision" },
          { label: "Set the weight target", detail: "12.5-18, 11.5-16, 7-11.5 or 5-9 kg" },
          { label: "Test glucose now", detail: "DIPSI at booking and 24-28 weeks; 140 mg/dL or more is GDM" },
          { label: "Score pre-eclampsia and VTE risk", detail: "Aspirin 150 mg at night if high risk", tone: "decision" },
          { label: "Give diet plan and supplements", detail: "Folic acid, IFA, calcium with D3", tone: "good" },
          { label: "BMI 35 or more: plan hospital birth", detail: "Anaesthetic review at BMI 40 or more", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Care steps in maternal obesity",
        steps: [
          { label: "Before conception", detail: "Lose 5-10% weight, folic acid, stop GLP-1 drugs" },
          { label: "Pregnancy: diet and walking", detail: "Gain 5-9 kg, 150 minutes activity a week" },
          { label: "Screen and prevent", detail: "Glucose, BP, growth scans, aspirin if indicated" },
          { label: "Labour: be ready", detail: "Early IV line, oxytocin 10 IU IM, dystocia drill", tone: "warn" },
          { label: "After birth", detail: "Early walking; enoxaparin 40-80 mg SC by weight if at risk", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Too little versus too much weight gain",
        columns: ["Point", "Too little", "Too much"],
        rows: [
          ["Causes", "Hyperemesis, TB, food shortage", "Excess calories, inactivity, oedema"],
          ["Mother", "Anaemia, infection", "GDM, caesarean, weight retention"],
          ["Baby", "Small, preterm", "Large, birth injury"],
          ["Action", "Extra food, look for illness", "Check BP and urine first, then diet"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Maternal obesity** is a booking BMI of **30 or more**; for Indians use **25 or more**.",
            "**Undernutrition** is a BMI under 18.5 or an arm circumference under 23 cm.",
            "**30.7% of Indian women** are overweight or obese (NFHS-6).",
            "Over **half of pregnant women** were anaemic in NFHS-5.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Early pregnancy stores fat; late pregnancy makes the mother **insulin resistant** to feed the baby.",
            "Fat tissue adds more insulin resistance, so **GDM** appears earlier.",
            "Inflamed vessels impair the placenta, causing **pre-eclampsia**.",
            "High glucose and lipids make the baby grow too large.",
            "Both small and large babies have more **diabetes and hypertension** as adults.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Thin**: gain 12.5-18 kg. **Normal**: gain 11.5-16 kg.",
            "**Overweight**: gain 7-11.5 kg. **Obese**: gain 5-9 kg.",
            "Only 0.5-2 kg should be gained in the **first trimester**.",
            "These targets use WHO BMI groups; no agreed Asian version exists.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask pre-pregnancy weight, 24-hour diet, food taboos, snoring and past GDM or clots.",
            "Ask about **slimming injections** and bariatric surgery.",
            "Look for pallor, goitre and **acanthosis nigricans**.",
            "Use a **large BP cuff**; a small cuff reads high.",
            "**Sudden gain with swelling** means pre-eclampsia until excluded.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**DIPSI 75 g** at first visit and at 24-28 weeks; **140 mg/dL or more** is GDM.",
            "Obese women also need **fasting glucose or HbA1c** at booking.",
            "Do an anomaly scan at 18-20 weeks and **growth scans** if BMI is over 35.",
            "After gastric bypass, use **home glucose checks**, not a glucose drink.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Add **350 kcal a day** from the second trimester; none in the first.",
            "**Folic acid 400 microgram** from before conception to 12 weeks.",
            "**Folic acid 5 mg** for past NTD, diabetes, antiepileptics or haemolytic anaemia.",
            "**IFA** daily for 180 days in pregnancy and 180 days after birth.",
            "**Calcium 500 mg with D3** twice daily, 2 hours apart from iron.",
            "Walk or exercise **150 minutes a week**; do not diet to lose weight.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Plan hospital birth with theatre and blood when BMI is **35 or more**.",
            "**Anaesthetic review** at BMI 40 or more.",
            "Obesity alone is **not a reason for caesarean**.",
            "Give **cefazolin 2 g**, or 3 g if she weighs 120 kg or more.",
            "Start early walking and weight-based **enoxaparin** if VTE risk is high.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Stop **semaglutide 2 months** and tirzepatide 1 month before conception.",
            "Delay pregnancy **12-24 months** after bariatric surgery.",
            "Strict vegetarians need **vitamin B12**.",
            "Thin women get **Anganwadi take-home ration**, TB screening and growth checks.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Mother: GDM, pre-eclampsia, clots, caesarean, PPH and wound infection.",
            "Baby: neural tube defects, large size, shoulder dystocia and **stillbirth**.",
            "Refer for gain over 1 kg a week with high BP, or weight loss over 5%.",
            "**Breathlessness or calf swelling** means VTE until excluded.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE 2025**: a high BMI alone does not need 5 mg folic acid.",
            "**MHRA 2025**: use contraception with GLP-1 drugs; add condoms with tirzepatide and the pill.",
            "WHO keeps **IFA as standard**; multiple micronutrients only in research.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and supplements",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Folic acid", "400 microgram oral daily; 5 mg if high risk", "Before conception to 12 weeks", "Hides B12 deficiency"],
            ["IFA", "60 mg iron + 500 microgram FA oral daily", "180 days before and after birth", "Nausea, constipation, black stools"],
            ["Calcium + D3", "500 mg + 250 IU oral twice daily", "14 weeks to 6 months after birth", "2 hours apart from iron"],
            ["Aspirin", "150 mg oral at night", "12 to 36 weeks", "Only if high pre-eclampsia risk"],
            ["Enoxaparin", "40, 60 or 80 mg SC daily by weight", "10 days after birth or longer", "Bleeding; adjust in renal failure"],
            ["Albendazole", "400 mg oral", "Once, 2nd trimester", "Not in 1st trimester"],
          ],
        },
        {
          heading: "Weight gain targets",
          columns: ["BMI", "Total gain", "Per week after 13 weeks"],
          rows: [
            ["Under 18.5", "12.5-18 kg", "About 0.5 kg"],
            ["18.5-24.9", "11.5-16 kg", "About 0.4 kg"],
            ["25-29.9", "7-11.5 kg", "About 0.3 kg"],
            ["30 or more", "5-9 kg", "About 0.2 kg"],
          ],
        },
        {
          heading: "Abnormal weight gain",
          columns: ["Pattern", "Think of", "Test"],
          rows: [
            ["Sudden, with swelling", "Pre-eclampsia", "BP, urine protein"],
            ["Large uterus", "Twins, polyhydramnios", "Ultrasound"],
            ["Tired and cold", "Hypothyroidism", "TSH"],
            ["Loss with vomiting", "Hyperemesis", "Ketones, electrolytes"],
            ["Loss with cough", "Tuberculosis", "Sputum NAAT"],
          ],
        },
      ],
      remember: [
        "**18, 16, 11.5, 9**: upper weight-gain limits from thin to obese.",
        "**Eat twice as well, not for two.**",
        "**Day 28** closes the neural tube; start folic acid before conception.",
        "**MOTHER** for obesity risks: Macrosomia, Operative birth, Thrombosis, Hypertension, Elevated glucose, Retained weight.",
        "**350 in pregnancy, 600 in lactation** (extra kcal a day).",
        "**Iron and calcium: never together.**",
        "**Obesity alone is never the reason for caesarean.**",
      ],
    },
  },
  "obstetrics-puerperal-sepsis": {
    checked: "2026-10",
    updated: [
      "RCOG Green-top 64 (December 2024) replaces 64a and 64b",
      "NICE NG255 (November 2025): separate sepsis guideline for pregnant and recently pregnant people",
      "Surviving Sepsis Campaign 2026: early-warning scores preferred over qSOFA for screening",
      "APT-Sepsis trial (NEJM 2025): FAST-M with infection prevention cut severe infection outcomes by 32%",
    ],
    master: {
      heading: "Puerperal sepsis on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Genital tract infection from membrane rupture or labour to day 42, with 2 or more WHO signs"],
        ["WHO signs", "Pelvic pain, 38.5 C or more, abnormal discharge, foul smell, slow involution"],
        ["Burden", "About 11% of maternal deaths"],
        ["Organisms", "Mixed E. coli, streptococci, anaerobes; group A streptococcus is the killer"],
        ["Risk factors", "Caesarean, long labour, membranes ruptured over 18 h, retained tissue, anaemia, unclean birth"],
        ["Signs", "Day 2-5 fever, soft tender uterus, foul lochia"],
        ["Danger signs", "SBP 90 or less, RR 25 or more, confusion, low urine"],
        ["Tests", "Blood culture, lactate, CBC, creatinine, swabs, ultrasound"],
        ["Antibiotics", "Clindamycin 600 mg IV 8-hourly + gentamicin 5 mg/kg daily"],
        ["Bundle", "FAST-M: Fluids, Antibiotics, Source, Transfer, Monitor"],
        ["No response at 72 h", "Abscess, retained tissue, resistance, thrombophlebitis"],
        ["Prevention", "Six cleans, few examinations, caesarean and forceps prophylaxis, home visits"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "FAST-M: first hour in suspected puerperal sepsis",
        steps: [
          { label: "Fever or unwell within 42 days of birth", detail: "Take full vitals and mental state" },
          { label: "Any danger sign?", detail: "SBP 90 or less, RR 25 or more, confusion", tone: "decision" },
          { label: "Fluids", detail: "500 mL crystalloid fast, then reassess; up to 30 mL/kg in 3 hours" },
          { label: "Antibiotics within 1 hour", detail: "Ampicillin 2 g + gentamicin 5 mg/kg + metronidazole 500 mg IV", tone: "warn" },
          { label: "Source control", detail: "Retained tissue, abscess, wound" },
          { label: "Transfer", detail: "FRU with theatre and blood; phone ahead; send the baby too" },
          { label: "Monitor every 15-30 minutes", detail: "Pulse, BP, RR, SpO2, urine 0.5 mL/kg/h or more", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Fever not settling after 72 hours",
        steps: [
          { label: "Re-examine from head to toe", detail: "Breast, wound, chest, loins, calves" },
          { label: "Check cultures and doses", detail: "Add ampicillin for Enterococcus if not given" },
          { label: "Ultrasound of the pelvis", detail: "Retained tissue or abscess", tone: "decision" },
          { label: "Contrast CT or MRI", detail: "Deep abscess, vein thrombosis, wound breakdown" },
          { label: "Treat the cause", detail: "Evacuate, drain, or add enoxaparin 1 mg/kg 12-hourly", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Group A streptococcus versus ordinary endometritis",
        columns: ["Point", "Group A streptococcus", "Mixed endometritis"],
        rows: [
          ["Onset", "Within 48 hours", "Day 2-5"],
          ["Lochia", "Scanty, often no smell", "Foul"],
          ["Pain", "Severe, out of proportion", "Uterine tenderness"],
          ["Course", "Shock in hours", "Settles in 48-72 hours"],
          ["Drugs", "Penicillin + clindamycin, consider IVIG", "Clindamycin + gentamicin"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Puerperal sepsis** is genital tract infection from membrane rupture or labour to **day 42**.",
            "WHO needs two of: pelvic pain, **fever 38.5 C or more**, abnormal discharge, foul smell, slow involution.",
            "**Puerperal pyrexia** is 38 C or more on two of the first 10 days, excluding day 1.",
            "It causes about **11% of maternal deaths**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Infection is **mixed**: E. coli, streptococci and anaerobes.",
            "**Group A streptococcus** kills fastest, often within 48 hours of birth.",
            "**Caesarean** is the biggest risk factor.",
            "Others: long labour, membranes ruptured over 18 hours, many examinations and **retained tissue**.",
            "Anaemia, diabetes and unclean birth add risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The **placental site** is an open wound filled with clot.",
            "Germs climb from the vagina into the decidua and then the muscle.",
            "Spread by lymph, tubes or veins gives parametritis, peritonitis or **septic clots**.",
            "Streptococcal toxins cause shock before pus forms.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Fever, chills, lower abdominal pain and **foul lochia on days 2-5**.",
            "The uterus is **soft, tender and large for the day**.",
            "Vomiting or diarrhoea may be the first sign of **streptococcal sepsis**.",
            "Always examine **breasts, wound, loins, chest, calves and the baby**.",
            "Danger signs: **SBP 90 or less, RR 25 or more, confusion**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Engorgement**: both breasts, days 2-4, fever under 24 hours.",
            "**Mastitis**: one breast, red wedge, after the first week.",
            "**Wound infection**: days 4-7. **Pyelonephritis**: loin pain.",
            "**Septic thrombophlebitis**: fever despite 3-5 days of correct antibiotics.",
            "In India always test for **malaria and dengue**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Take **blood cultures and lactate**, but never delay the antibiotic.",
            "White count up to **25,000 can be normal** after birth.",
            "**Creatinine over 1.0 mg/dL** or lactate over 2 mmol/L means organ stress.",
            "**Ultrasound** finds retained tissue; CT or MRI if fever persists.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Clindamycin 600 mg IV 8-hourly plus gentamicin 5 mg/kg daily.**",
            "Alternative: ampicillin, gentamicin and metronidazole IV.",
            "Stop when **afebrile for 24-48 hours**; no oral course is needed in simple cases.",
            "At a health centre give the **first dose, then refer**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Give **30 mL/kg crystalloid in 3 hours** if BP is low, in small boluses.",
            "**Norepinephrine** is the first vasopressor; keep MAP at 65 mmHg.",
            "**Remove retained tissue** and drain pus early.",
            "Streptococcus: **penicillin plus clindamycin**, and consider IVIG in toxic shock.",
            "Septic thrombophlebitis: add **LMWH**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Shock, AKI, ARDS, DIC, peritonitis and secondary PPH.",
            "Later: **infertility, ectopic pregnancy**, pelvic pain and Asherman syndrome.",
            "**Severe pain with dusky skin** means necrotising fasciitis; call the surgeon.",
            "Do not insert an **IUCD** (WHO category 4).",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**RCOG 2024** and **NICE 2025** give new maternal sepsis guidelines.",
            "**APT-Sepsis 2025**: FAST-M with hand hygiene cut severe outcomes by 32%.",
            "**SSC 2026**: use early-warning scores, not qSOFA alone.",
            "Azithromycin 2 g in labour cut maternal sepsis in the **A-PLUS trial**; resistance is a concern.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in puerperal sepsis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Clindamycin", "600 mg IV 8-hourly", "Until afebrile 24-48 h", "Diarrhoea, C. difficile"],
            ["Gentamicin", "5 mg/kg IV daily", "With clindamycin", "Kidney and ear damage"],
            ["Ampicillin", "2 g IV 6-hourly", "Until afebrile 48 h", "Penicillin allergy"],
            ["Metronidazole", "500 mg IV 8-hourly", "With ampicillin + gentamicin", "Metallic taste"],
            ["Meropenem", "1 g IV 8-hourly", "Severe sepsis; review at 48 h", "Seizures; lowers valproate"],
            ["Benzylpenicillin", "4 million units IV 4-hourly", "Usually 10-14 days for group A strep", "Allergy"],
          ],
        },
        {
          heading: "Fever after birth by day",
          columns: ["Day", "Likely cause", "Clue"],
          rows: [
            ["0-2", "Group A streptococcus", "Pain and shock"],
            ["2-4", "Engorgement", "Both breasts full"],
            ["2-5", "Endometritis, urine infection", "Foul lochia; loin pain"],
            ["4-7", "Wound infection", "Red, gaping wound"],
            ["3-7", "Septic thrombophlebitis", "Fever despite antibiotics"],
            ["After 7", "Mastitis", "Red wedge in one breast"],
          ],
        },
        {
          heading: "Who needs prophylaxis",
          columns: ["Birth", "Antibiotic"],
          rows: [
            ["Caesarean", "Cefazolin 2 g IV before incision; add azithromycin 500 mg IV if in labour"],
            ["Forceps or vacuum", "Amoxicillin-clavulanate 1.2 g IV once"],
            ["Manual removal, 3rd-4th degree tear", "Single IV dose"],
            ["Simple episiotomy", "None"],
          ],
        },
      ],
      remember: [
        "**FAST-M**: Fluids, Antibiotics, Source, Transfer, Monitor.",
        "**Clinda + genta** for the postpartum uterus.",
        "**Penicillin kills, clindamycin stops the toxin.**",
        "**RR of 25 is never normal**; a white count of 20,000 may be.",
        "**Fever over 72 hours on treatment: PART** - Pus, Another source, Resistant organism, Thrombophlebitis or retained tissue.",
        "**Six cleans**: hands, perineum, surface, blade, tie, cord.",
        "**Semmelweis 1847**: hand washing stopped childbed fever.",
      ],
    },
  },
};

export default revision;
