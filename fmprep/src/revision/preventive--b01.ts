import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-vaccine-hesitancy-aefi": {
    checked: "2026-10",
    updated: [
      "WHO SAGE COVID-19 roadmap 2023-2024: further dose 6-12 months after last only for high-priority groups",
      "WHO TAG-CO-VAC 2025: JN.1 or LP.8.1 monovalent antigen",
      "U-WIN national rollout 2024 for UIP registration and due-list tracking",
      "WHO BeSD framework 2022 and IA2030 zero-dose focus for hesitancy measurement",
      "AstraZeneca Vaxzevria withdrawn worldwide May 2024",
      "ICMR 2023 and ICMR/AIIMS 2025: no link between COVID-19 vaccination and sudden deaths in young adults",
    ],
    master: {
      heading: "Vaccine hesitancy, AEFI and COVID-19 vaccination on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Hesitancy definition", "Delay in acceptance or refusal despite availability of services (SAGE 2014)"],
        ["Models", "3Cs: confidence, complacency, convenience; 5Cs add calculation, collective responsibility (Betsch 2018)"],
        ["Herd immunity", "HIT = 1 - 1/R0; measles about 95%; no herd immunity for tetanus"],
        ["Communication", "Presumptive recommendation, motivational interviewing, CASE, truth sandwich, never miss an opportunity"],
        ["AEFI definition", "Any untoward medical occurrence after immunisation, not necessarily caused by the vaccine (WHO/CIOMS 2012)"],
        ["AEFI by cause", "Product, quality defect, immunisation error, ISRR, coincidental"],
        ["India grading", "Minor, severe, serious (death, hospitalisation, disability, life-threatening, cluster, concern)"],
        ["Reporting", "Minor: monthly HMIS; serious/severe: DIO within 24 h on CRF; PCIF in 7 days; FCIF after district review"],
        ["Causality", "WHO 2019: A1-A4 consistent, B indeterminate, C coincidental, unclassifiable"],
        ["Anaphylaxis", "Adrenaline 1 mg/mL 0.01 mg/kg IM thigh, max 0.5 mg; repeat in 5 min; observe 30 min after every dose"],
        ["COVID-19 vaccines", "Covishield 12-16 wk, Covaxin 4-6 wk, Corbevax, ZyCoV-D (DNA), iNCOVACC (nasal), GEMCOVAC (mRNA)"],
        ["COVID-19 safety", "TTS (vector, anti-PF4), myocarditis (mRNA), GBS; defer 3 months after infection"],
        ["Challenges", "Scale, digital divide, supply, hesitancy, drop-out, wastage, equity; Har Ghar Dastak"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Serious AEFI: from session site to causality",
        steps: [
          { label: "Serious or severe AEFI recognised", detail: "Treat first: anaphylaxis gets adrenaline IM", tone: "warn" },
          { label: "Notify DIO within 24 hours", detail: "Case Reporting Form; retain vials in cold chain" },
          { label: "Preliminary investigation", detail: "PCIF within 7 days; samples to CDL Kasauli if quality suspected" },
          { label: "District AEFI committee review", detail: "Records, autopsy, lab results; FCIF", tone: "decision" },
          { label: "State/National causality assessment", detail: "WHO 2019: A, B, C or unclassifiable" },
          { label: "Corrective action and communication", detail: "Training for errors; open briefing to family and media", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Anaphylaxis at the vaccination site",
        steps: [
          { label: "Recognise: stridor, wheeze, hypotension, urticaria", detail: "Usually within 30 min", tone: "warn" },
          { label: "Supine, legs raised, call for help, airway", detail: "Oxygen if available" },
          { label: "Adrenaline 1 mg/mL IM anterolateral thigh", detail: "0.01 mg/kg; max 0.5 mg adult, 0.3 mg child; repeat every 5 min", tone: "decision" },
          { label: "IV access and fluid bolus", detail: "NS or RL 20 mL/kg" },
          { label: "Second-line drugs", detail: "Chlorpheniramine, hydrocortisone - never instead of adrenaline" },
          { label: "Refer and observe 12-24 h; report as serious AEFI", detail: "Biphasic reaction risk", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Collapse after vaccination: anaphylaxis or faint?",
        columns: ["Feature", "Anaphylaxis", "Vasovagal / ISRR"],
        rows: [
          ["Onset", "Minutes after injection", "Before or at injection"],
          ["Pulse", "Fast and weak", "Slow"],
          ["Skin", "Urticaria, flushing, angioedema", "Pale, sweaty"],
          ["Airway", "Stridor or wheeze", "Normal"],
          ["Lying flat", "No recovery", "Quick recovery"],
          ["Treatment", "Adrenaline IM", "Reassure, lie flat"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Vaccine hesitancy**: delay in acceptance or refusal of vaccines despite available services (SAGE 2014).",
            "WHO named hesitancy one of **ten threats to global health** in 2019.",
            "India full immunisation **76.4%** in NFHS-5; about 1.6 million zero-dose children in 2023.",
            "**AEFI**: any untoward medical occurrence after immunisation; causation not assumed.",
            "**Herd immunity threshold** = 1 - 1/R0; measles needs about 95% immune.",
            "Herd immunity does **not** protect against tetanus.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**3Cs**: confidence, complacency, convenience.",
            "**5Cs** (Betsch 2018) add calculation and collective responsibility; convenience becomes constraints.",
            "**BeSD** (WHO 2022): thinking and feeling, social processes, motivation, practical issues.",
            "Indian drivers: fever fear, **infertility rumours**, distrust, lost wages, migration.",
            "A badly handled serious AEFI damages **confidence** more than the event.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Local reactions** come from innate inflammation; aluminium vaccines given SC cause nodules.",
            "**Anaphylaxis** is IgE to gelatin, PEG or polysorbate; about 1 per million doses.",
            "**TTS** after vector vaccines: anti-PF4 antibodies activate platelets, like HIT without heparin.",
            "**Myocarditis** after mRNA vaccines: young males, second dose, within a week.",
            "**ISRR**: stress reaction to injection; syncope, hyperventilation, mass psychogenic illness.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "By cause: **product, quality defect, immunisation error, ISRR, coincidental**.",
            "**Immunisation errors** are preventable: non-sterile injection, wrong diluent, stale measles vaccine.",
            "India grading: **minor, severe, serious**.",
            "**Serious**: death, hospitalisation, disability, life-threatening, cluster or community concern.",
            "A **cluster** usually means immunisation error or ISRR, not the vaccine.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**HHE**: limp, pale, unresponsive within 48 hours of DTP; not a contraindication to more doses.",
            "**BCG adenitis**: node over 1.5 cm; aspirate if fluctuant, never incise.",
            "Febrile seizure 6-12 days after MR; thrombocytopenia about 1 in 30 000.",
            "**TTS** signs 4-42 days after dose: severe headache, seizures, leg swelling, petechiae.",
            "Anaphylaxis versus faint: **fast pulse and urticaria** versus slow pulse and pallor.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Report serious AEFI to **DIO within 24 hours** on the CRF.",
            "**PCIF within 7 days**; FCIF after district committee review.",
            "Keep suspect vials cold; send to **CDL Kasauli** if quality defect suspected; autopsy in deaths.",
            "**Causality** (WHO 2019): A consistent, B indeterminate, C coincidental, unclassifiable.",
            "Suspected TTS: platelets under 150 000 and **D-dimer** over 4 times normal; CT or MR venography.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**AEFI kit** at every session; observe all recipients for 30 minutes.",
            "Anaphylaxis: **adrenaline 0.01 mg/kg IM** in the thigh, maximum 0.5 mg; repeat every 5 minutes.",
            "Antihistamine and hydrocortisone are **second-line only**.",
            "Fever: **paracetamol 15 mg/kg** when needed, not routinely before vaccination.",
            "Syncope: lie flat; vaccinate adolescents **seated**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Covishield **12-16 weeks** apart; Covaxin 4-6 weeks; precaution dose at 6 months.",
            "Covaxin for 15-18 years (January 2022); **Corbevax** for 12-14 years (March 2022).",
            "**ZyCoV-D**: first DNA vaccine; **iNCOVACC**: first intranasal; **GEMCOVAC**: Indian mRNA.",
            "Pregnant women eligible from **July 2021**; lactating women from May 2021.",
            "Defer **3 months** after COVID-19 recovery or monoclonal antibody therapy.",
            "TTS: **no heparin, no platelets**; give IVIG 1 g/kg for 2 days and fondaparinux.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Use a **presumptive recommendation** and motivational interviewing for hesitant parents.",
            "**CASE**: corroborate, about me, science, explain and advise.",
            "Use the **truth sandwich**: fact, myth once, why wrong, fact again.",
            "Track drop-outs with ASHA due lists and **U-WIN** reminders.",
            "Document refusal and revisit; never dismiss the family from care.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO SAGE 2023-24**: further COVID-19 dose 6-12 months after last, only for high-priority groups.",
            "**WHO 2025**: JN.1 or LP.8.1 antigen for updated vaccines.",
            "**U-WIN** national rollout 2024 for all UIP vaccines.",
            "AstraZeneca **withdrew Vaxzevria** worldwide in May 2024.",
            "**ICMR 2023**: no excess sudden deaths in young adults after COVID-19 vaccination.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for AEFI",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adrenaline 1 mg/mL", "0.01 mg/kg IM thigh; max 0.5 mg adult, 0.3 mg child", "Repeat every 5 min", "Tachycardia; first-line in anaphylaxis"],
            ["NS or RL", "20 mL/kg IV", "Repeat if hypotensive", "Overload in heart disease"],
            ["Chlorpheniramine", "0.2 mg/kg IV/IM; adult 10 mg", "Single dose", "Sedation; second-line"],
            ["Hydrocortisone", "4 mg/kg IV; adult 200 mg", "Single dose", "Slow onset; second-line"],
            ["Paracetamol", "15 mg/kg oral", "6-hourly as needed, 1-2 days", "No routine prophylaxis"],
            ["IVIG (TTS)", "1 g/kg IV", "2 days", "Avoid heparin and platelet transfusion"],
          ],
        },
        {
          heading: "AEFI by cause",
          columns: ["Category", "Example", "Preventable"],
          rows: [
            ["Vaccine product", "BCG adenitis, TTS, VAPP", "No"],
            ["Quality defect", "Incompletely inactivated lot", "Yes"],
            ["Immunisation error", "Abscess, TSS from stale MR, wrong diluent", "Yes"],
            ["ISRR", "Syncope, mass psychogenic illness", "Partly"],
            ["Coincidental", "Pneumonia, SIDS", "Not applicable"],
          ],
        },
        {
          heading: "India AEFI reporting",
          columns: ["Grade", "Example", "Timeline"],
          rows: [
            ["Minor", "Fever, local pain", "Monthly HMIS"],
            ["Severe", "Febrile seizure, HHE, recovered anaphylaxis", "DIO within 24 h; PCIF 7 days"],
            ["Serious", "Death, hospitalisation, cluster, community concern", "DIO within 24 h; PCIF 7 days; FCIF; causality"],
          ],
        },
      ],
      remember: [
        "**PQ ESC**: Product, Quality, Error, Stress, Coincidence.",
        "**HIT = 1 - 1/R0**: measles 95%, polio about 80-85%.",
        "Serious AEFI: **24 hours** to DIO, **7 days** for PCIF.",
        "Never discard the **suspect vial**.",
        "Stale reconstituted measles vaccine causes **toxic shock syndrome**.",
        "TTS: **anti-PF4**; no heparin, give IVIG.",
        "First DNA vaccine **ZyCoV-D**; first nasal **iNCOVACC**.",
      ],
    },
  },
};

export default revision;
