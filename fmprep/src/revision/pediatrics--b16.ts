import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-learning-disability": {
    checked: "2026-12",
    updated: [
      "DEPwD guidelines of 18 November 2026 replace the March 2024 norms: IQ 85 or above, 6 months of failed intervention, NIMHANS or NIEPID tools (seen through PTI reports).",
      "Adults: NIEPID Adult Assessment Tool now prescribed (DEPwD, November 2026).",
      "Supreme Court, October 2024: 40% benchmark disability alone does not bar medical admission.",
    ],
    master: {
      heading: "Specific learning disability - whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Persistent, unexpected difficulty in reading, writing or mathematics with normal intelligence, senses and teaching"],
        ["Burden", "About 8% of Indian school children (2023 meta-analysis); dyslexia about 80% of cases"],
        ["Cause", "Genetic and neurodevelopmental; preterm birth and language delay raise risk"],
        ["Mechanism", "Phonological deficit; under-active left temporo-parietal and occipito-temporal areas"],
        ["Types", "Dyslexia, dysgraphia, dyscalculia; mild, moderate, severe"],
        ["Clues", "Bright orally, poor on paper; reversals after 7-8 years; slow reading; avoids books"],
        ["Exclude", "Vision, hearing, low IQ, ADHD, absence epilepsy, thyroid, anaemia, depression, abuse, regression"],
        ["Tests", "IQ 85 or above, then NIMHANS SLD battery or NIEPID tool; about two classes behind"],
        ["Treatment", "Remedial education: phonemic awareness, phonics, fluency, vocabulary, comprehension"],
        ["Drugs", "None for SLD; methylphenidate or atomoxetine for ADHD"],
        ["Certificate", "RPwD Act 2016, UDID portal, medical authority; benchmark 40% or more"],
        ["School help", "Extra time, scribe, calculator, third-language exemption, oral tests"],
        ["Follow-up", "Every 3-6 months; mood, marks, plan goals; retest before board classes"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with poor school performance",
        steps: [
          { label: "History, notebooks, teacher report", detail: "Which subjects, since when, any change of school or language" },
          { label: "Any loss of learnt skills?", detail: "Yes: refer urgently - SSPE, Wilson disease, tumour, epilepsy", tone: "warn" },
          { label: "Check vision, hearing, thyroid, anaemia, seizures", detail: "Correct first, then reassess" },
          { label: "IQ test", detail: "70 or below: intellectual disability. 71-84: borderline. 85 or above: go on", tone: "decision" },
          { label: "NIMHANS SLD battery or NIEPID tool", detail: "About two classes behind, despite 6 months of targeted help" },
          { label: "Screen for ADHD, anxiety, depression" },
          { label: "SLD confirmed: remedial teaching and certificate", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder",
        steps: [
          { label: "Explain and stop blame", detail: "Intelligent child, not lazy; no punishment" },
          { label: "Classroom changes", detail: "Front seat, small steps, oral tests, extra time" },
          { label: "Remedial teaching", detail: "Small group, 2-3 or more sessions a week, 1-2 years or longer", tone: "good" },
          { label: "Treat comorbidity", detail: "Methylphenidate 0.3-1 mg/kg/day for ADHD; CBT for anxiety" },
          { label: "Certificate and board concessions", detail: "UDID portal; school registers the child with the board" },
          { label: "Suicidal thoughts or regression", detail: "Same-day referral", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "SLD, slow learner and ADHD",
        columns: ["Feature", "SLD", "Borderline intelligence", "ADHD"],
        rows: [
          ["IQ", "85 or above", "71-84", "Any"],
          ["Subjects", "Reading, writing or mathematics", "All", "Varies day to day"],
          ["Oral answers", "Good", "Weak", "Good when attending"],
          ["Main help", "Remedial teaching", "Slower pace, life skills", "Behaviour therapy, stimulant"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "SLD is an **unexpected** difficulty in reading, writing or mathematics in a child with normal intelligence.",
            "It lasts at least **6 months despite targeted help**.",
            "About **8%** of Indian school children are affected (2023 pooled estimate).",
            "**Dyslexia** is the commonest type, about 80% of cases.",
            "It is lifelong, but early teaching improves function.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Mostly **genetic**; about 40-50% risk if a parent or sibling is affected.",
            "Preterm birth, low birth weight and **early language delay** raise the risk.",
            "It is **not** due to laziness, poor parenting or weak eye muscles.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The core defect in dyslexia is **phonological**: linking letters to sounds.",
            "Left temporo-parietal and occipito-temporal reading areas are under-active.",
            "Decoding uses up working memory, so understanding fails next.",
            "Irregular English unmasks the problem more than regular Indian scripts.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Preschool: late speech, cannot rhyme, does not learn letters.",
            "Early school: guesses words, skips lines, **reversals after 7-8 years**.",
            "Later: slow reading, unfinished papers, **good oral but poor written answers**.",
            "It may present as headache, stomach ache or school refusal.",
            "**ADHD** coexists in about 20-40%.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Low marks in **all subjects** suggest low intelligence.",
            "Always check **vision and hearing** first.",
            "Staring spells suggest **absence epilepsy**.",
            "**Regression is never SLD**: think SSPE, Wilson disease or tumour.",
            "A recent fall in marks suggests depression, bullying or abuse.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "IQ test first: **85 or above** is needed for an Indian SLD certificate.",
            "Then the **NIMHANS SLD battery** or NIEPID Grade Level Assessment.",
            "About **two classes behind** supports the diagnosis.",
            "EEG or MRI only for seizures, focal signs or regression.",
            "**PRASHAST** is a school screening checklist, not a diagnosis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Remedial education** is the treatment; no drug cures SLD.",
            "Five parts: phonemic awareness, phonics, fluency, vocabulary, comprehension.",
            "Make an **individualised education plan** with 3-monthly goals.",
            "Tell the family the child is intelligent; stop punishment.",
            "Avoid memory tonics, eye exercises and special diets.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Treat **ADHD** with methylphenidate or atomoxetine; continue remedial teaching.",
            "Apply on the **UDID portal** under the RPwD Act 2016.",
            "Benchmark disability is **40% or more**.",
            "Board help: extra time, scribe, calculator, third-language exemption.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer the same day for **suicidal thoughts**, abuse or regression.",
            "Review every **3-6 months**: marks, mood, sleep, attention, growth.",
            "Retest before board classes so papers are ready in time.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**November 2026** guidelines replaced the March 2024 norms.",
            "Older rule: certify from 8 years, repeat at 14 and 18. Check the new Gazette.",
            "40% disability alone does not bar medical admission (Supreme Court 2024).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for coexisting problems (none treats SLD)",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Methylphenidate", "5 mg oral once or twice daily; 0.3-1 mg/kg/day, maximum 60 mg", "Review yearly", "Poor appetite, insomnia, raised BP, tics"],
            ["Atomoxetine", "0.5 then 1.2 mg/kg/day oral", "Full effect in 4-6 weeks", "Nausea, suicidal thoughts, liver injury"],
            ["Elemental iron", "3 mg/kg/day oral", "2-3 months after Hb is normal", "Constipation, black stools"],
            ["Fluoxetine", "10 mg then 20 mg oral each morning", "6-12 months after recovery", "Early suicidal thoughts; specialist start"],
          ],
        },
        {
          heading: "Types of SLD",
          columns: ["Type", "Problem", "Help"],
          rows: [
            ["Dyslexia", "Reading and spelling", "Structured phonics, extra time"],
            ["Dysgraphia", "Writing and spelling", "Occupational therapy, typing, scribe"],
            ["Dyscalculia", "Numbers and calculation", "Concrete aids, calculator"],
          ],
        },
        {
          heading: "Poor school performance: quick differential",
          columns: ["Cause", "Clue"],
          rows: [
            ["SLD", "Good orally, poor on paper"],
            ["Slow learner", "IQ 71-84, all subjects low"],
            ["ADHD", "Inattention in two settings"],
            ["Absence epilepsy", "Staring spells"],
            ["Glue ear or refractive error", "Fails hearing or vision test"],
            ["Regression", "Loses learnt skills"],
          ],
        },
      ],
      remember: [
        "Unexpected failure: bright in speech, poor on paper.",
        "Order: eyes, ears, exclude disease, IQ, SLD battery.",
        "IQ 85 or above plus 6 months of failed help plus named tool.",
        "Stimulants treat ADHD, not dyslexia.",
        "Regression is never SLD.",
        "Five parts of reading: phonemic awareness, phonics, fluency, vocabulary, comprehension.",
      ],
    },
  },
  "pediatrics-adolescent-risk-behaviours": {
    checked: "2026-12",
    updated: [
      "National school survey (Natl Med J India 2025): 15.1% ever used a substance; mean starting age 12.9 years.",
      "Supreme Court, May 2025: urged reform for consensual adolescent relationships; age of consent stays 18.",
      "HPV single dose for girls aged 14, national campaign from 28 February 2026.",
    ],
    master: {
      heading: "Adolescent risk behaviours - whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Actions at 10-19 years that raise the chance of injury, disease, dependence or social harm"],
        ["Groups", "Substances, unsafe sex, violence and injury, self-harm, poor diet, inactivity"],
        ["Burden", "15.1% of students ever used a substance; mean start 12.9 years; inhalants 11.3 years"],
        ["Mechanism", "Reward system matures early, prefrontal control in the mid-20s; peers amplify"],
        ["Risk factors", "Peer or family use, conflict, abuse, depression, ADHD, school failure"],
        ["Assessment", "Alone, limits of confidentiality, HEADSSS"],
        ["Screen", "CRAFFT 2.1: 2 or more needs assessment; PHQ-A 10 or more"],
        ["Substance care", "5 As, motivational interviewing, quit plan, nicotine gum, refer dependence"],
        ["Sexual health", "Counselling, condoms, emergency contraception 72 hours, HIV prophylaxis 72 hours"],
        ["Self-harm", "Direct questions, safety plan, remove pesticides, Tele-MANAS 14416"],
        ["Law", "POCSO Sections 19 and 21; guardian consent for abortion; identity can be withheld"],
        ["Admit", "Suicide plan, overdose, psychosis, assault, unsafe home"],
        ["Prevention", "RKSK, life skills, school programme, parents, tobacco law"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Adolescent in the OPD",
        steps: [
          { label: "Meet adolescent and parent together", detail: "Hear the parent's worries" },
          { label: "See the adolescent alone", detail: "Explain confidentiality and its limits" },
          { label: "HEADSSS, easy to sensitive", detail: "Add CRAFFT and PHQ-A if needed" },
          { label: "Danger now?", detail: "Suicide plan, overdose, assault, unsafe home: act the same day", tone: "warn" },
          { label: "Some risk: brief intervention", detail: "Agree one goal; review in 1-2 weeks", tone: "decision" },
          { label: "Low risk: praise strengths", detail: "Vaccines, safety advice, yearly review", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Substance use: match the action to the stage",
        steps: [
          { label: "No use", detail: "Praise; safe-ride plan", tone: "good" },
          { label: "Experimenting", detail: "Clear advice to stop; refusal skills" },
          { label: "CRAFFT 2 or more", detail: "Full assessment, 5 As, quit date, review in 1-2 weeks" },
          { label: "Dependence", detail: "Nicotine gum 2 mg for tobacco; refer for alcohol, opioids, inhalants" },
          { label: "Overdose or withdrawal", detail: "Airway, glucose, naloxone 0.1 mg/kg for opioids; admit", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Minor who has had sexual contact",
        root: "Person under 18 years",
        arms: [
          { label: "Within 72 hours", tone: "warn", steps: ["Treat injuries first", "Levonorgestrel 1.5 mg once", "HIV prophylaxis for 28 days"] },
          { label: "Pregnant", tone: "decision", steps: ["Confirm gestation and safety", "Guardian consent for abortion", "Identity withheld on request"] },
          { label: "Always", steps: ["Report under POCSO Section 19", "Test HIV, syphilis, hepatitis B", "Counselling and follow-up"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Risk behaviours are harmful actions at **10-19 years**; they **cluster together**.",
            "**15.1%** of surveyed Indian students had ever used a substance (2025 report).",
            "Mean starting age was **12.9 years**; inhalants began at 11.3 years.",
            "Tobacco use at 13-15 years was about **8.4%** (GYTS-4).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Friends or family who use substances raise the risk most.",
            "Also conflict, abuse, depression, ADHD and school failure.",
            "**One caring adult**, sport and liking school protect.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The **reward system** matures early; the **prefrontal cortex** matures in the mid-20s.",
            "Friends nearby make risk feel more rewarding.",
            "The young brain becomes dependent faster.",
            "Solvents sensitise the heart to adrenaline and can cause sudden death.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "See the adolescent **alone** and explain the limits of confidentiality.",
            "**HEADSSS**: Home, Education, Eating, Activities, Drugs, Sexuality, Suicide, Safety.",
            "Start with easy questions; ask about friends before asking about self.",
            "Falling marks, headaches or mood change may be the only clue.",
            "Ask directly about suicide; it does not plant the idea.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Rash round the mouth suggests **glue sniffing**.",
            "**Pinpoint pupils and slow breathing** mean opioids.",
            "Reduced mouth opening suggests submucous fibrosis from gutka.",
            "Look for cuts on the forearms and thighs.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**CRAFFT of 2 or more** needs full assessment.",
            "Do not do a secret drug test for parents.",
            "If sexually active: pregnancy test, HIV, syphilis, hepatitis B.",
            "In overdose: glucose, ECG, electrolytes, paracetamol level.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use the **5 As**: Ask, Advise, Assess, Assist, Arrange.",
            "Set a quit date and list triggers; quit line **1800-11-2356**.",
            "Emergency contraception: **levonorgestrel 1.5 mg** once within 72 hours.",
            "Self-harm: written safety plan and lock away pesticides.",
            "**Tele-MANAS 14416** is free, day and night.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for suicide plan, overdose, psychosis, assault or unsafe home.",
            "Opioid overdose: ventilate, then **naloxone 0.1 mg/kg** (maximum 2 mg).",
            "Always check **glucose** in a drunk child.",
            "Solvent use: keep calm, oxygen, ECG monitor.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Under 18, a sexual act is an offence **even if willing**; report it under POCSO.",
            "Not reporting: up to **6 months** in prison, a fine, or both.",
            "Abortion in a minor needs the **guardian's written consent**.",
            "Her identity can be withheld if she and her guardian ask.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review in **1-2 weeks**, then monthly for 3 months.",
            "Refer dependence, inhalant or injecting use, and psychosis.",
            "Expect relapse; restart without blame.",
            "The Supreme Court urged reform in 2025, but **18 remains the age of consent**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Key drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nicotine gum", "2 mg, chew and park", "8-12 weeks", "Hiccups; counselling needed"],
            ["Levonorgestrel", "1.5 mg oral once", "Within 72 hours", "Nausea; test if period 7 days late"],
            ["Tenofovir + lamivudine + dolutegravir", "300 + 300 + 50 mg oral daily (30 kg and over)", "28 days", "Start within 72 hours"],
            ["Fluoxetine", "10 mg then 20 mg oral", "6-12 months after recovery", "Early suicidal thoughts"],
            ["Naloxone", "0.1 mg/kg IV/IM, maximum 2 mg", "Repeat every 2-3 minutes", "Wears off early; observe"],
          ],
        },
        {
          heading: "Substance clues",
          columns: ["Substance", "Clue", "Danger"],
          rows: [
            ["Inhalant", "Solvent smell, rash round mouth", "Sudden arrhythmia"],
            ["Opioid", "Pinpoint pupils", "Stops breathing"],
            ["Cannabis", "Red eyes, fast pulse", "Psychosis"],
            ["Alcohol", "Smell, ataxia", "Hypoglycaemia, injury"],
            ["Gutka", "Stained teeth, tight mouth", "Submucous fibrosis, cancer"],
          ],
        },
        {
          heading: "Keep private or disclose",
          columns: ["Keep confidential", "Must act or disclose"],
          rows: [
            ["Occasional smoking or drinking", "Dependence or overdose"],
            ["Questions about sexuality", "Sexual offence under 18"],
            ["Low mood without risk", "Suicide plan"],
            ["Family arguments", "Abuse or unsafe home"],
          ],
        },
      ],
      remember: [
        "HEADSSS: easy questions first, sensitive ones last.",
        "CRAFFT: Car, Relax, Alone, Forget, Friends, Trouble. Two or more is positive.",
        "Early accelerator, late brake explains adolescent risk-taking.",
        "Never promise total secrecy.",
        "72 hours: levonorgestrel and HIV prophylaxis.",
        "Treat first, report next, name withheld on request in an abortion.",
        "One risk found means ask about all.",
      ],
    },
  },
  "pediatrics-wheezing-preschool": {
    checked: "2026-12",
    updated: [
      "GINA 2025: asthma at 5 years and under is diagnosed with three clinical criteria, without lung tests.",
      "GINA November 2025 correction: nebulised salbutamol under 5 years is 2.5 mg, not 0.25 mg.",
      "GINA 2026: new acute flow charts for 5 years and under; oxygen only if SpO2 is under 92%.",
    ],
    master: {
      heading: "Recurrent preschool wheeze - whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Repeated expiratory wheeze at 5 years or younger, mostly with viral colds"],
        ["Outlook", "About half of preschool wheezers have asthma at school age"],
        ["Mechanism", "Small airways, viral oedema and mucus; type 2 inflammation in atopic children"],
        ["Patterns", "Episodic viral wheeze; multiple-trigger wheeze"],
        ["Asthma criteria", "Recurrent wheeze, no other likely cause, response to treatment - all three"],
        ["Exclude", "Foreign body, TB, reflux, malacia, cystic fibrosis, heart failure, wet-cough bronchitis"],
        ["Tests", "SpO2 in an attack; X-ray only for warning signs; no spirometry"],
        ["Attack", "Salbutamol 2-6 puffs by spacer every 20 minutes for 1 hour, or 2.5 mg nebulised"],
        ["Oxygen", "If SpO2 is under 92%"],
        ["Oral steroid", "Only if severe or admitted: 1-2 mg/kg for 3-5 days, maximum 20 or 30 mg"],
        ["Preventer", "Low-dose inhaled steroid for 2-3 months, then review"],
        ["Device", "MDI with spacer; mask under 4 years; one puff, 5-6 breaths"],
        ["Refer", "Onset at birth, one-sided signs, clubbing, poor growth, no response"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Recurrent wheeze at 5 years or younger",
        steps: [
          { label: "Confirm it is wheeze", detail: "Hear it yourself or see a phone video" },
          { label: "Any warning sign?", detail: "Onset at birth, choking, one-sided, wet cough, clubbing, poor growth: investigate or refer", tone: "warn" },
          { label: "Only with colds, or between colds too?", detail: "Between colds, eczema or parental asthma favours asthma", tone: "decision" },
          { label: "Infrequent and mild", detail: "Salbutamol as needed and advice" },
          { label: "Frequent or severe", detail: "Daily low-dose inhaled steroid for 2-3 months" },
          { label: "Review the trial", detail: "Better: lowest dose, later stop. Not better: stop and re-think", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Acute attack at 5 years or younger",
        steps: [
          { label: "Assess", detail: "Speech, drinking, colour, breathing, pulse, SpO2" },
          { label: "Salbutamol by spacer", detail: "2-6 puffs every 20 minutes for 1 hour, or 2.5 mg nebulised" },
          { label: "Oxygen", detail: "If SpO2 is under 92%" },
          { label: "Severe: add ipratropium and prednisolone", detail: "250 microgram nebulised; 1-2 mg/kg, maximum 20 mg under 2 years, 30 mg at 2-5", tone: "warn" },
          { label: "No response: hospital or ICU", detail: "Magnesium sulphate 40-50 mg/kg IV over 20 minutes", tone: "warn" },
          { label: "Better: home with a plan", detail: "Salbutamol 3-4 hourly or less; review in 1-2 days", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Viral wheeze or asthma",
        columns: ["Feature", "Viral wheeze", "Asthma likely"],
        rows: [
          ["Trigger", "Colds only", "Colds, running, laughing, night"],
          ["Between attacks", "Well", "Symptoms"],
          ["Atopy", "Absent", "Eczema, parental asthma"],
          ["Preventer response", "Small", "Clear"],
          ["Future", "Usually outgrown", "More often persists"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Wheeze is a musical sound, mainly on **breathing out**, from narrowed lower airways.",
            "Recurrent usually means **3 or more** episodes.",
            "About 1 in 3 children wheezes before 3 years.",
            "About **half** of preschool wheezers have asthma at school age.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Rhinovirus** and RSV trigger most attacks.",
            "Eczema, food allergy and a **parent with asthma** favour asthma.",
            "Smoke, wood fires, mosquito coils and incense worsen it.",
            "Preterm birth means smaller airways.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "A small fall in radius causes a big rise in resistance.",
            "Viral wheeze is mostly oedema, mucus and **neutrophils**.",
            "Atopic wheeze is **eosinophilic** and responds to inhaled steroid.",
            "Salbutamol receptors work from birth.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Episodic viral wheeze**: only with colds.",
            "**Multiple-trigger wheeze**: also with running, laughing and at night.",
            "Asthma needs all three: **recurrent wheeze, no other cause, response to treatment** (GINA 2025).",
            "Pattern can change, so review every few months.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask for a **phone video** of the noise.",
            "Ask about symptoms **between colds**.",
            "Growth and chest are normal between attacks.",
            "**One-sided wheeze** means foreign body until proved otherwise.",
            "Clubbing, daily wet cough or poor growth do not fit asthma.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; spirometry is not needed.",
            "Measure **SpO2** in every attack.",
            "X-ray only for focal signs, choking, TB or poor response.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Attack: **salbutamol 2-6 puffs** by spacer every 20 minutes for 1 hour.",
            "Mild viral wheeze: salbutamol only; **no oral steroid, no antibiotic**.",
            "Device: **MDI with spacer**, with a mask under 4 years.",
            "One puff, **5-6 breaths**, then the next puff.",
            "Make the home smoke-free.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Frequent or severe: **daily low-dose inhaled steroid for 2-3 months**.",
            "Fluticasone 50, beclometasone 100, or nebulised budesonide 500 microgram a day.",
            "No benefit: **stop** and look for another cause.",
            "Not controlled: check technique first, then double the dose and refer.",
            "Montelukast 4 mg is second choice; watch behaviour.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Severe: cannot drink, drowsy, **SpO2 under 92%** or silent chest.",
            "Give oxygen, salbutamol 2.5 mg and ipratropium 250 microgram.",
            "**Prednisolone 1-2 mg/kg** for 3-5 days if severe or admitted.",
            "Magnesium 40-50 mg/kg IV if there is no response.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review in **1-2 days**, 4-6 weeks and 3 months.",
            "Refer onset at birth, poor growth, focal signs or no response.",
            "Give a **written action plan** and a yearly influenza vaccine.",
            "GINA 2026 has new acute flow charts for this age.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Salbutamol MDI", "2-6 puffs (100 microgram) by spacer", "Every 20 minutes for 1 hour", "Tremor, fast pulse"],
            ["Salbutamol nebulised", "2.5 mg", "Every 20 minutes for 1 hour", "Not 0.25 mg"],
            ["Prednisolone", "1-2 mg/kg oral; maximum 20 mg under 2 years, 30 mg at 2-5", "3-5 days", "Only severe or admitted"],
            ["Fluticasone propionate", "50 microgram a day by spacer", "2-3 month trial", "Thrush, slight early growth slowing"],
            ["Budesonide nebulised", "500 microgram a day", "2-3 month trial", "Wipe face after use"],
            ["Montelukast", "4 mg oral at night", "Stop if no benefit", "Nightmares, mood change"],
          ],
        },
        {
          heading: "What else can it be",
          columns: ["Cause", "Clue"],
          rows: [
            ["Foreign body", "Choking, one-sided signs"],
            ["Bronchiolitis", "First episode under 2 years, crackles"],
            ["Tuberculosis", "Contact, weight loss, fixed wheeze"],
            ["Protracted bronchitis", "Wet cough over 4 weeks"],
            ["Cystic fibrosis", "Poor growth, clubbing"],
            ["Heart failure", "Sweating with feeds, murmur"],
          ],
        },
        {
          heading: "Preventer: start, continue or stop",
          columns: ["Finding", "Action"],
          rows: [
            ["Few mild viral attacks", "No preventer"],
            ["3 or more a year, or between colds", "Start low dose"],
            ["Clear benefit at 3 months", "Lowest dose, later try stopping"],
            ["No benefit at 3 months", "Stop, re-think, refer"],
          ],
        },
      ],
      remember: [
        "Recurrent, Responsive, no other Reason = asthma under 5.",
        "Spacer equals nebuliser in mild to moderate attacks.",
        "One puff, five to six breaths.",
        "Trial, review, stop.",
        "One-sided wheeze is a foreign body until proved otherwise.",
        "92 is the preschool number for oxygen.",
        "Inhaled steroid controls but does not cure.",
      ],
    },
  },
  "pediatrics-picky-eating": {
    checked: "2026-12",
    updated: [
      "Paediatric feeding disorder (2019 consensus) and the 2025 US expert consensus on how it overlaps with ARFID.",
      "Repeated tasting for 8-10 days or more is supported at 4-24 months (systematic review 2019; USDA review 2025).",
      "No IAP guideline specific to picky eating was found in December 2026.",
    ],
    master: {
      heading: "Picky eating - whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Limited variety or amount of food in an otherwise well child"],
        ["Course", "About 27% at 3 years, 13% at 6 years; most settle"],
        ["Why", "Growth slows after 1 year; independence; fear of new foods"],
        ["What prolongs it", "Excess milk, grazing, juice, screens, force"],
        ["Patterns", "Limited appetite, selective intake, fear of feeding"],
        ["First step", "Plot weight and height with earlier points"],
        ["Warning signs", "Centiles crossed, choking, vomiting, lost food groups, delay, neglect"],
        ["Tests", "None if well; Hb if pale or on much milk; full work-up if growth falters"],
        ["Advice", "Parent: what, when, where. Child: whether and how much"],
        ["Routine", "3 meals, 2 snacks, 20-30 minutes, no screen, no force"],
        ["Milk", "400-500 mL a day, in a cup"],
        ["Drugs", "Iron 3 mg/kg/day if anaemic; no tonic or routine cyproheptadine"],
        ["Follow-up", "4-6 weeks; 2-4 weeks if growth is slow; refer if no change in 3 months"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "'My child does not eat'",
        steps: [
          { label: "Plot weight, height and earlier points", detail: "WHO chart; arm circumference at 6-59 months" },
          { label: "Any warning sign?", detail: "Centiles crossed, choking, vomiting, delay, oedema: investigate or refer", tone: "warn" },
          { label: "Take a food and milk history", detail: "Ask about bottle, juice, biscuits and who feeds" },
          { label: "Pale, or much milk?", detail: "Check Hb; iron 3 mg/kg/day; milk 400-500 mL", tone: "decision" },
          { label: "Well child, steady growth", detail: "Show the chart and reassure", tone: "good" },
          { label: "Responsive feeding plan", detail: "Two or three changes; review in 4-6 weeks" },
        ],
      },
      {
        kind: "cycle",
        heading: "The pressure loop to break",
        steps: [
          { label: "Child eats less", detail: "Normal after 1 year" },
          { label: "Parent worries and pushes", detail: "Force, bribe, phone", tone: "warn" },
          { label: "Child is stressed and refuses" },
          { label: "Milk or biscuits are given instead", detail: "Hunger and iron fall", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Picky eating or ARFID",
        columns: ["Feature", "Picky eating", "ARFID"],
        rows: [
          ["Growth", "Steady", "May fall"],
          ["Foods", "Every group present", "Groups lost"],
          ["Deficiency", "Rare", "Common"],
          ["Body-image worry", "No", "No"],
          ["Treatment", "Reassure and advise", "Feeding team"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Picky eating is a **limited variety or amount** of food in a well child.",
            "It is common: about **27% at 3 years** and 13% at 6 years.",
            "About **two thirds** settle within 3 years.",
            "Undernutrition is common in India, so **plot before you reassure**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Growth slows after 1 year, so **appetite falls**.",
            "Fear of new foods is normal at 2-6 years.",
            "**Too much milk**, juice and snacks fill the child.",
            "Force, bribes and screens make refusal last.",
            "Late start of lumpy food causes texture refusal.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Toddlers balance energy over **days**, not at one meal.",
            "Pressure causes stress, and stress reduces appetite.",
            "Milk is poor in iron; **iron lack reduces appetite** further.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Three patterns: **limited appetite, selective intake, fear of feeding**.",
            "**Feeding disorder**: poor intake with medical, nutrition, skill or psychosocial problems.",
            "**ARFID**: weight loss, deficiency, supplement dependence or social harm, without body-image worry.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Take a **24-hour food and milk history**.",
            "Ask who feeds, how long, and what happens on refusal.",
            "Ask about choking, vomiting, stools, pica and development.",
            "Plot **weight, height and arm circumference** with earlier points.",
            "Look for pallor, vitamin signs, bad teeth and abnormal tone.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No test** if growth and examination are normal.",
            "Check **haemoglobin** if pale or on much milk.",
            "Poor growth: blood count, urine, stool, tTG-IgA, TSH, TB tests as needed.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Show the growth chart and **reassure**.",
            "Parent decides **what, when, where**; child decides **whether and how much**.",
            "3 meals and 2 snacks, 20-30 minutes, with the family, no screen.",
            "Milk **400-500 mL a day** in a cup.",
            "Offer a new food daily for **8-10 days or more**.",
            "Never force, bribe or chase.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Iron deficiency: **elemental iron 3 mg/kg/day**, then 2-3 months after Hb is normal.",
            "Add ghee, egg, dal, nut paste and vitamin C fruit.",
            "**No tonics**; cyproheptadine is not for routine use.",
            "Severe selectivity or fear needs a feeding team.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Two centile lines crossed** or weight loss.",
            "Arm circumference **under 11.5 cm** or oedema of both feet.",
            "Choking, recurrent pneumonia or persistent vomiting.",
            "Loss of a food group, delay, autism or neglect.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Well child: review in **4-6 weeks**.",
            "Slow growth or anaemia: weigh every 2-4 weeks.",
            "Use Anganwadi growth monitoring and the MCP card.",
            "Refer for red flags or no change in **3 months**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs - only for a proven need",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Elemental iron", "3 mg/kg/day oral", "2-3 months after Hb is normal", "Constipation, black stools; keep locked away"],
            ["Iron-folic acid syrup", "1 mL oral twice a week, 6-59 months", "Programme", "Not in acute illness or thalassaemia"],
            ["Albendazole", "200 mg at 1-2 years, 400 mg from 2 years", "Twice a year", "Crush the tablet"],
            ["Vitamin A", "2 lakh IU oral (1 lakh at 9 months)", "Every 6 months to 5 years", "Vomiting in excess"],
            ["Cyproheptadine", "Not routine", "Specialist only", "Sleepiness; effect is lost on stopping"],
          ],
        },
        {
          heading: "Cut-offs",
          columns: ["Measure", "Fine", "Act"],
          rows: [
            ["Weight trend", "Follows its line", "Crosses two lines down"],
            ["Arm circumference", "12.5 cm or more", "Under 11.5 cm is severe"],
            ["Milk", "400-500 mL", "Over 720 mL a day"],
            ["Meal time", "20-30 minutes", "Over 45 minutes"],
          ],
        },
        {
          heading: "Pattern and first step",
          columns: ["Pattern", "Clue", "First step"],
          rows: [
            ["Limited appetite", "Active, distracted, much milk", "Routine; water between meals"],
            ["Selective intake", "Refuses textures or colours", "Daily small tastes"],
            ["Fear of feeding", "Cries at sight of food", "Stop force; treat pain"],
          ],
        },
      ],
      remember: [
        "Plot first, reassure second.",
        "Parent provides, child decides.",
        "Always ask: how much milk?",
        "One tablespoon of each food per year of age.",
        "Eight to ten tastes or more before giving up.",
        "No screen, no force, no bribe.",
        "ARFID has no fear of fatness.",
      ],
    },
  },
};

export default revision;
