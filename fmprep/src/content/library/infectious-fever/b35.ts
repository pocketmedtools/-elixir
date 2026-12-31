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
        "**Prophylactic platelet transfusion is not recommended**; transfuse for significant bleeding or to cover an unavoidable delivery or procedure. [CDC dengue clinical care page]",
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
export default topics;
