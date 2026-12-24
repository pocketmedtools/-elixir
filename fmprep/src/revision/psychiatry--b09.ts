import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-cannabis-other-substances": {
    checked: "2026-10",
    updated: [
      "UNODC World Drug Report 2025: about 316 million people used drugs in 2023; cannabis most used (about 244 million).",
      "ICD-11 CDDR (WHO, 2024): cannabis 6C41, synthetic cannabinoids 6C42, inhalants 6C4B, MDMA 6C4C, dissociatives 6C4D; hazardous use QE11.",
      "WHO mhGAP Guideline update (2023): brief psychosocial interventions for harmful drug use in non-specialist care, including adolescents.",
      "AHA focused update on toxicology (2023): benzodiazepines first for stimulant toxicity; absolute beta-blocker ban in cocaine toxicity softened.",
      "Jeffers et al, JAHA 2024: daily cannabis use linked to higher MI and stroke odds independent of tobacco.",
      "UK (November 2023): recreational nitrous oxide possession made a Class C offence after rise in N2O myeloneuropathy.",
      "India 2024: MANAS 1933 narcotics helpline launched; Nasha Mukt Bharat Abhiyaan in all districts; Tele-MANAS 14416.",
      "US DEA proposed rule (May 2024): marijuana from Schedule I to Schedule III; adolescent harms and CUD criteria unchanged.",
    ],
    master: {
      heading: "Master revision table - cannabis, inhalants and other substances",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**CUD** = DSM-5-TR **2 of 11 criteria in 12 months** (mild 2-3, moderate 4-5, severe 6+); ICD-11 **6C41.2 dependence** (2 of 3 features); inhalants **6C4B**, synthetic cannabinoids **6C42**."],
        ["Epidemiology", "World **316 million** drug users, cannabis **244 million** (UNODC 2025); India cannabis **2.8%**, about **72 lakh need help**; inhalants **children 1.17% vs adults 0.58%** (MSJE/NDDTC 2019)."],
        ["Pharmacology", "THC = **partial CB1 agonist** (Gi, presynaptic), raises VTA-accumbens dopamine; CBD non-intoxicating; synthetic cannabinoids **full agonists**; solvents GABA-A plus NMDA block; N2O inactivates B12."],
        ["Cannabis intoxication", "**Red eyes, munchies, tachycardia, dry mouth, slowed time**, panic and paranoia; pupils normal; edibles act in 30 min-3 h and last up to 12 h."],
        ["Cannabis withdrawal", "3 or more within a week: **irritability, anxiety, insomnia and vivid dreams, anorexia, restlessness, low mood**, physical symptoms; peaks days 2-6, lasts 1-2 weeks; **no seizures**."],
        ["Cannabis and psychosis", "Dose-response; **adolescent onset**, **daily high-potency use about 4-5 times odds** (EU-GEI 2019); **47% of induced psychosis converts** (Danish 2018); persists over 1 month abstinent = primary psychosis."],
        ["Cannabinoid hyperemesis", "Daily long-term use, cyclical vomiting **relieved by hot showers**; IV fluids, potassium, **haloperidol 0.05-0.1 mg/kg IV**, capsaicin 0.075% cream; avoid opioids; cure = abstinence."],
        ["Inhalants", "Whitener, glue, petrol, N2O; solvent smell, **perioral rash**, ataxia; **sudden sniffing death** (VF), toluene **distal RTA with hypokalaemia**, leukoencephalopathy, n-hexane neuropathy."],
        ["Other drugs", "Stimulants: dilated pupils, hyperthermia, chest pain - **benzodiazepines first**; MDMA hyponatraemia; sedative misuse - **diazepam taper 5-10% every 2-4 weeks**; nitrites - methylene blue 1-2 mg/kg."],
        ["Investigations", "Urine THC **50 ng/mL**, positive 3 days (single) to **30+ days (daily)**, confirm GC-MS; screens miss inhalants, synthetic cannabinoids; K, HCO3, ABG for toluene; **homocysteine and MMA** for N2O."],
        ["Screening and brief intervention", "**CRAFFT 2.1 (2 or more)**, S2BI, HEADSSS alone; **ASSIST 0-3 advice, 4-26 brief intervention, 27+ referral**; **FRAMES** 5-15 min; MET plus CBT, contingency management, family therapy."],
        ["Drugs", "**No approved medicine for CUD**; lorazepam 1-2 mg for panic; risperidone 2-4 mg or olanzapine 5-10 mg for induced psychosis; zolpidem up to 7 days for withdrawal insomnia; B12 1000 mcg IM for N2O."],
        ["Special groups", "Pregnancy: stop cannabis (low birth weight), avoid in breastfeeding; toluene **fetal solvent syndrome**; child edible ingestion - coma, ataxia; daily use raises MI and stroke risk."],
        ["Programmes and law", "**RKSK**, School Health and Wellness, **Nasha Mukt Bharat Abhiyaan**, NAPDDR, IRCA, **MANAS 1933, Tele-MANAS 14416**; NDPS: **bhang outside definition**, **Section 64A** immunity; MHCA Section 87 for minors."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Adolescent or young adult - screen, assess and decide",
        steps: [
          { label: "Young person in OPD with behaviour or school change", detail: "Falling grades, sleep reversal, irritability, new friends, money missing" },
          { label: "See alone, explain confidentiality", detail: "HEADSSS interview; limits = risk to life" },
          { label: "Screen with CRAFFT 2.1 or ASSIST", detail: "CRAFFT 2 or more positive; ASSIST 0-3, 4-26, 27 or more", tone: "decision" },
          { label: "Red flags present?", detail: "Psychosis with risk, delirium, suicidality, collapse, hyperthermia", tone: "warn" },
          { label: "Assess comorbidity and diagnose", detail: "Depression, ADHD, conduct disorder, trauma; DSM-5-TR or ICD-11 criteria" },
          { label: "Brief intervention with FRAMES", detail: "5-15 min; MI style; agree a goal", tone: "good" },
          { label: "Follow up at 2-4 weeks; refer if dependent", detail: "De-addiction service, family therapy, Tele-MANAS 14416", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Intervention ladder by ASSIST risk zone (cannabis and other drugs)",
        steps: [
          { label: "Lower risk (ASSIST 0-3)", detail: "Praise, general health advice, rescreen yearly", tone: "good" },
          { label: "Moderate risk (ASSIST 4-26)", detail: "FRAMES brief intervention, take-home leaflet, review in 2-4 weeks" },
          { label: "Persistent moderate risk", detail: "Extended brief intervention, MET sessions, treat comorbid depression or anxiety", tone: "decision" },
          { label: "High risk or dependence (ASSIST 27 or more)", detail: "Referral: MET plus CBT, contingency management, family-based therapy", tone: "warn" },
          { label: "Complicated use", detail: "Psychosis, injecting, sedative co-use, pregnancy: specialist or inpatient care", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Psychosis in a cannabis user - induced or primary?",
        root: "New psychosis with recent cannabis use",
        arms: [
          {
            label: "Settles within 4 weeks of abstinence",
            tone: "good",
            steps: [
              "Cannabis-induced psychotic disorder",
              "Short antipsychotic course, taper after 4-12 weeks well",
              "Follow up 1 year: about half convert",
            ],
          },
          {
            label: "Persists beyond 4 weeks abstinent",
            tone: "warn",
            steps: [
              "Primary psychosis (schizophrenia, bipolar)",
              "First-episode psychosis care, antipsychotic 1-2 years",
              "Cannabis cessation part of the care plan",
            ],
          },
          {
            label: "Disoriented or fluctuating",
            tone: "warn",
            steps: [
              "Delirium: intoxication, withdrawal or organic cause",
              "Glucose, electrolytes, CT head, LP if fever",
            ],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Cannabis use disorder** needs 2 of 11 DSM-5-TR criteria in 12 months.",
            "ICD-11 codes cannabis **6C41**, synthetic cannabinoids **6C42** and volatile inhalants **6C4B**.",
            "World: **244 million** cannabis users in 2023 (UNODC 2025).",
            "India: **2.8%** used cannabis in the past year; about **72 lakh** need help (2019 survey).",
            "**Inhalants** are the only drug used more by Indian children than adults.",
            "About **1 in 10** users develop CUD, **1 in 6** if use starts in adolescence.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Early onset**, peer use and poor parental monitoring are the main adolescent risks.",
            "Adverse childhood experiences and **street-connected children** carry the highest inhalant risk.",
            "**ADHD, conduct disorder, depression and trauma** often come first.",
            "Rising **THC potency** raises the risk of dependence and psychosis.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "THC is a **partial CB1 agonist**; it lifts nucleus accumbens dopamine.",
            "Adolescent **prefrontal pruning** is disturbed, harming memory and attention.",
            "**Synthetic cannabinoids** are full agonists: more seizures, AKI and psychosis.",
            "Solvents sensitise the heart to adrenaline, causing **sudden sniffing death**.",
            "**Nitrous oxide** inactivates vitamin B12 and damages the dorsal columns.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Cannabis intoxication: **red eyes**, hunger, dry mouth, tachycardia, slowed time, paranoia.",
            "Withdrawal: **irritability, insomnia, vivid dreams, poor appetite**; no seizures.",
            "**Hyperemesis**: cyclical vomiting in daily users, eased by hot showers.",
            "Inhalants: solvent smell, **perioral rash**, ataxia and slurred speech within minutes.",
            "Stimulants: **dilated pupils**, hyperthermia, chest pain and paranoia.",
            "Adolescents present with **falling grades**, sleep reversal and secrecy, not with drug complaints.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Psychosis beyond **4 weeks of abstinence** is a primary psychosis.",
            "**Disorientation** means delirium, which needs a medical cause excluded.",
            "Seizures point to **alcohol or sedative withdrawal**, not cannabis.",
            "Hyperemesis must be separated from **pancreatitis, DKA and pregnancy**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Urine THC stays positive **up to 30 days** in daily users; not proof of intoxication.",
            "Confirm with **GC-MS** when results carry consequences; test adolescents only with consent.",
            "Standard screens **miss inhalants and synthetic cannabinoids**.",
            "Toluene: check **potassium, bicarbonate and ABG** for distal renal tubular acidosis.",
            "Nitrous oxide: raised **homocysteine and methylmalonic acid** even with normal B12.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Screen with **CRAFFT** (2 or more positive) or **ASSIST** (4-26 moderate).",
            "Give **FRAMES** brief intervention in 5-15 minutes, then review in 2-4 weeks.",
            "Dependence: **MET plus CBT**, contingency management, and family therapy in adolescents.",
            "**No medicine is approved** for cannabis or inhalant use disorder.",
            "Withdrawal insomnia: sleep hygiene, and **zolpidem** for no more than 7 days.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Cannabis panic: reassurance, then **lorazepam 1-2 mg** oral.",
            "Induced psychosis: **risperidone or olanzapine**, reassess after 4 weeks drug-free.",
            "Hyperemesis: fluids, potassium, **haloperidol** and capsaicin cream; avoid opioids.",
            "Inhalant collapse: keep calm, **ECG monitoring**, replace potassium before bicarbonate.",
            "Stimulant toxicity: **benzodiazepines first**, active cooling over 40 C.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: cannabis causes **low birth weight**; advise stopping, avoid in breastfeeding.",
            "Toluene in pregnancy causes **fetal solvent syndrome**.",
            "Children eating edibles may present in **coma or with ataxia**.",
            "Daily use raises **MI and stroke** risk (JAHA 2024).",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer for **dependence, psychosis, suicidality**, injecting or sedative co-use.",
            "Follow cannabis-induced psychosis for **a year**; about half convert.",
            "Link to **Nasha Mukt Bharat Abhiyaan**, IRCAs, Tele-MANAS 14416 and MANAS 1933.",
            "NDPS **Section 64A** protects anyone who volunteers for treatment.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lorazepam", "1-2 mg oral or IM", "Single or few doses", "Sedation, respiratory depression with alcohol or opioids"],
            ["Haloperidol", "5 mg IM; CHS 0.05-0.1 mg/kg IV", "Repeat after 1 h; max 20 mg/day", "Dystonia, akathisia, QTc prolongation"],
            ["Risperidone", "1 mg, up to 2-4 mg/day oral", "4-12 weeks after remission if induced", "Prolactin rise, weight gain, EPS"],
            ["Olanzapine", "5-10 mg oral at night", "As risperidone", "Weight gain, sedation, diabetes"],
            ["Capsaicin 0.075% cream", "Topical to abdomen", "Every 4-6 h in the episode", "Burning; avoid eyes and broken skin"],
            ["Zolpidem", "5-10 mg oral at night", "Up to 7 days", "Dependence; avoid in sedative misuse"],
            ["Cyanocobalamin", "1000 mcg IM", "Daily 1 week, weekly 4 weeks, then monthly", "Early hypokalaemia"],
            ["Methylene blue", "1-2 mg/kg IV over 5 min", "Repeat once after 1 h", "Contraindicated in G6PD deficiency"],
          ],
        },
        {
          heading: "Screening tools and cut-offs",
          columns: ["Tool", "Who", "Cut-off", "Action"],
          rows: [
            ["CRAFFT 2.1", "12-21 years", "2 or more", "Assess further, brief intervention"],
            ["ASSIST (cannabis, other drugs)", "Adults", "0-3 / 4-26 / 27 or more", "Advice / brief intervention / referral"],
            ["ASSIST (alcohol)", "Adults", "0-10 / 11-26 / 27 or more", "Advice / brief intervention / referral"],
            ["CUDIT-R", "Cannabis users", "8 hazardous, 12 possible CUD", "Confirm with DSM-5-TR criteria"],
          ],
        },
        {
          heading: "Telling the substances apart",
          columns: ["Substance", "Pupils", "Key sign", "Danger"],
          rows: [
            ["Cannabis", "Normal", "Red eyes, hunger", "Psychosis, hyperemesis"],
            ["Inhalants", "Normal", "Solvent smell, perioral rash", "Sudden sniffing death"],
            ["Stimulants", "Dilated", "Hyperthermia, chest pain", "MI, stroke, psychosis"],
            ["Sedatives", "Normal", "Slurred speech, ataxia", "Withdrawal seizures"],
            ["Anticholinergics", "Dilated", "Hot dry skin, retention", "Delirium"],
          ],
        },
      ],
      remember: [
        "**CRAFFT**: Car, Relax, Alone, Forget, Friends, Trouble.",
        "**FRAMES**: Feedback, Responsibility, Advice, Menu, Empathy, Self-efficacy.",
        "**Earlier, heavier, stronger** cannabis use means higher psychosis risk.",
        "**Hot showers easing vomiting** means cannabinoid hyperemesis.",
        "Cannabis withdrawal **never causes seizures**.",
        "**Do not startle a sniffer**.",
        "Normal B12 does not exclude **nitrous oxide** damage.",
        "**Bhang** is outside the NDPS definition; ganja and charas are not.",
      ],
    },
  },
};

export default revision;
