import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-alcohol-withdrawal-intoxication": {
    checked: "2026-10",
    updated: [
      "ASAM Clinical Practice Guideline on Alcohol Withdrawal Management (2020): symptom-triggered dosing, PAWSS risk prediction, carbamazepine or gabapentin for mild-moderate withdrawal, phenobarbital in monitored settings.",
      "ICD-11 (in use from 2022; CDDR 2024): withdrawal coded 6C40.4 with subtypes for perceptual disturbances and seizures; alcohol-induced delirium 6C40.5.",
      "DSM-5-TR (2022): withdrawal with perceptual disturbances specifier; withdrawal delirium listed separately.",
      "WHO mhGAP guideline update (2023): benzodiazepines plus thiamine for withdrawal, delivered by non-specialists.",
    ],
    master: {
      heading: "Master revision table - alcohol withdrawal, intoxication and delirium tremens",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Withdrawal** = hyperadrenergic, hyperexcitable syndrome within hours to days of stopping heavy prolonged drinking; **DTs** = withdrawal delirium at **48-96 h** with clouded sensorium and autonomic storm. [ICD-11, DSM-5-TR]"],
        ["Epidemiology", "About **50%** of dependent drinkers withdraw on stopping, **3-5%** get seizures or DTs; untreated DT mortality **15-20%**, treated **1-5%**; India **14.6%** use alcohol, **5.2%** harmful or dependent (2019 survey); NMHS AUD **4.6%**."],
        ["Risk factors", "**Past seizures or DTs, previous detoxes (kindling)**, age over 65, medical illness, high CIWA-Ar, low platelets, K and Mg; **PAWSS 4 or more** predicts complicated withdrawal."],
        ["Pathophysiology", "Chronic alcohol: **GABA-A down, NMDA up**; stopping gives glutamate excess and **locus coeruleus noradrenaline surge**; benzodiazepines are **cross-tolerant** at GABA-A; thiamine deficiency hits **mammillary bodies, medial thalami**."],
        ["Timeline", "**Tremor 6-24 h**, **hallucinosis 12-48 h** (clear sensorium), **seizures 6-48 h** (peak 24 h), **DTs 48-96 h** lasting 1-5 days."],
        ["Assessment", "**Time of last drink**, quantity, past withdrawal; vitals, CAM, **eye signs and ataxia**, head injury, liver stigmata; **CIWA-Ar** 10 items, max 67: under 10 mild, 10-15 moderate, 16-19 severe, **20 or more very severe**."],
        ["Investigations", "**Capillary glucose first**; CBC (MCV, platelets), LFT, GGT, **Na, K, Mg, phosphate**, ECG, chest X-ray, lipase; **CT head** if focal, head injury or atypical seizure; ABG and osmolar gap if methanol."],
        ["Intoxication", "ABC, recovery position, glucose, **thiamine before glucose**, fluids; exclude head injury, hypoglycaemia, methanol; BAC **200-300 stupor, over 300-400 coma**; India drink-drive limit **30 mg/100 mL**."],
        ["OPD detox", "CIWA-Ar under 10-15, no past seizures or DTs, sober carer: **chlordiazepoxide 20-25 mg (up to 50 mg) QID**, taper 20-25% a day, **stop by day 5-7**; oral thiamine 100 mg TDS; daily review."],
        ["IPD / DTs", "Symptom-triggered **chlordiazepoxide 50-100 mg or diazepam 10-20 mg** when CIWA-Ar 8-10 or more; DTs **diazepam 10-20 mg IV every 5-10 min** or **lorazepam 2-4 mg IV every 15-20 min** to light somnolence; resistant - **phenobarbital, propofol**."],
        ["Thiamine / Wernicke", "Triad confusion, ophthalmoplegia, ataxia (full in under 20%); **Caine 2 of 4**; treat **500 mg IV TDS 2-3 days**, then **250 mg OD 3-5 days**; prophylaxis 250 mg IV/IM OD; correct Mg."],
        ["Setting at CHC", "Home if mild and low risk; **admit at CHC** if CIWA-Ar 15 or more, past seizures or DTs, elderly, pregnant, no carer; **refer to ICU** for DTs not settling, status, focal signs, respiratory depression, GI bleed, liver failure."],
        ["Special groups", "**Lorazepam or oxazepam** in liver failure and the elderly; admit in pregnancy; avoid flumazenil; lower doses in lung disease; all key drugs on **NLEM 2022**."],
        ["Exam one-liners", "**Phenytoin does not work** for rum fits; **haloperidol only adjunct**; never glucose before thiamine; never oral thiamine for Wernicke; **detox is not treatment** - start naltrexone or acamprosate."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Alcohol withdrawal at CHC - assess and decide the setting",
        steps: [
          { label: "Heavy drinker stops or reduces", detail: "Note exact time of last drink, amount, past seizures or DTs" },
          { label: "Glucose, vitals, sensorium, eye signs", detail: "Low glucose: IV thiamine plus dextrose; eye signs or ataxia: treat as Wernicke", tone: "decision" },
          { label: "Score CIWA-Ar and PAWSS", detail: "CIWA-Ar max 67; PAWSS 4 or more means high risk", tone: "decision" },
          { label: "CIWA-Ar under 10-15, low risk, sober carer", detail: "Home detox: chlordiazepoxide taper over 5-7 days, oral thiamine, daily review", tone: "good" },
          { label: "CIWA-Ar 15 or more, past seizures or DTs, comorbid", detail: "Admit to CHC ward: CIWA-Ar every 1-4 h, symptom-triggered benzodiazepine, IV thiamine" },
          { label: "DTs, CIWA-Ar 20 or more not settling, focal signs", detail: "IV benzodiazepine and thiamine 500 mg, then transfer to district ICU", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Escalation of treatment in alcohol withdrawal",
        steps: [
          { label: "Supportive care and thiamine", detail: "Fluids, nutrition, oral thiamine 100 mg TDS; CIWA-Ar under 8-10" },
          { label: "Oral fixed-dose benzodiazepine", detail: "Chlordiazepoxide 20-25 mg QID, taper over 5-7 days" },
          { label: "Symptom-triggered or front-loading", detail: "Diazepam 10-20 mg every 1-2 h or chlordiazepoxide 50-100 mg when CIWA-Ar 8-10 or more" },
          { label: "IV benzodiazepine for DTs or seizure", detail: "Diazepam 10-20 mg IV every 5-10 min or lorazepam 2-4 mg IV", tone: "decision" },
          { label: "Resistant DTs in ICU", detail: "Phenobarbital, then propofol with intubation; dexmedetomidine adjunct only", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Hallucinosis vs delirium tremens vs Wernicke",
        columns: ["Feature", "Alcoholic hallucinosis", "Delirium tremens", "Wernicke encephalopathy"],
        rows: [
          ["Onset", "12-48 h after last drink", "48-96 h after last drink", "Any time; nutritional"],
          ["Sensorium", "Clear, oriented", "Clouded, fluctuating", "Confused, apathetic"],
          ["Autonomic signs", "Mild or absent", "Marked: fever, tachycardia, hypertension", "Usually absent"],
          ["Key sign", "Hallucinations with insight variable", "Visual hallucinations, coarse tremor, carphologia", "Nystagmus, ophthalmoplegia, ataxia"],
          ["Treatment", "Benzodiazepine, haloperidol adjunct", "IV benzodiazepine to light somnolence", "Thiamine 500 mg IV TDS"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Alcohol withdrawal** follows stopping or reducing heavy, prolonged drinking, within hours to days.",
            "**Delirium tremens** is withdrawal delirium, usually **48-96 hours** after the last drink.",
            "About half of dependent drinkers withdraw; only **3-5%** develop seizures or DTs.",
            "Untreated DTs killed **15-20%**; with treatment mortality is about **1-5%**.",
            "In India **5.2%** have harmful or dependent alcohol use (2019 national survey).",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Chronic drinking makes **GABA-A receptors fall** and **NMDA receptors rise**.",
            "Stopping leaves the brain hyperexcitable, with a **noradrenaline surge** from the locus coeruleus.",
            "**Kindling**: each withdrawal is worse than the last.",
            "Benzodiazepines work because they are **cross-tolerant** with alcohol at GABA-A.",
            "**Thiamine deficiency** damages mammillary bodies and medial thalami, causing Wernicke.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Tremor** from 6-24 hours: sweating, anxiety, insomnia, tachycardia.",
            "**Hallucinosis** at 12-48 hours with a **clear sensorium**.",
            "**Seizures** at 6-48 hours, peak 24 hours, single or a brief cluster.",
            "**DTs** at 48-96 hours: confusion, visual hallucinations, fever, tachycardia, lasting 1-5 days.",
            "**CIWA-Ar**: under 10 mild, 10-15 moderate, 16-19 severe, 20 or more very severe.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Record the **time of the last drink**; it places the patient on the timeline.",
            "Ask about **past seizures, DTs and detoxes**, the strongest risk predictors.",
            "Look for **nystagmus, ophthalmoplegia and ataxia**, the signs of Wernicke.",
            "Check for **head injury**, liver disease, infection and GI bleeding.",
            "Take a **collateral history**; drinkers usually under-report intake.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Capillary glucose** first in every confused or fitting drinker.",
            "CBC, LFT, and **sodium, potassium, magnesium and phosphate**.",
            "**CT head** for focal signs, head injury or an atypical seizure.",
            "ABG with **osmolar gap** if spurious liquor raises methanol concern.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Mild, low-risk withdrawal with a carer: **home detox** with daily review.",
            "**Chlordiazepoxide 20-25 mg four times daily**, tapered over 5-7 days.",
            "Give **thiamine** to everyone; oral 100 mg TDS if low risk.",
            "In liver failure or the elderly use **lorazepam or oxazepam**.",
            "Plan **relapse prevention** before the taper ends.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit if **CIWA-Ar 15 or more**, past seizures or DTs, comorbidity or no carer.",
            "**Symptom-triggered** benzodiazepine when CIWA-Ar is 8-10 or more.",
            "DTs: **diazepam 10-20 mg IV** every 5-10 minutes until lightly drowsy.",
            "Resistant DTs: **phenobarbital** then propofol in ICU.",
            "Withdrawal seizure: **IV lorazepam**; phenytoin does not work.",
            "Intoxication: ABC, recovery position, glucose and **thiamine before glucose**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Wernicke**: confusion, eye signs, ataxia; give **thiamine 500 mg IV TDS**.",
            "Untreated Wernicke leads to **Korsakoff** amnesia with confabulation.",
            "DT complications: **aspiration, arrhythmia, hyperthermia** and electrolyte loss.",
            "Correct sodium slowly to avoid **osmotic demyelination**.",
            "Refer to ICU for DTs not settling, **respiratory depression** or focal signs.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ASAM 2020** favours symptom-triggered dosing and PAWSS risk scoring.",
            "**Carbamazepine or gabapentin** suit mild-moderate outpatient withdrawal only.",
            "**ICD-11** codes withdrawal 6C40.4 with seizure and perceptual subtypes.",
            "**Phenobarbital** evidence is growing, but benzodiazepines remain first line.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in alcohol withdrawal",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Chlordiazepoxide", "20-25 mg (up to 50 mg) orally QID; 50-100 mg symptom-triggered", "Taper over 5-7 days", "Sedation; accumulates in liver failure and elderly"],
            ["Diazepam", "10 mg orally TDS-QID; DTs 10-20 mg IV every 5-10 min", "Self-tapers; 5-7 days", "Oversedation; avoid IM"],
            ["Lorazepam", "1-2 mg orally every 4-6 h; 2-4 mg IV for seizure or DTs", "5-7 days", "Choice in liver failure and elderly"],
            ["Thiamine", "500 mg IV TDS (Wernicke); 250 mg IV/IM OD (prophylaxis); 100 mg orally TDS", "2-3 days, then 3-5 days, then oral", "Give before glucose; infuse over 30 min"],
            ["Haloperidol", "0.5-5 mg orally, IM or IV", "Short adjunct course", "Lowers seizure threshold; QT; never alone"],
            ["Phenobarbital", "IV loading in monitored setting", "Specialist use", "Respiratory depression; resistant DTs only"],
          ],
        },
        {
          heading: "Withdrawal syndromes by timeline",
          columns: ["Syndrome", "Onset", "Sensorium", "Key feature"],
          rows: [
            ["Minor withdrawal", "6-24 h", "Clear", "Tremor, sweating, anxiety"],
            ["Hallucinosis", "12-48 h", "Clear", "Hallucinations, near-normal vitals"],
            ["Seizures", "6-48 h", "Brief post-ictal", "Generalised, single or cluster"],
            ["Delirium tremens", "48-96 h", "Clouded", "Fever, tachycardia, visual hallucinations"],
          ],
        },
        {
          heading: "Differential of the confused drinker",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Wernicke encephalopathy", "Nystagmus, ophthalmoplegia, ataxia", "Clinical; MRI"],
            ["Hepatic encephalopathy", "Asterixis, jaundice, no autonomic storm", "LFT, INR, ammonia"],
            ["Hypoglycaemia", "Reverses with glucose", "Capillary glucose"],
            ["Subdural haematoma", "Focal signs after a fall", "CT head"],
            ["Methanol poisoning", "Blurred vision, acidosis after hooch", "ABG, osmolar gap"],
          ],
        },
      ],
      remember: [
        "**6-12-24-48**: tremor 6 h, hallucinosis 12 h, seizures peak 24 h, DTs from 48 h.",
        "Hallucinosis is **clear**; DTs is **clouded**.",
        "**Thiamine before glucose**, and parenteral when Wernicke is possible.",
        "**Phenytoin does not stop rum fits**; benzodiazepines do.",
        "**LOT** benzodiazepines (lorazepam, oxazepam, temazepam) in liver failure.",
        "Full Wernicke triad in under one in five; use **Caine 2 of 4**.",
        "**Detox is not treatment**; start relapse prevention.",
      ],
    },
  },
};

export default revision;
