import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

// <respiratory-pulse-oximetry-peak-flow>
topics.push({
  id: "respiratory-pulse-oximetry-peak-flow",
  title: "Pulse Oximetry and Peak Flow in the Clinic",
  oneLiner: "**Pulse oximetry (SpO2)** estimates arterial haemoglobin saturation from light absorption and **peak expiratory flow (PEF)** measures the fastest blow after a full breath in; both are cheap bedside tests whose value depends on **correct technique, knowing the errors, and acting on the trend and the patient, not one number**.",
  frequency: "core",
  keywords: [
    "pulse oximeter",
    "SpO2",
    "SaO2",
    "occult hypoxaemia",
    "skin pigmentation",
    "perfusion index",
    "silent hypoxia",
    "carbon monoxide",
    "methaemoglobin",
    "peak expiratory flow",
    "PEF",
    "peak flow meter",
    "personal best",
    "diurnal variability",
    "PEF diary",
    "six-minute walk test",
    "6MWT",
    "6MWD",
    "exertional desaturation",
    "sit-to-stand test"
  ],
  sections: [
    {
      heading: "Definition and why these tests matter",
      points: [
        "**SpO2** is the oximeter's estimate of **SaO2**, the percentage of haemoglobin that carries oxygen in arterial blood. It is often called the fifth vital sign. [Standard teaching]",
        "**PEF** is the highest flow reached during a forced expiration from full inspiration, in **litres per minute**. It reflects large-airway calibre and depends heavily on effort. [Standard teaching]",
        "**Six-minute walk distance (6MWD)** is the distance walked on a flat, hard surface in 6 minutes at the patient's own pace. It measures functional exercise capacity, not a diagnosis. [Standard teaching]",
        "**They answer different questions**: SpO2 asks 'is oxygenation safe?', PEF asks 'is the airway narrow and does it vary?', and 6MWT asks 'what can this person do, and do they desaturate?' [Standard teaching]",
        "**Indian relevance**: many primary health centres have no spirometer, so an oximeter and a peak flow meter are often the only objective lung tests available. [Standard teaching]",
        "**None replaces spirometry**: COPD needs post-bronchodilator FEV1/FVC. See the Pulmonary Function Tests topic for spirometry, lung volumes and DLCO. [Standard teaching]"
      ]
    },
    {
      heading: "How a pulse oximeter works",
      points: [
        "**Two wavelengths** pass through the finger: **red (about 660 nm)**, absorbed more by deoxyhaemoglobin, and **infrared (about 940 nm)**, absorbed more by oxyhaemoglobin. [Standard teaching]",
        "**Only the pulsatile part** of the signal is used, because it is assumed to be arterial blood. This is why no pulse means no reading. [Standard teaching]",
        "The **red to infrared ratio** is converted to SpO2 using a calibration curve built from healthy volunteers. Readings **below about 70%** are extrapolated and unreliable. [Standard teaching]",
        "**Accuracy**: a good device is within about **2-3 percentage points** of true SaO2 for most readings between 70 and 100%, so SpO2 92% may mean 89 or 95%. [Standard teaching]",
        "**The dissociation curve is flat at the top**: PaO2 can fall from 100 to 70 mmHg while SpO2 stays about 94% or more. Below **SpO2 90% (PaO2 about 60 mmHg)** saturation falls steeply. [Standard teaching]",
        "**Curve shift**: fever, acidosis, high PaCO2 and high 2,3-DPG move it right, so SpO2 is lower at the same PaO2. [Standard teaching]",
        "**What it cannot see**: PaCO2, pH, haemoglobin level or oxygen delivery. A patient on oxygen can have SpO2 98% and lethal hypercapnia, and a severely anaemic patient can have a normal SpO2. [Standard teaching]"
      ]
    },
    {
      heading: "Pulse oximetry: correct technique",
      points: [
        "**Prepare**: patient seated and rested for **at least 5 minutes**, hand warm, still and at heart level, nail varnish and false nails removed. Note room air or oxygen flow. [Standard teaching]",
        "**Site**: index or middle finger fully inserted, nail facing the light source. Use the ear lobe if the hands are cold; avoid the arm with a BP cuff or an arteriovenous fistula. [Standard teaching]",
        "**Check the signal first**: a regular waveform or steady pulse bar, and a displayed **pulse rate that matches the radial pulse** or ECG. [Standard teaching]",
        "**Wait 30-60 seconds** and record the steady value, not the first or the best flash. A finger reading can lag behind the true change by 20-30 seconds or more. [Standard teaching]",
        "**Record in full**: 'SpO2 93% on room air at rest, pulse 104, respiratory rate 26'. SpO2 without the inspired oxygen is incomplete. [Standard teaching]",
        "**If the number does not fit**, warm the hand, change finger, try the ear, try another device and test it on yourself. If doubt remains in a sick patient, treat the patient and send an **arterial blood gas**. [Standard teaching]"
      ]
    },
    {
      heading: "Errors of pulse oximetry",
      points: [
        "**Carbon monoxide**: carboxyhaemoglobin is read as oxyhaemoglobin, so SpO2 is **falsely normal or high**. Suspect it with headache after an angeethi, generator or geyser in a closed room. [Standard teaching]",
        "**Methaemoglobinaemia** (dapsone, primaquine, nitrites, benzocaine): SpO2 drifts towards **about 85%** whatever the true value and does not improve with oxygen. The blood looks chocolate brown. [Standard teaching]",
        "**Saturation gap**: SpO2 differing from co-oximeter SaO2 by more than 5 points suggests abnormal haemoglobin. A routine gas analyser calculates SaO2, so ask for **co-oximetry**. [Standard teaching]",
        "**Poor perfusion** (shock, cold, vasoconstrictors, Raynaud, severe peripheral arterial disease) gives no reading or a falsely low one. [Standard teaching]",
        "**Motion** (shivering, tremor, seizure, a crying child) often gives a low or jumping number. [Standard teaching]",
        "**Venous pulsation** in severe tricuspid regurgitation, a tight probe or a dependent hand lowers the reading. [Standard teaching]",
        "**Nail polish**, mainly dark blue, green or black, and bright ambient light may alter it by a few points. Turn the probe sideways or use another site. [Standard teaching]",
        "**Not important errors**: jaundice does not matter in practice, and anaemia does not falsify SpO2 but does reduce oxygen content. [Standard teaching]",
        "**Dyes** such as methylene blue cause a brief false fall. [Standard teaching]"
      ]
    },
    {
      heading: "Skin colour and occult hypoxaemia",
      points: [
        "**Darker skin makes most oximeters read too high**, so true hypoxaemia is missed. This matters in India, where medium and dark skin tones are common. [Standard teaching]",
        "**Occult hypoxaemia** was defined as arterial **SaO2 below 88% while SpO2 reads 92-96%**. It was found in 11.7% of such readings in Black patients, nearly three times the rate in White patients. [Sjoding, NEJM 2020]",
        "**EXAKT study**: five fingertip devices were compared with arterial blood in 24 English ICUs. SpO2 read on average **0.6-1.5 points higher** in darker than in lighter skin. [EXAKT, BMJ 2026]",
        "**A small bias has a large effect at a cut-off**: the chance of SpO2 above 94% when SaO2 was 92% or less was 5.3-35.3 percentage points higher in darker skin. [EXAKT, BMJ 2026]",
        "**The FDA draft guidance of January 2025** asks makers to test across skin-tone groups using the Monk Skin Tone scale plus an objective measure. No final version was found at this check. [FDA draft 2025]",
        "**Do not add a fixed correction** for skin colour, because the error varies by device and patient. [Standard teaching]",
        "**Safe practice**: in a dark-skinned, breathless patient treat **SpO2 92-94% as doubtful, not reassuring**. Use respiratory rate, trend and exertion, and take an ABG early. [Standard teaching]"
      ]
    },
    {
      heading: "Interpreting SpO2 and action values",
      points: [
        "**Normal at sea level**: about **95-100%**; 94% may be normal in a healthy older person. Know the patient's baseline. [Standard teaching]",
        "**Oxygen targets in acute illness**: **94-98%** for most, and **88-92%** in those at risk of hypercapnic failure, such as severe COPD, obesity hypoventilation or neuromuscular disease. [BTS 2017]",
        "**A fall of 3% or more from the usual value** deserves assessment even if the number is still above 94%. [Standard teaching]",
        "**Room-air SpO2 below 94%** in a new acute illness: same-day clinical review. **Below 92%**: urgent hospital assessment. **Below 90%**: give oxygen and transfer. [Standard teaching]",
        "**In acute asthma SpO2 below 92%** marks a life-threatening attack risk and needs an ABG. A normal SpO2 does not exclude severe asthma. [Standard teaching]",
        "**Stable chronic lung disease with resting SpO2 92% or less**: arrange an ABG for long-term oxygen assessment. The oximeter screens; it does not prescribe home oxygen. [Standard teaching]",
        "**Altitude lowers the normal value**: around **90% at 3,500 m (Leh)** can be expected in a well newcomer. Judge by symptoms, comparison with companions and trend. [Standard teaching]",
        "**Children**: SpO2 **below 90%** is a danger sign needing oxygen and referral under IMNCI. [Standard teaching]"
      ]
    },
    {
      heading: "Exertional desaturation in the clinic",
      points: [
        "**Rest can be normal** in interstitial lung disease, Pneumocystis pneumonia, pulmonary vascular disease and recovering viral pneumonia, because exercise shortens red-cell transit time and exposes a diffusion defect. [Standard teaching]",
        "**Do it only if resting SpO2 is 94% or more**, the patient is not breathless at rest and there is no chest pain or haemodynamic instability. [Standard teaching]",
        "**One-minute sit-to-stand**: rise and sit from a chair as often as possible in 1 minute without using the arms, with the oximeter on. It needs little space. [Standard teaching]",
        "**Forty-step test**: 40 steps on the flat, then read SpO2. It is quicker but less sensitive. [Standard teaching]",
        "**Positive**: a fall of **3-4 points or more**, or to 88% or less. Keep the probe on for another minute because the lowest value often comes after stopping. [Standard teaching]",
        "**Action**: a new positive test in fever or cough means chest X-ray and same-day referral. In chronic breathlessness it means DLCO, HRCT and echocardiography. [Standard teaching]"
      ]
    },
    {
      heading: "Six-minute walk test: how to do it",
      points: [
        "**Track**: flat, hard, quiet corridor, ideally **30 m** with cones at the turns. Shorter tracks give shorter distances because of extra turns, so always use the same one. [Standard teaching]",
        "**Do not test** in recent myocardial infarction or unstable angina, uncontrolled arrhythmia or heart failure, syncope, symptomatic severe aortic stenosis, acute pulmonary embolism, acute respiratory failure or inability to cooperate. [Standard teaching]",
        "**Extra caution**: resting pulse above 120, BP above 180/100 mmHg, or resting SpO2 below 85% on room air. Ask for medical review first. [Standard teaching]",
        "**Before**: usual medicines, light meal, comfortable shoes, usual stick or oxygen, 10 minutes of rest. Record pulse, BP, SpO2 and **Borg breathlessness and fatigue scores**. [Standard teaching]",
        "**Say**: 'Walk as far as possible for 6 minutes. You may slow down or rest, but start again as soon as you can.' Do not walk beside or run with the patient. [Standard teaching]",
        "**Encourage in standard words once a minute** and tell the time left. Changing the encouragement changes the distance. [Standard teaching]",
        "**Measure SpO2 continuously** so that the lowest value is recorded. [ERS/ATS 2014]",
        "**Stop** for chest pain, severe breathlessness, staggering, sweating with pallor, leg cramps or **SpO2 below 80%**. The clock runs on during rests. [Standard teaching]",
        "**Do two tests and record the better distance** when measuring change, because of a learning effect of about 26 m in COPD. [ERS/ATS 2014]"
      ]
    },
    {
      heading: "Six-minute walk test: reading the result",
      points: [
        "**Report four things**: distance, lowest SpO2, Borg scores, and rests or oxygen used. Distance alone loses half the information. [Standard teaching]",
        "**Minimal important difference is 30 m** in adults with chronic respiratory disease. A smaller change may be chance. [ERS/ATS 2014]",
        "**Below 350 m** suggests higher risk in COPD and is one of the bands of the BODE index; **below 150 m** scores the maximum BODE points for exercise. [Standard teaching]",
        "**Reference equation (Enright), men**: 7.57 x height in cm - 5.02 x age - 1.76 x weight in kg - 309 m. **Women**: 2.11 x height - 2.29 x weight - 5.78 x age + 667 m. [Standard teaching]",
        "**Worked example**: a 60-year-old man, 165 cm and 60 kg: 1249 - 301 - 106 - 309 = **533 m** predicted. These are US values, and Indian adults may walk less. [Standard teaching]",
        "**Many non-lung causes shorten it**: arthritis, claudication, heart failure, anaemia, obesity, sarcopenia, poor vision and low motivation. [Standard teaching]",
        "**Uses**: before and after pulmonary rehabilitation, follow-up of ILD and pulmonary hypertension, ambulatory oxygen assessment and fitness before lung surgery. [Standard teaching]"
      ]
    },
    {
      heading: "Peak flow: correct technique",
      points: [
        "**Meter**: use one with the **EU (ISO 23747) scale**. The old Wright scale is not linear, so the two cannot be interchanged. Use low-range meters for small children and severe disease. [Standard teaching]",
        "**Seven steps**: stand or sit upright; pointer to zero; breathe in **fully**; seal lips around the mouthpiece; blow **hard and fast** for 1-2 seconds; read; repeat. [Standard teaching]",
        "**Three blows, record the best** and not the average. The best two should be within **40 L/min**; if not, take more blows with rest in between. [Standard teaching]",
        "**Common faults**: incomplete breath in, delay before blowing, spitting or using cheeks and tongue (falsely high), leak at the lips, fingers blocking the pointer, and a meter tilted downwards. [Standard teaching]",
        "**Predicted value** depends on age, sex and height. A quick guide for children taller than about 110 cm is **PEF = 5 x height in cm - 400**, so 130 cm gives 250 L/min. [Standard teaching]",
        "**Personal best** is better than predicted for follow-up: the highest value during **2 weeks of good control**, rechecked yearly and in a growing child every 6 months. [Standard teaching]",
        "**Hygiene**: one-way disposable mouthpiece for each patient, and an outdoor or well-ventilated place. Do not test someone with suspected active TB, haemoptysis or recent pneumothorax. [Standard teaching]"
      ]
    },
    {
      heading: "PEF variability: charting and calculation",
      points: [
        "**Diary**: morning on waking and evening, before the bronchodilator, best of three each time, same meter, for **2 weeks**. [Standard teaching]",
        "**Formula for each day**: (highest - lowest) divided by the mean of the two, x 100. Then **average the daily figures** over the 1-2 weeks. [Standard teaching]",
        "**Worked example**: morning 300 and evening 400 L/min. Difference 100, mean 350, variability **29%**. One such day is suggestive; the average decides. [Standard teaching]",
        "**Two cut-offs exist**: GINA calls average daily variability **above 10% in adults and above 13% in children** excessive. [GINA 2023]",
        "**The joint UK guideline uses 20% or more**, with twice-daily readings for 2 weeks, when spirometry is unavailable or delayed. [NICE/BTS/SIGN 2024]",
        "**How to handle the gap**: above 20% with typical symptoms is strong support; 10-20% is supportive but needs spirometry or repeat testing; a normal diary taken when well does not exclude asthma. [Standard teaching]",
        "**Bronchodilator check without a spirometer**: a PEF rise of **20% or more**, 10-15 minutes after salbutamol 200-400 mcg by spacer, supports asthma. [Standard teaching]",
        "**Work-related asthma**: at least **4 readings a day** for 2 weeks at work and 2 weeks away, while still exposed. [Standard teaching]",
        "**Morning dipping** is the classical pattern, with the lowest value on waking. [Standard teaching]"
      ]
    },
    {
      heading: "PEF action values",
      points: [
        "**Use percent of personal best**: green 80% or more, yellow 50-79%, red below 50%. See the Asthma Action Plan topic for the medicines in each zone. [Standard teaching]",
        "**Acute asthma, British bands**: **above 50-75%** moderate, **33-50%** acute severe, **below 33%** life-threatening. [Standard teaching]",
        "**Too breathless to blow** is itself a sign of severe disease. Treat first; never delay salbutamol and oxygen to obtain a PEF. [Standard teaching]",
        "**After treatment**: PEF above 60-80% of best, with comfortable breathing and SpO2 above 94% on room air, supports going home with a plan. [Standard teaching]",
        "**A PEF above 75% with daily variability below 25%** is the classical discharge standard after an admission for asthma. [Standard teaching]",
        "**In COPD, PEF underestimates severity** and cannot diagnose or stage disease, because small airways are the main site of obstruction. [Standard teaching]",
        "**Falling PEF with stridor** suggests upper-airway obstruction. A flow-volume loop is the next test. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis: matching number to patient",
      points: [
        "**Low SpO2, clear chest**: pulmonary embolism, early ILD, Pneumocystis pneumonia, right-to-left shunt, hypoventilation, methaemoglobinaemia or a technical error. [Standard teaching]",
        "**Normal SpO2, very breathless**: acidosis (diabetic ketoacidosis, sepsis, kidney failure), severe anaemia, asthma, panic attack or carbon monoxide. [Standard teaching]",
        "**Low SpO2, comfortable patient**: chronic adaptation, happy hypoxia in viral pneumonia, or cold fingers. Repeat properly before dismissing it. [Standard teaching]",
        "**Low PEF, no variability**: COPD, poor effort, muscle weakness, restrictive disease or fixed upper-airway narrowing. [Standard teaching]",
        "**Normal PEF, typical asthma history**: tested when well, or inducible laryngeal obstruction. Repeat during symptoms. [Standard teaching]",
        "**SpO2 that does not rise with high-flow oxygen**: shunt (consolidation, ARDS, cyanotic heart disease) or abnormal haemoglobin. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations",
      points: [
        "**Neuromuscular weakness** (myasthenia, Guillain-Barre, motor neurone disease): SpO2 falls late. Follow **vital capacity**, not SpO2; below 15-20 mL/kg needs critical care. [Standard teaching]",
        "**Pregnancy**: aim for SpO2 **94% or more**, commonly 95% or more, to protect the fetus. PEF does not change much, so a low value is disease and not pregnancy. [Standard teaching]",
        "**Sickle cell disease**: SpO2 may be low because of a right-shifted curve. Compare with the steady-state value and suspect acute chest syndrome on a new fall. [Standard teaching]",
        "**Children under 5** cannot perform PEF reliably. Use respiratory rate, work of breathing and SpO2. [Standard teaching]",
        "**Elderly or frail**: poor grip, dentures and cognitive impairment reduce PEF quality. Use a caregiver or rely on spirometry. [Standard teaching]",
        "**Shock or cardiac arrest**: do not trust or wait for the oximeter. Give high-concentration oxygen first. [Standard teaching]",
        "**Before air travel**: resting SpO2 below 92% on the ground, or desaturation on walking, needs specialist advice because cabin oxygen is equivalent to about 15% at sea level. [Standard teaching]"
      ]
    },
    {
      heading: "Home monitoring, follow-up and referral",
      points: [
        "**Who benefits from a home oximeter**: selected patients on home oxygen, ILD, and short-term follow-up of pneumonia. Routine use in stable COPD or healthy people increases worry more than safety. [Standard teaching]",
        "**Teach a written rule**: same finger, rested, twice daily, and call at an agreed value. For most, **below 94% repeat and call; below 92% go to hospital**. [Standard teaching]",
        "**Warn clearly**: a normal reading never overrules worsening breathlessness, chest pain, confusion or blue lips. [Standard teaching]",
        "**Phone apps and most smartwatches** are wellness tools and should not guide treatment. [Standard teaching]",
        "**Clinic quality control**: buy a device with stated accuracy and regulatory approval, compare monthly with a second device and a healthy staff member, and replace batteries and damaged probes. [Standard teaching]",
        "**Refer** for unexplained SpO2 92% or less, exertional desaturation, PEF not improving after treatment, or a diary that conflicts with the clinical picture. [Standard teaching]",
        "**Counsel on cost**: a peak flow meter is inexpensive and suits patients with frequent attacks or poor symptom perception. Not every patient with mild asthma needs one. [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates and viva angle",
      points: [
        "**2026**: EXAKT confirmed clinically important overreading in darker skin with devices used for home monitoring. [EXAKT, BMJ 2026]",
        "**2025**: FDA draft guidance proposed skin-tone testing for new medical oximeters. [FDA draft 2025]",
        "**2024**: the joint UK guideline placed PEF variability after FeNO, eosinophils and spirometry, with the 20% cut-off. [NICE/BTS/SIGN 2024]",
        "**Classic viva**: 'SpO2 is 99% after a house fire. Is he safe?' No. Give high-flow oxygen and measure carboxyhaemoglobin by co-oximetry. [Standard teaching]",
        "**Common mistake**: averaging three PEF blows, or comparing PEF from two different meters. [Standard teaching]",
        "**Common mistake**: recording SpO2 without oxygen flow, waveform or respiratory rate. [Standard teaching]",
        "**OSCE tip**: demonstrate PEF yourself, watch the patient, correct one fault, then plot the best value on the chart. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Which bedside test answers which question",
      columns: [
        "Test",
        "Best use",
        "Does not tell you",
        "Minimum record"
      ],
      rows: [
        [
          "Pulse oximetry",
          "Finding and following hypoxaemia",
          "PaCO2, pH, haemoglobin",
          "SpO2, oxygen flow, pulse, respiratory rate"
        ],
        [
          "PEF",
          "Variability, asthma attack severity",
          "COPD diagnosis or restriction",
          "Best of 3, percent of personal best"
        ],
        [
          "Six-minute walk",
          "Function, desaturation, response to rehabilitation",
          "Cause of breathlessness",
          "Distance, lowest SpO2, Borg, rests"
        ],
        [
          "Sit-to-stand, 1 minute",
          "Quick exertional desaturation screen",
          "Exact oxygen prescription",
          "Repetitions, lowest SpO2"
        ],
        [
          "ABG with co-oximetry",
          "PaCO2, pH, CO and methaemoglobin",
          "Trend without repeat samples",
          "FiO2 and time"
        ]
      ]
    },
    {
      heading: "Oximeter errors",
      columns: [
        "Situation",
        "Direction of error",
        "Clue",
        "What to do"
      ],
      rows: [
        [
          "Carbon monoxide",
          "Falsely normal or high",
          "Closed-room fire or geyser, headache",
          "High-flow oxygen, co-oximetry"
        ],
        [
          "Methaemoglobin",
          "Towards 85%",
          "Dapsone, brown blood, no response to oxygen",
          "Co-oximetry, stop drug, refer"
        ],
        [
          "Darker skin",
          "Often too high",
          "Clinical picture worse than number",
          "Use trend, early ABG"
        ],
        [
          "Cold or shock",
          "Absent or low",
          "Weak waveform",
          "Warm, ear probe, treat shock"
        ],
        [
          "Motion",
          "Low or jumping",
          "Pulse does not match radial",
          "Hold still, repeat"
        ],
        [
          "Dark nail polish",
          "Usually low by a few points",
          "Varnish or false nail",
          "Remove or turn the probe"
        ],
        [
          "Severe anaemia",
          "None, but oxygen content is low",
          "Pallor, tachycardia",
          "Check haemoglobin"
        ]
      ]
    },
    {
      heading: "SpO2 action values in adults at low altitude",
      columns: [
        "SpO2 on room air",
        "Meaning",
        "Action"
      ],
      rows: [
        [
          "95-100%",
          "Usual range",
          "Continue clinical assessment"
        ],
        [
          "94%",
          "Borderline, or normal in some older people",
          "Compare with baseline, repeat, consider walk test"
        ],
        [
          "92-93%",
          "Probably abnormal in acute illness",
          "Same-day review; ABG if ill or dark-skinned"
        ],
        [
          "90-91%",
          "Hypoxaemia likely",
          "Urgent hospital assessment"
        ],
        [
          "Below 90%",
          "PaO2 roughly below 60 mmHg",
          "Give oxygen to target and transfer"
        ],
        [
          "88-92% in known hypercapnia risk",
          "Target range on oxygen",
          "Titrate with Venturi or nasal prongs, ABG"
        ]
      ]
    },
    {
      heading: "PEF cut-offs",
      columns: [
        "Purpose",
        "Value",
        "Comment"
      ],
      rows: [
        [
          "Repeatability",
          "Best two within 40 L/min",
          "Take more blows if not"
        ],
        [
          "Variability, GINA",
          "Over 10% adult, over 13% child",
          "Average of daily values"
        ],
        [
          "Variability, UK",
          "20% or more",
          "Used when spirometry is delayed"
        ],
        [
          "Bronchodilator rise",
          "20% or more",
          "Same meter, 10-15 minutes"
        ],
        [
          "Acute severe asthma",
          "33-50% of best or predicted",
          "Oxygen, nebuliser, steroid, transfer"
        ],
        [
          "Life-threatening asthma",
          "Below 33%",
          "Emergency team"
        ]
      ]
    },
    {
      heading: "Medicines used with these tests",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Salbutamol for reversibility",
          "200-400 mcg by inhaler and spacer",
          "Repeat PEF at 10-15 minutes",
          "Tremor, tachycardia; care with unstable angina"
        ],
        [
          "Oxygen, no hypercapnia risk",
          "Nasal prongs 2-6 L/min or mask 5-10 L/min",
          "Titrate to 94-98%",
          "Fire risk; avoid prolonged excess oxygen"
        ],
        [
          "Oxygen, hypercapnia risk",
          "Venturi 24-28% or prongs 1-2 L/min",
          "Titrate to 88-92%, ABG in 30-60 minutes",
          "Drowsiness and rising PaCO2"
        ],
        [
          "Oxygen for carbon monoxide",
          "Highest concentration by non-rebreather mask, 15 L/min",
          "Until symptoms clear and COHb is normal",
          "Do not titrate by SpO2"
        ],
        [
          "Methylene blue",
          "1-2 mg/kg IV over 5 minutes",
          "May repeat once; hospital use",
          "Contraindicated in G6PD deficiency; serotonin syndrome with SSRIs"
        ]
      ]
    }
  ],
  redFlags: [
    "SpO2 **below 90%** on room air, or below 92% in an acute illness",
    "**Drowsiness, confusion or exhaustion** at any SpO2",
    "PEF **below 50%** of best after bronchodilator, or too breathless to blow",
    "A new fall of **4 points or more** on walking with fever or cough",
    "SpO2 about **85% that does not respond to oxygen**",
    "Headache, vomiting or collapse after a **closed-room fire or gas geyser**, even if SpO2 is normal",
    "Rising breathlessness with **falling vital capacity** in neuromuscular weakness"
  ],
  pearls: [
    "**No waveform, no number.**",
    "**SpO2 90% is about PaO2 60 mmHg**, the edge of the cliff.",
    "**Oximeter sees oxygen, never carbon dioxide.**",
    "**CO reads normal; methaemoglobin reads 85.**",
    "**PEF: best of three, not the average.**",
    "**10, 13, 20**: GINA adult, GINA child and UK variability cut-offs.",
    "**30 m corridor and 30 m important change** in the six-minute walk.",
    "**Dark skin plus SpO2 92-94%**: think of hidden hypoxaemia."
  ],
  mcqs: [
    {
      id: "respiratory-pulse-oximetry-peak-flow-q1",
      stem: "A family of three is found drowsy in a closed room with a charcoal angeethi. The father's SpO2 is 99% on room air. What is the best next step?",
      options: [
        "Reassure because oxygenation is normal",
        "Give oxygen only if SpO2 falls below 94%",
        "Give high-concentration oxygen and arrange co-oximetry",
        "Give methylene blue IV"
      ],
      answer: 2,
      explanation: "Standard oximeters read carboxyhaemoglobin as oxyhaemoglobin, so 99% is false reassurance. High-concentration oxygen should start at once and co-oximetry confirms the diagnosis. Titrating to SpO2 is unsafe here, and methylene blue treats methaemoglobinaemia, not carbon monoxide poisoning.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-pulse-oximetry-peak-flow-q2",
      stem: "A 28-year-old woman with suspected asthma records PEF 280 L/min in the morning and 360 L/min in the evening. What is the PEF variability for that day?",
      options: [
        "12%",
        "25%",
        "29%",
        "80%"
      ],
      answer: 1,
      explanation: "The difference is 80 and the mean is 320, so variability is 80/320 = 25%. Dividing by 280 gives about 29%, which is a common error, and 80 is only the difference in L/min. The daily values must still be averaged over 1-2 weeks.",
      difficulty: "easy"
    },
    {
      id: "respiratory-pulse-oximetry-peak-flow-q3",
      stem: "A dark-skinned man of 58 with pneumonia has SpO2 93%, respiratory rate 30 and mild confusion. The oximeter waveform is good. What is the best interpretation?",
      options: [
        "True saturation may be lower, so check an ABG and arrange admission",
        "SpO2 above 92% excludes significant hypoxaemia",
        "Subtract exactly 5 points and decide",
        "The reading is falsely low because of skin pigment"
      ],
      answer: 0,
      explanation: "Oximeters tend to overread in darker skin and he has two markers of severity, so an ABG and admission are right. A value above 92% does not exclude hypoxaemia. No fixed correction is valid, and the usual bias is upwards, not downwards.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-pulse-oximetry-peak-flow-q4",
      stem: "After 8 weeks of pulmonary rehabilitation a woman with COPD improves her six-minute walk distance from 310 m to 352 m on the same track. How should this be read?",
      options: [
        "No change, because the distance is still below 400 m",
        "Proof that her FEV1 has improved",
        "A learning effect only, whatever the number of baseline tests",
        "A change above the 30 m minimal important difference"
      ],
      answer: 3,
      explanation: "The gain is 42 m, above the 30 m minimal important difference for chronic respiratory disease. Walk distance can improve without any change in FEV1. Learning averages about 26 m in COPD and is reduced by doing two baseline tests and using the best.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-pulse-oximetry-peak-flow-q5",
      stem: "A woman on dapsone for leprosy has blue lips. SpO2 is 85% and stays 85% on 15 L/min oxygen; PaO2 is 290 mmHg. What is the most likely cause?",
      options: [
        "Pulmonary embolism",
        "Methaemoglobinaemia",
        "Severe COPD",
        "Carbon monoxide poisoning"
      ],
      answer: 1,
      explanation: "A fixed SpO2 near 85% with a high PaO2 in a patient on dapsone is methaemoglobinaemia. Embolism or COPD would not give cyanosis with PaO2 290 mmHg, and carbon monoxide gives a falsely normal SpO2. G6PD status should be checked before methylene blue.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "respiratory-pulse-oximetry-peak-flow-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "You run a primary health centre without a spirometer. Discuss the use of pulse oximetry and peak expiratory flow in the assessment of a breathless adult, including technique, sources of error and action values.",
      openingLines: [
        "Pulse oximetry estimates arterial oxygen saturation non-invasively; peak expiratory flow measures the maximum flow of a forced expiration from full inspiration.",
        "Used together with respiratory rate and clinical examination, they decide who needs oxygen, bronchodilator and transfer."
      ],
      answer: [
        {
          heading: "Pulse oximetry technique",
          points: [
            "Warm still finger, rest 5 minutes, good waveform and matching pulse.",
            "Record steady value at 30-60 seconds with inspired oxygen."
          ]
        },
        {
          heading: "Errors",
          points: [
            "High: carbon monoxide, darker skin.",
            "Low or absent: cold, shock, motion, nail polish; methaemoglobin near 85%.",
            "It does not measure PaCO2."
          ]
        },
        {
          heading: "Peak flow technique",
          points: [
            "Upright, zero, full breath, tight seal, fast blow; best of three within 40 L/min.",
            "Compare with personal best, same meter."
          ]
        },
        {
          heading: "Variability",
          points: [
            "Twice daily for 2 weeks; (highest - lowest)/mean x 100.",
            "Over 10% by GINA in adults; 20% or more by the UK guideline."
          ]
        },
        {
          heading: "Action values",
          points: [
            "SpO2 target 94-98%, or 88-92% with hypercapnia risk; below 90% oxygen and transfer.",
            "PEF 33-50% acute severe; below 33% life-threatening."
          ]
        },
        {
          heading: "Limits and referral",
          points: [
            "Normal values do not overrule a sick patient.",
            "Refer for spirometry, ABG, imaging and unexplained desaturation."
          ]
        }
      ],
      mustDraw: [
        "Table of SpO2 values with action",
        "PEF chart showing morning dips"
      ],
      markSplit: [
        {
          part: "Definitions and technique",
          marks: 3
        },
        {
          part: "Errors including skin colour",
          marks: 2
        },
        {
          part: "PEF variability with calculation",
          marks: 2
        },
        {
          part: "Action values",
          marks: 2
        },
        {
          part: "Limits and referral",
          marks: 1
        }
      ],
      keywords: [
        "SpO2",
        "PEF",
        "variability",
        "carbon monoxide",
        "skin tone",
        "ABG"
      ]
    },
    {
      id: "respiratory-pulse-oximetry-peak-flow-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Write a short note on the six-minute walk test.",
      openingLines: [
        "The six-minute walk test is a self-paced, submaximal field test of functional exercise capacity.",
        "The distance walked in 6 minutes on a flat course is recorded with SpO2 and symptom scores."
      ],
      answer: [
        {
          heading: "Indications",
          points: [
            "COPD, ILD, pulmonary hypertension, heart failure, rehabilitation and ambulatory oxygen."
          ]
        },
        {
          heading: "Contraindications",
          points: [
            "Recent MI or unstable angina, syncope, uncontrolled arrhythmia, acute respiratory failure."
          ]
        },
        {
          heading: "Method",
          points: [
            "30 m corridor, standard words each minute, continuous SpO2, two tests and best distance."
          ]
        },
        {
          heading: "Stop and interpret",
          points: [
            "Stop for chest pain, staggering, severe breathlessness or SpO2 below 80%.",
            "30 m is the minimal important difference; report lowest SpO2 and Borg."
          ]
        }
      ],
      mustDraw: [
        "Corridor with cones 30 m apart"
      ],
      markSplit: [
        {
          part: "Definition and indications",
          marks: 1
        },
        {
          part: "Contraindications",
          marks: 1
        },
        {
          part: "Method",
          marks: 2
        },
        {
          part: "Interpretation",
          marks: 1
        }
      ],
      keywords: [
        "6MWD",
        "30 m",
        "Borg",
        "desaturation"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "ERS/ATS Technical Standard: field walking tests in chronic respiratory disease, 2014",
    "NICE/BTS/SIGN Asthma guideline NG245, 2024",
    "GINA Global Strategy for Asthma Management and Prevention (current report)",
    "BTS Guideline for oxygen use in adults in healthcare and emergency settings, 2017",
    "Martin D et al. EXAKT study of pulse oximeters and skin tone, BMJ 2026;392:e085535",
    "Sjoding MW et al. Racial bias in pulse oximetry measurement, NEJM 2020",
    "US FDA draft guidance on pulse oximeters for medical purposes, January 2025"
  ]
});
// </respiratory-pulse-oximetry-peak-flow>

// <respiratory-aqi-advice-lung-disease>
topics.push({
  id: "respiratory-aqi-advice-lung-disease",
  title: "Advising Patients on Bad-Air Days",
  oneLiner: "Bad-air-day advice is a **personal plan that matches the day's AQI band to the patient's risk**: keep controller medicines going, **cut outdoor exertion, clean one room's air, use a well-fitted N95 for unavoidable exposure**, and know the symptoms that mean step up treatment or go to hospital.",
  frequency: "core",
  keywords: [
    "air quality index",
    "AQI",
    "PM2.5",
    "PM10",
    "smog",
    "air pollution",
    "N95",
    "FFP2",
    "HEPA",
    "air purifier",
    "CADR",
    "outdoor exercise",
    "vulnerable groups",
    "chest clinic",
    "NPCCHH",
    "COPD exacerbation",
    "asthma attack",
    "stubble burning",
    "Diwali",
    "GRAP"
  ],
  sections: [
    {
      heading: "Definition and burden",
      points: [
        "**AQI** turns the levels of several pollutants into one number from **0 to 500** with six colour bands, so that the public can act on it. [Standard teaching]",
        "**Bad-air day**: for this topic, a day with an Indian AQI **above 200 (poor or worse)**, or above 100 for a patient who already gets symptoms in polluted air. [Standard teaching]",
        "**The worst pollutant sets the AQI.** Eight are considered: PM10, PM2.5, NO2, SO2, CO, ozone, ammonia and lead. In Indian winters it is usually PM2.5 or PM10. [Standard teaching]",
        "**Burden**: air pollution was linked to about 1.67 million deaths in India in 2019, about 17.8% of all deaths, in the India State-Level Disease Burden study. [Standard teaching]",
        "**Scale now**: in November 2026, 286 of 290 Indian cities with enough data exceeded the WHO daily PM2.5 guideline of 15 mcg/m3. [CREA 2026]",
        "**Not only Delhi and not only winter**: dust storms, waste burning, construction, kitchen smoke and local industry cause bad days elsewhere. [Standard teaching]",
        "**Policy (NCAP, GRAP, standards) is in the Preventive Medicine topic.** This topic covers what to tell the patient in front of you. [Standard teaching]"
      ]
    },
    {
      heading: "Who is vulnerable",
      points: [
        "**National advisory groups**: children under 5, older adults, pregnant women, people with existing illness, low-income groups and outdoor workers. [NPCCHH 2025]",
        "**Lung disease**: asthma, COPD, ILD, bronchiectasis, post-TB lung disease and lung cancer. [Standard teaching]",
        "**Heart and vessel disease**: coronary disease, heart failure, arrhythmia, previous stroke. Many deaths related to PM2.5 are cardiovascular. [Standard teaching]",
        "**Diabetes, kidney disease and obesity** add risk through vascular inflammation. [Standard teaching]",
        "**High dose from work**: traffic police, street vendors, drivers, construction workers, sweepers, delivery riders and farm workers. [Standard teaching]",
        "**Highest-risk patients in the clinic**: an attack or admission in the last 12 months, home oxygen, frequent reliever use, FEV1 below 50%, or living alone. [Standard teaching]",
        "**Smoke inside the home** (tobacco, biomass, coils, incense) can exceed the outdoor level and must be asked about in the same visit. [Standard teaching]"
      ]
    },
    {
      heading: "How bad air harms",
      points: [
        "**PM10** settles mainly in the nose and large airways; **PM2.5** reaches the alveoli; **ultrafine particles** (below 0.1 micron) can cross into blood. [Standard teaching]",
        "**Airway effects**: oxidative stress, epithelial damage, mucus, impaired ciliary clearance and nerve reflexes. The result is cough, wheeze and easier infection. [Standard teaching]",
        "**Steroid response falls** with heavy smoke exposure, which partly explains stubborn symptoms on usual doses. [Standard teaching]",
        "**Cardiovascular effects**: autonomic imbalance, endothelial dysfunction, platelet activation and higher BP, leading to angina, infarction, arrhythmia and stroke. [Standard teaching]",
        "**Ozone and NO2** are gases that irritate airways. Ozone peaks on hot sunny afternoons; NO2 is highest near traffic. [Standard teaching]",
        "**Timing**: airway irritation starts within hours, but attacks and admissions often rise over the **next 1-5 days**. The plan must continue after the sky clears. [Standard teaching]",
        "**Inhaled dose = concentration x breathing volume x time.** Hard exercise may raise ventilation tenfold, so a short run can equal many hours of rest. [Standard teaching]",
        "**Why winter is worse**: cool air near the ground is trapped under warm air (temperature inversion) with low wind, so smoke does not disperse. [Standard teaching]"
      ]
    },
    {
      heading: "AQI bands and how to read them",
      points: [
        "**Six bands**: 0-50 good, 51-100 satisfactory, 101-200 moderate, 201-300 poor, 301-400 very poor, 401-500 severe. [CPCB 2014]",
        "**24-hour PM2.5 bands (mcg/m3)**: 0-30, 31-60, 61-90, 91-120, 121-250, above 250. [CREA 2026]",
        "**The official figure is a 24-hour average** for most pollutants, so it lags behind a sudden change such as Diwali night. Look at the **hourly PM2.5** for decisions in the next few hours. [Standard teaching]",
        "**Apps may show the US AQI**, which gives a higher number for the same air. PM2.5 of 60 is 100 on the Indian scale but above 150 on the US scale. Tell patients which app to use. [Standard teaching]",
        "**The Sameer app and CPCB website** give official Indian station data. The nearest station may not represent a roadside home. [Standard teaching]",
        "**No band is risk-free**: 'satisfactory' still allows PM2.5 four times the WHO daily guideline of 15 mcg/m3. [Standard teaching]",
        "**Personal threshold**: ask the patient to note AQI and symptoms for 2-4 weeks. Some people with asthma react at 101-200. [Standard teaching]"
      ]
    },
    {
      heading: "What to ask in the clinic",
      points: [
        "**Symptoms**: cough, wheeze, chest tightness, sputum colour, night waking, breathlessness compared with usual, and eye or throat irritation. [Standard teaching]",
        "**Heart symptoms**: chest pain, palpitations, orthopnoea, ankle swelling. Do not label every winter breathlessness as pollution. [Standard teaching]",
        "**Pattern**: worse on smog days, near a road or at work, and better on travel or indoors. [Standard teaching]",
        "**Exposure**: commute, exercise time and place, job, ventilation, cooking fuel, smokers, coils and incense, and a nearby road or burning site. [Standard teaching]",
        "**Medicines**: which inhaler, how often it is missed, reliever puffs per week, spacer use and stock at home. [Standard teaching]",
        "**Mask use**: ask whether an N95 or equivalent is used on high-pollution days. This is part of the national chest clinic screening. [NPCCHH 2025]",
        "**Risk history**: last attack, steroid course, admission, ventilation, home oxygen and vaccines. [Standard teaching]"
      ]
    },
    {
      heading: "Examination and bedside tests",
      points: [
        "**Look first**: speech in sentences, accessory muscle use, cyanosis, drowsiness, respiratory rate. [Standard teaching]",
        "**Record** temperature, pulse, BP, SpO2 on room air and, in asthma, **PEF as a percentage of personal best**. [Standard teaching]",
        "**Widespread wheeze** suggests asthma or COPD. **Focal crackles, fever or bronchial breathing** suggest pneumonia. [Standard teaching]",
        "**Raised JVP, basal crackles and oedema** suggest heart failure, a common winter mimic. [Standard teaching]",
        "**Unilateral absent breath sounds**: pneumothorax or a large effusion. [Standard teaching]",
        "**Watch inhaler technique** at the same visit; a wrong technique is a more common cause of failure than a low dose. [Standard teaching]",
        "**Normal examination** with only throat and eye irritation can be managed with exposure advice. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis on a bad-air day",
      points: [
        "**Irritant symptoms alone**: burning eyes, runny nose, sore throat, dry cough, normal SpO2 and PEF, settling in cleaner air within days. [Standard teaching]",
        "**Asthma attack**: wheeze and night cough with PEF fall. [Standard teaching]",
        "**COPD exacerbation**: more breathlessness, cough and sputum over less than 14 days. [Standard teaching]",
        "**Viral infection** (influenza, COVID-19, RSV): fever, myalgia, contacts. Smog season and viral season overlap. [Standard teaching]",
        "**Pneumonia, TB or lung cancer**: fever, haemoptysis, weight loss, or cough of **2 weeks or more**. Send sputum NAAT and chest X-ray; do not blame the smog. [Standard teaching]",
        "**Heart failure, acute coronary syndrome or pulmonary embolism**: ECG and further tests as the picture suggests. [Standard teaching]",
        "**Carbon monoxide poisoning**: headache and nausea in several members of a closed, heated house. SpO2 may look normal. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations",
      points: [
        "**Mild irritation with normal signs needs no test.** There is no routine blood test for pollution exposure. [Standard teaching]",
        "**PEF and SpO2** at every visit for a patient with chronic lung disease. [Standard teaching]",
        "**Chest X-ray** for fever, focal signs, haemoptysis, SpO2 below 94%, cough of 2 weeks or more, or no response to treatment. [Standard teaching]",
        "**ECG**, with troponin if needed, for chest pain, unexplained breathlessness or known heart disease. [Standard teaching]",
        "**ABG** in COPD with SpO2 below 92%, drowsiness or rising oxygen need. [Standard teaching]",
        "**Spirometry when stable** if a patient has symptoms every smog season and no diagnosis. Many have undiagnosed asthma or COPD. [Standard teaching]",
        "**Avoid** detox tests, heavy-metal panels and repeated CT scans in people without a clinical reason. [Standard teaching]"
      ]
    },
    {
      heading: "Step 1: cut the exposure",
      points: [
        "**Check the AQI each morning and evening** and plan the day, as with a weather forecast. [Standard teaching]",
        "**Shift the time**: in winter, PM2.5 usually peaks in the **early morning and late evening**. Noon to mid-afternoon is often better. On hot high-ozone days choose early morning. [Standard teaching]",
        "**National advice**: avoid outdoor morning and late-evening walks, runs and exercise on poor to severe days. [NCDC/MoHFW 2024]",
        "**Shift the place**: a route away from the main road, a park rather than a roadside. In a car, close windows and use recirculation, with fresh air for a few minutes on long trips. [Standard teaching]",
        "**Windows**: close them during peak hours and open them briefly when the outdoor level is lowest. Always ventilate while cooking. [Standard teaching]",
        "**Stop indoor sources**: no smoking, coils, incense, candles, waste burning or dry sweeping. Use wet mopping and LPG or electric cooking. [Standard teaching]",
        "**Never burn coal or wood in a closed room** for warmth. Carbon monoxide can kill overnight. [Standard teaching]",
        "**Workers**: ask for changed hours, rotation, breaks indoors, wet dust suppression and a proper respirator. A letter from the doctor helps. [Standard teaching]"
      ]
    },
    {
      heading: "Step 2: masks",
      points: [
        "**N95 or FFP2** filters at least **94-95%** of fine test particles when it seals. The seal matters as much as the filter. [Standard teaching]",
        "**Cloth masks** do little against PM2.5, and **surgical masks** leak at the sides. [ERS 2020]",
        "**How strong is the evidence?** Close-fitting N95 masks may be considered for unavoidable exposure after explaining their limits. [ERS 2020] A Cochrane review found the evidence for masks very uncertain. [Cochrane 2021]",
        "**Fit check**: mould the nose clip, cover the mask with both hands, breathe out and feel for leaks. A beard breaks the seal. [Standard teaching]",
        "**A mask does not remove gases** such as ozone, NO2 or carbon monoxide, unless it has a special activated-carbon layer, and then only partly. [Standard teaching]",
        "**Who may not tolerate it**: severe COPD, hypercapnia, heart failure, severe claustrophobia. Try it at rest indoors first and remove it if breathless, dizzy or drowsy. [Standard teaching]",
        "**Do not use in children under 2 years** or anyone who cannot take it off alone. Adult N95s do not fit small children. [Standard teaching]",
        "**Change it** when damp, dirty, damaged or hard to breathe through. Do not wash an N95. [Standard teaching]",
        "**A mask is not permission to jog** in severe smog. Staying in is better than going out masked. [Standard teaching]"
      ]
    },
    {
      heading: "Step 3: cleaner air indoors",
      points: [
        "**A HEPA purifier lowers indoor PM2.5**, but the health gain in trials is smaller and less certain than the fall in particles. [Standard teaching]",
        "**CLEAN AIR trial in COPD**: no difference in the overall quality-of-life score at 6 months, but a benefit in those who used the cleaner more than 80% of the time. [CLEAN AIR 2022]",
        "**Choose size by CADR** (clean air delivery rate): room volume x 5 air changes an hour. A 4 x 3 x 3 m room is 36 m3 and needs about **180 m3/hour**. [Standard teaching]",
        "**Use it properly**: one bedroom, doors and windows closed, day and night on a high enough speed, 20-30 cm from walls, filter changed on time. [Standard teaching]",
        "**Avoid ozone generators and ionisers**, because ozone irritates airways. HEPA alone does not remove gases. [Standard teaching]",
        "**Cannot afford one?** Choose the room farthest from the road, close gaps, wet mop, stop smoke sources and use exhaust ventilation when cooking. These come first for everyone. [Standard teaching]",
        "**House plants, salt lamps and camphor** do not clean room air in a useful way. Camphor and incense add irritants. [Standard teaching]",
        "**Air conditioners recirculate** and cool but do not remove much PM2.5 unless fitted with a fine filter. [Standard teaching]"
      ]
    },
    {
      heading: "Exercise and rehabilitation",
      points: [
        "**Do not stop exercise; move it.** Inactivity harms patients with COPD, diabetes and heart disease all year. [Standard teaching]",
        "**AQI up to 100**: usual outdoor activity. **101-200**: usual for healthy people; sensitive patients reduce intensity and duration. [Standard teaching]",
        "**201-300**: sensitive patients exercise indoors; others avoid long or hard outdoor effort. [Standard teaching]",
        "**Above 300**: everyone moves exercise indoors. **Above 400**: indoor activity should be light unless the air is filtered. [Standard teaching]",
        "**Indoor choices**: walking in the house, sit-to-stand, stairs, resistance bands, yoga postures and breathing exercises in a smoke-free room. [Standard teaching]",
        "**Asthma**: use the reliever 5-15 minutes before exercise if advised, with a warm-up, and stop for wheeze. [Standard teaching]",
        "**Schoolchildren**: move assembly and sports indoors above 200, and keep the inhaler with the child. [Standard teaching]",
        "**Cyclists and walkers** at low to moderate pollution still gain more than they lose from activity. [Standard teaching]"
      ]
    },
    {
      heading: "Step 4: medicines and step-up",
      points: [
        "**Continue the controller every day.** Missing ICS in smog season is more dangerous than the smog alone. [Standard teaching]",
        "**Do not start steroids, antibiotics or nebulisers just because the AQI is high.** Step up for symptoms or PEF fall, as in the written plan. [Standard teaching]",
        "**Asthma, ICS-formoterol user**: take one extra budesonide-formoterol 200/6 inhalation when symptoms occur. Seek care if more than **12 inhalations in 24 hours** are needed by an adult. [Standard teaching]",
        "**Asthma, salbutamol user**: 2-4 puffs by spacer as needed, always with ICS. Needing it again within 4 hours means same-day review. [Standard teaching]",
        "**COPD**: keep LABA/LAMA going, add salbutamol 2-4 puffs every 4-6 hours. For a true exacerbation, **prednisolone 40 mg daily for 5 days**; add an antibiotic only if sputum is purulent with more volume or breathlessness. [Standard teaching]",
        "**Heart disease**: continue antiplatelet, statin, beta-blocker and BP medicines. Do not start aspirin for pollution. [Standard teaching]",
        "**Irritated nose and eyes**: saline nasal rinse with clean boiled water, lubricant eye drops, and a nasal steroid if there is rhinitis. [Standard teaching]",
        "**Not proven**: jaggery, detox teas, steam, antioxidant tablets and glutathione. Steam also causes burns. [Standard teaching]",
        "**Before the season (September)**: check technique, refill 1-2 months of medicines, update influenza and pneumococcal vaccines, and write the plan. [Standard teaching]"
      ]
    },
    {
      heading: "When to admit and emergency care",
      points: [
        "**Admit** for SpO2 below 92% (or below the usual target in COPD), respiratory rate 30 or more, PEF below 50% after treatment, confusion, cyanosis, or no safe home. [Standard teaching]",
        "**Oxygen**: target **94-98%**, or **88-92%** in COPD with hypercapnia risk. [Standard teaching]",
        "**Asthma**: salbutamol 2.5-5 mg with ipratropium 0.5 mg by nebuliser, repeated every 20 minutes in the first hour, plus prednisolone 40-50 mg orally or hydrocortisone 100 mg IV. [Standard teaching]",
        "**COPD**: the same bronchodilators, air-driven if hypercapnic, prednisolone 40 mg, and **NIV for pH 7.35 or less with PaCO2 above 45 mmHg**. [Standard teaching]",
        "**Chest pain**: ECG within 10 minutes. [Standard teaching]",
        "**Facility planning**: expect more visits for several days. Check oxygen, nebulisers, spacers, steroids, NIV and bed capacity. [Standard teaching]",
        "**At discharge**: give an air plan too. Sending a patient back to a smoky room with the same inhaler invites readmission. [Standard teaching]"
      ]
    },
    {
      heading: "Special groups, follow-up and national programme",
      points: [
        "**Pregnancy**: exposure is linked with low birth weight and preterm birth. Reduce exposure, continue inhalers, and avoid kitchen smoke. [Standard teaching]",
        "**Children**: they breathe more air per kilogram. Give indoor play, no coils, and early review for fast breathing. [Standard teaching]",
        "**Older people**: symptoms may be only fatigue or confusion. Phone them during a severe spell. [Standard teaching]",
        "**Low-income families**: advise free steps first (time, route, wet mopping, no burning) and link to LPG under PMUY. [Standard teaching]",
        "**Chest clinics**: the 2025 guidance asks for services for pollution-related illness at hospitals and community health centres, with extra hours in the polluted months, about September to March. [NPCCHH 2025]",
        "**Follow-up**: within 2-7 days after an attack, then before the next season. Record AQI-related visits if your centre is a surveillance site. [Standard teaching]",
        "**Refer** for repeated attacks, need for oral steroids twice a year, unexplained SpO2 fall, or suspected work disease. [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates and viva angle",
      points: [
        "**October-November 2025**: the Health Ministry issued an updated air pollution advisory and a chest clinic guidance note under the climate and health programme. [NPCCHH 2025]",
        "**Indian AQI bands had not changed** in the sources seen in December 2026. [CREA 2026]",
        "**WHO 2021 guideline**: PM2.5 5 mcg/m3 yearly and 15 daily; PM10 15 yearly and 45 daily. [Standard teaching]",
        "**Viva: 'Should all patients with asthma double their steroid on a severe day?'** No. Take the usual controller, reduce exposure, and step up for symptoms by the written plan. [Standard teaching]",
        "**Viva: 'N95 or purifier?'** First reduce sources and exertion; N95 for unavoidable travel; purifier for the bedroom of a high-risk patient who can afford it. [Standard teaching]",
        "**Common mistake**: advising a morning walk for a patient with COPD in December smog. [Standard teaching]",
        "**Personal steps are second best.** Say so, and support cleaner air for the community. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "AQI band, effect and advice",
      columns: [
        "AQI and band",
        "24-hour PM2.5 (mcg/m3)",
        "Likely effect",
        "Healthy adult",
        "Lung or heart disease"
      ],
      rows: [
        [
          "0-50 Good",
          "0-30",
          "Minimal",
          "Usual activity",
          "Usual activity"
        ],
        [
          "51-100 Satisfactory",
          "31-60",
          "Minor discomfort in sensitive people",
          "Usual activity",
          "Usual; note symptoms"
        ],
        [
          "101-200 Moderate",
          "61-90",
          "Discomfort in lung or heart disease",
          "Usual activity",
          "Reduce long, hard outdoor effort"
        ],
        [
          "201-300 Poor",
          "91-120",
          "Discomfort in most on long exposure",
          "Reduce hard outdoor effort",
          "Exercise indoors; N95 if travel needed"
        ],
        [
          "301-400 Very poor",
          "121-250",
          "Respiratory illness on long exposure",
          "Exercise indoors",
          "Stay in cleaner room; plan ready"
        ],
        [
          "401-500 Severe",
          "Above 250",
          "Affects healthy people too",
          "Avoid outdoor activity",
          "Stay indoors, light activity, daily symptom check"
        ]
      ]
    },
    {
      heading: "Masks compared",
      columns: [
        "Mask",
        "PM2.5",
        "Gases",
        "Advice"
      ],
      rows: [
        [
          "Cloth or scarf",
          "Poor",
          "No",
          "Not for smog protection"
        ],
        [
          "Surgical",
          "Limited, leaks at the sides",
          "No",
          "Better than cloth; mainly for infection control"
        ],
        [
          "N95 or FFP2",
          "High if sealed",
          "No",
          "Best choice for unavoidable exposure"
        ],
        [
          "N95 with valve",
          "High if sealed",
          "No",
          "Easier to breathe out; does not protect others from infection"
        ],
        [
          "N95 with carbon layer",
          "High if sealed",
          "Partial",
          "Costly; changes needed often"
        ]
      ]
    },
    {
      heading: "Medicine step-up on bad-air days",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Budesonide-formoterol 200/6",
          "1 inhalation as needed, plus usual maintenance",
          "Seek care over 12 in 24 hours (adult)",
          "Thrush, tremor; rinse mouth"
        ],
        [
          "Salbutamol 100 mcg",
          "2-4 puffs by spacer",
          "Every 4-6 hours as needed",
          "Tremor, palpitations, low potassium"
        ],
        [
          "Prednisolone, asthma attack",
          "40-50 mg oral daily",
          "5-7 days",
          "Hyperglycaemia, mood change; assess first"
        ],
        [
          "Prednisolone, COPD exacerbation",
          "40 mg oral daily",
          "5 days",
          "Hyperglycaemia, infection"
        ],
        [
          "Amoxicillin-clavulanate, purulent COPD exacerbation",
          "625 mg oral three times daily",
          "5 days",
          "Diarrhoea, rash, penicillin allergy"
        ],
        [
          "Ipratropium",
          "0.5 mg nebulised",
          "Every 4-6 hours in an attack",
          "Dry mouth, urinary retention, glaucoma"
        ]
      ]
    },
    {
      heading: "Is it only the smog?",
      columns: [
        "Condition",
        "Clue",
        "First test"
      ],
      rows: [
        [
          "Irritation",
          "Eyes and throat, normal signs",
          "None"
        ],
        [
          "Asthma attack",
          "Wheeze, night cough",
          "PEF, SpO2"
        ],
        [
          "COPD exacerbation",
          "More sputum and breathlessness",
          "SpO2, ABG if low"
        ],
        [
          "Pneumonia",
          "Fever, focal crackles",
          "Chest X-ray"
        ],
        [
          "Tuberculosis",
          "Cough 2 weeks or more, weight loss",
          "Sputum NAAT, X-ray"
        ],
        [
          "Heart failure or ACS",
          "Orthopnoea, chest pain",
          "ECG, X-ray, troponin"
        ],
        [
          "Carbon monoxide",
          "Headache, whole family affected",
          "Co-oximetry"
        ]
      ]
    },
    {
      heading: "Purifier checklist",
      columns: [
        "Point",
        "Ask for"
      ],
      rows: [
        [
          "Filter",
          "True HEPA"
        ],
        [
          "Size",
          "CADR in m3/hour at least 5 x room volume"
        ],
        [
          "Ozone",
          "No ioniser or ozone mode"
        ],
        [
          "Use",
          "Bedroom, closed door, most of the day and night"
        ],
        [
          "Running cost",
          "Filter price and change interval"
        ]
      ]
    }
  ],
  redFlags: [
    "Unable to speak full sentences, or respiratory rate **30 or more**",
    "**SpO2 below 92%**, or below the patient's agreed COPD target",
    "**PEF below 50%** of best or no relief from the reliever within 15-20 minutes",
    "**Drowsiness, confusion or blue lips**",
    "**Chest pain, fainting or new palpitations**",
    "**Haemoptysis**, high fever or cough of 2 weeks or more",
    "Headache and vomiting in **several people in a closed heated room**"
  ],
  pearls: [
    "**AIR**: Avoid exertion, Indoor clean air, Regular medicines.",
    "**Dose = level x breathing x time**: exercise multiplies all pollution.",
    "**200, 300, 400**: poor begins after 200, very poor after 300, severe after 400.",
    "**N95 stops particles, not gases.**",
    "**HEPA needs hours**: benefit appears in those who keep it on.",
    "**Winter: avoid dawn. Summer ozone: avoid afternoon.**",
    "**Symptoms, not AQI, trigger steroids.**",
    "**Two weeks of cough is TB until tested**, even in smog."
  ],
  mcqs: [
    {
      id: "respiratory-aqi-advice-lung-disease-q1",
      stem: "The CPCB AQI is 340 today. A 66-year-old man with COPD walks at 6 am every day. What is the best advice?",
      options: [
        "Walk as usual with a cloth mask",
        "Stop all activity until spring",
        "Take prednisolone before the walk",
        "Exercise indoors and continue regular inhalers"
      ],
      answer: 3,
      explanation: "AQI 340 is very poor, and early morning is often the worst time in winter, so exercise should move indoors while inhalers continue. Cloth masks do little for PM2.5, inactivity causes deconditioning, and steroids treat an exacerbation, not exposure.",
      difficulty: "easy"
    },
    {
      id: "respiratory-aqi-advice-lung-disease-q2",
      stem: "A woman with asthma lives in a bedroom of 5 x 4 x 3 m. For 5 air changes an hour, what CADR should her purifier have?",
      options: [
        "60 m3/hour",
        "300 m3/hour",
        "100 m3/hour",
        "1200 m3/hour"
      ],
      answer: 1,
      explanation: "Room volume is 60 m3 and 60 x 5 = 300 m3/hour. The figure 60 is only the volume, 100 would give fewer than 2 changes an hour, and 1200 would be 20 changes, which is far more than needed at home.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-aqi-advice-lung-disease-q3",
      stem: "A well-controlled patient with asthma on maintenance and reliever budesonide-formoterol asks what to do on a day with AQI 420. She has no symptoms. What is best?",
      options: [
        "Continue the usual inhaler, stay indoors, and use an extra inhalation if symptoms occur",
        "Double the maintenance dose for a month",
        "Start prednisolone 40 mg for prevention",
        "Change the reliever to salbutamol alone"
      ],
      answer: 0,
      explanation: "With no symptoms she continues her controller and reduces exposure, using the as-needed inhalation if symptoms begin. Routine doubling or preventive prednisolone exposes her to harm without proven benefit. Salbutamol alone removes the ICS and raises the risk of attacks.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-aqi-advice-lung-disease-q4",
      stem: "On the evening after Diwali, hourly PM2.5 is 480 mcg/m3 but the official AQI reads 260. What is the most likely reason?",
      options: [
        "PM2.5 is not part of the Indian AQI",
        "The AQI measures only gases",
        "The AQI uses 24-hour averages and lags behind sudden change",
        "AQI cannot go above 300"
      ],
      answer: 2,
      explanation: "The official index uses a 24-hour average for PM2.5, so a sudden peak is diluted by earlier cleaner hours. PM2.5 is one of eight pollutants in the index, the index includes particles and gases, and it runs to 500.",
      difficulty: "hard"
    },
    {
      id: "respiratory-aqi-advice-lung-disease-q5",
      stem: "During a smog week a 45-year-old driver has cough for 3 weeks, evening fever and 4 kg weight loss. What should be done first?",
      options: [
        "Prescribe an N95 mask and review after winter",
        "Send sputum for NAAT and take a chest X-ray",
        "Start a high-dose ICS inhaler",
        "Order a heavy-metal panel"
      ],
      answer: 1,
      explanation: "Cough of 2 weeks or more with fever and weight loss needs TB testing whatever the air quality. A mask alone delays diagnosis, ICS has no indication without airway disease, and a heavy-metal panel does not explain this picture.",
      difficulty: "moderate"
    }
  ],
  theory: [
    {
      id: "respiratory-aqi-advice-lung-disease-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "A 62-year-old man with COPD and ischaemic heart disease lives beside a busy road. The AQI has been above 350 for a week. How will you assess and advise him?",
      openingLines: [
        "The air quality index converts pollutant levels into a 0-500 scale; a value above 300 is very poor and can worsen lung and heart disease.",
        "Management combines clinical assessment, exposure reduction, optimised medicines and a written plan for worsening."
      ],
      answer: [
        {
          heading: "Assess today",
          points: [
            "Symptoms against baseline, chest pain, sputum, fever, exposure and mask use.",
            "Respiratory rate, SpO2, signs of heart failure; ECG; X-ray if indicated."
          ]
        },
        {
          heading: "Reduce exposure",
          points: [
            "Check AQI, avoid early morning and roadside, close windows at peaks.",
            "No smoking, incense, coils or coal heating."
          ]
        },
        {
          heading: "Protection",
          points: [
            "Sealed N95 for unavoidable travel, with limits explained.",
            "HEPA purifier in the bedroom, CADR 5 x room volume."
          ]
        },
        {
          heading: "Exercise",
          points: [
            "Continue indoors; do not stop rehabilitation."
          ]
        },
        {
          heading: "Medicines",
          points: [
            "Regular LABA/LAMA and cardiac drugs; spare salbutamol.",
            "Prednisolone 40 mg for 5 days for an exacerbation; antibiotic if purulent."
          ]
        },
        {
          heading: "When to come",
          points: [
            "Drowsy, SpO2 below agreed value, chest pain, no relief from reliever."
          ]
        },
        {
          heading: "Prevention",
          points: [
            "Influenza and pneumococcal vaccines, stop smoking, pre-season review, chest clinic."
          ]
        }
      ],
      mustDraw: [
        "AQI band table with advice",
        "Written bad-air-day plan in three colours"
      ],
      markSplit: [
        {
          part: "Assessment",
          marks: 2
        },
        {
          part: "AQI interpretation",
          marks: 1
        },
        {
          part: "Exposure, mask and purifier",
          marks: 3
        },
        {
          part: "Medicines and exercise",
          marks: 2
        },
        {
          part: "Red flags and prevention",
          marks: 2
        }
      ],
      keywords: [
        "AQI",
        "PM2.5",
        "N95",
        "HEPA",
        "step-up",
        "vulnerable"
      ]
    },
    {
      id: "respiratory-aqi-advice-lung-disease-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on masks and air purifiers for patients with chronic lung disease.",
      openingLines: [
        "Masks and purifiers are personal measures that reduce inhaled particles; they come after source control and avoiding exertion outdoors.",
        "The evidence for health benefit is limited, so advice is matched to risk, cost and tolerance."
      ],
      answer: [
        {
          heading: "Masks",
          points: [
            "N95 filters fine particles if sealed; cloth and surgical masks are poor.",
            "No effect on gases; remove if breathless."
          ]
        },
        {
          heading: "Purifiers",
          points: [
            "True HEPA, CADR at least 5 x room volume per hour, no ozone.",
            "CLEAN AIR trial: benefit mainly with regular use."
          ]
        },
        {
          heading: "Limits",
          points: [
            "Not for infants or people unable to remove a mask.",
            "Cost and false security."
          ]
        },
        {
          heading: "Practical advice",
          points: [
            "Bedroom first; stop indoor smoke; keep taking inhalers."
          ]
        }
      ],
      mustDraw: [
        "Table comparing cloth, surgical and N95 masks"
      ],
      markSplit: [
        {
          part: "Masks",
          marks: 2
        },
        {
          part: "Purifiers",
          marks: 2
        },
        {
          part: "Limits and advice",
          marks: 1
        }
      ],
      keywords: [
        "N95",
        "seal",
        "HEPA",
        "CADR",
        "ozone"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "CPCB National Air Quality Index, Ministry of Environment, Forest and Climate Change, 2014",
    "MoHFW, NPCCHH: Health Advisory on Air Pollution, 2025, and Guidance note on chest clinics, November 2025",
    "WHO Global Air Quality Guidelines, 2021",
    "Carlsten C et al. Personal strategies to minimise effects of air pollution on respiratory health, European Respiratory Journal 2020",
    "Cochrane Review CD013441: individual-level interventions to reduce personal exposure to outdoor air pollution, 2021",
    "GINA Global Strategy for Asthma Management and Prevention (current report)",
    "GOLD Report on COPD, 2026"
  ]
});
// </respiratory-aqi-advice-lung-disease>

export default topics;
