import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-paraquat-aluminium-phosphide": {
    checked: "2026-10",
    updated: [
      "National Suicide Prevention Strategy (MoHFW 2022): pesticide means restriction and mental health follow-up after self-poisoning",
      "WHO LIVE LIFE (2021) and WHO 2023: bans of highly hazardous pesticides as a core suicide-prevention intervention",
      "Paraquat immunosuppression not routine after the negative Sri Lankan RCT (Gawarammana 2018)",
      "ELSO 2023 and recent reviews: VA-ECMO as a bridge in poison-induced refractory cardiogenic shock, including AlP",
    ],
    master: {
      heading: "Aluminium phosphide and paraquat poisoning: what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "AlP: grain fumigant releasing phosphine; paraquat: bipyridyl herbicide; both no antidote, high fatality"],
        ["Burden", "AlP leading fatal suicidal poison in north India (CFR 40-80%); paraquat CFR 50-90%; poison about a quarter of Indian suicides (NCRB)"],
        ["AlP mechanism", "Phosphine blocks cytochrome c oxidase; oxidative stress; toxic myocarditis, vasodilatation"],
        ["Paraquat mechanism", "Redox cycling to superoxide; polyamine uptake into pneumocytes; oxygen worsens injury"],
        ["AlP features", "Vomiting, garlic odour, conscious, fluid-refractory shock, acidosis, arrhythmia"],
        ["Paraquat features", "Oral ulcers (paraquat tongue), AKI at 24-72 h, late breathlessness and fibrosis"],
        ["Bedside tests", "Silver nitrate turns black (phosphine); urine dithionite turns blue (paraquat)"],
        ["Severity", "AlP: SBP under 90, pH under 7.2, HCO3 under 15; paraquat: 20/40 mg/kg, Proudfoot, SIPP"],
        ["Decontamination", "AlP: early KMnO4 lavage (unit protocol), coconut oil, charcoal; paraquat: charcoal or Fuller's earth 1-2 g/kg"],
        ["ICU care AlP", "Echo-guided fluids, noradrenaline plus dobutamine, bicarbonate, dialysis, magnesium, NAC, ECMO"],
        ["ICU care paraquat", "No oxygen unless SpO2 under 90%, fluids, dialysis for AKI, palliative care; no routine immunosuppression"],
        ["Mistakes", "Atropine for AlP; reassuring a well-looking paraquat patient; routine oxygen"],
        ["Follow-up and prevention", "Psychiatric review, MLC, Tele MANAS 14416, locked storage, pesticide bans (NSPS 2022)"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected AlP or paraquat ingestion: diagnosis",
        steps: [
          { label: "History, container, time, amount", detail: "Wheat pill / celphos or herbicide bottle" },
          { label: "ABC, IV line, ECG, glucose, blood gas", tone: "neutral" },
          { label: "Garlic odour, shock, acidosis?", detail: "Silver nitrate paper turns black: phosphine", tone: "decision" },
          { label: "Oral ulcers, AKI, late hypoxia?", detail: "Urine dithionite blue: paraquat; navy = severe", tone: "decision" },
          { label: "Grade severity", detail: "AlP: SBP under 90, pH under 7.2; paraquat: dose, SIPP", tone: "warn" },
          { label: "Refer to ICU with dialysis", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "AlP shock: escalation ladder",
        steps: [
          { label: "Early decontamination", detail: "KMnO4 1:10,000 lavage per unit, coconut oil, charcoal" },
          { label: "Cautious fluid challenge", detail: "Guided by echo or CVP; avoid overload" },
          { label: "Noradrenaline", detail: "Target MAP 65 mmHg or more", tone: "decision" },
          { label: "Add dobutamine; bicarbonate for pH under 7.15", detail: "Magnesium, NAC, high-dose insulin adjuncts" },
          { label: "Dialysis for refractory acidosis or AKI", tone: "warn" },
          { label: "IABP or VA-ECMO bridge", detail: "Myocarditis reversible after 24-48 h", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "AlP versus paraquat",
        columns: ["Feature", "Aluminium phosphide", "Paraquat"],
        rows: [
          ["Toxic agent", "Phosphine gas", "Paraquat ion"],
          ["Mechanism", "Cytochrome c oxidase block", "Redox cycling, superoxide"],
          ["Target organ", "Heart (shock, arrhythmia)", "Lung (fibrosis), kidney"],
          ["Time to death", "Mostly under 24 h", "1-4 days or 2-3 weeks"],
          ["Bedside test", "Silver nitrate black", "Dithionite blue"],
          ["Oxygen", "Give as needed", "Only if SpO2 under 90%"],
          ["Key support", "Vasopressors, bicarbonate, ECMO", "Adsorbent, dialysis, palliation"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Aluminium phosphide** is a grain fumigant; a 3 g tablet releases about 1 g phosphine.",
            "Fatal AlP dose is about **150-500 mg**; case-fatality is 40-80%.",
            "**Paraquat** is a bipyridyl herbicide; 10-20 mL of 20% concentrate can kill.",
            "Poisoning causes about **a quarter of suicides** in India (NCRB ADSI 2022).",
            "Neither poison has an **antidote**; care is decontamination and organ support.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Phosphine blocks **cytochrome c oxidase**, causing ATP failure and lactic acidosis.",
            "AlP causes **toxic myocarditis** plus vasodilatation, so shock resists fluids.",
            "Paraquat **redox-cycles**, using NADPH to make superoxide repeatedly.",
            "Pneumocytes take up paraquat through the **polyamine pump**, so lungs fail.",
            "Extra **oxygen** feeds paraquat superoxide production and speeds fibrosis.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "AlP: vomiting, thirst, **garlic odour**, patient conscious until late.",
            "AlP: **refractory shock**, Kussmaul breathing, arrhythmias and QTc prolongation.",
            "Paraquat: burning mouth, **pseudomembrane on tongue**, vomiting.",
            "Paraquat: AKI at 24-72 h, then **late breathlessness** over 3-14 days.",
            "A paraquat patient who looks well on day 1 may still die.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Silver nitrate paper** turns black with phosphine; gastric aspirate beats breath.",
            "**Urine dithionite** turns blue with paraquat; navy blue means poor prognosis.",
            "Blood gas: **pH under 7.2** or bicarbonate under 15 marks severe AlP.",
            "ECG, echo, magnesium, glucose, creatinine and LFT at baseline.",
            "Serial chest X-ray and creatinine for 2-3 weeks in paraquat.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Do not induce vomiting; protect the airway and transfer by 108.",
            "AlP: early **KMnO4 1:10,000 lavage** in many Indian units; evidence is limited.",
            "AlP: coconut oil or liquid paraffin and activated charcoal are reasonable adjuncts.",
            "Paraquat: **activated charcoal or Fuller's earth 1-2 g/kg** as early as possible.",
            "Paraquat: give oxygen only if **SpO2 under 90%**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "AlP: cautious fluids by echo, then **noradrenaline**, add dobutamine.",
            "Give **sodium bicarbonate** for pH under about 7.15; dialyse refractory acidosis.",
            "Magnesium for low levels or torsades; **NAC** and high-dose insulin as adjuncts.",
            "**VA-ECMO** or balloon pump can bridge reversible AlP myocarditis.",
            "Paraquat: fluids, dialysis for AKI; immunosuppression not routine after 2018 RCT.",
            "Plan **palliative care** early for massive paraquat ingestion.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "AlP deaths are mostly in **24 hours** from shock and arrhythmia.",
            "Later AlP deaths: ARDS, AKI, DIC, liver failure.",
            "Paraquat: multi-organ failure in 1-4 days or **fibrosis** in 2-3 weeks.",
            "Red flags: SBP under 90, pH under 7.2, arrhythmia, falling SpO2.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer every case to an **ICU with dialysis**, with the container.",
            "Register as **MLC** and inform police as required.",
            "Psychiatric assessment and safety plan before discharge; **Tele MANAS 14416**.",
            "Advise locked storage of pesticides away from the home.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NSPS 2022** targets 10% lower suicide mortality by 2030, including pesticide restriction.",
            "WHO LIVE LIFE: banning **highly hazardous pesticides** is a core intervention.",
            "ECMO is now an accepted bridge for poison-induced cardiogenic shock (ELSO 2023).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in AlP and paraquat poisoning",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Activated charcoal", "1 g/kg orally (max 50 g); paraquat 1-2 g/kg", "Single early dose", "Aspiration; avoid with ileus"],
            ["Fuller's earth", "1-2 g/kg as 15% suspension", "Single early dose", "Constipation"],
            ["Noradrenaline", "0.05-0.5 microgram/kg/min IV", "Titrate to MAP 65", "Arrhythmia, ischaemia"],
            ["Dobutamine", "2.5-20 microgram/kg/min IV", "While low output", "Tachyarrhythmia"],
            ["Sodium bicarbonate", "1-2 mEq/kg IV", "Repeat by blood gas", "Hypernatraemia, overload"],
            ["Magnesium sulphate", "2 g IV over 10 min for torsades", "Repeat by level", "Hypotension; caution in AKI"],
          ],
        },
        {
          heading: "Severity markers",
          columns: ["Poison", "Marker", "Poor sign"],
          rows: [
            ["AlP", "Systolic BP", "Under 90 mmHg"],
            ["AlP", "Blood gas", "pH under 7.2, HCO3 under 15"],
            ["Paraquat", "Dose", "Over 20 mg/kg; over 40 fulminant"],
            ["Paraquat", "Urine dithionite", "Navy blue"],
            ["Paraquat", "SIPP", "Over 10"],
          ],
        },
        {
          heading: "Differential of pesticide poisoning",
          columns: ["Poison", "Key clue", "Test"],
          rows: [
            ["Aluminium phosphide", "Garlic odour, refractory shock", "Silver nitrate black"],
            ["Organophosphate", "Miosis, secretions", "Low cholinesterase"],
            ["Paraquat", "Oral ulcers, late hypoxia", "Dithionite blue"],
            ["Yellow phosphorus", "Liver failure day 2-4", "LFT, INR"],
          ],
        },
      ],
      remember: [
        "**AlP: phosphine blocks complex IV** - conscious, garlic, refractory shock.",
        "**Black for phosphine, blue for paraquat.**",
        "**Paraquat: oxygen is poison** unless SpO2 is under 90%.",
        "**20/40 rule**: paraquat under 20 mg/kg survives, over 40 mg/kg fulminant.",
        "No atropine for AlP; it is not an organophosphate.",
        "Alive and stable at 48 hours after AlP usually means survival.",
        "Population fix: **lock it up, ban it**.",
      ],
    },
  },
  "emergency-corrosive-hydrocarbon-ingestion": {
    checked: "2026-10",
    updated: [
      "CT-first grading in severe adult caustic ingestion (Chirica, Lancet 2017 and later reviews): absent wall enhancement predicts surgery",
      "AACT/EAPCCT position statements: no ipecac, no routine lavage, charcoal useless in corrosives and hydrocarbons",
      "ESPGHAN/ESGE 2017: symptom-based endoscopy in children after accidental ingestion",
      "National Suicide Prevention Strategy (MoHFW 2022) and kerosene-free PDS with PM Ujjwala Yojana LPG (2016-2023)",
    ],
    master: {
      heading: "Corrosive and hydrocarbon ingestion: what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Corrosive: acid or alkali (pH under 2 or over 12) causing GI necrosis; hydrocarbon: petroleum products whose main danger is aspiration"],
        ["Indian burden", "Adult intentional acid ingestion; commonest cause of benign oesophageal and pyloric stricture in young adults; kerosene in toddlers"],
        ["Acid vs alkali", "Acid: coagulation necrosis, eschar, stomach; alkali: liquefaction necrosis, deep, oesophagus"],
        ["Healing phases", "Necrosis days 1-4, weakest wall days 3-14, stricture from week 3"],
        ["Clinical", "Drooling, dysphagia, stridor, haematemesis; normal lips do not exclude oesophageal burn"],
        ["Investigations", "ABG, erect X-ray for free air, endoscopy 12-48 h (Zargar), CECT in severe adults"],
        ["Zargar", "0 normal, 1 oedema, 2a superficial, 2b deep/circumferential, 3a focal necrosis, 3b extensive necrosis"],
        ["First aid", "Four no's: no emesis, lavage, charcoal, neutralisation; airway, nil by mouth, PPI, opioid"],
        ["Grade-based care", "0-1 diet; 2a soft diet; 2b-3 nasojejunal feeding, ICU; perforation or CT III surgery"],
        ["Hydrocarbon", "Aspiration pneumonitis; observe 6 h, chest X-ray; oxygen, no steroids, no antibiotics"],
        ["Sniffing death", "Catecholamine-sensitised myocardium; beta-blocker for VT, avoid adrenaline"],
        ["Late complications", "Stricture 3-8 weeks, pyloric stenosis, carcinoma (surveil from 15-20 years)"],
        ["Prevention", "No drink-bottle storage, acid-sale rules (Supreme Court 2013), LPG, NSPS 2022"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Corrosive ingestion: first 48 hours",
        steps: [
          { label: "Airway check: stridor, hoarseness, drooling", detail: "Early intubation under direct vision", tone: "warn" },
          { label: "Four no's", detail: "No emesis, lavage, charcoal or neutralisation", tone: "warn" },
          { label: "Nil by mouth, IV fluids, IV PPI, opioid", detail: "Pantoprazole 40 mg IV 12-hourly; morphine 0.1 mg/kg" },
          { label: "Erect X-ray: free air?", detail: "Yes: surgery", tone: "decision" },
          { label: "Severe adult: CECT", detail: "No wall enhancement: resection", tone: "decision" },
          { label: "Endoscopy 12-48 h, Zargar grade", detail: "Avoid days 5-15" },
          { label: "Grade-based diet and follow-up", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Management by Zargar grade",
        root: "Endoscopy at 12-48 hours",
        arms: [
          { label: "Grade 0-1", tone: "good", steps: ["Oral diet in 24-48 h", "Discharge", "No stricture expected"] },
          { label: "Grade 2a", tone: "neutral", steps: ["Soft diet", "PPI", "Short stay"] },
          { label: "Grade 2b-3a", tone: "decision", steps: ["Nil by mouth, nasojejunal feeding", "ICU or HDU", "Contrast swallow at 3 weeks", "Dilatation from 3-6 weeks"] },
          { label: "Grade 3b / CT grade III", tone: "warn", steps: ["Watch for perforation", "Emergency oesophagectomy or gastrectomy", "High mortality"] },
        ],
      },
      {
        kind: "flow",
        heading: "Hydrocarbon (kerosene) ingestion",
        steps: [
          { label: "No emesis, no lavage, no charcoal", tone: "warn" },
          { label: "Remove soiled clothes, wash skin" },
          { label: "Symptoms: cough, tachypnoea, low SpO2?", tone: "decision" },
          { label: "Asymptomatic: observe 6 h", detail: "SpO2 and chest X-ray at 6 h; normal = discharge", tone: "good" },
          { label: "Symptomatic: admit", detail: "Oxygen, salbutamol, CPAP or ventilation; no steroids or antibiotics" },
          { label: "VT after solvent sniffing", detail: "Beta-blocker; avoid adrenaline", tone: "warn" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Corrosives** are acids or alkalis with pH under 2 or over 12.",
            "In India, adults usually drink **acids** (toilet cleaner, battery acid) intentionally.",
            "Corrosive stricture is the commonest **benign stricture** in young Indian adults.",
            "**Kerosene** is a classic accidental poison in toddlers, stored in drink bottles.",
            "Hydrocarbon danger is **aspiration**, not gut absorption.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Acid**: coagulation necrosis with eschar; stomach antrum worst hit.",
            "**Alkali**: liquefaction necrosis; deep oesophageal injury continues for hours.",
            "Wall is **weakest at days 3-14**; strictures form from week 3.",
            "Kerosene's low viscosity lets it spread into lungs and **dissolve surfactant**.",
            "Halogenated solvents **sensitise the heart** to catecholamines, causing VF.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Drooling, dysphagia, odynophagia, chest or epigastric pain after corrosives.",
            "**Stridor or hoarseness** means laryngeal injury; plan the airway now.",
            "**Normal lips** do not exclude a burnt oesophagus.",
            "Kerosene: cough or choking at ingestion signals aspiration; symptoms within 6 hours.",
            "Perforation: surgical emphysema, peritonitis, fever and shock.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Blood gas, lactate, renal function, coagulation; calcium in hydrofluoric acid.",
            "**Erect X-ray** for free air at arrival.",
            "**Endoscopy at 12-48 hours**; avoid days 5-15.",
            "**CECT** in severe adults; absent wall enhancement means transmural necrosis.",
            "Kerosene: **chest X-ray at 6 hours** with pulse oximetry.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Four no's**: no emesis, no lavage, no charcoal, no neutralisation.",
            "Early intubation by an expert if stridor; never a blind NG tube.",
            "Nil by mouth, IV fluids, **IV pantoprazole** and opioid analgesia.",
            "Irrigate eyes and skin with water for at least 15-30 minutes.",
            "Asymptomatic kerosene child: observe 6 hours, discharge if X-ray normal.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Grade 0-1: diet in 24-48 hours; grade 2a: soft diet.",
            "Grade 2b-3: **nasojejunal feeding** or jejunostomy, ICU care.",
            "Perforation or **CT grade III**: emergency resection.",
            "**Steroids not recommended** for adult stricture prevention.",
            "Hydrocarbon pneumonitis: oxygen, salbutamol, CPAP; no steroids, no prophylactic antibiotics.",
            "Hydrofluoric acid: **calcium gluconate** IV and gel.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Stricture** at 3-8 weeks; acids also cause gastric outlet obstruction.",
            "Oesophageal **carcinoma** risk rises 1000-3000-fold after 15-40 years.",
            "Red flags: stridor, haematemesis, free air, acidosis, hypoxia.",
            "Kerosene: pneumatocoele, pneumothorax, ARDS.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer intentional ingestions to a centre with endoscopy, CT and surgery.",
            "Contrast swallow at 3 weeks; **dilatation** from 3-6 weeks.",
            "Surveillance endoscopy from 15-20 years, every 1-3 years.",
            "Psychiatric review, MLC and **Tele MANAS 14416** after intentional ingestion.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**CT-first** grading for severe adult ingestion guides surgery decisions.",
            "Children: symptom-based endoscopy (ESPGHAN/ESGE 2017).",
            "Acid sale rules (Supreme Court 2013) and **LPG under Ujjwala** reduce exposures.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in corrosive and hydrocarbon ingestion",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pantoprazole", "40 mg IV 12-hourly", "While nil by mouth", "Headache, diarrhoea"],
            ["Morphine", "0.1 mg/kg IV titrated", "As needed", "Respiratory depression"],
            ["Calcium gluconate 10%", "10-20 mL IV slowly (HF acid)", "Repeat by calcium, ECG", "Extravasation, bradycardia"],
            ["Salbutamol", "2.5-5 mg nebulised", "4-6 hourly", "Tachycardia, low potassium"],
            ["Esmolol", "500 microgram/kg IV, then 50-300 microgram/kg/min", "Titrate to rhythm", "Hypotension, bradycardia"],
            ["Dexamethasone", "0.15-0.6 mg/kg IV for airway oedema", "Short course", "Not for adult stricture prevention"],
          ],
        },
        {
          heading: "Zargar grading",
          columns: ["Grade", "Finding", "Outcome"],
          rows: [
            ["0-1", "Normal or oedema, hyperaemia", "Heals, diet early"],
            ["2a", "Superficial ulcers, erosions", "Heals"],
            ["2b", "Deep or circumferential ulcers", "Stricture 70-100%"],
            ["3a", "Scattered small necrosis", "Stricture 70-100%"],
            ["3b", "Extensive necrosis", "Perforation, surgery, death"],
          ],
        },
        {
          heading: "Acid versus alkali versus kerosene",
          columns: ["Feature", "Acid", "Alkali", "Kerosene"],
          rows: [
            ["Necrosis / injury", "Coagulation", "Liquefaction", "Chemical pneumonitis"],
            ["Organ", "Stomach", "Oesophagus", "Lung"],
            ["Late problem", "Pyloric stenosis", "Stricture, cancer", "Pneumatocoele"],
            ["Key test", "Endoscopy, CT", "Endoscopy, CT", "Chest X-ray at 6 h"],
          ],
        },
      ],
      remember: [
        "**Four no's**: emesis, lavage, charcoal, neutralisation.",
        "**Acid-Coagulation-Stomach; Alkali-Liquefaction-Oesophagus.**",
        "Endoscopy **12-48 h**; never days 5-15.",
        "**Zargar 2b** or worse means stricture.",
        "**CHAMP** hydrocarbons are systemic: Camphor, Halogenated, Aromatic, Metals, Pesticides.",
        "Kerosene: **6 hours, X-ray, SpO2** - then home if normal.",
        "Sniffer with VT: **beta-blocker, not adrenaline**.",
      ],
    },
  },
};

export default revision;
