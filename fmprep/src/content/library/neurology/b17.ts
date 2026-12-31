import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "neurology-stroke-thrombolysis-thrombectomy",
  title: "Thrombolysis and Thrombectomy: Eligibility and After-Care",
  frequency: "core",
  oneLiner:
    "**Reperfusion therapy** reopens the blocked artery in ischaemic stroke before the penumbra dies: **IV tenecteplase or alteplase within 4.5 hours** of last known well for a disabling deficit after CT excludes blood, and **mechanical thrombectomy up to 24 hours** for a selected large-vessel occlusion, followed by **BP under 180/105 mmHg, no antithrombotic for 24 hours and a repeat scan**.",
  keywords: [
    "thrombolysis",
    "thrombectomy",
    "endovascular therapy",
    "EVT",
    "tenecteplase",
    "alteplase",
    "rtPA",
    "door-to-needle time",
    "last known well",
    "wake-up stroke",
    "ASPECTS",
    "NIHSS",
    "large vessel occlusion",
    "basilar occlusion",
    "symptomatic intracranial haemorrhage",
    "orolingual angio-oedema",
    "drip and ship",
    "hub and spoke",
    "telestroke",
  ],
  sections: [
    {
      heading: "Definition, benefit and Indian picture",
      points: [
        "**IV thrombolysis (IVT)** dissolves the clot with a tissue plasminogen activator; **mechanical thrombectomy (EVT)** removes it through an arterial catheter with a stent retriever or aspiration. [Standard teaching]",
        "Recognition, FAST-type screening and first-hour care are in the **Acute stroke** topic; this topic covers who is eligible, how to give treatment and what to watch afterwards. [Standard teaching]",
        "**Benefit falls with every minute**: a typical large-vessel stroke destroys about **1.9 million neurons a minute**, so the same patient does better at 60 minutes than at 240. [Standard teaching]",
        "Number needed to treat for an excellent outcome with alteplase is about **10 within 3 hours** and about **20 at 3-4.5 hours**. [Standard teaching]",
        "Early thrombectomy for large-vessel occlusion is far stronger: about **1 in 5 to 1 in 7** treated patients gains functional independence. [Standard teaching]",
        "Lysis does **not** reduce early death; it reduces disability. Say this honestly during consent. [Standard teaching]",
        "Conference and review figures put the thrombolysis rate in India at **about 1% of strokes or less**; late arrival, cost and lack of CT-ready hospitals are the usual reasons. [Indian stroke reviews; approximate]",
      ],
    },
    {
      heading: "How the treatment works",
      points: [
        "Occlusion produces a **core** (flow so low that cells die within minutes) surrounded by the **penumbra** (silent but alive, kept going by collaterals). Reperfusion saves the penumbra only. [Standard teaching]",
        "**Alteplase** converts fibrin-bound plasminogen to **plasmin**; its short half-life of about **5 minutes** is why it needs a bolus and a 60-minute infusion. [Standard teaching]",
        "**Tenecteplase** is modified alteplase: more **fibrin-specific**, resistant to PAI-1 and with a half-life of about **20 minutes**, so **one bolus** is enough. [Standard teaching]",
        "A **long clot in a large artery** (terminal ICA, proximal M1) dissolves poorly with a drug, which is why thrombectomy is needed even after correct lysis. [Standard teaching]",
        "**Good collaterals** make some patients slow progressors; imaging finds them, and they are the people who benefit at 6-24 hours. [Standard teaching]",
        "Ischaemia damages the **blood-brain barrier**; restored flow at high pressure through leaky vessels causes **haemorrhagic transformation** - the reason for strict BP limits. [Standard teaching]",
        "Plasmin also releases **bradykinin**; ACE inhibitors block its breakdown, which explains **orolingual angio-oedema**, often on the side opposite the infarct. [Standard teaching]",
      ],
    },
    {
      heading: "Time windows: which clock applies",
      points: [
        "Start the clock at **last known well**, not when symptoms were found. For a wake-up stroke this is bedtime or the last time seen normal. [Standard teaching]",
        "**0-4.5 hours, disabling deficit**: give **tenecteplase or alteplase**; the 2026 guideline accepts either drug. [AHA/ASA 2026]",
        "**Unknown onset or 4.5-9 hours**: lysis is supported in selected patients using **advanced imaging** (DWI-FLAIR mismatch on MRI, or perfusion mismatch). [AHA/ASA 2026]",
        "**Up to 24 hours**: lysis is an option only in carefully selected patients with salvageable tissue who will **not receive thrombectomy**. [AHA/ASA 2026, JAMA summary]",
        "**TRACE-III**: tenecteplase at 4.5-24 hours without planned thrombectomy raised excellent outcome from **24.2% to 33.0%**, with more symptomatic brain haemorrhage. [TRACE-III, NEJM 2024]",
        "**TIMELESS**: late tenecteplase was **neutral** when most patients (77%) went on to thrombectomy. [TIMELESS, NEJM 2024]",
        "**Thrombectomy**: 0-6 hours on simple imaging; **6-24 hours** in selected patients. [Standard teaching]",
      ],
    },
    {
      heading: "Who should get IV thrombolysis",
      points: [
        "Four conditions: **ischaemic stroke diagnosed clinically, disabling deficit, inside the window, and no blood on CT**. [Standard teaching]",
        "**Disabling** means it would stop the person working, walking, eating or communicating. Isolated **aphasia, hemianopia or a useless hand** counts even when the NIHSS is under 6. [Standard teaching]",
        "**Non-disabling minor deficit** (for example isolated sensory symptoms): lysis has not shown benefit; use **dual antiplatelet therapy** instead. [AHA/ASA 2026]",
        "**Age over 80 is not a bar** within 4.5 hours; frailty and prior disability need an individual decision. [Standard teaching]",
        "**Rapid improvement** to a non-disabling state means hold the drug; improvement that still leaves a disabling deficit means treat. [Standard teaching]",
        "**Seizure at onset** is not a bar if the remaining deficit is thought to be stroke and not Todd paresis. [Standard teaching]",
        "**Aspirin or dual antiplatelet use before the stroke** does not exclude lysis. [Standard teaching]",
      ],
    },
    {
      heading: "Contraindications in the current graded form",
      points: [
        "The 2026 guideline replaced one long list with **three grades**: benefit usually exceeds risk, **relative** and **absolute** contraindications. [AHA/ASA 2026]",
        "**Absolute** examples: blood on CT, **intra-axial brain tumour, infective endocarditis, aortic arch dissection, spinal cord injury within 3 months**, and amyloid antibody therapy or ARIA. [AHA/ASA 2026]",
        "**Relative** examples: **ischaemic stroke within 3 months, prior intracerebral haemorrhage**, major non-CNS surgery within 10 days, GI or urinary bleeding within 21 days, active cancer. [AHA/ASA 2026]",
        "**DOAC within 48 hours** is now a relative, not an absolute, contraindication: safety is unknown and the decision is individual. A district hospital should discuss with the hub and favour direct thrombectomy. [AHA/ASA 2026]",
        "**Coagulation limits** still used in practice: platelets under **100,000/mm3**, INR over **1.7**, aPTT over **40 seconds**. [Standard teaching]",
        "Do not wait for platelet or INR results unless there is **anticoagulant use, liver disease or a bleeding history**. **Dengue season** is a fair Indian reason to check platelets first. [Standard teaching]",
        "**Lumbar puncture within 7 days** is not an absolute contraindication, and do not wait for MRI to look for microbleeds. [AHA/ASA 2026]",
        "**Extensive clear hypodensity** on CT means dead tissue; lysis adds bleeding risk without benefit. [Standard teaching]",
      ],
    },
    {
      heading: "Who should get thrombectomy",
      points: [
        "Suspect large-vessel occlusion with **NIHSS 6 or more** or cortical signs: **gaze deviation, aphasia, neglect or hemianopia** with arm weakness. [Standard teaching]",
        "**Anterior circulation, 0-6 hours**: ICA or M1 occlusion, **NIHSS 6 or more, prestroke mRS 0-1, ASPECTS 3-10** - strongly recommended. [AHA/ASA 2026]",
        "**6-24 hours**: ICA or M1 occlusion with **ASPECTS 6 or more** and NIHSS 6 or more; larger cores (ASPECTS 3-5) are also treated in selected patients. [AHA/ASA 2026]",
        "**Very large core (ASPECTS 0-2)** within 6 hours is reasonable only if **under 80, NIHSS 6 or more, prestroke mRS 0-1 and no major mass effect**. [AHA/ASA 2026]",
        "**Basilar occlusion within 24 hours**: recommended with **NIHSS 10 or more, PC-ASPECTS 6 or more and prestroke mRS 0-1**; benefit is not well established at NIHSS 6-9. [AHA/ASA 2026]",
        "**Dominant proximal M2** within 6 hours is reasonable; **non-dominant M2, distal MCA, ACA and PCA** occlusions showed **no benefit**. [AHA/ASA 2026]",
        "If eligible for both, give the drug **and** transfer or puncture at once. **Never wait to see whether lysis works.** [AHA/ASA 2026]",
        "Centres without perfusion scanning can select with **plain CT ASPECTS** plus CT angiography. [AHA/ASA 2026]",
      ],
    },
    {
      heading: "Differential diagnosis: do not lyse a mimic",
      points: [
        "**Hypoglycaemia** is the one mimic that must be excluded in every patient; correct glucose and re-examine before any drug. [Standard teaching]",
        "**Todd paresis** follows a witnessed seizure and improves over minutes to hours; CT angiography without occlusion supports it. [Standard teaching]",
        "**Migraine aura** spreads gradually with positive symptoms (lights, tingling); stroke loss is sudden and negative. [Standard teaching]",
        "**Functional weakness** shows inconsistent power and a positive Hoover sign. [Standard teaching]",
        "**Aortic dissection** is the lethal trap: chest or back pain, pulse or BP difference between arms, new aortic regurgitation. Lysis can kill. [Standard teaching]",
        "**Infective endocarditis**: fever with a murmur and stroke; septic emboli bleed, so **no lysis**, but thrombectomy can be considered. [Standard teaching]",
        "Lysis of a mimic rarely bleeds (well under 1-2%), so **do not lose time** chasing certainty once glucose and CT are done. [Standard teaching]",
      ],
    },
    {
      heading: "Tests before treatment, and what must not delay it",
      points: [
        "Only two results are essential before lysis in most patients: **capillary glucose and non-contrast CT**. [Standard teaching]",
        "**ASPECTS** scores 10 regions of the MCA territory on CT; start at **10 and subtract 1** for each region with early ischaemic change. [Standard teaching]",
        "**CT angiography from arch to vertex** at the same sitting finds the occlusion; do not wait for creatinine, and do not hold lysis for it. [Standard teaching]",
        "**Hyperdense MCA sign** suggests an M1 clot; a **dense basilar** in a drowsy patient suggests basilar occlusion. [Standard teaching]",
        "Take blood for **CBC, INR, aPTT, creatinine, electrolytes and troponin** while the drug is being prepared, plus a pregnancy test when relevant. [Standard teaching]",
        "**ECG and chest X-ray** must not delay the needle unless dissection or infarction is suspected. [Standard teaching]",
        "Targets: **door-to-CT within 20-25 minutes; door-to-needle within 60 minutes, ideally 30**; door-to-groin within 90 minutes. [Standard teaching]",
      ],
    },
    {
      heading: "Giving the drug: dose and technique",
      points: [
        "**Tenecteplase 0.25 mg/kg, maximum 25 mg**, single IV bolus over about 5 seconds, is the internationally used stroke dose. [Standard teaching]",
        "**Indian label difference**: the dose licensed in India for acute stroke is **0.2 mg/kg** (maximum 20 mg) within 4.5 hours; the IRIS-TNK registry found it safe in routine use. [IRIS-TNK registry, JAHA 2024]",
        "In January 2024 the CDSCO expert panel **did not waive a local trial** for 0.25 mg/kg. Follow the product label and hospital protocol, and write down which dose was used. [CDSCO SEC 2024]",
        "**Alteplase 0.9 mg/kg, maximum 90 mg**: **10% as bolus over 1 minute, 90% over 60 minutes**. [Standard teaching]",
        "Worked example, 60 kg: tenecteplase **15 mg** at 0.25 mg/kg or **12 mg** at 0.2 mg/kg; alteplase **54 mg** = 5.4 mg bolus + 48.6 mg infusion. [Standard teaching]",
        "**Never use cardiac doses** (tenecteplase 30-50 mg) for stroke: doses of 0.4 mg/kg caused more brain haemorrhage. [Standard teaching]",
        "Flush tenecteplase with **saline only**; it precipitates in dextrose. Use a second line for BP drugs. [Standard teaching]",
        "Put in a **urinary catheter or nasogastric tube before** the drug only if essential; otherwise avoid them during and early after lysis. [Standard teaching]",
      ],
    },
    {
      heading: "Blood pressure limits",
      points: [
        "**Before lysis or thrombectomy: under 185/110 mmHg.** [Standard teaching]",
        "**For 24 hours after: under 180/105 mmHg.** [Standard teaching]",
        "**Labetalol 10-20 mg IV over 1-2 minutes**, may repeat once; or **nicardipine 5 mg/h**, raised by 2.5 mg/h every 5-15 minutes to 15 mg/h. [Standard teaching]",
        "If BP cannot be brought down with these steps, **do not lyse**. Avoid **sublingual nifedipine**: the fall is unpredictable and enlarges the infarct. [Standard teaching]",
        "Do not push systolic **under 140** after lysis: intensive lowering gave no benefit over under 180. [AHA/ASA 2026]",
        "After successful thrombectomy, aiming **under 140 systolic worsened outcome** in trials; keep it in the 140-180 range. [Standard teaching]",
        "**No reperfusion therapy planned**: leave BP alone up to **220/120** in the first 24-48 hours unless there is heart failure, dissection or another urgent reason. [Standard teaching]",
      ],
    },
    {
      heading: "The first 24 hours: monitoring and after-care",
      points: [
        "Admit to a **stroke unit or ICU**. Check BP and neurology **every 15 minutes for 2 hours, every 30 minutes for 6 hours, then hourly to 24 hours**. [Standard teaching]",
        "**No aspirin, clopidogrel, heparin or DVT-dose heparin for 24 hours** after lysis; use **intermittent pneumatic compression** for DVT prevention. [Standard teaching]",
        "**Repeat CT or MRI at 24 hours**; if there is no bleeding, start **aspirin 150-300 mg**. [Standard teaching]",
        "Keep **nil by mouth, including tablets**, until a swallow screen is passed. [Standard teaching]",
        "Avoid arterial punctures, central lines and IM injections during this period. [Standard teaching]",
        "**Glucose 140-180 mg/dL**; intensive control to **80-130 mg/dL is not recommended**. Treat fever over 38 C and keep SpO2 at 94% or more. [AHA/ASA 2026 for glucose; rest standard teaching]",
        "**After thrombectomy**: inspect the **groin or radial site**, check distal pulses, and suspect a **retroperitoneal bleed** with hypotension and flank pain. [Standard teaching]",
        "Contrast staining on early CT can look like blood; dual-energy CT or a repeat scan at 24 hours separates them. [Standard teaching]",
      ],
    },
    {
      heading: "Bleeding and angio-oedema: the two emergencies",
      points: [
        "**Symptomatic intracranial haemorrhage** affects roughly **2-7%**, mostly in the first 24-36 hours. [Standard teaching]",
        "Warning signs: **new headache, vomiting, sudden BP rise, falling GCS or worse deficit**. Stop alteplase and get **immediate CT**. [Standard teaching]",
        "Send CBC, INR, aPTT, **fibrinogen** and cross-match. Give **cryoprecipitate 10 units**, aiming for fibrinogen of at least **150 mg/dL**. [Standard teaching]",
        "**Tranexamic acid 1 g IV over 10 minutes** is an alternative when cryoprecipitate is not available; evidence for all reversal agents is weak. [Standard teaching]",
        "Higher risk: **older age, high NIHSS, late treatment, high glucose, high BP, large hypodensity and AF**. [Standard teaching]",
        "**Orolingual angio-oedema** occurs in about **1-5%**, more in ACE-inhibitor users. Look at the tongue during and for 2 hours after the drug. [Standard teaching]",
        "Treatment: **airway first**, stop alteplase and the ACE inhibitor, **methylprednisolone 125 mg IV plus an antihistamine IV**; if it progresses, **adrenaline 0.3 mg IM** or nebulised, and early intubation. [Standard teaching]",
        "**Malignant MCA oedema** peaks at day 2-5: refer for **decompressive hemicraniectomy within 48 hours**, best evidence at age 60 or below. [Standard teaching]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Pregnancy**: not an absolute bar. Lysis may be given for a disabling stroke when benefit exceeds the risk of uterine bleeding; thrombectomy with abdominal shielding is preferred for a large clot. [Standard teaching]",
        "**Children**: IV alteplase may be considered within 4.5 hours from **28 days to 18 years** with a disabling deficit; decide at a paediatric stroke centre. [AHA/ASA 2026]",
        "**Warfarin**: treat if INR is **1.7 or less**. Do not reverse a high INR just to allow lysis; go for thrombectomy. [Standard teaching]",
        "**Dabigatran**: idarucizumab 5 g IV can reverse it before lysis where stocked. [Standard teaching]",
        "**CKD or dialysis**: not a bar when aPTT is normal; heparin during recent dialysis can prolong it. [Standard teaching]",
        "**Recent myocardial infarction**: lysis is reasonable with a concurrent MI; watch for tamponade after a recent large STEMI. [Standard teaching]",
        "**Extracranial cervical dissection**: lysis is reasonably safe within 4.5 hours; intracranial dissection carries unknown risk. [Standard teaching]",
        "**Sickle cell disease** with stroke is not a bar to lysis in adults, but add exchange transfusion. [Standard teaching]",
      ],
    },
    {
      heading: "Referral: hub-and-spoke, drip-and-ship",
      points: [
        "**From a clinic or PHC without CT**: do not give aspirin or lower BP. Record last known well, glucose, BP and anticoagulant dose time, then move to the nearest **CT-equipped, stroke-ready** hospital by 108. [Standard teaching]",
        "**Spoke** = district hospital with CT and lytic; **hub** = neurologist, CT angiography, thrombectomy and neurosurgery. The hub reads images and advises by phone or video. [Standard teaching]",
        "**Himachal Pradesh** has run this since **2014**: 2 hub medical colleges, 17 district spokes without neurologists, scans by smartphone and **free tenecteplase**. [NHSRC summit 2025]",
        "**Andhra Pradesh** is extending free hub-and-spoke stroke treatment to more government hospitals. [Press report; confirm locally]",
        "**Drip and ship**: lyse at the spoke, then send for thrombectomy without waiting for a response. Tenecteplase suits this because **no infusion runs in the ambulance**. [Standard teaching]",
        "Aim for **door-in-door-out within 90 minutes** and send the CT and CTA images ahead. [Standard teaching]",
        "During transfer: BP every 15 minutes, **under 180/105**, watch GCS and tongue, carry labetalol, suction and airway kit. [Standard teaching]",
        "Check **PM-JAY or State scheme cover** early, but never delay the lytic for paperwork. [Standard teaching]",
      ],
    },
    {
      heading: "Consent, outcome and follow-up",
      points: [
        "Say it plainly: **it improves the chance of independence, about 1 in 20 may bleed into the brain, and delay removes the benefit**. [Standard teaching]",
        "If the patient cannot consent and no relative is available, **treat as an emergency in best interests** and document the reasoning. [Standard teaching]",
        "Strongest outcome predictors: **age, NIHSS, time to reperfusion, core size and prestroke function**. [Standard teaching]",
        "Good reperfusion is **TICI 2b-3**; failure or re-occlusion shows as no recovery or new worsening. [Standard teaching]",
        "Find the cause before discharge and start prevention - see the **Secondary prevention** topic. Start swallowing, mood and spasticity checks early. [Standard teaching]",
        "Review at **1-2 weeks, 6 weeks and 3 months** with modified Rankin score, BP and drug adherence. [Standard teaching]",
      ],
    },
    {
      heading: "Latest updates and viva angle",
      points: [
        "**January 2026**: AHA/ASA published a full new guideline that replaces the 2018 document and its 2019 update. [AHA/ASA 2026]",
        "Main changes: **either lytic accepted, larger cores and basilar clots treated, graded contraindications, first paediatric advice**. [AHA/ASA 2026]",
        "Classic question: **'A 60-year-old arrives 2 hours after right hemiplegia. How will you manage?'** Answer in order: glucose, CT, eligibility, BP, dose, monitoring, thrombectomy, transfer. [Standard teaching]",
        "Common error 1: giving **aspirin before CT** or within 24 hours of lysis. [Standard teaching]",
        "Common error 2: treating the **time of discovery** as onset in a wake-up stroke. [Standard teaching]",
        "Common error 3: mixing the numbers - **185/110 before, 180/105 after, 220/120 if no reperfusion**. [Standard teaching]",
      ],
    },
  ],
  tables: [
    {
      heading: "Drugs used around reperfusion",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Tenecteplase", "0.25 mg/kg IV, max 25 mg (Indian licensed stroke dose 0.2 mg/kg, max 20 mg)", "Single bolus over about 5 seconds", "Brain haemorrhage, angio-oedema; not compatible with dextrose"],
        ["Alteplase", "0.9 mg/kg IV, max 90 mg", "10% bolus over 1 min, 90% over 60 min", "Same; stop infusion if headache, vomiting or GCS falls"],
        ["Labetalol", "10-20 mg IV over 1-2 min", "Repeat once; then 2-8 mg/min infusion", "Asthma, heart block, bradycardia, decompensated heart failure"],
        ["Nicardipine", "5 mg/h IV infusion", "Up by 2.5 mg/h every 5-15 min, max 15 mg/h", "Tachycardia, headache; avoid in severe aortic stenosis"],
        ["Cryoprecipitate", "10 units IV", "Repeat if fibrinogen under 150 mg/dL", "Transfusion reactions, volume load"],
        ["Tranexamic acid", "1 g IV over 10 min", "Single dose when cryoprecipitate is unavailable", "Thrombosis, seizures; reduce in CKD"],
        ["Methylprednisolone", "125 mg IV", "Once for angio-oedema with an antihistamine", "High glucose; do not delay the airway"],
        ["Aspirin", "150-300 mg oral, nasogastric or rectal", "Start 24 h after lysis when repeat scan is clear", "Bleeding; give only after swallow screen"],
      ],
    },
    {
      heading: "Windows and selection",
      columns: ["Time from last known well", "Imaging needed", "Treatment"],
      rows: [
        ["0-4.5 h", "Plain CT without blood", "IV tenecteplase or alteplase if disabling; add thrombectomy if large clot"],
        ["Unknown onset or 4.5-9 h", "DWI-FLAIR or perfusion mismatch", "Lysis in selected patients"],
        ["Up to 24 h, thrombectomy not possible", "Large-vessel clot with salvageable tissue", "Lysis in carefully selected patients at an expert centre"],
        ["0-6 h, ICA or M1", "CT angiography, ASPECTS 3-10", "Thrombectomy"],
        ["6-24 h, ICA or M1", "ASPECTS 6 or more; selected larger cores", "Thrombectomy"],
        ["0-24 h, basilar", "NIHSS 10 or more, PC-ASPECTS 6 or more", "Thrombectomy"],
      ],
    },
    {
      heading: "Contraindications to lysis by grade",
      columns: ["Grade", "Examples", "What to do"],
      rows: [
        ["Absolute", "Blood on CT, extensive hypodensity, intra-axial tumour, infective endocarditis, aortic arch dissection, spinal cord injury within 3 months, severe coagulopathy, amyloid antibody therapy", "Do not lyse; ask about thrombectomy"],
        ["Relative", "DOAC within 48 h, ischaemic stroke within 3 months, prior brain haemorrhage, major surgery within 10 days, GI or urinary bleed within 21 days, active cancer", "Discuss with the hub; weigh disability against bleeding"],
        ["Correctable", "BP over 185/110, glucose under 50 mg/dL", "Correct, re-examine, then treat"],
        ["Not a bar", "Age over 80, antiplatelet use, seizure at onset with true stroke, INR 1.7 or less", "Treat if otherwise eligible"],
      ],
    },
    {
      heading: "Blood pressure numbers",
      columns: ["Situation", "Limit (mmHg)", "Reason"],
      rows: [
        ["Before lysis or thrombectomy", "Under 185/110", "Lower risk of brain haemorrhage"],
        ["24 h after either", "Under 180/105", "Leaky reperfused vessels"],
        ["After full recanalisation", "Avoid systolic under 140", "Intensive lowering worsened outcome"],
        ["No reperfusion therapy", "Treat only over 220/120", "Protect the penumbra"],
      ],
    },
    {
      heading: "Worsening in the first 24 hours",
      columns: ["Cause", "Clue", "First action"],
      rows: [
        ["Brain haemorrhage", "Headache, vomiting, BP surge, falling GCS", "Stop drug, CT, fibrinogen, cryoprecipitate"],
        ["Re-occlusion", "Improved, then same deficit returns", "Repeat CT angiography, call thrombectomy team"],
        ["Malignant oedema", "Large MCA stroke, drowsy at day 2-5, pupil change", "Neurosurgery for hemicraniectomy"],
        ["Angio-oedema", "Tongue or lip swelling, voice change", "Airway, steroid, antihistamine, adrenaline"],
        ["Seizure", "Jerking or unexplained low GCS", "Glucose, lorazepam, CT, EEG"],
        ["Systemic cause", "Hypoxia, fever, low glucose, low BP", "Correct at the bedside"],
      ],
    },
  ],
  redFlags: [
    "Any disabling focal deficit within 24 hours of last known well - send now to a CT-equipped stroke-ready hospital",
    "Gaze deviation, aphasia or neglect with arm weakness - likely large-vessel occlusion, needs thrombectomy centre",
    "Drowsiness with vertigo, diplopia, dysarthria or quadriparesis - basilar occlusion",
    "New headache, vomiting, BP surge or falling GCS after lysis - brain haemorrhage until CT",
    "Tongue or lip swelling during or after lysis - threatened airway",
    "Stroke with chest or back pain or unequal pulses - aortic dissection, do not lyse",
    "Stroke with fever and a new murmur - infective endocarditis, do not lyse",
    "Large MCA stroke with increasing drowsiness on day 2-5 - hemicraniectomy referral",
  ],
  pearls: [
    "**185 before, 180 after, 220 if neither** - the three BP numbers.",
    "**Glucose and CT** are the only two tests most patients need before the needle.",
    "**Tenecteplase: one bolus. Alteplase: 10% bolus, 90% over an hour.**",
    "**Lyse and ship together** - never watch for a response before arranging thrombectomy.",
    "**Disabling beats NIHSS**: a low score with aphasia still deserves lysis.",
    "**24-hour rule**: no antithrombotic, then scan, then aspirin.",
    "**ACE inhibitor + lysis = watch the tongue.**",
    "India: the licensed stroke dose of tenecteplase is **0.2 mg/kg**; international guidelines use **0.25 mg/kg**.",
    "**DOAC within 48 hours is now a relative contraindication** (AHA/ASA 2026).",
  ],
  mcqs: [
    {
      id: "neurology-stroke-thrombolysis-thrombectomy-q1",
      stem: "A 62-year-old man has aphasia and right hemiparesis for 2 hours. CT shows no blood, glucose is 130 mg/dL and BP is 204/116 mmHg. What is the best next step?",
      options: [
        "Give aspirin 300 mg and admit for observation",
        "Give IV labetalol, and lyse once BP is under 185/110 mmHg",
        "Give sublingual nifedipine, then start alteplase at once",
        "Withhold lysis because the presenting BP is a permanent contraindication",
      ],
      answer: 1,
      explanation:
        "High BP is a correctable barrier: IV labetalol or nicardipine to under 185/110 allows lysis inside the window. Sublingual nifedipine causes an uncontrolled fall, aspirin must wait until 24 hours after lysis, and BP is a contraindication only if it cannot be controlled.",
      difficulty: "easy",
    },
    {
      id: "neurology-stroke-thrombolysis-thrombectomy-q2",
      stem: "A district hospital lyses a patient with an M1 occlusion and NIHSS 16 at 90 minutes. The thrombectomy centre is one hour away. What should happen next?",
      options: [
        "Observe for one hour and transfer only if there is no improvement",
        "Repeat CT at 24 hours and then decide about transfer",
        "Start heparin infusion and transfer the next morning",
        "Transfer immediately without waiting for the response to lysis",
      ],
      answer: 3,
      explanation:
        "Eligible patients receive lysis and thrombectomy in rapid sequence; waiting to judge the effect of the drug loses penumbra. Heparin is prohibited for 24 hours after lysis, and a delayed decision at 24 hours would miss most of the benefit.",
      difficulty: "moderate",
    },
    {
      id: "neurology-stroke-thrombolysis-thrombectomy-q3",
      stem: "Forty minutes into an alteplase infusion a patient vomits, complains of severe headache and becomes drowsy. BP is 200/110 mmHg. What is the first action?",
      options: [
        "Stop the infusion and obtain an immediate CT head",
        "Complete the infusion and give ondansetron",
        "Give mannitol and continue the infusion",
        "Give aspirin for presumed re-occlusion",
      ],
      answer: 0,
      explanation:
        "Headache, vomiting, BP surge and falling consciousness during lysis mean intracranial haemorrhage until excluded, so the infusion stops first and CT follows. Continuing the drug enlarges the bleed, and aspirin worsens it; mannitol does not replace stopping the lytic.",
      difficulty: "easy",
    },
    {
      id: "neurology-stroke-thrombolysis-thrombectomy-q4",
      stem: "Which patient has the strongest guideline support for thrombectomy at 12 hours after onset?",
      options: [
        "Distal MCA branch occlusion with NIHSS 4",
        "Non-dominant M2 occlusion with NIHSS 5",
        "Basilar occlusion with NIHSS 14, PC-ASPECTS 8 and previously independent",
        "PCA occlusion with isolated hemianopia",
      ],
      answer: 2,
      explanation:
        "Basilar occlusion within 24 hours with NIHSS 10 or more, PC-ASPECTS 6 or more and good prior function has a strong recommendation in the 2026 AHA/ASA guideline. Trials of thrombectomy in distal, non-dominant M2 and PCA occlusions did not show benefit.",
      difficulty: "hard",
    },
    {
      id: "neurology-stroke-thrombolysis-thrombectomy-q5",
      stem: "A patient taking ramipril develops swelling of the tongue 30 minutes after IV alteplase was started. Which mechanism explains this?",
      options: [
        "IgE-mediated mast cell release caused by the contrast agent",
        "Haemorrhage into the tongue from low fibrinogen",
        "Hypoglossal nerve infarction with venous stasis",
        "Plasmin-driven bradykinin release with ACE-inhibitor blockade of its breakdown",
      ],
      answer: 3,
      explanation:
        "Plasmin generates bradykinin and ACE inhibitors prevent its degradation, causing orolingual angio-oedema. It is not a classic IgE reaction, which is why the airway takes priority over the drugs. Tongue bleeding and hypoglossal infarction do not produce rapid soft swelling.",
      difficulty: "moderate",
    },
  ],
  theory: [
    {
      id: "neurology-stroke-thrombolysis-thrombectomy-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question:
        "A 60-year-old hypertensive man reaches a district hospital 2 hours after sudden right hemiplegia and aphasia. Discuss eligibility for reperfusion therapy, how you will give it, and care in the next 24 hours.",
      openingLines: [
        "This is an acute left MCA-territory stroke inside the 4.5-hour window; the aim is to save the penumbra by rapid reperfusion.",
        "I would check glucose, obtain a non-contrast CT, lyse if eligible and arrange thrombectomy at the same time.",
      ],
      answer: [
        {
          heading: "Immediate assessment",
          points: [
            "ABC, **last known well**, NIHSS, weight, anticoagulant use.",
            "**Capillary glucose** and **non-contrast CT**; CT angiography in the same sitting.",
            "Send blood tests but do not wait unless a bleeding tendency is suspected.",
          ],
        },
        {
          heading: "Eligibility",
          points: [
            "Disabling deficit, under 4.5 hours, no blood on CT.",
            "Exclude absolute contraindications: haemorrhage, endocarditis, aortic dissection, intra-axial tumour, severe coagulopathy.",
            "Weigh relative ones: DOAC within 48 hours, recent stroke, recent surgery or bleeding.",
          ],
        },
        {
          heading: "Blood pressure and drug",
          points: [
            "Bring BP **under 185/110** with labetalol 10-20 mg IV or nicardipine 5-15 mg/h.",
            "**Tenecteplase 0.25 mg/kg (max 25 mg) bolus**; mention the Indian licensed dose of 0.2 mg/kg. Or **alteplase 0.9 mg/kg (max 90 mg)**, 10% bolus and the rest over 60 minutes.",
          ],
        },
        {
          heading: "Thrombectomy",
          points: [
            "ICA or M1 clot, NIHSS 6 or more, ASPECTS 3-10 within 6 hours; selected patients to 24 hours.",
            "Drip and ship; **do not wait for a response**.",
          ],
        },
        {
          heading: "Next 24 hours",
          points: [
            "Neurology and BP every 15 min for 2 h, 30 min for 6 h, then hourly; **under 180/105**.",
            "No antithrombotic for 24 hours; repeat scan, then aspirin.",
            "Swallow screen, glucose 140-180 mg/dL, pneumatic compression.",
          ],
        },
        {
          heading: "Complications",
          points: [
            "Brain haemorrhage: stop drug, CT, cryoprecipitate.",
            "Angio-oedema: airway, steroid, antihistamine, adrenaline.",
            "Malignant oedema: hemicraniectomy within 48 hours.",
          ],
        },
      ],
      mustDraw: ["Flow chart: glucose, CT, window, BP, lytic, CT angiography, thrombectomy, 24-hour care"],
      markSplit: [
        { part: "Assessment and eligibility", marks: 3 },
        { part: "BP control and drug dose", marks: 3 },
        { part: "Thrombectomy and transfer", marks: 2 },
        { part: "After-care and complications", marks: 2 },
      ],
      keywords: ["last known well", "tenecteplase", "185/110", "180/105", "thrombectomy", "24-hour CT"],
    },
    {
      id: "neurology-stroke-thrombolysis-thrombectomy-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on the hub-and-spoke model for acute stroke care in India.",
      openingLines: [
        "Hub-and-spoke stroke care links CT-equipped district hospitals (spokes) with a neurologist-led thrombectomy centre (hub).",
        "It brings thrombolysis to the patient because treatment is limited by time, not by drug supply alone.",
      ],
      answer: [
        {
          heading: "Structure",
          points: [
            "**Spoke**: CT, trained physician, lytic, BP drugs, monitoring bed.",
            "**Hub**: neurologist round the clock, CT angiography, thrombectomy, neurosurgery.",
            "Link: phone or video consultation with shared CT images.",
          ],
        },
        {
          heading: "Pathway",
          points: [
            "Community recognition and 108 pre-alert, CT at spoke, lysis on hub advice.",
            "**Drip and ship** for large-vessel occlusion; door-in-door-out within 90 minutes.",
          ],
        },
        {
          heading: "Indian example",
          points: [
            "Himachal Pradesh since 2014: 2 hubs, 17 spokes, smartphone images, free tenecteplase.",
          ],
        },
        {
          heading: "Barriers and the family physician's role",
          points: [
            "Late arrival, poor awareness, few CT-ready centres, cost, fear of bleeding.",
            "Teach stroke signs, know the nearest stroke-ready hospital, send a timed referral note, audit door-to-needle time.",
          ],
        },
      ],
      mustDraw: ["Diagram of PHC to spoke to hub with the time target on each arrow"],
      markSplit: [
        { part: "Structure", marks: 2 },
        { part: "Pathway", marks: 1 },
        { part: "Indian example and barriers", marks: 2 },
      ],
      keywords: ["telestroke", "drip and ship", "Himachal Pradesh", "door-to-needle"],
    },
  ],
  references: [
    "2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke, AHA/ASA, Stroke, 2026 (doi 10.1161/STR.0000000000000513)",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "TRACE-III: tenecteplase at 4.5 to 24 hours without thrombectomy, New England Journal of Medicine, 2024",
    "TIMELESS trial, New England Journal of Medicine, 2024",
    "IRIS-TNK registry of tenecteplase 0.2 mg/kg in India, Journal of the American Heart Association, 2024",
    "CDSCO Subject Expert Committee (Neurology and Psychiatry) recommendations, January 2024",
    "Himachal Pradesh Tele-stroke Project, 9th National Summit, NHSRC, 2025",
  ],
});

export default topics;
