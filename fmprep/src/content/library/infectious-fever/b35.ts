import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

// <infectious-fever-dengue-high-risk-groups>
topics.push({
  id: "infectious-fever-dengue-high-risk-groups",
  title: "Dengue in Pregnancy, Infants, Elderly and Heart Disease",
  oneLiner: "**High-risk dengue** is dengue in a person whose physiology hides plasma leak or tolerates fluid and bleeding badly (**pregnancy, infancy, old age, heart disease**): **admit early even without warning signs**, judge shock against the patient's **own baseline**, give **small, frequently reviewed fluid steps**, and make **delivery and antiplatelet decisions jointly** with the specialist.",
  frequency: "core",
  keywords: [
    "dengue in pregnancy",
    "infant dengue",
    "elderly dengue",
    "dengue and heart failure",
    "dual antiplatelet therapy",
    "aspirin in dengue",
    "coronary stent",
    "expanded dengue syndrome",
    "dengue myocarditis",
    "vertical transmission",
    "neonatal dengue",
    "HELLP mimic",
    "platelet transfusion",
    "fluid overload",
    "Group B dengue",
    "antibody-dependent enhancement",
    "dengue HLH",
    "critical phase delivery"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**High-risk groups** are patients with dengue who need hospital observation **even with no warning sign**: pregnancy, infancy, age above 60, and heart, kidney, liver or blood disease, diabetes and obesity. [Standard teaching]",
        "CDC advises **inpatient care for dengue without warning signs when a risk condition such as pregnancy is present**. [CDC dengue clinical care page]",
        "India's current national document is the **National Guidelines for Clinical Management of Dengue Fever 2023**, which has a separate section (8.1) on high-risk groups. [NCVBDC 2023]",
        "Dengue is reported from almost every Indian state, with a peak during and after the monsoon; adults now form a large share of admissions, so **pregnant, older and cardiac patients** are met in routine practice. [Standard teaching]",
        "Overall mortality of treated dengue is **below 1%**, but deaths cluster in late presenters and in these groups. [Standard teaching]",
        "This topic covers only what **changes** in these groups. For phases, the seven warning signs and standard fluid steps see the Dengue topic. [Standard teaching]"
      ]
    },
    {
      heading: "Causes of higher risk in each group",
      points: [
        "**Pregnancy**: raised plasma volume, low haematocrit, fast pulse and low blood pressure hide early leak; delivery adds a wound at the time of the lowest platelet count. [Standard teaching]",
        "**Infants, mostly 4-9 months old**: maternal IgG has fallen to a level that enhances rather than neutralises the virus, so a **first** infection can behave like a severe secondary one. [Standard teaching]",
        "**Older adults**: more past dengue exposure, more co-morbidity, less cardiac and renal reserve, and many drugs. [Standard teaching]",
        "**Heart disease**: poor tolerance of both **hypovolaemia** (ischaemia) and **re-absorbed fluid** (pulmonary oedema), and frequent antiplatelet or anticoagulant use. [Standard teaching]",
        "**Drugs that matter**: aspirin, clopidogrel, warfarin and DOACs (bleeding); **beta-blockers** (no tachycardia); ACE inhibitors, diuretics and SGLT2 inhibitors (volume loss, AKI, ketoacidosis). [Standard teaching]",
        "**Social risk** adds to all four groups: living alone, far from hospital, or no one to bring the patient back at night. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology that explains the modified care",
      points: [
        "Severe dengue is a short-lived **endothelial glycocalyx injury** driven by NS1 and cytokines; plasma leaks for about **24-48 hours** and then returns to the circulation. [Standard teaching]",
        "In pregnancy the haematocrit is already diluted to about **30-36%**, so a leak may lift it only to 'normal'. A haematocrit of 40% at term can be a warning. [Standard teaching]",
        "**Fetal effects** follow maternal fever, shock and placental hypoperfusion. Miscarriage, preterm birth and stillbirth are reported, most clearly in severe maternal disease. [Standard teaching]",
        "**Vertical transmission** occurs when the mother is viraemic near delivery; the baby is born before protective maternal IgG has formed and crossed. [FOGSI 2014]",
        "**Infants** have a larger extracellular water fraction, higher capillary permeability and small glycogen stores, so shock, **hyponatraemia, hypoglycaemia and seizures** come early. [Standard teaching]",
        "**Stiff arteries** in the elderly give a wide resting pulse pressure. A fall from 80 to 40 mmHg is a major change although it never reaches the textbook 20 mmHg. [Standard teaching]",
        "**Fluid returns in the recovery phase** (roughly 48 hours after leak begins). A weak ventricle or diseased kidney cannot handle it, so many late cardiac deaths are **iatrogenic overload**. [Standard teaching]"
      ]
    },
    {
      heading: "Classification: who goes where",
      points: [
        "**Group A (home)** is not suitable for any of these four groups by default; the working rule is **risk condition = at least Group B**. [Standard teaching]",
        "**Group B (ward)**: risk condition without warning signs, or any warning sign. Oral fluids first when drinking well; IV fluid only when intake is poor, haematocrit is rising or warning signs appear. [Standard teaching]",
        "**Group C (HDU or ICU)**: shock, fluid accumulation with respiratory distress, severe bleeding, or severe organ involvement (AST or ALT 1000 IU/L or more, altered consciousness, heart or other organ failure). [Standard teaching]",
        "**Admit directly to HDU**: third-trimester woman in the critical phase, infant with poor perfusion, heart failure with any leak, and a recent stent with falling platelets. [Standard teaching]",
        "**Expanded dengue syndrome** is unusual organ involvement (brain, heart, liver, kidney, HLH) that may occur **with little or no plasma leak**. [Standard teaching]",
        "If admission is truly impossible, a well older adult needs a named carer, **daily CBC with haematocrit** and review until 48 hours after fever ends; do not use this route for pregnancy or infancy. [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history",
      points: [
        "**Pregnancy**: fever with myalgia, vomiting and upper abdominal pain is easily labelled hyperemesis, urinary infection, labour pain or pre-eclampsia. Ask gestation, fetal movements, bleeding, leaking and contractions. [Standard teaching]",
        "**Infant**: high fever, refusal of feeds, vomiting, loose stools, coryza, irritability, febrile seizure. Ask **wet nappies in the last 6 hours** and **mother's dengue history**. [Standard teaching]",
        "**Elderly**: fever may be low or absent. Presentation may be a **fall, confusion, weakness, poor intake or loss of diabetes control**. [Standard teaching]",
        "Older patients often present atypically and have more **haemorrhage, severe dengue, renal and liver dysfunction and bacterial co-infection**. [Singapore National Dengue Guideline 2026]",
        "**Cardiac**: ask baseline exercise tolerance, usual weight, ejection fraction, **stent type and date**, valve prosthesis, atrial fibrillation and every antithrombotic with last dose. [Standard teaching]",
        "Fix **day 1 of fever** and the **time of defervescence** in every patient; the next 24-48 hours are the danger period. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings",
      points: [
        "Always compare with a **documented baseline** BP, pulse, weight and haematocrit (antenatal card, cardiac file, chronic disease register). [Standard teaching]",
        "**Pregnancy**: resting pulse up to 100/min and systolic 90-100 mmHg may be normal; **cold hands, capillary refill above 2 seconds and narrowing pulse pressure are not**. Position on the **left side** after 20 weeks. [Standard teaching]",
        "Ascites is hard to detect under a gravid uterus; use **bedside ultrasound** for pleural fluid and gallbladder wall oedema. [Standard teaching]",
        "**Infant**: mottling, cool limbs, sunken or full fontanelle, hepatomegaly, petechiae, falling activity. **Hypotension is late.** [Standard teaching]",
        "**Elderly**: treat systolic BP **more than 40 mmHg below usual**, new confusion or oliguria as shock; the pulse may stay at 70/min on a beta-blocker. [Standard teaching]",
        "**Heart disease**: raised JVP, third heart sound, basal crackles, oedema and weight gain mean overload; **cold limbs with a clear chest and flat JVP** mean leak. [Standard teaching]",
        "**Disproportionate tachycardia or bradycardia, new gallop or arrhythmia** suggests dengue **myocarditis**; obtain an ECG and troponin. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**HELLP and severe pre-eclampsia**: hypertension, proteinuria, haemolysis (raised LDH, schistocytes) and no fever. Dengue has fever, leucopenia and positive NS1 or IgM. **Both may co-exist.** [Standard teaching]",
        "**Acute fatty liver of pregnancy**: third trimester, vomiting, hypoglycaemia, high ammonia and early coagulopathy. [Standard teaching]",
        "**Malaria** is a must-exclude in every febrile pregnant woman, infant and older adult: do an RDT and smear on arrival. [Standard teaching]",
        "**Bacterial sepsis** in infants and the elderly: leucocytosis, focal signs, persistent fever beyond day 7 or a high procalcitonin. Take cultures and treat if unsure. [Standard teaching]",
        "**Acute coronary syndrome or decompensated heart failure** can be triggered by dengue; troponin rise may be myocarditis, demand ischaemia or true ACS. [Standard teaching]",
        "**Neonate** of a mother with recent dengue: thrombocytopenia with fever may be dengue or neonatal sepsis; start antibiotics while testing. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations",
      points: [
        "**Day 1-5: NS1 antigen**; **from about day 5: IgM ELISA**. A negative test never justifies discharging a high-risk patient with a compatible illness. [Standard teaching]",
        "**CBC with haematocrit** daily when stable, **every 4-6 hours in the critical phase**, and before and after each bolus. [Standard teaching]",
        "**Baseline set**: glucose, electrolytes, creatinine, AST/ALT, albumin, PT/INR and aPTT, blood group with cross-match hold, malaria test. [Standard teaching]",
        "**Pregnancy**: add urine protein, LDH, uric acid, fibrinogen, fetal heart (cardiotocography from viability) and ultrasound for growth, liquor and maternal effusions. [Standard teaching]",
        "**Infant**: glucose and sodium at once. A normal haematocrit is only about **28-42%** between 2 and 12 months, so adult cut-offs mislead. [Standard teaching]",
        "**Elderly and cardiac**: ECG, troponin, chest X-ray, NT-proBNP where available and **bedside echo** for ventricular function, IVC and pericardial fluid. [Standard teaching]",
        "**Expanded dengue**: ferritin, triglycerides and fibrinogen for HLH; ammonia and INR for liver failure; CSF and MRI for encephalitis; CK and urine myoglobin for rhabdomyolysis. [Standard teaching]"
      ]
    },
    {
      heading: "Management - common rules and drugs",
      points: [
        "**Paracetamol** is the fever drug: adult **500 mg-1 g orally 6-hourly, maximum 3-4 g/day** (2 g/day if frail, under 50 kg or with liver injury); infant **10-15 mg/kg every 6 hours**. WHO names paracetamol or metamizole for dengue pain and fever, but use paracetamol in these groups. [WHO 2025]",
        "**No NSAID, no intramuscular injection, no steroid or immunoglobulin for dengue itself**. The exception is steroid for a separate proven indication such as dengue HLH. [Standard teaching]",
        "**Protocolised oral fluid** is the first treatment when the patient can drink: ORS, rice kanji, coconut water, soup. [WHO 2025]",
        "Restrict **coconut water and fruit juice** in CKD or on potassium-retaining drugs (hyperkalaemia), and sugary drinks in diabetes. [Standard teaching]",
        "**Prophylactic platelet transfusion is not recommended** by WHO 2025 and CDC; transfuse for significant bleeding or to cover an unavoidable delivery or procedure. The Indian national guideline allows it below 10,000 even without bleeding. [CDC dengue clinical care page; WHO 2025; NVBDCP 2014]",
        "**Sick-day rules**: withhold SGLT2 inhibitors, diuretics and ACE inhibitors or ARBs while intake is poor or perfusion is low, and metformin if AKI, shock or liver failure is present. Restart after recovery. [Standard teaching]",
        "**Do not stop a beta-blocker abruptly** in ischaemic heart disease; reduce or hold it only for shock, bradycardia or heart block. [Standard teaching]"
      ]
    },
    {
      heading: "Fluid modification in each group",
      points: [
        "**Principle**: same isotonic fluid (0.9% saline or Ringer lactate), **smaller steps, earlier reassessment, earlier stop**. The aim is the least volume that keeps limbs warm and urine at **0.5 mL/kg/hour**. [Standard teaching]",
        "**Pregnancy**: standard mL/kg steps from the Dengue topic, calculated on **pre-pregnancy or booking weight**. Do not chase a 'normal' non-pregnant blood pressure. [Standard teaching]",
        "**Infant in compensated shock**: isotonic crystalloid **10 mL/kg over 1 hour**, then step down. **Hypotensive shock**: **20 mL/kg over 15-30 minutes** with reassessment. Add **glucose** to maintenance fluid and never use hypotonic saline for resuscitation. [Standard teaching]",
        "**Elderly without shock**: oral fluids; if IV is needed start near **2-3 mL/kg/hour** and review in 2 hours rather than starting at the top of the range. [Standard teaching]",
        "**Heart failure in shock**: **250 mL (about 3-5 mL/kg) over 15-30 minutes**, then re-examine JVP, lungs, capillary refill and echo or passive leg raise before repeating. Start **noradrenaline early** if hypotension persists without a fluid response. [Standard teaching]",
        "**Passive leg raising** can test fluid responsiveness in shock; it is unreliable in late pregnancy and tense ascites. [WHO 2025]",
        "**Overload in recovery** (good BP, falling haematocrit, breathless): **stop IV fluid**, sit up, oxygen, **furosemide 20-40 mg IV** (infant 0.5-1 mg/kg). Do not give a diuretic while the patient is still in the leak phase with shock. [Standard teaching]"
      ]
    },
    {
      heading: "Pregnancy: delivery timing and the newborn",
      points: [
        "**Dengue is not an indication for delivery or termination.** Continue the pregnancy and treat the mother; recovery of the mother is the best fetal treatment. [Standard teaching]",
        "**Avoid induction and elective caesarean in the critical phase.** Postpone until fluid has stopped leaking and platelets are rising, usually a few days, unless the mother's life is at risk or there is an obstetric emergency. [Standard teaching]",
        "**If labour starts**, use a hospital with blood bank, ICU and neonatal care. Vaginal birth is preferred; avoid instrumental trauma, episiotomy where possible and intramuscular drugs. [Standard teaching]",
        "**Platelets** are given **during or at delivery, not many hours earlier**, because the transfused rise lasts only a few hours. [FOGSI 2014]",
        "Usual working targets are **above 50,000/microlitre for caesarean** and higher (about **70,000-80,000**) for spinal or epidural block; use general anaesthesia if below the unit's limit. [Standard teaching]",
        "**Postpartum haemorrhage plan**: active third stage with **oxytocin by slow IV route**, tranexamic acid **1 g IV over 10 minutes**, early red cells; look for concealed bleeding if the haematocrit falls. [Standard teaching]",
        "**Newborn** of a mother with dengue at or just before birth is **observed in hospital** for fever, petechiae, poor feeding and platelet fall. [FOGSI 2014]",
        "**Breastfeeding continues**. The benefit outweighs the small theoretical risk of virus in milk. [Standard teaching]"
      ]
    },
    {
      heading: "Heart disease: antiplatelets and anticoagulants",
      points: [
        "There is **no trial and no agreed dengue-specific platelet cut-off** for stopping antiplatelets. Weigh **stent thrombosis** against **bleeding** every day with the cardiologist. [Standard teaching]",
        "Stopping antiplatelets is the strongest single predictor of **stent thrombosis**, while continuing them in dengue risks major bleeding. [Ehelepola, Am J Trop Med Hyg 2020]",
        "**Primary-prevention aspirin** and **low-dose aspirin for pre-eclampsia prevention**: stop when dengue is suspected; little is lost by a 1-2 week gap. [Standard teaching]",
        "**Stable coronary disease or an old stent**: hold aspirin when platelets are falling fast, usually below about **50,000**, or with any bleeding; restart when counts recover above 50,000 and are rising. [Standard teaching]",
        "**Recent stent or ACS (highest risk in the first month)**: try to keep at least one agent if there is no bleeding. Cut-offs borrowed from cancer practice are aspirin down to about **10,000**, clopidogrel to about **30,000**, and **no ticagrelor or prasugrel below 50,000**. [Standard teaching]",
        "**Do not use platelet transfusion just to allow antiplatelets**; it does not last and may promote stent thrombosis. [Standard teaching]",
        "**Anticoagulants**: hold a DOAC or warfarin when platelets fall below about **50,000** or bleeding occurs. For a **mechanical valve**, admit and use titratable **unfractionated heparin** under cardiology care as counts allow. [Standard teaching]",
        "**Write a restart date** on the discharge slip. Forgotten antiplatelets after dengue recovery are a preventable cause of infarction. [Standard teaching]"
      ]
    },
    {
      heading: "Expanded dengue syndrome",
      points: [
        "**Heart**: myocarditis, conduction block, atrial fibrillation, pericardial effusion. Treat supportively, restrict fluid to need, use inotropes for low output and avoid negative inotropes. [Standard teaching]",
        "**Brain**: encephalopathy (shock, liver failure, low sodium, bleed) or true encephalitis. Check glucose and sodium first; CT if focal signs. **Defer lumbar puncture** while platelets are very low. [Standard teaching]",
        "**Liver**: AST usually exceeds ALT. INR above 1.5 with altered sensorium means **acute liver failure**; stop paracetamol, prevent hypoglycaemia and call a liver centre. [Standard teaching]",
        "**Kidney**: shock, rhabdomyolysis, haemolysis (check G6PD) or NSAID use. Match fluid to urine output; dialyse for the usual indications. [Standard teaching]",
        "**HLH**: fever beyond day 7-8, falling counts in all lines, enlarging spleen, very high ferritin (often above **10,000 ng/mL**). Refer; **dexamethasone 10 mg/m2/day** is the usual specialist treatment. [Standard teaching]",
        "**Others**: acalculous cholecystitis (do not rush to surgery), pancreatitis, Guillain-Barre syndrome, retinal bleed with sudden visual loss. [Standard teaching]"
      ]
    },
    {
      heading: "Monitoring, discharge, follow-up and prevention",
      points: [
        "**Shock**: vital signs every 15-30 minutes. **Critical phase without shock**: every 1-2 hours, urine output, haematocrit 4-6 hourly and a fluid balance chart. [Standard teaching]",
        "**Discharge** when afebrile **48 hours** without paracetamol, eating, good urine output, stable haematocrit, no breathlessness and platelets **rising above 50,000**. [Standard teaching]",
        "**After discharge**: CBC in 3-7 days. **Pregnancy**: growth scan in 2-4 weeks and delivery plan. **Cardiac**: weight, drugs and restart dates at 1 week. [Standard teaching]",
        "**Fatigue and low mood** may last for weeks in older adults; assess falls risk and nutrition. [Standard teaching]",
        "**Bite prevention**: long sleeves, daytime bed net for infants and resting patients, covered water stores, weekly source reduction. **DEET, picaridin and IR3535** may be used in pregnancy; avoid DEET under 2 months. [Standard teaching]",
        "**Dengue vaccine TAK-003** is live: do **not** give it in pregnancy, breastfeeding or significant immunosuppression. See the Dengue topic for its Indian approval. [Standard teaching]"
      ]
    },
    {
      heading: "Latest guideline updates",
      points: [
        "**WHO arboviral guideline, July 2025**: first integrated WHO guidance for dengue, chikungunya, Zika and yellow fever, covering both non-severe and severe care at all levels. [WHO 2025]",
        "Reported WHO 2025 advice for severe disease: **no corticosteroid, no immunoglobulin, platelets kept for active bleeding**, and perfusion-guided fluids. [WHO 2025]",
        "**National Guidelines 2023** replaced the older Indian text and carry separate chapters on children, high-risk groups and primary health centre care. [NCVBDC 2023]",
        "**Singapore's March 2026 national guideline** stresses atypical presentation and bacterial co-infection in older adults. [Singapore National Dengue Guideline 2026]",
        "**What has not changed**: evidence for delivery platelet targets and for antiplatelet cut-offs is still expert opinion, so record the discussion and the reasoning. [Standard teaching]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Opening line**: 'High-risk dengue is admitted even without warning signs because compensation is hidden or absent.' [Standard teaching]",
        "**Why are infants severe in primary infection?** Waning maternal IgG at 4-9 months causes antibody-dependent enhancement. [Standard teaching]",
        "**When do you deliver?** After the critical phase, unless for maternal rescue or an obstetric emergency. [Standard teaching]",
        "**When do you transfuse platelets for delivery?** At or during delivery, never the previous evening. [Standard teaching]",
        "**Common mistakes**: accepting a haematocrit of 40% at term as normal, applying a pulse pressure of 20 mmHg to an 80-year-old, giving 20 mL/kg to a patient with heart failure, and forgetting to restart clopidogrel. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "What changes in each high-risk group",
      columns: [
        "Group",
        "Why signs mislead",
        "Fluid change",
        "Special decision"
      ],
      rows: [
        [
          "Pregnancy",
          "Low baseline haematocrit and BP, fast pulse, hidden ascites",
          "Standard steps on pre-pregnancy weight",
          "Postpone delivery beyond the critical phase; observe newborn"
        ],
        [
          "Infant",
          "Low normal haematocrit, late hypotension",
          "10 mL/kg over 1 h; 20 mL/kg over 15-30 min if hypotensive; add glucose to maintenance",
          "Check glucose and sodium; continue breastfeeding"
        ],
        [
          "Elderly",
          "Afebrile, wide pulse pressure, beta-blocker",
          "Start low (2-3 mL/kg/h), review in 2 h",
          "Look for co-infection; stop nephrotoxic drugs"
        ],
        [
          "Heart disease",
          "Leak and failure can look alike",
          "250 mL aliquots, echo-guided, early vasopressor",
          "Daily antithrombotic decision with cardiologist"
        ]
      ]
    },
    {
      heading: "Drug table",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Paracetamol",
          "Adult 500 mg-1 g oral 6-hourly; infant 10-15 mg/kg 6-hourly",
          "While febrile; max 3-4 g/day, 2 g if frail or liver injury",
          "Liver toxicity; stop in liver failure"
        ],
        [
          "0.9% saline or Ringer lactate",
          "Ward 2-7 mL/kg/h by group; cardiac shock 250 mL aliquots",
          "24-48 h; stop as soon as drinking",
          "Pulmonary oedema, acidosis with saline"
        ],
        [
          "Furosemide",
          "20-40 mg IV; infant 0.5-1 mg/kg IV",
          "Single dose, repeat by response in recovery",
          "Worsens shock if given during leak"
        ],
        [
          "Noradrenaline",
          "0.05-0.1 microgram/kg/min IV, titrate",
          "Until MAP 65 mmHg or above",
          "Extravasation; central line preferred"
        ],
        [
          "Platelet concentrate",
          "1 adult dose IV at delivery or for major bleeding",
          "Effect lasts hours",
          "Overload, reaction; not for a count alone"
        ],
        [
          "Tranexamic acid (postpartum haemorrhage)",
          "1 g IV over 10 minutes within 3 h of birth",
          "Repeat once after 30 minutes if bleeding",
          "Thrombosis history; seizures with fast injection"
        ],
        [
          "Dexamethasone (dengue HLH only)",
          "10 mg/m2/day IV, specialist",
          "Taper by response",
          "Infection, high glucose; not for ordinary dengue"
        ]
      ]
    },
    {
      heading: "Dengue compared with its obstetric mimics",
      columns: [
        "Feature",
        "Dengue",
        "HELLP",
        "Acute fatty liver"
      ],
      rows: [
        [
          "Fever",
          "High, days 1-5",
          "Absent",
          "Usually absent"
        ],
        [
          "Blood pressure",
          "Normal or low",
          "Usually high",
          "Normal or mildly high"
        ],
        [
          "White cells",
          "Low",
          "Normal",
          "High"
        ],
        [
          "Haematocrit",
          "Rises with leak",
          "Falls with haemolysis",
          "Variable"
        ],
        [
          "Key test",
          "NS1, IgM",
          "LDH, schistocytes, urine protein",
          "Glucose, ammonia, INR"
        ],
        [
          "Delivery",
          "Postpone if possible",
          "Usually needed",
          "Urgent after stabilising"
        ]
      ]
    },
    {
      heading: "Antithrombotic plan in dengue (expert practice, individualise)",
      columns: [
        "Situation",
        "Falling platelets, no bleeding",
        "Bleeding",
        "Restart"
      ],
      rows: [
        [
          "Primary-prevention or pre-eclampsia aspirin",
          "Stop at diagnosis",
          "Stop",
          "After full recovery if still indicated"
        ],
        [
          "Stable coronary disease, old stent",
          "Hold below about 50,000",
          "Stop",
          "Above 50,000 and rising"
        ],
        [
          "Stent or ACS within 1 month",
          "Keep at least one agent if possible; cardiology daily",
          "Stop, urgent cardiology",
          "Earliest safe day, one agent first"
        ],
        [
          "Atrial fibrillation on DOAC",
          "Hold below about 50,000",
          "Stop, reverse if severe",
          "Above 50,000 and rising"
        ],
        [
          "Mechanical valve",
          "Admit; titratable heparin as counts allow",
          "Stop, specialist plan",
          "As early as safe"
        ]
      ]
    },
    {
      heading: "Is it leak or overload?",
      columns: [
        "Feature",
        "Leak with hypovolaemia",
        "Fluid overload"
      ],
      rows: [
        [
          "Timing",
          "Around defervescence, days 3-7",
          "Recovery, or after excess IV fluid"
        ],
        [
          "Limbs and pulse pressure",
          "Cold, narrow",
          "Warm, normal or wide"
        ],
        [
          "JVP and IVC",
          "Flat, collapsible",
          "Raised, plethoric"
        ],
        [
          "Haematocrit",
          "High or rising",
          "Low or falling"
        ],
        [
          "Action",
          "Small crystalloid bolus",
          "Stop IV fluid, furosemide, oxygen"
        ]
      ]
    }
  ],
  redFlags: [
    "Cold limbs, capillary refill above 2 seconds or pulse pressure narrowing from the patient's own baseline.",
    "Pregnant woman with dengue and labour, vaginal bleeding, reduced fetal movements or severe abdominal pain.",
    "Infant who refuses feeds, is drowsy, has a seizure or has passed no urine for 6 hours.",
    "Older adult with new confusion, a fall, or systolic BP more than 40 mmHg below usual.",
    "Breathlessness, raised JVP or new crackles during IV fluid.",
    "Chest pain, arrhythmia or syncope, especially after stopping antiplatelets.",
    "Black stools, heavy bleeding or a falling haematocrit with persistent shock.",
    "Fever beyond day 7-8 with falling counts and enlarging spleen (HLH or co-infection)."
  ],
  pearls: [
    "**Risk condition = at least Group B**, even with no warning sign.",
    "**P-I-E-H**: Pregnancy, Infant, Elderly, Heart - the four who hide shock.",
    "Compare with **the patient's own baseline**, not a textbook number.",
    "At term a haematocrit of **40% is high**, not normal.",
    "**Deliver after the dip**: wait for the critical phase to pass.",
    "Platelets go in **with the knife, not the night before**.",
    "In heart disease, **250 mL and look again**.",
    "Every antiplatelet stopped needs a **written restart date**."
  ],
  theory: [
    {
      id: "infectious-fever-dengue-high-risk-groups-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "A 28-year-old woman at 36 weeks of gestation has fever for 4 days, positive NS1 and platelets of 48,000/microlitre. Discuss assessment, fluid management, timing of delivery and care of the newborn.",
      openingLines: [
        "Dengue in pregnancy is high-risk dengue and needs admission even without warning signs, because pregnancy haemodilution hides plasma leak.",
        "At day 4 she is entering the critical phase, so the aim is to support her through it and avoid delivery until it is over."
      ],
      answer: [
        {
          heading: "Why she is high risk",
          points: [
            "Low baseline haematocrit, tachycardia and low BP hide leak.",
            "Bleeding risk if labour coincides with the platelet nadir; risk of fetal distress and vertical transmission."
          ]
        },
        {
          heading: "Assessment",
          points: [
            "Day of illness, warning signs, fetal movements, contractions, bleeding.",
            "Baseline BP and haematocrit from the antenatal card; capillary refill, pulse pressure, chest, uterus, fetal heart.",
            "CBC with haematocrit 4-6 hourly, LFT, creatinine, glucose, coagulation, cross-match, malaria test, urine protein, LDH; ultrasound."
          ]
        },
        {
          heading: "Exclude mimics",
          points: [
            "HELLP: hypertension, haemolysis, no fever.",
            "Acute fatty liver: hypoglycaemia, high INR; malaria and sepsis."
          ]
        },
        {
          heading: "Treatment",
          points: [
            "Paracetamol only; oral fluids; stop low-dose aspirin; no NSAID or IM injection.",
            "If poor intake or rising haematocrit: isotonic crystalloid on pre-pregnancy weight, stepped down with 2-4 hourly review.",
            "No prophylactic platelets for a count of 48,000 alone."
          ]
        },
        {
          heading: "Delivery",
          points: [
            "Avoid induction and elective caesarean in the critical phase.",
            "If labour or emergency: tertiary unit, vaginal birth preferred, platelets at or during delivery, target above 50,000 for caesarean.",
            "PPH plan: IV oxytocin, tranexamic acid 1 g IV, red cells ready."
          ]
        },
        {
          heading: "Newborn and follow-up",
          points: [
            "Observe baby in hospital; platelets and NS1 if febrile or unwell; continue breastfeeding.",
            "Mother: discharge 48 hours after fever ends with rising platelets; growth scan if undelivered."
          ]
        }
      ],
      mustDraw: [
        "Table comparing dengue, HELLP and acute fatty liver",
        "Flow chart: day of illness to delivery decision"
      ],
      markSplit: [
        {
          part: "Risk and assessment",
          marks: 3
        },
        {
          part: "Fluid and drug treatment",
          marks: 3
        },
        {
          part: "Delivery planning",
          marks: 2.5
        },
        {
          part: "Newborn and follow-up",
          marks: 1.5
        }
      ],
      keywords: [
        "critical phase",
        "haemodilution",
        "platelets at delivery",
        "vertical transmission",
        "HELLP"
      ]
    },
    {
      id: "infectious-fever-dengue-high-risk-groups-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on managing antiplatelet therapy and fluids in a patient with heart disease who develops dengue.",
      openingLines: [
        "Heart disease makes dengue doubly dangerous: the patient tolerates neither hypovolaemia nor the fluid used to correct it.",
        "No dengue-specific trial sets an antiplatelet cut-off, so the plan is individual and reviewed daily with cardiology."
      ],
      answer: [
        {
          heading: "Admission and monitoring",
          points: [
            "Admit without waiting for warning signs; ECG, troponin, echo, haematocrit 4-6 hourly, fluid balance and daily weight."
          ]
        },
        {
          heading: "Fluids",
          points: [
            "Oral if possible; low starting rate.",
            "In shock 250 mL crystalloid over 15-30 minutes, reassess, early noradrenaline.",
            "Stop fluid and give furosemide when overloaded in recovery."
          ]
        },
        {
          heading: "Antiplatelets",
          points: [
            "Primary prevention: stop.",
            "Stable disease: hold below about 50,000 or with bleeding.",
            "Recent stent: keep at least one agent if not bleeding; avoid ticagrelor and prasugrel below 50,000."
          ]
        },
        {
          heading: "Restart and counsel",
          points: [
            "Restart when above 50,000 and rising; write the date.",
            "Return for chest pain, black stool or breathlessness."
          ]
        }
      ],
      mustDraw: [
        "Table: antithrombotic plan by indication"
      ],
      markSplit: [
        {
          part: "Monitoring and fluids",
          marks: 2
        },
        {
          part: "Antiplatelet plan",
          marks: 2
        },
        {
          part: "Restart and counselling",
          marks: 1
        }
      ],
      keywords: [
        "stent thrombosis",
        "50,000",
        "250 mL aliquots",
        "furosemide"
      ]
    }
  ],
  mcqs: [
    {
      id: "infectious-fever-dengue-high-risk-groups-q1",
      stem: "A woman at 34 weeks has dengue, day 5, temperature now normal, haematocrit 41% (booking value 32%), BP 100/70 mmHg and cool hands. What is the best interpretation?",
      options: [
        "Normal findings of late pregnancy",
        "Significant plasma leak needing urgent treatment",
        "Recovery phase, suitable for discharge",
        "Iron-induced rise in haematocrit"
      ],
      answer: 1,
      explanation: "A rise from 32% to 41% is more than 20% above her baseline and, with cool hands just after defervescence, means plasma leak in the critical phase. The absolute value looks normal only by non-pregnant standards. Recovery would show a falling haematocrit with warm limbs, and iron does not cause this over days.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-dengue-high-risk-groups-q2",
      stem: "Why can a 6-month-old infant develop severe dengue during a first infection?",
      options: [
        "Waning maternal IgG enhances viral entry into cells",
        "Infants cannot make any IgM",
        "Maternal IgM crosses the placenta",
        "Breast milk carries a large viral load"
      ],
      answer: 0,
      explanation: "Maternal anti-dengue IgG falls to sub-neutralising levels at about 4-9 months and helps virus enter Fc-receptor-bearing cells, called antibody-dependent enhancement. Infants do make IgM, IgM does not cross the placenta, and breast milk is not the explanation for severe infant disease.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-dengue-high-risk-groups-q3",
      stem: "A woman at 38 weeks with dengue needs an emergency caesarean; platelets are 32,000/microlitre. When should platelets be given?",
      options: [
        "The evening before surgery",
        "Only if she bleeds after surgery",
        "At or during the operation",
        "24 hours after delivery"
      ],
      answer: 2,
      explanation: "Transfused platelets survive only a few hours in acute dengue, so they are given at or during delivery to cover the incision. Giving them the evening before wastes the effect, and waiting for haemorrhage at this count before major surgery is unsafe.",
      difficulty: "easy"
    },
    {
      id: "infectious-fever-dengue-high-risk-groups-q4",
      stem: "A 72-year-old man with ejection fraction 30% has dengue with cold limbs, BP 88/60 mmHg, clear lungs and a flat JVP. What is the best first fluid step?",
      options: [
        "No fluid; give furosemide 40 mg",
        "2 litres of saline over 30 minutes",
        "5% dextrose at 100 mL/hour",
        "250 mL isotonic crystalloid over 15-30 minutes, then reassess"
      ],
      answer: 3,
      explanation: "Cold limbs with a flat JVP and clear lungs mean hypovolaemia, so he needs volume, but in small aliquots with reassessment and early vasopressor because his ventricle is weak. Furosemide would deepen shock, 2 litres risks pulmonary oedema, and dextrose does not stay in the circulation.",
      difficulty: "hard"
    },
    {
      id: "infectious-fever-dengue-high-risk-groups-q5",
      stem: "A 60-year-old man with stable angina and a stent placed 5 years ago takes aspirin 75 mg. On day 5 of dengue his platelets fall from 90,000 to 38,000/microlitre without bleeding. What is the most appropriate step?",
      options: [
        "Transfuse platelets and continue aspirin",
        "Add clopidogrel to protect the stent",
        "Hold aspirin and plan a restart when platelets recover",
        "Stop aspirin for life"
      ],
      answer: 2,
      explanation: "With an old stent and stable disease the short-term thrombotic risk is low, so aspirin is held while platelets are falling below about 50,000 and restarted on recovery. Platelets are not transfused to permit aspirin, adding clopidogrel increases bleeding, and lifelong stopping would remove proven secondary prevention.",
      difficulty: "moderate"
    }
  ],
  references: [
    "National Guidelines for Clinical Management of Dengue Fever, NCVBDC, MoHFW, 2023",
    "WHO guidelines for clinical management of arboviral diseases: dengue, chikungunya, Zika and yellow fever, 2025",
    "WHO Handbook for Clinical Management of Dengue, 2012",
    "FOGSI guidance on dengue in pregnancy, 2014",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "CDC. Clinical Care of Dengue (web page)",
    "Singapore National Dengue Clinical Guideline, March 2026"
  ]
});
// </infectious-fever-dengue-high-risk-groups>
// <infectious-fever-herpes-zoster-adult>
topics.push({
  id: "infectious-fever-herpes-zoster-adult",
  title: "Herpes Zoster and Its Prevention",
  oneLiner: "**Herpes zoster (shingles)** is **reactivation of latent varicella-zoster virus** in a sensory ganglion, giving a **painful, unilateral, dermatomal vesicular rash**; treat with an **oral antiviral within 72 hours** plus proper analgesia, look for eye, ear, motor and disseminated disease, and prevent it with **two doses of recombinant zoster vaccine**.",
  frequency: "core",
  keywords: [
    "herpes zoster",
    "shingles",
    "varicella-zoster virus",
    "VZV",
    "dermatomal rash",
    "zoster sine herpete",
    "valaciclovir",
    "acyclovir",
    "famciclovir",
    "postherpetic neuralgia",
    "PHN",
    "disseminated zoster",
    "Ramsay Hunt syndrome",
    "Hutchinson sign",
    "recombinant zoster vaccine",
    "Shingrix",
    "RZV",
    "VZIG",
    "Tzanck smear",
    "immunocompromised zoster"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Herpes zoster** is reactivation of **varicella-zoster virus (VZV)** that has stayed latent in dorsal root or cranial nerve ganglia since chickenpox. [Standard teaching]",
        "Lifetime risk is about **1 in 3**; incidence is roughly **3-5 per 1,000 person-years** overall and near **10 per 1,000** in the eighth decade. [Standard teaching]",
        "In the tropics chickenpox is often caught later than in temperate countries, so Indian adults include both people with **latent virus** and some still **non-immune** to varicella. [Standard teaching]",
        "India has no national zoster registry; most Indian figures are dermatology-clinic series, so quote them as hospital data, not population incidence. [Standard teaching]",
        "Zoster is **not caught from zoster**. It is the patient's own virus. A non-immune contact of the blisters develops **chickenpox**. [Minnesota Department of Health zoster guidance]",
        "Eye disease is covered in the Herpes Zoster Ophthalmicus topic, chronic pain in the Neuropathic Pain topic, and the virus family in the Herpes viruses topic. [Standard teaching]"
      ]
    },
    {
      heading: "Causes and risk factors",
      points: [
        "**Age above 50** is the strongest risk factor, because VZV-specific T-cell immunity falls while antibody persists. [Standard teaching]",
        "**Immunosuppression**: HIV, lymphoma, leukaemia, transplant, chemotherapy, long-term steroid and especially **JAK inhibitors**. [Standard teaching]",
        "**Chronic disease**: diabetes, CKD, COPD, rheumatoid arthritis, SLE and inflammatory bowel disease raise the risk modestly. [Standard teaching]",
        "Other triggers: physical trauma to the dermatome, recent COVID-19, severe stress, female sex and family history. [Standard teaching]",
        "**Varicella before birth or in infancy** explains zoster in a healthy child; it does not by itself mean immune deficiency. [Standard teaching]",
        "**Offer an HIV test** in zoster below 50 years, and in any multidermatomal, recurrent, necrotic or disseminated case. Do not launch a blind cancer search in a well person. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology",
      points: [
        "After varicella the virus travels along sensory nerves and becomes **latent in ganglion neurons**; cell-mediated immunity keeps it silent. [Standard teaching]",
        "When T-cell control weakens, virus replicates in the ganglion, causing **haemorrhagic inflammation and neuronal death**. This is the **prodromal pain** before any rash. [Standard teaching]",
        "Virus then moves down the sensory nerve to skin, producing grouped vesicles limited to **one dermatome that stops at the midline**. [Standard teaching]",
        "**Antivirals only stop replication**, which is mostly over after 3-4 days in a healthy host. This explains the **72-hour window** and why the window does not apply when new vesicles are still forming or immunity is poor. [Standard teaching]",
        "**Postherpetic neuralgia (PHN)** follows loss of large fibres, sensitised nociceptors and dorsal horn change, so it responds to gabapentinoids and tricyclics rather than to antivirals. [Standard teaching]",
        "Spread to the **anterior horn** gives segmental weakness; spread to **cerebral arteries** gives VZV vasculopathy and stroke; viraemia gives dissemination. [Standard teaching]",
        "The recombinant vaccine pairs **glycoprotein E with the AS01B adjuvant** to rebuild CD4 T-cell immunity, which is why it still works in older adults. [Standard teaching]"
      ]
    },
    {
      heading: "Classification that examiners ask",
      points: [
        "**By phase**: prodromal (1-5 days), acute eruptive (new vesicles 3-5 days, crusts by 7-10 days, heals in 2-4 weeks), and chronic (PHN). [Standard teaching]",
        "**By extent**: localised (one dermatome, or two adjacent), **multidermatomal** (three or more), and **disseminated**. [Standard teaching]",
        "**Disseminated zoster** is usually defined as **more than 20 vesicles outside the primary and adjacent dermatomes**, or visceral involvement. [Standard teaching]",
        "**By site**: thoracic (about half), cranial (trigeminal, geniculate), cervical, lumbar and sacral. [Standard teaching]",
        "**By host**: immunocompetent or immunocompromised. This decides isolation and the route of treatment. [Standard teaching]",
        "**Zoster sine herpete** is dermatomal pain without rash, proved by VZV PCR or serology; it is a diagnosis for specialists, not for every radicular pain. [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history",
      points: [
        "**Prodrome**: burning, stabbing or itching pain with tingling in one dermatome for **1-5 days**, sometimes with malaise and headache. [Standard teaching]",
        "Prodromal pain is often mistaken for **angina, cholecystitis, renal colic, sciatica or toothache**. Look at the skin and tell the patient to return if blisters appear. [Standard teaching]",
        "**Allodynia**: clothing or a fan's breeze hurts. This suggests a higher risk of PHN. [Standard teaching]",
        "Ask **date of first vesicle**, new lesions today, eye or ear symptoms, weakness, headache, and difficulty in passing urine. [Standard teaching]",
        "Ask about **immune status, kidney disease and pregnancy**, and list household contacts who are pregnant, newborn, immunosuppressed or never had chickenpox. [Standard teaching]",
        "**Atypical**: older or immunosuppressed patients may have haemorrhagic, necrotic or persistent warty lesions, or few vesicles with severe pain. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings",
      points: [
        "**Grouped vesicles on a red base in a band, stopping at the midline**, at different stages: macule, papule, vesicle, pustule, crust. [Standard teaching]",
        "On **brown skin** erythema may be faint and look violaceous; rely on grouping, distribution and tenderness. [Standard teaching]",
        "**Hutchinson sign**: vesicles on the tip or side of the nose show nasociliary involvement and predict eye disease. Refer the same day. [Standard teaching]",
        "**Ramsay Hunt**: facial palsy with vesicles in the ear canal, pinna or palate, often with vertigo and hearing loss. [Standard teaching]",
        "**Sacral zoster (S2-4)**: perineal vesicles with **retention of urine or constipation**; palpate the bladder. [Standard teaching]",
        "**Motor testing** of the same myotome: abdominal wall bulge, foot drop or deltoid weakness occurs in about 1-5%. [Standard teaching]",
        "**Count lesions outside the dermatome** and check temperature, chest, neck stiffness and mental state for dissemination. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Zosteriform herpes simplex**: recurrent at the same site, usually less pain, often perioral or genital. PCR separates them. [Standard teaching]",
        "**Contact dermatitis**, including Paederus (blister beetle) dermatitis in the Indian monsoon: linear burn-like lesions, no neuralgia, crosses dermatomes. [Standard teaching]",
        "**Bullous impetigo and cellulitis**: honey crust or spreading warmth without grouped vesicles. [Standard teaching]",
        "**Varicella**: bilateral, central, itchy crops, not one dermatome. [Standard teaching]",
        "**Mpox**: firm, deep, umbilicated lesions at the same stage with lymph nodes; test if there is exposure. [Standard teaching]",
        "**Pain before the rash**: do an ECG for chest pain at risk age before calling it zoster. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations",
      points: [
        "**Classic zoster is a clinical diagnosis**; no test is needed before treatment. [Standard teaching]",
        "**VZV PCR from vesicle fluid or the base of an unroofed lesion** is the best test for atypical, recurrent or disseminated disease; crusts can also be used. [Standard teaching]",
        "**Tzanck smear** shows multinucleated giant cells, is quick and cheap, but **cannot separate VZV from HSV**. [Standard teaching]",
        "**Serology is of little use** in acute zoster because most adults already have IgG. IgG is useful to define immunity in an exposed contact. [Standard teaching]",
        "**Baseline**: creatinine in the elderly, CKD or high-dose therapy; glucose; HIV test as indicated. [Standard teaching]",
        "**Severe or disseminated disease**: CBC, LFT, creatinine, chest X-ray, and CSF VZV PCR with MRI if there are neurological signs. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD - antivirals",
      points: [
        "**Start within 72 hours of rash** in: age 50 or above, moderate or severe pain or rash, non-truncal site, and **every** immunocompromised or cranial case. Many clinicians treat all adults seen in time because it is safe. [Standard teaching]",
        "**After 72 hours** still treat if **new vesicles are appearing**, or if the patient is immunocompromised or has eye, ear or neurological disease. [Standard teaching]",
        "**Valaciclovir 1 g orally three times daily for 7 days** is preferred for simple dosing and better absorption. [Standard teaching]",
        "**Famciclovir 500 mg orally three times daily for 7 days** (some Indian labels use 250 mg) is equivalent. [Standard teaching]",
        "**Acyclovir 800 mg orally five times daily for 7-10 days** is the cheapest and most widely available choice. Give at 4-hourly intervals while awake, with good fluids. [Standard teaching]",
        "**Benefit**: faster healing and shorter acute pain. Antivirals have **not been shown reliably to prevent PHN**. [Standard teaching]",
        "**Topical acyclovir has no role** in zoster. [Standard teaching]",
        "**Steroids** do not prevent PHN and are not routine. Reserve them for Ramsay Hunt, VZV vasculopathy or specialist eye indications, always with an antiviral. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD - pain and skin care",
      points: [
        "**Mild pain**: paracetamol **1 g orally 6-8 hourly** (maximum 3-4 g/day); add an NSAID for a few days if kidneys and stomach allow. [Standard teaching]",
        "**Moderate to severe pain**: add **tramadol 50 mg orally 6-8 hourly** for a short course, or start a neuropathic agent early. [Standard teaching]",
        "**Gabapentin 300 mg at night**, increase every 2-3 days to 300 mg three times daily and then as needed up to **1,800-3,600 mg/day**; or **pregabalin 75 mg at night to twice daily**, up to 300 mg/day. [Standard teaching]",
        "**Amitriptyline 10-25 mg at night** helps sleep and pain; avoid in recent infarction, heart block, glaucoma, prostatism and frail older adults. **Nortriptyline** is better tolerated. [Standard teaching]",
        "**Lidocaine 5% plaster** is for **intact skin only**, up to 12 hours in 24; do not apply on open blisters. [Standard teaching]",
        "**Skin care**: wash gently, keep dry, use a loose non-stick dressing. Avoid ink, toothpaste, herbal pastes and topical steroid or antibiotic mixtures. [Standard teaching]",
        "**Secondary bacterial infection** (spreading warmth, pus, fever): treat as skin infection, for example **cefalexin 500 mg orally 6-hourly for 5-7 days**. [Standard teaching]"
      ]
    },
    {
      heading: "Disseminated and complicated disease - IPD",
      points: [
        "**Admit** disseminated or visceral zoster, severe immunosuppression, CNS signs, retinal disease, inability to take tablets or dehydration. [Standard teaching]",
        "**IV acyclovir 10 mg/kg every 8 hours** (over 1 hour, well hydrated) until no new lesions and clear improvement, then oral to complete **10-14 days**. [Standard teaching]",
        "**VZV encephalitis or vasculopathy**: IV acyclovir 10-15 mg/kg 8-hourly for about **14 days**; vasculopathy often has added prednisolone for 5 days. [Standard teaching]",
        "**Monitor** creatinine and urine output daily; crystal nephropathy is prevented by slow infusion and fluids. Confusion or myoclonus suggests **acyclovir neurotoxicity**, especially in CKD. [Standard teaching]",
        "**Isolation for disseminated zoster**: **airborne plus contact precautions until all lesions are crusted**. [Minnesota Department of Health zoster guidance]",
        "**Localised zoster in an immunocompromised inpatient**: use airborne and contact precautions **until dissemination is excluded**. [Minnesota Department of Health zoster guidance]",
        "**Reduce immunosuppression** where possible with the treating specialist. **Acyclovir-resistant VZV** (no response after about 10 days, usually advanced HIV) needs foscarnet. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations",
      points: [
        "**CKD - valaciclovir**: 1 g 12-hourly at creatinine clearance **30-49 mL/min**, 1 g daily at **10-29**, 500 mg daily **below 10**. [Standard teaching]",
        "**CKD - oral acyclovir**: 800 mg 8-hourly at **10-25 mL/min**, 800 mg 12-hourly **below 10**. Reduce gabapentin and pregabalin too. [Standard teaching]",
        "**Pregnancy**: maternal zoster does not carry the fetal risk of primary varicella because maternal IgG is present. Oral **acyclovir or valaciclovir** may be used; avoid NSAIDs after 20 weeks. [Standard teaching]",
        "**Breastfeeding** continues if no lesion is on the breast; cover other lesions. [Standard teaching]",
        "**HIV**: zoster can appear at any CD4 count and as **IRIS** soon after ART starts. Treat for 7-10 days or until healed, and continue ART. [Standard teaching]",
        "**Children**: usually mild; treat if immunosuppressed, cranial or severe. **Avoid aspirin** (Reye syndrome). [Standard teaching]",
        "**Elderly**: review drugs, falls risk with gabapentinoids or tricyclics, hydration, and offer the vaccine after recovery. [Standard teaching]"
      ]
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**PHN** is pain persisting **90 days or more after rash onset**; it affects about **10-20%**, rising steeply with age. [Standard teaching]",
        "**PHN predictors**: older age, severe prodrome, severe acute pain, extensive rash and eye involvement. [Standard teaching]",
        "**Eye**: keratitis, uveitis and acute retinal necrosis. **Ear**: facial palsy and deafness. [Standard teaching]",
        "**Neurological**: meningitis, encephalitis, myelitis, segmental paresis, Guillain-Barre syndrome. [Standard teaching]",
        "**Vascular**: stroke risk rises for weeks to months, highest after ophthalmic zoster. New focal deficit after zoster needs urgent imaging. [Standard teaching]",
        "**Recurrence** is about 5-6% over 8 years in healthy people and more in immunosuppression. Mortality is low except in visceral disease. [Standard teaching]"
      ]
    },
    {
      heading: "Contacts, referral and follow-up",
      points: [
        "**Infectious period**: from appearance of vesicles until all are **dry and crusted**; not during the prodrome. [Minnesota Department of Health zoster guidance]",
        "**Cover the rash, wash hands, do not share towels**. A person with covered localised disease can usually work, except with newborns, pregnant or immunosuppressed people. [Standard teaching]",
        "**Healthcare workers with disseminated zoster**, or immunocompromised workers until dissemination is excluded, stay off work until lesions crust. [CDC healthcare personnel guidance]",
        "**Non-immune pregnant or immunocompromised contact**: check history and VZV IgG urgently. **Varicella-zoster immune globulin is given as soon as possible, within 10 days** of exposure. [California Department of Public Health]",
        "If immune globulin is unavailable, a common alternative is **acyclovir 800 mg four to five times daily (or valaciclovir 1 g three times daily) for 7 days starting day 7 after exposure**. [Standard teaching]",
        "**Healthy non-immune contact**: varicella vaccine within **3-5 days** of exposure, not in pregnancy or severe immunosuppression. [Standard teaching]",
        "**Refer the same day**: eye or nose-tip lesions, ear lesions with facial weakness, dissemination, CNS signs, urinary retention. [Standard teaching]",
        "**Review** at 3-7 days (new lesions, pain, infection), at 4 weeks and at 3 months for PHN. [Standard teaching]"
      ]
    },
    {
      heading: "Prevention: recombinant zoster vaccine and latest updates",
      points: [
        "**Recombinant zoster vaccine (RZV, Shingrix)**: **0.5 mL IM in the deltoid, 2 doses 2-6 months apart**. Do not restart the series if the gap exceeds 6 months. [CDC RZV considerations]",
        "**India**: launched in **April 2023 for adults 50 years and above**. It is self-paid and not in the national schedule; check the current label before using it in a younger adult. [GSK India 2023]",
        "**Immunocompromised adults from 19 years**: recommended in the USA, with the second dose possible at **1-2 months**. The European label covers at-risk adults from 18 years. [CDC RZV considerations]",
        "**Efficacy** in the pivotal trials was about **97% from 50 years** and **about 90% from 70 years**; it wanes slowly, with useful protection beyond 10 years. [Standard teaching]",
        "**Give it despite** past zoster, past varicella, unknown history or earlier live zoster vaccine. Do **not** test IgG first. Wait until the acute episode has settled. [Standard teaching]",
        "**Defer** in acute zoster, moderate or severe acute illness and pregnancy. **Contraindication**: severe allergy to a component. It is not a treatment for zoster or PHN. [Standard teaching]",
        "**Counsel**: sore arm, fatigue, myalgia and fever for 1-3 days are common. **Guillain-Barre syndrome** is a rare reported risk, a few cases per million doses. [Standard teaching]",
        "**Dementia signal**: in Wales, **live** zoster vaccination was followed by a **3.5 percentage point (about 20% relative) fall** in new dementia over 7 years. It is a natural experiment on the live vaccine, so it is not yet an indication. [Eyting, Nature 2025]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Opening line**: 'Zoster is reactivation, not reinfection, of VZV due to falling cell-mediated immunity.' [Standard teaching]",
        "**Can zoster give someone zoster?** No; it can give a non-immune person chickenpox. [Standard teaching]",
        "**Do antivirals prevent PHN?** Not reliably. **Vaccination does**, by preventing zoster. [Standard teaching]",
        "**Which patients are treated after 72 hours?** New lesions, immunocompromised, eye, ear or CNS disease. [Standard teaching]",
        "**Common mistakes**: topical acyclovir, full valaciclovir dose in CKD, steroid alone, lidocaine plaster on open vesicles, and missing the nose-tip lesion. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Drug table",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Valaciclovir",
          "1 g oral three times daily",
          "7 days; longer if immunocompromised",
          "Headache, nausea; confusion in CKD unless reduced"
        ],
        [
          "Famciclovir",
          "500 mg oral three times daily",
          "7 days",
          "Headache, nausea; reduce in CKD"
        ],
        [
          "Acyclovir oral",
          "800 mg five times daily",
          "7-10 days",
          "Nausea; poor adherence; reduce in CKD"
        ],
        [
          "Acyclovir IV",
          "10 mg/kg every 8 h over 1 h",
          "Until improving, total 10-14 days",
          "Crystal nephropathy, neurotoxicity, phlebitis"
        ],
        [
          "Gabapentin",
          "300 mg at night, then 300 mg three times daily, up to 3,600 mg/day",
          "Titrate every 2-3 days; taper off",
          "Sedation, falls, oedema; reduce in CKD"
        ],
        [
          "Pregabalin",
          "75 mg oral at night to twice daily, up to 300 mg/day",
          "Titrate weekly",
          "Dizziness, weight gain, misuse; reduce in CKD"
        ],
        [
          "Amitriptyline",
          "10-25 mg oral at night",
          "Increase slowly to 50-75 mg",
          "Dry mouth, retention, arrhythmia; caution in elderly"
        ],
        [
          "Lidocaine 5% plaster",
          "1-3 plasters on intact skin",
          "12 h on, 12 h off",
          "Local irritation; not on open lesions"
        ]
      ]
    },
    {
      heading: "Classification by extent",
      columns: [
        "Type",
        "Definition",
        "Isolation",
        "Treatment"
      ],
      rows: [
        [
          "Localised, healthy host",
          "1 dermatome or 2 adjacent",
          "Standard precautions, cover lesions",
          "Oral antiviral 7 days"
        ],
        [
          "Localised, immunocompromised",
          "Same, weak host",
          "Airborne and contact until dissemination excluded",
          "Oral with close review, or IV if severe"
        ],
        [
          "Disseminated",
          "More than 20 vesicles outside primary and adjacent dermatomes, or visceral",
          "Airborne and contact until crusted",
          "IV acyclovir, admit"
        ]
      ]
    },
    {
      heading: "Differential diagnosis",
      columns: [
        "Condition",
        "Distribution",
        "Pain",
        "Clue"
      ],
      rows: [
        [
          "Herpes zoster",
          "One dermatome, stops at midline",
          "Burning, before rash",
          "Grouped vesicles"
        ],
        [
          "Herpes simplex",
          "Perioral, genital, any small area",
          "Mild tingling",
          "Recurs at the same site"
        ],
        [
          "Paederus dermatitis",
          "Linear, exposed skin, 'kissing' lesions",
          "Burning at the site",
          "Monsoon, insect, no neuralgia"
        ],
        [
          "Varicella",
          "Bilateral, trunk first",
          "Itch",
          "Lesions in all stages"
        ],
        [
          "Bullous impetigo",
          "Any site",
          "Little",
          "Honey crust, child"
        ]
      ]
    },
    {
      heading: "Exposed contact: what to do",
      columns: [
        "Contact",
        "First step",
        "Action"
      ],
      rows: [
        [
          "Past chickenpox or 2 vaccine doses",
          "History is enough if immunocompetent",
          "Reassure"
        ],
        [
          "Pregnant, no immunity known",
          "Urgent VZV IgG",
          "If negative, immune globulin within 10 days or oral antiviral from day 7"
        ],
        [
          "Severely immunocompromised",
          "IgG if quick; specialist call",
          "Immune globulin or antiviral"
        ],
        [
          "Healthy, non-immune",
          "Exclude pregnancy",
          "Varicella vaccine within 3-5 days"
        ],
        [
          "Newborn",
          "Ask mother's immunity",
          "Paediatric advice the same day"
        ]
      ]
    },
    {
      heading: "Recombinant and live zoster vaccines",
      columns: [
        "Feature",
        "Recombinant (RZV)",
        "Live (ZVL)"
      ],
      rows: [
        [
          "Content",
          "Glycoprotein E with AS01B",
          "Attenuated Oka virus"
        ],
        [
          "Doses",
          "2 IM, 2-6 months apart",
          "1 SC"
        ],
        [
          "Efficacy",
          "About 90-97%",
          "About 50%, falls with age"
        ],
        [
          "Immunocompromised",
          "Can be given",
          "Contraindicated"
        ],
        [
          "Status",
          "Current choice",
          "Withdrawn in many countries"
        ]
      ]
    }
  ],
  redFlags: [
    "Vesicles on the forehead, eyelid or tip of the nose, or a red or painful eye.",
    "Ear vesicles with facial weakness, vertigo or hearing loss.",
    "More than 20 vesicles outside the main and adjacent dermatomes.",
    "Headache with confusion, neck stiffness, seizure or focal weakness.",
    "Breathlessness, jaundice or severe abdominal pain in an immunosuppressed patient.",
    "Retention of urine, saddle numbness or leg weakness.",
    "Black, necrotic or non-healing lesions beyond 10 days of treatment.",
    "New confusion while taking acyclovir or valaciclovir in kidney disease."
  ],
  pearls: [
    "**Zoster is reactivation, chickenpox is infection.**",
    "**72 hours** is a target, not a wall: treat later if new vesicles, weak immunity, eye, ear or CNS disease.",
    "**Valaciclovir 1 g x 3 x 7**: one gram, three times, seven days.",
    "**Nose tip = eye today** (Hutchinson sign).",
    "**Twenty outside** the dermatome = disseminated.",
    "**PHN = 90 days** or more.",
    "Tzanck smear says 'herpes group', **not which herpes**.",
    "**RZV: 50 years, 2 doses, 2-6 months**, not live.",
    "Young adult with zoster: **offer an HIV test**."
  ],
  theory: [
    {
      id: "infectious-fever-herpes-zoster-adult-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "A 62-year-old man with diabetes has burning pain in the left chest for 3 days and grouped vesicles in a band since yesterday. Discuss the diagnosis, management, complications and prevention of herpes zoster.",
      openingLines: [
        "Herpes zoster is reactivation of latent varicella-zoster virus in a sensory ganglion, producing a painful unilateral dermatomal vesicular eruption.",
        "He is within the 72-hour treatment window and, at 62 years with diabetes, has an increased risk of postherpetic neuralgia."
      ],
      answer: [
        {
          heading: "Diagnosis",
          points: [
            "Clinical: dermatomal grouped vesicles, stops at the midline, prodromal pain.",
            "ECG because of chest pain at risk age; PCR only if atypical.",
            "Creatinine, glucose; offer HIV test if indicated."
          ]
        },
        {
          heading: "Assess severity",
          points: [
            "Count lesions outside the dermatome; check eye, ear, motor power, bladder and CNS."
          ]
        },
        {
          heading: "Antiviral",
          points: [
            "Valaciclovir 1 g three times daily for 7 days, or acyclovir 800 mg five times daily for 7-10 days.",
            "Adjust to creatinine clearance; IV acyclovir 10 mg/kg 8-hourly if disseminated."
          ]
        },
        {
          heading: "Pain and skin",
          points: [
            "Paracetamol, short tramadol course, early gabapentin 300 mg at night titrated.",
            "Clean loose dressing; no topical acyclovir; no routine steroid."
          ]
        },
        {
          heading: "Complications",
          points: [
            "PHN (90 days or more), eye disease, Ramsay Hunt, motor paresis, stroke, bacterial infection, dissemination."
          ]
        },
        {
          heading: "Contacts and follow-up",
          points: [
            "Cover until crusted; avoid non-immune pregnant women, newborns and immunosuppressed people.",
            "Review at 3-7 days, 4 weeks and 3 months."
          ]
        },
        {
          heading: "Prevention",
          points: [
            "Recombinant zoster vaccine, 2 IM doses 2-6 months apart from 50 years, after recovery."
          ]
        }
      ],
      mustDraw: [
        "Flow chart: rash to antiviral decision with the 72-hour branch",
        "Drug table with renal doses"
      ],
      markSplit: [
        {
          part: "Diagnosis and severity",
          marks: 2.5
        },
        {
          part: "Antiviral and pain treatment",
          marks: 4
        },
        {
          part: "Complications",
          marks: 1.5
        },
        {
          part: "Contacts and vaccine",
          marks: 2
        }
      ],
      keywords: [
        "72 hours",
        "valaciclovir",
        "PHN",
        "disseminated",
        "recombinant zoster vaccine"
      ]
    },
    {
      id: "infectious-fever-herpes-zoster-adult-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on the recombinant zoster vaccine.",
      openingLines: [
        "The recombinant zoster vaccine is a non-live, adjuvanted glycoprotein E vaccine that restores T-cell immunity to varicella-zoster virus.",
        "It prevents zoster and therefore postherpetic neuralgia."
      ],
      answer: [
        {
          heading: "Who",
          points: [
            "Adults 50 years and above in India (launched 2023).",
            "Immunocompromised adults from 18-19 years in US and European guidance."
          ]
        },
        {
          heading: "How",
          points: [
            "0.5 mL IM, 2 doses 2-6 months apart; 1-2 months if immunocompromised.",
            "No prior IgG test; do not restart a delayed series."
          ]
        },
        {
          heading: "Benefit",
          points: [
            "About 97% efficacy from 50 years and 90% from 70 years; protection lasts beyond 10 years."
          ]
        },
        {
          heading: "Safety",
          points: [
            "Sore arm, fever, myalgia for 1-3 days; rare Guillain-Barre syndrome.",
            "Defer in acute zoster, acute illness and pregnancy; avoid after severe allergy."
          ]
        }
      ],
      mustDraw: [
        "Table: recombinant versus live zoster vaccine"
      ],
      markSplit: [
        {
          part: "Content and indication",
          marks: 1.5
        },
        {
          part: "Schedule",
          marks: 1.5
        },
        {
          part: "Efficacy and safety",
          marks: 2
        }
      ],
      keywords: [
        "glycoprotein E",
        "AS01B",
        "2-6 months",
        "50 years"
      ]
    }
  ],
  mcqs: [
    {
      id: "infectious-fever-herpes-zoster-adult-q1",
      stem: "A healthy 66-year-old woman has thoracic zoster. The rash began 5 days ago and fresh vesicles appeared this morning. What is the best treatment?",
      options: [
        "No antiviral because 72 hours have passed",
        "Topical acyclovir cream five times daily",
        "Oral valaciclovir 1 g three times daily for 7 days",
        "Prednisolone alone for 7 days"
      ],
      answer: 2,
      explanation: "New vesicles show that virus is still replicating, so oral antiviral is worthwhile beyond 72 hours, especially above 50 years. Topical acyclovir does not work in zoster, and steroid without an antiviral does not prevent postherpetic neuralgia and may worsen infection.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-herpes-zoster-adult-q2",
      stem: "A 25-year-old woman, 20 weeks pregnant and never had chickenpox, nursed her father with uncovered zoster 2 days ago. What is the next best step?",
      options: [
        "Check VZV IgG urgently",
        "Give live varicella vaccine",
        "Reassure because zoster is not infectious",
        "Give recombinant zoster vaccine"
      ],
      answer: 0,
      explanation: "Vesicle fluid can give a non-immune person varicella, which is dangerous in pregnancy, so immunity is checked urgently and immune globulin given within 10 days if negative. Live vaccine is contraindicated in pregnancy, and the recombinant zoster vaccine is not post-exposure prophylaxis for varicella.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-herpes-zoster-adult-q3",
      stem: "Which finding defines disseminated zoster in common clinical use?",
      options: [
        "Two adjacent dermatomes involved",
        "Vesicles lasting 8 days",
        "Fever above 38 C",
        "More than 20 vesicles outside the primary and adjacent dermatomes"
      ],
      answer: 3,
      explanation: "Dissemination is usually defined as more than 20 vesicles beyond the primary and adjacent dermatomes, or visceral involvement. Two adjacent dermatomes are still localised disease, vesicles for about a week are normal, and fever alone does not define spread.",
      difficulty: "easy"
    },
    {
      id: "infectious-fever-herpes-zoster-adult-q4",
      stem: "A 74-year-old man with creatinine clearance 20 mL/min becomes confused with myoclonus on day 3 of valaciclovir 1 g three times daily. CSF is normal. What is the likely cause?",
      options: [
        "VZV encephalitis",
        "Antiviral neurotoxicity from an unadjusted dose",
        "Postherpetic neuralgia",
        "Vaccine reaction"
      ],
      answer: 1,
      explanation: "Valaciclovir should be about 1 g once daily at a clearance of 10-29 mL/min. Accumulation causes confusion, hallucination and myoclonus within days, and normal CSF makes encephalitis unlikely. Stop the drug, hydrate and consider dialysis. Neuralgia causes pain, not myoclonus.",
      difficulty: "hard"
    },
    {
      id: "infectious-fever-herpes-zoster-adult-q5",
      stem: "A 58-year-old man had zoster 6 months ago and has fully recovered. What is the correct vaccine advice?",
      options: [
        "Recombinant vaccine, 2 doses 2-6 months apart",
        "No vaccine, as he is now immune for life",
        "Check VZV IgG and vaccinate only if negative",
        "One dose of live varicella vaccine"
      ],
      answer: 0,
      explanation: "Past zoster does not give reliable lifelong protection, so the recombinant vaccine is given from 50 years once the episode has resolved, in two doses. IgG testing is not needed because T-cell immunity is what matters, and varicella vaccine is not used to prevent zoster in immune adults.",
      difficulty: "easy"
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "ACIP. Use of recombinant zoster vaccine in immunocompromised adults aged 19 years and above, MMWR, 2022",
    "CDC. Shingles vaccine recommendations and clinical considerations (web page)",
    "Minnesota Department of Health. Managing herpes zoster exposures in health care settings (web page)",
    "GSK India press release on the Shingrix launch, April 2023",
    "Eyting M et al. A natural experiment on the effect of herpes zoster vaccination on dementia, Nature, 2025"
  ]
});
// </infectious-fever-herpes-zoster-adult>
// <infectious-fever-hiv-primary-care>
topics.push({
  id: "infectious-fever-hiv-primary-care",
  title: "Long-Term Primary Care of People Living with HIV",
  oneLiner: "**Primary care of a person living with HIV (PLHIV)** is lifelong, confidential, **shared care with the ART centre**: keep the **viral load suppressed**, and add yearly checks for **TB, blood pressure, glucose, lipids, kidney, mood and cancer**, plus **vaccines, contraception or safer conception, and stigma-free support**.",
  frequency: "core",
  keywords: [
    "PLHIV",
    "ART centre",
    "link ART centre",
    "retention in care",
    "viral load",
    "HIV and NCD",
    "statin in HIV",
    "REPRIEVE",
    "pitavastatin",
    "cervical screening in HIV",
    "HPV vaccine HIV",
    "vaccination in HIV",
    "safer conception",
    "serodiscordant couple",
    "U=U",
    "HIV stigma",
    "HIV and AIDS Act 2017",
    "dolutegravir interactions",
    "metformin dolutegravir",
    "depression in HIV"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**HIV on treatment is a chronic disease.** A person who starts ART early and stays suppressed can expect a near-normal life span. [Standard teaching]",
        "India has about **25.2 lakh** people living with HIV, with about **49,760 new infections and 17,976 AIDS-related deaths** in the year. [NACO estimates 2026, media report]",
        "**Adult prevalence is about 0.18%** (0.32% in 2010). Prevalence is much higher in some north-eastern states and in key populations. [NACO estimates 2026, media report]",
        "**95-95-95 targets**: 95% know their status, 95% of these are on ART, 95% of these are suppressed. India reports about **94.3-91.5-96.4**, so **linkage and retention on ART** is the weakest step. [MoHFW figures 2026, media report]",
        "**The family doctor's role**: test, link, retain, treat ordinary illness, manage NCDs, vaccinate, protect privacy. ART choice stays with the ART centre. [Standard teaching]",
        "For regimens, staging and OI prophylaxis see the HIV and Opportunistic infections topics; for PEP and PrEP see their own topics. [Standard teaching]"
      ]
    },
    {
      heading: "Causes of ill health on ART and risk factors",
      points: [
        "**Residual immune activation** persists despite a suppressed viral load and speeds up vascular, renal, bone and brain ageing. [Standard teaching]",
        "**Traditional risks** are common and matter more than HIV itself: **tobacco**, hypertension, diabetes, dyslipidaemia, alcohol. [Standard teaching]",
        "**Drug effects**: tenofovir disoproxil (kidney, bone), dolutegravir (weight gain, sometimes high glucose), boosted protease inhibitors (lipids, interactions), zidovudine (anaemia, lipoatrophy), efavirenz (mood). [Standard teaching]",
        "**Co-infections**: TB, hepatitis B and C, HPV, syphilis. [Standard teaching]",
        "**Low nadir CD4** and late diagnosis predict more cancer, cardiovascular disease and poor vaccine response. [Standard teaching]",
        "**Social risks**: stigma, migration for work, loss of wages, violence, depression and substance use lead to missed doses. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology that explains long-term care",
      points: [
        "HIV hides as **integrated provirus in resting memory CD4 cells**. ART blocks new rounds but cannot clear this reservoir, so stopping ART brings virus back within weeks. [Standard teaching]",
        "Early gut CD4 loss lets **bacterial products leak into blood**, keeping monocytes and clotting switched on. This drives **atherosclerosis**. [Standard teaching]",
        "**REPRIEVE trial**: daily **pitavastatin 4 mg** in PLHIV aged 40-75 at low to moderate risk cut major cardiovascular events by about **36%**, with a small rise in diabetes and muscle symptoms. [REPRIEVE, NEJM 2023]",
        "**HPV persistence**: weak T-cell control lets oncogenic HPV persist, so cervical and anal precancer is commoner, earlier and recurs more. [Standard teaching]",
        "**U=U**: with sustained suppression there is no infectious virus in genital secretions sufficient to transmit sexually. [Standard teaching]",
        "**Dolutegravir binds metal ions** (calcium, iron, magnesium, aluminium, zinc) and **raises metformin** by blocking renal OCT2 transport; these two facts explain the common OPD interactions. [Standard teaching]"
      ]
    },
    {
      heading: "Classification: sorting patients at each visit",
      points: [
        "**Stable (established on ART)**: on ART for at least 6-12 months, viral load suppressed, no active illness, good adherence. Suitable for fewer visits, multi-month supply and **link ART centre** pick-up. [Standard teaching]",
        "**Unstable**: viral load detectable, missed doses, new OI, pregnancy, severe drug toxicity or social crisis. Needs the ART centre. [Standard teaching]",
        "**Advanced HIV disease**: CD4 below 200 cells/mm3 or WHO stage 3-4; urgent same-day package. [Standard teaching]",
        "**Viral load bands**: undetectable (below the assay limit), **suppressed but detectable (up to 1,000 copies/mL)**, and **unsuppressed (above 1,000)**. [Standard teaching]",
        "**Lost to follow-up** needs active tracing by phone and outreach, with consent and without revealing the diagnosis to others. [Standard teaching]",
        "**By life stage**: adolescent, woman planning pregnancy, serodiscordant couple, and **older than 50 years** (add frailty and polypharmacy review). [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history at the OPD visit",
      points: [
        "**Start with the person**: 'How have things been?' then an open adherence question: 'Many people miss tablets. How many did you miss in the last 4 days and the last month?' [Standard teaching]",
        "**Four-symptom TB screen at every visit**: current cough, fever, weight loss, night sweats. Any one positive needs TB testing. [Standard teaching]",
        "**Drug history**: all over-the-counter antacids, iron, calcium, herbal or Ayurvedic products, inhalers and steroid injections. [Standard teaching]",
        "**NCD history**: tobacco in any form, alcohol, chest pain, exercise, diet, family history of early heart disease. [Standard teaching]",
        "**Sexual and reproductive history**: partners, condom use, STI symptoms, last period, wish for a child, contraception, last cervical test. [Standard teaching]",
        "**Mood and safety**: two depression questions (PHQ-2), sleep, suicidal thoughts, violence at home, who knows the diagnosis. [Standard teaching]",
        "**Atypical presentations**: loss of memory, falls, slow weight loss or a painful hip (avascular necrosis) should not be put down to 'HIV' without a work-up. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings",
      points: [
        "**Every visit**: weight and BMI, BP, pallor, mouth, nodes, skin, chest. [Standard teaching]",
        "**Mouth**: candida, oral hairy leukoplakia or Kaposi lesions in a person said to be 'stable' suggest treatment failure. [Standard teaching]",
        "**Skin**: new molluscum, severe seborrhoeic dermatitis, prurigo or zoster should prompt a viral load. [Standard teaching]",
        "**Body shape**: facial and limb fat loss points to old stavudine or zidovudine; central weight gain is common on dolutegravir. [Standard teaching]",
        "**Yearly**: waist, foot and peripheral nerve check (vibration, monofilament), fundus if CD4 is low or diabetes is present. [Standard teaching]",
        "**Genital and perianal inspection** with consent and a chaperone: warts, ulcers, discharge. [Standard teaching]",
        "**Age above 50**: gait speed or chair stand, memory screen; **annual frailty screening** should be considered. [HIVMA/IDSA 2024]"
      ]
    },
    {
      heading: "Differential diagnosis of common problems on ART",
      points: [
        "**Raised viral load**: missed doses first, then drug interaction or malabsorption, then resistance. [Standard teaching]",
        "**Weight loss**: TB, poor food security, diabetes, depression, hyperthyroidism, lymphoma, treatment failure. [Standard teaching]",
        "**Weight gain**: return to health, dolutegravir effect, inactivity, hypothyroidism, steroid interaction. [Standard teaching]",
        "**Raised creatinine**: dolutegravir blocks creatinine secretion, giving a small early rise that is **stable and without proteinuria**; tenofovir tubulopathy progresses with glycosuria, proteinuria and low phosphate. [Standard teaching]",
        "**Cushingoid look on a boosted protease inhibitor**: inhaled or injected fluticasone, budesonide or triamcinolone interaction. [Standard teaching]",
        "**Fatigue**: anaemia, depression, hypothyroidism, hypogonadism, hepatitis, sleep apnoea. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations and the annual calendar",
      points: [
        "**Viral load**: 6 and 12 months after starting ART, then **every 12 months**; repeat after about 3 months of enhanced adherence support if above 1,000 copies/mL. See the HIV topic. [Standard teaching]",
        "**CD4**: until stable and above threshold; again if viral load rises or a new stage 3-4 illness appears. [Standard teaching]",
        "**Kidney**: creatinine with eGFR and urine protein at baseline, about 6 months, then **yearly**; every 3-6 months in diabetes, hypertension or age above 50 on tenofovir disoproxil. [Standard teaching]",
        "**Glucose and lipids**: baseline, 3-6 months after a regimen change, then **yearly**. Prefer **fasting glucose**; HbA1c can read low with zidovudine or haemolysis. [Standard teaching]",
        "**Liver and hepatitis**: ALT yearly; HBsAg, anti-HBs, anti-HBc and anti-HCV at baseline. Repeat anti-HCV yearly if exposure continues. [Standard teaching]",
        "**STI**: syphilis serology at least yearly in sexually active people; gonorrhoea and chlamydia NAAT by exposure site where available. [Standard teaching]",
        "**CBC**: yearly, and at 2, 4 and 12 weeks after starting zidovudine. [Standard teaching]",
        "**Bone**: FRAX and DXA in postmenopausal women and men above 50, where available; check vitamin D if at risk. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD: linkage and shared care",
      points: [
        "**After a confirmed positive test**: same-day counselling, a **named contact at the ART centre**, a written referral, a phone call and a check **within 7 days** that the person arrived. [Standard teaching]",
        "**ART is free and lifelong** at government ART centres; national helpline **1097**. [Standard teaching]",
        "**Link ART centres** dispense drugs near home for **stable patients** sent out from the nodal ART centre; the scheme began in 2008. [NACO care, support and treatment page]",
        "**Never stop, swap or 'top up' ART** in the clinic. Call the ART centre for vomiting, surgery, rash or a new interacting drug. [Standard teaching]",
        "**Missed tablet**: take it as soon as remembered on the same day; do not double the next day's dose. [Standard teaching]",
        "**Adherence support**: link to a daily habit, phone alarm, pill box, peer supporter, travel stock, treatment buddy. WHO's 2025 guidance backs **counselling, reminders, education and tailored peer or health-worker support**. [WHO HIV service delivery 2025]",
        "**Records**: write the ART regimen in the drug list but keep the diagnosis off slips, envelopes and call-outs. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD: heart, metabolic and drug interactions",
      points: [
        "**Statin for age 40-75 years**: recommended for primary prevention in people with HIV by the **2026 ACC/AHA dyslipidaemia guideline**, whatever the calculated risk. The US HIV panel has adopted it. [HHS HIV panel update 2026]",
        "The **2025 European focused update** also advises a statin from **age 40 regardless of risk**. [ESC/EAS 2025]",
        "**Choices**: **pitavastatin 4 mg**, **atorvastatin 20 mg** or **rosuvastatin 10 mg** once daily. [HHS HIV panel 2024]",
        "**Simvastatin and lovastatin are contraindicated** with ritonavir- or cobicistat-boosted drugs. With boosted PIs start atorvastatin or rosuvastatin low (10 mg and 5 mg) and check the interaction. [Standard teaching]",
        "**Below 40 years**: treat for usual reasons (diabetes, familial hypercholesterolaemia, established disease) and decide jointly. [Standard teaching]",
        "**Hypertension**: usual targets; **amlodipine** and ACE inhibitors or ARBs suit most. Boosted PIs raise amlodipine levels, so start at 2.5 mg. [Standard teaching]",
        "**Diabetes**: metformin is first choice, but **limit to 1,000 mg/day with dolutegravir**. SGLT2 inhibitors and GLP-1 agonists have no important ART interaction. [Standard teaching]",
        "**Calcium, iron, zinc and antacids with dolutegravir**: take dolutegravir **2 hours before or 6 hours after**. Calcium or iron may be taken together with it **if with food**. [Standard teaching]",
        "**Avoid** fluticasone, budesonide and triamcinolone with boosted PIs; **beclometasone** is safer. [Standard teaching]"
      ]
    },
    {
      heading: "Cancer screening",
      points: [
        "**Cervical screening starts at 25 years** in women living with HIV (30 in others). [WHO cervical screening for women with HIV 2021]",
        "**HPV DNA is the preferred test, every 3-5 years**, with triage of positives by genotyping, colposcopy, VIA or cytology. [WHO cervical screening for women with HIV 2021]",
        "Where HPV testing is unavailable, use **VIA or cytology every 3 years**. [WHO cervical screening for women with HIV 2021]",
        "After treatment of precancer, **retest at 12 months** and follow closely, because recurrence is commoner in HIV. [Standard teaching]",
        "India's NP-NCD programme uses **VIA from 30 years every 5 years**; for a woman with HIV ask for the earlier start and shorter interval. [Standard teaching]",
        "**Anal cancer**: ask about bleeding, pain or lumps and do a yearly digital examination in men who have sex with men and others at risk; anal cytology only where high-resolution anoscopy exists. [Standard teaching]",
        "**Oral, breast, colorectal and lung** screening follow general rules. Oral cancer checks matter greatly in Indian tobacco users. **Liver ultrasound 6-monthly** in cirrhosis and in high-risk hepatitis B. [Standard teaching]"
      ]
    },
    {
      heading: "Vaccination",
      points: [
        "**All inactivated vaccines are safe** at any CD4 count. Response is better when CD4 is above 200 and virus is suppressed, but **do not delay** influenza or pneumococcal vaccine for that. [Standard teaching]",
        "**Influenza (inactivated)**: 0.5 mL IM every year before the local season. [Standard teaching]",
        "**Pneumococcal**: one dose of **PCV20** (or PCV21 where sold); or **PCV13/PCV15 followed at least 8 weeks later by PPSV23**. [Standard teaching]",
        "**Hepatitis B**: if non-immune, a full series, commonly **double dose (40 micrograms) at 0, 1, 2 and 6 months**. Check **anti-HBs 1-2 months** after the last dose; aim for 10 mIU/mL or more, and repeat the series if lower. [Standard teaching]",
        "**HPV**: people with HIV need **at least 2 and ideally 3 doses** (0, 1-2 and 6 months), not the single-dose schedule. [WHO HPV vaccine advice]",
        "India's national HPV programme, launched on **28 February 2026**, gives **one free dose to girls aged 14 years**. A girl with HIV needs the extra doses arranged. [PIB 2026]",
        "**Recombinant zoster vaccine**: 2 IM doses; see the Herpes Zoster topic. **Tdap/Td** every 10 years; hepatitis A if non-immune and at risk; typhoid conjugate as for others. [Standard teaching]",
        "**Live vaccines (MMR, varicella, yellow fever)**: only if CD4 is **200 cells/mm3 or more** and clinically stable. **BCG is not given** to people known to have HIV unless a well infant meets programme criteria. [Standard teaching]"
      ]
    },
    {
      heading: "Conception, contraception and special groups",
      points: [
        "**Ask every person of reproductive age**: 'Would you like a child in the next year?' People with HIV have the same right to children. [Standard teaching]",
        "**Safer conception**: both partners tested, positive partner on ART with **sustained viral suppression (6 months or more)**, STIs treated, then condomless sex timed to ovulation. **PrEP** for the negative partner if suppression is not certain. [Standard teaching]",
        "**Before pregnancy**: folic acid **400 micrograms daily** (higher dose only for the usual indications), continue **dolutegravir-based ART**, treat anaemia, check hepatitis B, syphilis and rubella immunity. [Standard teaching]",
        "**Pregnancy**: refer early; viral load by the third trimester; institutional birth and infant prophylaxis. See the EMTCT topic. [Standard teaching]",
        "**Contraception**: copper or hormonal IUD, DMPA and barrier methods suit most. **Efavirenz and rifampicin lower implant and pill levels**. Dolutegravir does not. Condoms add STI protection. [Standard teaching]",
        "**Adolescents**: plan stepwise **disclosure** and transition to adult care. **Older adults**: review polypharmacy, falls and memory yearly. [Standard teaching]",
        "**CKD**: tenofovir disoproxil is avoided when creatinine clearance is **below 50 mL/min** in most cases; the ART centre chooses the alternative. [Standard teaching]",
        "**Hepatitis B co-infection**: never stop tenofovir-lamivudine abruptly, because of **severe hepatitis flare**. [Standard teaching]"
      ]
    },
    {
      heading: "Mental health, stigma and the law",
      points: [
        "**WHO 2025 strongly recommends** integrating **diabetes and hypertension care**, and care for **depression, anxiety and alcohol use disorder**, into HIV services. [WHO HIV service delivery 2025]",
        "**Depression** is common and halves adherence in some studies. Screen with PHQ-2 then PHQ-9; **sertraline 50 mg** or **escitalopram 10 mg** orally daily has few ART interactions. [Standard teaching]",
        "**Efavirenz** can cause low mood, vivid dreams and suicidality; report this to the ART centre for a switch. [Standard teaching]",
        "**Stigma has three faces**: internal (shame), anticipated (fear of disclosure) and enacted (refusal of care, job or housing). Ask about each. [Standard teaching]",
        "**In the clinic**: standard precautions for all, no marked files or separate queue, private talk, and words such as 'person living with HIV', not 'AIDS patient'. [Standard teaching]",
        "**HIV and AIDS (Prevention and Control) Act 2017**: informed consent for testing and treatment, confidentiality, **no discrimination** in health care, work, education or insurance, and a State **Ombudsman** for complaints. [Standard teaching]",
        "**Disclosure to a partner** is counselled and supported first. The Act lets a treating physician or counsellor inform a partner at real risk only under **strict conditions**; assess violence before acting. [Standard teaching]"
      ]
    },
    {
      heading: "Complications, admission, referral and follow-up",
      points: [
        "**Leading late problems**: TB, cardiovascular disease, chronic kidney disease, liver disease, cancers, fractures, depression and cognitive decline. [Standard teaching]",
        "**Admit** for CD4 below 200 with fever, breathlessness, severe headache, new neurological signs, inability to swallow, or severe weight loss. [Standard teaching]",
        "**In hospital**: continue ART without a gap, check interactions (rifampicin, anticonvulsants, PPIs with atazanavir), and tell the ART centre on discharge. [Standard teaching]",
        "**Refer to the ART centre** for viral load above 1,000 copies/mL, pregnancy, TB, renal decline, new OI, severe side effects and any regimen question. [Standard teaching]",
        "**Visit rhythm**: monthly at first; when stable every **3-6 months** with clinical review and multi-month supply, plus one longer **annual check**. [Standard teaching]",
        "**Cardiovascular, TB and mood checks** are the three items most often missed in busy ART follow-up; put them on a one-page checklist. [Standard teaching]"
      ]
    },
    {
      heading: "Latest guideline updates, exam and viva angle",
      points: [
        "**WHO July 2025**: long-acting **cabotegravir plus rilpivirine** is a switch option for adults suppressed on oral ART **without active hepatitis B**. [WHO HIV guidelines 2025]",
        "**WHO September 2025**: service delivery guideline integrating NCD, mental health and alcohol care. [WHO HIV service delivery 2025]",
        "**2026**: age 40-75 with HIV is by itself a reason for a statin, replacing the earlier 5% risk threshold. [HHS HIV panel update 2026]",
        "**HIVMA/IDSA 2024** updated primary care guidance with new sections on immunisation, cancer screening and STIs. [HIVMA/IDSA 2024]",
        "**Viva opening**: 'HIV on ART is a chronic disease, so I would organise care as I do for diabetes: targets, annual checks, vaccines, self-care and support.' [Standard teaching]",
        "**Common mistakes**: starting a statin only by a risk score, giving full-dose metformin with dolutegravir, a single HPV dose, screening the cervix from 30, and writing 'HIV positive' on the front of the file. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Annual care calendar",
      columns: [
        "Area",
        "What to do",
        "How often",
        "Act when"
      ],
      rows: [
        [
          "HIV control",
          "Viral load, adherence",
          "Yearly once suppressed",
          "Above 1,000 copies/mL"
        ],
        [
          "TB",
          "Four-symptom screen; preventive treatment status",
          "Every visit",
          "Any symptom"
        ],
        [
          "Heart and metabolic",
          "BP, weight, glucose, lipids, tobacco",
          "BP each visit; rest yearly",
          "BP 140/90 mmHg or more; fasting glucose 126 mg/dL or more"
        ],
        [
          "Kidney",
          "Creatinine, eGFR, urine protein",
          "Yearly; 3-6 monthly if high risk",
          "eGFR below 60 or falling, proteinuria"
        ],
        [
          "Cervix",
          "HPV DNA, or VIA/cytology",
          "3-5 years, or 3 years",
          "Any positive"
        ],
        [
          "Mood and alcohol",
          "PHQ-2, AUDIT-C, safety",
          "Yearly and when missed doses",
          "Positive screen"
        ],
        [
          "STI and hepatitis",
          "Syphilis, HCV by risk, HBV immunity",
          "Yearly by risk",
          "Positive or non-immune"
        ],
        [
          "Reproductive plan",
          "Pregnancy wish, contraception",
          "Every visit",
          "Wish to conceive or unmet need"
        ]
      ]
    },
    {
      heading: "Drug table",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Pitavastatin",
          "4 mg oral once daily",
          "Long term, age 40-75",
          "Myalgia, small diabetes risk; few ART interactions"
        ],
        [
          "Atorvastatin",
          "20 mg oral once daily (10 mg to start with boosted PI)",
          "Long term; lipids in 4-12 weeks",
          "Myalgia, raised ALT; avoid in pregnancy"
        ],
        [
          "Rosuvastatin",
          "10 mg oral once daily (5 mg to start with boosted PI)",
          "Long term",
          "Myalgia; reduce in severe CKD"
        ],
        [
          "Metformin",
          "500 mg oral twice daily with food",
          "Maximum 1,000 mg/day with dolutegravir",
          "Diarrhoea, lactic acidosis if eGFR below 30"
        ],
        [
          "Amlodipine",
          "5 mg oral once daily (2.5 mg with boosted PI)",
          "Titrate to 10 mg",
          "Ankle oedema"
        ],
        [
          "Sertraline",
          "50 mg oral once daily",
          "At least 6 months after recovery",
          "Nausea, sexual dysfunction"
        ],
        [
          "Hepatitis B vaccine",
          "40 micrograms IM",
          "0, 1, 2 and 6 months; anti-HBs after 1-2 months",
          "Sore arm"
        ],
        [
          "Folic acid",
          "400 micrograms oral daily",
          "Before conception to 12 weeks",
          "None important"
        ]
      ]
    },
    {
      heading: "ART interactions seen in family practice",
      columns: [
        "ART drug",
        "Common drug",
        "Problem",
        "Solution"
      ],
      rows: [
        [
          "Dolutegravir",
          "Calcium, iron, zinc, antacid",
          "Dolutegravir not absorbed",
          "2 h before or 6 h after"
        ],
        [
          "Dolutegravir",
          "Metformin",
          "Metformin level rises",
          "Maximum 1,000 mg/day"
        ],
        [
          "Dolutegravir",
          "Rifampicin, carbamazepine, phenytoin",
          "Dolutegravir level falls",
          "Call ART centre: extra 50 mg dose or change drug"
        ],
        [
          "Boosted PI",
          "Simvastatin, lovastatin",
          "Rhabdomyolysis",
          "Contraindicated; use pitavastatin"
        ],
        [
          "Boosted PI",
          "Fluticasone, budesonide, triamcinolone",
          "Cushing syndrome, adrenal suppression",
          "Beclometasone"
        ],
        [
          "Boosted PI",
          "Sildenafil",
          "Hypotension",
          "25 mg, not more than once in 48 h"
        ],
        [
          "Atazanavir",
          "Omeprazole",
          "Atazanavir not absorbed",
          "Avoid; seek advice"
        ]
      ]
    },
    {
      heading: "Vaccines for adults with HIV",
      columns: [
        "Vaccine",
        "Schedule",
        "CD4 limit"
      ],
      rows: [
        [
          "Influenza, inactivated",
          "Yearly",
          "None"
        ],
        [
          "Pneumococcal",
          "PCV20 once, or PCV13/15 then PPSV23 after 8 weeks or more",
          "None"
        ],
        [
          "Hepatitis B",
          "Double dose at 0, 1, 2, 6 months",
          "None; check anti-HBs"
        ],
        [
          "HPV",
          "3 doses at 0, 1-2, 6 months",
          "None"
        ],
        [
          "Recombinant zoster",
          "2 doses",
          "None"
        ],
        [
          "MMR, varicella (live)",
          "2 doses if non-immune",
          "200 or more only"
        ],
        [
          "Yellow fever (live)",
          "1 dose if travel is unavoidable",
          "200 or more only"
        ]
      ]
    },
    {
      heading: "Raised creatinine on tenofovir and dolutegravir",
      columns: [
        "Feature",
        "Dolutegravir effect",
        "Tenofovir tubulopathy"
      ],
      rows: [
        [
          "Onset",
          "First 4-8 weeks",
          "Months to years"
        ],
        [
          "Course",
          "Small, then stable",
          "Progressive"
        ],
        [
          "Urine",
          "Normal",
          "Protein, glucose with normal blood sugar"
        ],
        [
          "Phosphate",
          "Normal",
          "Low"
        ],
        [
          "Action",
          "Reassure and monitor",
          "ART centre for change of drug"
        ]
      ]
    }
  ],
  redFlags: [
    "Fever, cough or weight loss with CD4 below 200 or unknown.",
    "Severe headache, confusion, seizure or visual loss.",
    "Breathlessness with low saturation on walking.",
    "Viral load above 1,000 copies/mL in pregnancy.",
    "Suicidal thoughts, or violence after disclosure.",
    "Rising creatinine with glycosuria or proteinuria on tenofovir.",
    "Jaundice or a stopped tenofovir-lamivudine regimen in a person with hepatitis B.",
    "Muscle pain with dark urine on a statin and a boosted protease inhibitor."
  ],
  pearls: [
    "**ART centre treats the virus; the family doctor treats the person.**",
    "**VITAL yearly**: Viral load, Immunise, TB and tobacco, Annual metabolic checks, Low mood and love life (contraception, conception, cervix).",
    "**Age 40 with HIV = discuss a statin.**",
    "**Cervix at 25, every 3-5 years by HPV DNA.**",
    "**HPV in HIV: three doses, not one.**",
    "**Dolutegravir: 2 before, 6 after** metals; metformin maximum 1 g.",
    "**Live vaccines need CD4 200 or more.**",
    "**Undetectable = untransmittable** through sex."
  ],
  theory: [
    {
      id: "infectious-fever-hiv-primary-care-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "A 42-year-old woman has been on tenofovir, lamivudine and dolutegravir for 5 years with an undetectable viral load. She asks you to be her family doctor. Outline her long-term primary care.",
      openingLines: [
        "HIV with a suppressed viral load is a chronic disease that needs shared care between the ART centre and the family doctor.",
        "Her main future risks are cardiovascular disease, cancer, TB, kidney disease and depression, not opportunistic infection."
      ],
      answer: [
        {
          heading: "Shared care and adherence",
          points: [
            "Confirm ART centre link, yearly viral load, refill plan and link ART centre option.",
            "Ask open questions on missed doses; do not change ART."
          ]
        },
        {
          heading: "History and examination",
          points: [
            "TB four-symptom screen, tobacco, alcohol, mood, violence, contraception, drug list including calcium and iron.",
            "BP, BMI, mouth, nodes, skin, chest."
          ]
        },
        {
          heading: "Annual tests",
          points: [
            "Viral load, creatinine with urine protein, glucose, lipids, ALT, CBC, syphilis serology."
          ]
        },
        {
          heading: "Cardiovascular prevention",
          points: [
            "Age 40-75 with HIV: offer pitavastatin 4 mg, atorvastatin 20 mg or rosuvastatin 10 mg.",
            "Stop tobacco, exercise, BP control; metformin maximum 1,000 mg/day with dolutegravir."
          ]
        },
        {
          heading: "Cancer screening",
          points: [
            "HPV DNA every 3-5 years from age 25, or VIA/cytology every 3 years; breast and oral checks."
          ]
        },
        {
          heading: "Vaccines",
          points: [
            "Influenza yearly, pneumococcal, hepatitis B with anti-HBs check, HPV by age, zoster vaccine; live vaccines only if CD4 is 200 or more."
          ]
        },
        {
          heading: "Reproductive and psychosocial care",
          points: [
            "Contraception or safer conception; U=U.",
            "PHQ-2, stigma, HIV Act 2017 rights, helpline 1097."
          ]
        },
        {
          heading: "Referral",
          points: [
            "Viral load above 1,000, pregnancy, TB symptoms, renal decline."
          ]
        }
      ],
      mustDraw: [
        "Annual care calendar table",
        "Shared-care diagram: family doctor, ART centre, link ART centre"
      ],
      markSplit: [
        {
          part: "Shared care and adherence",
          marks: 2
        },
        {
          part: "Annual checks and heart prevention",
          marks: 3
        },
        {
          part: "Cancer screening and vaccines",
          marks: 3
        },
        {
          part: "Reproductive, mental health, stigma",
          marks: 2
        }
      ],
      keywords: [
        "annual checks",
        "statin",
        "HPV DNA",
        "vaccines",
        "U=U",
        "HIV Act 2017"
      ]
    },
    {
      id: "infectious-fever-hiv-primary-care-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on safer conception for a serodiscordant couple.",
      openingLines: [
        "A serodiscordant couple has one partner with HIV and one without; they can have a child with almost no risk of transmission.",
        "The basis is sustained viral suppression in the positive partner, or PrEP for the negative partner."
      ],
      answer: [
        {
          heading: "Prepare",
          points: [
            "Test both for HIV, syphilis, hepatitis B and other STIs; treat STIs.",
            "Folic acid 400 micrograms daily; correct anaemia; review drugs."
          ]
        },
        {
          heading: "Make it safe",
          points: [
            "ART with viral load suppressed for 6 months or more: U=U.",
            "PrEP for the negative partner if suppression is absent or uncertain.",
            "Condomless sex timed to ovulation; condoms at other times until suppressed."
          ]
        },
        {
          heading: "If pregnant",
          points: [
            "Early antenatal care, continue dolutegravir-based ART, third-trimester viral load, institutional birth, infant prophylaxis and testing."
          ]
        },
        {
          heading: "Counsel",
          points: [
            "Respect the couple's right to children; confidentiality; retest the negative partner."
          ]
        }
      ],
      mustDraw: [
        "Flow chart: viral load result to conception plan"
      ],
      markSplit: [
        {
          part: "Preconception work-up",
          marks: 1.5
        },
        {
          part: "Reducing transmission",
          marks: 2
        },
        {
          part: "Pregnancy and counselling",
          marks: 1.5
        }
      ],
      keywords: [
        "U=U",
        "PrEP",
        "ovulation",
        "folic acid",
        "viral suppression"
      ]
    }
  ],
  mcqs: [
    {
      id: "infectious-fever-hiv-primary-care-q1",
      stem: "A 45-year-old man on TLD has an undetectable viral load, LDL 112 mg/dL and a low calculated 10-year cardiovascular risk. What does current guidance favour?",
      options: [
        "No statin until risk exceeds 20%",
        "Simvastatin 40 mg daily",
        "Fenofibrate daily",
        "A moderate-intensity statin now"
      ],
      answer: 3,
      explanation: "REPRIEVE showed about 36% fewer major cardiovascular events with pitavastatin in low to moderate risk people with HIV, and the 2026 ACC/AHA guideline supports a statin at 40-75 years with HIV whatever the calculated risk. Waiting for high risk misses the benefit, simvastatin is a poor choice in HIV care, and fenofibrate does not replace a statin.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-hiv-primary-care-q2",
      stem: "A woman living with HIV is 26 years old and has never been screened for cervical cancer. What does WHO advise?",
      options: [
        "Start screening now, HPV DNA every 3-5 years",
        "Wait until 30 years",
        "Screen only if CD4 is below 200",
        "No screening if she had one HPV vaccine dose"
      ],
      answer: 0,
      explanation: "WHO advises screening from 25 years in women with HIV, using HPV DNA every 3-5 years with triage. Starting at 30 applies to the general population, CD4 count does not decide eligibility, and vaccination does not remove the need for screening.",
      difficulty: "easy"
    },
    {
      id: "infectious-fever-hiv-primary-care-q3",
      stem: "A patient on dolutegravir starts metformin for type 2 diabetes. What is the correct precaution?",
      options: [
        "Metformin is contraindicated",
        "Double the dolutegravir dose",
        "Limit metformin to 1,000 mg per day",
        "Take metformin 6 hours after dolutegravir"
      ],
      answer: 2,
      explanation: "Dolutegravir blocks renal transport of metformin and raises its level, so the daily dose is limited to 1,000 mg. Metformin is not contraindicated, dolutegravir is doubled for rifampicin and not metformin, and spacing doses solves the problem of metal ions, not this one.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-hiv-primary-care-q4",
      stem: "Which vaccine should be withheld from an adult with HIV whose CD4 count is 120 cells/mm3?",
      options: [
        "Inactivated influenza vaccine",
        "MMR vaccine",
        "Hepatitis B vaccine",
        "Pneumococcal conjugate vaccine"
      ],
      answer: 1,
      explanation: "MMR is a live vaccine and needs a CD4 count of 200 cells/mm3 or more. Influenza, hepatitis B and pneumococcal vaccines are inactivated, are safe at any count, and should not be delayed although the response may be weaker.",
      difficulty: "easy"
    },
    {
      id: "infectious-fever-hiv-primary-care-q5",
      stem: "Six weeks after starting TLD a man's creatinine rises from 0.9 to 1.05 mg/dL and then stays stable. Urine is normal. What is the best explanation?",
      options: [
        "Tenofovir tubulopathy",
        "Reduced tubular secretion of creatinine by dolutegravir",
        "HIV-associated nephropathy",
        "Lamivudine crystal nephropathy"
      ],
      answer: 1,
      explanation: "Dolutegravir blocks tubular secretion of creatinine and gives a small early rise that plateaus without any fall in true filtration or urine abnormality. Tenofovir tubulopathy progresses and shows glycosuria, proteinuria and low phosphate, while HIV nephropathy causes heavy proteinuria.",
      difficulty: "hard"
    }
  ],
  references: [
    "National Guidelines for HIV Care and Treatment, NACO, MoHFW, 2021",
    "WHO guideline on HIV service delivery: updated guidance on integration of diabetes, hypertension and mental health services, 2025",
    "WHO recommendations on cervical screening and treatment for women living with HIV, 2021",
    "HIVMA/IDSA Primary Care Guidance for Persons with HIV, Clinical Infectious Diseases, 2024",
    "Grinspoon SK et al. REPRIEVE, New England Journal of Medicine, 2023",
    "HHS Panel update on statin therapy in people with HIV, 2026",
    "HIV and AIDS (Prevention and Control) Act, 2017, Government of India",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025"
  ]
});
// </infectious-fever-hiv-primary-care>
export default topics;
