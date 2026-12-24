import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "emergency-scorpion-sting",
  title: "Scorpion Sting Envenomation",
  frequency: "common",
  oneLiner:
    "**Scorpion sting envenomation** in India is mostly by the **Indian red scorpion (Hottentotta / Mesobuthus tamulus)**, whose venom **keeps neuronal sodium channels open** and releases a flood of catecholamines and acetylcholine (**autonomic storm**), progressing to **catecholamine myocarditis, pulmonary oedema and shock**; it is graded by **Bawaskar grade 1-4** and treated with **local lignocaine for pain, oral prazosin (post-synaptic alpha-1 blocker, 30 microgram/kg, child; 500 microgram, adult) for any systemic sign**, **scorpion antivenom (SAV) added early in moderate-severe stings**, and dobutamine, vasodilators and ventilation for grade 3-4 - **never atropine**.",
  keywords: [
    "scorpion sting",
    "scorpionism",
    "Indian red scorpion",
    "Mesobuthus tamulus",
    "Hottentotta tamulus",
    "Buthidae",
    "autonomic storm",
    "catecholamine myocarditis",
    "scorpion pulmonary oedema",
    "prazosin",
    "Minipress",
    "scorpion antivenom",
    "SAV",
    "Haffkine",
    "Bawaskar grading",
    "Abroug classification",
    "priapism",
    "Centruroides",
    "Anascorp",
    "dobutamine",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Scorpion sting envenomation (scorpionism)** is the local and systemic toxicity caused by venom injected through the telson (tail sting) of a scorpion; only the family **Buthidae** contains species dangerous to humans. [Harrison 22e]",
        "Worldwide there are an estimated **1.2 million stings and over 3000 deaths a year**, concentrated in North Africa, the Middle East, Mexico, Brazil and South India. [Chippaux and Goyffon, Acta Trop 2008]",
        "In India, severe stings come from **Maharashtra (Konkan), Gujarat (Saurashtra), Rajasthan, Andhra Pradesh, Telangana, Karnataka and Tamil Nadu**; most victims are rural farm workers and children. [Bawaskar, JAPI 2012]",
        "**Children under 15** have the most severe envenoming and highest mortality because the same venom dose is distributed over a smaller body mass. [Isbister and Bawaskar, NEJM 2014]",
        "Before prazosin, case fatality in Konkan series was about **25-30%**; after prazosin became routine (from the 1980s) it fell to **under 1%** in the same practice - one of the clearest drug effects in Indian clinical medicine. [Bawaskar, JAPI 2012]",
        "Stings peak in the **hot and monsoon months**, at **night or early morning**, while sleeping on the floor, putting on footwear, or handling firewood, stones and dried grass. [Bawaskar, JAPI 2012]",
        "Scorpion sting is **not covered by NAPSE 2024** (the snakebite action plan) and is not a notifiable disease, so the Indian burden rests on hospital series rather than a national registry. [MoHFW NAPSE 2024]",
      ],
    },
    {
      heading: "Aetiology: species and risk factors",
      points: [
        "**Hottentotta (Mesobuthus) tamulus, the Indian red scorpion** (5-9 cm, orange-brown, slender pincers, thick tail) causes almost all severe cardiovascular envenoming in India. [Isbister and Bawaskar, NEJM 2014]",
        "**Heterometrus / Palamneus (giant black forest scorpion)** is large and frightening but its venom causes mainly **intense local pain and occasional mild systemic features**, rarely death. [Bawaskar, JAPI 2012]",
        "A useful bedside rule: **large black scorpions with thick pincers are usually less dangerous; small yellowish-red scorpions with slender pincers and a thick tail are dangerous**. [Harrison 22e]",
        "Other dangerous genera abroad: **Androctonus and Leiurus** (North Africa, Middle East), **Tityus** (Brazil) and **Centruroides** (Mexico, USA, mainly neurotoxic). [Isbister and Bawaskar, NEJM 2014]",
        "Risk factors for severe envenoming: **young age, sting on the trunk or head, delay to medical care over 4-6 hours, large venom yield and pre-existing heart disease**. [Isbister and Bawaskar, NEJM 2014]",
        "Most stings are on the **hands and feet**, and the scorpion is often seen and killed - ask the family to bring it, as identification helps triage. [Bawaskar, JAPI 2012]",
      ],
    },
    {
      heading: "Pathophysiology: why the storm, why prazosin",
      points: [
        "Venom contains **alpha-toxins that delay inactivation of voltage-gated sodium channels** and **beta-toxins that shift activation**, so nerves fire repeatedly; potassium-channel toxins (e.g. **tamulotoxin**) prolong depolarisation further. [Harrison 22e]",
        "Persistent depolarisation of **sympathetic and parasympathetic nerve endings and the adrenal medulla** releases massive **noradrenaline, adrenaline and acetylcholine** - the **autonomic storm**. [Isbister and Bawaskar, NEJM 2014]",
        "The early **cholinergic phase** (vomiting, sweating, salivation, lacrimation, bradycardia, priapism) is followed or overlapped by a dominant **adrenergic phase** (tachycardia, hypertension, cold peripheries). [Bawaskar, JAPI 2012]",
        "Intense **alpha-1 vasoconstriction** raises afterload, and catecholamine excess directly injures myocytes (**catecholamine myocarditis**, a stress-cardiomyopathy picture), causing **left ventricular failure and pulmonary oedema**. [Isbister and Bawaskar, NEJM 2014]",
        "Pulmonary oedema is largely **cardiogenic (LV failure)**, with a smaller **non-cardiogenic** (capillary leak) component from cytokines in some patients. [Harrison 22e]",
        "**Prazosin**, a selective **post-synaptic alpha-1 blocker**, reduces afterload and venous tone without blocking presynaptic alpha-2 receptors, so it causes little reflex tachycardia; it also reverses catecholamine-driven **suppression of insulin secretion and hyperglycaemia**. [Bawaskar, JAPI 2012]",
        "**Atropine is harmful** because blocking the cholinergic component leaves the adrenergic storm unopposed, worsening tachycardia, hypertension and myocardial oxygen demand and precipitating pulmonary oedema. [Bawaskar, JAPI 2012]",
        "**Beta-blockers are also harmful**: they leave alpha vasoconstriction unopposed and depress an already stunned myocardium. [Isbister and Bawaskar, NEJM 2014]",
        "Venom is small-molecular and **distributes within minutes**, which is why **antivenom works best when given early** and cannot reverse catecholamine damage already done. [Isbister and Bawaskar, NEJM 2014]",
        "Severe hypertension can cause **hypertensive encephalopathy, intracerebral haemorrhage or cerebral infarction**, explaining the grade 4 neurological picture. [Bawaskar, JAPI 2012]",
      ],
    },
    {
      heading: "Classification and grading",
      points: [
        "**Bawaskar grading (Indian, used in practice)**: grade 1 - local pain only; grade 2 - autonomic storm without cardiovascular compromise; grade 3 - pulmonary oedema, hypotension, arrhythmia or myocarditis; grade 4 - CNS involvement or multi-organ failure. [Bawaskar, JAPI 2012]",
        "**Grade 2 features**: profuse sweating, vomiting, salivation, lacrimation, priapism, tachycardia or bradycardia, hypertension and **cold extremities**. [Bawaskar, JAPI 2012]",
        "**Abroug classification (Tunisia)**: class I local only; class II systemic signs (sweating, vomiting, fever, agitation, hypertension); class III cardiogenic shock, pulmonary oedema, coma or seizures. [Isbister and Bawaskar, NEJM 2014]",
        "**Centruroides grading (USA/Mexico, Curry)**: grade I local pain; II pain remote from sting; III cranial-nerve/autonomic OR skeletal neuromuscular signs; IV both - a **neurotoxic** scheme not used for Indian red scorpion. [Harrison 22e]",
        "Grading is **dynamic**: a child who is grade 1 at 30 minutes can be grade 3 at 4 hours, so regrade at every review. [Isbister and Bawaskar, NEJM 2014]",
        "**Cold, clammy extremities** are the single most useful bedside marker that the patient has crossed from local to systemic envenoming and needs prazosin. [Bawaskar, JAPI 2012]",
      ],
    },
    {
      heading: "Clinical features: history",
      points: [
        "**Local pain** is immediate, burning and severe, radiating along the limb, with paraesthesia; there is **little swelling and no necrosis** - unlike viper bite. [Harrison 22e]",
        "Systemic features usually begin **within minutes to 4 hours** and most severe complications declare themselves **within the first 6 hours**. [Isbister and Bawaskar, NEJM 2014]",
        "Ask about **vomiting** (often the first systemic symptom), profuse sweating, excess salivation, restlessness, breathlessness, cough with frothy sputum and decreased urine. [Bawaskar, JAPI 2012]",
        "**Priapism** in a boy or man after a sting is a marker of **systemic (grade 2 or worse) envenoming**, not a local effect. [Bawaskar, JAPI 2012]",
        "Record **time of sting, site, the scorpion's colour and size**, first aid already given (tourniquet, incision, native remedies) and any drugs given elsewhere, especially **atropine**. [Bawaskar, JAPI 2012]",
        "**Atypical presentations**: a child brought only for irritability and vomiting with an unknown sting; a young adult with chest pain and ECG changes mimicking MI; or sudden breathlessness hours after a 'minor' sting. [Isbister and Bawaskar, NEJM 2014]",
      ],
    },
    {
      heading: "Examination findings",
      points: [
        "**Sting site**: a tiny puncture with minimal redness; tenderness and hyperaesthesia; tapping the site worsens pain (**tap sign**, mainly in Centruroides stings). [Harrison 22e]",
        "**Autonomic signs**: sweating (often 'bathed in sweat'), salivation, lacrimation, **mydriasis** (or miosis early), piloerection, cold clammy extremities and priapism. [Bawaskar, JAPI 2012]",
        "**Cardiovascular**: tachycardia (or bradycardia early), **hypertension that may give way to hypotension**, gallop rhythm, arrhythmias and prolonged capillary refill. [Isbister and Bawaskar, NEJM 2014]",
        "**Respiratory**: tachypnoea, **bilateral basal crackles, pink frothy sputum** and falling SpO2 - pulmonary oedema, grade 3. [Bawaskar, JAPI 2012]",
        "**Neurological**: agitation, confusion, convulsions, hemiplegia (stroke) or coma - grade 4; **roving eyes, fasciculations and opsoclonus** suggest Centruroides, not Indian red scorpion. [Harrison 22e]",
        "Check **capillary glucose**: hyperglycaemia is common from catecholamine excess and usually settles without insulin as the storm resolves. [Bawaskar, JAPI 2012]",
        "Do the examination **every 30-60 minutes for the first 6 hours**: pulse, BP, extremity temperature, chest auscultation and SpO2 tell you the grade. [Isbister and Bawaskar, NEJM 2014]",
      ],
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Organophosphate poisoning**: also sweating, salivation and vomiting, but has **miosis, fasciculations, bradycardia and low cholinesterase**, and is treated with atropine - which harms a scorpion victim. [Harrison 22e]",
        "**Krait bite**: night bite while sleeping on the floor with **little local pain**, abdominal pain and later ptosis and paralysis - scorpion sting has **severe local pain and no paralysis**. [WHO SEARO 2016]",
        "**Viper bite**: marked swelling, blistering, bleeding and **non-clotting 20WBCT** - scorpion sting has no swelling and normal clotting. [WHO SEARO 2016]",
        "**Bee, wasp or ant sting anaphylaxis**: urticaria, angioedema, bronchospasm and **warm vasodilated shock** treated with IM adrenaline, versus cold vasoconstricted peripheries in scorpion envenoming. [WAO 2020]",
        "**Acute myocardial infarction or Takotsubo**: ECG and troponin may look identical; the history of a sting, young age and global (not regional) hypokinesia point to scorpion myocarditis. [Isbister and Bawaskar, NEJM 2014]",
        "**Centipede, spider (widow) or other arthropod**: painful bite with muscle cramps (latrodectism) but no catecholamine pulmonary oedema. [Harrison 22e]",
        "**Hypertensive emergency or phaeochromocytoma crisis**: similar adrenergic picture, but no sting history and slower onset. [Harrison 22e]",
      ],
    },
    {
      heading: "Investigations",
      points: [
        "Diagnosis is **clinical**; **no test should delay prazosin** in a patient with cold extremities or other systemic signs. [Bawaskar, JAPI 2012]",
        "**ECG in every systemic sting**: sinus tachycardia or bradycardia, **tall peaked T waves, ST elevation or depression, QTc prolongation**, ventricular ectopics, and MI-like patterns that reverse within days. [Isbister and Bawaskar, NEJM 2014]",
        "**Chest X-ray**: bilateral alveolar opacities of pulmonary oedema, sometimes asymmetric; cardiomegaly in severe myocarditis. [Bawaskar, JAPI 2012]",
        "**Bedside echocardiography**: **global LV hypokinesia and reduced ejection fraction**, usually reversible within days to a week; repeat to guide dobutamine. [Isbister and Bawaskar, NEJM 2014]",
        "**Troponin I/T and CK-MB** rise in myocarditis; high values mark grade 3 disease. [Isbister and Bawaskar, NEJM 2014]",
        "**Blood glucose** (hyperglycaemia), **serum potassium** (often low from catecholamine shift), creatinine, amylase (venom pancreatitis) and **ABG** (hypoxaemia, lactic acidosis) in grade 3-4. [Harrison 22e]",
        "**CT brain** for new focal deficit, seizures or coma, to find hypertensive haemorrhage or infarction. [Bawaskar, JAPI 2012]",
        "**20-minute whole blood clotting test** is normal and helps exclude a viper bite when the creature was not seen. [WHO SEARO 2016]",
      ],
    },
    {
      heading: "Management in OPD / primary care",
      points: [
        "**First aid**: reassure, wash the site, apply a **cold compress**, immobilise the limb; **no tourniquet, incision, suction or native remedies**. [Bawaskar, JAPI 2012]",
        "**Local pain**: infiltrate **2% lignocaine (plain) 1-2 mL at the sting site** or give a digital block, keeping within 3 mg/kg (US label 4.5 mg/kg); add **paracetamol 15 mg/kg (adult 1 g) orally**. [Bawaskar, JAPI 2012]",
        "**Grade 1**: analgesia and **observe for at least 6 hours** (longer in a child, a trunk sting or a red scorpion) with pulse, BP and extremity checks every 30-60 minutes. [Isbister and Bawaskar, NEJM 2014]",
        "**Prazosin for any systemic sign (grade 2+)**: **30 microgram/kg orally (adult 500 microgram)**, crushed and given by mouth or nasogastric tube; repeat after **3 hours** if not improving, then **every 6 hours** until extremities are warm and dry. [Bawaskar, JAPI 2012]",
        "Use **plain (immediate-release) prazosin 1 mg tablets**, split or crushed; extended-release (XL) tablets must not be crushed and have the wrong kinetics. [NLEM 2022]",
        "Keep the patient **supine for 1-2 hours after the first dose** because of first-dose postural hypotension; if BP falls, raise the legs and give IV saline. [Bawaskar, JAPI 2012]",
        "**Do not give atropine, beta-blockers, steroids, antihistamines or calcium** - none helps and atropine and beta-blockers worsen the storm. [Isbister and Bawaskar, NEJM 2014]",
        "**Refer every grade 2 or worse sting** after the first prazosin dose to a hospital with ECG, oxygen and ideally echo; send with a written note of grade, prazosin times and doses. [Bawaskar, JAPI 2012]",
        "A PHC or Ayushman Arogya Mandir can save lives by **giving the first prazosin dose before transfer** by 108 ambulance - delay to prazosin is the main preventable cause of death. [Bawaskar, JAPI 2012]",
      ],
    },
    {
      heading: "Management in IPD / emergency",
      points: [
        "**Admit**: every grade 2-4 sting, every child with systemic signs, and grade 1 with a red scorpion when observation at home is not possible; **ICU for grade 3-4**. [Isbister and Bawaskar, NEJM 2014]",
        "**Scorpion antivenom (SAV, equine F(ab')2 against M. tamulus, Haffkine)** added to prazosin in grade 2-3 speeds recovery; the 2011 randomised trial gave **3 vials (30 mL) IV** and resolution was faster (about **8 vs 17.7 hours**) with fewer prazosin doses. [Bawaskar, BMJ 2011]",
        "Give SAV **as early as possible** (benefit is greatest within the first hours) with **adrenaline drawn up** for anaphylaxis; **no skin test**. [Isbister and Bawaskar, NEJM 2014]",
        "**Pulmonary oedema with high or normal BP**: sit up, **oxygen to SpO2 94-98%**, **CPAP/NIV** early, prazosin, and **nitroglycerin infusion 5-20 microgram/min titrated** (or **sodium nitroprusside 0.3-5 microgram/kg/min**). [Bawaskar, JAPI 2012]",
        "**Pulmonary oedema with hypotension or low EF**: **dobutamine 5-15 microgram/kg/min**, then add prazosin once BP allows; noradrenaline only for refractory shock. [Isbister and Bawaskar, NEJM 2014]",
        "**Furosemide** only if fluid-overloaded - many patients are **volume-depleted** from vomiting and sweating, and diuresis then deepens shock. [Bawaskar, JAPI 2012]",
        "**Intubation and mechanical ventilation with PEEP** for refractory hypoxaemia, exhaustion, coma or seizures. [Isbister and Bawaskar, NEJM 2014]",
        "**Seizures**: midazolam 0.2 mg/kg IM (maximum 10 mg) or lorazepam 0.1 mg/kg IV, then CT brain and control of BP. [IAP STG 2022]",
        "**Monitoring**: pulse, BP, SpO2, respiratory rate, urine output and extremity temperature **hourly**; ECG at admission and 6 hours; glucose and potassium **6-hourly** in grade 3-4. [Isbister and Bawaskar, NEJM 2014]",
        "**End-point of prazosin**: warm dry peripheries, normal BP and pulse, no sweating and resolution of priapism - typically within **24 hours**. [Bawaskar, JAPI 2012]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Children**: highest risk; use **30 microgram/kg prazosin** (a 1 mg tablet dispersed in water and measured), observe at least 12-24 hours, and admit if any systemic sign. [Pandi, Arch Dis Child 2014]",
        "A JIPMER randomised trial in children found that **SAV plus prazosin gave faster recovery** than prazosin alone, supporting early antivenom in paediatric moderate-severe stings. [Pandi, Arch Dis Child 2014]",
        "**Pregnancy**: treat the mother exactly as a non-pregnant adult - prazosin and SAV are both acceptable because maternal shock is the main fetal threat; monitor fetal heart and uterine activity. [Harrison 22e]",
        "**Elderly and known heart disease**: lower threshold for admission; catecholamine surge can precipitate **acute coronary syndrome and atrial fibrillation**. [Isbister and Bawaskar, NEJM 2014]",
        "**Diabetes**: catecholamine hyperglycaemia may be marked; monitor glucose and use insulin only for persistent values above about 250 mg/dL. [Harrison 22e]",
        "**CKD**: no dose change for prazosin (hepatic metabolism); avoid nephrotoxins and watch fluids closely in pulmonary oedema. [BNF 2025]",
        "**Resource-limited setting**: prazosin is cheap, oral and on the NLEM - it is the life-saving drug even where antivenom, ICU and echo are absent. [NLEM 2022]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Pulmonary oedema** is the commonest cause of death, followed by **cardiogenic shock and arrhythmias**. [Bawaskar, JAPI 2012]",
        "**Myocarditis / stress cardiomyopathy** is usually fully reversible, with EF recovering over days. [Isbister and Bawaskar, NEJM 2014]",
        "**Stroke** (haemorrhagic or ischaemic), hypertensive encephalopathy and seizures in grade 4. [Bawaskar, JAPI 2012]",
        "**Acute pancreatitis**, hyperglycaemia, hypokalaemia, DIC and acute kidney injury in severe envenoming. [Harrison 22e]",
        "**Antivenom reactions**: early anaphylactoid reactions and **serum sickness 5-14 days later** (fever, rash, arthralgia), treated with antihistamine and prednisolone. [Isbister and Bawaskar, NEJM 2014]",
        "With early prazosin, **mortality is under 1%**; death is concentrated in children reaching hospital late or after atropine. [Bawaskar, JAPI 2012]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "**Refer immediately** (after first prazosin): any systemic sign, any child under 5 with a red scorpion sting, breathlessness, hypotension, ECG changes, seizures or altered sensorium. [Bawaskar, JAPI 2012]",
        "**Discharge criteria**: asymptomatic, warm peripheries, normal pulse and BP for at least 6 hours off prazosin, and normal ECG. [Isbister and Bawaskar, NEJM 2014]",
        "Patients with myocarditis need a **repeat echocardiogram** before discharge or at 1-2 weeks to document recovery of LV function. [Isbister and Bawaskar, NEJM 2014]",
        "Warn every antivenom recipient about **serum sickness in 1-2 weeks** and to return for fever, rash or joint pain. [Isbister and Bawaskar, NEJM 2014]",
        "**Medicolegal / documentation**: record time of sting, grade, drugs with times and the referral; snakebite topics cover MLC rules - see the Snake bite and scorpion sting topic. [MoHFW NAPSE 2024]",
      ],
    },
    {
      heading: "Prevention, counselling and programme link",
      points: [
        "**Shake out footwear, clothes and bedding** before use; wear boots and gloves when handling firewood, stones, bricks and dried crops. [Bawaskar, JAPI 2012]",
        "Sleep on a **raised cot away from walls**, plaster cracks in mud walls, and keep the area around the house clear of debris and stored wood. [Bawaskar, JAPI 2012]",
        "Use a **torch at night** and avoid walking barefoot in fields and around the house after dark. [Bawaskar, JAPI 2012]",
        "**Community message**: 'scorpion sting with vomiting, sweating or cold hands and feet - go to the health centre now for prazosin'; teach ASHAs to recognise systemic signs. [Bawaskar, JAPI 2012]",
        "Stock **prazosin 1 mg tablets** at every PHC, CHC and Ayushman Arogya Mandir in endemic districts, alongside ASV for snakebite. [NLEM 2022]",
        "There is **no separate national programme**; scorpion sting is handled under state emergency services and the Standard Treatment Workflows, unlike snakebite under NAPSE. [MoHFW NAPSE 2024]",
      ],
    },
    {
      heading: "Latest updates (2023-2026)",
      points: [
        "**Current consensus (unchanged through 2025)**: **prazosin is the cornerstone** for Indian red scorpion envenoming; antivenom is an adjunct that hastens recovery, not a replacement. [Harrison 22e]",
        "**Harrison 22nd edition (2025)** keeps alpha-1 blockade for the Mesobuthus cardiovascular syndrome and **Fab antivenom (Anascorp, FDA 2011)** for Centruroides neurotoxicity - the treatment depends on the species. [Harrison 22e]",
        "**Early SAV plus prazosin** in grade 2-3 is now standard where SAV is available, based on the adult (BMJ 2011) and paediatric (Arch Dis Child 2014) Indian trials. [Pandi, Arch Dis Child 2014]",
        "**NAPSE 2024** made snakebite notifiable and set a 2030 death-halving target but **does not cover scorpion sting**; scorpion care remains guided by ICMR Standard Treatment Workflows and IAP guidance. [MoHFW NAPSE 2024]",
        "**Early CPAP/NIV** for scorpion pulmonary oedema is now favoured over immediate intubation, in line with current acute heart failure practice. [ESC HF 2021, 2023 update]",
        "Older measures - **lytic cocktail, insulin-glucose infusion, routine steroids, nifedipine and atropine** - are no longer recommended. [Isbister and Bawaskar, NEJM 2014]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic question**: 'Clinical features and management of scorpion sting' - write the Bawaskar grading table and the prazosin regimen; that is half the marks. [Bawaskar, JAPI 2012]",
        "**Why prazosin?** Post-synaptic alpha-1 block reverses vasoconstriction and afterload, improves insulin secretion, and causes little reflex tachycardia because presynaptic alpha-2 is spared. [Bawaskar, JAPI 2012]",
        "**Why not atropine?** It unmasks the adrenergic storm and precipitates pulmonary oedema - the commonest wrong answer in the viva. [Bawaskar, JAPI 2012]",
        "**Name the scorpion**: Mesobuthus (now Hottentotta) tamulus, the Indian red scorpion; **name the doctor**: Dr H.S. Bawaskar of Mahad, Maharashtra, who introduced prazosin. [Bawaskar, JAPI 2012]",
        "**Common mistake**: sending a grade 2 patient home after local lignocaine because the pain settled - systemic signs can appear hours later. [Isbister and Bawaskar, NEJM 2014]",
        "**Priapism** in a stung child = systemic envenoming = prazosin now. [Bawaskar, JAPI 2012]",
      ],
    },
  ],
  tables: [
    {
      heading: "Bawaskar grading of Indian red scorpion sting",
      columns: ["Grade", "Features", "Treatment", "Where"],
      rows: [
        ["Grade 1 (local)", "Severe local pain, paraesthesia; no systemic signs", "Lignocaine 2% infiltration, paracetamol; observe 6 h (child 12-24 h)", "OPD / PHC"],
        ["Grade 2 (autonomic storm)", "Sweating, vomiting, salivation, priapism, cold extremities, tachy- or bradycardia, hypertension", "Prazosin 30 microgram/kg (adult 500 microgram) at 0 and 3 h then 6-hourly; SAV if available", "Give first dose, then admit"],
        ["Grade 3 (cardiovascular)", "Pulmonary oedema, hypotension, arrhythmia, myocarditis (ECG, troponin, echo)", "Prazosin, oxygen, CPAP, nitroglycerin or nitroprusside; dobutamine if hypotensive; SAV", "HDU / ICU"],
        ["Grade 4 (CNS / multi-organ)", "Agitation, seizures, coma, stroke, multi-organ failure with grade 3 features", "All of grade 3 plus ventilation, anticonvulsants, CT brain", "ICU"],
      ],
    },
    {
      heading: "Drugs in scorpion sting",
      columns: ["Drug", "Dose and route", "Duration / titration", "Key adverse effects / contraindications"],
      rows: [
        ["Lignocaine 2% (plain)", "1-2 mL infiltrated at sting site or digital block", "Single dose; repeat once if pain recurs, within 3 mg/kg (US label 4.5)", "Toxicity if overdosed; no adrenaline-containing solution in digits"],
        ["Paracetamol", "15 mg/kg (adult 1 g) orally", "6-hourly as needed", "Hepatotoxicity above maximum daily dose"],
        ["Prazosin (immediate-release)", "30 microgram/kg (adult 500 microgram) orally or via NG tube", "Repeat at 3 h if not better, then 6-hourly until peripheries warm and dry (usually within 24 h)", "First-dose postural hypotension - keep supine; do not use XL tablets"],
        ["Scorpion antivenom (SAV, F(ab')2)", "3 vials (30 mL) IV diluted in saline (trial dose)", "Single course, as early as possible in grade 2-3", "Anaphylaxis (adrenaline ready), serum sickness at 5-14 days"],
        ["Nitroglycerin", "5-20 microgram/min IV infusion, titrated", "Until pulmonary oedema settles; stop if SBP under 90 mmHg", "Hypotension, headache"],
        ["Sodium nitroprusside", "0.3-5 microgram/kg/min IV, protected from light", "Short term in hypertensive pulmonary oedema", "Hypotension, cyanide toxicity with prolonged use"],
        ["Dobutamine", "5-15 microgram/kg/min IV infusion", "Titrate to BP, perfusion and echo EF", "Tachyarrhythmia; correct hypovolaemia first"],
        ["Midazolam", "0.2 mg/kg IM (max 10 mg) or 0.1 mg/kg IV", "Repeat once for seizures", "Respiratory depression"],
        ["Atropine / beta-blockers", "Not indicated", "Avoid", "Worsen adrenergic storm and pulmonary oedema"],
      ],
    },
    {
      heading: "Differential diagnosis of a sting or bite with autonomic features",
      columns: ["Condition", "Shared features", "Discriminating features", "Key treatment"],
      rows: [
        ["Scorpion sting (red scorpion)", "Sweating, vomiting, salivation", "Severe local pain, cold peripheries, priapism, hypertension, pulmonary oedema; normal 20WBCT", "Prazosin, SAV"],
        ["Organophosphate poisoning", "Sweating, salivation, vomiting", "Miosis, fasciculations, bronchorrhoea, bradycardia, low cholinesterase, smell of pesticide", "Atropine, oximes"],
        ["Krait bite", "Night bite, abdominal pain, vomiting", "Painless bite, ptosis, descending paralysis", "ASV, ventilation"],
        ["Viper bite", "Pain at site, vomiting", "Swelling, bleeding, non-clotting 20WBCT, AKI", "ASV"],
        ["Hymenoptera anaphylaxis", "Sting, collapse, breathlessness", "Urticaria, angioedema, wheeze, warm hypotension", "IM adrenaline"],
        ["Acute MI / Takotsubo", "Chest pain, ECG change, troponin rise", "No sting; regional wall-motion abnormality in MI", "ACS pathway"],
      ],
    },
    {
      heading: "Investigations and what they mean",
      columns: ["Test", "When", "Abnormal finding", "Significance"],
      rows: [
        ["ECG", "Every systemic sting; repeat at 6 h", "Tall T waves, ST changes, QTc prolongation, ectopics", "Myocardial involvement; grade 3"],
        ["Chest X-ray", "Breathlessness, crackles, low SpO2", "Bilateral alveolar opacities", "Pulmonary oedema"],
        ["Echocardiography", "Grade 3, hypotension", "Global LV hypokinesia, low EF", "Guides dobutamine; usually reversible"],
        ["Troponin / CK-MB", "Grade 3, ECG changes", "Elevated", "Myocarditis"],
        ["Glucose, potassium", "All systemic stings", "Hyperglycaemia, hypokalaemia", "Catecholamine excess"],
        ["ABG, lactate", "Grade 3-4", "Hypoxaemia, metabolic acidosis", "Need for NIV or ventilation"],
        ["20WBCT", "Unknown creature", "Normal (clots)", "Argues against viper bite"],
        ["CT brain", "Seizure, focal deficit, coma", "Haemorrhage or infarct", "Grade 4"],
      ],
    },
    {
      heading: "Scorpion grading systems compared",
      columns: ["System", "Region / species", "Stages", "Main toxicity"],
      rows: [
        ["Bawaskar", "India - Mesobuthus tamulus", "Grade 1-4", "Cardiovascular (autonomic storm, pulmonary oedema)"],
        ["Abroug", "North Africa - Androctonus, Buthus", "Class I-III", "Cardiovascular and CNS"],
        ["Curry (Centruroides)", "USA, Mexico - Centruroides", "Grade I-IV", "Neuromuscular (roving eyes, fasciculations)"],
      ],
    },
  ],
  redFlags: [
    "Cold, clammy extremities or profuse sweating after a sting - systemic envenoming, give prazosin now.",
    "Priapism in a stung boy or man.",
    "Breathlessness, basal crackles, pink frothy sputum or SpO2 under 94%.",
    "Hypotension, gallop rhythm, arrhythmia or ECG changes.",
    "Seizures, confusion, focal weakness or coma.",
    "Any child under 5 stung by a red scorpion, even if only in pain.",
    "Patient already given atropine elsewhere.",
  ],
  pearls: [
    "Indian red scorpion = Mesobuthus (Hottentotta) tamulus; danger = autonomic storm, death = pulmonary oedema.",
    "Prazosin 30 microgram/kg (adult 500 microgram), repeat at 3 h, then 6-hourly till peripheries are warm and dry.",
    "Never atropine - it unleashes the adrenergic storm.",
    "Cold extremities are the switch from grade 1 to grade 2.",
    "Antivenom plus prazosin recovers faster than prazosin alone (BMJ 2011; Arch Dis Child 2014).",
    "Little swelling, severe pain: scorpion; marked swelling, bleeding: viper; painless with paralysis: krait.",
    "Pulmonary oedema with good BP: vasodilator; with low BP: dobutamine; diuretics only if overloaded.",
    "Bawaskar of Mahad cut scorpion mortality from about 30% to under 1% with prazosin.",
  ],
  mcqs: [
    {
      id: "emergency-scorpion-sting-q1",
      stem: "A 7-year-old boy from Konkan is brought 2 hours after a red scorpion sting on the foot. He is vomiting, sweating profusely, has priapism, cold extremities, pulse 140/min and BP 140/90 mmHg. Chest is clear. Which is the most appropriate drug to give now?",
      options: [
        "Atropine 0.02 mg/kg IV",
        "Oral prazosin 30 microgram/kg",
        "Propranolol 0.5 mg/kg orally",
        "IV hydrocortisone and chlorpheniramine",
      ],
      answer: 1,
      explanation:
        "This is grade 2 (autonomic storm) envenoming by the Indian red scorpion, and oral prazosin 30 microgram/kg, repeated at 3 hours and then 6-hourly, reverses the alpha-1 mediated vasoconstriction. Atropine blocks the cholinergic component and unmasks the adrenergic storm, propranolol leaves alpha vasoconstriction unopposed and depresses the myocardium, and steroids with antihistamines have no role.",
      difficulty: "easy",
    },
    {
      id: "emergency-scorpion-sting-q2",
      stem: "The principal molecular action of Mesobuthus tamulus venom that produces the autonomic storm is:",
      options: [
        "Irreversible inhibition of acetylcholinesterase",
        "Blockade of presynaptic acetylcholine release",
        "Delayed inactivation of voltage-gated sodium channels",
        "Direct agonism of cardiac beta-1 receptors",
      ],
      answer: 2,
      explanation:
        "Scorpion alpha-toxins delay sodium channel inactivation, so autonomic nerve endings and the adrenal medulla depolarise persistently and release catecholamines and acetylcholine. Cholinesterase inhibition is the mechanism of organophosphates, blockade of presynaptic acetylcholine release is the krait beta-bungarotoxin mechanism, and the venom does not itself act as a beta agonist.",
      difficulty: "moderate",
    },
    {
      id: "emergency-scorpion-sting-q3",
      stem: "A 30-year-old man stung by a scorpion 5 hours ago has pink frothy sputum, bilateral crackles, SpO2 86% on air, BP 78/50 mmHg and cold peripheries. Echo shows global LV hypokinesia with EF 25%. Besides oxygen and ventilatory support, the best immediate drug is:",
      options: [
        "Dobutamine infusion 5-15 microgram/kg/min",
        "Sodium nitroprusside infusion",
        "IV furosemide 80 mg",
        "Sublingual nifedipine",
      ],
      answer: 0,
      explanation:
        "Grade 3 scorpion envenoming with cardiogenic shock from catecholamine myocarditis needs inotropic support with dobutamine, adding prazosin once BP allows. Nitroprusside and nifedipine are vasodilators that would deepen hypotension, and a large furosemide dose is unsafe because these patients are often volume-depleted from vomiting and sweating.",
      difficulty: "moderate",
    },
    {
      id: "emergency-scorpion-sting-q4",
      stem: "In the randomised trial published in the BMJ in 2011 comparing scorpion antivenom plus prazosin with prazosin alone for Indian red scorpion sting, the main finding was:",
      options: [
        "Antivenom alone was superior to prazosin alone for mortality",
        "Adding antivenom gave no benefit and more anaphylaxis",
        "Prazosin alone was faster in resolving the autonomic storm",
        "Adding antivenom led to faster resolution of the clinical syndrome",
      ],
      answer: 3,
      explanation:
        "Bawaskar's BMJ 2011 trial showed that scorpion antivenom added to prazosin resolved the syndrome faster (about 8 versus 17.7 hours) and reduced prazosin doses. The trial did not test antivenom alone, did not show more harm than benefit from antivenom, and prazosin alone was the slower arm, so the other choices invert the finding.",
      difficulty: "hard",
    },
    {
      id: "emergency-scorpion-sting-q5",
      stem: "Which feature best distinguishes a scorpion sting from a common krait bite in a child bitten at night while sleeping on the floor?",
      options: [
        "Vomiting and abdominal pain",
        "Severe local pain at the site with no paralysis",
        "Normal 20-minute whole blood clotting test",
        "Presentation within a few hours of the bite",
      ],
      answer: 1,
      explanation:
        "Scorpion stings cause immediate severe burning local pain with autonomic features but no paralysis, whereas krait bites are almost painless and produce ptosis and descending paralysis. Vomiting and abdominal pain occur in both, the clotting test is normal in both because neither is haemotoxic, and both can present within hours.",
      difficulty: "easy",
    },
  ],
  theory: [
    {
      id: "emergency-scorpion-sting-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "Describe the pathophysiology, clinical grading and management of Indian red scorpion sting envenomation. Add a note on the role of prazosin and scorpion antivenom.",
      openingLines: [
        "Scorpion sting envenomation in India is mainly due to Mesobuthus (Hottentotta) tamulus, whose venom delays sodium channel inactivation and causes an autonomic storm of catecholamines and acetylcholine.",
        "Death is from catecholamine myocarditis and pulmonary oedema; early oral prazosin has reduced mortality from about 30% to under 1%.",
      ],
      answer: [
        {
          heading: "Epidemiology and species",
          points: [
            "About 1.2 million stings and over 3000 deaths a year worldwide; Indian hotspots are Konkan, Saurashtra, Rajasthan and South India.",
            "Indian red scorpion (Mesobuthus tamulus) causes severe envenoming; black scorpions mostly local pain.",
            "Children have the most severe disease.",
          ],
        },
        {
          heading: "Pathophysiology",
          points: [
            "Alpha-toxins delay sodium channel inactivation; potassium-channel toxins prolong depolarisation.",
            "Massive release of catecholamines and acetylcholine: early cholinergic, then dominant adrenergic phase.",
            "Alpha-1 vasoconstriction, raised afterload and catecholamine myocarditis lead to LV failure and pulmonary oedema.",
            "Hyperglycaemia from suppressed insulin secretion; hypertension can cause stroke.",
          ],
        },
        {
          heading: "Clinical features and Bawaskar grading",
          points: [
            "Grade 1: severe local pain and paraesthesia only.",
            "Grade 2: autonomic storm - sweating, vomiting, salivation, priapism, cold extremities, hypertension.",
            "Grade 3: pulmonary oedema, hypotension, arrhythmia, myocarditis.",
            "Grade 4: CNS involvement (seizures, coma, stroke) or multi-organ failure.",
          ],
        },
        {
          heading: "Investigations",
          points: [
            "ECG (tall T, ST changes, QTc prolongation), chest X-ray, echo (global hypokinesia), troponin.",
            "Glucose, potassium, ABG; CT brain if focal signs; 20WBCT normal.",
          ],
        },
        {
          heading: "Management by grade",
          points: [
            "First aid: cold compress, no tourniquet or incision; 2% lignocaine infiltration and paracetamol for pain.",
            "Grade 1: observe at least 6 hours (child longer).",
            "Grade 2: prazosin 30 microgram/kg (adult 500 microgram) orally, repeat at 3 h, then 6-hourly until peripheries warm; SAV if available.",
            "Grade 3: oxygen, CPAP, nitroglycerin or nitroprusside if BP adequate; dobutamine if hypotensive; ICU.",
            "Grade 4: ventilation, anticonvulsants, BP control, CT brain.",
            "Avoid atropine, beta-blockers, steroids, routine diuretics.",
          ],
        },
        {
          heading: "Role of prazosin and antivenom",
          points: [
            "Prazosin: post-synaptic alpha-1 blocker; reduces afterload, reverses insulin suppression, little reflex tachycardia.",
            "SAV (equine F(ab')2, Haffkine): added early to prazosin, faster recovery (BMJ 2011, Arch Dis Child 2014).",
            "Antivenom cannot reverse catecholamine damage already done - early use matters.",
          ],
        },
        {
          heading: "Prevention",
          points: [
            "Shake footwear and bedding, use torch and boots, raised cots, clear debris.",
            "Stock prazosin at every PHC and give the first dose before referral.",
          ],
        },
      ],
      mustDraw: [
        "Flow chart: venom - sodium channel opening - catecholamine and acetylcholine release - vasoconstriction and myocarditis - pulmonary oedema",
        "Bawaskar grading table with treatment for each grade",
      ],
      markSplit: [
        { part: "Epidemiology and species", marks: 1 },
        { part: "Pathophysiology with flow chart", marks: 2 },
        { part: "Grading and clinical features", marks: 2 },
        { part: "Investigations", marks: 1 },
        { part: "Management by grade", marks: 2 },
        { part: "Prazosin and antivenom", marks: 1.5 },
        { part: "Prevention", marks: 0.5 },
      ],
      keywords: ["Mesobuthus tamulus", "autonomic storm", "Bawaskar grading", "prazosin", "scorpion antivenom", "pulmonary oedema", "atropine contraindicated"],
    },
    {
      id: "emergency-scorpion-sting-t2",
      paper: "II",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on the use of prazosin in scorpion sting.",
      openingLines: [
        "Prazosin is a selective post-synaptic alpha-1 adrenergic blocker and the cornerstone drug for systemic Indian red scorpion envenoming.",
        "It reverses the catecholamine-driven vasoconstriction and afterload that cause pulmonary oedema, and is cheap, oral and available at every PHC.",
      ],
      answer: [
        {
          heading: "Mechanism",
          points: [
            "Blocks post-synaptic alpha-1 receptors: reduces arteriolar and venous tone, afterload and preload.",
            "Spares presynaptic alpha-2, so little reflex tachycardia.",
            "Reverses catecholamine suppression of insulin secretion.",
          ],
        },
        {
          heading: "Indication",
          points: [
            "Any systemic sign (Bawaskar grade 2 or worse): sweating, vomiting, priapism, cold extremities, hypertension, pulmonary oedema.",
          ],
        },
        {
          heading: "Dose and regimen",
          points: [
            "30 microgram/kg (adult 500 microgram) orally or by NG tube.",
            "Repeat at 3 hours if not improving, then 6-hourly until peripheries warm and dry.",
            "Use immediate-release 1 mg tablets, not XL.",
          ],
        },
        {
          heading: "Cautions",
          points: [
            "First-dose postural hypotension: keep supine; fluids if BP falls.",
            "In hypotension with low EF, start dobutamine first and add prazosin when BP allows.",
            "Never combine with atropine; avoid beta-blockers.",
          ],
        },
        {
          heading: "Evidence",
          points: [
            "Konkan mortality fell from about 30% to under 1% after prazosin (Bawaskar).",
            "Antivenom plus prazosin gives faster recovery than prazosin alone (BMJ 2011).",
          ],
        },
      ],
      mustDraw: ["Mechanism diagram: catecholamine surge - alpha-1 receptor - vasoconstriction, blocked by prazosin"],
      markSplit: [
        { part: "Mechanism", marks: 1.5 },
        { part: "Indication and dose", marks: 1.5 },
        { part: "Cautions", marks: 1 },
        { part: "Evidence", marks: 1 },
      ],
      keywords: ["prazosin", "alpha-1 blocker", "first-dose hypotension", "Bawaskar", "30 microgram/kg"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 - Disorders caused by venomous arthropod stings and bites",
    "Isbister GK, Bawaskar HS. Scorpion envenomation. N Engl J Med 2014;371:457-463",
    "Bawaskar HS, Bawaskar PH. Scorpion sting: update. J Assoc Physicians India 2012;60:46-55",
    "Bawaskar HS, Bawaskar PH. Efficacy and safety of scorpion antivenom plus prazosin compared with prazosin alone for venomous scorpion (Mesobuthus tamulus) sting: randomised open label clinical trial. BMJ 2011;342:c7136",
    "Pandi K, Krishnamurthy S, et al. Efficacy of scorpion antivenom plus prazosin versus prazosin alone for Mesobuthus tamulus scorpion sting envenomation in children: a randomised controlled trial. Arch Dis Child 2014",
    "Chippaux JP, Goyffon M. Epidemiology of scorpionism: a global appraisal. Acta Tropica 2008",
    "Indian Academy of Pediatrics Standard Treatment Guidelines, 2022 - Scorpion sting",
    "National List of Essential Medicines (NLEM), MoHFW, 2022; National Action Plan for Prevention and Control of Snakebite Envenoming (NAPSE), MoHFW, 2024",
  ],
});

export default topics;
