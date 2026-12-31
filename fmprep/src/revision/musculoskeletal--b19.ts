import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-opioid-muscle-relaxants": {
    checked: "2026-12",
    updated: [
      "OPAL trial (Lancet 2023): opioid no better than placebo in acute back and neck pain at 6 weeks",
      "BMJ Evidence-Based Medicine 2025 review: tramadol benefit in chronic pain is below the noticeable level, with more serious adverse events",
      "CDSCO February 2025: tapentadol-carisoprodol combinations stopped",
      "NDPS notification February 2026: carisoprodol added to psychotropic substances",
    ],
    master: {
      heading: "Tramadol, tapentadol and muscle relaxants in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Tramadol and tapentadol: opioid plus monoamine effect. Relaxants: centrally acting, mostly sedative"],
        ["Place", "Short rescue after explanation, activity, heat and NSAID; never the base of chronic pain care"],
        ["Evidence", "OPAL: opioid equals placebo. Tramadol: about 0.9 of 10 points. Relaxants: about 8 of 100 points for 2 weeks"],
        ["Tramadol", "50 mg every 6-8 hours, 3-5 days, maximum 400 mg/day; 300 mg/day over 75 years"],
        ["Tramadol in CKD", "Creatinine clearance under 30: every 12 hours, maximum 200 mg/day"],
        ["Tapentadol", "50 mg every 4-6 hours, maximum 600 mg/day after day 1; stronger opioid"],
        ["Tizanidine", "2 mg at night, up to 4 mg three times daily, 3-7 days; never with ciprofloxacin or fluvoxamine"],
        ["Thiocolchicoside", "Up to 8 mg every 12 hours, maximum 7 days, age 16 or over, contraception, not in pregnancy"],
        ["Serotonin toxicity", "Clonus, brisk reflexes, sweating, fever, agitation; stop drugs, benzodiazepine, cooling"],
        ["Overdose", "Ventilate, naloxone 0.1-0.4 mg IV to a rate above 12; benzodiazepine for fits"],
        ["Stopping", "Days of use: stop. A year or more: about 10% a month, review monthly"],
        ["Law", "Tramadol under NDPS since April 2018; carisoprodol since February 2026"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Before writing an opioid or relaxant",
        steps: [
          { label: "Red flags?", detail: "Fracture, infection, cancer, cauda equina: investigate, do not mask", tone: "decision" },
          { label: "First-line care tried?", detail: "Explanation, activity, heat, topical or oral NSAID", tone: "decision" },
          { label: "Check the danger list", detail: "SSRI, epilepsy, sleep apnoea, alcohol, benzodiazepine, pregnancy, under 12", tone: "warn" },
          { label: "Choose one drug", detail: "Tramadol 25-50 mg every 6-8 hours, or tizanidine 2 mg at night" },
          { label: "Small supply and stop date", detail: "3-5 days; tablets counted; no refill" },
          { label: "Review at 3-7 days", detail: "Not better: stop and rethink the diagnosis", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stopping long-term tramadol",
        steps: [
          { label: "Assess", detail: "Dose, function, mood, dependence, withdrawal on missed dose" },
          { label: "Agree the plan", detail: "One prescriber, one chemist, start exercise and sleep care" },
          { label: "Reduce about 10% a month", detail: "For use of a year or more; faster if used for weeks" },
          { label: "Review at least monthly", detail: "Pause if hard; do not go back up", tone: "decision" },
          { label: "Loss of control or failed taper", detail: "Buprenorphine-based treatment; helpline 14446", tone: "warn" },
          { label: "Stopped", detail: "Follow function; warn that old doses are now dangerous", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Serotonin toxicity, withdrawal or overdose",
        columns: ["Feature", "Serotonin toxicity", "Withdrawal", "Opioid overdose"],
        rows: [
          ["Onset", "Hours after new drug or dose", "1-3 days after last dose", "Minutes to hours"],
          ["Mind", "Agitated, confused", "Clear, anxious", "Drowsy"],
          ["Muscle", "Clonus, brisk reflexes", "Ache, no clonus", "Limp"],
          ["Breathing", "Fast", "Normal", "Slow, under 12"],
          ["Treatment", "Stop drugs, benzodiazepine, cool", "Restart lower and taper", "Ventilate, naloxone"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Tramadol**: weak mu opioid that also blocks serotonin and noradrenaline reuptake.",
            "**Tapentadol**: stronger mu opioid with noradrenaline block; not a weak opioid.",
            "**Muscle relaxants** work mainly in the brain and cord; sedation is part of the effect.",
            "Use both as a **short rescue**, not as base treatment.",
            "Cancer and end-of-life pain follow **palliative care** rules.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Tramadol needs **CYP2D6** to form its active opioid M1.",
            "Paroxetine and fluoxetine block CYP2D6: **less relief, same serotonin risk**.",
            "Ultra-rapid metabolisers can stop breathing; hence **no tramadol under 12 years**.",
            "**Tizanidine** is an alpha-2 agonist: sleep, dry mouth, low BP.",
            "**Thiocolchicoside** metabolite causes aneuploidy, so short use and contraception.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Dependence (ICD-11)**: two of impaired control, priority over life, tolerance or withdrawal.",
            "**Withdrawal**: yawning, gooseflesh, large pupils, diarrhoea, restlessness.",
            "**Overdose**: drowsy, respiratory rate under 12, small or normal pupils.",
            "**Serotonin toxicity**: agitation, sweating, fever, **clonus** and brisk leg reflexes.",
            "Early refills and rising dose without function mean **misuse or wrong diagnosis**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "None for a healthy adult on a 3-day course.",
            "**Sodium and creatinine** in older people, CKD, diuretic or SSRI users.",
            "**Liver tests** if tizanidine or chlorzoxazone runs on or jaundice appears.",
            "Overdose: glucose, sodium, ECG, CK, gas and **paracetamol level**.",
            "Routine opiate urine screens often **miss tramadol and tapentadol**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Explain, keep active, heat, exercise, topical or short oral **NSAID**.",
            "**Tramadol 50 mg** every 6-8 hours when needed, for 3-5 days.",
            "**Tizanidine 2 mg** at night for spasm that stops sleep, 3-7 days.",
            "One drug, counted tablets and a **written stop date**.",
            "Add a **laxative** if an opioid runs beyond a few days.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Review at **3-7 days**; if no better, stop and recheck the diagnosis.",
            "Use for a year or more: taper about **10% a month** or slower.",
            "Review at least **monthly** in a taper; pause, do not reverse.",
            "Dependence: **buprenorphine-based care**; helpline 14446.",
            "Never stop long-term **baclofen or tizanidine** suddenly.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Overdose: ventilate, then **naloxone 0.1-0.4 mg IV** to a rate above 12.",
            "Tramadol fit: **lorazepam 2-4 mg IV**; naloxone does not treat it.",
            "Serotonin toxicity: stop drugs, **benzodiazepine**, cooling, fluids.",
            "**Cyproheptadine 12 mg oral** is an add-on in moderate cases.",
            "Temperature above 41 C: ICU, paralysis and ventilation.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Over 75**: maximum tramadol 300 mg/day; start with 25 mg.",
            "**Creatinine clearance under 30**: tramadol every 12 hours, maximum 200 mg/day.",
            "**Pregnancy**: no thiocolchicoside; avoid regular opioids.",
            "**Epilepsy or SSRI**: avoid tramadol.",
            "**Sleep apnoea, COPD, alcohol**: avoid opioids and sedating relaxants.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**OPAL 2023**: opioid equals placebo for acute back and neck pain.",
            "**2025 review**: tramadol harm probably outweighs benefit in chronic pain.",
            "**February 2025**: tapentadol-carisoprodol combination stopped in India.",
            "**February 2026**: carisoprodol placed under NDPS; tramadol there since 2018.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tramadol", "25-50 mg oral every 6-8 hours, maximum 400 mg/day", "3-5 days", "Seizures, serotonin toxicity, low sodium"],
            ["Tapentadol", "50 mg oral every 4-6 hours, maximum 600 mg/day after day 1", "A few days", "Dependence, slow breathing; not with MAOI"],
            ["Tizanidine", "2-4 mg oral, night or up to three times daily", "3-7 days", "Low BP; never with ciprofloxacin"],
            ["Thiocolchicoside", "Up to 8 mg oral every 12 hours", "Maximum 7 days", "Aneuploidy; not in pregnancy or under 16"],
            ["Chlorzoxazone", "250-500 mg oral three times daily", "Up to 7 days", "Drowsiness, liver injury"],
            ["Naloxone", "0.1-0.4 mg IV every 2-3 minutes", "To respiratory rate above 12", "Withdrawal; wears off in 30-90 minutes"],
          ],
        },
        {
          heading: "Interactions",
          columns: ["Pair", "Danger", "Action"],
          rows: [
            ["Tramadol + SSRI, SNRI, linezolid", "Serotonin toxicity, seizure", "Use another analgesic"],
            ["Tramadol + warfarin", "INR rises", "Check INR in 3-7 days"],
            ["Tizanidine + ciprofloxacin or fluvoxamine", "Severe low BP", "Contraindicated"],
            ["Opioid + benzodiazepine, pregabalin, alcohol", "Slow breathing", "Avoid"],
          ],
        },
        {
          heading: "Stopping by length of use",
          columns: ["Use", "Plan"],
          rows: [
            ["Under 1-2 weeks", "Stop"],
            ["Weeks to months", "Step down over days to weeks"],
            ["One year or more", "About 10% a month or slower"],
            ["Loss of control", "Drug treatment centre, buprenorphine"],
          ],
        },
      ],
      remember: [
        "**Tramadol S list**: Seizure, Serotonin, Sodium, Sugar, Sedation, Stomach.",
        "**Clonus** points to serotonin toxicity, not withdrawal.",
        "**8-12-7** for thiocolchicoside: 8 mg, 12-hourly, 7 days.",
        "**Tizanidine and cipro**: never together.",
        "**Reason, number, stop date** on every opioid prescription.",
        "**Tramadol 0.2, tapentadol 0.4** are the morphine factors.",
      ],
    },
  },
  "musculoskeletal-ra-extraarticular-comorbidity": {
    checked: "2026-12",
    updated: [
      "EULAR RA update 2025 (published 2026): methotrexate plus short steroid first; add a biologic at 3-6 months if poor response",
      "ERS/EULAR 2025: first joint guideline on connective tissue disease ILD, including RA",
      "ACR/CHEST 2023: mycophenolate, azathioprine or rituximab first for RA-ILD; lung function and HRCT for screening",
      "ACR 2022 vaccines: hold methotrexate 2 weeks after influenza vaccine only",
      "ACR/AAHKS 2022: JAK inhibitor stopped 3 days before joint replacement",
    ],
    master: {
      heading: "Extra-articular RA in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "RA damage outside the joints; up to about 40% in a lifetime, mostly seropositive smokers"],
        ["Skin", "Nodules at the elbow; nail-fold infarcts and leg ulcers mean vasculitis"],
        ["Lung", "ILD (UIP commonest), effusion with very low glucose, nodules, bronchiectasis"],
        ["Heart", "Risk about 1.5 times; pericarditis; heart failure. Yearly BP, lipids, glucose, smoking"],
        ["Eye", "Dry eye: tears. Scleritis: deep pain, same-day referral"],
        ["Neck", "Atlantoaxial subluxation: anterior interval over 3 mm; posterior 14 mm or less is danger"],
        ["Blood", "Anaemia of inflammation; Felty: RA, big spleen, low neutrophils"],
        ["ILD treatment", "Mycophenolate, azathioprine or rituximab; nintedanib if progressive; no long steroid"],
        ["Before a biologic", "TB (IGRA preferred), hepatitis B, vaccines"],
        ["Vaccines", "Influenza yearly, pneumococcal, recombinant zoster, hepatitis B; no live vaccines"],
        ["Surgery", "Continue conventional DMARDs; skip a biologic dose; JAK inhibitor off 3 days"],
        ["Bone", "DXA, FRAX with RA box, calcium, vitamin D, alendronate 70 mg weekly if indicated"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "RA patient going for surgery: the neck",
        steps: [
          { label: "Ask and examine", detail: "Occipital pain, tingling, falls; reflexes, plantars, mouth opening, voice" },
          { label: "Long-standing, erosive or symptomatic?", detail: "Or intubation planned", tone: "decision" },
          { label: "Flexion-extension lateral X-ray", detail: "Patient moves by himself; neutral film alone can miss it" },
          { label: "Anterior over 3 mm or posterior 14 mm or less", detail: "MRI and spine surgeon before elective surgery", tone: "warn" },
          { label: "Written alert to the anaesthetist", detail: "Neutral head, regional block, video or awake fibreoptic intubation", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "RA-ILD: from crackle to treatment",
        steps: [
          { label: "Suspect", detail: "Crackles, dry cough, SpO2 fall on walking, smoker, seropositive" },
          { label: "Confirm", detail: "Lung function with DLCO, and HRCT; exclude TB and drug pneumonitis" },
          { label: "Joint chest and rheumatology plan", detail: "Stop smoking, vaccines, rehabilitation", tone: "decision" },
          { label: "First-line drug", detail: "Mycophenolate, azathioprine or rituximab; steroid short term" },
          { label: "Progression", detail: "FVC fall of 10%: nintedanib or change of drug", tone: "warn" },
          { label: "Advanced disease", detail: "Oxygen, transplant referral, palliative care" },
        ],
      },
      {
        kind: "branch",
        heading: "Breathless on methotrexate",
        root: "RA patient with new breathlessness",
        arms: [
          { label: "Days to weeks with fever", tone: "warn", steps: ["Pneumonia, TB, Pneumocystis or methotrexate pneumonitis", "Hold methotrexate and biologic", "Admit, HRCT, sputum tests"] },
          { label: "Months, basal crackles", tone: "decision", steps: ["RA-ILD likely", "Lung function with DLCO, HRCT", "Do not stop methotrexate by reflex; joint decision"] },
          { label: "Ankle swelling, orthopnoea", steps: ["Heart failure", "ECG, BNP, echo", "Stop NSAID; avoid TNF inhibitor"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Extra-articular RA**: organ damage outside joints, up to about 40% in a lifetime.",
            "**Heart disease, infection and lung disease** cause most early deaths.",
            "Indian surveys give RA prevalence of about **0.3-0.75%**.",
            "South Indian series: **ILD** was the commonest severe feature, about 9%.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "High **RF and anti-CCP**, smoking, long erosive disease.",
            "**ILD**: older men, smokers, active disease, MUC5B variant.",
            "**Infection**: steroid dose, age, diabetes, biologic use.",
            "TNF and IL-6 drive atheroma, bone loss and **anaemia through hepcidin**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Eye**: dry eye is commonest; deep aching red eye is scleritis.",
            "**Lung**: dry cough, Velcro crackles, effusion.",
            "**Skin**: elbow nodules, nail-fold infarcts, leg ulcers.",
            "**Nerve**: carpal tunnel, sudden foot drop from vasculitis.",
            "**Blood**: anaemia; Felty is RA, big spleen, low neutrophils.",
            "**Neck**: occipital pain, shock on bending, brisk reflexes.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Yearly: CBC, creatinine, liver tests, CRP, urine protein, **lipids, glucose, BP**.",
            "Crackles: **lung function with DLCO and HRCT**; normal X-ray does not exclude ILD.",
            "Pleural fluid glucose often **under 30 mg/dL**; exclude TB and empyema.",
            "Neck: **flexion-extension lateral X-ray**; MRI if long tract signs.",
            "Before a biologic: **IGRA, chest X-ray, hepatitis B**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Control RA early**: remission prevents most organ damage.",
            "Dry eye: **carboxymethylcellulose 0.5%** four times daily or more.",
            "Scleritis: same-day eye care, **prednisolone 1 mg/kg/day** if severe.",
            "RA-ILD: **mycophenolate, azathioprine or rituximab**.",
            "Heart: statin and BP drugs by risk; multiply risk by **1.5** if RA is not in the score.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Progressive ILD: **nintedanib 150 mg twice daily** or change of immunosuppressant.",
            "**No long-term steroid** for RA-ILD.",
            "Felty: methotrexate, then **rituximab**; G-CSF in severe infection.",
            "Vasculitis: admit for high-dose steroid with rituximab or cyclophosphamide.",
            "Bone: calcium, vitamin D, **alendronate 70 mg weekly** if indicated.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Surgery**: continue methotrexate; skip one biologic dose; JAK inhibitor off 3 days.",
            "**Pregnancy**: no methotrexate, leflunomide, mycophenolate or cyclophosphamide.",
            "**Heart failure NYHA III-IV**: no TNF inhibitor.",
            "**Over 65, smoker, heart or clot risk**: JAK inhibitor only if no alternative.",
            "**Influenza vaccine**: hold methotrexate 2 weeks after. Other non-live vaccines: continue.",
            "**Prednisolone 20 mg or more**: give influenza vaccine, defer the others.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Neck pain with weakness, falls or bladder change**: cord compression.",
            "**Painful red eye**: can perforate.",
            "**Single hot joint**: septic until aspirated.",
            "**Fever with breathlessness** on methotrexate: pneumonitis or infection, admit.",
            "**FVC fall of 10%** in a year: ILD is progressing.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: scleritis, long tract signs, hot joint, nerve palsy, neutropenic fever.",
            "**Early**: crackles, proteinuria, lung nodule, suspected Felty.",
            "**Yearly comorbidity review**: heart, lung, eye, neck, bone, vaccines, mood.",
            "Give a **patient card** with drugs, vaccines and the neck warning.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Mycophenolate", "500 mg oral twice daily, up to 1-1.5 g twice daily", "Long term", "Low counts, diarrhoea; not in pregnancy"],
            ["Azathioprine", "50 mg oral daily, up to 2 mg/kg/day", "Long term", "Low counts; not with allopurinol"],
            ["Rituximab", "1 g IV, repeat after 2 weeks", "About every 6 months", "Hepatitis B flare, infusion reaction"],
            ["Nintedanib", "150 mg oral twice daily", "Long term", "Diarrhoea, liver enzymes, bleeding"],
            ["Prednisolone", "1 mg/kg/day oral", "Short, then taper", "Infection, glucose, bone loss"],
            ["Alendronate", "70 mg oral once weekly", "Review at 5 years", "Oesophagitis; not if eGFR under 35"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Problem", "Rheumatoid cause", "Must exclude"],
          rows: [
            ["Breathlessness", "ILD, effusion", "TB, pneumonitis, heart failure"],
            ["Red eye", "Scleritis: deep pain, no blanching", "Episcleritis: mild, blanches"],
            ["Low neutrophils", "Felty syndrome", "Methotrexate toxicity"],
            ["Lung nodule", "Rheumatoid nodule", "Cancer, TB"],
            ["Weak legs", "Cervical myelopathy", "Lumbar stenosis, steroid myopathy"],
          ],
        },
        {
          heading: "Neck cut-offs and Ranawat class",
          columns: ["Item", "Value", "Meaning"],
          rows: [
            ["Anterior interval", "Over 3 mm", "Subluxation"],
            ["Posterior interval", "14 mm or less", "Cord at risk"],
            ["Class I", "No deficit", "Watch, warn anaesthetist"],
            ["Class II", "Weakness, brisk reflexes", "MRI, surgeon"],
            ["Class IIIA / IIIB", "Walks / cannot walk", "Surgery before IIIB"],
          ],
        },
      ],
      remember: [
        "**Head to toe**: eye, neck, lung, heart, spleen, skin, nerve, bone.",
        "**Heart kills, neck cripples, lung hides.**",
        "**3 and 14**: anterior over 3 mm, posterior 14 mm or less.",
        "**Felty**: RA, spleen, neutrophils low.",
        "**Flu jab only** needs the methotrexate pause.",
        "**Co-trimoxazole and methotrexate** together can stop the marrow.",
      ],
    },
  },
};

export default revision;
