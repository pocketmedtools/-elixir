import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-syncope-ed": {
    checked: "2026-12",
    updated: [
      "Canadian Syncope Risk Score: validated in 2020 (Canada) and 2022 (international); now the best-tested emergency score.",
      "ESC 2018 major and minor high-risk features used for admission decisions; ACC/AHA/HRS 2017 used for ECG and disposition.",
      "2025 United States data: 39% of admitted syncope patients in one centre were low-risk by the Canadian score.",
    ],
    master: {
      heading: "Syncope in the emergency department: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        [
          "Definition",
          "Transient loss of consciousness from **global cerebral hypoperfusion**: rapid onset, short, full spontaneous recovery",
        ],
        ["Types", "**Reflex** (commonest), **orthostatic**, **cardiac** (most dangerous)"],
        ["Three questions", "Is it syncope? Is there a serious cause now? If not, what is the risk?"],
        ["Killers to exclude", "AV block, VT, MI, aortic stenosis, **PE, dissection, GI bleed, ectopic, SAH**"],
        [
          "Every patient",
          "History with eyewitness, examination, **lying-standing BP (20/10 fall)**, **12-lead ECG**, glucose",
        ],
        [
          "CHESS (7 days)",
          "**C**HF, **H**aematocrit under 30%, **E**CG abnormal, **S**hortness of breath, **S**BP under 90; any one = not low risk",
        ],
        ["CHESS limits", "Pooled sensitivity **87%**, specificity **52%**; never the sole reason to discharge"],
        ["CSRS (30 days)", "-2 or less very low, -1 to 0 low, 1-3 medium, 4-5 high, 6 or more very high"],
        ["High-risk features", "Exertional or supine, palpitations, chest pain, heart disease, abnormal ECG"],
        ["Admit", "Major high-risk feature, serious cause, persistent abnormal vitals, major injury"],
        ["Observe", "Intermediate risk: ECG monitoring about 6 h, up to 24 h in a unit"],
        ["Discharge", "Typical reflex story, normal examination, normal ECG, follow-up in 1-2 weeks"],
        [
          "Emergency drugs",
          "**Atropine 0.5-1 mg IV, max 3 mg**; adrenaline 2-10 microgram/min; **magnesium 2 g IV** for torsades",
        ],
        ["Advice", "Fluids, counter-pressure manoeuvres, drug review, **no driving until cause known**"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From collapse to disposition",
        steps: [
          {
            label: "Transient loss of consciousness",
            detail: "Airway, breathing, circulation, glucose, monitor",
            tone: "neutral",
          },
          {
            label: "Is it syncope?",
            detail: "Rapid full recovery; if confused or focal signs, think seizure, stroke, head injury",
            tone: "decision",
          },
          {
            label: "History, examination, standing BP, 12-lead ECG",
            detail: "Add Hb, troponin, pregnancy test, bedside ultrasound as indicated",
            tone: "neutral",
          },
          {
            label: "Serious cause found?",
            detail: "Block, VT, MI, PE, dissection, bleeding, ectopic, SAH: treat and admit",
            tone: "warn",
          },
          {
            label: "No cause yet: look for high-risk features",
            detail: "Exertional, supine, palpitations, heart disease, abnormal ECG",
            tone: "decision",
          },
          {
            label: "Support with CHESS or Canadian score",
            detail: "Any CHESS item positive, or CSRS 1 or more = not low risk",
            tone: "decision",
          },
          {
            label: "High: admit. Intermediate: observe. Low: discharge",
            detail: "Written advice, no driving, review in 1-2 weeks",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Syncope with bradycardia: step up until perfused",
        steps: [
          {
            label: "Lie flat, monitor, IV access, pads on",
            detail: "Oxygen if SpO2 under 94%; 12-lead ECG",
            tone: "neutral",
          },
          {
            label: "Atropine 500 microgram to 1 mg IV",
            detail: "Every 3-5 min, maximum 3 mg",
            tone: "neutral",
          },
          {
            label: "Adrenaline 2-10 microgram/min IV",
            detail: "Or isoprenaline 2-10 microgram/min",
            tone: "decision",
          },
          {
            label: "Transcutaneous pacing",
            detail: "Do not delay in Mobitz II or complete block; give analgesia and sedation",
            tone: "warn",
          },
          {
            label: "Transvenous pacing and cardiology admission",
            detail: "Look for MI, hyperkalaemia, digoxin, beta-blocker, verapamil",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "San Francisco Rule versus Canadian Score",
        columns: ["Point", "San Francisco (CHESS)", "Canadian (CSRS)"],
        rows: [
          ["Type", "Five yes-or-no items", "Weighted score, -3 to 11"],
          ["Outcome window", "7 days", "30 days"],
          ["Blood test", "Haematocrit", "Troponin"],
          ["Low risk", "All five absent", "Score 0 or less"],
          ["Validation", "Sensitivity 87%, specificity 52% pooled", "Sensitivity 97.8%, specificity 44.3% at -1"],
          ["Main weakness", "Misses about 1 in 8 serious outcomes", "Needs troponin and the clinician's diagnosis"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Syncope** is transient loss of consciousness from global cerebral hypoperfusion.",
            "It has rapid onset, short duration and complete spontaneous recovery.",
            "**Presyncope** carries similar risk, so assess it the same way.",
            "It makes up about **1%** of emergency visits.",
            "If recovery is incomplete, it is not simple syncope.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Reflex** syncope is commonest and benign.",
            "**Orthostatic** syncope follows drugs, volume loss or autonomic failure.",
            "**Cardiac** syncope comes from arrhythmia or structural disease and is the most dangerous.",
            "Never miss **PE, dissection, GI bleed, ectopic pregnancy and subarachnoid haemorrhage**.",
            "Ask about antihypertensives, nitrates, diuretics and QT-prolonging drugs.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Consciousness is lost after about **6-8 seconds** without cerebral flow.",
            "BP falls because output falls, resistance falls, or both.",
            "Lying flat restores venous return, so recovery is quick.",
            "Arrhythmia gives no warning, so facial injury is common.",
            "In aortic stenosis, output cannot rise with effort, so syncope is exertional.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**CHESS**: heart failure, haematocrit under 30%, abnormal ECG, breathlessness, systolic BP under 90.",
            "Any one CHESS item means the patient is **not low risk**.",
            "CHESS predicts **7-day** outcome; pooled sensitivity is only **87%**.",
            "The **Canadian score** predicts 30-day outcome using troponin, QTc, QRS and ED diagnosis.",
            "Canadian score: 0 or less is low, 1-3 medium, 4 or more high.",
            "Use scores only after obvious serious causes are excluded.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask what happened **before, during and after**, preferably from a witness.",
            "**High risk**: exertion, lying flat, sudden palpitations, chest pain, breathlessness.",
            "**Low risk**: standing, heat, pain, with warmth, nausea and sweating.",
            "Long jerks, lateral tongue bite and confusion suggest a **seizure**.",
            "Unexplained falls in the elderly may be syncope.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Every patient needs a **12-lead ECG**.",
            "Measure BP lying and standing up to 3 minutes; a **20/10 mmHg** fall is positive.",
            "Check glucose, and do a pregnancy test in women of child-bearing age.",
            "Do haemoglobin, troponin, D-dimer and echo only when the story suggests them.",
            "CT head and EEG are **not routine**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Admit** for any major high-risk feature, serious cause or persistent abnormal vital signs.",
            "**Observe** intermediate risk with ECG monitoring, commonly about 6 hours.",
            "Symptomatic bradycardia: **atropine 0.5-1 mg IV**, maximum 3 mg, then pacing.",
            "Unstable VT: synchronised cardioversion.",
            "Torsades: **magnesium 2 g IV** over 10 minutes.",
            "Give careful fluid boluses for volume loss and blood for haemorrhage.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: many causes together; review drugs and falls risk.",
            "**Pregnancy**: exclude ectopic, PE and cardiomyopathy; use left lateral position.",
            "**Young athlete**: think HCM, long QT and CPVT; stop sport.",
            "**Dialysis**: think hyperkalaemia and tamponade.",
            "**Pacemaker or ICD**: check the device.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Discharge** only with a typical story, normal examination and normal ECG.",
            "Review in 1-2 weeks with standing BP and drug review.",
            "Teach leg crossing, squatting and lying down at the first warning.",
            "Advise **no driving** until the cause is known and treated.",
            "Return at once for chest pain, palpitations, bleeding or fainting without warning.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used in syncope",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Atropine", "500 microgram to 1 mg IV", "Every 3-5 min, max 3 mg", "Unreliable in Mobitz II"],
            ["Adrenaline", "2-10 microgram/min IV infusion", "Until pacing works", "Arrhythmia, ischaemia"],
            ["Magnesium sulphate", "2 g IV over 10 min", "Repeat once if needed", "Hypotension; care in renal failure"],
            ["Crystalloid", "250-500 mL IV bolus", "Reassess each time", "Care in heart failure, aortic stenosis"],
            ["Midodrine", "2.5-10 mg orally three times daily", "Last dose 4 h before lying down", "Supine hypertension, retention"],
            ["Fludrocortisone", "0.1-0.2 mg orally daily", "Weeks, with review", "Low potassium, oedema"],
          ],
        },
        {
          heading: "Admit, observe or discharge",
          columns: ["Decision", "Who", "What to do"],
          rows: [
            [
              "Admit",
              "Exertional or supine syncope, heart disease, abnormal ECG, bleeding, SBP under 90",
              "Monitored bed, treat the cause",
            ],
            ["Observe", "Neither clearly high nor low risk", "ECG monitoring, repeat ECG and troponin"],
            ["Discharge", "Typical reflex story, normal examination and ECG", "Advice, no driving, review in 1-2 weeks"],
          ],
        },
        {
          heading: "Syncope or seizure",
          columns: ["Feature", "Syncope", "Seizure"],
          rows: [
            ["Trigger", "Standing, pain, heat, effort", "Sleep loss, missed drugs"],
            ["Colour", "Pale", "Blue"],
            ["Jerks", "Few, brief", "Rhythmic, usually over 1 minute"],
            ["Tongue bite", "Rare, tip", "Lateral"],
            ["Recovery", "Seconds", "Confused for minutes"],
          ],
        },
      ],
      remember: [
        "**CHESS** = Congestive failure, Haematocrit under 30%, ECG, Shortness of breath, Systolic under 90.",
        "San Francisco is **7** days; Canada is **30** days.",
        "The **H** is haematocrit, not hypertension.",
        "ECG for everyone; CT head for almost no one.",
        "Collapse on effort: aortic stenosis or HCM until excluded.",
        "Collapse with belly pain in a young woman: ectopic until excluded.",
        "A negative rule never overrules a worrying story.",
      ],
    },
  },
  "emergency-drowning-hanging": {
    checked: "2026-12",
    updated: [
      "AHA/AAP 2024 drowning update: breaths with compressions, breaths before the AED, early oxygen.",
      "Wilderness Medical Society 2024 drowning update: evacuation signs and 6-hour watch.",
      "WHO 2024 burden figures and India's 2023 Strategic Framework for Drowning Prevention.",
      "Bharatiya Nyaya Sanhita 2023 Section 226 and Mental Healthcare Act 2017 Section 115 reflected.",
    ],
    master: {
      heading: "Drowning and near-hanging: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Drowning", "**Respiratory impairment from submersion or immersion**; outcome is death, morbidity or no morbidity"],
        ["Terms to drop", "Near, dry, wet and secondary drowning"],
        ["Mechanism", "Hypoxia, surfactant loss, shunt; bradycardia, PEA, **asystole**"],
        ["At the scene", "Rescuer safe, **rescue breaths first (5)**, 30:2 or 15:2, oxygen, AED after breaths"],
        ["Do not", "Abdominal thrusts, head-down drainage, routine antibiotics or steroids"],
        ["Spine in drowning", "**Selective**: diving, fall, crash, deficit, neck pain"],
        [
          "Szpilman grade",
          "1 cough, 2 crackles, 3 pulmonary oedema, 4 with hypotension, 5 respiratory arrest, 6 cardiac arrest",
        ],
        ["Drowning discharge", "Well, clear chest, normal SpO2 after about **6-8 h**"],
        ["Near-hanging injury", "Hypoxic brain, larynx, neck vessels, spine, pulmonary oedema"],
        ["Near-hanging airway", "In-line stabilisation, early intubation, smaller tube, surgical airway ready"],
        ["Neck imaging", "CT spine and **CT angiography** for reduced GCS, deficit, bruit, voice change, emphysema"],
        ["Targets", "SpO2 94-98%, PaCO2 35-45 mmHg, MAP above 65 mmHg, no fever"],
        ["Aftercare", "Supervision, psychiatry, safety plan, contact in 24-72 h, **Tele-MANAS 14416**"],
        ["Legal", "Medicolegal case; MHCA Section 115 presumes severe stress; treat first"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Drowning: from water to disposition",
        steps: [
          {
            label: "Make the rescuer safe and remove from water",
            detail: "Call 108; reach or throw, do not jump in",
            tone: "warn",
          },
          {
            label: "Responsive and breathing?",
            detail: "If yes: oxygen, recovery position, warm",
            tone: "decision",
          },
          {
            label: "Not breathing: airway and 5 rescue breaths",
            detail: "Then CPR 30:2; 15:2 for a child with two trained rescuers",
            tone: "warn",
          },
          {
            label: "Oxygen 15 L/min, then AED on a dry chest",
            detail: "Never delay breaths for the AED",
            tone: "neutral",
          },
          {
            label: "Diving, fall, crash, deficit or neck pain?",
            detail: "Add in-line stabilisation; otherwise do not immobilise",
            tone: "decision",
          },
          {
            label: "Hospital: SpO2, ABG, glucose, ECG, temperature",
            detail: "PEEP 5-10 cmH2O if hypoxic",
            tone: "neutral",
          },
          {
            label: "Well after about 6-8 h: discharge",
            detail: "Any oxygen need, crackles or resuscitation: admit",
            tone: "good",
          },
        ],
      },
      {
        kind: "flow",
        heading: "Near-hanging: emergency pathway",
        steps: [
          {
            label: "Primary survey with in-line stabilisation",
            detail: "Jaw thrust, oxygen, monitor, glucose",
            tone: "neutral",
          },
          {
            label: "Airway at risk?",
            detail: "GCS 8 or less, stridor, swelling: intubate early, surgical airway ready",
            tone: "warn",
          },
          {
            label: "Protect the brain",
            detail: "SpO2 94-98%, PaCO2 35-45 mmHg, MAP above 65 mmHg, no fever",
            tone: "neutral",
          },
          {
            label: "Neck signs, deficit or reduced GCS?",
            detail: "CT brain, cervical spine and CT angiography of the neck",
            tone: "decision",
          },
          {
            label: "Observe at least 24 h if any symptom or sign",
            detail: "Voice, swallowing, swelling, SpO2, GCS",
            tone: "neutral",
          },
          {
            label: "Supervision and psychiatric assessment",
            detail: "Every patient, before discharge",
            tone: "warn",
          },
          {
            label: "Safety plan and early follow-up",
            detail: "Contact in 24-72 h; Tele-MANAS 14416",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Does this patient need cervical spine protection?",
        root: "Unresponsive or injured patient",
        arms: [
          {
            label: "Drowning without trauma",
            tone: "good",
            steps: ["Do not immobilise routinely", "Open the airway", "Ventilate at once"],
          },
          {
            label: "Drowning with diving, fall or crash",
            tone: "warn",
            steps: ["In-line stabilisation", "Jaw thrust", "CT cervical spine"],
          },
          {
            label: "Near-hanging",
            tone: "decision",
            steps: ["Presume injury until excluded", "Avoid a tight collar over swelling", "CT spine, with CT angiography if signs"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Drowning** is respiratory impairment from submersion or immersion in liquid.",
            "Do not use near-drowning, dry, wet or secondary drowning.",
            "**Near-hanging** means reaching care alive after neck compression by suspension.",
            "About **300,000** people drown each year worldwide.",
            "India recorded **38,503** drowning deaths in 2022.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Toddlers drown in ponds, wells, tanks and buckets near home.",
            "Young men drown with alcohol, risk-taking and poor swimming skill.",
            "Look for **epilepsy, arrhythmia, MI and hypoglycaemia** as the trigger.",
            "Near-hanging mostly follows self-harm; always consider **assault or accident**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Hypoxia comes first; the heart stops later in **asystole**.",
            "Water removes **surfactant** and causes an ARDS-like lung.",
            "Fresh and salt water are treated the same.",
            "Near-hanging causes **hypoxic-ischaemic brain injury**.",
            "Neck trauma can injure larynx, carotid artery and spine.",
            "Effort against a blocked airway causes **negative pressure pulmonary oedema**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Szpilman 1-2**: cough, or crackles in some fields.",
            "**Szpilman 3-4**: pulmonary oedema, without or with hypotension.",
            "**Szpilman 5-6**: respiratory arrest, or cardiopulmonary arrest.",
            "Grades 3-6 need intensive care.",
            "In near-hanging, record GCS, pupils, breathing and circulation early.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Check airway sounds, SpO2, chest, BP, GCS and core temperature.",
            "**Hoarseness, stridor or emphysema** means laryngeal injury.",
            "**Bruit, Horner syndrome or hemiparesis** means neck vessel injury.",
            "Low BP with a slow pulse suggests **neurogenic shock**.",
            "Describe and measure neck marks factually.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Do SpO2, glucose, ECG, ABG and chest X-ray if symptomatic.",
            "An early normal chest X-ray does not exclude lung injury.",
            "Do **CT cervical spine** for trauma mechanism, deficit, tenderness or reduced GCS.",
            "Do **CT angiography of the neck** for neck signs or neurological signs.",
            "Use laryngoscopy for hoarseness or stridor.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Drowning: **rescue breaths first**, then CPR with breaths.",
            "Give oxygen early; fit the AED after breaths have started.",
            "Never use abdominal thrusts or head-down drainage.",
            "Protect the spine in drowning only after diving, trauma or deficit.",
            "Near-hanging: in-line stabilisation, early airway, oxygen and BP support.",
            "**Airway takes priority over the collar.**",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Use **PEEP 5-10 cmH2O** and tidal volume 6 mL/kg for lung injury.",
            "Do not give routine antibiotics or steroids.",
            "Keep SpO2 94-98%, PaCO2 35-45 mmHg and MAP above 65 mmHg.",
            "Prevent fever and treat seizures.",
            "Drowning, well after 6-8 hours: discharge with advice.",
            "Near-hanging with any symptom or sign: observe at least 24 hours.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Watch for ARDS, pneumonia, seizures, cerebral oedema and AKI.",
            "Late problems include memory loss, voice change, delayed stroke and PTSD.",
            "Submersion over 25 minutes and arrest on arrival predict a poor outcome.",
            "Low GCS with a pulse can still recover well; treat fully.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Supervise continuously until the mental health assessment is complete.",
            "Arrange **psychiatric review before discharge** after every self-harm event.",
            "Write a safety plan and make the home safer with the family.",
            "Contact the patient in **24-72 hours**; give Tele-MANAS **14416**.",
            "Register a medicolegal case, but never delay treatment.",
            "Teach barriers, supervision, swimming safety and CPR to families.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and support",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oxygen", "15 L/min reservoir mask", "Titrate to SpO2 94-98%", "Avoid prolonged excess"],
            ["Adrenaline", "1 mg IV/IO; child 10 microgram/kg", "Every 3-5 min in arrest", "Arrhythmia after recovery"],
            ["Salbutamol", "2.5-5 mg nebulised", "As needed for wheeze", "Tachycardia, low potassium"],
            ["Noradrenaline", "0.05-0.5 microgram/kg/min IV", "Until MAP is stable", "Extravasation, ischaemia"],
            ["Levetiracetam", "40-60 mg/kg IV, max 4,500 mg", "Loading dose, then review", "Sedation; adjust in CKD"],
            ["3% saline", "250 mL IV", "Over 10-20 min for herniation signs", "Check sodium"],
          ],
        },
        {
          heading: "Szpilman grades",
          columns: ["Grade", "Finding", "Care"],
          rows: [
            ["1", "Cough, clear chest", "Observe, home"],
            ["2", "Some crackles", "Oxygen, observation"],
            ["3", "Pulmonary oedema, normal BP", "PEEP, ICU"],
            ["4", "Pulmonary oedema, low BP", "PEEP, vasopressor, ICU"],
            ["5", "Respiratory arrest", "Rescue breaths, ICU"],
            ["6", "Cardiac arrest", "CPR with breaths, ICU"],
          ],
        },
        {
          heading: "Neck signs in near-hanging",
          columns: ["Sign", "Suspect", "Next step"],
          rows: [
            ["Hoarseness, stridor, emphysema", "Laryngeal or tracheal injury", "ENT, laryngoscopy, CT"],
            ["Bruit, haematoma, Horner syndrome", "Carotid or vertebral injury", "CT angiography"],
            ["Midline pain, limb weakness", "Spinal injury", "Stabilise, CT, MRI"],
            ["Foam, hypoxia", "Pulmonary oedema or aspiration", "Oxygen, PEEP"],
          ],
        },
      ],
      remember: [
        "Drowning: **breaths before buttons** (AED after breaths).",
        "Spine: **selective** in drowning, **presumed** in near-hanging.",
        "Airway before collar.",
        "Four no's: no thrusts, no drainage, no routine antibiotics, no routine steroids.",
        "Six to eight hours well and clear: safe to go home after drowning.",
        "Voice, swallow, swelling: ask and look every time.",
        "Medical clearance is not discharge: psychiatry and safety plan first.",
      ],
    },
  },
  "emergency-hypothermia-cold": {
    checked: "2026-12",
    updated: [
      "UK and European resuscitation guidance 2025: ECMO transfer, HOPE score, shocks and adrenaline by temperature.",
      "Wilderness Medical Society frostbite update 2024.",
      "FDA February 2024: iloprost approved for severe frostbite in adults.",
      "NCRB 2023: 733 deaths from exposure to cold in India.",
    ],
    master: {
      heading: "Cold injuries: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Hypothermia", "Core temperature **below 35 degrees C**"],
        ["Stages", "Mild 35-32, moderate 32-28, severe **below 28 degrees C**"],
        ["Secondary causes", "Sepsis, hypothyroidism, hypoglycaemia, stroke, alcohol, sedatives, adrenal failure"],
        ["ECG", "**J (Osborn) wave**, bradycardia, AF, long QT, VF"],
        ["First aid", "Gentle, horizontal, dry, insulate, **heat the trunk**; no rubbing or alcohol"],
        ["Rewarming", "Passive (mild), forced air (moderate), **internal or ECMO** (severe, arrest)"],
        ["Dangers", "**Afterdrop**, rewarming shock, VF, potassium change"],
        ["Arrest", "Check up to 1 min; three shocks then warm above **30 degrees C**; adrenaline from 30 degrees C; ECMO"],
        ["Prognosis", "**HOPE score**; below 0.10 is very poor"],
        ["Frostbite depth", "Superficial: clear blisters. Deep: **haemorrhagic blisters**, hard, black"],
        ["Frostbite rewarming", "Water at **37-39 degrees C** for 15-30 min, only if no refreezing"],
        ["Frostbite drugs", "**Ibuprofen 400 mg twice daily**, tetanus, iloprost, alteplase within 24 h"],
        ["Surgery", "Wait **4-12 weeks**; early only for wet gangrene, sepsis, compartment syndrome"],
        ["Others", "Trench foot: slow air warming. Chilblains: nifedipine"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hypothermia: assess and rewarm",
        steps: [
          {
            label: "Move to shelter, handle gently, keep horizontal",
            detail: "Remove wet clothes, insulate, cover the head",
            tone: "neutral",
          },
          {
            label: "Signs of life? Check for up to 1 minute",
            detail: "None: start CPR and call an ECMO centre",
            tone: "warn",
          },
          {
            label: "Core temperature, glucose, ECG, potassium",
            detail: "Low-reading thermometer",
            tone: "neutral",
          },
          {
            label: "Alert and shivering (35-32 degrees C)",
            detail: "Passive warming, warm sweet drinks",
            tone: "good",
          },
          {
            label: "Drowsy, shivering stopped (32-28 degrees C)",
            detail: "Forced air to trunk, IV fluid at 38-42 degrees C, monitor",
            tone: "decision",
          },
          {
            label: "Unconscious (below 28 degrees C)",
            detail: "ICU, internal warming; ECMO centre if unstable",
            tone: "warn",
          },
          {
            label: "Not warming as expected?",
            detail: "Look for sepsis, hypothyroidism, adrenal failure, low glucose",
            tone: "decision",
          },
        ],
      },
      {
        kind: "flow",
        heading: "Frostbite: from field to surgery",
        steps: [
          {
            label: "Treat hypothermia first",
            detail: "Remove rings, wet socks and tight boots",
            tone: "neutral",
          },
          {
            label: "Can refreezing be prevented?",
            detail: "If no: keep dry, padded and frozen; do not thaw",
            tone: "decision",
          },
          {
            label: "Rapid rewarming in water at 37-39 degrees C",
            detail: "15-30 min until red-purple and soft; give analgesia",
            tone: "good",
          },
          {
            label: "Ibuprofen 400 mg twice daily, tetanus, aloe vera",
            detail: "Drain clear tense blisters; leave bloody blisters",
            tone: "neutral",
          },
          {
            label: "Severe or deep? Transfer urgently",
            detail: "Iloprost 6 h daily up to 8 days, or alteplase within 24 h",
            tone: "warn",
          },
          {
            label: "Wait 4-12 weeks for demarcation",
            detail: "Early surgery only for wet gangrene, sepsis, compartment syndrome",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Frostbite, trench foot and chilblains",
        columns: ["Point", "Frostbite", "Trench foot", "Chilblains"],
        rows: [
          ["Temperature", "Below freezing", "Above freezing, wet", "Damp cold, above freezing"],
          ["Time", "Minutes to hours", "Hours to days", "Repeated exposure"],
          ["Skin", "Waxy, hard, blisters", "Numb, then hot and red", "Itchy purple papules"],
          ["Warming", "Rapid, 37-39 degrees C water", "Slow, in air", "Keep warm"],
          ["Drug", "Ibuprofen, iloprost", "Pain relief, amitriptyline", "Topical steroid, nifedipine"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Hypothermia** is a core temperature below **35 degrees C**.",
            "**Frostbite** is freezing of tissue; frostnip recovers fully.",
            "**Trench foot and chilblains** are non-freezing injuries.",
            "India recorded **733** deaths from cold exposure in 2023.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Exposure: homelessness, wet clothes, wind, altitude and water.",
            "Illness: **sepsis, hypothyroidism, hypoglycaemia, stroke** and adrenal failure.",
            "Drugs: **alcohol**, opioids, sedatives and antipsychotics.",
            "Frostbite risk rises with smoking, diabetes, tight boots and earlier frostbite.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Shivering makes heat but fades below about **32 degrees C**.",
            "A cold heart is slow and irritable, so rough handling may cause VF.",
            "**Cold diuresis** causes hidden volume loss.",
            "**Afterdrop** is a further core fall when cold blood returns.",
            "Frostbite damages by ice crystals, then by **microvascular clots**.",
            "Refreezing after thawing causes much more tissue loss.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Mild** 35-32 degrees C: alert and shivering.",
            "**Moderate** 32-28 degrees C: drowsy, shivering stops.",
            "**Severe** below 28 degrees C: unconscious.",
            "Superficial frostbite has **clear blisters**.",
            "Deep frostbite has **bloody blisters** and hard, insensate skin.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Use a **low-reading core thermometer**.",
            "Check glucose at once and potassium repeatedly.",
            "ECG may show a **J (Osborn) wave**.",
            "Test TSH, cortisol and cultures when the cause is unclear.",
            "Bone scan or angiography helps in severe frostbite.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Handle gently, keep flat, dry and insulate.",
            "**Warm the trunk first**; never rub or give alcohol.",
            "Mild: blankets and warm sweet drinks.",
            "Moderate: forced-air warming and IV fluid at **38-42 degrees C**.",
            "Frostbite: water at **37-39 degrees C** for 15-30 minutes.",
            "Do not thaw frostbite if it may refreeze.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Severe or unstable hypothermia needs ICU and possibly **ECMO**.",
            "In arrest, give up to **three shocks**, then warm above 30 degrees C.",
            "Give adrenaline once **30 degrees C** is reached, unless ECMO is imminent.",
            "Severe frostbite: iloprost for 6 hours daily, up to 8 days.",
            "Alteplase is an option **within 24 hours** of thawing.",
            "Delay amputation for **4-12 weeks**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly** people can become hypothermic indoors; look for sepsis and hypothyroidism.",
            "**Children**: check glucose early and consider neglect.",
            "**Pregnancy and CKD**: avoid ibuprofen in late pregnancy and in kidney disease.",
            "**Trauma**: hypothermia worsens bleeding, so warm early.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Hypothermia causes VF, aspiration, pancreatitis, AKI and DIC.",
            "Refer below 32 degrees C, or if shivering has stopped.",
            "Refer deep frostbite at once, because treatment is time-limited.",
            "Late effects are pain, cold sensitivity and amputation.",
            "Do not declare death until warm, unless injuries are lethal.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "Iloprost was approved in the United States for severe frostbite in **2024**.",
            "The frostbite guideline was updated in **2024**.",
            "The 2025 resuscitation guidance uses the **HOPE score** and ECMO transfer.",
            "Staging now depends on clinical state as well as temperature.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used in cold injury",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Warm crystalloid", "250-500 mL IV at 38-42 degrees C", "By response", "Pulmonary oedema"],
            ["Dextrose 10%", "150-200 mL IV", "If glucose is low", "Phlebitis"],
            ["Ibuprofen", "400 mg orally twice daily", "Until healed or surgery", "AKI, ulcer, late pregnancy"],
            ["Iloprost", "0.5-2 ng/kg/min IV, 6 h daily", "Up to 8 days", "Low BP, headache"],
            ["Alteplase", "IV by specialist protocol", "Within 24 h of thawing", "Bleeding"],
            ["Nifedipine MR", "20-60 mg orally daily", "Winter months for chilblains", "Oedema, low BP"],
          ],
        },
        {
          heading: "Hypothermia stages",
          columns: ["Stage", "Temperature", "State", "Warming"],
          rows: [
            ["Mild", "35-32 degrees C", "Alert, shivering", "Passive"],
            ["Moderate", "32-28 degrees C", "Drowsy, no shivering", "Forced air, warm fluid"],
            ["Severe", "Below 28 degrees C", "Unconscious", "Internal, ECMO if unstable"],
            ["Arrest", "Variable", "No vital signs", "CPR and ECMO"],
          ],
        },
        {
          heading: "Frostbite depth",
          columns: ["Feature", "Superficial", "Deep"],
          rows: [
            ["Blisters", "Clear", "Bloody or absent"],
            ["Feel", "Soft after warming", "Hard, wooden"],
            ["Colour", "Pink", "Blue-grey, then black"],
            ["Outlook", "Good", "Tissue loss likely"],
          ],
        },
      ],
      remember: [
        "Not dead until **warm and dead**.",
        "Body: warm the trunk. Foot: warm the water to **37-39**.",
        "Better frozen than thawed and refrozen.",
        "Clear blister: drain if tense. Bloody blister: leave.",
        "Frozen in January, amputate in July.",
        "Three shocks, then warm above 30.",
        "J wave: think hypothermia.",
      ],
    },
  },
};

export default revision;
