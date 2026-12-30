import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"eye-ent-facial-nerve-palsy-ent": {
    checked: "2026-12",
    updated: [
      "AAO-HNS 2013 Bell's palsy guideline: no newer edition found in the December 2026 search",
      "Ramsay Hunt: no dedicated guideline found; antiviral plus steroid rests on observational evidence",
      "2023 case series: cholesteatoma removed within one month of palsy gave good recovery in 78.5%",
    ],
    master: {
      heading: "ENT facial palsy in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**LMN palsy of VII** with a cause in ear, temporal bone or parotid; forehead involved"],
        ["Causes", "Ramsay Hunt, otitis media, cholesteatoma, malignant otitis externa, fracture, surgery, tumour"],
        ["Anatomy", "Labyrinthine segment narrowest (0.7 mm); tympanic segment often dehiscent"],
        ["Grading", "**House-Brackmann I-VI**; grade III closes the eye, grade IV does not"],
        ["Must examine", "Concha, canal, drum, palate, mastoid, parotid, hearing, cornea"],
        ["Tests", "Audiogram; HRCT for trauma and cholesteatoma; contrast MRI for slow palsy"],
        ["ENoG", "Complete palsy, **day 3 to about week 3; over 90% loss is poor**"],
        ["Ramsay Hunt", "**Valaciclovir 1 g three times daily for 7 days** plus prednisolone 1 mg/kg/day"],
        ["Ear disease", "AOM: IV ceftriaxone and myringotomy. Cholesteatoma: urgent surgery"],
        ["Trauma", "Delayed or incomplete: observe. Immediate complete: consider exploration"],
        ["Eye", "Drops 1-2-hourly, ointment and tape at night"],
        ["Refer", "Same day for ear signs, trauma or red eye; specialist at 3 months if incomplete"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Sorting a new facial palsy",
        steps: [
          { label: "Is the forehead weak?", detail: "Spared: stroke pathway", tone: "decision" },
          { label: "Look in the ear, concha and palate", detail: "Vesicles: Ramsay Hunt. Discharge or attic crust: same-day ENT", tone: "decision" },
          { label: "Ask about trauma, diabetes, lump, speed", detail: "Beyond 3 weeks or twitching: contrast MRI", tone: "warn" },
          { label: "Test hearing and grade the palsy", detail: "Tuning forks, audiogram, House-Brackmann" },
          { label: "All normal and peak within 72 hours", detail: "Bell's palsy: prednisolone and eye care", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Treatment by cause",
        root: "ENT facial palsy (eye care for all)",
        arms: [
          { label: "Ramsay Hunt", tone: "warn", steps: ["Valaciclovir 1 g three times daily, 7 days", "Prednisolone 1 mg/kg/day, taper", "Audiogram"] },
          { label: "Acute otitis media", steps: ["Ceftriaxone 1-2 g IV daily", "Myringotomy with or without tube"] },
          { label: "Cholesteatoma", tone: "warn", steps: ["HRCT temporal bone", "Urgent mastoid surgery"] },
          { label: "Malignant otitis externa", steps: ["Ciprofloxacin at least 6 weeks", "Strict glucose control"] },
        ],
      },
      {
        kind: "flow",
        heading: "Facial palsy after head injury",
        steps: [
          { label: "ABCDE, cervical spine, then face", detail: "Do not syringe or pack the ear" },
          { label: "Immediate or delayed onset?", detail: "Ask if the face moved at the scene", tone: "decision" },
          { label: "Delayed or incomplete", detail: "Eye care, observe, short steroid course if safe", tone: "good" },
          { label: "Immediate and complete", detail: "HRCT, then ENoG from day 3", tone: "warn" },
          { label: "Displaced fracture or over 90% loss", detail: "Discuss exploration; timing is disputed", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "Ramsay Hunt or Bell's palsy",
        columns: ["Feature", "Ramsay Hunt", "Bell's palsy"],
        rows: [
          ["Pain", "Severe, deep", "Mild, behind the ear"],
          ["Rash", "Vesicles on ear or palate", "None"],
          ["Hearing and balance", "Often affected", "Normal"],
          ["Antiviral", "Always, zoster dose", "Optional add-on"],
          ["Recovery", "Less complete", "Most recover fully"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An **LMN palsy** weakens the whole half of the face, including the forehead.",
            "**Bell's palsy** is a diagnosis of exclusion after examining the ear.",
            "**Ramsay Hunt** is the second commonest non-traumatic cause.",
            "Chronic otitis media causes palsy in about **1-3%**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Infection: zoster, otitis media, **cholesteatoma**, malignant otitis externa, tuberculosis.",
            "Trauma: temporal bone fracture, facial cuts, mastoid or parotid surgery.",
            "Tumour: parotid cancer or facial schwannoma; the palsy is **slow**.",
            "Bilateral: Guillain-Barre syndrome, sarcoidosis, leprosy, leukaemia.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The **labyrinthine segment** is the narrowest, so swelling strangles the nerve there.",
            "The tympanic segment is often bare of bone, so middle ear pus reaches it.",
            "Zoster kills axons in the **geniculate ganglion** and spreads to nerve VIII.",
            "Cholesteatoma erodes the bony canal.",
            "Immediate traumatic palsy suggests a cut nerve; delayed palsy suggests swelling.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**House-Brackmann I to VI**; the eye fails to close from grade IV.",
            "Longitudinal fractures are commoner (80%); palsy occurs in about 20%.",
            "Transverse fractures are fewer (20%); palsy occurs in about **50%**.",
            "Otic capsule violating fractures carry the worst risk.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Forehead first, then eye closure and grade.",
            "Look for **vesicles** in the concha, canal and palate.",
            "Look for an attic crust, red drum, granulations or blood behind the drum.",
            "Feel the **parotid** and mastoid; look for Battle sign.",
            "Do tuning forks and stain the cornea.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Audiogram** in every ENT facial palsy.",
            "**HRCT temporal bone** for trauma and cholesteatoma.",
            "**Contrast MRI** for slow, recurrent or unrecovered palsy.",
            "**ENoG** from day 3 to about week 3; over 90% loss is a poor sign.",
            "EMG is useful after 2-3 weeks.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Ramsay Hunt: **valaciclovir 1 g three times daily** or acyclovir 800 mg five times daily, 7 days.",
            "Add **prednisolone 1 mg/kg/day** for 5 days, then taper.",
            "Start within **72 hours** if possible, but treat later if recent.",
            "Eye: lubricant drops 1-2-hourly, ointment and tape at night.",
            "Never give steroid alone when the ear is diseased.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Acute otitis media: **ceftriaxone IV and myringotomy**.",
            "Cholesteatoma: **urgent mastoid surgery**.",
            "Malignant otitis externa: ciprofloxacin for at least 6 weeks and glucose control.",
            "Fracture: never syringe or pack the ear.",
            "Immediate complete palsy: HRCT, ENoG and a surgical opinion.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Children: look for otitis media; check blood pressure and blood count.",
            "CKD: reduce valaciclovir; confusion suggests toxicity.",
            "Diabetes: monitor glucose on steroid.",
            "Leprosy: multidrug therapy plus steroid for the reaction.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Same-day ENT for discharge, vesicles, trauma or night pain in a diabetic.",
            "Same-day eye referral for a **red or painful eye**.",
            "Review at 1 week, 3-4 weeks and 3 months.",
            "Incomplete recovery at **3 months** needs a specialist.",
            "Late problems: synkinesis (botulinum toxin), crocodile tears, lagophthalmos (lid weight).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Valaciclovir", "1 g orally three times daily", "7 days", "Reduce in CKD; confusion"],
            ["Acyclovir", "800 mg orally 5 times daily", "7 days", "Hydrate; crystal nephropathy"],
            ["Prednisolone", "1 mg/kg/day orally, maximum 60 mg", "5 days, then taper", "Glucose, gastric upset, infection"],
            ["Ceftriaxone", "1-2 g IV daily", "Until better, then oral", "Allergy, biliary sludge"],
            ["Ciprofloxacin", "750 mg orally twice daily after IV", "At least 6 weeks", "Tendon rupture, QT, low glucose"],
          ],
        },
        {
          heading: "Clue to cause",
          columns: ["Clue", "Think of", "Do"],
          rows: [
            ["Vesicles, vertigo, deafness", "Ramsay Hunt", "Antiviral plus steroid today"],
            ["Foul discharge, attic crust", "Cholesteatoma", "HRCT and surgery"],
            ["Fever, bulging drum", "Acute otitis media", "IV antibiotic, myringotomy"],
            ["Diabetic, night pain", "Malignant otitis externa", "Admit, ciprofloxacin, imaging"],
            ["Battle sign", "Temporal bone fracture", "HRCT"],
            ["Slow, twitching, lump", "Tumour", "Contrast MRI"],
          ],
        },
        {
          heading: "House-Brackmann in short",
          columns: ["Grade", "Severity", "Eye closure"],
          rows: [
            ["I", "Normal", "Normal"],
            ["II", "Mild", "Complete, easy"],
            ["III", "Moderate", "Complete with effort"],
            ["IV", "Moderately severe", "Incomplete"],
            ["V", "Severe", "Incomplete, barely moves"],
            ["VI", "Total", "None"],
          ],
        },
      ],
      remember: [
        "Ear, palate, parotid, hearing: check all four before saying Bell's.",
        "Zoster dose is 800 mg of acyclovir, not 400 mg.",
        "Longitudinal is common; transverse is cruel.",
        "Immediate means cut; delayed means swollen.",
        "The face can wait; the cornea cannot.",
        "Slow palsy is tumour until proved otherwise.",
      ],
    },
  },
"eye-ent-deep-neck-infections": {
    checked: "2026-12",
    updated: [
      "ICMR STW Neck Space Infection: crystalline penicillin, aminoglycoside and metronidazole or clindamycin; drain if no response in 48-72 hours",
      "ICMR 2019 antimicrobial guideline: clindamycin or amoxicillin-clavulanate, with piperacillin-tazobactam as an alternative",
      "No single international adult guideline from 2023-2026 found in the December 2026 search",
    ],
    master: {
      heading: "Deep neck infection in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Infection in fascial spaces of the neck; **Ludwig's** is bilateral submandibular, sublingual and submental cellulitis"],
        ["Source", "**Lower second and third molars**, tonsil, nodes, salivary gland, foreign body"],
        ["Organisms", "Streptococci, Staphylococcus aureus, anaerobes; **Klebsiella in diabetics**"],
        ["Anatomy", "Molar roots below the mylohyoid; danger space reaches the diaphragm"],
        ["Ludwig's signs", "Woody neck, raised tongue, drooling, trismus, **no fluctuation**"],
        ["Red flags", "Stridor, cannot lie flat, crepitus, chest pain, torticollis"],
        ["Imaging", "**Contrast CT neck and chest, only if stable**"],
        ["X-ray limits", "C2 over 7 mm; C6 over 14 mm child, over 22 mm adult"],
        ["Airway", "Awake fibreoptic intubation or awake tracheostomy; never blind nasal"],
        ["Antibiotics", "Amoxicillin-clavulanate 1.2 g IV 8-hourly, or ICMR STW triple regimen"],
        ["Drain when", "Abscess, **no response in 48-72 hours**, spread to airway or mediastinum"],
        ["Complications", "Asphyxia, mediastinitis, Lemierre syndrome, carotid erosion"],
        ["Prevention", "Dental care, diabetes control, tobacco cessation"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected deep neck infection: first hour",
        steps: [
          { label: "Look: posture, drool, stridor, tongue", detail: "Do not lay flat, sedate or probe", tone: "warn" },
          { label: "Is the airway threatened?", detail: "Yes: anaesthetist and ENT now", tone: "decision" },
          { label: "Sit up, oxygen, IV access, bloods, glucose" },
          { label: "First IV antibiotic dose", detail: "Amoxicillin-clavulanate 1.2 g, or ceftriaxone 2 g with metronidazole 500 mg" },
          { label: "Stable: contrast CT neck and chest", detail: "Unstable: theatre first", tone: "decision" },
          { label: "Drain pus and remove the source", detail: "Tooth out, cultures sent", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Airway ladder in Ludwig's angina",
        steps: [
          { label: "Close watch in HDU", detail: "Only if no stridor or drooling; repeat scope" },
          { label: "Buy time", detail: "Nebulised adrenaline 5 mL of 1 mg/mL; dexamethasone 10 mg IV" },
          { label: "Awake fibreoptic intubation", detail: "Sitting, neck prepared", tone: "good" },
          { label: "Awake tracheostomy", detail: "Severe swelling or no scope" },
          { label: "Emergency cricothyroidotomy", detail: "Cannot intubate, cannot oxygenate", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Which space is it?",
        columns: ["Feature", "Ludwig's", "Parapharyngeal", "Retropharyngeal"],
        rows: [
          ["Age", "Adult", "Any", "Child under 5"],
          ["Key sign", "Raised tongue", "Tonsil pushed in", "Posterior wall bulge"],
          ["Trismus", "Some", "Severe", "Little"],
          ["Main danger", "Airway", "Carotid sheath", "Airway, mediastinum"],
          ["Drain through", "Neck, below chin", "Neck", "Mouth"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Pus or cellulitis spreads along the **fascial spaces** of the neck.",
            "**Ludwig's angina** is bilateral cellulitis of the submandibular, sublingual and submental spaces.",
            "In Delhi, the **submandibular space** was the commonest site (37.5%).",
            "Death comes from **airway obstruction** first.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Main source: **lower second and third molars**.",
            "Others: tonsil, salivary gland, nodes, fish bone, mastoid.",
            "Mixed streptococci, staphylococci and **anaerobes**.",
            "**Diabetes** brings Klebsiella and worse disease.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Molar roots lie **below the mylohyoid line**, so pus enters below the muscle.",
            "Tight fascia pushes the **tongue up and back**.",
            "The parapharyngeal space holds the **carotid sheath**.",
            "The **danger space** runs to the diaphragm, causing mediastinitis.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Toothache, fever, painful swallowing, then drooling and muffled voice.",
            "**Woody** swelling on both sides; no fluctuation.",
            "Parapharyngeal: severe **trismus**, tonsil pushed inwards.",
            "Retropharyngeal: drooling child with a stiff, tilted neck.",
            "Normal SpO2 does **not** mean a safe airway.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Ludwig's angina is a **clinical** diagnosis.",
            "Bloods, glucose, lactate and blood cultures.",
            "**Contrast CT** from skull base to mediastinum if stable.",
            "Lateral X-ray: over **7 mm at C2** is abnormal.",
            "At C6: over 14 mm in a child or 22 mm in an adult.",
            "Send pus for culture, and CBNAAT if slow or midline.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Sit up, oxygen, nil by mouth, no sedation.",
            "**Amoxicillin-clavulanate 1.2 g IV 8-hourly**, or ceftriaxone with metronidazole.",
            "ICMR workflow: **crystalline penicillin, aminoglycoside and metronidazole or clindamycin**.",
            "Severe or diabetic: **piperacillin-tazobactam 4.5 g IV** 6-8-hourly.",
            "Refer every case; send with airway equipment.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Awake fibreoptic intubation** with the neck prepared; otherwise awake tracheostomy.",
            "Never attempt **blind nasal intubation**.",
            "Drain for abscess, no response in **48-72 hours**, or spread.",
            "Remove the infected tooth.",
            "Parapharyngeal pus: drain through the **neck**.",
            "Total antibiotics: 2-3 weeks.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Children: calm on the lap; small collections may settle on antibiotics.",
            "Pregnancy: early airway control; avoid aminoglycosides.",
            "CKD: avoid gentamicin.",
            "Adult midline abscess: think **tuberculous spine**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Mediastinitis**: chest or back pain and sepsis.",
            "**Lemierre syndrome**: jugular clot, lung emboli, Fusobacterium.",
            "Carotid erosion: small warning bleeds.",
            "Crepitus or dusky skin: **necrotising infection**.",
            "Mortality is about 10% or less treated, up to 50% untreated.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Hourly airway checks at first.",
            "Repeat CT if no better at **48 hours**.",
            "Review at 1 and 4 weeks; finish dental care.",
            "Screen for diabetes and stop tobacco.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amoxicillin-clavulanate", "1.2 g IV 8-hourly", "Then oral; total 2-3 weeks", "Allergy, diarrhoea, jaundice"],
            ["Ceftriaxone + metronidazole", "2 g IV daily + 500 mg IV 8-hourly", "Until oral switch", "Allergy; no alcohol"],
            ["Crystalline penicillin", "20-40 lakh units IV 4-6-hourly", "With gentamicin and metronidazole", "Anaphylaxis"],
            ["Gentamicin", "5 mg/kg IV once daily", "Short course", "Kidney and ear damage"],
            ["Piperacillin-tazobactam", "4.5 g IV 6-8-hourly", "Severe or diabetic", "Adjust in CKD"],
            ["Clindamycin", "600-900 mg IV 8-hourly", "Penicillin allergy, necrotising infection", "C. difficile colitis"],
          ],
        },
        {
          heading: "Ludwig's angina or a mimic",
          columns: ["Condition", "Deciding feature"],
          rows: [
            ["Ludwig's angina", "Woody, bilateral, raised tongue, dental source"],
            ["Angioedema", "Soft, painless, no fever, ACE inhibitor"],
            ["Sialadenitis", "One side, worse at meals, pus at duct"],
            ["Epiglottitis", "Tripod posture, near-normal throat"],
            ["Diphtheria", "Grey adherent membrane"],
          ],
        },
        {
          heading: "Retropharyngeal abscess: acute or chronic",
          columns: ["Feature", "Acute", "Chronic"],
          rows: [
            ["Age", "Under 5 years", "Adult"],
            ["Cause", "Node after a cold", "Tuberculous spine"],
            ["Bulge", "One side", "Midline"],
            ["Drainage", "Through the mouth", "Through the neck"],
            ["Drugs", "IV antibiotics", "TB treatment"],
          ],
        },
      ],
      remember: [
        "Airway, antibiotics, drain, tooth, sugar.",
        "Ludwig's: bilateral, brawny, board-like, and barely any pus.",
        "Below mylohyoid: second and third molars.",
        "One side is a node; midline is the spine.",
        "Restlessness is hypoxia, not anxiety.",
        "Danger space goes down to the diaphragm.",
        "Sore throat plus jugular pain plus lung nodules: Lemierre.",
      ],
    },
  },
"eye-ent-temporomandibular-disorders": {
    checked: "2026-12",
    updated: [
      "BMJ 2023: strong support for CBT, supervised exercise, mobilisation and usual care in chronic TMD pain",
      "BMJ 2023: strong advice against irreversible splints, discectomy and NSAID with opioid",
      "RCS England FDS 2024 (version 1.1, August 2025): supported self-management first, early referral of red flags",
      "INfORM/IADR 2025: biopsychosocial cause; diagnosis by validated history and examination",
    ],
    master: {
      heading: "TMJ disorders in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Pain or dysfunction of the **jaw joint and chewing muscles**; chronic from 3 months"],
        ["How common", "About **34%** worldwide in a 2024 meta-analysis, including mild signs"],
        ["Risks", "Bruxism, gum, areca, trauma, stress, poor sleep, arthritis"],
        ["Types", "Muscle pain, disc displacement, degenerative disease, dislocation, ankylosis"],
        ["Symptoms", "Pain in front of the ear on chewing, clicking, locking, ear pain with normal ear"],
        ["Mouth opening", "**Normal 35-55 mm; below 35 mm is restricted**"],
        ["Closed lock", "Click disappears, sudden limited opening, chin moves to painful side"],
        ["Do not miss", "Giant cell arteritis, angina, cancer, tetanus, submucous fibrosis"],
        ["Tests", "None if typical; OPG teeth, MRI disc, CT bone, ESR over 50"],
        ["First line", "Education, soft food, heat, exercises, **ibuprofen 400 mg three times daily 7-14 days**"],
        ["Chronic", "**CBT, supervised exercise, manual therapy**"],
        ["Avoid", "Irreversible splints, discectomy, opioids, tooth grinding"],
        ["Dislocation", "Padded thumbs: **down, back, up**"],
        ["Refer", "Red flags now; locking or no gain by 6-12 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Pain in front of the ear",
        steps: [
          { label: "Any red flag?", detail: "Over 50 with claudication, exertional pain, fever, numbness, node", tone: "warn" },
          { label: "Examine ear, teeth, mouth and parotid", detail: "Treat the cause found", tone: "decision" },
          { label: "Does jaw use bring on the usual pain?", detail: "Feel joint, masseter and temporalis", tone: "decision" },
          { label: "Measure opening", detail: "Below 35 mm: closed lock, fibrosis, infection or cancer" },
          { label: "Clinical TMD: no scan needed", detail: "Start self-care, review 2-6 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          { label: "Educate and self-care", detail: "Soft food, heat, no gum or areca, lips together and teeth apart" },
          { label: "Jaw exercises and short NSAID course", detail: "Ibuprofen 400 mg three times daily, 7-14 days" },
          { label: "CBT and supervised physiotherapy", detail: "Mobilisation, trigger point therapy, posture", tone: "good" },
          { label: "Specialist review at 6-12 weeks", detail: "Removable splint only in selected bruxism" },
          { label: "Surgery only for structural disease", detail: "Ankylosis, tumour, end-stage joint", tone: "warn" },
        ],
      },
      {
        kind: "flow",
        heading: "Reducing a TMJ dislocation",
        steps: [
          { label: "Trauma?", detail: "X-ray first for condylar fracture", tone: "decision" },
          { label: "Sit low, support head, give analgesia", detail: "Monitored light sedation if needed" },
          { label: "Padded thumbs on lower molars", detail: "Protect your thumbs", tone: "warn" },
          { label: "Press down, then back, then chin up", detail: "One side at a time if needed" },
          { label: "Soft food 1-2 weeks, support yawns", detail: "Refer if it fails or recurs", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "With or without reduction",
        columns: ["Feature", "With reduction", "Without reduction"],
        rows: [
          ["Click", "Present", "Lost"],
          ["Opening", "Normal", "Below 35 mm"],
          ["Chin path", "Deviates, then corrects", "Deflects to painful side"],
          ["Action", "Reassure", "Physiotherapy, refer early"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**TMD** is a group of disorders of the jaw joint and chewing muscles.",
            "Chronic means pain for **3 months or more**.",
            "It affects mostly women aged 20-40 years who seek care.",
            "It is a common cause of **ear pain with a normal ear**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "The cause is **biopsychosocial**, not one dental fault.",
            "Clenching, **bruxism**, gum and areca chewing.",
            "Trauma, long dental work, arthritis.",
            "Stress, depression and poor sleep predict chronic pain.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The condyle rotates first, then slides forward.",
            "A disc that slips and jumps back gives a **click**.",
            "A disc stuck in front gives a **closed lock**.",
            "The **auriculotemporal nerve** explains referred ear pain.",
            "Central sensitisation keeps muscle pain going.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Dull ache in front of the ear, worse on **chewing**.",
            "Click: disc. Crepitus: **degenerative disease**.",
            "Normal opening is **35-55 mm**, about three fingers.",
            "Closed lock: click lost, opening limited, chin moves to that side.",
            "Dislocation: mouth fixed open with a hollow in front of the tragus.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Giant cell arteritis**: over 50, jaw claudication; steroid the same day.",
            "Angina: jaw pain on exertion.",
            "**Oral submucous fibrosis**: areca user with fibrous bands.",
            "Trigeminal neuralgia: electric shocks lasting seconds.",
            "Tetanus, dental abscess and cancer also cause trismus.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Typical TMD needs **no imaging**.",
            "OPG for teeth or fracture; **MRI** for the disc; CT for bone.",
            "ESR and CRP if over 50 with jaw claudication.",
            "Use PHQ-9 and GAD-7 in chronic pain.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Explain, reassure and advise **soft food**.",
            "Heat, self-massage and jaw exercises.",
            "**Ibuprofen 400 mg three times daily** for 7-14 days.",
            "Cyclobenzaprine 5-10 mg at night, only 1-2 weeks.",
            "A **painless click** needs no treatment.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Chronic pain: **CBT**, supervised exercise and manual therapy.",
            "Amitriptyline 10-25 mg at night if sleep is poor; evidence is limited.",
            "BMJ 2023 is conditionally against **reversible splints** and botulinum toxin.",
            "Strongly against irreversible splints, discectomy and **NSAID with opioid**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Dislocation: X-ray first if there was trauma.",
            "Padded thumbs on the lower molars: **down, back, up**.",
            "Syringe technique needs no sedation.",
            "Then soft food for 1-2 weeks and support the chin when yawning.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **2-6 weeks** with pain score and opening in mm.",
            "Refer locking, opening below 35 mm, or no gain by **6-12 weeks**.",
            "Refer urgently for numbness, nodes, fever or progressive trismus.",
            "Child with restricted opening: think **ankylosis** after chin injury.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ibuprofen", "400 mg orally three times daily", "7-14 days", "Ulcer, CKD, heart failure, pregnancy from 20 weeks"],
            ["Naproxen", "250-500 mg orally twice daily", "7-14 days", "As ibuprofen"],
            ["Diclofenac gel 1%", "3-4 times daily on the skin", "2-4 weeks", "Rash"],
            ["Cyclobenzaprine", "5-10 mg orally at night", "Up to 1-2 weeks", "Sleepiness; avoid in heart block"],
            ["Amitriptyline", "10-25 mg orally at night", "Review at 6-8 weeks", "Dry mouth, retention, falls"],
          ],
        },
        {
          heading: "Types of TMJ disorder",
          columns: ["Type", "Clue", "First step"],
          rows: [
            ["Muscle pain", "Tender masseter, no joint sound", "Self-care, exercise"],
            ["Disc with reduction", "Click, normal opening", "Reassure"],
            ["Disc without reduction", "Click lost, below 35 mm", "Physiotherapy, refer"],
            ["Degenerative", "Crepitus", "NSAID, exercise"],
            ["Dislocation", "Mouth fixed open", "Reduce"],
            ["Ankylosis", "Slow painless restriction", "CT, surgery"],
          ],
        },
        {
          heading: "BMJ 2023 in short",
          columns: ["Advice", "Treatment"],
          rows: [
            ["Strong for", "CBT, supervised exercise, mobilisation, trigger point therapy, usual care"],
            ["Conditional against", "Reversible splints, arthrocentesis, botulinum toxin, gabapentin"],
            ["Strong against", "Irreversible splints, discectomy, NSAID with opioid"],
          ],
        },
      ],
      remember: [
        "Lips together, teeth apart.",
        "Down, back, up for dislocation.",
        "Three fingers should fit.",
        "Click alone: reassure. Click gone and locked: refer.",
        "Jaw pain over 50: ESR and temporal arteries.",
        "Trismus in India: look for submucous fibrosis.",
        "Talk, train and touch before splints and needles.",
      ],
    },
  },
};

export default revision;
