import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "emergency-paraquat-aluminium-phosphide",
  title: "Aluminium Phosphide and Paraquat Poisoning",
  frequency: "common",
  oneLiner:
    "**Aluminium phosphide (AlP, 'celphos')** releases **phosphine gas**, which blocks **mitochondrial cytochrome c oxidase** and kills within 24 hours through **refractory cardiogenic shock, arrhythmia and severe metabolic acidosis**, while **paraquat** is a bipyridyl herbicide that **redox-cycles into superoxide**, is concentrated in the **alveolar epithelium** and kills through **multi-organ failure or progressive pulmonary fibrosis**; neither has an antidote, so care is **early decontamination, aggressive organ support and avoiding harm (no routine oxygen in paraquat)**.",
  keywords: [
    "aluminium phosphide",
    "AlP",
    "celphos",
    "Quickphos",
    "phosphine",
    "wheat pill",
    "rice tablet",
    "silver nitrate test",
    "paraquat",
    "Gramoxone",
    "bipyridyl herbicide",
    "diquat",
    "sodium dithionite test",
    "Proudfoot nomogram",
    "pulmonary fibrosis",
    "Fuller's earth",
    "pesticide self-poisoning",
    "zinc phosphide",
    "ECMO",
    "magnesium sulphate",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Aluminium phosphide** is a solid grain fumigant sold as **3 g tablets** (each releasing about **1 g of phosphine**) or 0.6 g pellets; it is called the **'wheat pill' or 'rice tablet'** and is a leading cause of **fatal suicidal poisoning in north India**. [Goldfrank 11e]",
        "The **fatal dose of AlP is about 150-500 mg**, so even part of one fresh 3 g tablet can kill; reported **case-fatality is 40-80%** in Indian and Iranian series, higher with fresh tablets. [Goldfrank 11e]",
        "**Paraquat dichloride** (commonly a **20% liquid concentrate**) is a non-selective contact herbicide; ingestion of **10-20 mL of the concentrate** can be fatal and the **case-fatality is 50-90%**. [Harrison 22e]",
        "**Pesticide self-poisoning** causes an estimated **one in five suicides worldwide**, concentrated in rural low- and middle-income countries where highly hazardous pesticides are stored at home. [WHO 2023]",
        "In India, **NCRB Accidental Deaths and Suicides in India** reports show that **about a quarter of suicides are by consuming poison**, mostly agricultural pesticides. [NCRB ADSI 2022]",
        "AlP poisoning clusters in **Punjab, Haryana, Rajasthan, Uttar Pradesh and Madhya Pradesh**, mirroring grain storage practice; paraquat poisoning is reported mainly from **south and east Indian** farming districts. [Indian ICU series]",
        "More than **70 countries, including the EU (2007)**, have banned paraquat; bans of highly hazardous pesticides are the single most effective population measure against pesticide suicide (Sri Lanka model). [WHO 2023]",
      ],
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Intentional self-poisoning** in young adults (15-35 years) after acute interpersonal or financial stress is by far the commonest setting for both poisons. [Harrison 22e]",
        "**Easy household access** (fumigant tablets stored with grain, herbicide stored at home) is the key modifiable risk factor; impulsive ingestion is common. [WHO 2023]",
        "**Accidental AlP exposure** occurs through **inhalation of phosphine** in fumigated godowns, railway wagons, ships and homes where tablets were placed in rooms (deaths of children sleeping in fumigated houses are reported). [Goldfrank 11e]",
        "**Freshness of the AlP tablet** matters: an unexposed tablet releases much more phosphine than one that has been exposed to moist air, and **exposed (grey-white powdery) tablets** carry a better prognosis. [Indian ICU series]",
        "Paraquat exposure is also seen through **dermal contact with concentrate** (prolonged contact on broken skin can be fatal) and **occupational spraying** with leaking equipment. [Goldfrank 11e]",
        "Underlying **depression, alcohol use disorder and previous self-harm** raise risk of fatal repeat attempts; every case needs a suicide-risk assessment once stable. [NSPS 2022]",
      ],
    },
    {
      heading: "Pathophysiology: why the signs and the treatment follow",
      points: [
        "AlP reacts with water and **gastric acid** (AlP + 3H2O = Al(OH)3 + PH3) to release **phosphine**, which is absorbed rapidly through the gut and lungs. [Goldfrank 11e]",
        "Phosphine **inhibits cytochrome c oxidase (complex IV)**, blocking oxidative phosphorylation; cells shift to anaerobic metabolism, producing **lactic acidosis** and ATP failure, worst in the **heart, lung, kidney and liver**. [Harrison 22e]",
        "Phosphine also **inhibits catalase and peroxidase** and generates **reactive oxygen species**, causing lipid peroxidation; this is the rationale for trials of **N-acetylcysteine** and other antioxidants. [Goldfrank 11e]",
        "**Direct myocardial toxicity** (toxic myocarditis, focal necrosis) plus **peripheral vasodilatation and capillary leak** produce **profound refractory hypotension** that responds poorly to fluids alone. [Harrison 22e]",
        "**Paraquat** undergoes **redox cycling**: it accepts an electron from NADPH, then passes it to oxygen, generating **superoxide** while regenerating itself, so small amounts cause massive oxidative injury and **NADPH depletion**. [Harrison 22e]",
        "The lung is targeted because **alveolar type I and II cells actively take up paraquat** through the **polyamine (putrescine) uptake system**, concentrating it many-fold over plasma. [Goldfrank 11e]",
        "Because more oxygen means more superoxide, **supplemental oxygen accelerates paraquat lung injury** - the reason oxygen is withheld unless the patient is hypoxaemic. [Goldfrank 11e]",
        "Lung injury evolves from an **early destructive alveolitis (days 1-4)** to a **proliferative fibrotic phase** over 1-3 weeks; paraquat is excreted by the kidney, and **proximal tubular injury** reduces its own clearance. [Harrison 22e]",
      ],
    },
    {
      heading: "Classification and severity grading",
      points: [
        "**AlP severity markers**: systolic BP under **90 mmHg**, **pH under 7.2** or bicarbonate under **15 mEq/L**, altered sensorium and need for ventilation each predict death. [Indian ICU series]",
        "Ingestion of a **fresh tablet**, **more than one tablet**, and **arrival after a long delay** are historical markers of a poor outcome. [Goldfrank 11e]",
        "**Paraquat by dose ingested** (of ion): **under 20 mg/kg** - mild, gut symptoms, usually survives; **20-40 mg/kg** - delayed pulmonary fibrosis, most die in **2-3 weeks**; **over 40 mg/kg** - fulminant multi-organ failure, death in **1-4 days**. [Goldfrank 11e]",
        "**Proudfoot nomogram**: survival is likely if plasma paraquat is below about **2.0 mg/L at 4 h, 0.6 mg/L at 6 h, 0.3 mg/L at 10 h, 0.16 mg/L at 16 h and 0.1 mg/L at 24 h**. [Proudfoot 1979]",
        "**SIPP (severity index of paraquat poisoning)** = hours from ingestion to treatment x plasma paraquat (mg/L); **under 10** usually survive, **10-50** die of lung fibrosis, **over 50** die of circulatory failure. [Goldfrank 11e]",
        "A **dark blue (navy) urine dithionite test** within 24 hours indicates a high body burden and poor prognosis; a faint blue suggests survival is possible. [Goldfrank 11e]",
      ],
    },
    {
      heading: "Clinical features: history",
      points: [
        "**AlP**: within minutes, **nausea, repeated vomiting, epigastric burning, thirst and restlessness**; the patient is often **conscious and oriented until late**, which misleads the team about severity. [Goldfrank 11e]",
        "**A garlic or rotten-fish odour** on breath or vomitus is characteristic of phosphine (absent in pure phosphine gas, present with commercial impurities). [Goldfrank 11e]",
        "**AlP inhalation** (fumigation) presents with cough, chest tightness, dyspnoea, headache and vomiting in several family members at once. [Goldfrank 11e]",
        "**Paraquat**: burning pain in the mouth, throat and abdomen, vomiting and diarrhoea within hours; the patient may then feel deceptively **well for days** before **progressive breathlessness** appears. [Harrison 22e]",
        "Ask for the **container, product name, concentration, amount, time of ingestion**, co-ingestants (alcohol, other pesticides) and whether vomiting occurred; the label decides the management. [AIIMS NPIC]",
        "Ask about **suicidal intent and prior attempts** after stabilisation; document the history for the **medicolegal case (MLC)** register. [NSPS 2022]",
      ],
    },
    {
      heading: "Examination findings",
      points: [
        "**AlP shock**: cold clammy skin, tachycardia, **hypotension refractory to fluids**, raised JVP or crackles when myocardial failure dominates. [Harrison 22e]",
        "**AlP ECG**: ST-T changes, **QTc prolongation, AV block, bundle branch block, atrial fibrillation, ventricular tachycardia and fibrillation**; rhythm changes over hours, so keep on a monitor. [Goldfrank 11e]",
        "**Kussmaul breathing** reflects severe metabolic acidosis; later **tachypnoea with crackles** suggests ARDS or cardiogenic pulmonary oedema. [Harrison 22e]",
        "**Paraquat mouth**: painful ulcers and a **whitish pseudomembrane on the tongue and pharynx ('paraquat tongue')** appear within 24-48 hours; dysphagia and odynophagia follow. [Goldfrank 11e]",
        "**Paraquat later**: oliguria (AKI at 24-72 h), jaundice from hepatocellular injury, then **rising respiratory rate, falling SpO2 and fine crackles** over days 3-14. [Harrison 22e]",
        "**Skin and nail** exposure to paraquat causes blistering, ulceration and nail discolouration or loss; **eye splashes** cause severe keratoconjunctivitis. [Goldfrank 11e]",
      ],
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Organophosphate poisoning**: miosis, salivation, bronchorrhoea, fasciculations and **low cholinesterase** - absent in AlP, which has a normal or large pupil and dry chest early. [Harrison 22e]",
        "**Zinc phosphide rodenticide** also releases phosphine but is **less toxic** and slower; **yellow phosphorus (3% rat paste)** causes a **hepatic failure picture on day 2-4** with luminous, garlicky vomit. [Goldfrank 11e]",
        "**Acute myocardial infarction with cardiogenic shock** can mimic AlP ECG changes and shock; the history, odour and silver nitrate test separate them. [Harrison 22e]",
        "**Septic or hypovolaemic shock** - look for fever, source and response to fluids; AlP shock is usually **fluid-refractory with acidosis out of proportion**. [Harrison 22e]",
        "**Diquat**: similar gut and kidney injury, but **no lung accumulation**; it causes **CNS toxicity and brainstem infarction** instead of pulmonary fibrosis. [Goldfrank 11e]",
        "**Glyphosate-surfactant herbicide**: commoner and far less lethal; shock and acidosis occur with large volumes, but there is **no progressive fibrosis**; **glufosinate** causes delayed seizures and coma. [Goldfrank 11e]",
        "**Corrosive ingestion**: oral burns resemble paraquat ulcers, but corrosives produce immediate drooling and stridor, and the urine dithionite test is negative (see the Corrosive and Hydrocarbon Ingestion topic). [Goldfrank 11e]",
      ],
    },
    {
      heading: "Investigations",
      points: [
        "**Silver nitrate test (AlP)**: filter paper soaked in **0.1 N silver nitrate** turns **black** on exposure to phosphine; testing **gastric aspirate** in a flask is more sensitive than testing breath. [Chugh 1989]",
        "**Urine sodium dithionite test (paraquat)**: add **1 mL of 1% sodium dithionite in 1 N sodium hydroxide to 10 mL urine**; a **blue colour** confirms paraquat (or diquat green); a negative test after 24 h makes significant ingestion unlikely. [Goldfrank 11e]",
        "**Arterial or venous blood gas with lactate** at arrival and every 4-6 hours; **pH under 7.2** and **bicarbonate under 15 mEq/L** mark severe AlP poisoning. [Indian ICU series]",
        "**12-lead ECG** and continuous monitoring; **bedside echocardiography** shows global LV hypokinesia and low ejection fraction in AlP toxic myocarditis. [Goldfrank 11e]",
        "**Capillary glucose, sodium, potassium, magnesium, calcium, urea, creatinine, LFT and CBC**; hypoglycaemia, hypo- or hypermagnesaemia and rising creatinine are common in AlP. [Harrison 22e]",
        "**Chest X-ray** at baseline and serially in paraquat (and in AlP with breathlessness): early clear fields, then ground-glass change, then fibrosis; **HRCT** shows evolving fibrosis. [Goldfrank 11e]",
        "**Plasma paraquat level** (where available, mainly reference laboratories) plotted on the **Proudfoot nomogram** gives the best prognostic estimate; in most Indian district hospitals the **urine dithionite test** stands in for it. [Goldfrank 11e]",
      ],
    },
    {
      heading: "Management in primary care and the first hour",
      points: [
        "Treat every suspected AlP or paraquat ingestion as **life-threatening even if the patient looks well**; give first aid and transfer by **108 ambulance** to a hospital with ICU, with the container. [AIIMS NPIC]",
        "**ABC and monitoring**: IV access, ECG, BP, SpO2 and glucose; **do not induce vomiting**, and keep the patient lying on the left side if drowsy. [ICMR STW]",
        "**AlP gastric decontamination** (within 1-2 hours, airway protected): many Indian units use **gastric lavage with potassium permanganate 1:10,000** to oxidise phosphine; evidence is limited and the effluent must be collected in a **closed container**. [Indian ICU series]",
        "Oral **coconut oil or liquid paraffin (about 50 mL)**, which reduces phosphine release, and **activated charcoal 1 g/kg (max 50 g)** have small supportive studies in AlP; neither should delay transfer. [Goldfrank 11e]",
        "**Paraquat decontamination**: give **activated charcoal 1-2 g/kg** or **Fuller's earth 1-2 g/kg** as a 15% suspension as early as possible (ideally within 1 hour); routine gastric lavage is not advised because of corrosive injury. [Goldfrank 11e]",
        "**Remove contaminated clothes and wash skin** with soap and water in both poisons; health workers wear gloves and **ventilate the room** in AlP, because phosphine off-gasses from vomitus. [Goldfrank 11e]",
        "**Do not give oxygen to a paraquat patient** unless **SpO2 is under 90%**; if needed, give the least oxygen that keeps SpO2 around 90%. [Goldfrank 11e]",
      ],
    },
    {
      heading: "Inpatient and ICU management",
      points: [
        "**AlP shock**: cautious fluid challenge guided by bedside echo or CVP (the heart is failing), then **noradrenaline** as first vasopressor, adding **dobutamine** for low output; avoid fluid overload because ARDS is common. [Harrison 22e]",
        "**AlP acidosis**: give **sodium bicarbonate** for pH under about 7.15 or bicarbonate under 15 mEq/L, and start **haemodialysis or CRRT** for refractory acidosis, hyperkalaemia or AKI. [Indian ICU series]",
        "**Magnesium sulphate** (for example **3 g IV over 3 hours, then 6 g/24 h for 3-5 days** in older Indian protocols) is widely used for arrhythmia; trials are conflicting, so give it at least to correct **low magnesium** and for torsades. [Goldfrank 11e]",
        "**IV N-acetylcysteine** in paracetamol-protocol doses reduced mortality and ventilation in a small RCT, and **glucose-insulin-potassium / high-dose insulin** improved myocardial function in small studies; both are reasonable adjuncts. [Goldfrank 11e]",
        "**VA-ECMO or intra-aortic balloon pump** can bridge reversible toxic myocarditis in refractory AlP shock; Indian and Iranian series report survival in patients otherwise expected to die. [ELSO 2023]",
        "**Paraquat**: maintain urine output with IV fluids, start **haemodialysis for AKI**; **charcoal haemoperfusion within 2-4 hours** may reduce plasma levels but has not shown a survival benefit. [Goldfrank 11e]",
        "**Immunosuppression in paraquat** (cyclophosphamide 15 mg/kg/day x 2 days with methylprednisolone 1 g/day x 3 days, then dexamethasone) is still used in some Asian units, but the **largest RCT (Sri Lanka, 2018) showed no survival benefit**; use only within a protocol. [Gawarammana 2018]",
        "**Palliative care** is part of paraquat management: patients with a very high body burden remain conscious for days, so plan **symptom control, family counselling and comfort** early. [Goldfrank 11e]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Pregnancy**: maternal resuscitation comes first; phosphine and paraquat cross the placenta, and fetal loss is high; involve obstetrics, and left lateral tilt after 20 weeks. [Goldfrank 11e]",
        "**Children**: accidental AlP exposure is usually **inhalational in fumigated homes**; even a small paraquat ingestion (a mouthful of concentrate) can be fatal in a child. [Goldfrank 11e]",
        "**Elderly and cardiac patients** tolerate AlP myocardial depression poorly; arrhythmia and pulmonary oedema develop early, so restrict fluids and monitor closely. [Harrison 22e]",
        "**CKD**: paraquat clearance depends on the kidney, so pre-existing CKD worsens prognosis; dialysis supports but does not remove enough paraquat to change outcome. [Goldfrank 11e]",
        "**Resource-limited setting**: use the **silver nitrate and dithionite bedside tests**, start decontamination, correct acidosis, give vasopressor and transfer early to an ICU with dialysis. [AIIMS NPIC]",
        "**Health-care worker safety**: secondary phosphine exposure from vomitus has caused symptoms in staff; use a **well-ventilated area** and sealed lavage bags. [Goldfrank 11e]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**AlP**: most deaths occur within **24 hours**, from **refractory shock and arrhythmia**; deaths after 24 hours are from **ARDS, AKI, DIC and liver failure**. [Goldfrank 11e]",
        "AlP survivors usually recover completely, though **oesophageal stricture**, pericarditis and persistent cardiomyopathy are reported late complications. [Indian ICU series]",
        "**Paraquat**: fulminant cases die of **multi-organ failure within 1-4 days**; moderate cases develop **pulmonary fibrosis and die in 2-3 weeks**; lung transplantation is rarely feasible. [Harrison 22e]",
        "Paraquat AKI and hepatitis are usually reversible in survivors; the **lung determines the outcome**. [Goldfrank 11e]",
        "Other complications: **hypoglycaemia**, **aspiration pneumonia**, **upper GI bleed** (paraquat and AlP both injure mucosa), and **adrenal haemorrhage** in AlP autopsy series. [Goldfrank 11e]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "**Refer every case** of AlP or paraquat ingestion to a centre with **ICU, ventilator and dialysis**, with the container, decontamination given and a written note of times. [ICMR STW]",
        "Monitor AlP patients for at least **48-72 hours** (BP, ECG, gas and urine output 1-2 hourly in the first 24 hours). [Indian ICU series]",
        "Paraquat patients need **daily SpO2, chest X-ray and creatinine** for **2-3 weeks**, because lung failure appears late even in patients who look well. [Goldfrank 11e]",
        "Before discharge: **psychiatric assessment**, removal of pesticides from home, a safety plan and follow-up with the **Tele MANAS helpline 14416** or district mental health programme. [NSPS 2022]",
        "Survivors of paraquat need lung function tests and HRCT at follow-up to detect residual fibrosis. [Goldfrank 11e]",
      ],
    },
    {
      heading: "Prevention, counselling and programme links",
      points: [
        "**Means restriction** - safe locked storage, small pack sizes and bans of highly hazardous pesticides - is the evidence-based population strategy; Sri Lanka's bans cut pesticide suicides sharply. [WHO 2023]",
        "The **National Suicide Prevention Strategy (MoHFW, 2022)** targets a **10% fall in suicide mortality by 2030** and lists restricting access to pesticides among its actions. [NSPS 2022]",
        "Sale and use of AlP is regulated under the **Insecticides Act 1968** and its rules, which restrict who may buy and apply fumigants; enforcement at village level remains weak. [Insecticides Act 1968]",
        "Counsel farming families to **store fumigants and herbicides locked, away from the house** and never to fumigate living rooms. [WHO 2023]",
        "Gatekeeper training of **ASHAs, CHOs at Ayushman Arogya Mandirs** and teachers helps identify people at risk; the **District Mental Health Programme** provides follow-up. [NSPS 2022]",
      ],
    },
    {
      heading: "Latest guideline updates",
      points: [
        "**WHO LIVE LIFE implementation guide (2021) and WHO 2023 suicide data** keep **banning highly hazardous pesticides** as one of four core interventions. [WHO 2023]",
        "**India's National Suicide Prevention Strategy (2022)** is the first national strategy; it links poisoning care to mental health follow-up and pesticide regulation. [NSPS 2022]",
        "**Paraquat immunosuppression**: after the 2018 Sri Lankan RCT showed no benefit, recent reviews advise against routine cyclophosphamide-steroid pulse outside trials. [Gawarammana 2018]",
        "**ECMO in poisoning**: ELSO and recent systematic reviews (2023-2024) support VA-ECMO as a bridge in drug-induced refractory cardiogenic shock, including AlP, where available. [ELSO 2023]",
        "**Gastric lavage**: the AACT/EAPCCT position remains that lavage is not routine; for AlP it is used only early and with airway protection, which is why its use is unit-specific. [AACT/EAPCCT 2013]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Viva: **'What is the mechanism of AlP toxicity?'** - phosphine **inhibits cytochrome c oxidase** and causes oxidative stress; death from shock and arrhythmia. [Harrison 22e]",
        "Viva: **'Why no oxygen in paraquat?'** - oxygen feeds **redox cycling and superoxide** production in the lung. [Goldfrank 11e]",
        "Viva: name the **bedside tests** - **silver nitrate (black)** for phosphine and **sodium dithionite (blue)** for paraquat. [Goldfrank 11e]",
        "Common mistake: **giving atropine or pralidoxime to AlP** because 'it is a pesticide'; AlP is not a cholinesterase inhibitor. [Harrison 22e]",
        "Common mistake: **reassuring a paraquat patient who looks well** at 24 hours; the lungs fail later. [Goldfrank 11e]",
        "Common mistake: forgetting **MLC registration, police intimation and suicide-risk assessment**. [BNSS 2023]",
      ],
    },
  ],
  tables: [
    {
      heading: "Drugs and measures in AlP and paraquat poisoning",
      columns: ["Drug / measure", "Dose and route", "Duration / titration", "Key adverse effects / contraindications"],
      rows: [
        ["Activated charcoal", "1 g/kg (max 50 g) orally or by NG tube; paraquat 1-2 g/kg", "Single dose, as early as possible", "Aspiration if airway unprotected; avoid if corrosive injury or ileus"],
        ["Fuller's earth (paraquat)", "1-2 g/kg as 15% suspension orally", "Single dose early; may repeat", "Constipation; less available than charcoal"],
        ["Potassium permanganate lavage (AlP)", "1:10,000 solution by orogastric tube", "Within 1-2 h, airway protected", "Unproven; mucosal irritation; collect effluent in closed container"],
        ["Noradrenaline", "0.05-0.5 microgram/kg/min IV infusion via central line", "Titrate to MAP 65 mmHg or more", "Arrhythmia, digital ischaemia; extravasation necrosis"],
        ["Dobutamine", "2.5-20 microgram/kg/min IV", "Add for low cardiac output on echo", "Tachyarrhythmia, hypotension"],
        ["Sodium bicarbonate", "1-2 mEq/kg IV (50-100 mEq in adults), repeat by gas", "For pH under about 7.15", "Hypernatraemia, volume overload, hypokalaemia"],
        ["Magnesium sulphate", "Correct hypomagnesaemia; torsades 2 g IV over 10 min", "Repeat by level and rhythm", "Hypotension, flushing, loss of reflexes; caution in AKI"],
        ["N-acetylcysteine (AlP adjunct)", "IV, paracetamol-protocol doses", "About 20-24 h", "Anaphylactoid reaction (rash, bronchospasm)"],
        ["Oxygen (paraquat)", "Only if SpO2 under 90%", "Lowest FiO2 to keep SpO2 about 90%", "Worsens paraquat lung injury"],
      ],
    },
    {
      heading: "Severity grading and prognosis",
      columns: ["Poison", "Marker", "Threshold", "Meaning"],
      rows: [
        ["AlP", "Systolic BP", "Under 90 mmHg", "Toxic myocarditis; high mortality"],
        ["AlP", "Arterial pH / bicarbonate", "pH under 7.2 / HCO3 under 15 mEq/L", "Severe mitochondrial poisoning"],
        ["AlP", "Tablet", "Fresh, more than one", "Higher phosphine load"],
        ["Paraquat", "Dose of ion", "Under 20 mg/kg", "Gut symptoms, usually survives"],
        ["Paraquat", "Dose of ion", "20-40 mg/kg", "Pulmonary fibrosis, death in 2-3 weeks"],
        ["Paraquat", "Dose of ion", "Over 40 mg/kg", "Multi-organ failure, death in 1-4 days"],
        ["Paraquat", "Urine dithionite", "Navy-blue within 24 h", "High body burden, poor prognosis"],
        ["Paraquat", "SIPP", "Under 10 / 10-50 / over 50", "Survive / lung death / circulatory death"],
      ],
    },
    {
      heading: "Differential diagnosis of pesticide poisoning with shock",
      columns: ["Poison", "Key clue", "Bedside test", "Specific treatment"],
      rows: [
        ["Aluminium phosphide", "Garlic odour, conscious, fluid-refractory shock, acidosis", "Silver nitrate paper turns black", "None; supportive, vasopressor, ECMO"],
        ["Organophosphate", "Miosis, secretions, fasciculations", "Low RBC / plasma cholinesterase", "Atropine, pralidoxime per protocol"],
        ["Paraquat", "Mouth ulcers, AKI, late breathlessness", "Urine dithionite blue", "None; no oxygen unless SpO2 under 90%"],
        ["Yellow phosphorus paste", "Jaundice and liver failure on day 2-4", "LFT, INR", "NAC, liver transplant referral"],
        ["Glyphosate-surfactant", "Large volume, hypotension, acidosis, no fibrosis", "History, container", "Supportive"],
      ],
    },
    {
      heading: "Investigations and cut-offs",
      columns: ["Test", "When", "Abnormal finding", "Interpretation"],
      rows: [
        ["Silver nitrate test (gastric aspirate / breath)", "At arrival in suspected AlP", "Paper turns black", "Phosphine present"],
        ["Urine sodium dithionite", "At arrival, repeat at 6-24 h in paraquat", "Blue (navy = severe)", "Paraquat present"],
        ["Blood gas and lactate", "Arrival, then 4-6 hourly", "pH under 7.2, HCO3 under 15", "Severe AlP; consider dialysis"],
        ["ECG and echo", "Arrival and with any change", "QTc prolongation, arrhythmia, low EF", "Toxic myocarditis"],
        ["Creatinine, LFT", "Daily", "Rising creatinine at 24-72 h", "Paraquat or AlP AKI"],
        ["Chest X-ray / HRCT", "Serially for 2-3 weeks in paraquat", "Ground-glass then fibrosis", "Paraquat lung"],
      ],
    },
  ],
  redFlags: [
    "Any history of AlP ('celphos', wheat pill) or paraquat ingestion, even if the patient looks well",
    "Systolic BP under 90 mmHg or fluid-refractory hypotension",
    "pH under 7.2, bicarbonate under 15 mEq/L or rising lactate",
    "Arrhythmia, QTc prolongation or AV block on ECG",
    "Navy-blue urine dithionite test or oral ulcers after herbicide ingestion",
    "Falling SpO2, tachypnoea or new crackles in the days after paraquat",
    "Oliguria or rising creatinine",
    "Expressed or continuing suicidal intent",
  ],
  pearls: [
    "**AlP = phosphine = cytochrome c oxidase block**: conscious patient, garlic odour, refractory shock, acidosis.",
    "**Silver nitrate turns black** for phosphine; **dithionite turns blue** for paraquat.",
    "**Paraquat: 'oxygen is poison'** - give oxygen only for SpO2 under 90%.",
    "**Paraquat kills the lung** because alveolar cells take it up via the **polyamine pump**.",
    "**AlP is not an organophosphate**: no atropine, no pralidoxime.",
    "Most AlP deaths are in **24 hours**; a patient alive and stable at 48 hours usually survives.",
    "**Paraquat dose rule 20/40 mg/kg**: under 20 survives, 20-40 fibrosis, over 40 fulminant.",
    "**Proudfoot line**: 2 mg/L at 4 h, 0.6 at 6 h, 0.3 at 10 h, 0.16 at 16 h, 0.1 at 24 h.",
    "Population fix: **ban highly hazardous pesticides and lock storage**.",
  ],
  mcqs: [
    {
      id: "emergency-paraquat-aluminium-phosphide-q1",
      stem: "A 22-year-old farmer's son from Punjab ingested a 'wheat pill' 2 hours ago. He is alert, smells of garlic and has BP 70/40 mmHg not improving after 1 L saline. The primary cellular mechanism of toxicity is:",
      options: [
        "Irreversible inhibition of acetylcholinesterase",
        "Redox cycling with NADPH depletion in alveolar cells",
        "Inhibition of mitochondrial cytochrome c oxidase by phosphine",
        "Blockade of cardiac sodium-potassium ATPase",
      ],
      answer: 2,
      explanation:
        "The 'wheat pill' is aluminium phosphide; it releases phosphine, which inhibits cytochrome c oxidase (complex IV), causing ATP failure, lactic acidosis and toxic myocarditis with fluid-refractory shock. Acetylcholinesterase inhibition is the organophosphate mechanism, redox cycling describes paraquat, and Na-K ATPase blockade is the action of oleander and digoxin.",
      difficulty: "easy",
    },
    {
      id: "emergency-paraquat-aluminium-phosphide-q2",
      stem: "In a district hospital, filter paper soaked in 0.1 N silver nitrate is held over the gastric aspirate of a suspected poisoning patient and turns black. This confirms:",
      options: [
        "Phosphine from aluminium or zinc phosphide",
        "Paraquat",
        "Organophosphate",
        "Hydrochloric acid",
      ],
      answer: 0,
      explanation:
        "Phosphine reduces silver nitrate to black silver phosphide, so blackening of silver nitrate paper confirms phosphide poisoning; gastric aspirate is more sensitive than breath. Paraquat is detected by the urine sodium dithionite test (blue colour), organophosphate by low cholinesterase activity, and acids are identified by history, pH and burns rather than this test.",
      difficulty: "easy",
    },
    {
      id: "emergency-paraquat-aluminium-phosphide-q3",
      stem: "A 30-year-old woman ingested about 30 mL of 20% paraquat concentrate 3 hours ago. She has oral ulcers, SpO2 96% on room air and a clear chest. Which step is most appropriate?",
      options: [
        "Start oxygen by face mask at 6 L/min to prevent lung injury",
        "Induce vomiting with ipecac syrup",
        "Give pralidoxime infusion",
        "Give activated charcoal or Fuller's earth and withhold oxygen while SpO2 stays above 90%",
      ],
      answer: 3,
      explanation:
        "Early adsorbent (activated charcoal or Fuller's earth 1-2 g/kg) is the key decontamination step, and oxygen is withheld unless SpO2 falls below about 90% because oxygen fuels paraquat redox cycling and superoxide injury in the lung. Routine mask oxygen at a normal SpO2 accelerates fibrosis, ipecac is obsolete and dangerous with mucosal burns, and pralidoxime has no role as paraquat is not a cholinesterase inhibitor.",
      difficulty: "moderate",
    },
    {
      id: "emergency-paraquat-aluminium-phosphide-q4",
      stem: "In the urine sodium dithionite test for paraquat, which finding indicates a high body burden and poor prognosis?",
      options: [
        "Black precipitate",
        "Dark navy-blue colour within 24 hours",
        "Pink colour that fades",
        "No colour change at 2 hours",
      ],
      answer: 1,
      explanation:
        "Sodium dithionite in alkali reduces paraquat to a blue radical; a deep navy-blue colour in the first 24 hours indicates a large absorbed dose and poor prognosis, while faint blue suggests survival is possible. A black colour belongs to the silver nitrate phosphine test, a pink colour is not a recognised result, and a negative test very early can be false-negative, so it should be repeated.",
      difficulty: "moderate",
    },
    {
      id: "emergency-paraquat-aluminium-phosphide-q5",
      stem: "A patient with aluminium phosphide poisoning has pH 7.08, bicarbonate 9 mEq/L and BP 75/45 mmHg despite noradrenaline. Echocardiography shows global LV hypokinesia with EF 20%. Which measure offers the best chance of survival where available?",
      options: [
        "Atropine 2 mg IV every 5 minutes",
        "Large-volume crystalloid of 4-5 L in 2 hours",
        "Veno-arterial ECMO as a bridge while bicarbonate, dobutamine and dialysis correct the acidosis",
        "Methylprednisolone 1 g IV daily",
      ],
      answer: 2,
      explanation:
        "AlP toxic myocarditis is reversible if the patient survives the first 24-48 hours, so VA-ECMO (or balloon pump) with inotrope, bicarbonate and dialysis bridges the failing heart; series show survival in otherwise fatal cases. Atropine treats organophosphate poisoning, large fluid volumes in a failing heart cause pulmonary oedema and ARDS, and steroid pulses have no role in AlP.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "emergency-paraquat-aluminium-phosphide-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "Describe the mechanism of toxicity, clinical features, diagnosis and management of aluminium phosphide poisoning. Add a note on prevention.",
      openingLines: [
        "Aluminium phosphide, a grain fumigant sold as 3 g 'celphos' tablets, releases phosphine gas that inhibits mitochondrial cytochrome c oxidase.",
        "It is a leading cause of fatal suicidal poisoning in north India, with case-fatality of 40-80% from refractory shock and arrhythmia within 24 hours; there is no antidote.",
      ],
      answer: [
        {
          heading: "Mechanism",
          points: [
            "AlP + water / gastric acid releases phosphine (PH3), absorbed through gut and lung.",
            "Inhibits cytochrome c oxidase: ATP failure, lactic acidosis.",
            "Inhibits catalase and peroxidase: oxidative stress and lipid peroxidation.",
            "Direct toxic myocarditis plus vasodilatation and capillary leak: refractory shock.",
          ],
        },
        {
          heading: "Clinical features",
          points: [
            "Vomiting, epigastric pain, thirst, restlessness; garlic odour.",
            "Patient usually conscious till late.",
            "Shock, Kussmaul breathing, arrhythmias (AV block, VT, VF, AF), QTc prolongation.",
            "Later ARDS, AKI, hepatitis, DIC, hypoglycaemia.",
          ],
        },
        {
          heading: "Diagnosis",
          points: [
            "History and container; silver nitrate paper turns black on gastric aspirate or breath.",
            "Blood gas and lactate, ECG, echo, electrolytes including magnesium, glucose, RFT, LFT.",
            "Poor prognosis: SBP under 90, pH under 7.2, HCO3 under 15, fresh tablet.",
          ],
        },
        {
          heading: "Management",
          points: [
            "ABC, monitoring, IV access; no induced vomiting.",
            "Early decontamination: KMnO4 1:10,000 lavage (unit protocol), coconut oil or liquid paraffin, activated charcoal.",
            "Shock: cautious fluids by echo / CVP, noradrenaline, dobutamine.",
            "Acidosis: sodium bicarbonate; dialysis for refractory acidosis or AKI.",
            "Magnesium for hypomagnesaemia / arrhythmia; NAC and high-dose insulin as adjuncts.",
            "Refractory shock: IABP or VA-ECMO bridge.",
            "MLC, psychiatric evaluation before discharge.",
          ],
        },
        {
          heading: "Prevention",
          points: [
            "Restrict sale and pack size under the Insecticides Act; locked storage away from homes.",
            "National Suicide Prevention Strategy 2022; Tele MANAS 14416; gatekeeper training of ASHAs.",
          ],
        },
      ],
      mustDraw: [
        "Flow chart: suspected AlP ingestion to silver nitrate test to decontamination to shock and acidosis management to ECMO",
        "Diagram of mitochondrial electron transport chain showing complex IV block",
      ],
      markSplit: [
        { part: "Mechanism", marks: 2 },
        { part: "Clinical features and diagnosis", marks: 3 },
        { part: "Management", marks: 4 },
        { part: "Prevention", marks: 1 },
      ],
      keywords: ["phosphine", "cytochrome c oxidase", "silver nitrate test", "refractory shock", "ECMO", "magnesium"],
    },
    {
      id: "emergency-paraquat-aluminium-phosphide-t2",
      paper: "II",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Short note: Paraquat poisoning.",
      openingLines: [
        "Paraquat is a bipyridyl contact herbicide that redox-cycles into superoxide and is actively concentrated in alveolar epithelium.",
        "Ingestion of 10-20 mL of 20% concentrate can be fatal; there is no antidote and oxygen worsens lung injury.",
      ],
      answer: [
        {
          heading: "Mechanism",
          points: [
            "Redox cycling consumes NADPH and generates superoxide.",
            "Polyamine uptake into type I and II pneumocytes: alveolitis then fibrosis.",
          ],
        },
        {
          heading: "Clinical features by dose",
          points: [
            "Under 20 mg/kg: gut symptoms, survive.",
            "20-40 mg/kg: oral ulcers, AKI, pulmonary fibrosis, death in 2-3 weeks.",
            "Over 40 mg/kg: multi-organ failure in 1-4 days.",
          ],
        },
        {
          heading: "Diagnosis",
          points: [
            "Urine dithionite test: blue; navy = poor prognosis.",
            "Plasma level on Proudfoot nomogram; SIPP.",
          ],
        },
        {
          heading: "Management",
          points: [
            "Activated charcoal or Fuller's earth 1-2 g/kg early.",
            "No oxygen unless SpO2 under 90%.",
            "Fluids, dialysis for AKI; haemoperfusion unproven.",
            "Immunosuppression not routinely recommended (2018 RCT negative); palliative care.",
          ],
        },
      ],
      mustDraw: ["Proudfoot nomogram sketch: plasma paraquat versus time with survival line"],
      markSplit: [
        { part: "Mechanism", marks: 1 },
        { part: "Clinical features and diagnosis", marks: 2 },
        { part: "Management", marks: 2 },
      ],
      keywords: ["paraquat", "redox cycling", "dithionite", "Proudfoot", "Fuller's earth", "pulmonary fibrosis"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 - Poisoning and drug overdose",
    "Goldfrank's Toxicologic Emergencies, 11th edition, 2019 - Phosphine and phosphides; Paraquat and diquat",
    "AIIMS National Poisons Information Centre - management protocols for pesticide poisoning",
    "Gawarammana I et al. High-dose immunosuppression to prevent death after paraquat self-poisoning: a randomised controlled trial. Clinical Toxicology, 2018",
    "Proudfoot AT et al. Paraquat poisoning: significance of plasma-paraquat concentrations. Lancet, 1979",
    "National Suicide Prevention Strategy, Ministry of Health and Family Welfare, Government of India, 2022",
    "World Health Organization. LIVE LIFE: an implementation guide for suicide prevention in countries, 2021",
    "NCRB. Accidental Deaths and Suicides in India 2022",
  ],
});

export default topics;
