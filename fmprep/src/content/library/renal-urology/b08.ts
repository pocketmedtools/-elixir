import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "renal-urology-dialysis-primary-care",
  title: "Dialysis Patients in Primary Care",
  oneLiner:
    "**Dialysis** is kidney replacement therapy for **kidney failure (CKD G5D)** - **haemodialysis (HD)**, usually 3 sessions of 4 hours a week through an **arteriovenous fistula**, or **peritoneal dialysis (PD)**, usually 4 exchanges a day of CAPD - and the family physician's job is to **protect the access and residual function**, **dose every drug for a GFR under 15**, vaccinate, spot **missed-dialysis emergencies (hyperkalaemia, pulmonary oedema)** and **PD peritonitis** early, and link the patient to free HD and PD under the **Pradhan Mantri National Dialysis Programme (PMNDP)**.",
  frequency: "common",
  keywords: [
    "haemodialysis",
    "hemodialysis",
    "HD",
    "peritoneal dialysis",
    "CAPD",
    "APD",
    "ESKD",
    "kidney failure",
    "CKD G5D",
    "arteriovenous fistula",
    "AVF",
    "AV graft",
    "tunnelled dialysis catheter",
    "PD peritonitis",
    "Kt/V",
    "dry weight",
    "PMNDP",
    "Pradhan Mantri National Dialysis Programme",
    "haemodiafiltration",
    "icodextrin",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Kidney failure** is CKD **G5 (eGFR under 15 mL/min/1.73 m2)** or the need for kidney replacement therapy; a patient on dialysis is staged **G5D** and one with a transplant **G1T-G5T**. [KDIGO 2024]",
        "**Kidney replacement therapy (KRT)** means haemodialysis, peritoneal dialysis or transplantation; **conservative kidney management** (no dialysis, full supportive care) is a legitimate fourth choice for the frail elderly. [KDIGO 2024]",
        "Worldwide about **4 million people** are on KRT, of whom roughly **two-thirds are on HD**; many more die without access to it, mostly in low- and middle-income countries. [ISN Global Kidney Health Atlas 2023]",
        "In India the incidence of kidney failure is estimated at about **150-230 per million population per year**, with **diabetic kidney disease** the leading cause, followed by hypertension, chronic glomerulonephritis and CKD of unknown aetiology. [Indian CKD Registry; ISN 2023]",
        "Only a minority of Indians who need KRT start it, and a large share of those who start **stop within the first year** for cost reasons - which is why free dialysis under a national programme matters. [Harrison 22e; MoHFW PMNDP]",
        "The **Pradhan Mantri National Dialysis Programme (PMNDP)**, announced in the **2016 Union Budget** under NHM, provides **free HD to BPL patients** at district hospitals (often in PPP mode); **PD was added in 2019**, and the programme now runs in more than **700 districts**. [MoHFW PMNDP guidelines]",
        "Dialysis packages are also covered under **Ayushman Bharat PM-JAY** at empanelled hospitals; the family physician should check eligibility at the first contact. [NHA PM-JAY HBP]",
        "**Cardiovascular disease causes about half of deaths** on dialysis; overall 5-year survival on dialysis is only about **40-50%**, worse than many cancers. [Harrison 22e]",
      ],
    },
    {
      heading: "Indications and timing - when to start dialysis",
      points: [
        "Dialysis is started for **symptoms or complications of kidney failure**, not for a number: the usual eGFR at start is **5-10 mL/min/1.73 m2**. [KDIGO 2024]",
        "Classic **AEIOU** indications: refractory **Acidosis**, **Electrolytes** (refractory hyperkalaemia), **Intoxication** (dialysable toxins), **Overload** unresponsive to diuretics, and **Uraemia** (pericarditis, encephalopathy, bleeding, intractable vomiting). [Harrison 22e]",
        "Other indications are **progressive malnutrition** or weight loss, refractory **pruritus** and cognitive decline attributable to uraemia. [KDIGO 2024]",
        "The **IDEAL trial (2010)** showed that a planned **early start (eGFR 10-14)** gave no survival benefit over a later start (eGFR 5-7) - so do not rush an asymptomatic patient onto dialysis. [IDEAL, NEJM 2010]",
        "Planning should begin when the **KFRE 2-year risk exceeds 40%** or eGFR falls below about **20-30**: education on HD, PD, transplant and conservative care, **vein preservation**, AV fistula creation and hepatitis B vaccination. [KDIGO 2024]",
        "An **AV fistula should be made about 6 months before** the expected start, because it needs **6-8 weeks to mature** and may fail to mature. [KDOQI Vascular Access 2019]",
        "**Pre-emptive living-donor transplant** (before dialysis) gives the best survival of all options and should be raised early with any suitable patient. [KDIGO 2024]",
      ],
    },
    {
      heading: "Pathophysiology - how dialysis works and what it does not replace",
      points: [
        "**HD** removes solutes by **diffusion** across a semipermeable membrane down a concentration gradient (blood and dialysate flow counter-current), and water by **ultrafiltration** driven by a transmembrane pressure. [Harrison 22e]",
        "**Haemodiafiltration (HDF)** adds **convection** (large-volume ultrafiltration replaced by sterile fluid), clearing more **middle molecules** such as beta-2 microglobulin. [CONVINCE, NEJM 2023]",
        "**PD** uses the **peritoneal membrane** as the dialyser: solutes move by diffusion into dialysate, and water by **osmosis** driven by **dextrose (1.5%, 2.5%, 4.25%)** or the colloid **icodextrin** for the long dwell. [ISPD 2020]",
        "Dialysis replaces only about **10-15% of normal kidney clearance** and none of the endocrine functions, so patients still need **erythropoietin, active vitamin D, phosphate binders and bicarbonate**. [Harrison 22e]",
        "**Residual kidney function** contributes much of the clearance in the first years, keeps fluid gains low and improves survival - NSAIDs, contrast and aminoglycosides can destroy it. [ISPD 2020]",
        "HD is intermittent, so potassium, fluid and urea **accumulate between sessions**; the longest gap (**the weekend, about 68-72 h**) carries the highest rates of sudden death and admission. [Harrison 22e]",
        "**Uraemic toxins** (urea, guanidines, indoxyl sulfate, beta-2 microglobulin) cause platelet dysfunction, pruritus, neuropathy, pericarditis and accelerated vascular calcification. [Harrison 22e]",
      ],
    },
    {
      heading: "Classification - modalities and vascular access",
      points: [
        "**In-centre HD**: usually **3 sessions of 4 hours a week**; many Indian patients receive **twice-weekly HD** for cost reasons, which is acceptable only with good residual function. [KDOQI HD Adequacy 2015]",
        "**HD adequacy** is measured as **single-pool Kt/V at least 1.2 (target 1.4)** per session thrice weekly, or a **urea reduction ratio (URR) of at least 65%**. [KDOQI HD Adequacy 2015]",
        "**CAPD** is manual, usually **4 exchanges of 2 L a day**; **APD** uses a cycler overnight; the ISPD now favours **goal-directed, person-centred PD** over rigid targets, with weekly Kt/V urea about **1.7** as a guide. [ISPD 2020]",
        "**Arteriovenous fistula (AVF)** - radiocephalic (Brescia-Cimino) at the wrist or brachiocephalic at the elbow - has the lowest infection and thrombosis rates and the longest patency. [KDOQI Vascular Access 2019]",
        "**AV graft (AVG)** - a PTFE tube between artery and vein - can be needled in **2-3 weeks** but thromboses and gets infected more often than a fistula. [KDOQI Vascular Access 2019]",
        "**Central venous catheters** - non-tunnelled for days, **tunnelled cuffed (permcath)** for weeks to months - carry the highest risk of **bloodstream infection and central venous stenosis**. [KDOQI Vascular Access 2019]",
        "The **rule of 6s** for a mature fistula: blood flow over **600 mL/min**, diameter over **6 mm**, depth under **6 mm**, assessed at about **6 weeks**. [KDOQI Vascular Access 2019]",
      ],
    },
    {
      heading: "Clinical features - history in a dialysis patient",
      points: [
        "Ask the **dialysis schedule, centre and last session**; a **missed or shortened session** is the single most useful fact in an unwell HD patient. [Harrison 22e]",
        "Record the **dry weight** (post-dialysis weight without overload or hypotension) and **interdialytic weight gain**; gains over **2-2.5 kg or 4% of body weight** signal fluid or salt non-adherence. [KDOQI HD Adequacy 2015]",
        "Ask about **residual urine output** - it sets the daily fluid allowance (**500 mL plus the previous day's urine output**). [KDOQI Nutrition 2020]",
        "**Breathlessness, orthopnoea and weight gain** suggest fluid overload; **weakness, palpitations or paraesthesia** suggest hyperkalaemia. [Harrison 22e]",
        "In PD ask about **cloudy effluent, abdominal pain, fever and poor drainage**; cloudy fluid is peritonitis until proved otherwise. [ISPD 2022]",
        "Common chronic complaints are **pruritus, restless legs, fatigue, insomnia, cramps, sexual dysfunction and depression** (in up to a third). [Harrison 22e]",
        "**Intradialytic hypotension** (cramps, dizziness, vomiting on dialysis) affects 10-20% of sessions and points to an over-ambitious dry weight or large fluid gains. [KDOQI HD Adequacy 2015]",
      ],
    },
    {
      heading: "Examination - the access and the volume status",
      points: [
        "**Look, feel, listen** at the fistula: a soft, continuous **thrill** and a **continuous low-pitched bruit** mean a healthy access; a **pulsatile, water-hammer feel** suggests outflow stenosis. [KDOQI Vascular Access 2019]",
        "**Loss of thrill and bruit** means fistula **thrombosis** - an emergency, because declotting succeeds best within **24-48 hours**. [KDOQI Vascular Access 2019]",
        "The **arm elevation test**: a normal fistula collapses when the arm is raised; failure to collapse suggests outflow stenosis. [KDOQI Vascular Access 2019]",
        "A cold, pale, painful hand on the fistula side is **access-induced ischaemia (steal syndrome)**, commonest with brachial fistulas in diabetics. [KDOQI Vascular Access 2019]",
        "Check aneurysms over the needling sites: **shiny thin skin, ulceration or bleeding** over an aneurysm is a risk of fatal haemorrhage - refer the same day. [KDOQI Vascular Access 2019]",
        "Inspect the catheter **exit site** for erythema, pus or tunnel tenderness; in PD inspect the **PD catheter exit site and tunnel**. [ISPD 2023]",
        "Assess volume by **weight against dry weight, BP, JVP, basal crackles, pedal and sacral oedema**; arm swelling on the access side suggests **central vein stenosis**. [Harrison 22e]",
        "Listen for a **pericardial rub** (uraemic or dialysis-associated pericarditis) and look for asterixis in under-dialysed patients. [Harrison 22e]",
      ],
    },
    {
      heading: "Differential diagnosis - the unwell dialysis patient",
      points: [
        "**Breathless HD patient**: fluid overload from a missed session (weight gain, crackles) versus **acute coronary syndrome**, pneumonia or **pericardial effusion** (muffled heart, pulsus paradoxus). [Harrison 22e]",
        "**Weakness or bradycardia**: hyperkalaemia first; also beta-blocker or digoxin toxicity and hypermagnesaemia from antacids. [Harrison 22e]",
        "**Fever with a catheter**: **catheter-related bloodstream infection** until proved otherwise; also access infection, pneumonia, UTI in a residual-function kidney and tuberculosis (commoner in dialysis). [KDOQI Vascular Access 2019]",
        "**Abdominal pain on PD**: peritonitis (cloudy effluent) versus **surgical abdomen** - polymicrobial or faecal organisms suggest bowel perforation. [ISPD 2022]",
        "**Confusion**: uraemia from under-dialysis, **dialysis disequilibrium** (first sessions), hypoglycaemia, subdural haematoma (heparin, falls), drug accumulation (gabapentin, opioids, acyclovir). [Harrison 22e]",
        "**Chest pain during HD**: myocardial ischaemia from hypotension, air embolism, haemolysis or a dialyser reaction. [Harrison 22e]",
        "**Bone or joint pain and carpal tunnel**: CKD-MBD versus **dialysis-related (beta-2 microglobulin) amyloidosis** in long-term HD (see the Anaemia and Mineral Bone Disease in CKD topic). [Harrison 22e]",
      ],
    },
    {
      heading: "Investigations and monitoring targets",
      points: [
        "**Pre-dialysis bloods monthly**: haemoglobin, urea (for URR/Kt/V), creatinine, sodium, **potassium**, bicarbonate, calcium, phosphate, albumin. [KDOQI HD Adequacy 2015]",
        "**PTH and alkaline phosphatase 3-6 monthly**, ferritin and TSAT 3-monthly; target **Hb 10-11.5 g/dL** on ESA, **PTH about 2-9 times the upper limit**. [KDIGO CKD-MBD 2017]",
        "**Viral serology**: HBsAg, anti-HBs, anti-HCV and HIV at start; **anti-HCV and HBsAg (in non-immune) every 6 months** - HBsAg-positive patients dialyse on dedicated machines. [KDIGO Hepatitis C 2022]",
        "**ECG** for hyperkalaemia (peaked T, wide QRS, sine wave) - but many dialysis patients have **no ECG change even at K over 7**. [Harrison 22e]",
        "**PD effluent**: WBC **over 100/microlitre with over 50% neutrophils** after a dwell of at least 2 hours means peritonitis; send Gram stain and culture in **blood culture bottles**. [ISPD 2022]",
        "**Blood cultures** from the catheter and a peripheral vein (or the dialysis circuit) before antibiotics in a febrile catheter patient. [KDOQI Vascular Access 2019]",
        "**Echocardiography** at baseline and when symptoms change (LVH, effusion, valve calcification); **Doppler fistulogram** for a failing access. [Harrison 22e]",
        "**HbA1c is unreliable** in dialysis (ESA, transfusion, short red-cell life) - use glucose logs or CGM; **icodextrin falsely raises** glucose on GDH-PQQ meters. [KDIGO Diabetes in CKD 2022]",
      ],
    },
    {
      heading: "Management in OPD / primary care",
      points: [
        "**Protect the access arm**: no BP cuffs, cannulas, venepuncture or tight sleeves on the fistula arm; teach the patient to **feel the thrill daily**. [KDOQI Vascular Access 2019]",
        "**Diet**: salt **under 5 g/day**, fluid **500 mL plus urine output**, potassium-restricted (leach vegetables, avoid coconut water and star fruit), **protein 1.0-1.2 g/kg/day** (more than pre-dialysis), and phosphate-restricted. [KDOQI Nutrition 2020]",
        "**Drug dosing**: dose for **GFR under 10**, give drugs **after HD** on dialysis days, and avoid nephrotoxins that destroy residual function (see the Drug Dosing in Renal Impairment topic). [KDIGO 2024]",
        "**Avoid**: NSAIDs, **morphine and codeine** (active metabolites), **pethidine**, metformin, glibenclamide, **nitrofurantoin**, **Mg- or Al-containing antacids**, **phosphate enemas**, full-dose enoxaparin and star fruit. [BNF 2025; Harrison 22e]",
        "**Safer choices**: paracetamol up to **3 g/day**, **fentanyl, buprenorphine or low-dose hydromorphone** for severe pain; **linagliptin 5 mg** and insulin for diabetes; **gabapentin max 100-300 mg after each HD**. [BNF 2025; KDIGO Diabetes in CKD 2022]",
        "**Hepatitis B vaccine**: **40 micrograms IM at 0, 1, 2 and 6 months** (double dose), check **anti-HBs 1-2 months later**, and give a booster when it falls below **10 mIU/mL**. [CDC ACIP 2024]",
        "Also give **yearly influenza vaccine**, **pneumococcal conjugate vaccine** (PCV20 alone, or PCV15 then PPSV23), and recombinant **zoster** vaccine where available. [CDC ACIP 2024]",
        "**Renal vitamins**: water-soluble vitamins are lost in dialysate - give **B-complex with folic acid**, and avoid vitamin A and high-dose vitamin C (oxalate). [KDOQI Nutrition 2020]",
        "Control **BP and fluid primarily by dry-weight adjustment and salt restriction**; antihypertensives are given at night when they cause intradialytic hypotension. [KDIGO BP 2021]",
      ],
    },
    {
      heading: "Management in IPD / emergency",
      points: [
        "**Hyperkalaemia with ECG change**: calcium gluconate 10% **30 mL IV over 5-10 minutes** (repeat if ECG persists), **insulin 10 units with 25 g glucose IV**, salbutamol 10-20 mg nebulised, then **urgent dialysis** - the only definitive treatment. [UK Kidney Association 2023]",
        "In anuric patients **binders** (sodium zirconium cyclosilicate 10 g TDS, patiromer) bridge to dialysis; **bicarbonate is of little use** and adds sodium. [UK Kidney Association 2023]",
        "**Pulmonary oedema** after a missed session: sit up, **oxygen**, **IV or sublingual nitrate**, CPAP if needed; furosemide only if there is residual function; **urgent ultrafiltration** is the treatment. [Harrison 22e]",
        "**Catheter-related bloodstream infection**: blood cultures, empirical **vancomycin (loading 20-25 mg/kg after HD)** plus gram-negative cover (ceftazidime or gentamicin dosed after HD), then by culture; remove the catheter for S. aureus, Pseudomonas, fungi or persistent fever. [KDOQI Vascular Access 2019]",
        "**PD peritonitis**: start **intraperitoneal (IP) antibiotics** within hours, covering gram-positives (**vancomycin or cefazolin**) and gram-negatives (**ceftazidime or an aminoglycoside**); IP is preferred to IV. [ISPD 2022]",
        "Treat peritonitis for **at least 3 weeks** (2 weeks for coagulase-negative staphylococci, streptococci and culture-negative cases); remove the PD catheter for **refractory peritonitis (no clearing after 5 days)** and **fungal peritonitis** (immediately). [ISPD 2022]",
        "**Fistula thrombosis** (no thrill or bruit): same-day referral to the vascular surgeon or interventional radiologist for thrombectomy or angioplasty; do not massage it. [KDOQI Vascular Access 2019]",
        "**Bleeding from an access needle site**: firm direct pressure for 10-15 minutes, not a tourniquet; massive bleeding from a ruptured aneurysm needs a tourniquet above it and emergency surgery. [KDOQI Vascular Access 2019]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Diabetes**: insulin needs fall as the kidney stops clearing insulin; hypoglycaemia is common; PD dextrose adds **100-300 g glucose a day**, so insulin needs may rise on PD. [KDIGO Diabetes in CKD 2022]",
        "**Elderly and frail**: dialysis may not prolong life over **conservative kidney management** in those over 80 with heavy comorbidity; offer shared decisions and palliative care. [KDIGO 2024]",
        "**Pregnancy on dialysis**: rare but possible; outcomes improve with **intensified HD (over 36 hours a week)** and Hb, BP and nutrition optimised - refer to a high-risk unit. [KDIGO 2024]",
        "**Surgery and procedures**: tell the anaesthetist; dialyse the day before; avoid **suxamethonium** if K is high; protect the access arm in theatre. [Harrison 22e]",
        "**Contrast**: iodinated contrast is safe in anuric HD patients (no need for urgent post-contrast HD); in patients with residual function or on PD, use the lowest dose. Gadolinium: use **group II agents**. [ACR Contrast Manual 2024]",
        "**Tuberculosis**: risk is **10-25 times** higher on dialysis; extrapulmonary TB is common; rifampicin and isoniazid need no change, give **ethambutol and pyrazinamide thrice weekly after HD**. [NTEP Guidelines 2022]",
        "**Resource-limited setting**: twice-weekly HD, reuse of dialysers and PD where travel is impossible are realities; PD under PMNDP suits remote patients with a home carer. [MoHFW PMNDP guidelines]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Cardiovascular**: LVH, heart failure, **sudden cardiac death** (around a quarter of deaths), vascular calcification and calcific valve disease. [Harrison 22e]",
        "**Access-related**: thrombosis, stenosis, infection, aneurysm, steal syndrome and **high-output heart failure** with large fistulas. [KDOQI Vascular Access 2019]",
        "**HD-related**: intradialytic hypotension, cramps, **dialysis disequilibrium syndrome** (headache, seizures after a large first urea fall), dialyser reactions, air embolism, haemolysis. [Harrison 22e]",
        "**PD-related**: peritonitis, exit-site and tunnel infection, hernias, leaks, hydrothorax, weight gain and loss of membrane function; rare **encapsulating peritoneal sclerosis**. [ISPD 2022]",
        "**Metabolic**: hyperkalaemia, CKD-MBD, **calciphylaxis** (painful necrotic skin), anaemia, malnutrition and dialysis amyloidosis. [Harrison 22e]",
        "**Infections and blood-borne viruses**: hepatitis B and C transmission in units, CRBSI and TB. [KDIGO Hepatitis C 2022]",
        "Median survival on dialysis in people over 75 is only about **2-3 years**; transplant roughly **doubles life expectancy** compared with staying on dialysis. [Harrison 22e]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "Share care with the nephrology unit: **monthly bloods** at the dialysis centre, and send a copy of every **new prescription** so drugs are dose-checked. [KDIGO 2024]",
        "**Refer the same day** for absent fistula thrill, bleeding aneurysm, cloudy PD fluid, fever with a catheter, K over 6.0, overload with hypoxia or chest pain. [KDOQI Vascular Access 2019; ISPD 2022]",
        "**Refer early** for transplant work-up in every suitable patient under about 65-70, and for **fistula creation** in those on a catheter. [KDIGO 2024]",
        "Review **depression (PHQ-9), cognition and frailty** at least yearly, and discuss **advance care planning**. [KDIGO 2024]",
        "Check **vaccination status and anti-HBs yearly**; repeat diabetic foot and eye checks as usual. [CDC ACIP 2024]",
        "Help the family with **PMNDP and PM-JAY enrolment**, transport and leave letters - drop-out from dialysis is often social, not medical. [MoHFW PMNDP guidelines]",
      ],
    },
    {
      heading: "Prevention, counselling and programme link",
      points: [
        "The best dialysis prevention is **upstream CKD care** - screening diabetics and hypertensives with **eGFR and ACR** under **NP-NCD** at Ayushman Arogya Mandirs, and the four kidney-protective pillars (see the CKD topic). [NP-NCD operational guidelines 2023]",
        "**Vein preservation** from CKD G3b onwards: use **dorsal hand veins** for blood tests, and avoid PICC lines and subclavian catheters, which cause central stenosis. [KDOQI Vascular Access 2019]",
        "Counsel on **fluid (ice chips, sour sweets for thirst), salt, potassium and phosphate**, and on taking **binders with meals**. [KDOQI Nutrition 2020]",
        "Teach PD patients **hand hygiene, mask and aseptic exchange technique**; retraining after every peritonitis episode reduces recurrence. [ISPD 2022]",
        "**PMNDP** offers free HD to BPL families at district hospitals and supports **home PD**; the **One Nation One Dialysis** approach lets patients take sessions at any PMNDP centre. [MoHFW PMNDP]",
        "**Organ donation** awareness and **NOTTO** registration support deceased-donor transplant; living-donor work-up should be offered early. [NOTTO]",
      ],
    },
    {
      heading: "Latest guideline updates (2019-2026)",
      points: [
        "**KDOQI Vascular Access 2019** replaced 'Fistula First' with an individual **ESKD Life-Plan** - 'the right access, in the right patient, at the right time, for the right reasons'. [KDOQI Vascular Access 2019]",
        "**ISPD 2022 peritonitis** recommendations: target an overall rate under **0.4 episodes per patient-year**, effluent cultures in blood-culture bottles, **IP antibiotics preferred**, and at least **3 weeks** of treatment for most organisms. [ISPD 2022]",
        "**ISPD 2023 catheter-related infection** update: daily exit-site care with topical **mupirocin or gentamicin**, and an exit-site score to grade infection. [ISPD 2023]",
        "**CONVINCE trial (NEJM 2023)**: high-dose **haemodiafiltration** reduced all-cause death by about **23%** compared with high-flux HD - HDF is now preferred where available. [CONVINCE, NEJM 2023]",
        "**KDIGO 2024 CKD** guideline recommends planning KRT by risk (**KFRE 2-year risk over 40%**) rather than eGFR alone, and lists **conservative kidney management** as a full option. [KDIGO 2024]",
        "**ISPD 2020** introduced **goal-directed, prescribed PD** focused on symptoms and quality of life rather than Kt/V alone. [ISPD 2020]",
        "**KDIGO Hepatitis C 2022**: all HCV-positive dialysis patients should get **DAA treatment**; isolation is not required, but strict infection control is. [KDIGO Hepatitis C 2022]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Classic question: **'Care of the AV fistula'** - write look, feel, listen, arm protection, daily thrill check and the emergency of a lost thrill. [KDOQI Vascular Access 2019]",
        "Classic viva: **'Indications for dialysis'** - AEIOU, and that eGFR alone (IDEAL trial) is not an indication. [Harrison 22e]",
        "Know the **PD peritonitis triad**: cloudy effluent, abdominal pain, and **effluent WBC over 100 with over 50% neutrophils**. [ISPD 2022]",
        "Common mistake: prescribing **morphine, NSAIDs or nitrofurantoin** to a dialysis patient, or taking blood from the fistula arm. [BNF 2025]",
        "Common mistake: missing hyperkalaemia because the **ECG is normal** - always measure the potassium. [UK Kidney Association 2023]",
        "Know **PMNDP**: 2016, NHM, free HD for BPL at district hospitals, PPP mode, PD added in 2019. [MoHFW PMNDP]",
        "Expect a 'compare HD and PD' table - access, schedule, diet freedom, infection type, suitability and cost. [Harrison 22e]",
      ],
    },
  ],
  tables: [
    {
      heading: "Haemodialysis versus peritoneal dialysis",
      columns: ["Feature", "Haemodialysis", "Peritoneal dialysis"],
      rows: [
        ["Membrane", "Synthetic dialyser", "Patient's own peritoneum"],
        ["Access", "AV fistula, AV graft or tunnelled catheter", "Tenckhoff catheter in the abdomen"],
        ["Schedule", "3 x 4 h a week in a centre (often 2 x in India)", "CAPD 4 exchanges of 2 L daily, or APD overnight at home"],
        ["Haemodynamics", "Intermittent; intradialytic hypotension", "Continuous, gentle; good for heart failure"],
        ["Residual function", "Declines faster", "Better preserved"],
        ["Diet", "Strict fluid, K and phosphate limits", "More liberal K and fluid; protein loss in dialysate"],
        ["Main infection", "Catheter bloodstream infection", "Peritonitis and exit-site infection"],
        ["Best for", "No home support, abdominal surgery, large body size", "Remote patients, children, preserved residual function, wish for independence"],
        ["Contraindications", "No access possible, severe heart failure (relative)", "Hernias not repaired, adhesions, stoma, poor hygiene or vision without a carer"],
      ],
    },
    {
      heading: "Drug use in dialysis patients",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Paracetamol", "500 mg-1 g oral 6-8 hourly, max 3 g/day", "As needed", "Safest analgesic; avoid effervescent tablets (sodium)"],
        ["Fentanyl / buprenorphine", "Fentanyl 12 microgram/h patch or buprenorphine 5 microgram/h patch", "Titrate slowly", "Preferred opioids; avoid morphine, codeine, tramadol at full dose, pethidine"],
        ["Gabapentin", "100 mg after each HD (max 300 mg)", "Titrate to effect for pruritus or neuropathy", "Accumulates: drowsiness, falls, encephalopathy"],
        ["Linagliptin", "5 mg oral once daily", "No renal adjustment", "Pancreatitis rare; metformin contraindicated below eGFR 30"],
        ["Insulin", "Reduce basal dose by about 25-50% from pre-dialysis need", "Titrate to glucose logs or CGM", "Hypoglycaemia, especially on non-dialysis days"],
        ["Vancomycin (CRBSI)", "Load 20-25 mg/kg IV after HD, then 500-1000 mg after each session", "By pre-HD trough levels, 2-6 weeks", "Ototoxicity; IP 15-30 mg/kg every 5-7 days in PD peritonitis"],
        ["Hepatitis B vaccine", "40 microgram IM (double dose) at 0, 1, 2, 6 months", "Check anti-HBs at 1-2 months; booster if under 10 mIU/mL", "Lower response than in healthy adults"],
        ["Sodium zirconium cyclosilicate", "10 g oral TDS for 48 h, then 5 g OD on non-dialysis days", "Bridge or maintenance", "Oedema (sodium load), hypokalaemia"],
      ],
    },
    {
      heading: "Monitoring targets on maintenance dialysis",
      columns: ["Parameter", "Target", "How often", "Source"],
      rows: [
        ["spKt/V (thrice-weekly HD)", "At least 1.2; target 1.4", "Monthly", "KDOQI 2015"],
        ["Urea reduction ratio", "At least 65% (target 70%)", "Monthly", "KDOQI 2015"],
        ["Interdialytic weight gain", "Under 2-2.5 kg or 4% of dry weight", "Every session", "KDOQI 2015"],
        ["Haemoglobin on ESA", "10-11.5 g/dL; do not aim above 13", "Monthly", "KDIGO Anaemia"],
        ["Pre-dialysis potassium", "4.0-5.5 mmol/L", "Monthly", "UK Kidney Association 2023"],
        ["Phosphate", "Towards normal range", "Monthly", "KDIGO CKD-MBD 2017"],
        ["PTH", "About 2-9 times the upper limit of normal", "3-6 monthly", "KDIGO CKD-MBD 2017"],
        ["PD peritonitis rate", "Under 0.4 episodes per patient-year", "Unit audit", "ISPD 2022"],
      ],
    },
    {
      heading: "The unwell dialysis patient - differential",
      columns: ["Presentation", "Likely cause", "Discriminating clue", "First action"],
      rows: [
        ["Breathless after missed session", "Fluid overload", "Weight well above dry weight, crackles", "Sit up, O2, nitrate, urgent ultrafiltration"],
        ["Weakness, slow pulse", "Hyperkalaemia", "K over 6.0; ECG may be normal", "Calcium gluconate, insulin-glucose, dialysis"],
        ["Fever, rigors on HD with catheter", "Catheter bloodstream infection", "Rigors starting with the session", "Cultures, vancomycin plus gram-negative cover"],
        ["Cloudy PD fluid, abdominal pain", "PD peritonitis", "Effluent WBC over 100, over 50% neutrophils", "IP vancomycin or cefazolin plus ceftazidime"],
        ["Chest pain, muffled heart sounds", "Pericardial effusion or tamponade", "Pulsus paradoxus, low-voltage ECG", "Echo; intensify dialysis; drain if tamponade"],
        ["Cold painful hand on fistula side", "Steal syndrome", "Symptoms worse on dialysis", "Vascular surgery referral"],
        ["Headache, seizure in first sessions", "Dialysis disequilibrium", "Large urea fall, new patient", "Stop session; short, slow sessions next"],
      ],
    },
    {
      heading: "Vascular access types",
      columns: ["Access", "Time to use", "Advantages", "Problems"],
      rows: [
        ["Radiocephalic AVF (wrist)", "6-8 weeks (up to 3-4 months)", "Best patency, fewest infections, preserves upper arm", "Fails to mature in 20-40%; poor in elderly diabetics"],
        ["Brachiocephalic AVF (elbow)", "6-8 weeks", "Higher flow, matures better", "Steal syndrome, high-output failure"],
        ["AV graft (PTFE)", "2-3 weeks (early-cannulation grafts in 24-72 h)", "Usable when veins are poor", "Stenosis at the venous anastomosis, thrombosis, infection"],
        ["Tunnelled cuffed catheter", "Immediately", "No needles; bridge to AVF", "Bloodstream infection, central vein stenosis, poor flow"],
        ["Non-tunnelled catheter", "Immediately", "Emergency dialysis", "Highest infection risk; use under 1-2 weeks"],
      ],
    },
  ],
  redFlags: [
    "**Loss of thrill and bruit** over the fistula - thrombosis; same-day vascular referral.",
    "**Bleeding or ulcerated, shiny skin** over a fistula aneurysm - risk of fatal haemorrhage.",
    "**Potassium over 6.0 mmol/L** or ECG changes, or any missed session with weakness.",
    "**Breathlessness with hypoxia** or weight far above dry weight - pulmonary oedema needing urgent ultrafiltration.",
    "**Cloudy PD effluent** with or without abdominal pain - peritonitis until proved otherwise.",
    "**Fever or rigors** in a patient with a dialysis catheter - bloodstream infection.",
    "**Chest pain, hypotension or muffled heart sounds** - ACS or pericardial tamponade.",
    "**Confusion, seizures or a new focal deficit** - uraemia, disequilibrium, hypoglycaemia or subdural haematoma.",
  ],
  pearls: [
    "**Never take blood or BP from the fistula arm** - and teach the patient to feel the thrill every morning.",
    "**AEIOU** indications for dialysis; the **IDEAL trial** showed no benefit of starting early on eGFR alone.",
    "**Rule of 6s** for a mature fistula: flow over 600 mL/min, diameter over 6 mm, depth under 6 mm, at 6 weeks.",
    "**Cloudy bag = peritonitis**: effluent WBC over 100 with over 50% neutrophils; give IP antibiotics.",
    "**Fluid allowance = 500 mL + yesterday's urine output**; weight gain over 2 kg between sessions is too much.",
    "**HbA1c lies in dialysis**; icodextrin falsely raises glucose on GDH-PQQ meters.",
    "**Avoid morphine, NSAIDs, nitrofurantoin, metformin and Mg antacids**; prefer paracetamol and fentanyl or buprenorphine.",
    "**Hepatitis B vaccine is double dose (40 microgram) at 0, 1, 2, 6 months**, with an anti-HBs check.",
    "**PMNDP 2016**: free HD for BPL at district hospitals; PD added 2019.",
    "The **weekend gap** (68-72 h) is when sudden death and hyperkalaemia peak in HD patients.",
  ],
  mcqs: [
    {
      id: "renal-urology-dialysis-primary-care-q1",
      stem:
        "A 58-year-old man on thrice-weekly haemodialysis through a left radiocephalic fistula comes to the OPD saying his 'buzz' disappeared this morning. The fistula is soft and no thrill or bruit is present. What is the most appropriate action?",
      options: [
        "Same-day referral for thrombectomy or angioplasty",
        "Start oral aspirin and review in one week",
        "Massage the fistula and apply a warm compress",
        "Arrange a routine Doppler study at the next clinic visit",
      ],
      answer: 0,
      explanation:
        "Loss of thrill and bruit means the fistula has thrombosed; declotting by surgical thrombectomy or endovascular angioplasty succeeds best within 24-48 hours, so the referral is same day. Aspirin does not dissolve an established clot, massage can dislodge clot and does not restore flow, and a routine Doppler delays treatment until the fistula is lost.",
      difficulty: "easy",
    },
    {
      id: "renal-urology-dialysis-primary-care-q2",
      stem:
        "A woman on CAPD notices her drained bags are cloudy and has mild abdominal pain. Effluent cell count after a 4-hour dwell is 450 WBC/microlitre with 80% neutrophils. Which is the recommended initial treatment?",
      options: [
        "Oral ciprofloxacin for 7 days",
        "Immediate removal of the PD catheter",
        "Intraperitoneal vancomycin or cefazolin plus ceftazidime or an aminoglycoside",
        "Switch to haemodialysis and stop antibiotics until culture results",
      ],
      answer: 2,
      explanation:
        "This is PD peritonitis (WBC over 100 with over 50% neutrophils). ISPD 2022 recommends empirical intraperitoneal antibiotics covering gram-positives (vancomycin or a first-generation cephalosporin) and gram-negatives (ceftazidime or an aminoglycoside), started without waiting for cultures. Oral ciprofloxacin alone is inadequate, catheter removal is for refractory or fungal peritonitis, and withholding antibiotics risks sepsis and membrane loss.",
      difficulty: "moderate",
    },
    {
      id: "renal-urology-dialysis-primary-care-q3",
      stem:
        "Which statement about the timing of dialysis initiation is correct according to current evidence?",
      options: [
        "Dialysis should begin once eGFR falls below 15 mL/min/1.73 m2 even without symptoms",
        "Starting dialysis at eGFR 10-14 improves survival compared with eGFR 5-7",
        "Serum creatinine above 8 mg/dL is an absolute indication",
        "Dialysis is started for symptoms or complications such as refractory overload, hyperkalaemia, acidosis or uraemic pericarditis",
      ],
      answer: 3,
      explanation:
        "The IDEAL trial showed no survival benefit of a planned early start (eGFR 10-14) over a later start (eGFR 5-7), so KDIGO advises starting for symptoms or complications - the AEIOU indications - usually at eGFR 5-10. An eGFR of 15 defines kidney failure, not the need for dialysis, and no creatinine value is an absolute indication on its own.",
      difficulty: "moderate",
    },
    {
      id: "renal-urology-dialysis-primary-care-q4",
      stem:
        "A 64-year-old diabetic on maintenance haemodialysis has severe pain from a vertebral collapse. Which analgesic plan is the most appropriate?",
      options: [
        "Oral morphine 10 mg four-hourly",
        "Paracetamol with a low-dose transdermal buprenorphine or fentanyl patch",
        "Diclofenac 50 mg three times a day",
        "Codeine phosphate 60 mg four-hourly",
      ],
      answer: 1,
      explanation:
        "Paracetamol is safe, and fentanyl and buprenorphine have no clinically important active renal metabolites, so they are preferred opioids in dialysis. Morphine and codeine accumulate as morphine-6- and -3-glucuronides, causing sedation, myoclonus and respiratory depression, and NSAIDs such as diclofenac destroy residual kidney function and raise bleeding and potassium risk.",
      difficulty: "easy",
    },
    {
      id: "renal-urology-dialysis-primary-care-q5",
      stem:
        "A dialysis patient's anti-HBs titre is 4 mIU/mL one year after completing hepatitis B vaccination. Regarding hepatitis B vaccination in dialysis patients, which is correct?",
      options: [
        "A single standard 20 microgram dose gives lifelong protection",
        "Vaccination is contraindicated once dialysis has started",
        "The schedule is 40 microgram at 0, 1, 2 and 6 months, with a booster when anti-HBs falls below 10 mIU/mL",
        "Anti-HBs need not be checked because response is always adequate",
      ],
      answer: 2,
      explanation:
        "Dialysis patients respond poorly to hepatitis B vaccine, so a double dose (40 microgram) at 0, 1, 2 and 6 months is used, anti-HBs is checked 1-2 months after the series and yearly, and a booster is given when it falls below 10 mIU/mL, as here. A single standard dose is inadequate, vaccination is recommended rather than contraindicated, and response is far from universal.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "renal-urology-dialysis-primary-care-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "Discuss the role of the family physician in the care of a patient on maintenance haemodialysis. Add a note on the Pradhan Mantri National Dialysis Programme.",
      openingLines: [
        "A patient on maintenance haemodialysis has kidney failure (CKD G5D) and usually receives three 4-hour sessions a week through an AV fistula; dialysis replaces only 10-15% of kidney clearance and none of its endocrine function.",
        "The family physician shares care with the nephrology unit - protecting the access and residual function, dosing drugs safely, vaccinating, managing comorbidities, catching emergencies early and linking the family to PMNDP and PM-JAY.",
      ],
      answer: [
        {
          heading: "Access care",
          points: [
            "Look, feel, listen at every visit; daily self-check of thrill; no BP, cannula or venepuncture on the fistula arm.",
            "Loss of thrill = thrombosis, same-day referral; bleeding aneurysm, steal syndrome and catheter exit-site infection recognised early.",
          ],
        },
        {
          heading: "Fluid, diet and BP",
          points: [
            "Fluid 500 mL plus urine output; interdialytic gain under 2-2.5 kg; salt under 5 g; K and phosphate restriction; protein 1.0-1.2 g/kg/day.",
            "BP controlled mainly by dry weight; renal vitamins (B-complex, folic acid).",
          ],
        },
        {
          heading: "Safe prescribing",
          points: [
            "Dose for GFR under 10, give after HD; avoid NSAIDs, morphine, codeine, nitrofurantoin, metformin, Mg/Al antacids, phosphate enemas.",
            "Preferred: paracetamol, fentanyl or buprenorphine, linagliptin, reduced insulin, low-dose gabapentin.",
          ],
        },
        {
          heading: "Prevention and vaccines",
          points: [
            "Hepatitis B 40 microgram at 0, 1, 2, 6 months with anti-HBs check; influenza yearly; pneumococcal; zoster.",
            "Six-monthly HBsAg and anti-HCV; TB screening.",
          ],
        },
        {
          heading: "Recognising emergencies",
          points: [
            "Missed session: hyperkalaemia (ECG may be normal) and pulmonary oedema - calcium gluconate, insulin-glucose, nitrate, urgent dialysis.",
            "Fever with catheter: blood cultures, vancomycin plus gram-negative cover.",
          ],
        },
        {
          heading: "Comorbidity, psychosocial and end-of-life care",
          points: [
            "Cardiovascular risk, diabetes (HbA1c unreliable), anaemia and CKD-MBD with the nephrologist.",
            "Depression screening, transplant referral, advance care planning and conservative care for the frail.",
          ],
        },
        {
          heading: "Pradhan Mantri National Dialysis Programme",
          points: [
            "Announced in the 2016 Union Budget under NHM; free HD for BPL patients at district hospitals, mostly PPP mode.",
            "PD component added in 2019; portability across centres; complemented by PM-JAY dialysis packages.",
          ],
        },
      ],
      mustDraw: [
        "Diagram of a radiocephalic AV fistula with the look-feel-listen checklist",
        "Table comparing haemodialysis and peritoneal dialysis",
      ],
      markSplit: [
        { part: "Access care", marks: 2 },
        { part: "Fluid, diet, drugs and vaccines", marks: 3 },
        { part: "Emergencies", marks: 2 },
        { part: "Psychosocial and end-of-life care", marks: 1 },
        { part: "PMNDP", marks: 2 },
      ],
      keywords: ["AV fistula", "dry weight", "hyperkalaemia", "hepatitis B vaccine", "PMNDP", "PM-JAY", "drug dosing"],
    },
    {
      id: "renal-urology-dialysis-primary-care-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on peritonitis in a patient on continuous ambulatory peritoneal dialysis.",
      openingLines: [
        "PD peritonitis is infection of the peritoneal cavity in a PD patient, diagnosed by two of: abdominal pain or cloudy effluent, effluent WBC over 100/microlitre with over 50% neutrophils, and a positive effluent culture.",
        "It is the commonest reason for PD failure; ISPD 2022 targets a unit rate under 0.4 episodes per patient-year.",
      ],
      answer: [
        {
          heading: "Causes",
          points: [
            "Touch contamination (coagulase-negative staphylococci, S. aureus), exit-site or tunnel infection, bowel source (gram-negatives, polymicrobial), rarely fungal or tuberculous.",
          ],
        },
        {
          heading: "Diagnosis",
          points: [
            "Cloudy bag, pain, fever; effluent cell count after a dwell of 2 hours or more; Gram stain; culture in blood-culture bottles.",
          ],
        },
        {
          heading: "Treatment",
          points: [
            "Empirical IP vancomycin or cefazolin plus ceftazidime or aminoglycoside; adjust to culture.",
            "Duration 2 weeks (CoNS, streptococci, culture-negative) to 3 weeks (S. aureus, gram-negatives, enterococci); add heparin to bags if fibrin.",
          ],
        },
        {
          heading: "Catheter removal and prevention",
          points: [
            "Remove for refractory (no clearing at 5 days), relapsing, fungal or tunnel-associated peritonitis.",
            "Prevent with technique retraining, exit-site mupirocin or gentamicin, antifungal prophylaxis during antibiotics.",
          ],
        },
      ],
      mustDraw: ["Flow chart: cloudy bag to effluent count to IP antibiotics to day-5 review"],
      markSplit: [
        { part: "Definition and causes", marks: 1 },
        { part: "Diagnosis", marks: 1 },
        { part: "Treatment", marks: 2 },
        { part: "Catheter removal and prevention", marks: 1 },
      ],
      keywords: ["CAPD", "cloudy effluent", "intraperitoneal antibiotics", "ISPD 2022", "refractory peritonitis"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 - Dialysis in the Treatment of Kidney Failure",
    "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease",
    "KDOQI Clinical Practice Guideline for Vascular Access: 2019 Update",
    "KDOQI Clinical Practice Guideline for Hemodialysis Adequacy: 2015 Update",
    "ISPD Peritonitis Guideline Recommendations: 2022 Update on Prevention and Treatment",
    "ISPD Catheter-Related Infection Recommendations: 2023 Update",
    "Blankestijn PJ et al. Effect of Hemodiafiltration or Hemodialysis on Mortality in Kidney Failure (CONVINCE), NEJM 2023",
    "Ministry of Health and Family Welfare, Pradhan Mantri National Dialysis Programme Guidelines (HD 2016; PD 2019)",
  ],
});

export default topics;
