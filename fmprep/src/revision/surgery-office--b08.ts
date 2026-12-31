import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-diabetic-perioperative": {
    checked: "2026-10",
    updated: [
      "ADA Standards of Care 2025 (Section 16): perioperative glucose 100-180 mg/dL, HbA1c under 8%, 75-80% basal insulin, hold metformin on the day.",
      "FDA 2022 / ACC/AHA 2024: SGLT2 inhibitors stopped 3 days before surgery (ertugliflozin 4 days), replacing day-of-surgery omission.",
      "Multisociety GLP-1 guidance 2024: most patients continue GLP-1 agonists with a 24-hour liquid diet; hold only in high-risk patients.",
      "CHEST 2022 perioperative antithrombotic guideline: no bridging for AF or DOACs; PAUSE-based DOAC interruption; CHA2DS2-VASc risk tiers.",
      "ACC/AHA 2024 perioperative guideline: specific reversal (idarucizumab, andexanet, 4-factor PCC) for urgent surgery.",
      "ESC 2022 non-cardiac surgery: elective surgery 6 months after elective PCI and 12 months after ACS; P2Y12 stop times.",
      "JBDS 2023 DKA guideline: euglycaemic DKA recognition and ketone-led treatment.",
    ],
    master: {
      heading: "Perioperative diabetes and anticoagulation - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Planned handling of glucose-lowering and antithrombotic drugs from decision to operate until back on usual treatment; glucose 100-180 mg/dL, no hypo or ketosis, no thrombosis or bleeding"],
        ["Epidemiology", "ICMR-INDIAB 2023: diabetes 11.4% (101 million); 10-15% of surgical inpatients; 1 in 10 anticoagulated patients needs interruption each year; RHD mechanical valves common in India"],
        ["Pathophysiology", "Stress hormones cause insulin resistance; insulin deficiency causes ketosis; glucose over 200 impairs neutrophils; SGLT2 causes euglycaemic DKA; GLP-1 delays gastric emptying"],
        ["Risk stratification", "Short vs long starvation (more than one missed meal); HbA1c over 8-8.5%; thrombotic risk high/moderate/low (CHEST 2022); procedural bleeding risk minimal/low-moderate/high"],
        ["Investigations", "HbA1c within 3 months, creatinine and CrCl, potassium, ECG, CBC, INR day -1, capillary glucose hourly, ketones if glucose over 216 mg/dL or on SGLT2"],
        ["Insulin", "Basal 80% (NPH 50-75%); premixed - halve morning dose; omit meal insulin while fasting; VRIII if long starvation"],
        ["Oral drugs", "Metformin hold on day (ADA) or continue if one meal missed (CPOC); SU omit; SGLT2 stop 3 days (ertugliflozin 4); GLP-1 mostly continue with liquid diet"],
        ["VRIII", "50 units regular insulin in 50 mL saline; 0.45% saline + 5% glucose + 0.15% KCl at 83 mL/h; continue basal; stop 30-60 min after first meal insulin"],
        ["Warfarin / acenocoumarol", "Stop 5 / 3 days; INR day -1, vitamin K 1-2 mg oral if 1.5 or more; restart 12-24 h after"],
        ["DOACs", "Xa inhibitors stop 1 day (low) or 2 days (high); dabigatran 1-4 days by CrCl; no bridging; restart 24 h or 48-72 h"],
        ["Bridging", "Only high thrombotic risk on VKA: enoxaparin 1 mg/kg SC BD from day -3, last dose 24 h before; BRIDGE trial - no benefit in AF, more bleeding"],
        ["Antiplatelets", "Continue aspirin; P2Y12 stop clopidogrel 5, ticagrelor 3-5, prasugrel 7 days; defer elective surgery 6 months after PCI, 12 after ACS"],
        ["Emergency reversal", "Warfarin: 4F-PCC 25-50 units/kg + vitamin K 5-10 mg IV (FFP 15 mL/kg if no PCC); dabigatran: idarucizumab 5 g; Xa: andexanet or PCC 50 units/kg"],
        ["Post-op and follow-up", "Ward target 140-180 mg/dL, basal plus correction not sliding scale alone; INR 5-7 days; SGLT2 restart when eating; NP-NCD enrolment"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diabetes on the day of surgery",
        caption: "Decide by starvation length, then monitor and transition back.",
        steps: [
          { label: "Pre-assessment: HbA1c, eGFR, complications", detail: "HbA1c over 8-8.5%: optimise first if safe to delay", tone: "decision" },
          { label: "SGLT2 inhibitor stopped 3 days before", detail: "Ertugliflozin 4 days; check ketones on admission", tone: "warn" },
          { label: "Short starvation (one missed meal or less)?", detail: "Basal 80%, halve premixed morning dose, omit SU and meal insulin", tone: "decision" },
          { label: "Long starvation or poor control: start VRIII", detail: "1 unit/mL regular insulin + substrate fluid 83 mL/h; continue basal" },
          { label: "Monitor capillary glucose", detail: "Hourly in theatre and recovery, 1-2 hourly on VRIII; target 100-180 mg/dL" },
          { label: "Treat glucose under 72 mg/dL", detail: "Oral 15-20 g glucose, or IV 20% glucose 75-100 mL; recheck 15 min", tone: "warn" },
          { label: "Eating again: meal insulin, stop VRIII 30-60 min later", detail: "Restart oral agents; SGLT2 only when eating and drinking normally", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Anticoagulant interruption by risk",
        caption: "Climb as the bleeding and thrombotic risk rise.",
        steps: [
          { label: "Minimal-bleeding procedure: continue anticoagulant", detail: "Warfarin INR in range (below 4 dental); DOAC - none missed for 1-3 simple extractions; else morning dose only", tone: "good" },
          { label: "DOAC, low-moderate bleeding risk: stop 1 day before", detail: "Restart 24 h after; no bridging" },
          { label: "DOAC, high bleeding risk: stop 2 days before", detail: "Dabigatran CrCl 30-49: 4 days; restart 48-72 h; neuraxial 72 h" },
          { label: "Warfarin, low or moderate thrombotic risk: stop 5 days", detail: "INR day -1, vitamin K 1-2 mg oral if 1.5 or more; no bridge", tone: "decision" },
          { label: "Warfarin, high thrombotic risk: stop 5 days and bridge", detail: "Enoxaparin 1 mg/kg BD from day -3, last dose 24 h pre-op", tone: "warn" },
          { label: "Emergency surgery: reverse", detail: "4F-PCC + vitamin K IV; idarucizumab 5 g for dabigatran", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Warfarin versus DOAC around surgery",
        columns: ["Feature", "Warfarin / acenocoumarol", "DOACs"],
        rows: [
          ["Half-life", "36-42 h / 8-11 h", "5-17 h"],
          ["Stop before surgery", "5 days / 3 days", "1-2 days (dabigatran up to 4)"],
          ["Pre-op test", "INR day before", "None routinely"],
          ["Bridging", "Only high thrombotic risk", "Never"],
          ["Restart", "12-24 h, usual dose", "24 h low risk, 48-72 h high risk"],
          ["Urgent reversal", "4F-PCC + vitamin K (FFP if no PCC)", "Idarucizumab (dabigatran); andexanet or PCC (Xa)"],
          ["Mechanical valve", "Drug of choice", "Contraindicated"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Perioperative diabetes care** keeps glucose at **100-180 mg/dL** without hypoglycaemia or ketosis.",
            "**Perioperative anticoagulation** balances procedural **bleeding risk** against **thrombotic risk** off treatment.",
            "**ICMR-INDIAB 2023**: diabetes in **11.4%** of Indian adults, about 101 million.",
            "Diabetic surgical patients stay up to **50% longer** and have more infection and kidney injury.",
            "About **1 in 10** anticoagulated patients needs an interruption every year.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Stress hormones** (catecholamines, cortisol, glucagon) cause insulin resistance and high glucose.",
            "Without insulin, lipolysis drives **ketosis**, so basal insulin is reduced, never stopped.",
            "Glucose above **200 mg/dL** weakens neutrophils and raises surgical site infection.",
            "**SGLT2 inhibitors** cause **euglycaemic DKA** with fasting and stress.",
            "**GLP-1 agonists** slow gastric emptying and raise aspiration risk.",
            "Warfarin half-life is about **40 hours**, so it is stopped **5 days** before.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Short starvation** (one missed meal or less): adjust usual drugs.",
            "**Long starvation** (more than one missed meal): start a **VRIII**.",
            "**High thrombotic risk**: mechanical mitral valve, stroke or VTE within 3 months, CHA2DS2-VASc 7-9.",
            "**Low thrombotic risk**: AF with CHA2DS2-VASc 1-4, VTE over 12 months ago.",
            "**Bleeding risk**: minimal (dental, cataract, skin), low-moderate (hernia), high (major, neuraxial, intracranial).",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**HbA1c** within 3 months; optimise if above **8-8.5%** when surgery can wait.",
            "**Creatinine with CrCl** guides metformin, SGLT2, DOAC timing and LMWH dose.",
            "**INR the day before**; give **vitamin K 1-2 mg orally** if 1.5 or more.",
            "No routine DOAC level after standard interruption (**PAUSE trial**).",
            "Check **blood ketones** if glucose is above 216 mg/dL or the patient takes an SGLT2 inhibitor.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Put the diabetic patient **first on the morning list** and keep fasting short.",
            "Give **80% of long-acting basal insulin**; halve the morning **premixed** dose.",
            "Omit **sulfonylureas** and meal-time insulin while fasting.",
            "Stop **SGLT2 inhibitors 3 days** before; ertugliflozin 4 days.",
            "Most **GLP-1 agonists** continue with a **24-hour clear-liquid diet**.",
            "Stop **warfarin 5 days** and **acenocoumarol 3 days** before; restart 12-24 hours after.",
            "Stop **Xa inhibitors 1-2 days** before by bleeding risk; never bridge a DOAC.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Bridge** only high thrombotic risk: **enoxaparin 1 mg/kg SC twice daily** from day -3.",
            "Give the **last enoxaparin dose 24 hours** before surgery.",
            "Restart LMWH **24 hours** after low-risk and **48-72 hours** after high-risk surgery.",
            "**BRIDGE trial**: bridging in AF gave no fewer strokes but more major bleeding.",
            "**Continue aspirin**; stop P2Y12 inhibitors only after cardiology agrees.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**VRIII**: 50 units regular insulin in 50 mL saline, titrated hourly, basal insulin continued.",
            "Substrate fluid: **0.45% saline with 5% glucose and potassium** at about 83 mL/h.",
            "Treat glucose under **72 mg/dL** with oral glucose or **IV 20% glucose 75-100 mL**.",
            "Ward target **140-180 mg/dL** with basal plus correction insulin, not sliding scale alone.",
            "Urgent warfarin reversal: **4-factor PCC plus vitamin K 5-10 mg IV**; FFP if PCC unavailable.",
            "Dabigatran reversal: **idarucizumab 5 g IV**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Type 1 diabetes**: never stop basal insulin or a pump without starting a VRIII.",
            "**Mechanical mitral valve**: always bridge; DOACs are contraindicated.",
            "**Neuraxial block**: wait 12 hours after prophylactic and 24 hours after therapeutic LMWH.",
            "**Recent stent**: defer elective surgery 6 months after elective PCI, 12 after ACS.",
            "**CKD**: prolong dabigatran interruption and halve LMWH when CrCl is under 30.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Euglycaemic DKA**: vomiting and acidosis with normal glucose on an SGLT2 inhibitor.",
            "**Hypoglycaemia** is masked by anaesthesia; check glucose in any drowsy patient.",
            "**Wound haematoma** follows LMWH restarted too early after high-risk surgery.",
            "**Spinal haematoma**: back pain and leg weakness after neuraxial block need MRI urgently.",
            "**Stroke or valve thrombosis** can follow unplanned interruption in high-risk patients.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **HbA1c above 8.5%**, type 1 diabetes, pumps or recent DKA to the diabetes team.",
            "Refer every **mechanical valve** and **recent stent** to cardiology before interruption.",
            "Write one **day -5 to day +3 calendar** for patient, surgeon and anaesthetist.",
            "Check **INR in 5-7 days** after restarting warfarin.",
            "Repeat **HbA1c at 3 months** and enrol under **NP-NCD**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around surgery",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Long-acting insulin (glargine, degludec)", "80% of usual SC dose", "Day before (evening) or day of surgery", "Never omit in type 1"],
            ["Premixed insulin 30/70", "Half the usual morning SC dose", "Day of surgery; usual evening dose if eating", "VRIII if long starvation"],
            ["SGLT2 inhibitors", "Usual oral dose stopped", "3 days before (ertugliflozin 4); restart when eating", "Euglycaemic DKA"],
            ["Metformin / sulfonylurea", "Usual oral dose withheld", "Day of surgery", "SU hypoglycaemia; metformin with contrast or AKI"],
            ["Regular insulin VRIII", "50 units in 50 mL saline IV, hourly titration", "Until eating; stop 30-60 min after meal insulin", "Hypoglycaemia, hypokalaemia"],
            ["Warfarin", "Usual oral dose stopped", "5 days before; restart 12-24 h after", "INR day -1; vitamin K 1-2 mg if 1.5 or more"],
            ["Apixaban / rivaroxaban", "Usual oral dose stopped", "1 day (low) or 2 days (high) before", "No bridging; 72 h before spinal"],
            ["Enoxaparin bridging", "1 mg/kg SC twice daily", "Day -3 to 24 h pre-op; restart 24-72 h after", "Bleeding, HIT; once daily if CrCl under 30"],
          ],
        },
        {
          heading: "Thrombotic risk and bridging",
          columns: ["Risk", "Valve", "AF", "VTE", "Bridge?"],
          rows: [
            ["High", "Any mitral, older aortic", "CHA2DS2-VASc 7-9, stroke within 3 months, rheumatic", "Within 3 months, severe thrombophilia", "Yes (VKA)"],
            ["Moderate", "Bileaflet aortic with risk factor", "CHA2DS2-VASc 5-6", "3-12 months, active cancer", "Usually no"],
            ["Low", "Bileaflet aortic, no risk factor", "CHA2DS2-VASc 1-4", "Over 12 months", "No"],
          ],
        },
        {
          heading: "Procedural bleeding risk",
          columns: ["Risk", "Examples", "Action"],
          rows: [
            ["Minimal", "1-3 dental extractions, cataract, skin excision", "Continue warfarin; DOAC continue for 1-3 extractions, else skip morning dose"],
            ["Low to moderate", "Hernia repair, laparoscopic cholecystectomy, arthroscopy", "DOAC stop 1 day; warfarin 5 days"],
            ["High", "Major abdominal, cancer, intracranial, spinal, TURP, neuraxial block", "DOAC stop 2 days (dabigatran up to 4); restart 48-72 h"],
          ],
        },
      ],
      remember: [
        "**Basal is reduced, never stopped** - 80% of the long-acting dose.",
        "**One meal missed: adjust; more than one: VRIII.**",
        "**SGLT2 = 3 days off, check ketones not just glucose.**",
        "**Target 140-180 mg/dL** - NICE-SUGAR ended tight control.",
        "**\"5-3-1-2\"**: warfarin 5 days, acenocoumarol 3, Xa inhibitor 1 (low risk) or 2 (high risk).",
        "**Bridge the valve, not the fibrillation.**",
        "**DOACs never need bridging.**",
        "**Aspirin stays; DAPT goes only with the cardiologist.**",
      ],
    },
  },
};

export default revision;
