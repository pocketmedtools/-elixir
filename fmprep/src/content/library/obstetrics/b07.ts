import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "obstetrics-eclampsia-management",
  title: "Eclampsia: Emergency Management",
  oneLiner:
    "**Eclampsia** is the occurrence of **new-onset generalised tonic-clonic seizures (or unexplained coma)** in a woman with pre-eclampsia, after 20 weeks, in labour or up to 6 weeks postpartum, not explained by another cause; it is managed by **airway, breathing and left-lateral positioning**, **magnesium sulphate (Pritchard 4 g IV + 10 g IM, then 5 g IM 4-hourly; or Zuspan 4 g IV then 1 g/h) for 24 hours after delivery or the last fit**, **control of severe BP (160/110) with labetalol or nifedipine within 30-60 minutes**, and **delivery once the mother is stable** - with a pre-referral loading dose before transfer from a peripheral facility.",
  frequency: "core",
  keywords: [
    "eclampsia",
    "eclamptic fit",
    "magnesium sulphate",
    "MgSO4",
    "Pritchard regimen",
    "Zuspan regimen",
    "Sibai regimen",
    "Dhaka regimen",
    "magnesium toxicity",
    "calcium gluconate antidote",
    "PRES posterior reversible encephalopathy syndrome",
    "Collaborative Eclampsia Trial",
    "Magpie trial",
    "imminent eclampsia",
    "labetalol",
    "nifedipine",
    "hydralazine",
    "HELLP syndrome",
    "postpartum eclampsia",
    "pre-referral loading dose",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Eclampsia** is one or more **generalised tonic-clonic seizures** (or coma) in a woman with pre-eclampsia, not attributable to epilepsy, stroke, infection or a metabolic cause; it may occur **antepartum, intrapartum or postpartum (up to 6 weeks)**. [ISSHP 2021]",
        "Incidence is about **1.5-10 per 10,000 deliveries** in high-income countries but **16-69 per 10,000** in low- and middle-income countries, a gap explained by late antenatal care and under-use of magnesium sulphate. [Williams 26e]",
        "Hypertensive disorders cause about **14% of maternal deaths worldwide** (about 1 in 7) and, with haemorrhage and sepsis, are one of the **three leading direct causes of maternal death in India**. [WHO 2014; MoHFW 2023]",
        "India's **maternal mortality ratio is 93 per 100,000 live births (SRS 2019-21)**, down from 130 in 2014-16; eclampsia remains a leading cause of maternal near-miss in Indian tertiary-hospital audits. [SRS 2019-21]",
        "Timing: roughly **40-50% antepartum, 20% intrapartum and 30-40% postpartum**; most postpartum fits occur in the **first 48 hours**, but **late postpartum eclampsia** (48 hours to 6 weeks) is well described. [Williams 26e]",
        "About **20-40% of women have no documented hypertension or proteinuria** before the first fit, and **one-quarter have no headache or visual warning**, so eclampsia cannot always be predicted. [Harrison 22e]",
        "Maternal case fatality is **under 1%** in well-resourced units but reaches **2-14%** in low-resource settings; perinatal mortality is **10-30%**, driven by prematurity and abruption. [FIGO 2019]",
      ],
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "Eclampsia is the **convulsive end of pre-eclampsia** - every risk factor for pre-eclampsia raises its risk (see the Hypertensive disorders topic for the full list). [ISSHP 2021]",
        "High-risk factors: **previous pre-eclampsia, chronic hypertension, pre-gestational diabetes, chronic kidney disease, SLE or antiphospholipid syndrome**, and **multifetal pregnancy**. [NICE NG133 2023]",
        "Moderate-risk factors: **nulliparity, age 40 or more, BMI 35 or more, pregnancy interval over 10 years, family history** of pre-eclampsia and IVF conception. [NICE NG133 2023]",
        "Specific to eclampsia: **adolescent pregnancy**, **no or late antenatal care**, low socio-economic status and **failure to give magnesium sulphate** to women with severe pre-eclampsia. [FIGO 2019]",
        "**Molar pregnancy, triploidy and hydrops (mirror syndrome)** can cause eclampsia **before 20 weeks** - an early fit should prompt a scan for a mole. [Williams 26e]",
        "Precipitants of a fit in a known pre-eclamptic: **uncontrolled severe hypertension**, labour, and the first **24-48 hours after delivery** when magnesium has been stopped early. [RCOG/NICE NG133 2023]",
      ],
    },
    {
      heading: "Pathophysiology - why the brain fits and why magnesium works",
      points: [
        "Root cause is **abnormal placentation**: failed remodelling of spiral arteries leads to placental ischaemia and release of **anti-angiogenic sFlt-1 and soluble endoglin**, which bind VEGF and PlGF and cause **systemic endothelial dysfunction**. [Harrison 22e]",
        "In the brain, a sudden rise in BP **overcomes cerebral autoregulation** (the upper limit is lower in pregnancy), causing **hyperperfusion, blood-brain barrier breakdown and vasogenic oedema** - most marked in the **parieto-occipital white matter**. [Harrison 22e]",
        "This is **posterior reversible encephalopathy syndrome (PRES)**, seen on MRI in over 90% of eclamptic women; it explains **headache, cortical blindness, confusion and seizures**, and usually resolves with BP control and delivery. [Harrison 22e]",
        "**Vasospasm and microthrombi** add focal ischaemia; **intracerebral haemorrhage** occurs when systolic BP is very high, which is why **systolic BP of 160 or more** is treated as an emergency. [ACOG 2020]",
        "**Magnesium sulphate** acts as an **NMDA-receptor antagonist**, a **physiological calcium antagonist** that relaxes cerebral vascular smooth muscle, and it **reduces blood-brain barrier permeability** and cerebral oedema; it is not a classic anticonvulsant. [Williams 26e]",
        "Magnesium also blocks **acetylcholine release at the neuromuscular junction** - hence loss of **patellar reflexes**, then **respiratory depression**, as levels rise; and it is cleared **only by the kidneys**, so oliguria causes toxicity. [Williams 26e]",
        "During a fit the fetus shows **bradycardia for 3-5 minutes** from maternal hypoxia and uterine hypertonus; it usually recovers within 10 minutes, so **do not rush to caesarean during or just after a fit** - stabilise the mother first. [ACOG 2020]",
      ],
    },
    {
      heading: "Classification and stages that examiners ask",
      points: [
        "By timing: **antepartum** (before labour), **intrapartum** (during labour), **postpartum early** (within 48 hours) and **late postpartum** (48 hours to 6 weeks). [Williams 26e]",
        "**Imminent eclampsia** (impending eclampsia): severe pre-eclampsia with **persistent severe headache, visual disturbance (scotomas, blurring), epigastric or right upper quadrant pain, vomiting, brisk reflexes or clonus** - give magnesium now. [MoHFW SBA 2010]",
        "Four classical **stages of a fit**: **premonitory** (10-20 s; eye rolling, facial twitching), **tonic** (10-20 s; rigid, cyanosed, tongue bite risk), **clonic** (1-2 min; violent jerking, frothing) and **stage of coma** (minutes to hours). [Dutta 10e]",
        "Severity of the eclamptic state (Eden criteria, historical): **coma over 6 hours, temperature over 39 C, pulse over 120/min, SBP over 200 mmHg, more than 10 fits, proteinuria over 10 g/day, absence of oedema** - one or none is mild, two or more severe; still asked in Indian viva. [Dutta 10e]",
        "**Atypical eclampsia**: fits **before 20 weeks** (mole) or **after 48 hours postpartum**, or fits despite adequate magnesium - each needs imaging to exclude another cause. [ACOG 2020]",
        "Severe features of pre-eclampsia (ISSHP 2021): **BP 160/110 or more, platelets under 100,000, raised transaminases (twice normal), creatinine over 1.1 mg/dL, pulmonary oedema, new headache or visual signs**, and **fetal growth restriction**. [ISSHP 2021]",
      ],
    },
    {
      heading: "Clinical features - history",
      points: [
        "Typical presentation: a primigravida in the third trimester or early puerperium brought in **after one or more fits**, often with **headache and blurred vision** in the preceding hours. [Williams 26e]",
        "Ask about **prodromal symptoms**: frontal or occipital **headache (in 70-80%)**, **visual disturbance (20-30%)**, **epigastric or RUQ pain (about 20%)**, nausea and vomiting, and **altered sensorium**. [Harrison 22e]",
        "Ask the relative: **number, duration and pattern of fits**, whether consciousness was regained between fits, any **head injury, fall or tongue bite**, and time of the last fit. [Dutta 10e]",
        "Exclude look-alikes in the history: **known epilepsy and missed anti-epileptic drugs**, fever (meningitis, cerebral malaria), diabetes (hypoglycaemia), **thunderclap headache** (SAH, RCVS), alcohol or drug withdrawal. [ACOG 2020]",
        "Obstetric history: **gestational age** from LMP or dating scan, fetal movements, **vaginal bleeding or abdominal pain** (abruption), leaking, labour pains and antenatal BP or urine records on the **MCP card**. [MoHFW 2023]",
        "Postpartum presentation: a woman discharged on day 1-2 who returns with **headache and a fit on day 3-10** - eclampsia until proven otherwise, even if BP was normal in labour. [RCOG/NICE NG133 2023]",
      ],
    },
    {
      heading: "Examination findings and their meaning",
      points: [
        "**BP 160/110 mmHg or more** confirms severe hypertension; a **normal BP does not exclude** eclampsia (about 1 in 5 have BP under 140/90 at the time of the fit). [Williams 26e]",
        "**Glasgow Coma Scale**, pupils and **focal neurological deficit** - persistent focal signs, coma over 6 hours or unequal pupils suggest **haemorrhage or venous thrombosis** and need imaging. [ACOG 2020]",
        "**Hyper-reflexia and ankle clonus (3 beats or more)** indicate cerebral irritability; record the **patellar reflex** as a baseline before magnesium. [MoHFW SBA 2010]",
        "**Respiratory rate, SpO2 and chest crackles** - aspiration pneumonia and **pulmonary oedema** are the commonest early complications. [RCOG/NICE NG133 2023]",
        "**Tongue bite, injuries**, petechiae or bleeding from puncture sites (DIC, HELLP), **jaundice** and **RUQ tenderness** (subcapsular liver haematoma). [Williams 26e]",
        "Abdominal: fundal height, lie, **uterine tenderness and tone** (abruption complicates 7-10%), contractions and **fetal heart rate**. [Williams 26e]",
        "**Urine output via Foley catheter** - oliguria under 30 mL/h (100 mL in 4 hours) signals renal involvement and the need to cut magnesium. [WHO 2011]",
      ],
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Epilepsy**: history of fits before pregnancy, normal BP and urine, low anti-epileptic levels; remember an epileptic can also develop pre-eclampsia. [ACOG 2020]",
        "**Cerebral venous sinus thrombosis**: puerperium, progressive headache, papilloedema, focal signs; diagnose with **MR venography**. [Harrison 22e]",
        "**Stroke and intracranial haemorrhage**, **reversible cerebral vasoconstriction syndrome** (thunderclap headache postpartum) and **subarachnoid haemorrhage**. [Harrison 22e]",
        "**Neurocysticercosis** - a common cause of new seizures in India; CT shows ring or calcified lesions. [Harrison 22e]",
        "**Infections**: meningitis, encephalitis, **cerebral malaria** (fever, endemic area, rapid diagnostic test) and tuberculous meningitis. [WHO 2011]",
        "**Metabolic**: hypoglycaemia (check capillary glucose in every fitting woman), **hyponatraemia** (oxytocin water intoxication), hypocalcaemia; and **TTP/HUS, amniotic fluid embolism, local anaesthetic toxicity**, drug withdrawal and **non-epileptic attacks**. [Williams 26e]",
      ],
    },
    {
      heading: "Investigations - district hospital first, then advanced",
      points: [
        "Immediate bedside: **capillary blood glucose**, **urine protein by dipstick** (2+ or more significant) from the catheter sample, and the **20-minute whole blood clotting test** where labs are slow. [MoHFW 2023]",
        "Baseline bloods: **haemoglobin and platelet count** (under 100,000/microL is severe), **AST/ALT** (over twice normal), **LDH** (600 IU/L or more suggests haemolysis), bilirubin, **serum creatinine** (over 1.1 mg/dL), uric acid. [ACOG 2020]",
        "HELLP screen: peripheral smear for **schistocytes**, LDH, low haptoglobin, platelets; coagulation (**PT, aPTT, fibrinogen**) if platelets are low or abruption is suspected. [Williams 26e]",
        "Urine **protein:creatinine ratio** 30 mg/mmol (0.3 mg/mg) or more confirms significant proteinuria when time allows. [ISSHP 2021]",
        "Fetal: **CTG** once the mother is stable, **ultrasound** for gestational age, growth, liquor, placenta and abruption. [RCOG/NICE NG133 2023]",
        "**Serum magnesium** is not needed routinely; check it when there is **oliguria, a raised creatinine or clinical signs of toxicity** - therapeutic range is **4-7 mEq/L (2-3.5 mmol/L; 4.8-8.4 mg/dL)**. [Williams 26e]",
        "**CT or MRI brain** only for **focal deficit, prolonged coma, fits before 20 weeks or more than 48 hours postpartum, or fits despite magnesium**; MRI shows PRES as T2/FLAIR hyperintensity in the occipital lobes. [ACOG 2020]",
      ],
    },
    {
      heading: "Management at the first point of contact (PHC, CHC, labour room)",
      points: [
        "**Call for help** and do not leave the woman alone; follow **ABC**: clear the airway, **turn to the left lateral position**, suction secretions, and give **oxygen 4-6 L/min** by mask. [WHO 2011]",
        "**Protect from injury** with padded side rails; **do not put anything in the mouth during the fit** and do not try to stop the fit by restraint - most fits stop within 1-2 minutes. [MoHFW SBA 2010]",
        "Give the **loading dose of magnesium sulphate at once** - the single most effective step - then monitor reflexes, respiration and urine. [WHO 2011]",
        "Secure **IV access with an 18G cannula**, draw blood, insert a **Foley catheter** and start an intake-output chart; restrict fluids to about **80 mL/h (1 mL/kg/h)** to avoid pulmonary oedema. [RCOG/NICE NG133 2023]",
        "Treat **BP of 160/110 or more within 30-60 minutes** with labetalol IV or oral nifedipine; target **140-150/90-100 mmHg**, avoiding precipitous falls that harm the fetus. [ACOG 2020]",
        "If the facility lacks a 24-hour operating theatre, blood bank and HDU, **refer after the loading dose** with a health worker, partograph and referral slip by **108/102 ambulance (free under JSSK)**. [MoHFW 2023]",
        "If IV access is impossible, the **IM-only loading dose (10 g of 50% deep IM, 5 g in each buttock)** is acceptable; ANMs are authorised to give this dose before referral. [MoHFW SBA 2010]",
      ],
    },
    {
      heading: "Magnesium sulphate regimens, monitoring and toxicity",
      points: [
        "**Pritchard (IM) regimen**: loading **4 g of 20% MgSO4 IV over 5-10 minutes** (8 mL of 50% + 12 mL sterile water) **plus 10 g of 50% deep IM** (5 g in each buttock with 1 mL of 2% lignocaine); maintenance **5 g of 50% deep IM every 4 hours in alternate buttocks**. [WHO 2011; MoHFW 2023]",
        "**Zuspan (IV) regimen**: loading **4 g IV over 10-20 minutes**, then **1 g/hour by infusion pump**; the **Sibai** variant uses **6 g then 2 g/hour** and is common in the USA. [Williams 26e]",
        "**Duration**: continue for **24 hours after delivery or after the last fit, whichever is later**; shorter (12-hour) postpartum courses are under study and are not yet standard. [WHO 2011]",
        "**Recurrent fit on magnesium**: give a further **2 g of 20% IV over 5 minutes** (4 g if over 70 kg); if fits continue, consider **diazepam or levetiracetam** and imaging, and secure the airway. [WHO 2011; ACOG 2020]",
        "**Before each dose check**: **patellar reflex present, respiratory rate 16/min or more, urine output 30 mL/h or more (100 mL in 4 hours)**; withhold or delay the dose if any fails. [WHO 2011]",
        "Toxicity ladder: **loss of patellar reflex at about 10 mEq/L (12 mg/dL)**, **respiratory depression at about 12-15 mEq/L**, and **cardiac arrest above 25 mEq/L (30 mg/dL)**. [Williams 26e]",
        "Antidote: **calcium gluconate 10%, 10 mL (1 g) IV slowly over 10 minutes**; ventilate with bag and mask if respiration is depressed; keep the antidote ampoule **at the bedside** before starting magnesium. [WHO 2011]",
        "Magnesium is **contraindicated in myasthenia gravis**; caution with **renal failure** (reduce maintenance) and with **calcium-channel blockers** (rare neuromuscular block and hypotension, though nifedipine may be co-administered). [ACOG 2020]",
        "**Dhaka (low-dose) regimen**, tested in South Asia: **10 g load (4 g IV + 3 g IM each buttock)** then **2.5 g IM 4-hourly**, with similar fit control in small Asian women; Indian national guidance retains the standard Pritchard dose. [FOGSI GCPR 2019]",
      ],
    },
    {
      heading: "Inpatient care, antihypertensives and delivery",
      points: [
        "Admit to a **high-dependency unit** with 1:1 nursing; record **BP every 15 minutes until stable, then every 30 minutes**, pulse, RR, SpO2, reflexes and **hourly urine output**. [RCOG/NICE NG133 2023]",
        "**Labetalol IV**: **20 mg over 2 minutes, then 40 mg, then 80 mg every 10 minutes** if BP stays at 160/110 or more (maximum about 300 mg); avoid in asthma and heart block. [ACOG 2020]",
        "**Nifedipine immediate-release oral**: **10 mg, repeated as 20 mg after 20 minutes and 20 mg after a further 20 minutes**; swallow, **never sublingual**, because sublingual dosing causes abrupt hypotension. [ACOG 2020]",
        "**Hydralazine IV**: **5-10 mg over 2 minutes, repeated after 20 minutes**; causes tachycardia, headache and maternal hypotension with fetal distress. [ACOG 2020]",
        "**Delivery is the definitive treatment**: deliver **once the mother is stabilised** (fits controlled, BP controlled, oxygenation adequate), usually **within 6-12 hours of the fit**, irrespective of gestation. [FOGSI GCPR 2019]",
        "Eclampsia is **not by itself an indication for caesarean**; induce with **oxytocin or prostaglandin** if the cervix is favourable and the fetus is in good condition; caesarean for usual obstetric indications or an unfavourable cervix remote from term. [Williams 26e]",
        "Give **antenatal corticosteroids** (betamethasone 12 mg IM, 2 doses 24 hours apart) if **under 34 weeks**, but **never delay delivery** for them; magnesium also gives **fetal neuroprotection under 32 weeks**. [WHO 2022]",
        "Anaesthesia: **regional (spinal/epidural) is preferred** if platelets are **75,000 or more** and there is no coagulopathy; general anaesthesia needs **labetalol before intubation** to blunt the pressor response. [RCOG/NICE NG133 2023]",
        "Third stage: **oxytocin 10 IU IM** for PPH prevention; **avoid ergometrine/methylergometrine**, which raises BP and can precipitate fits or stroke. [WHO 2011]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Postpartum eclampsia**: same magnesium regimen for 24 hours after the fit; image if beyond **48 hours** or atypical; switch postpartum antihypertensive to **enalapril (safe in breastfeeding)**, nifedipine or amlodipine. [RCOG/NICE NG133 2023]",
        "**HELLP syndrome**: deliver after stabilisation; platelet transfusion if under **50,000 before caesarean** or under 20,000 with bleeding; dexamethasone is **not recommended** for improving outcome. [ACOG 2020]",
        "**Pulmonary oedema**: sit up, oxygen, **furosemide 20-40 mg IV**, strict fluid restriction; nitroglycerine infusion for hypertensive pulmonary oedema. [ACOG 2020]",
        "**Renal impairment**: give the **loading dose in full**, reduce or withhold maintenance, check serum magnesium every 4-6 hours. [Williams 26e]",
        "**Before 20 weeks**: scan for **hydatidiform mole** or triploidy; check beta-hCG. [Williams 26e]",
        "**Resource-limited setting**: Pritchard IM is preferred because it needs **no infusion pump or serum magnesium monitoring** - only reflexes, RR and urine output. [WHO 2011]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "Maternal: **aspiration pneumonia, pulmonary oedema, HELLP, DIC, abruption, acute kidney injury, cerebral haemorrhage, cortical blindness, liver haematoma or rupture** and death. [Williams 26e]",
        "Commonest cause of eclamptic death is **intracerebral haemorrhage** from uncontrolled systolic BP, followed by pulmonary complications. [ACOG 2020]",
        "Cortical blindness from PRES usually **recovers within days to a week**; permanent deficit suggests infarction or haemorrhage. [Harrison 22e]",
        "Fetal: **abruption, growth restriction, hypoxia, prematurity (iatrogenic)** and stillbirth. [FIGO 2019]",
        "Recurrence of pre-eclampsia in a later pregnancy is about **25-30%**, and of eclampsia about **2%**; start **aspirin from 12 weeks** next time. [Williams 26e]",
        "Long term: women with pre-eclampsia have about **double the lifetime risk of ischaemic heart disease and stroke** and a **4-fold risk of chronic hypertension**. [AHA 2021; ESC 2024]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "Every eclamptic woman needs a **CEmONC/FRU** with 24-hour obstetrician, anaesthetist, blood bank and HDU; transfer only **after loading dose, BP control and airway safety**. [MoHFW 2023]",
        "During transfer: **left lateral position, oxygen, IV line, Foley catheter**, magnesium and calcium gluconate in the kit, and a staff member who can manage another fit. [MoHFW SBA 2010]",
        "Postpartum: check **BP at least 4 times a day** while in hospital, every 1-2 days for 2 weeks after discharge; wean antihypertensives when BP falls below **130-140/80-90**. [RCOG/NICE NG133 2023]",
        "Repeat **platelets, creatinine and transaminases** 48-72 hours after delivery and until normal. [RCOG/NICE NG133 2023]",
        "Review at **6-8 weeks**: persistent hypertension or proteinuria needs evaluation for **chronic hypertension or renal disease**; annual BP, weight, lipid and glucose check thereafter. [ISSHP 2021]",
        "Every eclampsia death is a **notifiable maternal death** reviewed under **MDSR**; near-misses are audited under **Maternal Near Miss Review** guidance. [MoHFW 2017]",
      ],
    },
    {
      heading: "Prevention, counselling and national programme links",
      points: [
        "**Measure BP and urine protein at every antenatal contact** - the foundation of prevention; detection of pre-eclampsia and timely delivery prevents most eclampsia. [WHO 2016]",
        "**Low-dose aspirin 75-150 mg at bedtime from 12 (up to 16) weeks until 36 weeks** for high-risk women reduces preterm pre-eclampsia by about 60% (ASPRE: 150 mg). [ISSHP 2021; FIGO 2019]",
        "**Calcium 1 g elemental daily** (500 mg twice daily) from **14 weeks until 6 months postpartum** under the national calcium supplementation guideline. [MoHFW 2014]",
        "**Magnesium sulphate for severe pre-eclampsia** halves the risk of eclampsia (Magpie trial: **58% reduction**). [Magpie Trial 2002]",
        "**PMSMA** (9th of every month) and **Extended PMSMA (2022)** identify and track high-risk pregnancies with incentives to ASHAs for follow-up; **Surakshit Matritva Aashwasan (SUMAN, 2019)** guarantees free assured care. [MoHFW 2022]",
        "**LaQshya** (2017) labour-room standards require **MgSO4, labetalol and calcium gluconate** in the eclampsia tray; **Dakshata** trains staff in the regimen. [MoHFW 2017]",
        "Counsel women and families on danger signs: **severe headache, blurred vision, upper abdominal pain, swelling of face and hands, and fits** - go to the facility at once. [MoHFW 2023]",
      ],
    },
    {
      heading: "Latest guideline updates (2021-2026)",
      points: [
        "**ISSHP 2021** classification: pre-eclampsia may be diagnosed **without proteinuria** if there is maternal organ dysfunction or **uteroplacental dysfunction (fetal growth restriction)**. [ISSHP 2021]",
        "**NICE NG133 (updated 2023)**: target BP **135/85** in pregnancy; **sFlt-1/PlGF or PlGF-based testing** to rule out pre-eclampsia in suspected cases from 20 to 36+6 weeks. [NICE NG133 2023]",
        "**WHO 2022** antenatal corticosteroid update: use **only between 24 and 34 weeks** when gestational age is reliable, birth is imminent, there is no maternal infection and adequate newborn care is available. [WHO 2022]",
        "**USPSTF 2023**: screen all pregnant women for hypertensive disorders with **BP measurement at every visit** (grade B); USPSTF 2021 continues aspirin 81 mg from 12 weeks for high-risk women. [USPSTF 2023]",
        "Magnesium regimens are **unchanged**: WHO 2011 and ACOG 2020 (reaffirmed) still recommend Pritchard or Zuspan for 24 hours; trials of **12-hour postpartum and low-dose regimens** in India are reported but not adopted in guidelines. [WHO 2011; ACOG 2020]",
        "**ESC 2024 and AHA** statements list pre-eclampsia as a **sex-specific cardiovascular risk enhancer**, requiring lifelong BP and metabolic follow-up. [ESC 2024]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Classic question: 'Management of a primigravida at 34 weeks brought with fits' - write **ABC, magnesium (full regimen), BP control, investigations, delivery plan, postpartum care**, in that order.",
        "Commonest mistake: giving **diazepam or phenytoin first** - the **Collaborative Eclampsia Trial (1995)** showed magnesium reduces recurrent fits by **52% vs diazepam** and **67% vs phenytoin**. [Lancet 1995]",
        "Know the **arithmetic**: 50% solution = 0.5 g/mL, so **5 g = 10 mL**; 20% solution for IV loading = **8 mL of 50% + 12 mL water = 4 g in 20 mL**. [WHO 2011]",
        "Viva: 'What do you check before each dose?' - **knee jerk, respiratory rate 16/min or more, urine 30 mL/h or more**; 'antidote?' - **calcium gluconate 1 g IV**.",
        "Viva: 'Why not caesarean straight away?' - **stabilise first**; fetal bradycardia after a fit usually recovers and operating on an unstable, hypoxic mother is dangerous.",
        "Viva: 'Why avoid methylergometrine?' - it is a vasoconstrictor that **raises BP and can cause stroke or fits**.",
      ],
    },
  ],
  tables: [
    {
      heading: "Drugs in eclampsia: dose, route and cautions",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Magnesium sulphate - Pritchard", "4 g of 20% IV over 5-10 min + 10 g of 50% deep IM (5 g each buttock); then 5 g of 50% IM 4-hourly alternate buttocks", "24 h after delivery or last fit, whichever later", "Flushing, warmth, injection pain; toxicity (areflexia, respiratory depression); avoid in myasthenia"],
        ["Magnesium sulphate - Zuspan", "4 g IV over 10-20 min, then 1 g/h infusion (Sibai: 6 g then 2 g/h)", "24 h after delivery or last fit", "Needs infusion pump; reduce rate in oliguria"],
        ["Magnesium - recurrent fit", "2 g of 20% IV over 5 min (4 g if over 70 kg)", "Once; then image and consider other causes", "Check for toxicity before repeating"],
        ["Calcium gluconate 10%", "10 mL (1 g) IV slowly over 10 min", "Repeat if needed for respiratory depression", "Bradycardia if given fast; antidote kept at bedside"],
        ["Labetalol", "20 mg IV over 2 min, then 40 mg, 80 mg every 10 min; oral 100-400 mg 8-12 hourly", "Max about 300 mg IV; titrate to 140-150/90-100", "Bronchospasm; avoid in asthma, heart block, heart failure; neonatal bradycardia"],
        ["Nifedipine (immediate release)", "10 mg orally, then 20 mg after 20 min, then 20 mg after 20 min; maintenance 10-20 mg 8-12 hourly or MR 30-60 mg", "Swallow; never sublingual", "Headache, flushing, reflex tachycardia, hypotension"],
        ["Hydralazine", "5-10 mg IV over 2 min, repeat after 20 min", "Switch drug if no response after 20 mg", "Tachycardia, headache, maternal hypotension and fetal distress"],
        ["Oxytocin (third stage)", "10 IU IM", "Once after delivery", "Avoid methylergometrine (raises BP)"],
      ],
    },
    {
      heading: "Magnesium levels, clinical effects and action",
      columns: ["Serum magnesium", "Clinical effect", "Action"],
      rows: [
        ["1.5-2 mEq/L", "Normal pregnancy level", "None"],
        ["4-7 mEq/L (2-3.5 mmol/L)", "Therapeutic anticonvulsant range; flushing, warmth", "Continue; monitor reflexes, RR, urine hourly"],
        ["About 10 mEq/L (12 mg/dL)", "Loss of patellar reflex", "Withhold next dose; check serum level"],
        ["About 12-15 mEq/L", "Respiratory depression and paralysis", "Stop magnesium, calcium gluconate 1 g IV, oxygen, ventilate"],
        ["Over 25 mEq/L (30 mg/dL)", "Cardiac arrest", "CPR, calcium gluconate, ventilate"],
      ],
    },
    {
      heading: "Differential diagnosis of seizures in pregnancy and the puerperium",
      columns: ["Condition", "Discriminating features", "Key test"],
      rows: [
        ["Eclampsia", "Over 20 weeks, hypertension, proteinuria, headache, visual symptoms", "BP, urine protein, platelets, LFT"],
        ["Epilepsy", "Known epileptic, missed drugs, normal BP", "History, drug levels, EEG later"],
        ["Cerebral venous sinus thrombosis", "Puerperium, progressive headache, papilloedema, focal signs", "MR venography"],
        ["Intracranial haemorrhage / SAH", "Thunderclap headache, focal deficit, neck stiffness", "CT brain"],
        ["Neurocysticercosis", "Focal fits, normal BP, endemic area", "CT/MRI: ring or calcified lesions"],
        ["Cerebral malaria / meningitis", "Fever, neck stiffness, endemic area", "Malaria RDT/smear, lumbar puncture"],
        ["Hypoglycaemia / hyponatraemia", "Diabetes, prolonged oxytocin with hypotonic fluids", "Capillary glucose, serum sodium"],
        ["TTP", "Fever, neurological signs, severe thrombocytopenia, normal coagulation", "Smear schistocytes, ADAMTS13"],
      ],
    },
    {
      heading: "Stages of an eclamptic fit and what to do",
      columns: ["Stage", "Duration", "Features", "Nurse/doctor action"],
      rows: [
        ["Premonitory", "10-20 s", "Eyes roll, facial twitching, loss of consciousness", "Call for help, left lateral, remove dentures"],
        ["Tonic", "10-20 s", "Generalised rigidity, apnoea, cyanosis", "Protect from injury, do not restrain"],
        ["Clonic", "1-2 min", "Violent jerking, frothing, tongue bite", "Prevent falls; suction after the fit"],
        ["Coma", "Minutes to hours", "Stertorous breathing, unconscious", "Airway, oxygen, magnesium loading, monitor GCS"],
      ],
    },
    {
      heading: "Investigations and cut-offs",
      columns: ["Test", "Abnormal value", "Meaning"],
      rows: [
        ["Platelet count", "Under 100,000/microL", "Severe feature; HELLP"],
        ["AST/ALT", "Over twice upper limit (about 70 IU/L)", "Liver involvement"],
        ["LDH", "600 IU/L or more", "Haemolysis (HELLP)"],
        ["Serum creatinine", "Over 1.1 mg/dL or doubling", "Renal involvement"],
        ["Urine PCR", "30 mg/mmol (0.3 mg/mg) or more", "Significant proteinuria"],
        ["Fibrinogen", "Under 2 g/L", "Coagulopathy, abruption, DIC"],
        ["Bedside clotting test", "No clot by 7 minutes", "Coagulopathy - correct before surgery"],
      ],
    },
  ],
  redFlags: [
    "Any seizure, or severe headache with visual disturbance, in a woman after 20 weeks or within 6 weeks of delivery.",
    "BP 160/110 mmHg or more persisting after 15 minutes - treat within 30-60 minutes and refer.",
    "Respiratory rate under 16/min, absent patellar reflex or urine under 30 mL/h while on magnesium.",
    "Persistent focal neurological deficit, coma over 6 hours or fits despite magnesium - image for haemorrhage or CVT.",
    "Breathlessness, SpO2 under 94% or crackles - pulmonary oedema or aspiration.",
    "Platelets under 100,000, rising LDH, jaundice or RUQ pain - HELLP or liver haematoma.",
    "Painful vaginal bleeding with a tense uterus or absent fetal heart - abruption.",
  ],
  pearls: [
    "Magnesium sulphate is the drug of choice for eclampsia; diazepam and phenytoin are inferior (Collaborative Eclampsia Trial 1995).",
    "Before each dose: knee jerk present, RR 16 or more, urine 30 mL/h or more - and calcium gluconate at the bedside.",
    "Pritchard = 4 g IV + 10 g IM, then 5 g IM 4-hourly; Zuspan = 4 g IV then 1 g/h; both for 24 hours after delivery or the last fit.",
    "Stabilise first, deliver next - eclampsia is not itself an indication for caesarean.",
    "Never give methylergometrine to a hypertensive woman; use oxytocin.",
    "Nifedipine is swallowed, never sublingual.",
    "One in three fits occurs after delivery - do not stop magnesium early.",
    "Atypical eclampsia (before 20 weeks or after 48 hours postpartum, focal signs) needs a brain scan.",
    "Mnemonic for magnesium toxicity: 'Reflexes go first, Respiration next, the heart last.'",
  ],
  mcqs: [
    {
      id: "obstetrics-eclampsia-management-q1",
      stem: "A 22-year-old primigravida at 35 weeks has a generalised seizure in the labour room. BP is 168/112 mmHg. After placing her in the left lateral position and giving oxygen, what is the most appropriate next drug?",
      options: [
        "Diazepam 10 mg IV",
        "Phenytoin 15 mg/kg IV",
        "Magnesium sulphate loading dose",
        "Levetiracetam 1 g IV",
      ],
      answer: 2,
      explanation:
        "Magnesium sulphate is the drug of choice to stop and prevent recurrence of eclamptic fits; the Collaborative Eclampsia Trial showed it reduced recurrent fits by about half compared with diazepam and by two-thirds compared with phenytoin, and with lower maternal mortality. Diazepam causes maternal respiratory depression and neonatal sedation, phenytoin is less effective, and levetiracetam is reserved for fits that persist despite magnesium.",
      difficulty: "easy",
    },
    {
      id: "obstetrics-eclampsia-management-q2",
      stem: "A woman on the Pritchard regimen is due her 4-hourly dose. Her patellar reflexes are absent, respiratory rate is 18/min and urine output was 140 mL over 4 hours. What should be done?",
      options: [
        "Give the dose as scheduled",
        "Give calcium gluconate and continue magnesium",
        "Switch to the Zuspan regimen",
        "Withhold the dose and check serum magnesium",
      ],
      answer: 3,
      explanation:
        "Loss of the patellar reflex is the earliest sign of toxicity (around 10 mEq/L), so the next dose must be withheld and the level checked; magnesium resumes when reflexes return. Calcium gluconate is the antidote for respiratory depression, which she does not have (RR 18). Switching to an IV infusion would continue magnesium in a toxic patient, and giving the dose as scheduled risks respiratory arrest.",
      difficulty: "moderate",
    },
    {
      id: "obstetrics-eclampsia-management-q3",
      stem: "How is the 4 g IV loading dose of magnesium sulphate prepared from 50% ampoules for the Pritchard regimen?",
      options: [
        "8 mL of 50% solution diluted with 12 mL sterile water",
        "4 mL of 50% solution diluted with 16 mL sterile water",
        "10 mL of 50% solution given undiluted",
        "20 mL of 50% solution diluted with 20 mL saline",
      ],
      answer: 0,
      explanation:
        "A 50% solution contains 0.5 g/mL, so 4 g is 8 mL; diluting with 12 mL sterile water gives 20 mL of a 20% solution, injected over 5-10 minutes. Four millilitres of 50% is only 2 g (the dose for a recurrent fit), 10 mL undiluted is 5 g of a concentrated solution meant for deep IM use, and 20 mL of 50% is 10 g, which is the IM component, not the IV bolus.",
      difficulty: "moderate",
    },
    {
      id: "obstetrics-eclampsia-management-q4",
      stem: "A woman with eclampsia at 32 weeks has had her fits controlled with magnesium and her BP brought to 148/96 mmHg. The fetal heart rate is 140/min and the cervix is unfavourable. Which statement about further management is correct?",
      options: [
        "Continue the pregnancy to 34 weeks under magnesium cover",
        "Plan delivery once stable, with steroids given without delaying delivery",
        "Immediate caesarean section is mandatory because of eclampsia",
        "Give methylergometrine after delivery to prevent haemorrhage",
      ],
      answer: 1,
      explanation:
        "Delivery is the definitive treatment of eclampsia at any gestation once the mother is stabilised; corticosteroids are given under 34 weeks but must not delay delivery, and magnesium also gives fetal neuroprotection under 32 weeks. Continuing pregnancy after eclampsia is unsafe; eclampsia alone is not an indication for caesarean (mode depends on cervix and fetal status, and an unfavourable cervix at 32 weeks may lead to caesarean on obstetric grounds); methylergometrine raises BP and is contraindicated.",
      difficulty: "moderate",
    },
    {
      id: "obstetrics-eclampsia-management-q5",
      stem: "On day 8 after a normal delivery, a 26-year-old has a seizure. BP is 150/96 mmHg. She has had a worsening headache for 3 days, and on examination has papilloedema and right arm weakness. Apart from magnesium sulphate, what is the most important next step?",
      options: [
        "Start oral labetalol and discharge",
        "Lumbar puncture for meningitis",
        "MRI brain with MR venography",
        "Serum magnesium estimation",
      ],
      answer: 2,
      explanation:
        "A seizure more than 48 hours after delivery with papilloedema and a focal deficit is atypical for eclampsia, and cerebral venous sinus thrombosis (or haemorrhage) must be excluded by MRI with MR venography. Discharge is unsafe; lumbar puncture in a woman with papilloedema and focal signs risks coning and should follow imaging; serum magnesium is only for suspected toxicity and does not identify the cause.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "obstetrics-eclampsia-management-t1",
      paper: "III",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question:
        "Define eclampsia. Describe the management of a primigravida at 34 weeks brought to a CHC with eclamptic fits, including the regimens of magnesium sulphate and the signs of its toxicity.",
      openingLines: [
        "Eclampsia is the occurrence of generalised tonic-clonic seizures, not explained by another cause, in a woman with pre-eclampsia after 20 weeks, during labour or up to 6 weeks postpartum.",
        "It is a leading cause of maternal death in India; management rests on airway care, magnesium sulphate, control of severe hypertension and delivery once the mother is stable.",
      ],
      answer: [
        {
          heading: "Immediate care (ABC)",
          points: [
            "Call for help; left lateral position; clear airway, suction, oxygen 4-6 L/min.",
            "Protect from injury; nothing in the mouth during the fit.",
            "IV line (18G), blood for Hb, platelets, LFT, creatinine, clotting test; Foley catheter; intake-output chart.",
          ],
        },
        {
          heading: "Magnesium sulphate",
          points: [
            "Pritchard: 4 g of 20% IV over 5-10 min + 10 g of 50% deep IM (5 g each buttock); then 5 g IM 4-hourly alternate buttocks.",
            "Zuspan: 4 g IV over 10-20 min, then 1 g/h infusion.",
            "Continue 24 h after delivery or last fit, whichever is later; recurrent fit: 2 g IV over 5 min.",
          ],
        },
        {
          heading: "Monitoring and toxicity",
          points: [
            "Before each dose: patellar reflex present, RR 16/min or more, urine 30 mL/h or more.",
            "Therapeutic level 4-7 mEq/L; reflexes lost at 10, respiratory depression at 12-15, cardiac arrest over 25 mEq/L.",
            "Antidote: calcium gluconate 10% 10 mL IV over 10 min; ventilate if needed.",
          ],
        },
        {
          heading: "Control of hypertension",
          points: [
            "Treat 160/110 or more within 30-60 min; target 140-150/90-100.",
            "Labetalol 20-40-80 mg IV every 10 min, or nifedipine 10-20 mg oral every 20 min, or hydralazine 5-10 mg IV.",
            "Fluid restriction to about 80 mL/h.",
          ],
        },
        {
          heading: "Referral from a CHC",
          points: [
            "If no 24-hour OT, blood bank or HDU: refer to FRU/medical college after loading dose and BP control.",
            "Escort, 108 ambulance, left lateral, oxygen, magnesium and calcium gluconate in the kit, referral slip.",
          ],
        },
        {
          heading: "Obstetric management",
          points: [
            "Deliver within 6-12 h of stabilisation; induction if cervix favourable, caesarean for obstetric indications.",
            "Betamethasone if under 34 weeks without delaying delivery; regional anaesthesia if platelets 75,000 or more.",
            "Oxytocin for third stage; avoid methylergometrine.",
          ],
        },
        {
          heading: "Postpartum care and prevention",
          points: [
            "HDU monitoring, magnesium for 24 h, BP 4 times daily, labs at 48-72 h, review at 6-8 weeks.",
            "Next pregnancy: aspirin 150 mg from 12 weeks, calcium 1 g/day; long-term cardiovascular screening.",
          ],
        },
      ],
      mustDraw: [
        "Flow chart: fit, ABC, MgSO4 loading, BP control, investigations, refer or deliver",
        "Table of magnesium levels and toxicity signs",
      ],
      markSplit: [
        { part: "Definition and immediate care", marks: 2 },
        { part: "Magnesium regimens and monitoring", marks: 3 },
        { part: "Antihypertensives", marks: 1.5 },
        { part: "Referral and delivery", marks: 2.5 },
        { part: "Postpartum and prevention", marks: 1 },
      ],
      keywords: ["eclampsia", "Pritchard", "Zuspan", "calcium gluconate", "labetalol", "delivery", "referral"],
    },
    {
      id: "obstetrics-eclampsia-management-t2",
      paper: "III",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "core",
      question: "Write a short note on magnesium sulphate toxicity and its management.",
      openingLines: [
        "Magnesium sulphate is cleared only by the kidneys, so toxicity arises with overdose or oliguria; its effects follow the serum level in a predictable order.",
        "The therapeutic range is 4-7 mEq/L; reflexes are lost at about 10 mEq/L, respiration is depressed at 12-15 mEq/L and the heart stops above 25 mEq/L.",
      ],
      answer: [
        {
          heading: "Causes",
          points: [
            "Oliguria or renal impairment, dosing error (undiluted IV bolus), prolonged infusion without monitoring.",
          ],
        },
        {
          heading: "Clinical features",
          points: [
            "Early: flushing, warmth, nausea, slurred speech, drowsiness, loss of patellar reflex.",
            "Late: respiratory depression, hypotension, bradycardia, heart block, cardiac arrest.",
          ],
        },
        {
          heading: "Monitoring",
          points: [
            "Before each dose: knee jerk, RR 16 or more, urine 30 mL/h or more (100 mL in 4 h).",
            "Serum magnesium if oliguric or creatinine raised.",
          ],
        },
        {
          heading: "Management",
          points: [
            "Absent reflex: withhold dose until reflexes return.",
            "Respiratory depression: stop magnesium, calcium gluconate 10% 10 mL IV over 10 min, oxygen, bag-mask ventilation, intubate if needed.",
            "Oliguria: withhold maintenance, check level, review fluids.",
          ],
        },
      ],
      mustDraw: ["Ladder of serum magnesium levels against clinical effects"],
      markSplit: [
        { part: "Causes and levels", marks: 1.5 },
        { part: "Features", marks: 1 },
        { part: "Monitoring", marks: 1 },
        { part: "Treatment", marks: 1.5 },
      ],
      keywords: ["magnesium toxicity", "patellar reflex", "respiratory depression", "calcium gluconate"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 - chapter on medical disorders during pregnancy",
    "Williams Obstetrics, 26th edition, 2022 - Hypertensive Disorders",
    "Magee LA et al. The 2021 ISSHP classification, diagnosis and management recommendations for international practice. Pregnancy Hypertension, 2022",
    "ACOG Practice Bulletin No. 222: Gestational Hypertension and Preeclampsia, 2020 (reaffirmed); ACOG Committee Opinion 767 on acute-onset severe hypertension, 2019",
    "NICE NG133: Hypertension in pregnancy - diagnosis and management, 2019, updated 2023",
    "WHO recommendations for prevention and treatment of pre-eclampsia and eclampsia, 2011; WHO antenatal corticosteroid recommendations, 2022",
    "MoHFW, Government of India: Guidelines for Antenatal Care and Skilled Attendance at Birth by ANMs/LHVs/SNs, 2010; National Guidelines for Calcium Supplementation, 2014; LaQshya, 2017",
    "FIGO initiative on pre-eclampsia, 2019; FOGSI Good Clinical Practice Recommendations on Hypertensive Disorders in Pregnancy, 2019",
  ],
});

export default topics;
