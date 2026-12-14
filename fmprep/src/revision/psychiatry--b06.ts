import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-psychiatric-examination": {
    checked: "2026-10",
    updated: [
      "ICD-11 CDDR (2024): psychosis recorded with symptom specifiers; catatonia is a separate grouping recorded on its own in the MSE.",
      "DSM-5-TR (2022): prolonged grief disorder added; symptom codes for suicidal behaviour and non-suicidal self-injury.",
      "NICE NG225 (2022): no risk scales or low/medium/high stratification to decide discharge; needs-based psychosocial assessment and safety plan.",
      "WHO mhGAP guideline update (2023): non-specialist assessment and care of priority mental disorders reaffirmed.",
      "NCRB ADSI 2023 (released 2025): 1,71,418 suicides, rate 12.3 per lakh.",
    ],
    master: {
      heading: "Master revision table - psychiatric history, MSE and risk assessment",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**History = longitudinal** (illness and person over time, from patient and **reliable informant**); **MSE = cross-sectional** record of appearance, behaviour, speech, mood/affect, thought, perception, cognition, insight, judgement at interview; ends in **risk statement and formulation**."],
        ["Burden", "WHO 2022: **970 million (1 in 8)** with a mental disorder; **NMHS 2015-16: current 10.6%, lifetime 13.7%, treatment gap 70-92%**; NCRB 2023: **1,71,418 suicides, 12.3 per lakh**; about a quarter of primary care attenders."],
        ["History headings", "Identification and **informant reliability**; chief complaints with duration; HOPI (onset, **course**, precipitants, biological functions, **negative history**); treatment, past, medical, **family (3-generation genogram)**, personal (milestones, education, occupation, marital, substance); **premorbid personality**."],
        ["MSE order", "**ASEPTIC**: Appearance and behaviour, Speech, Emotion (**mood = climate, affect = weather**), Perception, Thought (stream, form, content, possession), Insight and judgement, Cognition - plus **risk**."],
        ["Key psychopathology", "**Flight of ideas** - mania; **loosening, thought block** - schizophrenia; **perseveration** - organic; **delusion** = false, firm, unshakeable, out of keeping with culture; **Schneider FRS** suggestive not diagnostic; catatonia **3 of 12**."],
        ["Perception clues", "**Auditory** - schizophrenia; **visual, tactile** - delirium, substances; **olfactory, gustatory** - temporal lobe; **hypnagogic/hypnopompic** normal; **Charles Bonnet** in visual loss with insight; pseudohallucination in inner space."],
        ["Cognition at bedside", "Orientation 3 spheres; **digit span 7 plus or minus 2** (attention); serial 7s; **3-word recall at 5 min**; animal fluency **15 or more/min**; **MMSE 24+** normal, **MoCA 26+** normal (+1 if 12 years education or less); **HMSE** for low literacy; **4AT 4+** delirium."],
        ["Insight and judgement", "**Six grades**: denial, slight awareness, blames others, unknown cause in self, **intellectual**, **true emotional**; judgement test/social/**personal**; insight is **not capacity** (MHCA s.4)."],
        ["Organic red flags", "**Onset after 40, abrupt onset, clouded or fluctuating consciousness, disorientation, visual hallucinations, abnormal vitals, focal signs** - CBC, glucose, Na, Ca, RFT, LFT, TSH, B12, HIV, VDRL, urine drug screen; CT/MRI, EEG, LP and anti-NMDAR as indicated."],
        ["Risk assessment", "**Graded suicide questions** (wish to die, plan, means, preparations, past attempt); violence (**past violence best predictor**, command hallucinations, named victim); self-neglect; exploitation; dependants; **NICE NG225: no risk scores to decide discharge**."],
        ["Acute setting", "**ABC and medical clearance first**; **thiamine before glucose**; de-escalate then **lorazepam 1-2 mg IM** or **haloperidol 5 mg + promethazine 25-50 mg IM**; catatonia - **lorazepam challenge 1-2 mg IV/IM**."],
        ["MHCA 2017", "Capacity **s.4**, advance directive s.5, nominated representative s.14, confidentiality **s.23**, independent s.86, **supported admission up to 30 days s.89**, **emergency treatment 72 h s.94**, restraint s.97, **attempted suicide s.115**."],
        ["Follow-up and programme", "Brief MSE and **suicide question at every visit**; PHQ-9/GAD-7 every 2-4 weeks; DMHP free drugs; **Tele-MANAS 14416**; Ayushman Arogya Mandir screening; **NSPS 2022: 10% fall in suicide mortality by 2030**."],
        ["Exam one-liners", "MSE in **present tense**, only what is seen; **asking about suicide does not plant it**; never skip cognition in a 'psychiatric' patient; formulation = **4 Ps x bio-psycho-social** grid."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Psychiatric assessment in OPD - order of work",
        steps: [
          { label: "Safety and medical screen", detail: "Vitals, glucose, intoxication or withdrawal, head injury; agitated patient - de-escalate first", tone: "warn" },
          { label: "History from patient and informant separately", detail: "Chief complaints, onset, course, precipitants, treatment, family, personal, premorbid personality" },
          { label: "MSE in ASEPTIC order", detail: "Appearance, speech, mood and affect, perception, thought, insight and judgement, cognition" },
          { label: "Organic red flags present?", detail: "Onset after 40, clouding, disorientation, visual hallucinations, focal signs, abnormal vitals", tone: "decision" },
          { label: "Yes: medical work-up", detail: "CBC, glucose, Na, Ca, RFT, LFT, TSH, B12, HIV, VDRL, urine drugs; CT/MRI, EEG, LP as indicated", tone: "warn" },
          { label: "Risk statement", detail: "Suicide, violence, self-neglect, exploitation, dependants - needs-based, no risk score", tone: "decision" },
          { label: "Formulation, diagnosis and plan", detail: "4 Ps x bio-psycho-social; ICD-11 diagnosis; safety plan; Tele-MANAS 14416", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Graded suicide enquiry and the matching action",
        steps: [
          { label: "Feels life is not worth living", detail: "Explore hopelessness, stressors, supports; PHQ-9; review in 1-2 weeks" },
          { label: "Wishes to be dead or thoughts of ending life", detail: "Written safety plan, means restriction (pesticides, medicines), Tele-MANAS 14416, review within 1 week" },
          { label: "Has a plan or access to means", detail: "Involve family, remove means, urgent psychiatric referral within 24 hours", tone: "decision" },
          { label: "Intent, preparations or recent serious attempt", detail: "Do not leave alone; same-day psychiatric assessment or admission (MHCA s.89 or s.94)", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Organic versus functional on the MSE",
        columns: ["Feature", "Organic likely", "Functional likely"],
        rows: [
          ["Age at onset", "After 40", "Late teens to 30s"],
          ["Onset", "Abrupt, hours to days", "Insidious with prodrome"],
          ["Consciousness", "Clouded, fluctuating", "Clear"],
          ["Orientation and attention", "Impaired", "Intact"],
          ["Hallucinations", "Visual, tactile, olfactory", "Auditory, third person"],
          ["Physical signs", "Fever, focal signs, asterixis", "Normal"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "The **psychiatric history** is longitudinal; the **MSE** is a cross-sectional record of the patient now.",
            "Write the MSE in the **present tense**, quoting the patient's words for delusions and suicidal ideas.",
            "India: **current mental morbidity 10.6%**, lifetime 13.7%, treatment gap 70-92% (NMHS 2015-16).",
            "NCRB 2023 recorded **1,71,418 suicides**, so risk enquiry is part of every assessment.",
            "Outputs: **diagnosis, risk statement, biopsychosocial formulation** and an agreed plan.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Record the **informant**, the relationship and how reliable and adequate the account is.",
            "HOPI covers **onset, course, precipitants**, sleep and appetite, and a negative history.",
            "Ask treatment history including **faith-healer visits**, which often delay care in India.",
            "Draw a **three-generation genogram** for psychiatric illness, suicide and substance use.",
            "**Premorbid personality** describes the baseline you are trying to restore.",
            "Interview patient and informant **separately**; start open, then funnel to closed questions.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "MSE order **ASEPTIC**: appearance, speech, emotion, perception, thought, insight and judgement, cognition.",
            "**Mood** is subjective and sustained; **affect** is observed and changes moment to moment.",
            "Thought is described by **stream, form, content and possession**.",
            "Cognition covers **consciousness, orientation, attention, memory**, abstraction and intelligence.",
            "**Insight** has six grades, from complete denial to true emotional insight.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Clouded consciousness** reflects failure of the reticular activating system: delirium until proved otherwise.",
            "Delirium involves **acetylcholine deficit** with relative dopamine excess, so anticholinergics provoke it.",
            "Hallucinations in schizophrenia link to **mesolimbic dopamine excess** and misattributed inner speech.",
            "Korsakoff damage to **mammillary bodies and thalamus** spares digit span but ruins recent memory.",
            "**Orbitofrontal** damage gives disinhibition; dorsolateral damage gives apathy and poor planning.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Flight of ideas** suggests mania; **loosening and thought block** suggest schizophrenia.",
            "**Perseveration** points to organic frontal disease.",
            "A **delusion** is false, firmly held, unshakeable and out of keeping with culture.",
            "**Visual hallucinations** suggest delirium or drugs; **olfactory** ones suggest temporal lobe seizures.",
            "**Catatonia** needs 3 of 12 signs, such as waxy flexibility, mutism and negativism.",
            "Look for **self-harm scars**, ligature marks, needle tracks and signs of neglect.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Digit span** of 7 plus or minus 2 tests attention; under 5 is abnormal.",
            "**MMSE 24 or more** and **MoCA 26 or more** are usually normal; use HMSE for illiterate patients.",
            "**4AT of 4 or more** suggests delirium.",
            "Organic screen: **CBC, glucose, sodium, calcium, renal, liver, TSH, B12**, HIV and VDRL.",
            "**CT or MRI** for focal signs, first psychosis after 40 or rapid cognitive decline.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Ask about suicide in **graded steps**; asking does not plant the idea.",
            "**Past violence** is the best predictor of future violence; ask about command hallucinations.",
            "Agree a **written safety plan** with means restriction and the Tele-MANAS number 14416.",
            "Do **not** use SAD PERSONS or other risk scores to decide discharge (NICE NG225).",
            "Screen for **past mania** before starting any antidepressant.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**ABC and medical clearance** come before the psychiatric MSE.",
            "Give **thiamine before glucose** to a malnourished or alcohol-using confused patient.",
            "Catatonia: **lorazepam 1-2 mg IV or IM** challenge, reassess in 15-30 minutes.",
            "MHCA: **supported admission up to 30 days** (s.89); **emergency treatment 72 hours** (s.94).",
            "**Capacity** means understand, appreciate consequences and communicate a decision (MHCA s.4).",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Adolescents**: interview alone using HEADSSS.",
            "**Elderly**: correct hearing and vision, screen cognition and think of delirium and drug toxicity.",
            "**Postpartum**: ask about thoughts of harming the baby; postpartum psychosis is an emergency.",
            "**Domestic violence**: interview the woman alone and give helpline 181.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ICD-11 CDDR 2024** uses symptom specifiers for psychosis and lists catatonia separately.",
            "**DSM-5-TR 2022** added prolonged grief disorder and codes for suicidal behaviour.",
            "**NICE NG225 2022** replaced risk scoring with needs-based psychosocial assessment.",
            "**NSPS 2022** aims for a 10% fall in suicide mortality by 2030.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used during an acute psychiatric assessment",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lorazepam (agitation)", "1-2 mg IM or oral", "Repeat after 30-60 min if needed", "Respiratory depression with alcohol or opioids"],
            ["Lorazepam (catatonia challenge)", "1-2 mg IV or IM", "Reassess in 15-30 min; then 1-2 mg 6-8 hourly", "Sedation; abrupt stop risks relapse"],
            ["Haloperidol + promethazine", "5 mg IM + 25-50 mg IM", "Repeat once after 30-60 min", "Dystonia, QTc prolongation; avoid in Parkinson and Lewy body"],
            ["Olanzapine", "10 mg IM or 5-10 mg oral", "Max 20 mg/day", "Hypotension; no IM lorazepam within 1 hour"],
            ["Thiamine", "200-500 mg IV three times daily", "3-5 days, then 100 mg oral daily", "Give before glucose; rare anaphylaxis"],
          ],
        },
        {
          heading: "Psychopathology - term and association",
          columns: ["Term", "Meaning", "Points to"],
          rows: [
            ["Flight of ideas", "Rapid shifts with understandable links", "Mania"],
            ["Loosening of association", "No logical link between ideas", "Schizophrenia"],
            ["Thought block", "Sudden stop in thought", "Schizophrenia"],
            ["Circumstantiality", "Excess detail, reaches the goal", "Epilepsy, obsessional traits"],
            ["Perseveration", "Repeats response after stimulus changes", "Organic frontal disease"],
            ["Obsession", "Own, senseless, resisted thought", "OCD"],
            ["Confabulation", "Fills memory gaps, no intent to deceive", "Korsakoff syndrome"],
          ],
        },
        {
          heading: "Bedside cognitive tests - cut-offs",
          columns: ["Test", "Measures", "Normal or cut-off"],
          rows: [
            ["Digit span forward", "Attention", "7 plus or minus 2; under 5 abnormal"],
            ["3-word recall at 5 min", "Recent memory", "3 of 3"],
            ["Animal fluency", "Executive function", "15 or more per minute"],
            ["MMSE", "Global cognition", "24 or more of 30"],
            ["MoCA", "Global and executive", "26 or more of 30"],
            ["4AT", "Delirium", "4 or more suggests delirium"],
          ],
        },
      ],
      remember: [
        "**History is longitudinal, MSE is cross-sectional** - present tense, only what you saw.",
        "**Mood is the climate, affect is the weather.**",
        "MSE order **ASEPTIC** - and always end with a risk statement.",
        "**Visual hallucinations = organic until proved otherwise.**",
        "**Digit span tests attention, not memory.**",
        "Insight grade 6 = **true emotional insight**: knowledge changes behaviour.",
        "**Asking about suicide does not plant the idea.**",
        "Formulation = **4 Ps x bio-psycho-social** grid.",
      ],
    },
  },
};

export default revision;
