import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-rational-prescribing-interactions": {
    checked: "2026-10",
    updated: [
      "AGS Beers Criteria (2023): warfarin not first-line for AF/VTE; warfarin-cotrimoxazole, ciprofloxacin and macrolide interactions listed.",
      "STOPP/START version 3 (2023): 190 criteria for deprescribing in older adults.",
      "CDSCO gazette (August 2024): 156 irrational fixed-dose combinations banned.",
      "WHO AWaRe classification (2023) and UNGA AMR declaration (2024): 70% Access antibiotic use by 2030.",
      "NMC Professional Conduct Regulations (2023): generic prescribing clause, kept in abeyance.",
      "UCPMP (2024): pharma gifts and hospitality to doctors banned.",
      "FSRH CEU (2022) and WHO MEC: DMPA or copper IUCD with rifampicin; LNG 3 mg for emergency contraception.",
      "EHRA Practical Guide (2021): avoid DOACs with rifampicin, carbamazepine and phenytoin.",
    ],
    master: {
      heading: "Rational prescribing, drug interactions and self-medication - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Rational use (WHO 1985)", "Right drug, need, dose, duration, at lowest cost to patient and community"],
        ["Self-medication (WHO 1998)", "Selection and use of medicines by individuals for self-recognised illness; responsible form acceptable for minor ailments"],
        ["Burden", "Over half of medicines used inappropriately (WHO); ADRs 6.5% of admissions; AMR 1.14 million attributable deaths in 2021 (GRAM 2024)"],
        ["WHO six steps", "Problem, objective, P-drug, prescription, information, monitor/stop"],
        ["Interaction types", "Pharmaceutical; pharmacokinetic (ADME); pharmacodynamic (additive, synergistic, antagonistic)"],
        ["Induction vs inhibition", "Induction via PXR, slow on and off (1-2 weeks); inhibition rapid; CYP3A4 handles about half of drugs"],
        ["Warfarin", "CYP2C9 inhibitors (cotrimoxazole, metronidazole, fluconazole, amiodarone) raise INR; rifampicin lowers; NSAIDs bleed; INR in 3-5 days"],
        ["Rifampicin", "OCP failure (DMPA/IUCD); double steroid; DTG 50 mg BD; rifabutin with PIs; SU and DOAC levels fall"],
        ["Phenytoin", "Zero-order kinetics, 10-20 mg/L; raised by INH, valproate, fluconazole; lowered by rifampicin, feeds; induces OCP and steroid metabolism"],
        ["Self-medication reasons", "Minor illness, past experience, cost, access, OTC sale of Schedule H, old prescriptions, beliefs"],
        ["Self-medication harms", "Masked diagnosis, AMR, NSAID bleed and AKI, steroid misuse, dependence, overdose, cost"],
        ["Prevention", "WHO/INRUD indicators and audit, NLEM 2022, STGs, Schedule H1, Red Line, FDC bans, Jan Aushadhi, PvPI, counselling"],
        ["Latest", "Beers 2023; STOPP/START v3 2023; 156 FDCs banned 2024; AWaRe 2023; UNGA 2024; UCPMP 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected drug interaction in OPD",
        steps: [
          { label: "Stable patient worsens or treatment fails", detail: "Bleeding, ataxia, seizures, pregnancy, high sugar", tone: "decision" },
          { label: "Brown-bag review of all medicines", detail: "OTC, chemist antibiotics, steroids, AYUSH, herbs, alcohol" },
          { label: "Link timing to a drug start, stop or dose change", detail: "Inhibitor: days; inducer: 1-2 weeks on and off" },
          { label: "Check interaction checker and narrow-index drugs", detail: "Warfarin, phenytoin, lithium, digoxin, theophylline" },
          { label: "Measure INR, level, K, creatinine, ECG QTc", detail: "INR 2-3; phenytoin 10-20 mg/L; QTc under 500 ms" },
          { label: "Serious toxicity? Admit", detail: "Bleeding, INR over 10, QTc over 500, K over 6.5", tone: "warn" },
          { label: "Avoid, adjust, separate, monitor, counsel", detail: "Report to PvPI 1800-180-3024", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Rational prescribing - WHO six steps",
        caption: "From the WHO Guide to Good Prescribing (1994).",
        steps: [
          { label: "Define the patient's problem", detail: "Diagnosis or working diagnosis; is a drug needed at all?" },
          { label: "Specify the therapeutic objective", detail: "What should the treatment achieve?" },
          { label: "Verify suitability of your P-drug", detail: "Efficacy, safety, suitability, cost; interactions, pregnancy, renal function", tone: "decision" },
          { label: "Write a generic prescription", detail: "Dose, route, frequency, duration, quantity, registration number" },
          { label: "Give information, instructions, warnings", detail: "Side effects, interactions, no sharing, return leftovers" },
          { label: "Monitor and stop", detail: "Review response; deprescribe when no longer needed", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Drug interactions - classification with examples",
        root: "Drug interaction",
        arms: [
          { label: "Pharmaceutical", steps: ["Phenytoin in dextrose", "Ceftriaxone with calcium fluids"] },
          {
            label: "Pharmacokinetic",
            tone: "decision",
            steps: [
              "Absorption: quinolone with antacid or iron",
              "Distribution: valproate displaces phenytoin",
              "Induction: rifampicin with OCP, warfarin",
              "Inhibition: cotrimoxazole with warfarin",
              "Excretion: NSAID with lithium",
            ],
          },
          {
            label: "Pharmacodynamic",
            tone: "warn",
            steps: ["Additive: opioid plus benzodiazepine", "Additive: two QT drugs", "Antagonistic: beta-blocker with salbutamol"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Rational use** (WHO 1985): right drug, dose and duration at the lowest cost.",
            "**Self-medication** (WHO 1998): medicines chosen by individuals for self-recognised symptoms.",
            "WHO: **over half** of medicines are prescribed, dispensed or sold inappropriately.",
            "**ADRs** cause about 6.5% of admissions; interactions are behind about one in six.",
            "Interaction risk rises with drug count; **polypharmacy** means five or more regular drugs.",
            "**AMR** caused 1.14 million attributable deaths in 2021 (GRAM, Lancet 2024).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Prescriber**: uncertainty, short consultations, habit, defensive and demand-driven prescribing.",
            "**Industry**: brand promotion and irrational FDCs; UCPMP 2024 bans gifts.",
            "**Self-medication reasons**: minor illness, past experience, cost, time, distance.",
            "**Access**: OTC sale of Schedule H drugs, old prescriptions, leftover medicines.",
            "**Beliefs**: injections and antibiotics work faster; herbal means harmless.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Pharmaceutical**: drugs inactivate each other outside the body, such as phenytoin in dextrose.",
            "**Pharmacokinetic**: change in absorption, distribution, metabolism or excretion.",
            "**CYP3A4** metabolises about half of all drugs.",
            "**Induction** via PXR is slow: about 1-2 weeks to start and to wear off.",
            "**Inhibition** is rapid, within the first few doses.",
            "**Pharmacodynamic**: additive, synergistic or antagonistic effects at the target.",
            "Narrow therapeutic index drugs matter most: **warfarin, phenytoin, lithium, digoxin**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Warfarin**: S-form cleared by CYP2C9; cotrimoxazole, metronidazole, fluconazole raise INR.",
            "**Amiodarone** raises INR for months; cut warfarin by 30-50%.",
            "**Rifampicin** induces CYP3A4, 2C9, UGT and P-gp; causes pill, steroid and DTG failure.",
            "**Phenytoin** has zero-order kinetics; isoniazid and valproate push it into toxicity.",
            "**Schedule H1**: chemist keeps a separate register for 3 years.",
            "**Schedule X**: duplicate prescription; chemist keeps a copy for 2 years.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Suspect interaction after any **new, stopped or changed** drug.",
            "Do a **brown-bag review** including OTC, steroid creams and herbal products.",
            "**Toxicity**: bleeding, nystagmus and ataxia, QT prolongation, hypoglycaemia.",
            "**Failure**: unplanned pregnancy, breakthrough seizures, high sugar on ATT.",
            "**Serotonin syndrome**: clonus, agitation, sweating, fever on SSRI with tramadol.",
            "Steroid misuse signs: **Cushingoid features** and extensive tinea incognito.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Follow the **WHO six steps** and use a personal P-drug list.",
            "Write **generic names** with dose, frequency, duration and quantity.",
            "Five responses: **avoid, adjust, separate, monitor, counsel**.",
            "Check **INR in 3-5 days** after any drug change on warfarin.",
            "Rifampicin user: **DMPA or copper IUCD**; double the steroid dose.",
            "**Dolutegravir 50 mg twice daily** with rifampicin and for 2 weeks after.",
            "**Pantoprazole** with clopidogrel; azithromycin rather than clarithromycin with statins.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "INR above 10, no bleed: hold warfarin, **oral vitamin K 2.5-5 mg**.",
            "Major bleed: **IV vitamin K 5-10 mg plus 4F-PCC** 25-50 IU/kg.",
            "Torsades: **IV magnesium 2 g** over 10-15 minutes.",
            "Serotonin syndrome: benzodiazepines and **cyproheptadine 12 mg** then 2 mg two-hourly.",
            "Paracetamol overdose: **N-acetylcysteine** guided by the 4-hour level.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: deprescribe with Beers 2023 and STOPP/START v3.",
            "**Pregnancy**: avoid warfarin, valproate, ACEi, statins; use LMWH.",
            "**Children**: no aspirin under 16, no codeine under 12.",
            "**CKD**: dose by eGFR; avoid NSAIDs; stop metformin below eGFR 30.",
            "**Women on inducers**: copper IUCD, LNG-IUS or DMPA.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Self-medication **masks diagnosis**, as in dengue, TB and cancer.",
            "**AMR** from chemist antibiotics and Watch-group overuse.",
            "**Triple whammy** of ACEi, diuretic and NSAID causes AKI.",
            "NSAIDs in **dengue** risk bleeding; use paracetamol only.",
            "Admit for **bleeding, INR over 10, QTc over 500 ms, potassium over 6.5**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Beers 2023**: warfarin not first-line; apixaban preferred over rivaroxaban.",
            "**CDSCO 2024** banned 156 irrational FDCs.",
            "**UNGA 2024**: 70% of antibiotic use from the Access group by 2030.",
            "**NMC 2023** generic-prescribing clause was put in abeyance.",
            "**PvPI** helpline 1800-180-3024 for ADR reporting.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in interactions and their management",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Warfarin", "5 mg orally daily to start", "Titrate to INR 2-3", "Bleeding; CYP2C9 inhibitors raise INR"],
            ["Rifampicin", "10 mg/kg orally daily, max 600 mg", "6 months in ATT", "Hepatitis; potent CYP3A4 and P-gp inducer"],
            ["Phenytoin", "300 mg orally daily (3-5 mg/kg)", "Change in 25-50 mg steps", "Nystagmus, ataxia, gum hypertrophy"],
            ["Dolutegravir", "50 mg orally twice daily with rifampicin", "Until 2 weeks after rifampicin", "Insomnia, weight gain"],
            ["DMPA", "150 mg IM every 3 months", "Throughout inducer use", "Irregular bleeding, bone loss"],
            ["Vitamin K1", "2.5-5 mg orally; 5-10 mg slow IV if bleeding", "Recheck INR in 24 hours", "Anaphylactoid reaction with fast IV"],
            ["4F-PCC", "25-50 IU/kg IV", "Single dose", "Thrombosis; FFP 15 mL/kg if unavailable"],
            ["Cyproheptadine", "12 mg orally, then 2 mg every 2 hours", "Until symptoms settle", "Sedation, anticholinergic effects"],
          ],
        },
        {
          heading: "Inducers versus inhibitors",
          columns: ["Feature", "Enzyme inducers", "Enzyme inhibitors"],
          rows: [
            ["Examples", "Rifampicin, phenytoin, carbamazepine, barbiturates, chronic alcohol, smoking", "Clarithromycin, azoles, ritonavir, amiodarone, valproate, isoniazid, metronidazole"],
            ["Mechanism", "New enzyme synthesis via PXR", "Competitive or irreversible enzyme block"],
            ["Onset", "Slow, 1-2 weeks", "Rapid, within days"],
            ["Offset", "About 2 weeks after stopping", "Depends on half-lives"],
            ["Usual result", "Therapeutic failure", "Toxicity"],
            ["Classic example", "Rifampicin with OCP", "Cotrimoxazole with warfarin"],
          ],
        },
        {
          heading: "Why is a patient on medicines worse?",
          columns: ["Possibility", "Clue", "Confirm by"],
          rows: [
            ["Interaction", "Drug change days to weeks earlier", "Checker, level or INR, improves on withdrawal"],
            ["Self-medication harm", "Chemist-bought drugs or creams", "Brown-bag review, examination"],
            ["Non-adherence", "Missed doses, cost, side effects", "Pill count, low level"],
            ["Disease progression", "No drug change", "Clinical review and disease tests"],
            ["Idiosyncratic ADR", "Rash, fever, hepatitis not dose-related", "Timing, Naranjo score"],
          ],
        },
      ],
      remember: [
        "Inducers **PC BRAS**: Phenytoin, Carbamazepine, Barbiturates, Rifampicin, Alcohol, St John's wort.",
        "Inhibitors **SICKFACES.COM** plus amiodarone and grapefruit.",
        "**Induction slow on, slow off; inhibition fast.**",
        "Warfarin's dangerous trio: **cotrimoxazole, metronidazole, fluconazole**.",
        "Rifampicin and contraception: **DMPA or copper IUCD**, never a double-dose pill.",
        "Phenytoin: **zero-order** kinetics, so small dose steps.",
        "WHO six steps: **POP-PIM** - Problem, Objective, P-drug, Prescription, Information, Monitor.",
      ],
    },
  },
};

export default revision;
