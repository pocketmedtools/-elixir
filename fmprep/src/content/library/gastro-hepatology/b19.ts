import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

// <gastro-hepatology-cirrhosis-outpatient-checklist>
topics.push({
  id: "gastro-hepatology-cirrhosis-outpatient-checklist",
  title: "Outpatient Care of Compensated and Decompensated Cirrhosis",
  oneLiner: "Outpatient cirrhosis care is a **repeating checklist**: treat the cause, **score with Child-Pugh and MELD**, keep surveillance dates for **liver cancer and varices**, feed the patient, vaccinate, prescribe safely, decide about driving, and act early on the first sign of **decompensation (ascites, variceal bleeding, encephalopathy)**.",
  frequency: "core",
  keywords: [
    "cirrhosis clinic",
    "Child-Pugh",
    "MELD",
    "MELD-Na",
    "MELD 3.0",
    "compensated cirrhosis",
    "decompensated cirrhosis",
    "cACLD",
    "HCC surveillance",
    "late evening snack",
    "sarcopenia",
    "hepatitis B vaccine",
    "paracetamol 2 g",
    "NSAID avoidance",
    "driving and encephalopathy",
    "readmission",
    "discharge bundle",
    "recompensation",
    "carvedilol"
  ],
  sections: [
    {
      heading: "Definition and why a checklist",
      points: [
        "**Compensated cirrhosis**: cirrhosis with no present or past ascites, variceal bleeding or overt encephalopathy. The patient may feel completely well. [Standard teaching]",
        "**Decompensated cirrhosis**: any one of these has occurred. **Further decompensation** means a second event or a complication such as recurrent bleeding, refractory ascites, SBP or hepatorenal syndrome. [Standard teaching]",
        "**Prognosis changes sharply**: median survival is more than **12 years** when compensated and about **2 years** after decompensation. [Standard teaching]",
        "**Yearly risk**: about **5-7%** of compensated patients decompensate each year. The clinic's main job is to prevent that first event. [Standard teaching]",
        "**Care gaps are predictable**: missed ultrasound, missed endoscopy, NSAID use, protein restriction, no vaccines and no plan after discharge. [Standard teaching]",
        "**Newer term**: experts now prefer **advanced chronic liver disease** to 'cirrhosis', because stiffness tests find patients before nodules are visible. [Baveno VIII 2026]",
        "**Scope**: treatment of ascites, varices, encephalopathy and hepatorenal syndrome is in their own topics. This topic is the outpatient system that holds them together. [Standard teaching]"
      ]
    },
    {
      heading: "Step 1: confirm the cause and remove it",
      points: [
        "**Main causes in India**: alcohol, metabolic fatty liver (MASLD), hepatitis B and hepatitis C. More than one is common. [Standard teaching]",
        "**Test every patient once**: HBsAg, anti-HCV, HIV, glucose or HbA1c, lipids. Add ANA, smooth-muscle antibody, IgG, ferritin with transferrin saturation, and ceruloplasmin (young patients) if the cause is unclear. [Standard teaching]",
        "**Alcohol**: advise complete abstinence and record it at each visit. **Baclofen 5 mg three times daily, rising to 10 mg three times daily**, is the usual drug in cirrhosis; it can sedate and worsen encephalopathy. [Standard teaching]",
        "**Hepatitis B with cirrhosis**: treat if HBV DNA is detectable, whatever the ALT. **Tenofovir** is free under NVHCP. Never stop it without specialist advice. [Standard teaching]",
        "**Hepatitis C**: treat all. In decompensated disease use a **protease-inhibitor-free** regimen under a specialist centre. [Standard teaching]",
        "**MASLD**: weight loss with muscle preservation, diabetes, BP and lipid control. [Standard teaching]",
        "**Stop liver toxins**: herbal powders, giloy, anabolic steroids and unneeded supplements. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology that guides the clinic",
      points: [
        "**Two problems run together**: portal hypertension (varices, ascites, low platelets) and liver cell failure (jaundice, high INR, low albumin). [Standard teaching]",
        "**Clinically significant portal hypertension** begins at a portal pressure gradient of **10 mmHg**. This is the stage before decompensation when carvedilol can help. [Standard teaching]",
        "**Splanchnic vasodilatation** lowers effective blood volume, so kidneys depend on **prostaglandins and the renin-angiotensin system**. This is why NSAIDs, ACE inhibitors and ARBs can cause kidney failure in ascites. [Standard teaching]",
        "**Accelerated starvation**: poor glycogen stores make an overnight fast act like 2-3 days of fasting. Muscle is burned for glucose, which explains the late-evening snack. [Standard teaching]",
        "**Muscle clears ammonia.** Protein restriction reduces muscle and therefore worsens encephalopathy. [Standard teaching]",
        "**Altered drug handling**: less first-pass metabolism, low albumin and a sensitive brain make opioids and benzodiazepines stronger and longer acting. [Standard teaching]",
        "**Immune dysfunction** and gut bacterial leakage explain frequent infection and poor vaccine response. [Standard teaching]"
      ]
    },
    {
      heading: "Child-Pugh score",
      points: [
        "**Five items, 1-3 points each**: bilirubin, albumin, INR (or prothrombin time), ascites and encephalopathy. Total **5-15**. [Standard teaching]",
        "**Memory aid ABCDE**: Albumin, Bilirubin, Clotting, Distension (ascites), Encephalopathy. [Standard teaching]",
        "**Class A 5-6, B 7-9, C 10-15.** One-year survival is about **100%, 80% and 45%** respectively. [Standard teaching]",
        "**Uses**: bedside severity, drug dosing, operative risk, and choice of liver cancer treatment and surveillance. [Standard teaching]",
        "**Worked example**: bilirubin 3.0 (2), albumin 2.9 (2), INR 1.8 (2), mild ascites (2), no encephalopathy (1) = **9, class B**. [Standard teaching]",
        "**Limits**: ascites and encephalopathy grading is subjective, kidney function is missing, and bilirubin 4 and 30 mg/dL score the same. [Standard teaching]",
        "**In primary biliary cholangitis or sclerosing cholangitis** the bilirubin cut-offs are higher: below 4, 4-10 and above 10 mg/dL. [Standard teaching]",
        "**Score treated patients honestly**: ascites controlled by diuretics still counts as mild ascites. [Standard teaching]"
      ]
    },
    {
      heading: "MELD, MELD-Na and MELD 3.0",
      points: [
        "**MELD** uses **bilirubin, INR and creatinine**; MELD-Na adds **sodium**. Range **6-40**. It predicts 3-month mortality and ranks transplant candidates. [Standard teaching]",
        "**MELD 3.0** also includes **albumin and female sex** and caps creatinine at 3 mg/dL, because older versions underestimated risk in women. [Standard teaching]",
        "**Formula**: 3.78 x ln(bilirubin) + 11.2 x ln(INR) + 9.57 x ln(creatinine) + 6.43. Values below 1 are entered as 1. Use a calculator in practice. [Standard teaching]",
        "**Worked example**: bilirubin 3, INR 1.8, creatinine 1.2 gives 4.2 + 6.6 + 1.7 + 6.4 = about **19**. [Standard teaching]",
        "**Three-month mortality in inpatients** by MELD: below 10 about 2%, 10-19 about 6%, 20-29 about 20%, 30-39 about 50%, 40 about 70%. [Standard teaching]",
        "**Refer for transplant assessment at MELD 15 or more or after any decompensation**, even if MELD is lower. [Standard teaching]",
        "**What MELD misses**: refractory ascites, repeated encephalopathy, frailty and small liver cancer. [Standard teaching]",
        "**False rise**: warfarin raises INR, and Gilbert syndrome or haemolysis raises bilirubin. [Standard teaching]"
      ]
    },
    {
      heading: "History at every visit",
      points: [
        "**Ask the decompensation questions**: abdominal swelling, black stool or vomiting blood, confusion, sleep reversal, fever, reduced urine, jaundice. [Standard teaching]",
        "**Collateral history** from the caregiver finds encephalopathy that the patient denies: errors with money, slow phone use, day sleepiness. [Standard teaching]",
        "**Alcohol** in the last month, with a non-judgemental tone. **Bowel movements per day** in those on lactulose. [Standard teaching]",
        "**Medicines and shop-bought drugs**: ask by name about diclofenac, 'pain powder', sleeping tablets, herbal tonics. [Standard teaching]",
        "**Food**: number of meals, night snack, protein sources, salt, appetite and weight change. [Standard teaching]",
        "**Function**: falls, stairs, work, driving and mood. Screen for depression and caregiver strain. [Standard teaching]",
        "**Itch, cramps, sexual problems and poor sleep** are common and rarely volunteered. [Standard teaching]"
      ]
    },
    {
      heading: "Examination at every visit",
      points: [
        "**Weight, BP, pulse, temperature** every time. In ascites, weight guides diuretics better than girth. [Standard teaching]",
        "**Look for** jaundice, spider naevi, palmar erythema, gynaecomastia, bruising, oedema and muscle wasting at the temples and thighs. [Standard teaching]",
        "**Encephalopathy check**: orientation, **asterixis**, and an **animal naming test**: fewer than 10 animals in 60 seconds suggests covert encephalopathy in an educated adult. [Standard teaching]",
        "**Abdomen**: shifting dullness, spleen, umbilical hernia (risk of rupture), tenderness. [Standard teaching]",
        "**Frailty**: hand grip, five chair stands (more than 15 seconds is abnormal), and walking speed. [Standard teaching]",
        "**BMI misleads in ascites.** Use dry weight: subtract about 5% for mild, 10% for moderate and 15% for tense ascites, and a further 5% for leg oedema. [Standard teaching]",
        "**Teeth and feet** are worth a look: infection there is treatable and may block transplant. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis: is this decompensation or something else?",
      points: [
        "**New ascites**: portal hypertension, but also TB peritonitis, malignancy and heart failure. Tap every new ascites; **SAAG 1.1 g/dL or more** indicates portal hypertension. [Standard teaching]",
        "**Confusion**: encephalopathy, or hypoglycaemia, subdural haematoma, hyponatraemia, sepsis, alcohol withdrawal, drugs or Wernicke encephalopathy. [Standard teaching]",
        "**Sudden worsening without cause**: think liver cancer, portal vein thrombosis, infection, drug or herbal injury, alcohol, hepatitis B flare. [Standard teaching]",
        "**Low haemoglobin**: varices, portal gastropathy, peptic ulcer, haemorrhoids or folate deficiency. [Standard teaching]",
        "**Rising creatinine**: over-diuresis, infection, NSAID, contrast or hepatorenal syndrome. [Standard teaching]",
        "**Breathlessness**: hepatic hydrothorax, tense ascites, hepatopulmonary syndrome (worse on sitting up), anaemia or infection. [Standard teaching]",
        "**Leg swelling alone**: amlodipine, venous disease and kidney disease also cause it. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations and surveillance dates",
      points: [
        "**Blood tests every 3-6 months if compensated, every 1-3 months if decompensated**: CBC, bilirubin, ALT, albumin, INR, creatinine, sodium, potassium. Recalculate both scores. [Standard teaching]",
        "**Liver cancer: ultrasound every 6 months, with or without AFP.** Several guidelines agree on the 6-month interval. In Child-Pugh C, continue only if the patient is a transplant candidate. [Standard teaching]",
        "**A new nodule of 1 cm or more, or AFP of 20 ng/mL or more**: multiphase CT or MRI. A nodule below 1 cm: repeat ultrasound in 3 months. [Standard teaching]",
        "**Varices**: endoscopy at diagnosis can be skipped if stiffness is **below 20 kPa and platelets above 150,000**, or if the patient already takes a beta-blocker for portal hypertension. [Standard teaching]",
        "**Repeat endoscopy** if no varices: every **2 years** with an active cause and every **3 years** if the cause is controlled. With small varices: 1-2 years. At decompensation: repeat without waiting. [Standard teaching]",
        "**Stiffness 25 kPa or more** by FibroScan indicates clinically significant portal hypertension in most causes. [Standard teaching]",
        "**Yearly**: vitamin D, HbA1c or glucose (HbA1c may read falsely low), HBV DNA if on treatment, and frailty check. **Bone density** in cholestatic disease, steroids or fracture. [Standard teaching]",
        "**Put dates in the patient's booklet and phone.** An undated plan is not surveillance. [Standard teaching]"
      ]
    },
    {
      heading: "Outpatient drug treatment",
      points: [
        "**Carvedilol** 6.25 mg once daily, increased to 12.5 mg daily, for clinically significant portal hypertension or high-risk varices. Stop or reduce if systolic BP falls **below 90 mmHg**, or in acute kidney injury. [Standard teaching]",
        "**Diuretics**: spironolactone 100 mg with or without furosemide 40 mg. Aim for loss of up to **0.5 kg a day** without oedema and **1 kg a day** with oedema. Check electrolytes within 1-2 weeks. [Standard teaching]",
        "**Stop diuretics** if sodium is below 125 mmol/L, creatinine rises, potassium is out of range, or encephalopathy or severe cramps appear. [Standard teaching]",
        "**Lactulose** 15-30 mL two or three times daily for **2-3 soft stools**; add **rifaximin 550 mg twice daily** after a second overt episode. [Standard teaching]",
        "**SBP prevention after one episode**: norfloxacin 400 mg daily, or ciprofloxacin 500 mg daily, under specialist review. [Standard teaching]",
        "**Statins** are safe and useful in class A and B with a cardiovascular indication. Use low doses in B and avoid starting in class C. [Standard teaching]",
        "**PPI only for a real indication**, because long use is linked with SBP and encephalopathy. [Standard teaching]",
        "**Metformin** may continue in compensated disease with eGFR above 30 mL/min. Stop it in decompensation, sepsis or heavy drinking; insulin is safer then. [Standard teaching]"
      ]
    },
    {
      heading: "Nutrition and exercise",
      points: [
        "**Energy 35 kcal/kg a day** for a non-obese adult. [EASL 2019] **Protein 1.2 g/kg a day** if compensated and well nourished, **1.5 g/kg** if malnourished or sarcopenic. [ESPEN 2019]",
        "**For a 60 kg adult**: about 2100 kcal and 72-90 g protein. **Do not restrict protein in encephalopathy.** [Standard teaching]",
        "**Small meals every 3-4 hours and a late-evening snack** with about 50 g carbohydrate: 2 rotis with dal, a bowl of poha with curd, or milk with banana and bread. [Standard teaching]",
        "**Protein sources**: dal, curd, paneer, soya, egg, fish, chicken. Vegetable and dairy proteins are well tolerated in encephalopathy. [Standard teaching]",
        "**Salt**: in ascites limit to about **5 g salt (2 g sodium) a day**: no papad, pickle, packaged namkeen or extra table salt. Avoid potassium salt substitutes with spironolactone. Do not make food so bland that intake falls. [Standard teaching]",
        "**Fluid restriction** only if sodium is below 125 mmol/L. [Standard teaching]",
        "**Exercise**: walking 30 minutes most days plus sit-to-stand and light resistance twice a week. Avoid heavy straining with large untreated varices. [Standard teaching]",
        "**Obesity**: lose 5-10% slowly, while keeping protein high. Avoid crash diets. [Standard teaching]",
        "**Vitamins**: thiamine in alcohol use, vitamin D if low, zinc if deficient. Avoid iron unless deficient and vitamin A supplements. [Standard teaching]"
      ]
    },
    {
      heading: "Vaccines and infection prevention",
      points: [
        "**Give early**: response falls as cirrhosis advances. Seroconversion to hepatitis B vaccine in cirrhosis ranges from 16 to 79%. [Standard teaching]",
        "**Hepatitis A**: 2 doses of inactivated vaccine 6 months apart if anti-HAV IgG is negative. [Standard teaching]",
        "**Hepatitis B**: 0, 1 and 6 months. Many centres use **double dose (40 mcg)** in cirrhosis. Check anti-HBs 1-2 months later; the target is **10 mIU/mL or more**, and repeat the course if lower. [Standard teaching]",
        "**Influenza**: inactivated, every year. Live nasal vaccine is contraindicated. [Standard teaching]",
        "**Pneumococcal**: one dose of PCV20, or PCV15 (or PCV13 where that is available) followed by PPSV23. [Standard teaching]",
        "**Also**: Tdap once then Td every 10 years, COVID-19 as nationally advised, and **recombinant zoster** 2 doses from age 50 or if immunosuppressed. Avoid live vaccines on immunosuppression or near transplant. [Standard teaching]",
        "**Food and water safety**: no raw shellfish or undercooked fish, safe water and hand washing. [Standard teaching]",
        "**Fever is an emergency** in ascites: tap the fluid the same day, because SBP may have few signs. [Standard teaching]"
      ]
    },
    {
      heading: "Safe analgesia and other prescribing",
      points: [
        "**Paracetamol is the first choice, up to 2 g a day**: 500 mg every 6 hours. Count combination cold and pain tablets too. Use less in active heavy drinking or malnutrition. [Standard teaching]",
        "**Avoid all oral and injected NSAIDs, including COX-2 inhibitors**: kidney failure, diuretic resistance and bleeding. [Standard teaching]",
        "**Topical NSAID** on a small area for a short time may be considered in compensated disease; safety data are limited. Heat, physiotherapy and a joint injection are alternatives. [Standard teaching]",
        "**Neuropathic pain**: gabapentin 100-300 mg at night or pregabalin 25-75 mg, slowly increased and reduced in kidney disease. Watch for sedation. **Avoid duloxetine.** [Standard teaching]",
        "**Opioids**: last resort, small dose, longer interval, always with lactulose. Avoid codeine; avoid morphine in kidney failure. Tramadol, if used at all, 25-50 mg every 12 hours. [Standard teaching]",
        "**Sleep**: treat encephalopathy and itch first. Avoid benzodiazepines and sedating antihistamines. [Standard teaching]",
        "**Avoid or seek advice**: aminoglycosides, ACE inhibitors and ARBs in ascites, long-acting sulphonylureas, high-dose methotrexate, and herbal medicines. [Standard teaching]",
        "**Antidepressant**: sertraline 25-50 mg is reasonable, with care about bleeding. [Standard teaching]",
        "**Muscle cramps**: correct electrolytes, review diuretics, and consider baclofen 5 mg at night. Do not use quinine. [Standard teaching]"
      ]
    },
    {
      heading: "Driving, work, surgery and family life",
      points: [
        "**Driving**: stop after any **overt encephalopathy** until treated, stable and formally reassessed. Covert encephalopathy slows reaction and raises crash risk. [Standard teaching]",
        "**No Indian rule specific to cirrhosis was found at this check.** The doctor's duty is to assess, advise in writing, involve the family and record it. Fitness certificates (Form 1A) should not be signed in active encephalopathy. [Standard teaching]",
        "**Professional drivers and machine operators** need specialist assessment before returning to work. [Standard teaching]",
        "**Surgery**: any operation needs Child-Pugh, MELD and specialist input. Class C and MELD above 15 are usually reasons to defer elective surgery. [Standard teaching]",
        "**Dental extraction**: check platelets, INR and infection; do not give plasma just to correct INR. [Standard teaching]",
        "**Contraception and pregnancy**: avoid oestrogen in decompensated cirrhosis. A copper or levonorgestrel device is suitable. Planned pregnancy needs variceal screening. [Standard teaching]",
        "**Travel**: carry medicines, a problem list and emergency contacts; avoid remote travel after recent bleeding. [Standard teaching]"
      ]
    },
    {
      heading: "After discharge: preventing readmission",
      points: [
        "**Size of the problem**: pooled 30-day readmission is about **26%** in cirrhosis. A prospective study found that many are not preventable, so honest planning matters too. [Standard teaching]",
        "**Common reasons**: encephalopathy, ascites, infection, kidney injury, electrolyte disturbance and bleeding. [Standard teaching]",
        "**Before leaving hospital**: medicine list explained, dry weight written, diuretic rules, lactulose rule, next blood test, endoscopy date, contact number. [Standard teaching]",
        "**Contact within 48-72 hours and a visit within 7 days** are sensible for high-risk patients, although trials proving the timing are few. [Standard teaching]",
        "**First visit list**: weight, BP, asterixis, stools per day, creatinine, sodium, potassium, alcohol, food, and drug supply. [Standard teaching]",
        "**Home rules**: weigh daily. Call for gain of **more than 1 kg in a day or 2 kg in a week**, fewer than 2 stools on lactulose, or systolic BP below 90 mmHg. [Standard teaching]",
        "**Regular day-care paracentesis** prevents emergency admissions in refractory ascites, with **albumin 8 g per litre** when more than 5 L is removed. [Standard teaching]",
        "**Refer to transplant and palliative care together** in advanced disease. One does not exclude the other. [Standard teaching]",
        "**Escalate now** for haematemesis, melaena, confusion, fever, severe abdominal pain or no urine. [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates and viva angle",
      points: [
        "**Baveno VIII (published August 2026)** refined the criteria for **recompensation** and expanded non-invasive risk assessment. Check the full text for cut-offs. [Baveno VIII 2026]",
        "**Recompensation, earlier Baveno VII definition**: cause removed; no ascites off diuretics, no encephalopathy off lactulose or rifaximin, no variceal bleeding for 12 months; and stable improvement in liver tests. [Standard teaching]",
        "**EASL published guidance on abdominal surgery in cirrhosis in 2025.** [EASL 2025]",
        "**Viva: 'What will you do at the first visit?'** Cause, compensation status, scores, varices, liver cancer, nutrition, vaccines, drug review, transplant need. [Standard teaching]",
        "**Common mistake**: low-protein diet and bed rest. [Standard teaching]",
        "**Common mistake**: normal ALT taken as mild disease. Low platelets and low albumin are more telling. [Standard teaching]",
        "**Common mistake**: stopping surveillance after hepatitis C cure. Cirrhosis still carries cancer risk. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Child-Pugh score",
      columns: [
        "Item",
        "1 point",
        "2 points",
        "3 points"
      ],
      rows: [
        [
          "Bilirubin (mg/dL)",
          "Below 2",
          "2-3",
          "Above 3"
        ],
        [
          "Albumin (g/dL)",
          "Above 3.5",
          "2.8-3.5",
          "Below 2.8"
        ],
        [
          "INR",
          "Below 1.7",
          "1.7-2.3",
          "Above 2.3"
        ],
        [
          "Ascites",
          "None",
          "Mild or controlled",
          "Moderate to severe or refractory"
        ],
        [
          "Encephalopathy",
          "None",
          "Grade 1-2",
          "Grade 3-4"
        ],
        [
          "Class",
          "A: 5-6",
          "B: 7-9",
          "C: 10-15"
        ]
      ]
    },
    {
      heading: "Outpatient calendar",
      columns: [
        "Task",
        "Compensated",
        "Decompensated"
      ],
      rows: [
        [
          "Clinic visit",
          "Every 6 months (3-6 if active cause)",
          "Every 1-3 months; within 7 days of discharge"
        ],
        [
          "Bloods and scores",
          "Every 3-6 months",
          "Every 1-3 months; 1-2 weeks after diuretic change"
        ],
        [
          "Liver cancer ultrasound with or without AFP",
          "Every 6 months",
          "Every 6 months in class A-B, or class C if transplant is possible"
        ],
        [
          "Endoscopy",
          "2-3 yearly if needed and no varices",
          "At decompensation, then as advised"
        ],
        [
          "Nutrition and frailty",
          "Every visit, formal test yearly",
          "Every visit"
        ],
        [
          "Vaccines",
          "Complete at diagnosis",
          "Complete, expect weaker response"
        ],
        [
          "Transplant review",
          "If MELD 15 or more, or liver cancer",
          "At first event"
        ]
      ]
    },
    {
      heading: "Drugs in the cirrhosis clinic",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Carvedilol",
          "6.25 mg oral daily, then 12.5 mg daily",
          "Long term",
          "Asthma, heart block, systolic BP below 90"
        ],
        [
          "Spironolactone",
          "100 mg oral daily",
          "Increase every 3-7 days, up to 400 mg",
          "High potassium, gynaecomastia"
        ],
        [
          "Furosemide",
          "40 mg oral daily",
          "With spironolactone, up to 160 mg",
          "Low sodium, kidney injury"
        ],
        [
          "Lactulose",
          "15-30 mL oral 2-3 times daily",
          "2-3 soft stools a day",
          "Bloating, dehydration if overused"
        ],
        [
          "Rifaximin",
          "550 mg oral twice daily",
          "Added after recurrent encephalopathy",
          "Cost, nausea"
        ],
        [
          "Paracetamol",
          "500 mg oral every 6 hours",
          "Maximum 2 g a day",
          "Hidden paracetamol in combinations"
        ]
      ]
    },
    {
      heading: "Pain relief: use, caution, avoid",
      columns: [
        "Choice",
        "Status",
        "Reason"
      ],
      rows: [
        [
          "Paracetamol up to 2 g a day",
          "Use",
          "Safest option"
        ],
        [
          "Heat, exercise, physiotherapy",
          "Use",
          "No drug risk"
        ],
        [
          "Topical NSAID, small area",
          "Caution",
          "Limited safety data"
        ],
        [
          "Gabapentin or pregabalin",
          "Caution",
          "Sedation; reduce in kidney disease"
        ],
        [
          "Tramadol or other opioid",
          "Last resort",
          "Encephalopathy, constipation"
        ],
        [
          "Oral or injected NSAID, COX-2 inhibitor",
          "Avoid",
          "Kidney failure, bleeding, fluid retention"
        ]
      ]
    },
    {
      heading: "Confusion in a patient with cirrhosis",
      columns: [
        "Cause",
        "Clue",
        "First step"
      ],
      rows: [
        [
          "Hepatic encephalopathy",
          "Asterixis, constipation, infection",
          "Lactulose, find the trigger"
        ],
        [
          "Hypoglycaemia",
          "Sweating, poor intake, sulphonylurea",
          "Glucose at once"
        ],
        [
          "Subdural haematoma",
          "Fall, focal sign, unequal pupils",
          "CT head"
        ],
        [
          "Wernicke encephalopathy",
          "Eye signs, ataxia, alcohol",
          "IV thiamine before glucose if possible"
        ],
        [
          "Alcohol withdrawal",
          "Tremor, sweating, fast pulse",
          "Treat withdrawal, admit"
        ],
        [
          "Hyponatraemia",
          "Sodium below 125, diuretics",
          "Stop diuretics, admit"
        ]
      ]
    }
  ],
  redFlags: [
    "**Haematemesis or melaena**, even a small amount",
    "**New confusion**, drowsiness or day-night reversal",
    "**Fever or abdominal pain with ascites**: possible SBP",
    "**Low urine output, rising creatinine** or systolic BP below 90 mmHg",
    "**New jaundice** or rapid worsening of ascites",
    "**Sodium below 125 mmol/L** or potassium above 6 mmol/L",
    "**New liver nodule of 1 cm or more** or a sharp rise in AFP"
  ],
  pearls: [
    "**ABCDE** gives Child-Pugh: Albumin, Bilirubin, Clotting, Distension, Encephalopathy.",
    "**MELD 15 or first decompensation**: refer for transplant.",
    "**Six months** is the liver cancer ultrasound interval.",
    "**35 and 1.5**: kcal/kg and g/kg protein in the malnourished patient.",
    "**Bedtime snack**: overnight fasting is starvation in cirrhosis.",
    "**Paracetamol 2 g is safer than one diclofenac.**",
    "**2-3 soft stools**, not diarrhoea, is the lactulose target.",
    "**Every admission ends with a date**: blood test, clinic, endoscopy, ultrasound."
  ],
  mcqs: [
    {
      id: "gastro-hepatology-cirrhosis-outpatient-checklist-q1",
      stem: "A 50-year-old man has bilirubin 2.6 mg/dL, albumin 3.0 g/dL, INR 1.5, mild ascites and no encephalopathy. What is his Child-Pugh class?",
      options: [
        "Class A, score 6",
        "Class B, score 8",
        "Class B, score 9",
        "Class C, score 10"
      ],
      answer: 1,
      explanation: "The points are bilirubin 2, albumin 2, INR 1, ascites 2 and encephalopathy 1, giving 8, which is class B. Score 6 ignores ascites and albumin, score 9 would need INR 1.7 or more, and class C starts at 10.",
      difficulty: "moderate"
    },
    {
      id: "gastro-hepatology-cirrhosis-outpatient-checklist-q2",
      stem: "A woman with compensated cirrhosis has painful knee osteoarthritis. Which oral drug is the best first choice?",
      options: [
        "Paracetamol 500 mg up to four times daily",
        "Diclofenac 50 mg twice daily with a PPI",
        "Etoricoxib 60 mg daily",
        "Codeine 30 mg three times daily"
      ],
      answer: 0,
      explanation: "Paracetamol up to 2 g a day is the preferred analgesic in cirrhosis. Diclofenac and etoricoxib can both cause kidney injury and fluid retention, and a PPI does not prevent that. Codeine causes constipation and encephalopathy and has unreliable metabolism.",
      difficulty: "easy"
    },
    {
      id: "gastro-hepatology-cirrhosis-outpatient-checklist-q3",
      stem: "A man with hepatitis C cirrhosis is cured by antiviral treatment. He asks if he can stop his ultrasounds. What is the correct advice?",
      options: [
        "Stop, since the virus has gone",
        "Repeat only if ALT rises",
        "Change to AFP alone every 2 years",
        "Continue ultrasound every 6 months"
      ],
      answer: 3,
      explanation: "Cancer risk falls after cure but remains important once cirrhosis is present, so six-monthly ultrasound continues. ALT can be normal in liver cancer, and AFP alone every 2 years would miss many early tumours.",
      difficulty: "moderate"
    },
    {
      id: "gastro-hepatology-cirrhosis-outpatient-checklist-q4",
      stem: "After overt hepatic encephalopathy, now settled on lactulose, a 58-year-old man weighs 60 kg and has muscle wasting. Which diet is best?",
      options: [
        "Protein 30 g a day with no milk",
        "Clear liquids at night only",
        "About 2100 kcal and 90 g protein with a late-evening snack",
        "Fluid limited to 1 litre and salt-free food"
      ],
      answer: 2,
      explanation: "He needs about 35 kcal/kg and 1.5 g/kg protein with a late-evening snack to rebuild muscle, which also clears ammonia. Protein restriction worsens sarcopenia. Fluid restriction is for sodium below 125 mmol/L, and totally salt-free food reduces intake.",
      difficulty: "moderate"
    },
    {
      id: "gastro-hepatology-cirrhosis-outpatient-checklist-q5",
      stem: "A taxi driver had overt encephalopathy 10 days ago and is on lactulose. He feels well and requests a fitness certificate. What is the best action?",
      options: [
        "Sign it because he is oriented today",
        "Advise no driving, record this, and arrange formal reassessment",
        "Sign it if ammonia is normal",
        "Stop lactulose and test his driving"
      ],
      answer: 1,
      explanation: "Recent overt encephalopathy impairs reaction and judgement even when orientation returns, so he should not drive until stable and formally assessed. A normal ammonia does not prove fitness, and stopping lactulose invites recurrence.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "gastro-hepatology-cirrhosis-outpatient-checklist-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "A 52-year-old man with alcohol-related cirrhosis is discharged after treatment of ascites. Outline your outpatient plan for the next 12 months.",
      openingLines: [
        "Ascites marks decompensated cirrhosis, which has a median survival of about 2 years without transplantation or removal of the cause.",
        "The outpatient aims are abstinence, prevention of further decompensation, cancer surveillance, nutrition and timely transplant referral."
      ],
      answer: [
        {
          heading: "First visit within 7 days",
          points: [
            "Weight, BP, asterixis, alcohol, stools, drug review.",
            "Creatinine, sodium, potassium; adjust diuretics."
          ]
        },
        {
          heading: "Score",
          points: [
            "Child-Pugh and MELD-Na; refer because he has decompensated."
          ]
        },
        {
          heading: "Remove the cause",
          points: [
            "Abstinence, counselling, baclofen; test for hepatitis B, C and diabetes."
          ]
        },
        {
          heading: "Surveillance",
          points: [
            "Ultrasound with or without AFP every 6 months.",
            "Endoscopy now; carvedilol if indicated and BP allows."
          ]
        },
        {
          heading: "Nutrition and vaccines",
          points: [
            "35 kcal/kg, protein 1.2-1.5 g/kg, late-evening snack, salt 5 g.",
            "Hepatitis A and B, influenza, pneumococcal."
          ]
        },
        {
          heading: "Safe prescribing",
          points: [
            "Paracetamol up to 2 g; no NSAID, sedatives or unneeded PPI."
          ]
        },
        {
          heading: "Driving and home rules",
          points: [
            "No driving after encephalopathy.",
            "Call for 2 kg gain in a week, bleeding, fever, confusion."
          ]
        },
        {
          heading: "Follow-up",
          points: [
            "Every 1-3 months; palliative care alongside transplant review if advanced."
          ]
        }
      ],
      mustDraw: [
        "Child-Pugh table",
        "12-month calendar"
      ],
      markSplit: [
        {
          part: "Definition and scoring",
          marks: 2
        },
        {
          part: "Cause and drugs",
          marks: 2
        },
        {
          part: "Surveillance",
          marks: 2
        },
        {
          part: "Nutrition and vaccines",
          marks: 2
        },
        {
          part: "Safety, readmission and referral",
          marks: 2
        }
      ],
      keywords: [
        "Child-Pugh",
        "MELD",
        "HCC surveillance",
        "late-evening snack",
        "NSAID"
      ]
    },
    {
      id: "gastro-hepatology-cirrhosis-outpatient-checklist-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on analgesia in cirrhosis.",
      openingLines: [
        "Pain in cirrhosis is undertreated because of fear of paracetamol, while harmful NSAIDs are often used.",
        "Choice depends on kidney perfusion, bleeding risk and encephalopathy."
      ],
      answer: [
        {
          heading: "First line",
          points: [
            "Non-drug measures; paracetamol 500 mg every 6 hours, maximum 2 g a day."
          ]
        },
        {
          heading: "Avoid",
          points: [
            "Oral and injected NSAIDs and COX-2 inhibitors: kidney injury, bleeding, diuretic resistance."
          ]
        },
        {
          heading: "Neuropathic pain",
          points: [
            "Low-dose gabapentin or pregabalin; avoid duloxetine."
          ]
        },
        {
          heading: "Opioids",
          points: [
            "Last resort, low dose, longer interval, with lactulose; avoid codeine."
          ]
        }
      ],
      mustDraw: [
        "Use, caution and avoid table"
      ],
      markSplit: [
        {
          part: "Principles",
          marks: 1
        },
        {
          part: "Paracetamol",
          marks: 1
        },
        {
          part: "NSAID harm",
          marks: 1
        },
        {
          part: "Neuropathic pain and opioids",
          marks: 2
        }
      ],
      keywords: [
        "paracetamol 2 g",
        "NSAID",
        "encephalopathy",
        "opioid"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "EASL Clinical Practice Guidelines on decompensated cirrhosis, 2018",
    "EASL Clinical Practice Guidelines on nutrition in chronic liver disease, 2019",
    "Baveno VII consensus, Journal of Hepatology 2022, and Baveno VIII consensus, Journal of Hepatology 2026",
    "AASLD Practice Guidance on hepatocellular carcinoma, 2023",
    "EASL Clinical Practice Guidelines on hepatic encephalopathy, 2022",
    "National Viral Hepatitis Control Programme guidelines, MoHFW"
  ]
});
// </gastro-hepatology-cirrhosis-outpatient-checklist>

// <gastro-hepatology-nsaid-aspirin-gi-protection>
topics.push({
  id: "gastro-hepatology-nsaid-aspirin-gi-protection",
  title: "Protecting the Gut on NSAIDs, Aspirin and Anticoagulants",
  oneLiner: "Gut protection means **judging bleeding risk and cardiovascular risk before prescribing**, then choosing in order: **avoid the drug, use the safest drug at the lowest dose, add a PPI if risk is present, and test for H. pylori**; after a bleed, **secondary-prevention aspirin restarts early**, while NSAIDs usually do not.",
  frequency: "core",
  keywords: [
    "NSAID gastropathy",
    "gastroprotection",
    "proton pump inhibitor",
    "PPI co-prescription",
    "low-dose aspirin",
    "dual antiplatelet therapy",
    "DOAC",
    "warfarin",
    "clopidogrel omeprazole interaction",
    "celecoxib",
    "COX-2 inhibitor",
    "naproxen",
    "H. pylori test and treat",
    "NSAID enteropathy",
    "diaphragm disease",
    "misoprostol",
    "rebamipide",
    "CONCERN trial",
    "HEAT trial",
    "restart after bleed"
  ],
  sections: [
    {
      heading: "Definition and size of the problem",
      points: [
        "**NSAID gastropathy**: erosions, ulcers and their complications in the stomach or duodenum caused by NSAIDs, including aspirin. **NSAID enteropathy** is the same kind of injury beyond the duodenum. [Standard teaching]",
        "**Gastroprotection**: any step that lowers this risk. A PPI is only one of the steps; not using the NSAID is the most effective. [Standard teaching]",
        "**Frequency**: endoscopic ulcers are found in about **15-30%** of regular NSAID users, but serious events (bleeding, perforation, obstruction) occur in about **1-2% a year**. [Standard teaching]",
        "**Symptoms do not predict danger**: many people with dyspepsia have no ulcer, and up to half of serious bleeds have no warning pain. [Standard teaching]",
        "**Low-dose aspirin** (75-150 mg) roughly doubles the risk of major upper GI bleeding. Enteric coating and buffered tablets do **not** remove it. [Standard teaching]",
        "**Indian pattern**: diclofenac, aceclofenac and nimesulide combinations are bought without prescription, often with steroid-containing 'joint pain powders'. [Standard teaching]",
        "**Scope**: perforation and obstruction are in the Peptic Ulcer Complications topic; acute bleeding care is in the GI Bleeding topic. [Standard teaching]"
      ]
    },
    {
      heading: "Risk factors for bleeding",
      points: [
        "**Strongest**: a previous ulcer, especially one that bled or perforated. [Standard teaching]",
        "**Age**: risk rises steadily from 60 and is clear above **65**; above 75 it is high even without other factors. [Standard teaching]",
        "**Drug combinations**: two NSAIDs, NSAID plus aspirin, plus anticoagulant, plus clopidogrel, plus **oral steroid**, or plus **SSRI or SNRI**. [Standard teaching]",
        "**Dose and drug**: high dose and long half-life. Ketorolac and piroxicam are worst; ibuprofen up to 1200 mg a day and celecoxib are lowest. [Standard teaching]",
        "**H. pylori infection** adds to NSAID and aspirin risk. [Standard teaching]",
        "**Serious illness**: heart failure, kidney disease, cirrhosis, diabetes, heavy alcohol use and smoking. [Standard teaching]",
        "**First month matters**: risk begins within days, so a short course is not free of risk in a high-risk patient. [Standard teaching]",
        "**Steroid alone** adds little ulcer risk. Steroid with an NSAID multiplies it. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism: why the gut is injured",
      points: [
        "**COX-1** makes prostaglandins (PGE2, PGI2) that maintain mucus, bicarbonate, blood flow and cell repair. NSAIDs block it throughout the body, so **injections and suppositories also cause ulcers**. [Standard teaching]",
        "**Topical injury**: acidic NSAIDs enter mucosal cells, become trapped and uncouple mitochondria. [Standard teaching]",
        "**Acid makes the injury deep.** This is why PPIs work in the stomach and duodenum. [Standard teaching]",
        "**Aspirin blocks platelet COX-1 permanently** for the platelet's life of 7-10 days, so it both makes ulcers and prevents clotting. [Standard teaching]",
        "**Anticoagulants do not usually make ulcers**; they make an existing lesion bleed. The PPI helps by healing the lesion. [Standard teaching]",
        "**COX-2 inhibitors** spare COX-1 in the stomach but reduce vascular prostacyclin, leaving platelet thromboxane unopposed. This explains lower ulcer risk and higher clot risk. [Standard teaching]",
        "**Small bowel**: there is no acid. Injury comes from **bile, gut bacteria and enterohepatic recycling** of the drug, so a PPI cannot protect it. [Standard teaching]",
        "**SSRIs** lower platelet serotonin and add to bleeding. [Standard teaching]"
      ]
    },
    {
      heading: "Risk grading: gut and heart together",
      points: [
        "**GI risk factors to count**: age above 65, high-dose NSAID, previous uncomplicated ulcer, and use of aspirin, steroid or anticoagulant. [Standard teaching]",
        "**High GI risk**: previous **complicated** ulcer, or **more than 2** factors. **Moderate**: 1-2 factors. **Low**: none. [Standard teaching]",
        "**High cardiovascular risk**: known coronary disease, stroke or peripheral arterial disease, or a high calculated risk, usually with a need for low-dose aspirin. [Standard teaching]",
        "**Then check the kidney**: eGFR below 60 mL/min, heart failure, cirrhosis, or an ACE inhibitor or ARB with a diuretic. These may rule out every NSAID. [Standard teaching]",
        "**For anticoagulated patients use HAS-BLED**: Hypertension, Abnormal kidney or liver function, Stroke, Bleeding, Labile INR, Elderly (above 65), Drugs or alcohol. **3 or more** means fix the correctable items. [Standard teaching]",
        "**HAS-BLED is not a reason to refuse an anticoagulant** in atrial fibrillation. It is a list of things to correct. [Standard teaching]",
        "**Record the grade** in the notes. The most common error is prescribing without asking. [Standard teaching]"
      ]
    },
    {
      heading: "History and examination before prescribing",
      points: [
        "**Ask five questions**: previous ulcer or bleed? heart attack, stroke or stent? kidney, liver or heart disease? all current drugs, including shop-bought ones? asthma or rash with painkillers? [Standard teaching]",
        "**Ask about the need**: is this inflammation, or mechanical or nerve pain for which an NSAID is not the best choice? [Standard teaching]",
        "**Alarm features**: black stool, vomiting blood, weight loss, dysphagia, persistent vomiting, anaemia, or new dyspepsia after 50-60 years. [Standard teaching]",
        "**Examine**: pulse, BP (NSAIDs raise it by about 3-5 mmHg), pallor, epigastric tenderness, oedema, signs of liver disease. [Standard teaching]",
        "**Rectal examination** if melaena is reported. Iron tablets and bismuth also blacken stool, but the stool is not tarry. [Standard teaching]",
        "**Baseline tests** for long-term use: haemoglobin, creatinine with eGFR, potassium, and BP; repeat at 2-4 weeks in older patients and then every 3-6 months. [Standard teaching]",
        "**Atypical presentations in the elderly**: falls, breathlessness, angina or tiredness from slow bleeding. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis in a user with symptoms",
      points: [
        "**Dyspepsia without ulcer** (common): stop or change the NSAID; PPI for 4-8 weeks. [Standard teaching]",
        "**Peptic ulcer**: pain, bleeding or no symptoms. Endoscopy confirms it. [Standard teaching]",
        "**Reflux or pill oesophagitis**: painful swallowing after aspirin, doxycycline or alendronate taken with little water. [Standard teaching]",
        "**Iron-deficiency anaemia with normal gastroscopy and colonoscopy**: consider small-bowel NSAID injury. [Standard teaching]",
        "**Angina or biliary pain** can look like dyspepsia. Do an ECG when risk factors exist. [Standard teaching]",
        "**Lower GI bleeding**: diverticular bleeding, NSAID colitis, piles or cancer. [Standard teaching]",
        "**Zollinger-Ellison syndrome or cancer**: ulcers that are multiple, distal or not healing after the NSAID has truly stopped. [Standard teaching]"
      ]
    },
    {
      heading: "Choosing the painkiller",
      points: [
        "**First**: exercise, heat, weight loss, splints, and **topical diclofenac or ketoprofen gel** for hand or knee osteoarthritis. Blood levels are only a small fraction of those with tablets. [Standard teaching]",
        "**Paracetamol** 500 mg-1 g up to 4 times daily (maximum 3-4 g; 2-3 g in frail, underweight or liver patients) has little ulcer risk. [Standard teaching]",
        "**Low GI, low CV risk**: ibuprofen 400 mg three times daily or naproxen 250-500 mg twice daily, lowest dose for the shortest time. [Standard teaching]",
        "**Moderate GI, low CV risk**: non-selective NSAID **plus PPI**, or celecoxib. [Standard teaching]",
        "**High GI, low CV risk**: avoid. If essential, **celecoxib 100-200 mg a day plus PPI**. [Standard teaching]",
        "**High CV risk, low or moderate GI risk**: avoid if possible; if essential, **naproxen plus PPI** for a short time. [Standard teaching]",
        "**High GI and high CV risk**: **no NSAID of either type** as the standard answer. Use other pain treatment and refer. [Standard teaching]",
        "**Never combine two NSAIDs.** Fixed-dose tablets hide them. [Standard teaching]",
        "**Nimesulide**: India prohibited oral immediate-release products **above 100 mg** on 29 December 2025. It has liver toxicity and is best avoided. [CDSCO notification 2025]"
      ]
    },
    {
      heading: "PPI co-prescription: who, what and how",
      points: [
        "**Give a PPI with an NSAID** if any GI risk factor is present, with **aspirin** if age above 65 or another risk factor is present, and with **two antithrombotic drugs** in most patients. [Standard teaching]",
        "**Evidence**: with long-term NSAIDs, a PPI reduced ulcers compared with placebo (relative risk 0.29; about 12 patients treated to prevent one ulcer). [Cochrane 2025] These were ulcers, not proven bleeds. [Standard teaching]",
        "**Dual antiplatelet therapy**: a PPI is recommended for patients at risk of GI bleeding. [ACC/AHA 2025]",
        "**Dose**: omeprazole 20 mg, pantoprazole 40 mg, esomeprazole 20 mg or rabeprazole 20 mg **once daily, 30-60 minutes before breakfast**. Twice daily gives little extra for prevention. [Standard teaching]",
        "**With clopidogrel** prefer **pantoprazole** (or rabeprazole); avoid omeprazole and esomeprazole because of CYP2C19 inhibition. Ticagrelor and prasugrel are not affected in this way. [Standard teaching]",
        "**Stop date**: end the PPI when the NSAID ends. Continue it as long as aspirin or an anticoagulant continues in a high-risk patient. [Standard teaching]",
        "**Do not deprescribe the PPI blindly** in a patient on aspirin plus anticoagulant. That is an indication, not overuse. [Standard teaching]",
        "**Long-term checks**: magnesium if on a diuretic, B12 if symptoms or metformin, fracture risk, and gut infection. [Standard teaching]"
      ]
    },
    {
      heading: "Alternatives to a PPI and their limits",
      points: [
        "**Famotidine**: usual doses protect the duodenum but not reliably the stomach. **40 mg twice daily** is a second choice; reduce in kidney disease. [Standard teaching]",
        "**Misoprostol 200 mcg four times daily** prevents ulcers and complications, but causes diarrhoea and cramps and is **contraindicated in pregnancy**. Start with 200 mcg twice daily. [Standard teaching]",
        "**Vonoprazan** 10-20 mg daily is a stronger acid blocker. It is an option where approved, but cost and long-term data limit routine use. [Standard teaching]",
        "**Rebamipide 100 mg three times daily** is sold in India. Small trials show less mucosal injury, mainly in the small bowel, but proof against bleeding is lacking. [Standard teaching]",
        "**Antacids and sucralfate** relieve symptoms. They do not protect against NSAID ulcers. [Standard teaching]",
        "**Taking the tablet after food** reduces discomfort only. It does not prevent bleeding. [Standard teaching]",
        "**Enteric-coated or injected NSAID** gives the same systemic risk. [Standard teaching]"
      ]
    },
    {
      heading: "H. pylori: test before long-term use",
      points: [
        "**Whom to test**: anyone with past or present ulcer, those starting long-term low-dose aspirin, and those on or starting long-term NSAIDs. ACG lists these among testing indications. [ACG 2024]",
        "**How**: **urea breath test or stool antigen**. Stop PPI for **2 weeks**, and antibiotics and bismuth for **4 weeks**. Serology cannot show current infection. [Standard teaching]",
        "**Treat if positive**: bismuth quadruple therapy for **14 days** is preferred where susceptibility is unknown. See the H. pylori topic for doses. [Standard teaching]",
        "**Confirm cure** at least **4 weeks** after treatment, off PPI for 2 weeks. [Standard teaching]",
        "**HEAT trial**: eradication in older aspirin users reduced ulcer bleeding in the first **2.5 years**, but the benefit was not sustained. [HEAT, Lancet 2022]",
        "**Meaning**: eradication is useful, but it **does not replace a PPI** in high-risk patients or in those who continue NSAIDs. [Standard teaching]",
        "**Check interactions**: clarithromycin raises levels of simvastatin, atorvastatin, DOACs and colchicine; metronidazole raises INR with warfarin. [Standard teaching]"
      ]
    },
    {
      heading: "Aspirin and antiplatelets",
      points: [
        "**First ask if aspirin is needed.** For **primary prevention** in older adults, bleeding harm usually matches or exceeds benefit, so do not start it routinely above 60 and review existing use. [Standard teaching]",
        "**Secondary prevention**: 75 mg daily is enough. Do not stop it for dyspepsia; add a PPI. [Standard teaching]",
        "**Aspirin plus PPI is safer than clopidogrel alone** after an aspirin ulcer bleed: recurrent bleeding at 12 months was 0.7% against 8.6% in the 2005 Hong Kong trial. [Standard teaching]",
        "**Dual therapy**: check the planned stop date with cardiology and write it down. Unplanned lifelong dual therapy is a common preventable cause of bleeding. [Standard teaching]",
        "**Never stop dual therapy yourself soon after a stent**: stent thrombosis carries a high mortality. Call the cardiologist. [Standard teaching]",
        "**Ibuprofen blocks aspirin's platelet effect.** If a single dose is needed, take it at least **30 minutes after** immediate-release aspirin or **more than 8 hours before** it. Naproxen may interfere too. [Standard teaching]",
        "**Celecoxib with aspirin** loses much of its gastric advantage, so a PPI is still needed. [Standard teaching]"
      ]
    },
    {
      heading: "Anticoagulants",
      points: [
        "**Avoid NSAIDs completely with warfarin or a DOAC** as a rule. The combination raises major bleeding about twofold. [Standard teaching]",
        "**Agent choice**: **apixaban** has the lowest GI bleeding signal among DOACs. Rivaroxaban, dabigatran 150 mg and edoxaban 60 mg have more GI bleeding than warfarin. [Standard teaching]",
        "**Correct dose**: check age, weight, creatinine and interacting drugs. Do not reduce the dose without a criterion, since this loses stroke protection. [Standard teaching]",
        "**Add a PPI** if there is a previous ulcer or bleed, age above 75, or an antiplatelet, NSAID, steroid or SSRI as well. [Standard teaching]",
        "**Anticoagulant plus antiplatelet**: after a stable year following a stent, most patients with atrial fibrillation need the **anticoagulant alone**. Ask cardiology to confirm. [Standard teaching]",
        "**Dabigatran** itself causes dyspepsia; take with food and water or change the drug. [Standard teaching]",
        "**Warfarin**: more frequent INR checks when antibiotics, paracetamol above 2 g a day, or herbal products are added. [Standard teaching]"
      ]
    },
    {
      heading: "Small-bowel and colonic injury",
      points: [
        "**Common but often silent**: about **50%** of long-term NSAID users have mucosal breaks on capsule endoscopy. [Standard teaching]",
        "**Presentations**: iron-deficiency anaemia, low albumin, occult bleeding, abdominal pain, and rarely perforation or obstruction. [Standard teaching]",
        "**Diaphragm disease**: thin ring-like strictures caused by NSAIDs, giving repeated subacute obstruction. CT may look normal. [Standard teaching]",
        "**PPIs do not protect the small bowel**, and may worsen injury by changing gut bacteria. [Standard teaching]",
        "**Diagnosis**: normal gastroscopy and colonoscopy, then capsule endoscopy. Use a **patency capsule or CT/MR enterography first** if obstruction is suspected, as a capsule can be retained. [Standard teaching]",
        "**Treatment**: **stop the NSAID**; replace iron. Misoprostol has small-trial support. Diaphragms may need balloon dilatation or surgery. [Standard teaching]",
        "**Lookalikes in India**: intestinal TB and Crohn disease. Look for granulomas, fever, weight loss and lymph nodes before accepting a drug cause. [Standard teaching]",
        "**Colon**: NSAIDs can cause colitis, trigger diverticular bleeding and flare inflammatory bowel disease. [Standard teaching]"
      ]
    },
    {
      heading: "After a bleed: what to restart and when",
      points: [
        "**Aspirin for secondary prevention**: do not hold it. If held, **restart on the day haemostasis is confirmed at endoscopy**. [ACG-CAG 2022]",
        "**Aspirin for primary prevention**: stop it, and in general do not restart. [Standard teaching]",
        "**P2Y12 inhibitor**: in dual therapy, continue aspirin and let the cardiologist decide the second drug, usually back within **5 days**. [Standard teaching]",
        "**Anticoagulant**: restart in most patients with a continuing indication. A usual time is **about 7 days** after control, earlier with a mechanical valve or recent clot, and later if the bleeding site is insecure. [Standard teaching]",
        "**The guideline could not set an exact day** between same-day and 1-7 days after an endoscopic procedure, because evidence was insufficient. [ACG-CAG 2022] Decide with cardiology and gastroenterology. [Standard teaching]",
        "**DOACs work within 2-4 hours**, unlike warfarin, which takes days. Do not restart until haemostasis is secure. [Standard teaching]",
        "**NSAID**: stop for good. If there is truly no other choice, celecoxib 100 mg twice daily plus a PPI gave less rebleeding than naproxen plus PPI, **5.6% against 12.3% at 18 months**, in patients also on aspirin. [CONCERN, Lancet 2017]",
        "**PPI after the bleed**: high dose early as advised, then daily for **8 weeks**, and lifelong if aspirin or an anticoagulant continues. Test and treat H. pylori, repeating a negative test done during bleeding. [Standard teaching]",
        "**Gastric ulcer**: repeat endoscopy at 8-12 weeks if cancer was not excluded. [Standard teaching]"
      ]
    },
    {
      heading: "Special groups, admission, follow-up and prevention",
      points: [
        "**Elderly**: treat NSAID as a high-risk drug. Try topical and paracetamol first; review at 2 weeks. [Standard teaching]",
        "**CKD, heart failure and cirrhosis**: avoid all NSAIDs and COX-2 inhibitors. A PPI protects the stomach, **not the kidney**. [Standard teaching]",
        "**Triple whammy**: NSAID plus ACE inhibitor or ARB plus diuretic causes acute kidney injury. [Standard teaching]",
        "**Pregnancy**: avoid NSAIDs from **20 weeks** and especially after 28-30 weeks. Low-dose aspirin for pre-eclampsia is a separate, valid use. Misoprostol is contraindicated. [Standard teaching]",
        "**Rheumatoid arthritis**: effective DMARDs reduce the need for both NSAIDs and steroids. [Standard teaching]",
        "**Dengue or undiagnosed fever**: no NSAID or aspirin. [Standard teaching]",
        "**Admit** for haematemesis, melaena, syncope, haemoglobin fall of 2 g/dL or more, or peritonism. Give fluids, group and cross-match, IV PPI, and arrange endoscopy within 24 hours. [Standard teaching]",
        "**Follow-up**: at 2-4 weeks check pain, BP, creatinine and haemoglobin; then ask at each visit, 'Do you still need this tablet?' [Standard teaching]",
        "**Counsel**: show a picture of black stool, name the shop drugs to avoid, and write 'NSAID bleed' on the record. [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates and viva angle",
      points: [
        "**2025**: the updated Cochrane review supported PPIs for preventing NSAID ulcers but found no trials with bleeding or perforation as outcomes. [Cochrane 2025]",
        "**2025**: ACC/AHA acute coronary syndrome guideline recommends a PPI on dual therapy when GI bleeding risk is present. [ACC/AHA 2025]",
        "**2024**: ACG guideline widened H. pylori testing to long-term NSAID users and those starting daily aspirin. [ACG 2024]",
        "**December 2025**: oral nimesulide above 100 mg was prohibited in India. [CDSCO notification 2025]",
        "**Viva: 'Does a COX-2 inhibitor remove the need for a PPI?'** Not in high GI risk or with aspirin. [Standard teaching]",
        "**Viva: 'She had an ulcer bleed on aspirin after an infarct. Will you change to clopidogrel?'** No. Restart aspirin early with a PPI. [Standard teaching]",
        "**Common mistake**: giving a PPI to every patient with a 3-day NSAID course and none to the 78-year-old on apixaban and aspirin. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Painkiller choice by GI and CV risk",
      columns: [
        "GI risk",
        "Low CV risk",
        "High CV risk (usually on aspirin)"
      ],
      rows: [
        [
          "Low (no factor)",
          "Ibuprofen or naproxen, short course",
          "Avoid if possible; naproxen plus PPI"
        ],
        [
          "Moderate (1-2 factors)",
          "NSAID plus PPI, or celecoxib",
          "Avoid if possible; naproxen plus PPI"
        ],
        [
          "High (complicated ulcer or more than 2 factors)",
          "Avoid; if essential celecoxib plus PPI",
          "Avoid all NSAIDs; other pain treatment, refer"
        ]
      ]
    },
    {
      heading: "Who needs a PPI",
      columns: [
        "Patient",
        "PPI?",
        "Comment"
      ],
      rows: [
        [
          "Age 30, ibuprofen 5 days, no risk",
          "No",
          "Lowest dose, stop early"
        ],
        [
          "Age 70 on any regular NSAID",
          "Yes",
          "First ask if NSAID can stop"
        ],
        [
          "Aspirin 75 mg, previous ulcer",
          "Yes, long term",
          "Test and treat H. pylori"
        ],
        [
          "Dual antiplatelet, age 68",
          "Yes",
          "Pantoprazole with clopidogrel"
        ],
        [
          "Apixaban alone, age 55, no risk",
          "Usually no",
          "Review yearly"
        ],
        [
          "Apixaban plus aspirin",
          "Yes",
          "Ask whether aspirin can stop"
        ],
        [
          "Prednisolone alone, no other risk",
          "Usually no",
          "Yes if NSAID or ulcer history"
        ]
      ]
    },
    {
      heading: "Protective drugs",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Pantoprazole",
          "40 mg oral daily before breakfast",
          "While risk drug continues",
          "Low magnesium, gut infection, fracture"
        ],
        [
          "Omeprazole",
          "20 mg oral daily before breakfast",
          "While risk drug continues",
          "Avoid with clopidogrel"
        ],
        [
          "Famotidine",
          "40 mg oral twice daily",
          "Second choice",
          "Confusion in elderly or kidney disease"
        ],
        [
          "Misoprostol",
          "200 mcg oral 2-4 times daily",
          "While NSAID continues",
          "Diarrhoea; contraindicated in pregnancy"
        ],
        [
          "Celecoxib",
          "100-200 mg oral daily",
          "Shortest time",
          "Ischaemic heart disease, stroke, CKD, sulfonamide allergy"
        ],
        [
          "Naproxen",
          "250-500 mg oral twice daily",
          "Shortest time",
          "Ulcer, CKD, heart failure"
        ]
      ]
    },
    {
      heading: "Restart plan after an ulcer bleed",
      columns: [
        "Drug",
        "When",
        "Condition"
      ],
      rows: [
        [
          "Aspirin, secondary prevention",
          "Same day haemostasis is confirmed",
          "With PPI"
        ],
        [
          "Aspirin, primary prevention",
          "Do not restart",
          "Control BP, lipids, smoking"
        ],
        [
          "P2Y12 inhibitor",
          "Usually within 5 days",
          "Cardiologist decides; recent stent earlier"
        ],
        [
          "Warfarin",
          "About 7 days",
          "Earlier if mechanical valve, often with specialist bridging plan"
        ],
        [
          "DOAC",
          "About 7 days or as specialist advises",
          "Works within hours, so haemostasis must be secure"
        ],
        [
          "NSAID",
          "Do not restart",
          "If essential: celecoxib plus PPI"
        ]
      ]
    },
    {
      heading: "Gastric or small-bowel injury",
      columns: [
        "Point",
        "Stomach and duodenum",
        "Small bowel"
      ],
      rows: [
        [
          "Main driver",
          "Lost prostaglandins plus acid",
          "Bile, bacteria, drug recycling"
        ],
        [
          "Presentation",
          "Dyspepsia, haematemesis, melaena",
          "Iron deficiency, low albumin, obstruction"
        ],
        [
          "Test",
          "Gastroscopy",
          "Capsule after excluding stricture"
        ],
        [
          "PPI helps?",
          "Yes",
          "No"
        ],
        [
          "Best treatment",
          "Stop NSAID, PPI, treat H. pylori",
          "Stop NSAID, iron"
        ]
      ]
    }
  ],
  redFlags: [
    "**Haematemesis or melaena**",
    "**Syncope, pulse above 100 or systolic BP below 100 mmHg** in an NSAID or anticoagulant user",
    "**Sudden severe abdominal pain or rigid abdomen**",
    "**Haemoglobin fall of 2 g/dL or more**, or below 8 g/dL",
    "**Bleeding soon after a coronary stent**: call gastroenterology and cardiology together",
    "**Creatinine rise or low urine output** on an NSAID",
    "**Repeated vomiting or subacute obstruction** in a long-term NSAID user",
    "**Dysphagia, weight loss** or an ulcer that does not heal"
  ],
  pearls: [
    "**Two risks before one tablet**: gut and heart.",
    "**The best gastroprotection is no NSAID.**",
    "**Coating does not protect**; the injury is systemic.",
    "**PPI protects down to the duodenum**, not the small bowel or kidney.",
    "**Pantoprazole with clopidogrel.**",
    "**Aspirin back on the day the bleeding stops; NSAID never.**",
    "**Eradicate H. pylori and still give the PPI** if risk remains.",
    "**CONCERN**: celecoxib plus PPI 5.6%, naproxen plus PPI 12.3% rebleeding."
  ],
  mcqs: [
    {
      id: "gastro-hepatology-nsaid-aspirin-gi-protection-q1",
      stem: "A 66-year-old man with a previous infarct bleeds from a duodenal ulcer on aspirin 75 mg. Endoscopic haemostasis is confirmed today. What is best for his antiplatelet treatment?",
      options: [
        "Stop aspirin for 8 weeks",
        "Change to clopidogrel without a PPI",
        "Restart aspirin today with a PPI",
        "Restart aspirin only after H. pylori cure is proved"
      ],
      answer: 2,
      explanation: "For secondary prevention, aspirin resumes on the day haemostasis is confirmed, with a PPI. An 8-week gap raises the risk of infarction and death. Clopidogrel alone gave more rebleeding than aspirin plus PPI, and testing for H. pylori should not delay aspirin.",
      difficulty: "moderate"
    },
    {
      id: "gastro-hepatology-nsaid-aspirin-gi-protection-q2",
      stem: "Which statement about enteric-coated aspirin is correct?",
      options: [
        "It removes the risk of ulcer bleeding",
        "It has a similar bleeding risk to plain aspirin",
        "It makes a PPI unnecessary at any age",
        "It protects the small bowel"
      ],
      answer: 1,
      explanation: "Aspirin injures the gut mainly through systemic COX-1 inhibition, so coating does not remove bleeding risk. High-risk patients still need a PPI. The coating releases drug further down and gives no small-bowel protection.",
      difficulty: "easy"
    },
    {
      id: "gastro-hepatology-nsaid-aspirin-gi-protection-q3",
      stem: "A woman on diclofenac plus pantoprazole for 3 years has recurrent iron deficiency. Gastroscopy and colonoscopy are normal. She has episodes of colicky pain and vomiting. What is the best next step?",
      options: [
        "Stop diclofenac and arrange CT or MR enterography before any capsule",
        "Double the pantoprazole dose",
        "Give a capsule endoscopy at once",
        "Start empirical anti-TB treatment"
      ],
      answer: 0,
      explanation: "The picture suggests NSAID small-bowel injury with a possible diaphragm stricture. The drug should stop and patency be checked, because a capsule may be retained. A higher PPI dose does not protect the small bowel, and TB treatment needs supporting evidence.",
      difficulty: "hard"
    },
    {
      id: "gastro-hepatology-nsaid-aspirin-gi-protection-q4",
      stem: "A 74-year-old woman takes apixaban for atrial fibrillation and requests a painkiller for knee osteoarthritis. What is the best initial choice?",
      options: [
        "Etoricoxib with a PPI",
        "Ibuprofen after food",
        "Stop apixaban and give naproxen",
        "Topical diclofenac with exercise and paracetamol"
      ],
      answer: 3,
      explanation: "Topical NSAID, exercise and paracetamol give relief with little systemic exposure. Oral NSAIDs and COX-2 inhibitors raise bleeding, kidney and heart risks with an anticoagulant, and food does not prevent this. Stopping apixaban exposes her to stroke.",
      difficulty: "moderate"
    },
    {
      id: "gastro-hepatology-nsaid-aspirin-gi-protection-q5",
      stem: "A 70-year-old man starts aspirin and clopidogrel after a stent. Which gastroprotection is most suitable?",
      options: [
        "Omeprazole 20 mg daily",
        "Pantoprazole 40 mg daily",
        "Sucralfate 1 g four times daily",
        "No protection because he has no dyspepsia"
      ],
      answer: 1,
      explanation: "Age and dual therapy give him a clear bleeding risk, so a PPI is needed. Pantoprazole has little CYP2C19 effect, while omeprazole reduces clopidogrel activation. Sucralfate does not prevent these ulcers, and absence of dyspepsia does not predict safety.",
      difficulty: "moderate"
    }
  ],
  theory: [
    {
      id: "gastro-hepatology-nsaid-aspirin-gi-protection-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "A 68-year-old woman with osteoarthritis and ischaemic heart disease on aspirin asks for regular painkillers. Discuss how you will assess risk and protect her gastrointestinal tract.",
      openingLines: [
        "NSAIDs and aspirin injure the gut by blocking COX-1 prostaglandins; safe prescribing needs assessment of both GI and cardiovascular risk.",
        "She is above 65, takes aspirin and has heart disease, so an oral NSAID should be avoided if possible."
      ],
      answer: [
        {
          heading: "Assess risk",
          points: [
            "Previous ulcer or bleed, age, drug combinations, H. pylori, kidney, liver and heart disease.",
            "Grade GI risk as low, moderate or high; note cardiovascular risk."
          ]
        },
        {
          heading: "Investigate",
          points: [
            "Haemoglobin, creatinine, BP; H. pylori breath or stool test."
          ]
        },
        {
          heading: "Choose analgesia",
          points: [
            "Exercise, weight loss, topical NSAID, paracetamol.",
            "If essential, naproxen with PPI, shortest time; avoid COX-2 inhibitor."
          ]
        },
        {
          heading: "Protect",
          points: [
            "PPI once daily before breakfast; pantoprazole if on clopidogrel.",
            "Treat H. pylori; it does not replace the PPI."
          ]
        },
        {
          heading: "Know the limits",
          points: [
            "PPI does not protect small bowel or kidney.",
            "Avoid two NSAIDs, steroid powder and ibuprofen-aspirin interaction."
          ]
        },
        {
          heading: "Follow up",
          points: [
            "2-4 weeks: BP, creatinine, haemoglobin; warn about black stool."
          ]
        },
        {
          heading: "If she bleeds",
          points: [
            "Resuscitate, endoscopy within 24 hours, aspirin restarted on day of haemostasis, NSAID stopped."
          ]
        }
      ],
      mustDraw: [
        "GI risk against CV risk grid"
      ],
      markSplit: [
        {
          part: "Mechanism and risk assessment",
          marks: 3
        },
        {
          part: "Analgesic choice",
          marks: 2
        },
        {
          part: "PPI and H. pylori",
          marks: 3
        },
        {
          part: "Follow-up and bleeding plan",
          marks: 2
        }
      ],
      keywords: [
        "GI risk",
        "CV risk",
        "PPI",
        "H. pylori",
        "COX-2",
        "aspirin"
      ]
    },
    {
      id: "gastro-hepatology-nsaid-aspirin-gi-protection-t2",
      paper: "I",
      kind: "chart-flow",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Draw a chart for restarting aspirin, clopidogrel, anticoagulants and NSAIDs after a peptic ulcer bleed.",
      openingLines: [
        "Restarting balances rebleeding against thrombosis, which may be the more lethal risk.",
        "Decide after endoscopic haemostasis, jointly with cardiology when a stent, valve or recent clot is present."
      ],
      answer: [
        {
          heading: "Aspirin",
          points: [
            "Secondary prevention: same day as haemostasis, with PPI.",
            "Primary prevention: stop."
          ]
        },
        {
          heading: "P2Y12 inhibitor",
          points: [
            "Continue aspirin; second drug usually within 5 days by cardiology advice."
          ]
        },
        {
          heading: "Anticoagulant",
          points: [
            "About 7 days; earlier for mechanical valve; DOAC acts within hours."
          ]
        },
        {
          heading: "NSAID and protection",
          points: [
            "Do not restart NSAID.",
            "Long-term PPI; test and treat H. pylori."
          ]
        }
      ],
      mustDraw: [
        "Four-arm restart chart"
      ],
      markSplit: [
        {
          part: "Aspirin",
          marks: 2
        },
        {
          part: "P2Y12 inhibitor and anticoagulant",
          marks: 2
        },
        {
          part: "NSAID, PPI and H. pylori",
          marks: 1
        }
      ],
      keywords: [
        "restart",
        "haemostasis",
        "stent",
        "DOAC",
        "PPI"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "ACG guideline: prevention of NSAID-related ulcer complications, 2009",
    "ACG-CAG guideline: anticoagulants and antiplatelets during acute GI bleeding and the periendoscopic period, 2022",
    "ACG Clinical Guideline: Treatment of Helicobacter pylori Infection, 2024",
    "ACC/AHA Guideline for Acute Coronary Syndromes, 2025",
    "CONCERN trial, Lancet 2017",
    "HEAT trial, Lancet 2022",
    "Government of India notification S.O. 6091(E), 29 December 2025 (nimesulide)"
  ]
});
// </gastro-hepatology-nsaid-aspirin-gi-protection>

export default topics;
