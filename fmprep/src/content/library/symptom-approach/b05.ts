import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "symptom-approach-medically-unexplained-symptoms",
  title: "Medically Unexplained Symptoms",
  frequency: "core",
  oneLiner:
    "**Medically unexplained symptoms (MUS)**, now better called **persistent physical symptoms**, are real bodily symptoms lasting **3 months or more** that cause distress and disability but are **not adequately explained by structural disease** after an appropriate assessment; the family physician manages them with a **positive explanation, scheduled follow-up by one clinician, limited targeted testing and treatment of the distress (CBT, graded activity, low-dose antidepressants)** rather than endless investigation.",
  keywords: [
    "MUS",
    "persistent physical symptoms",
    "PPS",
    "functional somatic syndrome",
    "somatic symptom disorder",
    "bodily distress disorder",
    "somatisation",
    "illness anxiety disorder",
    "hypochondriasis",
    "functional neurological disorder",
    "conversion disorder",
    "reattribution",
    "BATHE",
    "PHQ-15",
    "SSS-8",
    "amitriptyline",
    "duloxetine",
    "CBT",
    "fibromyalgia",
    "irritable bowel syndrome",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Medically unexplained symptoms** are physical symptoms for which, after reasonable assessment, no structural or pathological cause adequately accounts; the terms **persistent physical symptoms (PPS)** and **functional symptoms** are now preferred because they are not dismissive. [Oxford Handbook of General Practice 5e]",
        "They are best seen as a **spectrum**: transient symptoms that settle (most), persistent symptoms with modest impact, and a small severe group meeting criteria for **somatic symptom disorder** or **bodily distress disorder**. [Harrison 22e]",
        "Symptoms without a clear organic cause make up roughly **15-30% of primary care consultations**, and in hospital clinics about **one third of new neurology and gastroenterology referrals** are largely functional. [Harrison 22e]",
        "**Somatic symptom disorder** affects an estimated **5-7% of the general adult population**, is commoner in women and is strongly associated with **depression and anxiety**, each present in about half of patients. [DSM-5-TR 2022]",
        "In India, the **National Mental Health Survey (NMHS 2015-16)** found current mental morbidity in about **10.6%** of adults, and most Indian patients with depression or anxiety first present to primary care with **somatic complaints** (aches, burning, weakness, gas, giddiness). [NMHS 2016]",
        "Culture-bound idioms seen in Indian OPDs include **dhat syndrome** (loss of semen in urine with weakness), **'sharir mein jalan'** (burning hands and feet), **'gas'** and **'sinking heart'** - each is a request for help that should be explored, not dismissed. [Kaplan and Sadock 12e]",
        "Patients with persistent unexplained symptoms use **about twice the outpatient and inpatient resources** of other patients and are at measurable risk of **iatrogenic harm** from repeated tests, procedures and drugs. [Oxford Handbook of General Practice 5e]",
      ],
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Predisposing factors**: female sex, **childhood adversity or abuse**, childhood experience of parental illness, previous functional symptoms, anxious or perfectionistic temperament and low health literacy. [Harrison 22e]",
        "**Precipitating factors**: an acute infection (post-infective IBS or fatigue), an injury, a stressful life event (bereavement, debt, marital conflict), or an episode of real organic disease that raised attention to the body. [Harrison 22e]",
        "**Perpetuating factors** are where the clinician acts: **illness worry, avoidance and deconditioning**, repeated reassurance-seeking, conflicting medical opinions, sick role benefits, litigation and **iatrogenic over-investigation**. [NICE NG206 2021]",
        "**Comorbid depression and anxiety** raise the number of symptoms reported in a dose-response fashion - every additional symptom on the PHQ-15 increases the likelihood of a mood disorder. [Kroenke, PHQ-15]",
        "**Doctor factors** perpetuate symptoms: inconsistent explanations, 'it is all in your mind', ordering tests 'just to be sure' and referring to multiple specialists without a coordinating clinician. [Oxford Handbook of General Practice 5e]",
        "**Social factors** in India - joint-family conflict, migration, unemployment, intimate partner violence and stigma about mental illness - push distress into a **bodily idiom** that is socially acceptable. [Kaplan and Sadock 12e]",
      ],
    },
    {
      heading: "Pathophysiology - why the symptom is real",
      points: [
        "Modern models view MUS as a **disorder of perception, not imagination**: the brain constructs bodily experience by combining sensory input with expectation, and in functional symptoms the **prior expectation (prediction) dominates** the actual signal. [Harrison 22e]",
        "This **predictive processing** model explains why attention to a body part, fear of disease and previous experience make the symptom louder, and why distraction, reassurance that is believed and graded activity reduce it. [Harrison 22e]",
        "**Central sensitisation** amplifies pain processing in the dorsal horn and brain (reduced descending inhibition from the periaqueductal grey, increased glutamate and substance P), the shared mechanism of **fibromyalgia, IBS and chronic primary pain**. [NICE NG193 2021]",
        "**Somatosensory amplification** (Barsky) is the tendency to perceive normal bodily sensations (heartbeat, bowel noises, muscle twinges) as intense, noxious and alarming. [Kaplan and Sadock 12e]",
        "**Autonomic and HPA-axis dysregulation** produce real physiological changes - tachycardia, hyperventilation with hypocapnia (tingling, light-headedness, chest tightness), altered gut motility and muscle tension. [Harrison 22e]",
        "The rationale for **low-dose tricyclics and SNRIs** is that they strengthen **descending serotonergic and noradrenergic inhibition** of pain, independent of any antidepressant effect. [NICE NG193 2021]",
        "The **fear-avoidance cycle**: symptom leads to worry, which leads to rest and avoidance, which leads to deconditioning, which produces more symptoms on effort - the reason graded activity, not rest, is prescribed. [EULAR 2016]",
      ],
    },
    {
      heading: "Classification - DSM-5-TR and ICD-11",
      points: [
        "**Somatic symptom disorder (DSM-5-TR)**: one or more distressing or disrupting somatic symptoms plus **excessive thoughts, feelings or behaviours** about them, persisting usually for **more than 6 months**; whether the symptom is medically explained is **no longer the criterion**. [DSM-5-TR 2022]",
        "SSD severity: **mild** with one of the three B-criteria (disproportionate thoughts, high health anxiety, excessive time and energy), **moderate** with two or more, **severe** with two or more plus multiple complaints or one very severe symptom. [DSM-5-TR 2022]",
        "**Illness anxiety disorder**: preoccupation with having a serious illness for at least 6 months with **somatic symptoms absent or only mild**; subtypes **care-seeking** and **care-avoidant**. [DSM-5-TR 2022]",
        "**Functional neurological symptom disorder (conversion)**: weakness, abnormal movement, non-epileptic seizures or sensory loss with **positive clinical signs of incompatibility** with neurological disease (Hoover sign, give-way weakness, entrainment of tremor). [DSM-5-TR 2022]",
        "**Factitious disorder** is intentional production of symptoms to assume the sick role; **malingering** is intentional production for external gain (compensation, leave) - neither is MUS. [DSM-5-TR 2022]",
        "**ICD-11 bodily distress disorder (6C20)** replaced the ICD-10 somatoform group and is graded **mild, moderate and severe**; hypochondriasis (6B23) moved to the obsessive-compulsive related group. [ICD-11 WHO 2022]",
        "**Functional somatic syndromes** named by specialty overlap heavily: IBS and functional dyspepsia (Rome IV), fibromyalgia (ACR 2016), ME/CFS, non-cardiac chest pain, chronic tension-type headache, chronic pelvic pain, temporomandibular disorder and PNES. [Harrison 22e]",
      ],
    },
    {
      heading: "Clinical features - history",
      points: [
        "Typical presentation: **multiple symptoms across systems** (pain in several sites, fatigue, palpitations, bloating, dizziness, paraesthesia), a long history, a thick file of normal reports and several previous doctors. [Oxford Handbook of General Practice 5e]",
        "Take a **full symptom history first** - onset, triggers, what makes it better, what the patient can no longer do - because the patient must feel their symptom has been taken seriously before any explanation will be accepted. [McWhinney 4e]",
        "Ask **ideas, concerns and expectations (ICE)**: what do you think is causing it, what worries you most, what were you hoping I would do - fear of cancer, heart attack, HIV or 'nerve weakness' is often the real agenda. [McWhinney 4e]",
        "Use the **BATHE** technique in a short OPD visit: **Background** (what is going on in your life), **Affect** (how do you feel about it), **Trouble** (what troubles you most), **Handling** (how are you coping), **Empathy** (that must be hard). [Stuart and Lieberman]",
        "Screen for **depression and anxiety** with **PHQ-9 and GAD-7**, and measure symptom burden with **PHQ-15** (score 15 or more is high) or the 8-item **SSS-8**; always ask directly about **suicidal thoughts**. [NICE NG222 2022]",
        "Ask about **alcohol, tobacco, benzodiazepines, opioids and over-the-counter analgesics**, and about medication overuse headache in daily headache. [BNF 2025]",
        "Record **function in numbers** - days of work lost, distance walked, household tasks - because function, not the symptom count, is the outcome to track. [NICE NG193 2021]",
      ],
    },
    {
      heading: "Examination findings",
      points: [
        "Always **examine the part that hurts**: a careful, visible physical examination is itself therapeutic and is the evidence on which the explanation rests. [McWhinney 4e]",
        "Record **weight, BP, pulse, pallor, lymph nodes and thyroid** at every first visit - stable weight and normal vital signs are among the strongest reassurance a clinician can document. [Harrison 22e]",
        "**Positive functional signs** make a diagnosis by inclusion, not exclusion: **Hoover sign** (hip extension returns when the opposite hip is flexed against resistance), **give-way weakness**, **tremor entrainment** and **closed eyes with resisted eye opening** during a non-epileptic attack. [Harrison 22e]",
        "**Fibromyalgia** findings: widespread tenderness with normal joints, normal power and normal inflammatory markers; tender points are no longer needed for diagnosis (ACR 2016 uses the widespread pain index and symptom severity score). [ACR 2016]",
        "Look for **organic red signs** that must not be explained away: weight loss, fever, lymphadenopathy, focal neurological deficit, synovitis, hepatosplenomegaly, raised JVP or abnormal breath sounds. [NICE NG12 2025]",
        "Hyperventilation clues: sighing respiration, perioral and digital paraesthesia and reproduction of symptoms with voluntary over-breathing for 2 minutes (used cautiously). [Oxford Handbook of General Practice 5e]",
      ],
    },
    {
      heading: "Differential diagnosis - organic disease that masquerades",
      points: [
        "Up to **5-10% of patients labelled MUS** eventually turn out to have an organic disease, usually because a new or changing symptom was not re-examined - **every new symptom gets a fresh assessment**. [Harrison 22e]",
        "**Multisystem diseases** with vague early symptoms: **hypothyroidism, hyperparathyroidism and hypercalcaemia, Addison disease, vitamin B12 deficiency, SLE, multiple sclerosis, myasthenia gravis, coeliac disease, hepatitis and HIV**. [Harrison 22e]",
        "**Endemic Indian causes** of aches and fatigue: TB, post-chikungunya arthralgia, post-dengue fatigue, vitamin D deficiency osteomalacia, iron deficiency and hypothyroidism. [ICMR STW 2023]",
        "**Primary psychiatric disorders** to separate: depression, panic disorder (episodic palpitations and breathlessness), generalised anxiety disorder, psychotic somatic delusions and **substance withdrawal**. [NICE NG222 2022]",
        "**Factitious disorder and malingering** are suspected when findings do not fit, there is external gain, or records show unexplained lab abnormalities (e.g. hypoglycaemia with high insulin but low C-peptide). [DSM-5-TR 2022]",
        "**Drug adverse effects** - statin myalgia, calcium-channel blocker oedema, PPI-related B12 deficiency, beta-blocker fatigue - are a treatable 'unexplained' symptom. [BNF 2025]",
      ],
    },
    {
      heading: "Investigations - targeted, not defensive",
      points: [
        "Order a **limited first-line panel once**, guided by the symptoms: **CBC, ESR or CRP, fasting glucose or HbA1c, TSH, creatinine, liver enzymes, calcium and urine routine**; add vitamin B12, vitamin D, CK or ferritin only on specific clues. [Harrison 22e]",
        "**Explain before testing** what a normal result will mean ('if this is normal, it tells us your heart muscle is healthy and we will work on the pain differently') - results ordered without this preparation do not reassure. [Rolfe and Burton, JAMA Intern Med 2013]",
        "A meta-analysis showed that **diagnostic tests in low-pretest-probability symptoms do not reduce anxiety or symptom persistence**, although they modestly reduce further visits - testing alone is not treatment. [Rolfe and Burton, JAMA Intern Med 2013]",
        "Each test with a **5% false-positive rate** run 20 times produces about one abnormal result by chance - **incidentalomas** (thyroid nodules, renal cysts, disc bulges) generate further cascades of testing and anxiety. [Harrison 22e]",
        "Avoid **repeating tests that were normal** within the past year unless the clinical picture has changed; document clearly what has been done so other doctors do not restart the cycle. [Oxford Handbook of General Practice 5e]",
        "Use **screening questionnaires** (PHQ-15, PHQ-9, GAD-7) as investigations too - they are cheap, validated in Hindi and other Indian languages, and track response. [NICE NG222 2022]",
      ],
    },
    {
      heading: "Management in OPD / primary care",
      points: [
        "**Acknowledge reality**: 'I believe your symptoms are real and I can see how much they are affecting you' - legitimising the suffering is the first therapeutic step. [Oxford Handbook of General Practice 5e]",
        "Give a **positive, tangible explanation** of mechanism (e.g. 'the alarm system in the nerves is set too sensitive', 'the hardware is fine but the software is misfiring', muscle tension or gut sensitivity), never 'there is nothing wrong with you'. [Harrison 22e]",
        "The classic **reattribution model** (Goldberg) has three stages: **feeling understood**, **broadening the agenda** (linking symptoms to mood, stress and life events) and **making the link** between body and mind with the patient's own examples. [Goldberg, BMJ]",
        "Offer **regular, time-contingent appointments** (every 2-6 weeks, 15-20 minutes) with **one named clinician**, rather than symptom-contingent visits - this reduces emergency attendances and doctor shopping. [Oxford Handbook of General Practice 5e]",
        "Agree **shared, function-based goals** (walk 20 minutes daily, return to work part-time) and use **graded activity or exercise**, pacing for ME/CFS, plus sleep hygiene and breathing retraining. [NICE NG193 2021]",
        "**Cognitive behavioural therapy (CBT)** has the strongest evidence (moderate effect on symptoms and function); brief GP-delivered CBT-informed techniques and problem-solving therapy also help. [Cochrane 2014]",
        "**Low-dose amitriptyline 10 mg at night, titrated to 25-50 mg**, is useful for pain, IBS, tension headache and poor sleep; **duloxetine 30 mg daily, increased to 60 mg after 1-2 weeks**, for fibromyalgia and chronic pain with depression. [NICE NG193 2021]",
        "**SSRIs** (sertraline 50 mg daily, escitalopram 10 mg daily) treat comorbid depression or anxiety; review at 2-4 weeks and continue for **at least 6 months after remission**. [NICE NG222 2022]",
        "**Avoid opioids, benzodiazepines, gabapentinoids, repeated steroid or vitamin injections and tonics** for chronic primary pain - they add dependence and side effects without improving function. [NICE NG193 2021]",
      ],
    },
    {
      heading: "Management in IPD / emergency",
      points: [
        "Patients with MUS are frequent **emergency attenders**; the ED must still **triage on objective findings** (vital signs, ECG, glucose, SpO2) because organic disease can coexist. [Harrison 22e]",
        "Admit for: **suicidal risk**, a **new objective abnormality**, **severe functional neurological deficit** (unable to walk, PNES clusters) needing multidisciplinary rehabilitation, or **dangerous self-starvation or fluid restriction**. [NICE NG222 2022]",
        "**Psychogenic non-epileptic seizures** in the ED: avoid escalating benzodiazepines and intubation when eyes are closed, the attack is prolonged and fluctuating with pelvic thrusting and side-to-side head movement; confirm with **video-EEG** when available. [Harrison 22e]",
        "A **written crisis and care plan** shared with the ED (diagnosis, tests already done, agreed limits, who to call) prevents repeated admissions and duplicated scans. [Oxford Handbook of General Practice 5e]",
        "**Consultation-liaison psychiatry** input is indicated for severe SSD, functional neurological disorder, eating disorder overlap or persistent suicidal ideation. [Kaplan and Sadock 12e]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Children and adolescents**: recurrent abdominal pain and headache are common functional presentations; look for school stress, bullying and parental anxiety, and keep the child in school. [Nelson 22e]",
        "**Elderly**: new symptoms after 60 have a **higher pretest probability of organic disease** (cancer, polymyalgia, hypothyroidism, drug effects) - be slower to label them functional. [Harrison 22e]",
        "**Pregnancy and postpartum**: separate physiological symptoms and postpartum depression or thyroiditis; prefer sertraline if an antidepressant is needed. [NICE CG192 2020]",
        "**Chronic disease (diabetes, CKD, heart disease)**: functional symptoms coexist with real disease; attribute only what does not fit the known disease after checking control and complications. [ADA 2026]",
        "**Low-resource settings**: the **WHO mhGAP Intervention Guide 2.0** gives a non-specialist protocol for 'other significant mental health complaints' with psychoeducation, stress reduction and follow-up, usable by Ayushman Arogya Mandir teams. [WHO mhGAP 2.0]",
        "**Language and idiom**: use the patient's own words ('tension', 'nerves', 'garmi'), involve a trusted family member with consent, and avoid psychiatric labels at the first visit. [McWhinney 4e]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "Most single unexplained symptoms in primary care **improve within months** (about 50-75%), but **10-30%** persist or worsen, especially with many symptoms, high health anxiety and comorbid depression. [Harrison 22e]",
        "**Iatrogenic harm** is the main avoidable complication: radiation, contrast reactions, unnecessary laparoscopy, cholecystectomy or hysterectomy, opioid dependence and steroid side effects. [Oxford Handbook of General Practice 5e]",
        "Other consequences: **job loss, disability, family strain**, polypharmacy and missed true diagnoses because of diagnostic overshadowing. [Harrison 22e]",
        "Poor prognostic factors: **more than 4 symptoms, symptom duration over 1 year, severe functional impairment, illness beliefs that the cause is undiscovered disease, and ongoing litigation**. [Kaplan and Sadock 12e]",
        "Good prognostic factors: **acute onset, a clear precipitant, fewer symptoms, younger age** and acceptance of the explanation. [Kaplan and Sadock 12e]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "Refer to a specialist with a **specific question** ('please exclude inflammatory arthritis'), and prepare the patient for a likely normal result; avoid open-ended 'please evaluate'. [Oxford Handbook of General Practice 5e]",
        "Refer to **psychiatry or clinical psychology** for severe or persistent SSD, suicidal ideation, psychotic features, or failure of primary-care measures after 3-6 months. [NICE NG222 2022]",
        "Refer to a **pain clinic, physiotherapy or multidisciplinary rehabilitation** for chronic primary pain or functional neurological disorder with disability. [NICE NG193 2021]",
        "At each review check **function, PHQ-9 or PHQ-15 scores, medication adherence and side effects**, and ask 'is there anything new?' with a brief targeted examination. [NICE NG222 2022]",
        "**Safety-net**: tell the patient which new symptoms should prompt an earlier visit (weight loss, fever, bleeding, new neurological symptoms) - this keeps organic disease from being missed. [NICE NG12 2025]",
        "Keep a **problem list summary** at the top of the record with the agreed diagnosis and investigations completed, so locum and specialist colleagues follow the same plan. [McWhinney 4e]",
      ],
    },
    {
      heading: "Prevention, counselling and national programme link",
      points: [
        "**Primary prevention**: avoid **iatrogenic sensitisation** - do not order tests to 'cover yourself', avoid alarming language ('your spine is degenerating') and give consistent explanations. [Harrison 22e]",
        "**Tele-MANAS (helpline 14416)**, launched in 2022 under the National Mental Health Programme, offers free 24-hour counselling in Indian languages and can be used for follow-up support. [MoHFW 2022]",
        "The **District Mental Health Programme** and **Ayushman Arogya Mandir** teams can deliver psychoeducation, PHQ-based screening and referral under the NMHP. [MoHFW 2023]",
        "The **Mental Healthcare Act 2017** guarantees the right to mental healthcare in government services and decriminalises attempted suicide - counsel families accordingly. [MHCA 2017]",
        "Counsel the family to **support activity rather than rest**, avoid repeated questioning about symptoms and attend agreed reviews instead of multiple new consultations. [Oxford Handbook of General Practice 5e]",
      ],
    },
    {
      heading: "Latest guideline updates (2021-2026)",
      points: [
        "**ICD-11 (in force 2022)** introduced **bodily distress disorder** graded by severity and abolished the ICD-10 somatoform categories. [ICD-11 WHO 2022]",
        "**DSM-5-TR (2022)** kept somatic symptom disorder - positive psychological features, not absence of a medical explanation, define it - and updated text on functional neurological disorder. [DSM-5-TR 2022]",
        "**NICE NG193 (2021)** on chronic primary pain: offer exercise, CBT/ACT and acupuncture; consider an antidepressant (amitriptyline, citalopram, duloxetine, fluoxetine, paroxetine or sertraline); **do not start** opioids, gabapentinoids, NSAIDs, benzodiazepines or paracetamol. [NICE NG193 2021]",
        "**NICE NG206 (2021)** for ME/CFS removed **graded exercise therapy** as a treatment and recommends energy management (pacing). [NICE NG206 2021]",
        "**NICE NG222 (2022)** on depression made shared decision-making and a menu of psychological therapies first line for less severe depression - relevant because depression drives symptom count. [NICE NG222 2022]",
        "The preferred terminology has shifted to **persistent physical symptoms** and **functional disorders**, with a diagnosis made on **positive features** rather than exclusion. [Harrison 22e]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Classic question: 'Approach to a patient with medically unexplained symptoms in family practice' - write definition, spectrum, the three Ps (predisposing, precipitating, perpetuating), consultation skills, management and referral. [Oxford Handbook of General Practice 5e]",
        "Know the difference: **somatic symptom disorder** (symptoms plus excessive response), **illness anxiety disorder** (fear of disease, minimal symptoms), **conversion** (neurological), **factitious** (sick role) and **malingering** (external gain). [DSM-5-TR 2022]",
        "Common mistake: saying 'there is nothing wrong' - examiners want **legitimise, explain, plan**. [McWhinney 4e]",
        "Common mistake: writing 'reassure and send home' - reassurance without explanation increases reattendance; write **scheduled follow-up with one doctor**. [Oxford Handbook of General Practice 5e]",
        "Viva: why is low-dose amitriptyline used? Answer - **descending pain inhibition, sleep and gut effects** at doses far below antidepressant doses. [NICE NG193 2021]",
        "Viva: name two positive signs of functional weakness - **Hoover sign** and **give-way weakness**. [Harrison 22e]",
      ],
    },
  ],
  tables: [
    {
      heading: "Drugs used in persistent physical symptoms",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Amitriptyline", "10 mg orally at night", "Increase by 10 mg every 1-2 weeks to 25-50 mg; review at 6-8 weeks", "Dry mouth, constipation, drowsiness, weight gain, QT prolongation; avoid after MI, in arrhythmia, glaucoma, prostatism and overdose risk"],
        ["Nortriptyline", "10-25 mg orally at night", "Titrate to 50 mg if needed", "Fewer anticholinergic effects than amitriptyline; same cardiac cautions"],
        ["Duloxetine", "30 mg orally once daily", "Increase to 60 mg after 1-2 weeks; continue 3-6 months if helpful", "Nausea, sweating, raised BP, hepatotoxicity; avoid in severe hepatic or renal impairment (eGFR under 30)"],
        ["Sertraline", "50 mg orally once daily", "Increase by 50 mg every 2-4 weeks to max 200 mg; continue 6 months after remission", "GI upset, sexual dysfunction, hyponatraemia in elderly, bleeding risk with NSAIDs"],
        ["Escitalopram", "5-10 mg orally once daily", "Max 20 mg (10 mg over 65 years)", "QT prolongation at higher doses, hyponatraemia, insomnia"],
        ["Pregabalin (fibromyalgia only, specialist)", "75 mg orally twice daily", "Up to 150-225 mg twice daily", "Dizziness, weight gain, misuse and dependence; Schedule H1 caution; NICE NG193 advises not to start for chronic primary pain"],
        ["Avoid: opioids, benzodiazepines, steroid or vitamin injections", "-", "-", "Dependence, tolerance, hyperalgesia, iatrogenic reinforcement of illness behaviour"],
      ],
    },
    {
      heading: "Classification of somatic and related disorders",
      columns: ["Disorder", "Core feature", "Duration", "Key discriminator"],
      rows: [
        ["Somatic symptom disorder (DSM-5-TR)", "Distressing symptoms plus excessive thoughts, feelings or behaviours", "Usually over 6 months", "Symptom may or may not be medically explained"],
        ["Bodily distress disorder (ICD-11 6C20)", "Distressing bodily symptoms with excessive attention", "At least several months", "Graded mild, moderate, severe by impairment"],
        ["Illness anxiety disorder / hypochondriasis", "Preoccupation with having serious illness", "At least 6 months", "Somatic symptoms absent or mild"],
        ["Functional neurological symptom disorder", "Motor, sensory or seizure symptoms", "Any", "Positive signs of incompatibility (Hoover, entrainment)"],
        ["Factitious disorder", "Deliberate falsification of symptoms", "Any", "Aim is the sick role, no external reward"],
        ["Malingering (not a mental disorder)", "Deliberate falsification", "Any", "External gain: money, leave, avoiding duty"],
      ],
    },
    {
      heading: "Differential diagnosis of multiple vague symptoms",
      columns: ["Condition", "Clue in history or exam", "Discriminating test"],
      rows: [
        ["Hypothyroidism", "Cold intolerance, weight gain, constipation, slow relaxing reflexes", "TSH"],
        ["Hypercalcaemia / hyperparathyroidism", "Polyuria, constipation, bone pain, stones, low mood", "Serum calcium, PTH"],
        ["Vitamin B12 deficiency", "Paraesthesia, glossitis, vegetarian, metformin use", "Serum B12, MCV"],
        ["SLE / connective tissue disease", "Young woman, rash, arthralgia, oral ulcers, alopecia", "ANA, CBC, urine protein"],
        ["Multiple sclerosis", "Episodic neurological symptoms in separate sites", "MRI brain and spine"],
        ["Depression or anxiety", "Low mood, anhedonia, worry, sleep disturbance", "PHQ-9, GAD-7"],
        ["Tuberculosis", "Fever, weight loss, cough, night sweats", "Chest X-ray, sputum NAAT"],
      ],
    },
    {
      heading: "Consultation tools and screening scores",
      columns: ["Tool", "Content", "Cut-off / use"],
      rows: [
        ["PHQ-15", "15 somatic symptoms scored 0-2", "5, 10, 15 = low, medium, high symptom burden"],
        ["SSS-8", "8 somatic symptoms scored 0-4", "12 or more = high burden"],
        ["PHQ-9", "9 depressive symptoms scored 0-3", "10 or more = moderate depression; item 9 asks self-harm"],
        ["GAD-7", "7 anxiety items scored 0-3", "10 or more = probable anxiety disorder"],
        ["BATHE", "Background, Affect, Trouble, Handling, Empathy", "Psychosocial screen in 5 minutes"],
        ["Reattribution", "Feeling understood, broadening agenda, making the link", "Structured explanation for MUS"],
      ],
    },
  ],
  redFlags: [
    "Unintentional **weight loss over 5% in 6 months**, fever or night sweats",
    "A **new focal neurological sign** or objective abnormality on examination",
    "Onset of a **new persistent symptom after age 50-60** without previous functional history",
    "**Suicidal ideation**, self-harm or psychotic features",
    "Rectal bleeding, haematuria, haemoptysis or postmenopausal bleeding",
    "Raised ESR or CRP, anaemia, abnormal calcium or abnormal liver tests",
    "Night pain or pain waking the patient, or progressive weakness",
  ],
  pearls: [
    "**Legitimise, explain, plan** - the three steps examiners reward.",
    "Functional diagnosis is made on **positive features**, not just negative tests.",
    "**Time-contingent, not symptom-contingent** follow-up with one named doctor.",
    "Explain **what a normal result will mean before ordering the test**.",
    "**Three Ps**: predisposing, precipitating, perpetuating - intervene on the last.",
    "Reattribution: **understood, broaden, link** (Goldberg).",
    "BATHE: **Background, Affect, Trouble, Handling, Empathy**.",
    "Every **new symptom deserves a fresh examination** - organic disease can coexist.",
  ],
  mcqs: [
    {
      id: "symptom-approach-medically-unexplained-symptoms-q1",
      stem: "Under DSM-5-TR, which feature is essential for a diagnosis of somatic symptom disorder?",
      options: [
        "The symptom must remain medically unexplained after full investigation",
        "Excessive thoughts, feelings or behaviours related to the somatic symptoms",
        "Deliberate production of symptoms to assume the sick role",
        "Presence of at least eight symptoms from four organ systems",
      ],
      answer: 1,
      explanation:
        "DSM-5-TR defines somatic symptom disorder by distressing symptoms plus excessive thoughts, feelings or behaviours, usually for more than 6 months. The older requirement that symptoms be medically unexplained was dropped. Deliberate production describes factitious disorder, and the symptom count across organ systems belonged to DSM-IV somatisation disorder.",
      difficulty: "moderate",
    },
    {
      id: "symptom-approach-medically-unexplained-symptoms-q2",
      stem: "A 34-year-old woman has had widespread pain, fatigue and bloating for 2 years with normal CBC, ESR, TSH, calcium and HbA1c. Which follow-up arrangement best reduces her repeated emergency visits?",
      options: [
        "Ask her to return whenever symptoms flare",
        "Refer to gastroenterology, rheumatology and neurology in parallel",
        "Scheduled appointments every 2-4 weeks with one named clinician",
        "Repeat the full blood panel every month to reassure her",
      ],
      answer: 2,
      explanation:
        "Time-contingent, regular appointments with one named clinician reduce emergency attendance and doctor shopping because the patient no longer needs a new symptom to obtain care. Symptom-contingent visits reinforce illness behaviour, parallel referrals fragment care and generate incidental findings, and repeated normal tests do not reduce anxiety.",
      difficulty: "easy",
    },
    {
      id: "symptom-approach-medically-unexplained-symptoms-q3",
      stem: "According to NICE NG193 (2021) on chronic primary pain, which drug may be considered for a patient with fibromyalgia-type widespread pain?",
      options: [
        "Duloxetine",
        "Tramadol",
        "Pregabalin",
        "Alprazolam",
      ],
      answer: 0,
      explanation:
        "NICE NG193 allows an antidepressant such as duloxetine, amitriptyline or an SSRI to be considered for chronic primary pain. It advises not to start opioids such as tramadol, gabapentinoids such as pregabalin, or benzodiazepines such as alprazolam, because evidence of benefit is weak and dependence and harm are significant.",
      difficulty: "moderate",
    },
    {
      id: "symptom-approach-medically-unexplained-symptoms-q4",
      stem: "In the reattribution model for medically unexplained symptoms, what is the correct order of stages?",
      options: [
        "Making the link, feeling understood, broadening the agenda",
        "Broadening the agenda, making the link, feeling understood",
        "Feeling understood, making the link, broadening the agenda",
        "Feeling understood, broadening the agenda, making the link",
      ],
      answer: 3,
      explanation:
        "Goldberg's reattribution starts with the patient feeling understood (full history and examination), then broadens the agenda to mood and life events, and finally makes the link between psychological factors and physical symptoms. Attempting the link before the patient feels understood leads to rejection of the explanation.",
      difficulty: "easy",
    },
    {
      id: "symptom-approach-medically-unexplained-symptoms-q5",
      stem: "A 28-year-old man has sudden right leg weakness. When he flexes his left hip against resistance, involuntary extension of the right hip is felt. What does this indicate?",
      options: [
        "Upper motor neuron lesion from an internal capsule infarct",
        "A positive Hoover sign supporting functional weakness",
        "Lumbosacral radiculopathy at L5",
        "Malingering, which needs no further management",
      ],
      answer: 1,
      explanation:
        "Hoover sign is positive when hip extension that was absent on direct testing returns involuntarily during contralateral hip flexion against resistance, a positive sign of functional neurological disorder. Organic upper motor neuron and L5 lesions do not show this inconsistency, and a functional sign does not establish deliberate feigning, so labelling it malingering is wrong.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "symptom-approach-medically-unexplained-symptoms-t1",
      paper: "IV",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question:
        "Describe the approach to a patient with medically unexplained symptoms in family practice. Add a note on how to avoid over-investigation.",
      openingLines: [
        "Medically unexplained symptoms (persistent physical symptoms) are real bodily symptoms that cause distress and disability but are not adequately explained by structural disease after reasonable assessment.",
        "They account for 15-30% of primary care consultations and are best managed by a single family physician using positive explanation, scheduled follow-up and treatment of distress rather than repeated testing.",
      ],
      answer: [
        {
          heading: "Definition and spectrum",
          points: [
            "Transient symptoms, persistent symptoms with modest impact, and severe disorders (SSD, bodily distress disorder).",
            "Terminology: persistent physical symptoms or functional disorders; diagnosis by positive features.",
          ],
        },
        {
          heading: "Aetiology - the three Ps",
          points: [
            "Predisposing: childhood adversity, anxious temperament, female sex.",
            "Precipitating: infection, injury, life events.",
            "Perpetuating: illness beliefs, avoidance, deconditioning, iatrogenic over-investigation.",
          ],
        },
        {
          heading: "Assessment",
          points: [
            "Full symptom history, ICE, BATHE, PHQ-9, GAD-7, PHQ-15, suicide risk.",
            "Careful examination of the affected part; record weight and vital signs.",
            "Red flags: weight loss, fever, focal signs, new symptom after 50, bleeding.",
          ],
        },
        {
          heading: "Investigations",
          points: [
            "Limited first-line panel once: CBC, ESR/CRP, HbA1c, TSH, creatinine, LFT, calcium, urine.",
            "Explain what a normal result means before ordering.",
          ],
        },
        {
          heading: "Management",
          points: [
            "Legitimise, give a tangible explanation, reattribution (understood, broaden, link).",
            "Scheduled follow-up every 2-6 weeks with one clinician; functional goals; graded activity.",
            "CBT; amitriptyline 10-50 mg at night or duloxetine 30-60 mg; SSRI for depression.",
            "Avoid opioids, benzodiazepines, gabapentinoids and tonics.",
          ],
        },
        {
          heading: "Avoiding over-investigation",
          points: [
            "Tests in low-probability symptoms do not reduce anxiety; incidentalomas start cascades.",
            "Do not repeat normal tests without new features; summarise tests in the record.",
            "Referral with a specific question; coordinate care through one physician.",
          ],
        },
        {
          heading: "Referral and follow-up",
          points: [
            "Psychiatry for suicidality or severe SSD; pain clinic or rehabilitation for disability.",
            "Safety-net advice; Tele-MANAS 14416 for support.",
          ],
        },
      ],
      mustDraw: ["Fear-avoidance cycle: symptom, worry, avoidance, deconditioning, more symptoms", "Flow chart: assessment to management of MUS"],
      markSplit: [
        { part: "Definition, epidemiology, three Ps", marks: 2 },
        { part: "Assessment and red flags", marks: 2 },
        { part: "Management including drugs", marks: 3 },
        { part: "Avoiding over-investigation", marks: 2 },
        { part: "Referral and follow-up", marks: 1 },
      ],
      keywords: ["persistent physical symptoms", "reattribution", "BATHE", "three Ps", "over-investigation", "CBT"],
    },
    {
      id: "symptom-approach-medically-unexplained-symptoms-t2",
      paper: "IV",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Differentiate somatic symptom disorder, illness anxiety disorder, factitious disorder and malingering.",
      openingLines: [
        "These four conditions present with bodily complaints but differ in the presence of real symptoms, the focus of concern and whether the symptoms are deliberately produced.",
        "Somatic symptom disorder and illness anxiety disorder are genuine experiences, while factitious disorder and malingering involve deliberate falsification.",
      ],
      answer: [
        {
          heading: "Somatic symptom disorder",
          points: ["Distressing symptoms plus excessive thoughts, feelings or behaviours; usually over 6 months; not deliberate."],
        },
        {
          heading: "Illness anxiety disorder",
          points: ["Fear of having serious disease for 6 months or more; symptoms absent or mild; care-seeking or care-avoidant."],
        },
        {
          heading: "Factitious disorder",
          points: ["Deliberate production of symptoms to assume the sick role; no external gain; may be imposed on another."],
        },
        {
          heading: "Malingering",
          points: ["Deliberate production for external reward (money, leave, avoiding duty); not a mental disorder."],
        },
      ],
      mustDraw: ["Comparison table: real symptoms, deliberate, motive, management"],
      markSplit: [
        { part: "Definitions", marks: 2 },
        { part: "Comparison table", marks: 3 },
      ],
      keywords: ["somatic symptom disorder", "illness anxiety", "factitious", "malingering", "DSM-5-TR"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "American Psychiatric Association. DSM-5-TR, 2022",
    "WHO. ICD-11 for Mortality and Morbidity Statistics, 2022 (bodily distress disorder 6C20)",
    "NICE NG193. Chronic pain (primary and secondary) in over 16s, 2021",
    "NICE NG206. Myalgic encephalomyelitis/chronic fatigue syndrome, 2021",
    "NICE NG222. Depression in adults: treatment and management, 2022",
    "National Mental Health Survey of India 2015-16, NIMHANS, 2016",
    "WHO mhGAP Intervention Guide version 2.0, 2016",
  ],
});

export default topics;
