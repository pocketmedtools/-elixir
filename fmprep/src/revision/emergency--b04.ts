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
};

export default revision;
