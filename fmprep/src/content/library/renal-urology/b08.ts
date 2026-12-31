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
        "**Access and transplant planning** should begin when the **KFRE 2-year risk exceeds 40%**. [KDIGO 2024]",
        "By eGFR alone, the usual trigger for access or pre-emptive transplant is **under 15-20**. Start earlier, from **G4 (under 30)**, with nephrology referral, education on HD, PD, transplant and conservative care, **vein preservation** and hepatitis B vaccination. [Standard teaching]",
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
        "**Hyperkalaemia with ECG change**: calcium gluconate 10% **30 mL IV over 10 minutes** (repeat if ECG persists), **insulin 10 units with 25 g glucose IV**, salbutamol 10-20 mg nebulised, then **urgent dialysis** - the only definitive treatment. [UK Kidney Association 2023]",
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

topics.push({
  id: "renal-urology-metabolic-acidosis",
  title: "Acid-Base Disorders: Approach",
  oneLiner:
    "An **acid-base disorder** is a primary change in **bicarbonate (metabolic)** or **PaCO2 (respiratory)** that shifts blood pH from **7.35-7.45**; it is read in six steps - **pH, primary disturbance, expected compensation (Winter's formula), anion gap corrected for albumin, delta ratio, and osmolar or urine anion gap** - which split **metabolic acidosis** into **high anion gap (GOLDMARK: ketones, lactate, toxins, uraemia)** and **normal anion gap (diarrhoea, RTA, saline)**, and **metabolic alkalosis** into **chloride-responsive (urine Cl under 20)** and **chloride-resistant** forms.",
  frequency: "common",
  keywords: [
    "ABG",
    "arterial blood gas",
    "VBG",
    "anion gap",
    "HAGMA",
    "NAGMA",
    "hyperchloraemic acidosis",
    "Winter's formula",
    "delta ratio",
    "osmolar gap",
    "urine anion gap",
    "renal tubular acidosis",
    "RTA",
    "lactic acidosis",
    "ketoacidosis",
    "methanol poisoning",
    "metabolic alkalosis",
    "Henderson-Hasselbalch",
    "sodium bicarbonate",
    "Stewart approach",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Acidaemia** is blood **pH under 7.35** and **alkalaemia pH over 7.45**; **acidosis** and **alkalosis** are the processes, which may coexist so that pH is normal. [Harrison 22e]",
        "Normal arterial values: **pH 7.35-7.45, PaCO2 35-45 mmHg, HCO3 22-26 mmol/L, anion gap about 8-12 mmol/L** (3-11 with modern ion-selective electrodes - use your laboratory's range). [Harrison 22e]",
        "A **metabolic** disorder starts with a change in **HCO3**; a **respiratory** disorder with a change in **PaCO2**; the other variable moves the same direction as **compensation**. [Harrison 22e]",
        "**Metabolic acidosis** is the commonest acid-base disorder in hospital: in ICU series up to **a third to a half** of patients have it, most often **lactic acidosis**, ketoacidosis, AKI and saline-induced hyperchloraemia. [Brenner and Rector 11e]",
        "In India the drivers are **diarrhoeal disease** (about **7.3%** of under-5 children had diarrhoea in the previous 2 weeks in **NFHS-5**), **diabetes** with DKA (prevalence **11.4%** in **ICMR-INDIAB 2023**), sepsis, CKD and poisonings. [NFHS-5 2019-21; ICMR-INDIAB 2023]",
        "Recurrent **methanol (hooch) outbreaks** and **aluminium phosphide** poisoning in north India cause some of the most severe high-anion-gap acidoses seen in district hospitals. [ICMR STW Poisoning]",
        "**Metabolic alkalosis** is the commonest disorder in surgical wards, from **vomiting, nasogastric suction and diuretics**. [Harrison 22e]",
      ],
    },
    {
      heading: "Aetiology - causes by category",
      points: [
        "**High anion gap metabolic acidosis (HAGMA) - GOLDMARK**: **G**lycols (ethylene, propylene), **O**xoproline (chronic paracetamol), **L**-lactate, **D**-lactate, **M**ethanol, **A**spirin, **R**enal failure, **K**etoacidosis (diabetic, alcoholic, starvation). [Harrison 22e]",
        "**Normal anion gap (hyperchloraemic) acidosis**: **diarrhoea** and fistulae, **renal tubular acidosis**, **large-volume 0.9% saline**, ureterosigmoidostomy or ileal conduit, **acetazolamide** and topiramate, early CKD and recovery from DKA. [Harrison 22e]",
        "**Lactic acidosis type A** comes from tissue hypoxia (shock, sepsis, severe anaemia, CO poisoning); **type B** without hypoxia - **metformin**, liver failure, thiamine deficiency, malignancy, linezolid, NRTIs, salbutamol and adrenaline. [Harrison 22e]",
        "**Euglycaemic DKA** (glucose under 250 mg/dL) occurs with **SGLT2 inhibitors**, pregnancy, starvation and alcohol - the anion gap is high but the sugar misleads. [ADA/EASD Hyperglycaemic Crises Consensus 2024]",
        "**Chloride-responsive metabolic alkalosis**: **vomiting, NG suction**, remote diuretic use, post-hypercapnia, villous adenoma and congenital chloride diarrhoea. [Harrison 22e]",
        "**Chloride-resistant metabolic alkalosis**: **primary hyperaldosteronism**, Cushing syndrome, liquorice, renal artery stenosis, **Bartter and Gitelman syndromes**, current diuretic use and **severe hypokalaemia**. [Harrison 22e]",
        "**Alkali load**: **milk-alkali syndrome** (calcium carbonate), massive transfusion (citrate) and bicarbonate infusion - alkalosis persists only if the kidney cannot excrete bicarbonate. [Harrison 22e]",
      ],
    },
    {
      heading: "Pathophysiology - why the numbers move",
      points: [
        "The **Henderson-Hasselbalch** equation: **pH = 6.1 + log [HCO3 / (0.03 x PaCO2)]**; the simpler Henderson form is **H+ (nmol/L) = 24 x PaCO2 / HCO3** (H+ 40 at pH 7.40). [Harrison 22e]",
        "The body makes about **1 mmol/kg/day of non-volatile acid**; the kidney excretes it as **ammonium (NH4+) and titratable acid** and reclaims all filtered bicarbonate (about **4300 mmol/day**), mostly in the **proximal tubule**. [Brenner and Rector 11e]",
        "**Anion gap = Na - (Cl + HCO3)**: it represents unmeasured anions, chiefly **albumin**; an added acid with its own anion (lactate, ketones, formate) raises it, while loss of bicarbonate with chloride retention leaves it normal. [Harrison 22e]",
        "Each **1 g/dL fall in albumin lowers the anion gap by about 2.5 mmol/L** - so hypoalbuminaemia hides a HAGMA unless the gap is corrected. [Harrison 22e]",
        "**Respiratory compensation** for metabolic acidosis starts in minutes and is complete in **12-24 hours** (Kussmaul breathing); **renal compensation** for respiratory disorders takes **3-5 days**. [Harrison 22e]",
        "Metabolic alkalosis needs a **generation** step (acid loss or alkali gain) and a **maintenance** step - **volume depletion, chloride depletion, hypokalaemia or aldosterone excess** stop the kidney excreting the extra bicarbonate. [Brenner and Rector 11e]",
        "In vomiting the kidney keeps sodium by swapping it for H+ and K+ in the collecting duct, causing **paradoxical aciduria** despite alkalaemia - corrected only by giving **saline and potassium chloride**. [Harrison 22e]",
        "The **Stewart (physicochemical) approach** explains pH by **strong ion difference (Na + K - Cl - lactate, about 40)**, PaCO2 and weak acids (albumin, phosphate): a rise in chloride lowers SID and causes **saline-induced acidosis**. [Brenner and Rector 11e]",
      ],
    },
    {
      heading: "Classification and expected compensation",
      points: [
        "**Metabolic acidosis**: expected **PaCO2 = 1.5 x HCO3 + 8 (plus or minus 2)** (**Winter's formula**); PaCO2 higher than expected means an added respiratory acidosis, lower means an added respiratory alkalosis. [Harrison 22e]",
        "A quick check: in metabolic acidosis the **PaCO2 is roughly the last two digits of the pH** (pH 7.25 - PaCO2 about 25). [Harrison 22e]",
        "**Metabolic alkalosis**: PaCO2 rises about **0.7 mmHg per 1 mmol/L rise in HCO3** (expected PaCO2 = 0.7 x HCO3 + 21), rarely above **55 mmHg**. [Harrison 22e]",
        "**Acute respiratory acidosis**: HCO3 rises **1 mmol/L per 10 mmHg** rise in PaCO2; **chronic**: **3.5-4 mmol/L per 10 mmHg**. [Harrison 22e]",
        "**Acute respiratory alkalosis**: HCO3 falls **2 mmol/L per 10 mmHg** fall in PaCO2; **chronic**: **4-5 mmol/L per 10 mmHg**. [Harrison 22e]",
        "**Compensation never overshoots** - a normal or reversed pH with both values abnormal means a **mixed disorder**. [Harrison 22e]",
        "**Delta ratio (change in AG / change in HCO3)**: **under 1** = HAGMA plus NAGMA; **1-2** = pure HAGMA; **over 2** = HAGMA plus metabolic alkalosis (or pre-existing chronic respiratory acidosis). [Harrison 22e]",
        "**Severity** of metabolic acidosis: pH under **7.20** or HCO3 under **10 mmol/L** is severe and starts to depress cardiac contractility and vascular tone. [BICAR-ICU, Lancet 2018]",
      ],
    },
    {
      heading: "Clinical features - history",
      points: [
        "Acid-base disorders have **no symptoms of their own** in mild cases; the history points to the cause - vomiting, diarrhoea, polyuria and polydipsia, drug or toxin ingestion, alcohol, fasting. [Harrison 22e]",
        "**Metabolic acidosis**: breathlessness without lung disease (**Kussmaul respiration**), fatigue, nausea, abdominal pain (DKA), confusion. [Harrison 22e]",
        "**Methanol**: symptoms after a latent period of **12-24 hours**, then headache, vomiting, abdominal pain and **blurred vision or 'snowfield' vision** progressing to blindness. [ICMR STW Poisoning]",
        "**Ethylene glycol**: inebriation, then cardiopulmonary failure and **AKI with oxalate crystals** in urine. [Harrison 22e]",
        "**Salicylate**: tinnitus, vomiting, hyperventilation and agitation - the classic **mixed respiratory alkalosis with HAGMA** in an adult. [Harrison 22e]",
        "**Metabolic alkalosis**: perioral and digital **paraesthesia, cramps and tetany** (fall in ionised calcium), weakness from hypokalaemia, and arrhythmias. [Harrison 22e]",
        "Ask about **metformin, SGLT2 inhibitors, diuretics, laxatives, liquorice, calcium carbonate antacids, acetazolamide, topiramate** and long-term **paracetamol** in a malnourished patient (5-oxoproline). [Harrison 22e]",
      ],
    },
    {
      heading: "Examination findings",
      points: [
        "**Kussmaul breathing** - deep, sighing respiration - in severe metabolic acidosis; a **fruity (acetone) smell** in ketoacidosis. [Harrison 22e]",
        "**Volume status** separates the alkaloses: dry mucosa, postural drop and low JVP point to chloride-responsive alkalosis; **hypertension** with alkalosis points to mineralocorticoid excess. [Harrison 22e]",
        "**Chvostek and Trousseau signs** indicate low ionised calcium in alkalosis. [Harrison 22e]",
        "Signs of shock - cold peripheries, prolonged capillary refill, **mottling** - suggest type A lactic acidosis. [Surviving Sepsis Campaign 2021]",
        "**Fundoscopy** in suspected methanol: **optic disc hyperaemia and retinal oedema**; dilated, poorly reactive pupils are a poor sign. [ICMR STW Poisoning]",
        "Look for **Cushingoid features**, an abdominal bruit (renal artery stenosis) and signs of bulimia (Russell sign on knuckles, parotid swelling, dental erosion) in unexplained alkalosis. [Harrison 22e]",
        "In a vomiting infant, a palpable **pyloric 'olive'** with **hypochloraemic, hypokalaemic metabolic alkalosis** is pyloric stenosis. [Nelson 22e]",
      ],
    },
    {
      heading: "Differential diagnosis - telling the causes apart",
      points: [
        "**DKA vs alcoholic vs starvation ketoacidosis**: glucose high in DKA, normal or low in alcoholic and starvation ketoacidosis; check **beta-hydroxybutyrate**, as nitroprusside strips miss it. [ADA/EASD Hyperglycaemic Crises Consensus 2024]",
        "**Toxic alcohol vs lactic acidosis**: an **osmolar gap over 10 mOsm/kg** with HAGMA and no shock suggests **methanol or ethylene glycol**; it falls as the alcohol is metabolised, so a normal gap does not exclude late poisoning. [Harrison 22e]",
        "**Diarrhoea vs RTA** in NAGMA: **urine anion gap (Na + K - Cl) negative** in diarrhoea (high NH4+), **positive in distal RTA** (low NH4+ excretion). [Harrison 22e]",
        "**Distal (type 1) RTA**: urine **pH over 5.5** despite acidaemia, low K, **nephrocalcinosis and stones**; causes Sjogren, SLE, amphotericin, lithium. [Brenner and Rector 11e]",
        "**Proximal (type 2) RTA**: bicarbonate wasting, urine pH under 5.5 once HCO3 falls, often **Fanconi syndrome** (glycosuria, phosphaturia, aminoaciduria) - myeloma, tenofovir, ifosfamide. [Brenner and Rector 11e]",
        "**Type 4 RTA**: **hyperkalaemia** with mild NAGMA from hypoaldosteronism or resistance - **diabetic nephropathy**, ACE inhibitors, spironolactone, trimethoprim, heparin. [Brenner and Rector 11e]",
        "**Bartter vs Gitelman vs diuretic abuse**: Bartter mimics loop diuretic (high urine calcium), Gitelman mimics thiazide (**low urine calcium, low magnesium**); a **urine diuretic screen** detects covert use. [Harrison 22e]",
        "**Vomiting vs mineralocorticoid excess**: urine chloride **under 20 mmol/L** in vomiting; **over 20** with hypertension and low K in aldosteronism. [Harrison 22e]",
      ],
    },
    {
      heading: "Investigations - the six-step ABG read",
      points: [
        "**Sample**: radial artery after a **modified Allen test**, heparinised syringe, no air bubbles (they lower PaCO2), analyse within **15-30 minutes** or on ice. [Harrison 22e]",
        "A **VBG** is adequate for pH and HCO3 in DKA and most metabolic disorders: venous pH is about **0.03-0.04 lower**, HCO3 about 1-2 higher, PCO2 about **4-5 mmHg higher** - but not for oxygenation. [ADA/EASD Hyperglycaemic Crises Consensus 2024]",
        "**Step 1** pH: acidaemia or alkalaemia. **Step 2**: is HCO3 or PaCO2 the primary change? **Step 3**: compare compensation with the expected value. [Harrison 22e]",
        "**Step 4** anion gap, **corrected AG = AG + 2.5 x (4.0 - albumin g/dL)**; **Step 5** delta ratio; **Step 6** osmolar gap in HAGMA, urine anion gap in NAGMA, urine chloride in alkalosis. [Harrison 22e]",
        "**Calculated osmolality = 2 Na + glucose/18 + BUN/2.8** (mg/dL units); measured minus calculated over **10** is a raised osmolar gap. [Harrison 22e]",
        "First-line district tests: **electrolytes with chloride, glucose, urea, creatinine, ketones, lactate, albumin**, urine pH, dipstick and microscopy, ECG for potassium effects. [ICMR STW 2023]",
        "Advanced: **serum methanol or ethylene glycol** levels, salicylate and paracetamol levels, 5-oxoproline in urine, **renin and aldosterone**, urine calcium and magnesium, and genetic tests for Bartter/Gitelman. [Harrison 22e]",
        "**Base excess** (normal -2 to +2) quantifies the metabolic component; a value **under -2** means metabolic acidosis, but it does not tell the cause. [Brenner and Rector 11e]",
      ],
    },
    {
      heading: "Management in OPD / primary care",
      points: [
        "**Treat the cause** - fluids and ORS for diarrhoea, insulin for DKA, stopping the offending drug - bicarbonate is rarely the answer. [Harrison 22e]",
        "**CKD acidosis**: start **oral sodium bicarbonate** when serum HCO3 stays **under 18 mmol/L**, usually **500 mg-1 g (6-12 mmol) two to three times a day** (about 0.5-1 mmol/kg/day), aiming not to exceed the normal range; KDIGO 2024 suggests treatment with or without a more plant-based diet. [KDIGO 2024]",
        "Watch for **sodium load, oedema and BP rise** with bicarbonate; **sodium citrate** (Shohl solution) is an alternative but must not be given with aluminium binders. [KDIGO 2024]",
        "**Distal RTA**: **potassium citrate** 1-2 mmol/kg/day in divided doses corrects acidosis and hypokalaemia and prevents stones; proximal RTA needs much larger doses (10-15 mmol/kg/day). [Brenner and Rector 11e]",
        "**Chloride-responsive alkalosis**: correct volume with **0.9% saline** and give **potassium chloride** (oral KCl 40-100 mmol/day in divided doses), stop or reduce the diuretic. [Harrison 22e]",
        "**Chloride-resistant alkalosis**: treat the cause - **spironolactone 25-100 mg/day** or adrenalectomy for aldosteronism, **amiloride** and KCl for Gitelman, and **magnesium** replacement. [Harrison 22e]",
        "**Stop metformin** at eGFR under 30, and withhold metformin and **SGLT2 inhibitors** during acute illness, dehydration and before surgery (sick-day rules). [KDIGO Diabetes in CKD 2022; ADA Standards 2025]",
      ],
    },
    {
      heading: "Management in IPD / emergency",
      points: [
        "**DKA**: isotonic fluids, **fixed-rate IV insulin 0.1 unit/kg/h**, potassium replacement once K is under 5.0-5.5; **bicarbonate only if pH under 7.0**; resolution is pH over 7.3, HCO3 15 or more and ketones under 0.6 mmol/L. [ADA/EASD Hyperglycaemic Crises Consensus 2024]",
        "**Sepsis-related lactic acidosis**: restore perfusion; Surviving Sepsis advises **against bicarbonate when pH is 7.2 or more**, and **suggests it when pH is 7.2 or less with AKI** (AKIN 2-3). [Surviving Sepsis Campaign 2021]",
        "The **BICAR-ICU trial (2018)**: 4.2% bicarbonate to keep pH over 7.30 in severe acidaemia (pH 7.20 or less) did not change overall mortality but **improved survival and reduced dialysis in the AKI stratum**. [BICAR-ICU, Lancet 2018]",
        "**IV bicarbonate dose**: 8.4% sodium bicarbonate **50-100 mmol** (1 mL = 1 mmol) slowly, or by **deficit = 0.5 x weight (kg) x (target - measured HCO3)**, giving half and rechecking; beware hypokalaemia, hypocalcaemia, sodium overload and raised CO2. [Harrison 22e]",
        "**Methanol or ethylene glycol**: **fomepizole 15 mg/kg IV, then 10 mg/kg 12-hourly** (or oral or IV ethanol if unavailable, target 100-150 mg/dL), bicarbonate to pH over 7.3, **folinic acid 50 mg IV 6-hourly** for methanol, and **haemodialysis** per EXTRIP criteria. [EXTRIP 2015; ICMR STW Poisoning]",
        "**Salicylate**: urinary alkalinisation with bicarbonate to urine pH **7.5-8.5**, potassium replacement, and haemodialysis for level over **100 mg/dL** (7.2 mmol/L), AKI, altered sensorium or pulmonary oedema; avoid intubation without matching hyperventilation. [EXTRIP 2015]",
        "**Severe metabolic alkalosis** (pH over 7.55 with arrhythmia or encephalopathy): saline and KCl, **acetazolamide 250-500 mg IV** if volume overloaded, and dialysis or dilute HCl via central line only in extreme cases. [Harrison 22e]",
        "Indications for **dialysis** in acidosis: pH under **7.1-7.15** refractory to treatment, especially with AKI, fluid overload or a dialysable toxin. [KDIGO AKI 2012]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Pregnancy**: normal chronic **respiratory alkalosis** (PaCO2 about **30 mmHg**, HCO3 about **18-22**) from progesterone - a 'normal' PaCO2 of 40 in pregnancy means CO2 retention. [Williams Obstetrics 26e]",
        "**Children**: gastroenteritis is the commonest cause of NAGMA; **inborn errors** (organic acidaemias, mitochondrial disease) cause HAGMA with hypoglycaemia or hyperammonaemia; pyloric stenosis causes **hypochloraemic alkalosis**. [Nelson 22e]",
        "**Elderly**: thiazide and loop diuretics give contraction alkalosis with hypokalaemia; chronic **paracetamol** with malnutrition and sepsis gives **5-oxoproline acidosis**. [Harrison 22e]",
        "**CKD**: NAGMA in G3-G4 (reduced ammoniagenesis) becoming HAGMA in G5 (retained sulfate, phosphate, urate); acidosis accelerates **bone loss, muscle wasting and CKD progression**. [KDIGO 2024]",
        "**Diabetes**: **euglycaemic DKA on SGLT2 inhibitors** - check ketones in any unwell patient on a gliflozin, even with normal glucose. [ADA/EASD Hyperglycaemic Crises Consensus 2024]",
        "**Fluids**: large volumes of **0.9% saline** cause hyperchloraemic acidosis; balanced crystalloids reduced the composite kidney end-point in SMART (2018), though PLUS and BaSICS (2021-22) found no mortality difference. [SMART NEJM 2018; PLUS NEJM 2022]",
        "**Resource-limited setting**: without an ABG machine, use **serum bicarbonate (total CO2), electrolytes and a VBG**, and calculate the anion gap from routine electrolytes. [ICMR STW 2023]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Severe acidaemia** (pH under 7.2) reduces cardiac contractility, causes arteriolar dilatation and venoconstriction, **resistance to catecholamines** and ventricular arrhythmias. [Harrison 22e]",
        "**Hyperkalaemia** follows mineral (NAGMA) acidosis more than organic acidosis; in DKA total body potassium is low despite a high serum level. [Harrison 22e]",
        "**Chronic acidosis** causes **osteomalacia and osteoporosis, growth failure in children, muscle wasting, insulin resistance** and faster CKD progression. [KDIGO 2024]",
        "**Bicarbonate overcorrection** causes **hypokalaemia, hypocalcaemia (tetany), sodium and fluid overload, overshoot alkalosis** and paradoxical CSF acidosis. [Harrison 22e]",
        "**Metabolic alkalosis** with pH over 7.55 carries a high mortality in ICU; it causes **hypoventilation, arrhythmias, seizures** and shifts the oxygen dissociation curve left. [Harrison 22e]",
        "**Lactate over 4 mmol/L** in sepsis defines septic shock risk; **lactate clearance** is a prognostic marker. [Surviving Sepsis Campaign 2021]",
        "Methanol prognosis is worst with **pH under 7.0, coma, seizures** and delay over 24 h; survivors may have **permanent blindness** and putaminal necrosis. [EXTRIP 2015]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "**Refer or admit** any patient with **pH under 7.25 or HCO3 under 15**, suspected toxic alcohol, DKA, lactate over 4, or K under 3.0 or over 6.0. [ICMR STW 2023]",
        "In CKD on bicarbonate, check **serum bicarbonate, sodium, potassium and BP every 1-3 months** after starting, then with routine CKD bloods. [KDIGO 2024]",
        "Refer **unexplained NAGMA** (possible RTA), **unexplained chloride-resistant alkalosis** (possible aldosteronism, Bartter or Gitelman) and recurrent stones with acidosis to nephrology. [Brenner and Rector 11e]",
        "During IV correction monitor **ABG or VBG 2-4 hourly**, potassium, ionised calcium and sodium. [Harrison 22e]",
        "In DKA check **glucose hourly and electrolytes and ketones 2-4 hourly** until resolution. [ADA/EASD Hyperglycaemic Crises Consensus 2024]",
        "After methanol poisoning arrange **ophthalmology review** and notify the cluster to public health - outbreaks are common. [ICMR STW Poisoning]",
      ],
    },
    {
      heading: "Prevention, counselling and programme link",
      points: [
        "**ORS and zinc** under the **Stop Diarrhoea Campaign** prevent dehydration-related acidosis in children. [MoHFW Stop Diarrhoea Campaign 2024]",
        "**Sick-day rules** for diabetics: pause metformin, SGLT2 inhibitors, ACE inhibitors and diuretics when vomiting or unable to drink, and test ketones. [ADA Standards 2025]",
        "Screen diabetics and hypertensives for **CKD with eGFR and ACR** under **NP-NCD**, so CKD acidosis is detected and treated early. [NP-NCD operational guidelines 2023]",
        "Community awareness against **illicit liquor** and early hospital presentation after drinking cuts methanol deaths; keep **fomepizole or ethanol** in district hospital emergency stock where possible. [ICMR STW Poisoning]",
        "Teach patients on **long-term diuretics** to report cramps and weakness, and check potassium with each dose change. [Harrison 22e]",
        "Avoid routine large volumes of 0.9% saline; prefer **Ringer lactate or other balanced solutions** for big resuscitations. [SMART NEJM 2018]",
      ],
    },
    {
      heading: "Latest guideline updates (2021-2026)",
      points: [
        "**ADA/EASD/JBDS/AACE Hyperglycaemic Crises Consensus 2024**: DKA defined as glucose **200 mg/dL or more (or known diabetes)**, **beta-hydroxybutyrate 3.0 mmol/L or more**, and pH under 7.3 or HCO3 under 18; bicarbonate only if **pH under 7.0**. [ADA/EASD Hyperglycaemic Crises Consensus 2024]",
        "**KDIGO 2024 CKD**: consider pharmacological treatment (with or without dietary change) to prevent persistent **bicarbonate under 18 mmol/L**, without exceeding the upper normal limit. [KDIGO 2024]",
        "**VALOR-CKD (2022)**: the HCl binder **veverimer** did not slow CKD progression, so oral bicarbonate remains standard. [VALOR-CKD, Lancet 2022]",
        "**Surviving Sepsis Campaign 2021**: no bicarbonate for hypoperfusion lactic acidosis with pH 7.2 or more; consider it for pH 7.2 or less with AKI. [Surviving Sepsis Campaign 2021]",
        "**PLUS (2022) and BaSICS (2021)** found no mortality difference between balanced solutions and saline, so the choice is individualised; saline is still avoided in large volumes. [PLUS NEJM 2022]",
        "**Euglycaemic DKA on SGLT2 inhibitors** is now part of standard sick-day and peri-operative advice: stop the gliflozin **3 days before surgery** (4 days for ertugliflozin). [ADA Standards 2025]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Classic question: **'Approach to an ABG'** - write the six steps with Winter's formula, corrected anion gap and delta ratio, and work an example. [Harrison 22e]",
        "Classic viva: **causes of HAGMA (GOLDMARK) and NAGMA**, and how the **urine anion gap** separates diarrhoea from RTA. [Harrison 22e]",
        "Common mistake: forgetting to **correct the anion gap for albumin** in a malnourished or septic patient. [Harrison 22e]",
        "Common mistake: calling a disorder 'fully compensated' when pH is normal - compensation never returns pH completely to 7.40; think **mixed disorder**. [Harrison 22e]",
        "Know the **salicylate pattern** (respiratory alkalosis plus HAGMA) and the **vomiting pattern** (hypochloraemic, hypokalaemic alkalosis with paradoxical aciduria). [Harrison 22e]",
        "Know the **RTA table**: type 1 urine pH over 5.5 and stones, type 2 Fanconi, type 4 high potassium in diabetics. [Brenner and Rector 11e]",
        "Be ready to say why **bicarbonate is not routine** in DKA or lactic acidosis - CO2 generation, intracellular acidosis, hypokalaemia and no outcome benefit. [ADA/EASD Hyperglycaemic Crises Consensus 2024]",
      ],
    },
  ],
  tables: [
    {
      heading: "Primary disorders and expected compensation",
      columns: ["Primary disorder", "Primary change", "Expected compensation", "If outside the range"],
      rows: [
        ["Metabolic acidosis", "HCO3 falls", "PaCO2 = 1.5 x HCO3 + 8 (plus or minus 2)", "PaCO2 high = added respiratory acidosis; low = added respiratory alkalosis"],
        ["Metabolic alkalosis", "HCO3 rises", "PaCO2 rises 0.7 per 1 mmol/L HCO3 (0.7 x HCO3 + 21)", "Rarely above 55 mmHg"],
        ["Acute respiratory acidosis", "PaCO2 rises", "HCO3 up 1 per 10 mmHg", "Higher HCO3 = chronic or added metabolic alkalosis"],
        ["Chronic respiratory acidosis", "PaCO2 rises", "HCO3 up 3.5-4 per 10 mmHg", "Takes 3-5 days"],
        ["Acute respiratory alkalosis", "PaCO2 falls", "HCO3 down 2 per 10 mmHg", "Lower HCO3 = added metabolic acidosis"],
        ["Chronic respiratory alkalosis", "PaCO2 falls", "HCO3 down 4-5 per 10 mmHg", "Normal in pregnancy and at altitude"],
      ],
    },
    {
      heading: "High versus normal anion gap metabolic acidosis",
      columns: ["Feature", "High anion gap (HAGMA)", "Normal anion gap (NAGMA)"],
      rows: [
        ["Mechanism", "Acid added with its own anion", "Bicarbonate lost, chloride retained"],
        ["Mnemonic", "GOLDMARK", "HARDASS (Hyperalimentation, Acetazolamide, RTA, Diarrhoea, Addison, Spironolactone, Saline)"],
        ["Common causes", "DKA, lactic acidosis, uraemia, methanol, salicylate", "Diarrhoea, RTA, saline, ureteric diversion"],
        ["Chloride", "Normal", "High"],
        ["Next test", "Ketones, lactate, creatinine, osmolar gap", "Urine anion gap, urine pH, potassium"],
        ["Typical treatment", "Treat cause: insulin, perfusion, fomepizole, dialysis", "Fluids, alkali (citrate or bicarbonate), stop the drug"],
      ],
    },
    {
      heading: "Renal tubular acidosis types",
      columns: ["Type", "Defect", "Urine pH in acidaemia", "Serum K", "Key associations"],
      rows: [
        ["Type 1 (distal)", "Cannot secrete H+ in collecting duct", "Over 5.5", "Low", "Stones, nephrocalcinosis; Sjogren, SLE, lithium, amphotericin"],
        ["Type 2 (proximal)", "Cannot reabsorb HCO3 in proximal tubule", "Under 5.5 once HCO3 low", "Low", "Fanconi syndrome; myeloma, tenofovir, ifosfamide"],
        ["Type 4 (hyperkalaemic)", "Low aldosterone or resistance", "Under 5.5", "High", "Diabetic nephropathy, ACEi/ARB, spironolactone, trimethoprim"],
      ],
    },
    {
      heading: "Metabolic alkalosis - chloride-responsive versus resistant",
      columns: ["Feature", "Chloride-responsive", "Chloride-resistant"],
      rows: [
        ["Urine chloride", "Under 20 mmol/L", "Over 20 mmol/L"],
        ["Volume status", "Depleted", "Normal or expanded"],
        ["BP", "Normal or low", "Often high (mineralocorticoid excess)"],
        ["Causes", "Vomiting, NG suction, remote diuretics, post-hypercapnia", "Aldosteronism, Cushing, liquorice, Bartter, Gitelman, current diuretics, severe low K"],
        ["Treatment", "0.9% saline and KCl", "Treat cause; spironolactone or amiloride; K and Mg replacement"],
      ],
    },
    {
      heading: "Drugs used in acid-base disorders",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Sodium bicarbonate (oral)", "500 mg-1 g (6-12 mmol) oral 2-3 times daily (0.5-1 mmol/kg/day)", "Long term in CKD to keep HCO3 18 or more", "Sodium load, oedema, BP rise; bloating"],
        ["Sodium bicarbonate 8.4% (IV)", "50-100 mmol slow IV, or half the calculated deficit", "Recheck gas after 30-60 min", "Hypokalaemia, hypocalcaemia, hypernatraemia, CO2 rise; not routine in DKA"],
        ["Potassium citrate", "1-2 mmol/kg/day oral in 2-3 divided doses", "Long term in distal RTA", "Hyperkalaemia in CKD; GI upset"],
        ["Potassium chloride", "40-100 mmol/day oral, or 10-20 mmol/h IV (peripheral max about 10 mmol/h)", "Until K and alkalosis correct", "Hyperkalaemia, GI ulceration, phlebitis"],
        ["Fomepizole", "15 mg/kg IV load, then 10 mg/kg 12-hourly (increase to 15 mg/kg after 48 h)", "Until methanol or ethylene glycol under 20 mg/dL", "Headache, nausea; give more often during dialysis"],
        ["Acetazolamide", "250-500 mg IV or oral once or twice daily", "1-3 days", "Hypokalaemia, NAGMA; avoid in cirrhosis and severe CKD"],
        ["Folinic acid", "50 mg IV 6-hourly (methanol)", "Until methanol cleared", "Well tolerated"],
      ],
    },
    {
      heading: "Key formulas and cut-offs",
      columns: ["Measure", "Formula", "Normal / cut-off", "Meaning"],
      rows: [
        ["Anion gap", "Na - (Cl + HCO3)", "8-12 (lab dependent)", "Raised = unmeasured acid anion"],
        ["Corrected anion gap", "AG + 2.5 x (4.0 - albumin g/dL)", "Same as AG", "Unmasks HAGMA in hypoalbuminaemia"],
        ["Delta ratio", "(AG - 12) / (24 - HCO3)", "1-2 pure HAGMA", "Under 1 plus NAGMA; over 2 plus alkalosis"],
        ["Osmolar gap", "Measured - (2 Na + glucose/18 + BUN/2.8)", "Under 10", "Over 10 suggests toxic alcohol"],
        ["Urine anion gap", "Urine Na + K - Cl", "Negative in diarrhoea", "Positive suggests distal RTA"],
        ["Bicarbonate deficit", "0.5 x weight x (target - measured HCO3)", "Give half, recheck", "Guide to IV alkali"],
      ],
    },
  ],
  redFlags: [
    "**pH under 7.2 or HCO3 under 10 mmol/L** - severe acidaemia; admit to HDU or ICU.",
    "**HAGMA with raised osmolar gap or visual blurring** after drinking - methanol until proved otherwise.",
    "**Kussmaul breathing with ketones**, even with normal glucose on an SGLT2 inhibitor - DKA.",
    "**Lactate over 4 mmol/L** or acidosis with hypotension - shock.",
    "**Mixed respiratory alkalosis and HAGMA** with tinnitus - salicylate poisoning.",
    "**Potassium under 3.0 or over 6.0 mmol/L** with an acid-base disorder or ECG changes.",
    "**pH over 7.55** with arrhythmia, tetany or seizures - severe metabolic alkalosis.",
  ],
  pearls: [
    "**Six steps**: pH, primary change, compensation, anion gap (corrected), delta ratio, osmolar or urine gap.",
    "**Winter's formula**: expected PaCO2 = 1.5 x HCO3 + 8 (plus or minus 2).",
    "**Correct the gap**: add 2.5 for each 1 g/dL that albumin is below 4.",
    "**GOLDMARK** for HAGMA; **HARDASS** for NAGMA.",
    "**Urine anion gap negative = 'neGUTive'** - diarrhoea; positive = distal RTA.",
    "**Urine chloride under 20** = vomiting or volume loss, saline-responsive.",
    "**Salicylate** gives respiratory alkalosis plus HAGMA; **vomiting** gives hypochloraemic alkalosis with paradoxical aciduria.",
    "**Bicarbonate in DKA only if pH under 7.0** (ADA/EASD 2024).",
    "**Compensation never overshoots** - a normal pH with abnormal values means a mixed disorder.",
  ],
  mcqs: [
    {
      id: "renal-urology-metabolic-acidosis-q1",
      stem:
        "A 30-year-old man has pH 7.22, PaCO2 24 mmHg and HCO3 10 mmol/L. Na 138, Cl 104 mmol/L, albumin 4.0 g/dL. What is the acid-base diagnosis?",
      options: [
        "High anion gap metabolic acidosis with appropriate respiratory compensation",
        "Normal anion gap metabolic acidosis with respiratory acidosis",
        "High anion gap metabolic acidosis with concurrent respiratory acidosis",
        "Primary respiratory alkalosis with metabolic compensation",
      ],
      answer: 0,
      explanation:
        "Low pH with low HCO3 is metabolic acidosis. Anion gap = 138 - (104 + 10) = 24, so it is high gap. Winter's formula predicts PaCO2 of 1.5 x 10 + 8 = 23 plus or minus 2, so a PaCO2 of 24 is appropriate compensation - no added respiratory acidosis. Normal anion gap is wrong because the gap is 24, and a primary respiratory alkalosis would give an alkalaemic pH.",
      difficulty: "moderate",
    },
    {
      id: "renal-urology-metabolic-acidosis-q2",
      stem:
        "A man is brought in 18 hours after drinking illicit liquor with blurred vision and vomiting. He has a high anion gap metabolic acidosis and an osmolar gap of 28 mOsm/kg. Which is the specific antidote?",
      options: [
        "N-acetylcysteine",
        "Naloxone",
        "Fomepizole",
        "Flumazenil",
      ],
      answer: 2,
      explanation:
        "Visual symptoms with HAGMA and a raised osmolar gap after illicit liquor indicate methanol poisoning. Fomepizole inhibits alcohol dehydrogenase and stops formation of formic acid, the toxic metabolite; ethanol is the alternative, with folinic acid and haemodialysis. N-acetylcysteine is the paracetamol antidote, naloxone reverses opioids and flumazenil reverses benzodiazepines.",
      difficulty: "easy",
    },
    {
      id: "renal-urology-metabolic-acidosis-q3",
      stem:
        "A child with 4 days of watery diarrhoea and a woman with Sjogren syndrome both have a normal anion gap metabolic acidosis. Which test best separates the two causes?",
      options: [
        "Serum lactate",
        "Urine anion gap",
        "Serum osmolar gap",
        "Serum albumin",
      ],
      answer: 1,
      explanation:
        "In NAGMA the urine anion gap (Na + K - Cl) estimates ammonium excretion: it is negative in diarrhoea, where the kidney excretes plenty of ammonium, and positive in distal RTA (as in Sjogren syndrome), where ammonium excretion fails. Lactate and the osmolar gap are used to sort high anion gap acidosis, and albumin corrects the anion gap but does not identify the cause.",
      difficulty: "moderate",
    },
    {
      id: "renal-urology-metabolic-acidosis-q4",
      stem:
        "A 25-year-old woman with recurrent vomiting has pH 7.52, HCO3 36 mmol/L, K 2.9 mmol/L and urine chloride 8 mmol/L. What is the most appropriate treatment?",
      options: [
        "Spironolactone",
        "Acetazolamide alone",
        "Dilute hydrochloric acid infusion",
        "Intravenous 0.9% saline with potassium chloride",
      ],
      answer: 3,
      explanation:
        "Low urine chloride (under 20 mmol/L) identifies a chloride-responsive metabolic alkalosis maintained by volume, chloride and potassium depletion. Saline and potassium chloride let the kidney excrete the extra bicarbonate. Spironolactone is for mineralocorticoid-excess (chloride-resistant) alkalosis, acetazolamide is reserved for volume-overloaded patients and would worsen her hypokalaemia, and hydrochloric acid is a last resort in extreme alkalosis.",
      difficulty: "moderate",
    },
    {
      id: "renal-urology-metabolic-acidosis-q5",
      stem:
        "A malnourished septic patient has pH 7.31, PaCO2 32 mmHg, HCO3 16 mmol/L, Na 136, Cl 102 mmol/L and albumin 2.0 g/dL. Taking a normal anion gap of 12 and normal HCO3 of 24, what is the correct interpretation?",
      options: [
        "Normal anion gap acidosis alone, because the measured gap is only 18",
        "Pure high anion gap metabolic acidosis once the gap is corrected for albumin",
        "High anion gap acidosis with concurrent metabolic alkalosis",
        "Metabolic acidosis with an added respiratory acidosis",
      ],
      answer: 1,
      explanation:
        "The measured anion gap is 136 - (102 + 16) = 18, which looks only mildly raised and gives a delta ratio of 6/8 = 0.75, falsely suggesting an added normal-gap acidosis. Corrected for albumin it is 18 + 2.5 x (4 - 2) = 23, so the delta ratio is 11/8 = 1.4, within 1-2, indicating a pure high anion gap acidosis (likely lactic). A ratio over 2 would mean an added metabolic alkalosis, and Winter's formula predicts PaCO2 of 32 plus or minus 2, so there is no added respiratory acidosis.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "renal-urology-metabolic-acidosis-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "Describe a stepwise approach to interpreting an arterial blood gas. Classify metabolic acidosis and outline its management.",
      openingLines: [
        "Metabolic acidosis is a primary fall in serum bicarbonate that lowers pH below 7.35, compensated by hyperventilation that lowers PaCO2 by Winter's formula (1.5 x HCO3 + 8 plus or minus 2).",
        "It is classified by the anion gap, Na - (Cl + HCO3), into high anion gap acidosis from added acids and normal anion gap (hyperchloraemic) acidosis from bicarbonate loss.",
      ],
      answer: [
        {
          heading: "Normal values and sampling",
          points: [
            "pH 7.35-7.45, PaCO2 35-45 mmHg, HCO3 22-26 mmol/L, AG 8-12; radial sample after Allen test, heparinised syringe, no bubbles, analyse within 15-30 min.",
          ],
        },
        {
          heading: "Six-step interpretation",
          points: [
            "1 pH; 2 primary change (HCO3 or PaCO2); 3 compensation by formula; 4 anion gap corrected for albumin; 5 delta ratio; 6 osmolar gap or urine anion gap.",
            "Compensation rules for all four primary disorders; compensation never overshoots.",
          ],
        },
        {
          heading: "Classification of metabolic acidosis",
          points: [
            "HAGMA - GOLDMARK: glycols, oxoproline, L- and D-lactate, methanol, aspirin, renal failure, ketoacidosis.",
            "NAGMA - diarrhoea, RTA types 1, 2 and 4, saline, ureteric diversion, acetazolamide, early CKD.",
          ],
        },
        {
          heading: "Clinical features",
          points: [
            "Kussmaul breathing, vomiting, confusion, hypotension, arrhythmias; cause-specific clues (visual loss in methanol, tinnitus in salicylate).",
          ],
        },
        {
          heading: "Management",
          points: [
            "Treat the cause: fluids, insulin and potassium in DKA (bicarbonate only if pH under 7.0); perfusion in lactic acidosis.",
            "Fomepizole, folinic acid and dialysis in methanol; alkalinisation and dialysis in salicylate.",
            "IV bicarbonate for pH 7.2 or less with AKI (BICAR-ICU); oral bicarbonate in CKD when HCO3 under 18 (KDIGO 2024); potassium citrate in distal RTA.",
            "Dialysis for refractory acidosis, AKI or dialysable toxin.",
          ],
        },
        {
          heading: "Complications of acidosis and of treatment",
          points: [
            "Reduced contractility, catecholamine resistance, hyperkalaemia, bone disease; bicarbonate causes hypokalaemia, hypocalcaemia, sodium overload.",
          ],
        },
      ],
      mustDraw: [
        "Flow chart: pH, primary change, compensation, anion gap, delta ratio, osmolar or urine gap",
        "Table of HAGMA versus NAGMA causes",
      ],
      markSplit: [
        { part: "Normal values and stepwise approach", marks: 3 },
        { part: "Classification with causes", marks: 3 },
        { part: "Management", marks: 3 },
        { part: "Complications", marks: 1 },
      ],
      keywords: ["ABG", "Winter's formula", "anion gap", "delta ratio", "GOLDMARK", "RTA", "sodium bicarbonate", "fomepizole"],
    },
    {
      id: "renal-urology-metabolic-acidosis-t2",
      paper: "I",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Differentiate chloride-responsive from chloride-resistant metabolic alkalosis.",
      openingLines: [
        "Metabolic alkalosis is a primary rise in serum bicarbonate above 26 mmol/L with pH over 7.45; it needs a generating cause and a maintaining factor that stops renal bicarbonate excretion.",
        "Urine chloride divides it: under 20 mmol/L is chloride-responsive (volume depleted), over 20 mmol/L is chloride-resistant (usually mineralocorticoid excess or a renal tubular defect).",
      ],
      answer: [
        {
          heading: "Chloride-responsive",
          points: [
            "Urine Cl under 20; hypovolaemia; normal or low BP; vomiting, NG suction, remote diuretics, post-hypercapnia.",
            "Treatment: 0.9% saline and KCl; acetazolamide if overloaded.",
          ],
        },
        {
          heading: "Chloride-resistant",
          points: [
            "Urine Cl over 20; normal or expanded volume; hypertension in aldosteronism, Cushing, liquorice; normotension in Bartter and Gitelman.",
            "Treatment: cause-specific - spironolactone or surgery, amiloride, KCl and magnesium.",
          ],
        },
        {
          heading: "Common features",
          points: [
            "Hypokalaemia, tetany from low ionised calcium, arrhythmias, compensatory hypoventilation (PaCO2 rises 0.7 per 1 mmol/L HCO3).",
          ],
        },
      ],
      mustDraw: ["Two-column comparison table with urine chloride, volume, BP, causes and treatment"],
      markSplit: [
        { part: "Definition and mechanism", marks: 1 },
        { part: "Comparison table", marks: 3 },
        { part: "Treatment", marks: 1 },
      ],
      keywords: ["urine chloride", "vomiting", "hyperaldosteronism", "Bartter", "Gitelman", "saline-responsive"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 - Acidosis and Alkalosis",
    "Brenner and Rector's The Kidney, 11th edition, 2020",
    "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease",
    "Umpierrez GE et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report (ADA, EASD, JBDS, AACE, DTS), Diabetes Care 2024",
    "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021",
    "Jaber S et al. Sodium bicarbonate therapy for patients with severe metabolic acidaemia in the ICU (BICAR-ICU), Lancet 2018",
    "EXTRIP Workgroup recommendations for methanol (2015) and salicylate (2015) poisoning",
    "ICMR Standard Treatment Workflows, 2023 (Poisoning and Nephrology modules)",
  ],
});

export default topics;
