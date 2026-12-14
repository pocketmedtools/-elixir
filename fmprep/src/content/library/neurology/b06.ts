import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "neurology-neuropathic-pain",
  title: "Neuropathic Pain Management",
  oneLiner:
    "**Neuropathic pain** is pain caused by a **lesion or disease of the somatosensory nervous system** (IASP), recognised by burning, shooting or electric pain with **allodynia and sensory loss in a neuroanatomically plausible distribution**, screened with **DN4 (4 or more of 10)**, and treated with a first-line **gabapentinoid, SNRI (duloxetine) or TCA (amitriptyline)** titrated to effect, then **topical lidocaine or capsaicin 8%**, with opioids pushed to third line (NeuPSIG 2025).",
  frequency: "core",
  keywords: [
    "painful diabetic peripheral neuropathy",
    "PDPN",
    "post-herpetic neuralgia",
    "PHN",
    "radicular pain",
    "sciatica",
    "allodynia",
    "hyperalgesia",
    "DN4",
    "LANSS",
    "painDETECT",
    "pregabalin",
    "gabapentin",
    "duloxetine",
    "amitriptyline",
    "nortriptyline",
    "capsaicin 8% patch",
    "lidocaine 5% plaster",
    "NeuPSIG",
    "central sensitisation",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Neuropathic pain** is defined by IASP (2011) as **pain caused by a lesion or disease of the somatosensory nervous system**; it is divided into **peripheral** (diabetic neuropathy, PHN, radiculopathy, trigeminal neuralgia) and **central** (post-stroke, spinal cord injury, multiple sclerosis) neuropathic pain. [IASP 2011]",
        "Pain with neuropathic characteristics affects **7-10% of the general population**, rising with age, diabetes and cancer, and causes worse quality of life than nociceptive pain of the same intensity. [Harrison 22e]",
        "**Painful diabetic peripheral neuropathy (PDPN)** affects roughly **one in five people with diabetes**, and about a third of those with any diabetic neuropathy. [ADA Standards of Care 2025]",
        "India has about **101 million adults with diabetes (11.4%)** by **ICMR-INDIAB 2023**, and the Chennai **CURES** study found neuropathy in **26.1%** of people with type 2 diabetes - so PDPN is the commonest neuropathic pain in Indian OPDs. [ICMR-INDIAB 2023]",
        "**Post-herpetic neuralgia (PHN)** is pain persisting **3 months (90 days) or more after the rash of herpes zoster**; it follows about **10-20% of zoster** episodes and the risk climbs steeply after **age 50**. [Harrison 22e]",
        "**Radicular pain** (sciatica, brachialgia) is the commonest *mixed* pain: a nociceptive back or neck component plus a neuropathic leg or arm component; see the Cervical and Lumbar Radiculopathy topic for the root work-up. [NICE NG59 2020]",
        "**Central post-stroke pain** develops in about **8-10%** of stroke survivors, classically after **thalamic (Dejerine-Roussy)** or lateral medullary infarcts. [Harrison 22e]",
      ],
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Metabolic**: diabetes (commonest), prediabetes, B12 deficiency (worsened by **metformin**), hypothyroidism, uraemia. [Harrison 22e]",
        "**Infective**: **herpes zoster** (PHN), **leprosy** (still the commonest treatable neuropathy in parts of India), HIV sensory neuropathy. [Harrison 22e]",
        "**Toxic and drug-induced**: alcohol, **isoniazid** (without pyridoxine), **chemotherapy** (vincristine, platinum, taxanes, bortezomib), older antiretrovirals (stavudine). [Harrison 22e]",
        "**Compressive and traumatic**: disc herniation, carpal tunnel, post-surgical (post-mastectomy, post-thoracotomy, post-herniorrhaphy), phantom limb. [Harrison 22e]",
        "**Central**: stroke, spinal cord injury, **multiple sclerosis**, syringomyelia. [Harrison 22e]",
        "**Risk factors for PDPN**: longer diabetes duration, poor glycaemic control (HbA1c), obesity, hypertension, dyslipidaemia, smoking and female sex. [ADA Standards of Care 2025]",
        "**Risk factors for PHN**: age over 50, **severe acute zoster pain**, prodromal pain, extensive rash, **ophthalmic involvement** and immunosuppression. [Harrison 22e]",
      ],
    },
    {
      heading: "Pathophysiology - why the pain and why the drugs work",
      points: [
        "**Ectopic discharge**: injured axons and dorsal root ganglia over-express **voltage-gated sodium channels (Nav1.7, Nav1.8)**, firing spontaneously - the basis for **lidocaine, carbamazepine and TCAs** (sodium channel block). [Harrison 22e]",
        "**Peripheral sensitisation**: inflammatory mediators and **TRPV1** up-regulation lower nociceptor threshold - the target of **capsaicin**, which over-activates then defunctionalises TRPV1 fibres. [Harrison 22e]",
        "**Central sensitisation**: repeated C-fibre input causes **NMDA-receptor-mediated wind-up** in the dorsal horn, producing **allodynia** (pain from touch) and pain spreading beyond the lesion. [Harrison 22e]",
        "**Calcium channel up-regulation**: the **alpha-2-delta-1 subunit** of presynaptic voltage-gated calcium channels increases after nerve injury; **gabapentin and pregabalin** bind it and reduce glutamate and substance P release. [Harrison 22e]",
        "**Loss of descending inhibition**: brainstem **noradrenergic and serotonergic** pathways normally damp the dorsal horn; **SNRIs and TCAs** restore this, which is why their analgesia is **independent of mood** and appears at lower doses than antidepressant doses. [Harrison 22e]",
        "**Disinhibition**: loss of dorsal-horn **GABA and glycine interneurons** and **microglial activation** sustain pain after the original lesion has healed. [Harrison 22e]",
        "**Negative plus positive signs**: the same lesion causes **sensory loss** (negative) and **pain, paraesthesia, allodynia** (positive) in the **same territory** - the clinical fingerprint of neuropathic pain. [NeuPSIG 2016]",
      ],
    },
    {
      heading: "Classification and grading",
      points: [
        "**NeuPSIG grading system** (Finnerup 2016): **possible** (history of lesion plus pain in a plausible distribution), **probable** (plus sensory signs in the same distribution), **definite** (plus a confirmatory test - NCS, imaging, skin biopsy). [NeuPSIG 2016]",
        "**ICD-11** codes **chronic neuropathic pain** (pain over 3 months) as **chronic peripheral** or **chronic central** neuropathic pain, separate from chronic primary pain. [ICD-11 2022]",
        "**By site**: peripheral (PDPN, PHN, trigeminal neuralgia, radiculopathy, post-traumatic) versus central (post-stroke, spinal cord injury, MS). [IASP 2011]",
        "**By mechanism (mixed pain)**: radicular pain, cancer pain and chronic post-surgical pain combine nociceptive and neuropathic components - treat both. [Harrison 22e]",
        "**Severity**: score on an **NRS 0-10** (mild 1-3, moderate 4-6, severe 7-10) and record a functional measure (sleep, work) at every visit. [NICE CG173 2020]",
      ],
    },
    {
      heading: "Clinical features - history",
      points: [
        "**Descriptors**: **burning**, **shooting or electric-shock**, stabbing, pins and needles, numbness with pain ('painful numbness'), cold-burning. [Harrison 22e]",
        "**PDPN** is **symmetrical, length-dependent, glove-and-stocking**, worse **at night** with intolerance of bedsheets, starting in the toes and feet. [ADA Standards of Care 2025]",
        "**PHN** is confined to the **dermatome of the old rash** (commonest thoracic, then ophthalmic V1) with scarring, itch and exquisite **touch-evoked pain**. [Harrison 22e]",
        "**Radicular pain** shoots **below the knee or elbow** in a dermatomal band, worsened by cough, sneeze or straining; leg pain is worse than back pain. [NICE NG59 2020]",
        "**Screening questionnaires**: **DN4** (positive 4 or more of 10, sensitivity and specificity about 80-90%), **LANSS** (12 or more of 24), **painDETECT** (19 or more = likely neuropathic); they flag, they do not diagnose. [NeuPSIG 2016]",
        "**Comorbidity to ask**: sleep disturbance, depression and anxiety (in up to half), falls, and use of alcohol or other sedatives before starting a gabapentinoid. [NICE CG173 2020]",
      ],
    },
    {
      heading: "Examination findings",
      points: [
        "**Map the territory**: is pain and sensory change in a **nerve, root, plexus or length-dependent** pattern? Non-anatomical spread argues against neuropathic pain. [NeuPSIG 2016]",
        "**Allodynia**: pain from a normally non-painful stimulus - **brush (dynamic mechanical)** with cotton wool, or cold (thermal) allodynia with a cool tuning fork. [Harrison 22e]",
        "**Hyperalgesia**: exaggerated pain to a **pinprick**; **hyperpathia**: delayed, explosive, after-sensation pain to repeated stimuli, typical of central pain. [Harrison 22e]",
        "**Negative signs**: loss of pinprick and temperature (**small fibre**), loss of vibration with **128 Hz fork**, 10 g monofilament and ankle jerks (**large fibre**). [ADA Standards of Care 2025]",
        "**Small-fibre neuropathy** can have **normal reflexes, normal power and normal nerve conduction** - the diagnosis then rests on pinprick and temperature loss and skin biopsy. [Harrison 22e]",
        "**Look for the cause**: thickened nerves and hypopigmented anaesthetic patches (**leprosy**), zoster scars, foot ulcer or Charcot foot, straight-leg raise, and **autonomic signs** (postural drop, dry cracked feet). [Harrison 22e]",
      ],
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Nociceptive pain** (osteoarthritis, plantar fasciitis): aching, localised to a joint or tendon, worse with load, normal sensation. [Harrison 22e]",
        "**Peripheral arterial disease**: calf **claudication** relieved by rest, cold pale foot, absent pulses, ABI under 0.9 - often coexists with PDPN in diabetes. [ADA Standards of Care 2025]",
        "**Restless legs syndrome**: urge to move with unpleasant sensation in the evening, **relieved by movement** - check ferritin. [Harrison 22e]",
        "**Nociplastic pain (fibromyalgia)**: widespread pain, fatigue, poor sleep, **no neurological lesion** and no sensory signs. [IASP 2017]",
        "**Complex regional pain syndrome**: pain out of proportion after injury with **oedema, colour and sweating change** in a regional, non-dermatomal distribution (**Budapest criteria**). [IASP 2017]",
        "**Diabetic amyotrophy** (lumbosacral radiculoplexus neuropathy): severe **asymmetric thigh pain** then proximal wasting and weight loss - not ordinary PDPN. [Harrison 22e]",
      ],
    },
    {
      heading: "Investigations",
      points: [
        "**First-line bloods**: fasting glucose and **HbA1c**, **vitamin B12** (with methylmalonic acid if borderline), **TSH**, creatinine and eGFR (dose the gabapentinoid), LFT, CBC. [ADA Standards of Care 2025]",
        "**Second-line bloods**: serum protein electrophoresis with immunofixation (paraprotein), HIV, hepatitis B and C, ESR, and **slit-skin smear or nerve biopsy if leprosy** is suspected. [Harrison 22e]",
        "**Nerve conduction studies** confirm **large-fibre** axonal or demyelinating neuropathy and entrapments but are **normal in pure small-fibre neuropathy**. [Harrison 22e]",
        "**Skin biopsy** for **intra-epidermal nerve fibre density** confirms small-fibre neuropathy; **quantitative sensory testing** and corneal confocal microscopy are research or tertiary tools. [NeuPSIG 2016]",
        "**MRI** of the spine or brain is indicated only when a structural cause would change management - radiculopathy with deficit, myelopathy, central pain. [ACR Appropriateness 2021]",
        "**ECG** before amitriptyline in anyone **over 40 or with cardiac disease** (QTc, conduction block). [NICE CG173 2020]",
      ],
    },
    {
      heading: "Management in OPD / primary care",
      points: [
        "**Set the goal**: a **30% reduction** in pain is meaningful and **50%** is a good response; complete relief is rare - say so at the start to avoid drug-hopping. [NeuPSIG 2025]",
        "**Treat the cause**: glycaemic control (prevents neuropathy in type 1, slows it in type 2), stop alcohol, replace **B12**, foot care, treat leprosy with MDT. [ADA Standards of Care 2025]",
        "**First line, pick one** by comorbidity: **pregabalin 75 mg twice daily** rising to 150-300 mg twice daily, or **gabapentin 300 mg at night** rising to **1800-3600 mg/day in three doses**, or **duloxetine 30 mg daily for 1 week then 60 mg**, or **amitriptyline 10 mg at night** rising by 10 mg weekly to 25-75 mg. [NeuPSIG 2025]",
        "**Give an adequate trial**: titrate to the effective or highest tolerated dose and assess after **2-4 weeks at that dose** (gabapentin may need 6-8 weeks of titration) before calling it a failure. [NICE CG173 2020]",
        "**If partial response**, add a second first-line drug of a different class (e.g. duloxetine plus pregabalin) rather than switching - the **OPTION-DM** trial (2022) found all three sequential combinations equally effective. [OPTION-DM, Lancet 2022]",
        "**Topical second line** for localised peripheral pain (PHN, focal PDPN): **lidocaine 5% plaster** up to 3 plasters, **12 hours on and 12 hours off**, or **capsaicin 8% patch** applied in clinic for **30 minutes (feet) or 60 minutes (elsewhere)**, repeated every **3 months**. [NeuPSIG 2025]",
        "**Non-drug care**: sleep hygiene, graded activity, **CBT and pain education**, TENS as an adjunct, and diabetic foot protection because numb feet ulcerate. [NICE CG173 2020]",
        "**Opioids**: **tramadol** (50-100 mg up to 400 mg/day) only as short-term rescue; strong opioids are **third line** with dependence and hyperalgesia risks; avoid **tapentadol** routinely despite its PDPN licence. [NeuPSIG 2025]",
        "**Trigeminal neuralgia** is the exception: **carbamazepine** (100 mg twice daily, up to 1200 mg/day) is first line, not a gabapentinoid - see the Headache topic. [NICE CG173 2020]",
      ],
    },
    {
      heading: "Management in IPD / emergency",
      points: [
        "**Admit** for pain with a **new progressive motor deficit**, cauda equina features, suspected cord compression, or acute severe pain from **Guillain-Barre syndrome** (see the GBS topic). [NICE NG59 2020]",
        "**Acute herpes zoster**: start **valaciclovir 1 g three times daily for 7 days** or **aciclovir 800 mg five times daily for 7 days** within **72 hours** of rash (any time if eye involved or immunocompromised); give adequate early analgesia. [Harrison 22e]",
        "**Herpes zoster ophthalmicus** needs same-day ophthalmology review (Hutchinson sign - vesicles on the nasal tip); disseminated zoster in the immunocompromised needs **IV aciclovir 10 mg/kg 8-hourly**. [Harrison 22e]",
        "**Gabapentinoid toxicity** (drowsiness, ataxia, respiratory depression with opioids) and **TCA overdose** (QRS over 100 ms, seizures, arrhythmia - give **sodium bicarbonate**) are emergency presentations. [Harrison 22e]",
        "**Inpatients with refractory cancer or post-operative neuropathic pain**: ketamine infusion, regional blocks or intrathecal therapy are specialist pain-team options. [Harrison 22e]",
        "**Refractory PDPN**: **high-frequency (10 kHz) spinal cord stimulation** improved pain and function in the **SENZA-PDN** trial and is a tertiary option. [ADA Standards of Care 2025]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Elderly**: start low, go slow; **avoid amitriptyline** (anticholinergic, falls, confusion - Beers list), prefer **nortriptyline**, a gabapentinoid at reduced dose, or **topical lidocaine** first for focal pain. [AGS Beers 2023]",
        "**CKD**: pregabalin and gabapentin are renally cleared - **pregabalin 75-300 mg/day if CrCl 30-60**, **25-150 mg/day if CrCl 15-30**, **25-75 mg/day if CrCl under 15**; **avoid duloxetine if CrCl under 30**. [BNF 2025]",
        "**Liver disease**: **avoid duloxetine** (hepatotoxic); gabapentinoids are preferred. [BNF 2025]",
        "**Cardiac disease**: **avoid TCAs** after recent MI, with arrhythmia, heart block or QTc prolongation; duloxetine and venlafaxine can raise blood pressure. [NICE CG173 2020]",
        "**Pregnancy**: most agents lack safety data; prefer non-drug care, paracetamol and **topical lidocaine**, use the lowest-dose amitriptyline or gabapentin only after specialist discussion. [BNF 2025]",
        "**Depression or anxiety comorbid**: **duloxetine** treats both; screen for suicidality before TCAs because of overdose lethality. [NICE CG173 2020]",
        "**Resource-limited setting**: **amitriptyline** and **carbamazepine** are cheap and on the **NLEM**; generic pregabalin and gabapentin are available through **Jan Aushadhi** kendras. [NLEM 2022]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Chronicity**: neuropathic pain is usually long-term; only about **one in three to one in four** patients get 50% relief from any single drug (high **NNT**). [NeuPSIG 2015]",
        "**Sleep loss, depression, unemployment and falls** carry more disability than the pain score itself. [Harrison 22e]",
        "**Diabetic foot**: painful neuropathy often coexists with insensate feet - **ulcer, infection, Charcot** and amputation. [IWGDF 2023]",
        "**Gabapentinoid misuse and dependence**: euphoria, especially with opioids; withdrawal (anxiety, seizures) on abrupt stop - **taper over at least 1 week**. [MHRA 2019]",
        "**PHN** improves in most over 1-2 years but persists in a minority, especially the elderly. [Harrison 22e]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "**Review every 2-4 weeks during titration** then every 3-6 months: pain score, sleep, function, mood, adverse effects and adherence. [NICE CG173 2020]",
        "**Refer to pain clinic** if pain is severe, or failure of **two or more first-line drugs** at adequate doses, or need for interventional options. [NICE CG173 2020]",
        "**Refer to neurology** for atypical features: **asymmetry, proximal or motor-predominant, rapid progression**, or no cause found. [Harrison 22e]",
        "**Monitor**: weight and oedema (pregabalin), **sodium** in the elderly on duloxetine (SIADH), BP on SNRIs, **ECG** on TCAs with cardiac risk, renal function on gabapentinoids. [BNF 2025]",
        "**Deprescribe**: attempt a taper after **6-12 months of stable control** and stop drugs that never delivered a 30% benefit. [NeuPSIG 2025]",
      ],
    },
    {
      heading: "Prevention, counselling and programme link",
      points: [
        "**Zoster vaccination**: **recombinant zoster vaccine (RZV, Shingrix)**, **2 doses 2-6 months apart** for adults **50 or older** (and immunocompromised adults 19 or older, ACIP 2022), cuts zoster by about **90%** and PHN correspondingly; marketed in India since 2023. [ACIP 2022]",
        "**Diabetes control**: annual neuropathy screening (10 g monofilament plus vibration or pinprick) under **NP-NCD** at **Ayushman Arogya Mandir** detects neuropathy early. [ADA Standards of Care 2025]",
        "**Isoniazid with pyridoxine** (10-25 mg daily) prevents INH neuropathy in TB programmes. [NTEP 2023]",
        "**Counsel**: drugs reduce pain, they rarely abolish it; side effects (dizziness, drowsiness) often settle in 1-2 weeks; **do not drive** until the dose is stable; never stop a gabapentinoid suddenly. [NICE CG173 2020]",
        "**Gabapentinoids are controlled** in the UK (Class C, 2019) because of misuse; prescribe the smallest pack and watch for early repeat requests. [MHRA 2019]",
      ],
    },
    {
      heading: "Latest guideline updates (2023-2026)",
      points: [
        "**NeuPSIG revised recommendations (Lancet Neurology 2025)**: **TCAs, SNRIs and gabapentinoids** remain strong **first line**; **lidocaine 5% plasters** and **capsaicin 8% patches** are **second line** for peripheral pain; **botulinum toxin A** and **opioids (including tramadol)** move to **third line**. [NeuPSIG 2025]",
        "**ADA Standards of Care 2025/2026**: **gabapentinoids, SNRIs, TCAs and sodium-channel blockers** are all acceptable initial drugs for PDPN; **capsaicin 8% patch** is FDA-approved for PDPN of the feet; tapentadol and opioids are not first line. [ADA Standards of Care 2025]",
        "**OPTION-DM (Lancet 2022)**: amitriptyline, duloxetine and pregabalin give similar relief; **combination therapy helps partial responders** - shifts practice to adding rather than switching. [OPTION-DM, Lancet 2022]",
        "**Suzetrigine**, a selective **Nav1.8 blocker**, was FDA-approved in **January 2025** for acute pain; trials in painful diabetic neuropathy and radicular pain are ongoing - **not yet a neuropathic pain drug**. [FDA 2025]",
        "**Recombinant zoster vaccine reached the Indian market in 2023**, making the 2-dose RZV schedule (ACIP 2022: all adults 50 or older and immunocompromised adults 19 or older) the main PHN prevention strategy in Indian practice. [ACIP 2022]",
        "**AGS Beers Criteria 2023** keep amitriptyline on the avoid list for older adults and warn against combining gabapentinoids with opioids. [AGS Beers 2023]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic question**: 'Define neuropathic pain and outline management of painful diabetic neuropathy' - open with the IASP definition, then the **first, second, third line ladder** with doses.",
        "**Viva**: why do antidepressants relieve pain in non-depressed patients? Because they restore **descending noradrenergic inhibition**, independent of mood, at lower doses.",
        "**Viva**: mechanism of pregabalin - binds the **alpha-2-delta subunit** of voltage-gated calcium channels, not GABA receptors despite the name.",
        "**Common mistake**: prescribing gabapentin 300 mg once daily and calling it a failure - the effective range is **1800-3600 mg/day**.",
        "**Common mistake**: using a gabapentinoid for **trigeminal neuralgia** (carbamazepine is first line) or for **acute sciatica** (no benefit - PRECISE trial 2017).",
        "**NNT facts**: TCAs about **3.6**, SNRIs about **6.4**, pregabalin about **7.7**, gabapentin about **6.3**, capsaicin 8% about **10.6**. [NeuPSIG 2015]",
      ],
    },
  ],
  tables: [
    {
      heading: "Drugs for neuropathic pain",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["**Pregabalin** (first line)", "75 mg orally twice daily; target 150-300 mg twice daily (max 600 mg/day)", "Increase every 3-7 days; judge after 2-4 weeks at target; taper over 1 week or more to stop", "Dizziness, somnolence, **weight gain, peripheral oedema**, blurred vision; misuse; reduce in CKD; respiratory depression with opioids"],
        ["**Gabapentin** (first line)", "300 mg at night day 1, twice day 2, thrice day 3; target 1800-3600 mg/day in 3 doses", "Titrate by 300 mg every 1-3 days; trial 3-8 weeks", "Sedation, ataxia, oedema; renal dose adjustment; dependence"],
        ["**Duloxetine** (first line)", "30 mg orally once daily for 1 week, then 60 mg once daily (max 120 mg)", "Assess at 4 weeks; taper to stop", "Nausea, insomnia, sweating, raised BP, **hyponatraemia**; **avoid CrCl under 30, liver disease**, with MAOIs"],
        ["**Amitriptyline** (first line)", "10 mg orally at night; increase by 10 mg weekly to 25-75 mg", "Trial 6-8 weeks", "Dry mouth, constipation, urinary retention, sedation, **QT and arrhythmia**; avoid in elderly, glaucoma, recent MI; lethal in overdose"],
        ["**Nortriptyline** (first line, elderly)", "10 mg at night up to 75 mg", "As amitriptyline", "Fewer anticholinergic effects; still check ECG"],
        ["**Venlafaxine** (first line)", "37.5 mg daily up to 150-225 mg/day (extended release)", "Increase weekly", "Raised BP, nausea, discontinuation syndrome"],
        ["**Lidocaine 5% plaster** (second line)", "Up to 3 plasters on painful area, 12 h on, 12 h off", "Assess at 2-4 weeks", "Local erythema only; ideal for elderly and focal PHN"],
        ["**Capsaicin 8% patch** (second line)", "Single application in clinic: 30 min feet, 60 min elsewhere", "Repeat every 3 months", "Application-site burning, transient BP rise; pre-treat with local anaesthetic"],
        ["**Tramadol** (third line, rescue)", "50-100 mg orally 6-8 hourly (max 400 mg/day)", "Short courses only", "**Serotonin syndrome** with SNRIs/TCAs, seizures, dependence, constipation"],
        ["**Carbamazepine** (trigeminal neuralgia)", "100 mg twice daily; up to 1200 mg/day", "Titrate by 100-200 mg every few days", "Hyponatraemia, rash, **SJS (HLA-B*1502)**, enzyme induction, marrow suppression"],
      ],
    },
    {
      heading: "Treatment ladder by NeuPSIG 2025",
      columns: ["Line", "Options", "Strength", "Comment"],
      rows: [
        ["First", "TCAs, SNRIs (duloxetine, venlafaxine), gabapentinoids", "Strong for", "Choose by comorbidity; combine if partial response"],
        ["Second", "Lidocaine 5% plaster, capsaicin 8% patch", "Weak for", "Peripheral localised pain; first choice in frail elderly"],
        ["Third", "Botulinum toxin A (peripheral), tramadol, strong opioids", "Weak for", "Specialist; opioids for short periods with monitoring"],
        ["Refractory", "Spinal cord stimulation, nerve blocks, ketamine", "Specialist", "Pain clinic; SCS 10 kHz for PDPN"],
        ["Not recommended", "Cannabinoids, levetiracetam, mexiletine, NMDA antagonists orally", "Against or inconclusive", "Lack of efficacy or safety concerns"],
      ],
    },
    {
      heading: "Screening tools and grading",
      columns: ["Tool", "Content", "Positive cut-off", "Use"],
      rows: [
        ["**DN4**", "7 symptom items + 3 examination items", "4 or more of 10", "Quick OPD screen; best validated"],
        ["**LANSS**", "5 symptom + 2 examination items", "12 or more of 24", "Screen with bedside allodynia and pinprick"],
        ["**painDETECT**", "Patient self-report, 9 items", "19 or more likely; 13-18 unclear", "Questionnaire for back and leg pain"],
        ["**NeuPSIG grading**", "History, signs, confirmatory test", "Possible, probable, definite", "Diagnostic certainty for research and referral"],
        ["**10 g monofilament + 128 Hz fork**", "Large-fibre function at feet", "Loss at any site = at-risk foot", "Annual diabetic foot screen"],
      ],
    },
    {
      heading: "Common neuropathic pain syndromes compared",
      columns: ["Syndrome", "Distribution", "Discriminating feature", "First choice"],
      rows: [
        ["**Painful diabetic neuropathy**", "Symmetrical, distal, feet first", "Night burning, glove-and-stocking loss", "Gabapentinoid, duloxetine or TCA"],
        ["**Post-herpetic neuralgia**", "Single dermatome of old rash", "Scarring, allodynia, over 3 months after zoster", "Lidocaine plaster (elderly) or gabapentinoid/TCA"],
        ["**Radicular pain**", "One root, below knee or elbow", "Positive SLR or Spurling, dermatomal loss", "NSAID + physiotherapy; gabapentinoids not effective in acute sciatica"],
        ["**Trigeminal neuralgia**", "V2/V3 face", "Seconds-long electric shocks, trigger zones", "Carbamazepine"],
        ["**Central post-stroke pain**", "Hemibody contralateral to lesion", "Thalamic or lateral medullary stroke, hyperpathia", "Amitriptyline or pregabalin"],
        ["**HIV / leprosy neuropathy**", "Distal or mononeuritis multiplex", "Thickened nerves, anaesthetic patches", "Treat cause; first-line agents"],
      ],
    },
    {
      heading: "Choosing the first drug by comorbidity",
      columns: ["Patient", "Prefer", "Avoid", "Reason"],
      rows: [
        ["Depression or anxiety", "Duloxetine", "Amitriptyline in suicidal patients", "Treats mood; TCAs lethal in overdose"],
        ["Insomnia", "Amitriptyline (young) or pregabalin at night", "Duloxetine late in the day", "Sedation helps sleep"],
        ["Elderly, falls", "Topical lidocaine, low-dose gabapentinoid, nortriptyline", "Amitriptyline", "Anticholinergic burden, orthostasis"],
        ["CKD", "Duloxetine if CrCl 30 or more; dose-reduced gabapentinoid", "Full-dose gabapentinoid, duloxetine if CrCl under 30", "Renal clearance"],
        ["Cardiac disease", "Gabapentinoid", "TCAs", "Arrhythmia, QTc"],
        ["Obesity, heart failure", "Duloxetine", "Pregabalin", "Weight gain, oedema"],
      ],
    },
  ],
  redFlags: [
    "Rapidly progressive weakness or areflexia with pain - suspect Guillain-Barre syndrome or vasculitic neuropathy.",
    "Saddle anaesthesia, urinary retention or bilateral sciatica - cauda equina syndrome.",
    "Radicular pain with fever, IV drug use, TB history or weight loss - epidural abscess, Pott spine or malignancy.",
    "Asymmetric, multifocal painful neuropathy (mononeuritis multiplex) - vasculitis.",
    "Herpes zoster involving the eye (Hutchinson sign) or disseminated zoster in the immunocompromised.",
    "Suicidal ideation in chronic pain, especially with access to TCAs.",
    "TCA overdose: QRS over 100 ms, seizures or arrhythmia.",
  ],
  pearls: [
    "**Neuropathic pain = positive symptoms + negative signs in the same anatomical territory.**",
    "**DN4 of 4 or more** suggests neuropathic pain; it screens, the examination confirms.",
    "First line: **'GAS'** - **G**abapentinoids, **A**ntidepressants tricyclic, **S**NRIs.",
    "Pregabalin binds **alpha-2-delta**, not GABA receptors.",
    "Gabapentin works at **1800-3600 mg/day**, not 300 mg.",
    "**Trigeminal neuralgia = carbamazepine**; everything else starts with a gabapentinoid, SNRI or TCA.",
    "Elderly with focal PHN: **lidocaine 5% plaster** first.",
    "Partial response? **Add, don't switch** (OPTION-DM 2022).",
    "Best PHN prevention is **recombinant zoster vaccine** at 50 or older.",
  ],
  mcqs: [
    {
      id: "neurology-neuropathic-pain-q1",
      stem: "A 58-year-old man with type 2 diabetes for 12 years has burning pain in both feet that keeps him awake. eGFR is 85 mL/min. He has no cardiac disease. Pregabalin 150 mg twice daily for 6 weeks reduced his pain score from 8 to 6. What is the best next step?",
      options: [
        "Stop pregabalin and start tramadol",
        "Add duloxetine 30 mg daily, increasing to 60 mg",
        "Switch to carbamazepine",
        "Add oral prednisolone",
      ],
      answer: 1,
      explanation:
        "A 25% fall is a partial response. OPTION-DM showed that adding a second first-line drug of another class, such as duloxetine to pregabalin, gives further relief. Tramadol is now third line in NeuPSIG 2025. Carbamazepine is for trigeminal neuralgia, and steroids have no role in painful diabetic neuropathy.",
      difficulty: "moderate",
    },
    {
      id: "neurology-neuropathic-pain-q2",
      stem: "Gabapentin and pregabalin relieve neuropathic pain mainly by:",
      options: [
        "Agonism at GABA-A receptors",
        "Blocking NMDA receptors",
        "Binding the alpha-2-delta subunit of voltage-gated calcium channels",
        "Inhibiting reuptake of noradrenaline",
      ],
      answer: 2,
      explanation:
        "Gabapentinoids bind the alpha-2-delta-1 subunit of presynaptic voltage-gated calcium channels and reduce release of glutamate and substance P. Despite the name they do not act on GABA receptors. NMDA block is how ketamine works, and noradrenaline reuptake inhibition is how SNRIs and TCAs work.",
      difficulty: "easy",
    },
    {
      id: "neurology-neuropathic-pain-q3",
      stem: "A 78-year-old woman has burning, touch-sensitive pain over the left T6 dermatome 5 months after shingles. She has had two falls this year and takes five medicines. What is the most appropriate first treatment?",
      options: [
        "Amitriptyline 25 mg at night",
        "Oral morphine",
        "Valaciclovir 1 g three times daily",
        "Lidocaine 5% plaster over the painful area",
      ],
      answer: 3,
      explanation:
        "In a frail, falls-prone elderly patient with focal post-herpetic neuralgia, a topical lidocaine 5% plaster gives relief with almost no systemic effects. Amitriptyline is on the Beers avoid list because of anticholinergic falls and confusion. Antivirals help only in the acute rash phase, and opioids are third line.",
      difficulty: "moderate",
    },
    {
      id: "neurology-neuropathic-pain-q4",
      stem: "Post-herpetic neuralgia is defined as pain persisting after the onset of the herpes zoster rash for at least:",
      options: [
        "90 days",
        "2 weeks",
        "30 days",
        "1 year",
      ],
      answer: 0,
      explanation:
        "The accepted definition of post-herpetic neuralgia is pain persisting 3 months, that is 90 days, or more after rash onset. Pain within the first 30 days is acute herpetic neuralgia and pain from 30 to 90 days is subacute; two weeks and one year are not used as cut-offs.",
      difficulty: "easy",
    },
    {
      id: "neurology-neuropathic-pain-q5",
      stem: "Which first-line neuropathic pain drug should be avoided in a patient with creatinine clearance of 25 mL/min?",
      options: [
        "Pregabalin at a reduced dose",
        "Gabapentin at a reduced dose",
        "Duloxetine",
        "Lidocaine 5% plaster",
      ],
      answer: 2,
      explanation:
        "Duloxetine should be avoided when creatinine clearance is under 30 mL/min because its levels rise sharply. Pregabalin and gabapentin can still be used at reduced, renally adjusted doses, and topical lidocaine has negligible systemic absorption, so it is safe in CKD.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "neurology-neuropathic-pain-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "Define neuropathic pain. Discuss the pathophysiology, clinical assessment and stepwise management of painful diabetic peripheral neuropathy.",
      openingLines: [
        "Neuropathic pain is pain caused by a lesion or disease of the somatosensory nervous system (IASP 2011); painful diabetic peripheral neuropathy affects about one in five people with diabetes.",
        "With about 101 million Indians living with diabetes (ICMR-INDIAB 2023), it is the commonest neuropathic pain in family practice and is treated with first-line gabapentinoids, SNRIs or TCAs.",
      ],
      answer: [
        {
          heading: "Pathophysiology",
          points: [
            "Ectopic firing from sodium channel (Nav1.7, Nav1.8) up-regulation in injured axons.",
            "Peripheral sensitisation (TRPV1) and central sensitisation (NMDA wind-up), causing allodynia.",
            "Alpha-2-delta calcium channel up-regulation (gabapentinoid target).",
            "Loss of descending noradrenergic and serotonergic inhibition (SNRI/TCA target).",
          ],
        },
        {
          heading: "Clinical assessment",
          points: [
            "Symmetrical distal burning, night pain, intolerance of bedsheets.",
            "DN4 of 4 or more; pain score and sleep and function scores.",
            "Examination: pinprick, temperature, vibration (128 Hz), 10 g monofilament, ankle jerks, foot inspection.",
            "Exclude B12 deficiency, hypothyroidism, alcohol, CKD, leprosy, PAD.",
          ],
        },
        {
          heading: "Investigations",
          points: [
            "HbA1c, B12, TSH, creatinine/eGFR, LFT; ECG before TCA if over 40.",
            "NCS if atypical (asymmetric, motor, rapid); skin biopsy for small-fibre neuropathy.",
          ],
        },
        {
          heading: "Non-drug management",
          points: [
            "Glycaemic, BP and lipid control; stop smoking and alcohol.",
            "Foot care education, footwear, sleep hygiene, CBT, graded exercise.",
          ],
        },
        {
          heading: "Drug ladder",
          points: [
            "First line: pregabalin 75-300 mg twice daily, gabapentin 1800-3600 mg/day, duloxetine 60 mg daily or amitriptyline 10-75 mg at night.",
            "Partial response: combine two first-line classes (OPTION-DM 2022).",
            "Second line: capsaicin 8% patch or lidocaine 5% plaster for localised pain.",
            "Third line: tramadol, strong opioids, botulinum toxin A (NeuPSIG 2025).",
            "Refractory: pain clinic, 10 kHz spinal cord stimulation.",
          ],
        },
        {
          heading: "Follow-up",
          points: [
            "Review every 2-4 weeks during titration; goal 30-50% pain reduction.",
            "Monitor renal function, sodium, BP, weight, mood; annual foot screen under NP-NCD.",
          ],
        },
      ],
      mustDraw: [
        "Neuropathic pain treatment ladder (first, second, third line, refractory)",
        "Diagram of the dorsal horn showing alpha-2-delta, NMDA and descending inhibition targets",
      ],
      markSplit: [
        { part: "Definition and epidemiology", marks: 1 },
        { part: "Pathophysiology", marks: 2 },
        { part: "Clinical assessment and investigations", marks: 2 },
        { part: "Stepwise management with doses", marks: 4 },
        { part: "Follow-up and prevention", marks: 1 },
      ],
      keywords: ["IASP", "DN4", "pregabalin", "duloxetine", "amitriptyline", "OPTION-DM", "NeuPSIG 2025", "capsaicin 8%"],
    },
    {
      id: "neurology-neuropathic-pain-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on post-herpetic neuralgia: risk factors, treatment and prevention.",
      openingLines: [
        "Post-herpetic neuralgia is neuropathic pain persisting 3 months or more after the rash of herpes zoster, in the distribution of the affected dermatome.",
        "It complicates 10-20% of zoster, mainly in people over 50, and is best prevented by recombinant zoster vaccination.",
      ],
      answer: [
        {
          heading: "Risk factors",
          points: [
            "Age over 50, severe acute pain, prodrome, extensive rash, ophthalmic zoster, immunosuppression.",
          ],
        },
        {
          heading: "Clinical features",
          points: [
            "Burning, lancinating pain with allodynia and itch over a scarred dermatome (thoracic, then V1).",
          ],
        },
        {
          heading: "Treatment",
          points: [
            "Lidocaine 5% plaster 12 h on, 12 h off - first choice in the elderly.",
            "Gabapentin up to 1800-3600 mg/day or pregabalin 150-600 mg/day; amitriptyline or nortriptyline 10-75 mg at night.",
            "Capsaicin 8% patch every 3 months; opioids third line.",
          ],
        },
        {
          heading: "Prevention",
          points: [
            "Antivirals within 72 h for acute zoster (valaciclovir 1 g three times daily for 7 days) shorten acute pain.",
            "Recombinant zoster vaccine, 2 doses 2-6 months apart, at 50 or older, about 90% effective.",
          ],
        },
      ],
      mustDraw: ["Dermatomal map showing a thoracic zoster band"],
      markSplit: [
        { part: "Definition and risk factors", marks: 1 },
        { part: "Clinical features", marks: 1 },
        { part: "Treatment", marks: 2 },
        { part: "Prevention", marks: 1 },
      ],
      keywords: ["PHN", "RZV", "lidocaine plaster", "gabapentin", "valaciclovir"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 - Pain: pathophysiology and management; Peripheral neuropathy",
    "Soliman N, et al. Pharmacotherapy and non-invasive neuromodulation for neuropathic pain: NeuPSIG systematic review, meta-analysis and updated recommendations. Lancet Neurology 2025",
    "Finnerup NB, et al. Pharmacotherapy for neuropathic pain in adults (NeuPSIG). Lancet Neurology 2015",
    "American Diabetes Association. Standards of Care in Diabetes - 2025, Section 12: Retinopathy, Neuropathy and Foot Care",
    "NICE CG173. Neuropathic pain in adults: pharmacological management in non-specialist settings, updated 2020",
    "Tesfaye S, et al. OPTION-DM trial. Lancet 2022",
    "ICMR-INDIAB national diabetes survey, Lancet Diabetes Endocrinology 2023",
    "ACIP recommendations for recombinant zoster vaccine in immunocompromised adults, MMWR 2022",
  ],
});

export default topics;
