import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-conversion-dissociative": {
    checked: "2026-10",
    updated: [
      "AAN practice guideline on functional seizures (online December 2025, Neurology 2026): psychological therapy, and no antiseizure drugs or benzodiazepines for functional seizures alone.",
      "Physio4FMD (Lancet Neurology 2024): specialist physiotherapy not superior on SF-36 physical function, but more patients felt their motor symptoms improved.",
      "ICD-11 clinical descriptions (2024): dissociative neurological symptom disorder, 6B60.",
      "DSM-5-TR (2022): functional neurological symptom disorder is the main title.",
    ],
    master: {
      heading: "Functional neurological and dissociative disorders in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Involuntary motor, sensory or seizure symptom with positive evidence of incompatibility with neurological disease"],
        ["Burden", "FND 10-22 per 100,000 a year; about 16% of new neurology visits; mostly young women in Indian series"],
        ["Causes", "Predisposing (adversity), precipitating (panic, injury, quarrel), perpetuating (wrong drugs, over-protection)"],
        ["Mechanism", "Abnormal expectation and attention, limbic-motor coupling, loss of sense of agency"],
        ["Classification", "ICD-11 6B60 FND, 6B61 amnesia or fugue, 6B62 trance, 6B63 possession, 6B64 identity, 6B66 depersonalisation"],
        ["Functional seizure", "Eyes closed, over 2 minutes, asynchronous, normal saturation, quick recovery"],
        ["Positive signs", "Hoover, hip abductor, entrainment, dragging gait, tubular field"],
        ["Tests", "Glucose, ECG, electrolytes, pregnancy test, EEG; video-EEG is the gold standard"],
        ["Acute care", "ABC, quiet room, reassurance; no painful stimuli, no repeated benzodiazepines"],
        ["Treatment", "Explain, CBT, physiotherapy, treat depression or anxiety, taper antiseizure drugs"],
        ["Family", "Calm response, no blame, return to school or work, ask about violence"],
        ["Refer", "Suicide risk, abuse, objective signs, coexisting epilepsy, no response"],
        ["Prognosis", "Better if young, short duration and accepts the diagnosis; about 39% of motor FND same or worse"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "A patient with fits that may be functional",
        steps: [
          { label: "ABC, glucose, saturation, pregnancy test", detail: "Treat as epileptic until the pattern is clear", tone: "warn" },
          { label: "Witness account and phone video" },
          { label: "Eyes closed, long, asynchronous, normal colour?", detail: "Yes supports functional; no suggests epilepsy or syncope", tone: "decision" },
          { label: "ECG, electrolytes, EEG", detail: "Video-EEG of a typical attack is the gold standard" },
          { label: "Is there also epilepsy?", detail: "About 22% have both; label each attack type", tone: "decision" },
          { label: "Explain the diagnosis and start therapy", detail: "Taper antiseizure drugs if there is no epilepsy", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for functional neurological disorder",
        steps: [
          { label: "Explain clearly and show the positive sign", detail: "Real, common, treatable; software not hardware", tone: "good" },
          { label: "Stop harm", detail: "Taper antiseizure drugs and benzodiazepines; no repeat scans", tone: "warn" },
          { label: "Self-management skills", detail: "5-4-3-2-1 grounding, slow breathing, attention outward" },
          { label: "CBT for seizures, physiotherapy for motor symptoms" },
          { label: "Treat comorbidity", detail: "Sertraline 50 mg or escitalopram 10 mg for depression or anxiety" },
          { label: "Specialist multidisciplinary care", detail: "No response, trauma, dissociative identity, suicidality" },
        ],
      },
      {
        kind: "compare",
        heading: "Functional versus epileptic seizure",
        columns: ["Feature", "Functional", "Epileptic"],
        rows: [
          ["Eyes", "Closed", "Open"],
          ["Duration", "Over 2 minutes", "Under 2 minutes"],
          ["Movement", "Asynchronous, stop-start", "Tonic then clonic"],
          ["Tongue", "None or tip", "Lateral bite"],
          ["Saturation", "Normal", "Low"],
          ["Recovery", "Quick, tearful", "Confused, drowsy"],
          ["Prolactin", "Normal", "Often doubled"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**FND** is real, involuntary loss or change of movement, sensation or awareness without structural disease.",
            "It is a **rule-in diagnosis** based on positive signs.",
            "A **stressor is not required** for the diagnosis.",
            "Incidence is about **10-22 per 100,000 a year**.",
            "**Dissociation** is disrupted memory, identity, awareness or perception.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Think **3 Ps**: predisposing, precipitating, perpetuating.",
            "Predisposing: **childhood neglect or abuse**, anxiety, depression, epilepsy.",
            "Precipitating: **panic, injury, illness, quarrel** or examination failure.",
            "Perpetuating: wrong drugs, repeated scans, **over-protection**, unsafe home.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The brain's **strong expectation** of a symptom overrides true sensation.",
            "**Amygdala links to motor areas** are increased, so threat disturbs movement.",
            "Loss of the **sense of agency** makes the movement feel involuntary.",
            "Automatic movement is intact, so **distraction improves** the sign.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Functional seizures: **eyes closed, long, stop-start**, normal colour, quick recovery.",
            "Motor: sudden heavy limb, tremor, **dragging gait**.",
            "Others: **aphonia with a normal cough**, globus, blindness with normal pupils.",
            "**Fugue** is travel with loss of identity; new learning is intact.",
            "In **depersonalisation** the patient knows the feeling is not real.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Hoover sign**: weak hip extension returns when the other hip flexes.",
            "**Entrainment**: tremor follows the rhythm of the other hand.",
            "**Tubular field**: width does not change with distance.",
            "**La belle indifference** has no diagnostic value.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Check **glucose, electrolytes, calcium, ECG and pregnancy test** first.",
            "**Video-EEG** of a typical attack is the gold standard.",
            "A normal interictal EEG **does not exclude epilepsy**.",
            "**Prolactin** at 10-20 minutes helps only when raised.",
            "Do not use **saline provocation** by deception.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Explain**: real, common, treatable, software not hardware.",
            "**No antiseizure drugs or benzodiazepines** for functional seizures alone.",
            "**CBT** for seizures and **physiotherapy** for motor symptoms.",
            "Teach **5-4-3-2-1 grounding** and slow breathing.",
            "Give an **SSRI only** for depression, anxiety or PTSD.",
            "Coach the family to **stay calm**, not reward and not blame.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**ABC and glucose first**; treat as status if in doubt.",
            "Quiet room, few people, **calm reassurance**.",
            "**Never** use ammonia, slapping or painful stimuli.",
            "Repeated benzodiazepines and **intubation** cause the harm.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Child: ask about **bullying, exams and sexual abuse** (POCSO reporting).",
            "Pregnancy over 20 weeks: **eclampsia until excluded**.",
            "First symptom **after 50**: full neurological work-up.",
            "School outbreak: exclude toxins, **separate and reassure**, avoid media.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "See every **2-4 weeks**, at fixed times and not by attack.",
            "Track **function and safety**, not only attack count.",
            "**Neurology once**, psychiatry for trauma, suicidality or no response.",
            "Tele-MANAS **14416** offers free counselling.",
          ],
        },
      ],
      tables: [
        {
          heading: "Medicines",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline", "50 mg oral daily, max 200 mg", "6-9 months after remission", "Nausea; for depression, anxiety, PTSD only"],
            ["Escitalopram", "10 mg oral daily, max 20 mg", "6-9 months after remission", "QT prolongation, low sodium"],
            ["Fluoxetine (adolescent)", "10 mg for 1 week, then 20 mg oral", "At least 6 months after remission", "Weekly suicide check for 4 weeks"],
            ["Antiseizure drugs", "Not indicated", "Taper, never abrupt", "Valproate teratogenic"],
            ["Benzodiazepines", "Not indicated", "Taper if long-term", "Dependence, respiratory depression"],
            ["Lorazepam", "0.1 mg/kg IV, max 4 mg", "Only if true status possible", "Respiratory depression"],
          ],
        },
        {
          heading: "Who is doing it on purpose?",
          columns: ["Condition", "Deliberate?", "Motive"],
          rows: [
            ["FND", "No", "None conscious"],
            ["Somatic symptom disorder", "No", "None conscious"],
            ["Factitious disorder", "Yes", "To be a patient"],
            ["Malingering", "Yes", "Money, leave, legal gain"],
          ],
        },
        {
          heading: "ICD-11 dissociative disorders",
          columns: ["Code", "Disorder", "One-line clue"],
          rows: [
            ["6B60", "Dissociative neurological symptom disorder", "Hoover sign, functional seizures"],
            ["6B61", "Dissociative amnesia", "Forgets self; fugue is travel"],
            ["6B62", "Trance disorder", "Narrow awareness, same identity"],
            ["6B63", "Possession trance disorder", "Identity replaced by a spirit"],
            ["6B64", "Dissociative identity disorder", "Two or more personality states"],
            ["6B66", "Depersonalisation-derealisation", "Detached, reality testing intact"],
          ],
        },
      ],
      remember: [
        "**Eyes closed, functional; eyes open, epileptic.**",
        "**Hoover**: the weak leg works when forgotten.",
        "**Software, not hardware.**",
        "**Primary gain is inside, secondary gain is outside.**",
        "**One in five** with functional seizures also has epilepsy.",
        "**SEE**: Show the sign, Explain, Engage in therapy.",
        "Prolactin: **raised helps, normal proves nothing**.",
      ],
    },
  },
  "psychiatry-child-adolescent-mental-health": {
    checked: "2026-10",
    updated: [
      "Supreme Court of India (Sukdeb Saha, July 2025): 15 interim guidelines, including a counsellor where there are 100 or more students.",
      "Supreme Court of India (Amit Kumar, January 2026): higher education institutions must report student suicides to police at once.",
      "CBSE circular (January 2026): wellness and career counsellors at 1 per 500 students.",
      "RBSK 2.0 (MoHFW, May 2026): mental health added to child screening from birth to 18 years.",
      "AAP clinical report (August 2025): anxiety screening from 8 years, depression and suicide risk from 12 years.",
      "NCRB 2024: 14,488 student suicides, 8.5% of the total.",
    ],
    master: {
      heading: "Child and adolescent mental health in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Burden", "1 in 7 adolescents worldwide; India 7.3% at 13-17 years (NMHS); 14,488 student suicides in 2024"],
        ["Causes", "Genes and temperament, family conflict, bullying, academic pressure, learning disorder, abuse"],
        ["Mechanism", "Mature limbic system with immature prefrontal cortex; avoidance is negatively reinforced"],
        ["Depression", "Irritable mood, withdrawal, falling marks, bodily pain, 5 of 9 for 2 weeks"],
        ["Anxiety", "Separation, social, generalised; morning pain, reassurance seeking"],
        ["School refusal", "Anxious, at home, parents know; truancy is hidden and without anxiety"],
        ["Assessment", "Alone, confidentiality with limits, HEADSSS, suicide question, school report"],
        ["Tools", "PHQ-A 10 or more, SCARED 25 or more, SDQ, CRAFFT 2 or more"],
        ["Depression treatment", "Support, CBT or IPT; fluoxetine 10 mg for 1 week then 20 mg"],
        ["Anxiety treatment", "CBT with exposure; sertraline 25 mg then 50 mg"],
        ["School plan", "Early graded return, named teacher, no certificate, act on bullying"],
        ["Monitoring", "Weekly for 4 weeks on an SSRI; continue 6 months or more after remission"],
        ["Law and programmes", "POCSO reporting, MHCA section 87, RKSK, RBSK 2.0, Tele-MANAS 14416, Childline 1098"],
        ["Refer", "Suicide risk, psychosis, mania, abuse, under 12 needing a drug, no response"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Adolescent with low mood, worry or falling marks",
        steps: [
          { label: "See with family, then alone", detail: "Explain confidentiality and its limits" },
          { label: "HEADSSS and direct suicide question", tone: "decision" },
          { label: "Intent, plan, psychosis or abuse?", detail: "Do not leave alone; same-day referral; POCSO if abuse", tone: "warn" },
          { label: "PHQ-A or SCARED, examination, basic tests", detail: "Haemoglobin, TSH, glucose" },
          { label: "Mild: active support 2-4 weeks", detail: "Sleep, activity, school and family plan", tone: "good" },
          { label: "Moderate or severe: CBT or IPT with or without SSRI", detail: "Fluoxetine 10 mg for 1 week, then 20 mg" },
          { label: "Weekly review for 4 weeks", detail: "Suicidality, activation, sleep; refer if no response" },
        ],
      },
      {
        kind: "ladder",
        heading: "Graded return in school refusal",
        steps: [
          { label: "One examination, basic tests, then stop", detail: "The pain is real but not dangerous" },
          { label: "Find the function and fix the cause", detail: "Bullying, learning disorder, separation fear", tone: "decision" },
          { label: "Visit the school gate and meet the named teacher" },
          { label: "One favourite class, then half day" },
          { label: "Full day with rewards for attendance", tone: "good" },
          { label: "No progress in 4 weeks: CBT team or SSRI", detail: "Avoid certificates and long home tuition", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "School refusal versus truancy",
        columns: ["Feature", "School refusal", "Truancy"],
        rows: [
          ["Anxiety", "Marked", "Absent"],
          ["Parents know", "Yes", "No"],
          ["Place", "Home", "Out with peers"],
          ["Conduct", "Good", "Rule-breaking"],
          ["Linked disorder", "Anxiety, depression", "Conduct disorder"],
          ["Treatment", "Graded return, CBT", "Behavioural and social work"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**1 in 7** people aged 10-19 has a mental disorder (WHO).",
            "In India **7.3% of 13-17-year-olds** are affected (NMHS 2015-16).",
            "India recorded **14,488 student suicides** in 2024 (NCRB).",
            "**School refusal** affects 1-5% and is a behaviour, not a diagnosis.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Child: family history, **anxious temperament**, chronic illness, ADHD, learning disorder.",
            "Family: **parental depression**, alcohol, violence, over-protection.",
            "School: **bullying**, high expectations, coaching hostels, corporal punishment.",
            "Always think of **abuse** when behaviour changes suddenly.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The **limbic system matures before the prefrontal cortex**, so emotion outruns control.",
            "**Avoidance gives relief**, so each day at home strengthens the fear.",
            "**Sleep phase delay** plus early classes causes chronic sleep loss.",
            "Too much arousal **blocks working memory** in the exam hall.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Irritable mood** can replace low mood in the young.",
            "Persistent depressive disorder needs only **1 year**.",
            "GAD needs only **1 associated symptom**; separation anxiety needs **4 weeks**.",
            "**DMDD**: outbursts 3 or more a week for 12 months, onset before 10.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Child: **abdominal pain, headache**, tears, loss of play.",
            "Teenager: **anger, withdrawal**, oversleeping, self-harm, falling marks.",
            "School refusal pain **clears by noon and on Sundays**.",
            "Exam stress: poor sleep, palpitation, **going blank**, fear of letting parents down.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Interview **alone** with HEADSSS; explain the limits of confidentiality.",
            "**Ask about suicide directly**; it does not plant the idea.",
            "**PHQ-A 10 or more** or **SCARED 25 or more** needs full assessment.",
            "Basic tests: **haemoglobin, TSH, glucose**; imaging only for neurological signs.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Mild depression: **support for 2-4 weeks**, no drug.",
            "Moderate or severe: **CBT or IPT**, with fluoxetine when needed.",
            "**Fluoxetine 10 mg for 1 week, then 20 mg**; avoid tricyclics and paroxetine.",
            "Anxiety: **graded exposure**, then sertraline 25 mg raised to 50 mg.",
            "School refusal: **early graded return**, no certificate, short home tuition only.",
            "Exams: sleep **8-10 hours**, study blocks, slow breathing, praise effort.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **suicidal intent, psychosis, mania**, abuse or no safe adult.",
            "**Remove means** and review within 7 days of self-harm.",
            "MHCA section 87: **two independent examinations**, Board told within 72 hours.",
            "**ECT in minors** needs guardian consent and prior Board permission.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "On an SSRI review **weekly for 4 weeks**, then 2-weekly, then monthly.",
            "Continue **6 months or more** after remission, then taper slowly.",
            "Report suspected sexual abuse under **POCSO section 19**.",
            "Refer **under-12s** who may need an antidepressant.",
            "Link to **RKSK clinics**, Tele-MANAS 14416 and Childline 1098.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Supreme Court 2025**: counsellor where there are 100 or more students.",
            "**CBSE 2026**: one counsellor for every 500 students.",
            "**RBSK 2.0 (2026)** includes mental health screening.",
            "**Coaching rules 2024**: no enrolment under 16 years.",
            "**AAP 2025**: screen anxiety from 8, depression from 12.",
          ],
        },
      ],
      tables: [
        {
          heading: "Medicines under 18 years",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Fluoxetine", "10 mg oral for 1 week, then 20 mg", "6 months or more after remission", "Activation, insomnia, suicidality warning"],
            ["Sertraline", "25 mg oral for 1 week, then 50 mg, max 200 mg", "6-12 months after response", "Loose stools, activation"],
            ["Escitalopram", "10 mg oral, max 20 mg", "As fluoxetine", "QT prolongation"],
            ["Melatonin", "1-3 mg oral before bed", "Short course", "Drowsiness; sleep hygiene first"],
            ["Benzodiazepines", "Avoid", "Not applicable", "Disinhibition, dependence"],
            ["Tricyclics, paroxetine, venlafaxine", "Avoid", "Not applicable", "Toxic in overdose or more suicidality"],
          ],
        },
        {
          heading: "Tools and cut-offs",
          columns: ["Tool", "Age", "Cut-off"],
          rows: [
            ["PHQ-A", "11-17 years", "10 or more"],
            ["SCARED", "8-18 years", "25 or more"],
            ["CRAFFT", "12-21 years", "2 or more"],
            ["ASQ", "8 years and above", "Any yes"],
            ["HEADSSS", "10-19 years", "Interview"],
          ],
        },
        {
          heading: "Criteria: adult versus young",
          columns: ["Disorder", "Adult", "Child or adolescent"],
          rows: [
            ["Depression", "Low mood", "Irritable mood allowed"],
            ["Persistent depressive disorder", "2 years", "1 year"],
            ["GAD", "3 symptoms", "1 symptom"],
            ["Separation anxiety", "6 months", "4 weeks"],
            ["Social anxiety", "Any social setting", "Must be with peers"],
          ],
        },
      ],
      remember: [
        "**HEADSSS**: Home, Education, Activities, Drugs, Sexuality, Suicide, Safety.",
        "**Irritable teenager: think depression.**",
        "**Sunday-free pain is school refusal.**",
        "**Refuser at home, truant on the road.**",
        "**10 for a week, then 20, see weekly.**",
        "**4% against 2%**: the SSRI warning in one line.",
        "**Combination wins**: TADS 71%, CAMS 81%.",
        "**14416, 1098**: Tele-MANAS and Childline.",
      ],
    },
  },
  "psychiatry-autism-spectrum": {
    checked: "2026-12",
    updated: [
      "Supreme Court of India (2026 INSC 96, January 2026): stem cell therapy for autism only within an approved clinical trial.",
      "DEPwD disability norms (November 2026, from press reports): ISAA score bands from 40% at 70; under 6 years a temporary certificate.",
      "RBSK 2.0 (MoHFW, May 2026): autism and behavioural concerns in screening from birth to 18 years.",
      "FDA (March 2026): leucovorin only for FOLR1-related cerebral folate deficiency, not for autism.",
      "WHO GACVS (December 2025): no causal link between vaccines and autism.",
      "CDC (April 2025): prevalence 1 in 31 at 8 years.",
    ],
    master: {
      heading: "Autism spectrum disorder in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Social communication deficit plus restricted, repetitive behaviour from early childhood"],
        ["Burden", "World 1 in 127; India about 1 in 100 at 2-9 years; more in boys"],
        ["Causes", "Heritability about 80%, sibling risk 20%, valproate, prematurity; not vaccines or parenting"],
        ["Mechanism", "Synaptic genes, reduced pruning, excitation-inhibition imbalance, weak joint attention"],
        ["Criteria", "3 of 3 social and 2 of 4 repetitive; levels 1, 2, 3 by support needed"],
        ["Red flags", "No name response or gesture at 12 months, no word at 16, no phrase at 24, any regression"],
        ["Screening", "M-CHAT-R/F at 16-30 months: 0-2 low, 3-7 follow-up, 8-20 refer"],
        ["Always test", "Hearing, vision, development; microarray and fragile X"],
        ["Tools", "INDT-ASD diagnoses, CARS-2 grades, ISAA certifies"],
        ["Treatment", "Early parent-mediated therapy, speech and occupational therapy, special education"],
        ["Drugs", "Risperidone or aripiprazole for irritability, melatonin for sleep"],
        ["Avoid", "Stem cells, chelation, routine leucovorin, restrictive diets"],
        ["Benefits", "DEIC, UDID, RPwD Act 2016, Niramaya, guardianship, exam concessions"],
        ["Follow-up", "Every 3 months: goals, growth, sleep, seizures, parent stress, siblings"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Toddler with possible autism",
        steps: [
          { label: "Parental concern or red flag, or visit at 18 or 24 months" },
          { label: "Observe play, name response and joint attention" },
          { label: "Loss of skills or seizures?", detail: "Urgent specialist referral and EEG", tone: "warn" },
          { label: "M-CHAT-R/F at 16-30 months", detail: "0-2 low; 3-7 follow-up interview; 8-20 refer", tone: "decision" },
          { label: "Positive: hearing test and same-day referral", detail: "DEIC, developmental paediatrician or child psychiatrist" },
          { label: "Start home programme and early intervention now", detail: "Do not wait for the final diagnosis", tone: "good" },
          { label: "Confirm by DSM-5-TR with INDT-ASD or CARS-2" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder in autism",
        steps: [
          { label: "Explain, remove blame, home programme", detail: "Face to face play, name things, wait, take turns; cut screens", tone: "good" },
          { label: "Parent-mediated and naturalistic behavioural therapy", detail: "Early Start Denver Model at 12-48 months" },
          { label: "Speech, occupational therapy and special education", detail: "Picture communication does not delay speech" },
          { label: "Treat associated problems", detail: "Sleep: melatonin 1-3 mg; ADHD, epilepsy, constipation, iron deficiency" },
          { label: "Severe irritability after pain is excluded", detail: "Risperidone 0.25-0.5 mg/day or aripiprazole 2 mg/day by specialist", tone: "warn" },
          { label: "Certificate, UDID, Niramaya, school support" },
        ],
      },
      {
        kind: "compare",
        heading: "Autism and its look-alikes",
        columns: ["Feature", "Autism", "Hearing loss", "Language disorder"],
        rows: [
          ["Eye contact", "Poor", "Good", "Good"],
          ["Pointing to share", "Absent", "Present", "Present"],
          ["Pretend play", "Absent or repetitive", "Normal", "Normal"],
          ["Repetitive behaviour", "Present", "Absent", "Absent"],
          ["Hearing test", "Usually normal", "Abnormal", "Normal"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**ASD** is social communication deficit plus **restricted, repetitive behaviour** from early childhood.",
            "World **1 in 127**; India about **1 in 100** children aged 2-9 years.",
            "It is over **3 times commoner in boys**; girls are missed.",
            "About **40%** have intellectual disability in US data.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Heritability is about **80%**.",
            "A younger sibling has a **1 in 5** risk.",
            "Syndromes: **fragile X, tuberous sclerosis, Rett**.",
            "Prenatal: **valproate**, rubella, older parents, prematurity.",
            "**Vaccines and parenting do not cause it.**",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Synapse genes such as **SHANK3** alter connections.",
            "**Reduced pruning** and early brain overgrowth occur.",
            "**Low inhibition** explains sensory over-reaction and epilepsy.",
            "**Joint attention fails**, so language does not build.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Needs **3 of 3 social** and **2 of 4 repetitive** features.",
            "**Levels 1, 2, 3**: support, substantial, very substantial.",
            "Asperger syndrome and PDD-NOS are **now inside ASD** (ICD-11 6A02).",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**12 months**: no babble, gesture or response to name.",
            "**16 months**: no word. **24 months**: no two-word phrase.",
            "**No pointing to share**, no pretend play by 18 months.",
            "Lining toys, spinning wheels, hand flapping, **distress at change**.",
            "**Any loss of skills** needs urgent referral.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**M-CHAT-R/F**: 0-2 low, 3-7 follow-up, 8-20 refer.",
            "Items **2, 5 and 12** are scored in reverse.",
            "**Hearing test for every child**; vision and development too.",
            "**Microarray and fragile X** are the first genetic tests.",
            "EEG for seizures or regression; **MRI is not routine**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Start therapy at suspicion**, not after the certificate.",
            "**Parent-mediated play therapy**, 12-48 months: Early Start Denver Model.",
            "**Speech therapy with pictures** does not delay speech.",
            "Occupational therapy, special education, **inclusive school**.",
            "No screen under 2 years; **talk, wait, take turns**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**No drug treats core autism.**",
            "Severe irritability: **risperidone or aripiprazole**, stop at 6 weeks if no benefit.",
            "Sleep: routine, then **melatonin 1-3 mg**.",
            "**Stem cells outside a trial are malpractice** (Supreme Court 2026).",
            "Avoid **chelation, restrictive diets and routine leucovorin**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Epilepsy in about **1 in 10**; ADHD in about 28%.",
            "Sudden aggression means **look for pain**: teeth, ears, constipation.",
            "**Wandering and drowning** are major dangers.",
            "Teenagers: screen for **depression, bullying and abuse**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer in parallel to **audiology, DEIC and a specialist**.",
            "Review **every 3 months**, then 6-monthly.",
            "**ISAA 70 or more** gives a disability certificate (40% or more).",
            "Benefits: **UDID, Niramaya**, guardianship, exam concessions.",
            "**Screen siblings** and care for the parents.",
          ],
        },
      ],
      tables: [
        {
          heading: "Medicines for associated problems",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Risperidone", "0.25 mg/day under 20 kg, 0.5 mg/day if 20 kg or more, oral", "Stop at 6 weeks if no benefit", "Weight gain, sedation, prolactin"],
            ["Aripiprazole", "2 mg/day oral, then 5 mg, max 15 mg", "Review need every 6 months", "Akathisia, vomiting, weight gain"],
            ["Melatonin", "1-3 mg oral before bed, max 10 mg", "Review at 3 months", "Morning drowsiness"],
            ["Methylphenidate", "5 mg oral once or twice daily", "While benefit continues", "Appetite loss, irritability, raised BP"],
            ["Iron", "3-6 mg/kg/day elemental, oral", "3 months", "Only if deficient; constipation"],
          ],
        },
        {
          heading: "M-CHAT-R/F action table",
          columns: ["Score", "Risk", "Action"],
          rows: [
            ["0-2", "Low", "Repeat at 24 months if younger"],
            ["3-7", "Medium", "Follow-up interview; 2 or more is positive"],
            ["8-20", "High", "Refer at once"],
          ],
        },
        {
          heading: "Which tool for which job",
          columns: ["Tool", "Job", "Age"],
          rows: [
            ["M-CHAT-R/F", "Screen", "16-30 months"],
            ["AIIMS-modified INDT-ASD", "Diagnose", "1-14 years"],
            ["CARS-2", "Grade severity", "2 years and above"],
            ["ISAA", "Certify disability", "6 years and above"],
          ],
        },
      ],
      remember: [
        "**3 of 3 and 2 of 4.**",
        "**Hearing first.**",
        "**0-2 watch, 3-7 ask again, 8-20 refer.**",
        "**M-CHAT screens, INDT diagnoses, CARS grades, ISAA certifies.**",
        "**Point to share**: the skill that is missing.",
        "**Never wait and watch.**",
        "**Risperidone for rage, not for autism.**",
        "**One in five** younger siblings is affected.",
      ],
    },
  },
};

export default revision;
