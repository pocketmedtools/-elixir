import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-scorpion-sting": {
    checked: "2026-10",
    updated: [
      "Harrison's 22nd edition (2025): alpha-1 blockade for Mesobuthus syndrome; Fab antivenom only for Centruroides neurotoxicity.",
      "Early scorpion antivenom plus prazosin in grade 2-3 (BMJ 2011 adult trial; Arch Dis Child 2014 paediatric trial).",
      "NAPSE 2024 (MoHFW) covers snakebite only; scorpion sting has no national programme or notification.",
      "Early CPAP/NIV for pulmonary oedema in line with ESC heart failure guideline 2021 and 2023 update.",
      "Obsolete: lytic cocktail, insulin-glucose infusion, routine steroids, nifedipine and atropine.",
    ],
    master: {
      heading: "Scorpion sting envenomation - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Local and systemic toxicity from Buthidae scorpion venom; in India Mesobuthus (Hottentotta) tamulus, the Indian red scorpion"],
        ["Epidemiology", "1.2 million stings, over 3000 deaths a year worldwide; Konkan, Saurashtra, Rajasthan, South India; children worst; mortality 30% fell to under 1% with prazosin"],
        ["Mechanism", "Alpha-toxins delay sodium channel inactivation - catecholamine and acetylcholine flood (autonomic storm)"],
        ["Why pulmonary oedema", "Alpha-1 vasoconstriction raises afterload plus catecholamine myocarditis - LV failure"],
        ["Grading (Bawaskar)", "1 local pain; 2 autonomic storm; 3 pulmonary oedema, shock, myocarditis; 4 CNS or multi-organ"],
        ["Key signs", "Severe local pain, sweating, vomiting, salivation, priapism, cold extremities, hypertension, crackles"],
        ["Differentials", "Organophosphate (miosis, fasciculations), krait (painless, paralysis), viper (swelling, non-clotting), anaphylaxis, MI"],
        ["Investigations", "ECG, chest X-ray, echo, troponin, glucose, potassium, ABG, 20WBCT normal, CT brain if CNS signs"],
        ["Grade 1 care", "Lignocaine 2% 1-2 mL at site, paracetamol, observe 6 h (child 12-24 h)"],
        ["Grade 2 care", "Prazosin 30 microgram/kg (adult 500 microgram) oral; repeat 3 h, then 6-hourly until warm dry peripheries; SAV early"],
        ["Grade 3-4 care", "Oxygen, CPAP, nitroglycerin or nitroprusside if BP good; dobutamine if hypotensive; ventilation, anticonvulsants"],
        ["Never", "Atropine, beta-blockers, tourniquet, incision, routine steroids or diuretics"],
        ["Prevention", "Shake footwear and bedding, boots, torch, raised cot, clear debris; prazosin stocked at PHC"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Scorpion sting: assess and grade",
        caption: "Regrade every 30-60 minutes for the first 6 hours.",
        steps: [
          { label: "Sting: time, site, scorpion colour and size", detail: "Ask about atropine or tourniquet given elsewhere" },
          { label: "Local pain only?", detail: "Grade 1: lignocaine, paracetamol, observe 6 h", tone: "decision" },
          { label: "Sweating, vomiting, priapism, cold extremities?", detail: "Grade 2: prazosin now, then admit", tone: "warn" },
          { label: "Crackles, low SpO2, hypotension, ECG change?", detail: "Grade 3: HDU or ICU", tone: "warn" },
          { label: "Seizures, coma, focal deficit?", detail: "Grade 4: ICU, CT brain", tone: "warn" },
          { label: "Warm dry peripheries, normal BP and pulse", detail: "Discharge after 6 h stable off prazosin", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder by grade",
        steps: [
          { label: "First aid", detail: "Cold compress, immobilise; no tourniquet or incision", tone: "neutral" },
          { label: "Analgesia", detail: "2% lignocaine 1-2 mL infiltration; paracetamol 15 mg/kg", tone: "neutral" },
          { label: "Prazosin", detail: "30 microgram/kg (adult 500 microgram) at 0 and 3 h, then 6-hourly", tone: "good" },
          { label: "Scorpion antivenom", detail: "3 vials (30 mL) IV early in grade 2-3; adrenaline ready", tone: "good" },
          { label: "Pulmonary oedema, BP good", detail: "Oxygen, CPAP, nitroglycerin 5-20 microgram/min or nitroprusside", tone: "warn" },
          { label: "Pulmonary oedema, BP low", detail: "Dobutamine 5-15 microgram/kg/min, then prazosin", tone: "warn" },
          { label: "Ventilation and ICU", detail: "Refractory hypoxaemia, coma, seizures", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Scorpion sting versus look-alikes",
        columns: ["Feature", "Scorpion (red)", "Organophosphate", "Krait bite"],
        rows: [
          ["Local pain", "Severe, burning", "None", "Minimal"],
          ["Pupils", "Usually dilated", "Pinpoint", "Ptosis, fixed later"],
          ["Peripheries", "Cold, clammy", "Sweaty, warm", "Normal"],
          ["Muscles", "No paralysis", "Fasciculations, weakness", "Descending paralysis"],
          ["Key drug", "Prazosin", "Atropine, oxime", "ASV, ventilation"],
          ["Atropine", "Harmful", "Life-saving", "With neostigmine only"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Scorpion sting envenomation is toxicity from **Buthidae** venom injected by the tail sting.",
            "In India the dangerous species is the **Indian red scorpion**, Mesobuthus (Hottentotta) tamulus.",
            "About **1.2 million stings** and over 3000 deaths occur worldwide each year.",
            "Indian hotspots: Konkan, Saurashtra, Rajasthan, Andhra, Telangana, Karnataka and Tamil Nadu.",
            "**Children** are most severely affected because venom per kilogram is higher.",
            "Prazosin cut Konkan mortality from about **30% to under 1%**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Venom alpha-toxins **delay sodium channel inactivation**, so nerves keep firing.",
            "Nerve endings and adrenal medulla release **catecholamines and acetylcholine**: the autonomic storm.",
            "Alpha-1 vasoconstriction raises afterload; catecholamines injure the myocardium directly.",
            "The result is **LV failure and pulmonary oedema**, the main cause of death.",
            "**Atropine** unmasks the adrenergic storm and worsens pulmonary oedema.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Bawaskar grade 1**: local pain and paraesthesia only.",
            "**Grade 2**: autonomic storm without heart failure: sweating, vomiting, priapism, cold extremities.",
            "**Grade 3**: pulmonary oedema, hypotension, arrhythmia or myocarditis.",
            "**Grade 4**: seizures, coma, stroke or multi-organ failure.",
            "**Cold extremities** mark the switch from grade 1 to grade 2.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Immediate **severe burning pain** with little swelling and no necrosis.",
            "Systemic signs start within minutes to 4 hours; most complications appear within **6 hours**.",
            "Vomiting is often first, then sweating, salivation, lacrimation and **priapism**.",
            "Hypertension and tachycardia may later give way to **hypotension** and shock.",
            "Crackles and pink frothy sputum mean **pulmonary oedema**, grade 3.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Organophosphate**: pinpoint pupils, fasciculations and low cholinesterase; atropine helps there.",
            "**Krait bite**: painless bite with ptosis and descending paralysis.",
            "**Viper bite**: marked swelling, bleeding and non-clotting 20WBCT.",
            "**Anaphylaxis**: urticaria, wheeze and warm hypotension; treat with IM adrenaline.",
            "**Acute MI**: no sting, regional rather than global wall-motion abnormality.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is clinical; **never delay prazosin** for a test.",
            "**ECG**: tall T waves, ST changes, QTc prolongation, ectopics.",
            "**Chest X-ray** for pulmonary oedema; **echo** shows global LV hypokinesia.",
            "Troponin rises in myocarditis; glucose high and potassium often low.",
            "CT brain for seizures, coma or focal weakness.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "First aid: cold compress, immobilise; **no tourniquet, incision or suction**.",
            "Pain: **2% lignocaine 1-2 mL** at the site plus paracetamol.",
            "Grade 2 or worse: **prazosin 30 microgram/kg** (adult 500 microgram) by mouth.",
            "Repeat prazosin at **3 hours**, then 6-hourly until peripheries are warm and dry.",
            "Keep supine after the first dose because of **first-dose hypotension**.",
            "Give the first dose at the PHC, then refer by 108.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Scorpion antivenom** 3 vials IV early in grade 2-3 speeds recovery; keep adrenaline ready.",
            "Pulmonary oedema with good BP: oxygen, **CPAP**, nitroglycerin or nitroprusside.",
            "Pulmonary oedema with low BP: **dobutamine** 5-15 microgram/kg/min first.",
            "Furosemide only if overloaded; most patients are **volume-depleted**.",
            "Ventilate for refractory hypoxaemia, coma or seizures; midazolam for fits.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: observe 12-24 hours; SAV plus prazosin recovered faster in the JIPMER trial.",
            "**Pregnancy**: treat as any adult; maternal shock is the main fetal threat.",
            "**Elderly or cardiac patients**: watch for acute coronary syndrome and atrial fibrillation.",
            "**Diabetes**: expect catecholamine hyperglycaemia; insulin only if persistently high.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Red flags: **cold extremities**, priapism, breathlessness, hypotension, seizures, prior atropine.",
            "Complications: pulmonary oedema, shock, arrhythmia, stroke, pancreatitis.",
            "Antivenom can cause anaphylaxis and **serum sickness** at 5-14 days.",
            "Discharge after 6 hours stable off prazosin with warm peripheries and normal ECG.",
            "Prevention: shake footwear, use boots and a torch, sleep on a raised cot.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in scorpion sting",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 2% plain", "1-2 mL local infiltration or digital block", "Single dose, repeat once", "Toxicity above 3 mg/kg (US label 4.5)"],
            ["Prazosin", "30 microgram/kg (adult 500 microgram) oral or NG", "Repeat at 3 h, then 6-hourly till warm peripheries", "First-dose hypotension; not XL tablets"],
            ["Scorpion antivenom", "3 vials (30 mL) IV in saline", "Single early course", "Anaphylaxis, serum sickness"],
            ["Nitroglycerin", "5-20 microgram/min IV infusion", "Until oedema settles", "Hypotension, headache"],
            ["Dobutamine", "5-15 microgram/kg/min IV infusion", "Titrate to BP and perfusion", "Arrhythmia; correct volume first"],
            ["Midazolam", "0.2 mg/kg IM (max 10 mg)", "Once, repeat if fits persist", "Respiratory depression"],
          ],
        },
        {
          heading: "Bawaskar grading",
          columns: ["Grade", "Features", "Treatment"],
          rows: [
            ["1", "Local pain only", "Lignocaine, paracetamol, observe 6 h"],
            ["2", "Autonomic storm, cold extremities", "Prazosin, SAV, admit"],
            ["3", "Pulmonary oedema, shock, myocarditis", "Add vasodilator or dobutamine, CPAP, ICU"],
            ["4", "CNS involvement, multi-organ failure", "Ventilation, anticonvulsants, ICU"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Discriminating feature", "Treatment"],
          rows: [
            ["Scorpion sting", "Severe pain, cold peripheries, priapism", "Prazosin"],
            ["Organophosphate", "Miosis, fasciculations, low cholinesterase", "Atropine, oxime"],
            ["Krait bite", "Painless, ptosis, paralysis", "ASV, ventilation"],
            ["Viper bite", "Swelling, bleeding, non-clotting blood", "ASV"],
            ["Anaphylaxis", "Urticaria, wheeze, warm shock", "IM adrenaline"],
          ],
        },
      ],
      remember: [
        "Red scorpion, cold hands, give prazosin - never atropine.",
        "Prazosin: 30 microgram/kg, repeat at 3 hours, then 6-hourly.",
        "Death is from **pulmonary oedema** due to catecholamine myocarditis.",
        "Priapism after a sting means systemic envenoming.",
        "Antivenom plus prazosin beats prazosin alone for speed of recovery.",
        "Pain without swelling: scorpion; swelling and bleeding: viper; painless paralysis: krait.",
        "Low BP pulmonary oedema: dobutamine; good BP: nitroglycerin; diuretics rarely.",
      ],
    },
  },
};

export default revision;
