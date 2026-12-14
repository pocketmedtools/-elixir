import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "emergency-emergency-airway",
  title: "Emergency Airway Management",
  frequency: "core",
  oneLiner:
    "**Emergency airway management** is the stepwise opening, protection and oxygenation of the airway in an unstable patient - **positioning (head tilt-chin lift, jaw thrust if spine injury, sniffing or ramped position)**, **adjuncts (oropharyngeal and nasopharyngeal airways)**, **two-person bag-valve-mask ventilation with oxygen**, a **supraglottic airway** as the rescue, and **rapid sequence intubation** confirmed by **waveform capnography** - where the goal is **oxygenation, not the tube**, and a failed plan moves to **front-of-neck access** when the patient **cannot be intubated and cannot be oxygenated**.",
  keywords: [
    "airway management",
    "head tilt chin lift",
    "jaw thrust",
    "sniffing position",
    "ramping",
    "oropharyngeal airway",
    "Guedel airway",
    "nasopharyngeal airway",
    "bag valve mask",
    "Ambu bag",
    "BVM",
    "laryngeal mask airway",
    "i-gel",
    "supraglottic airway",
    "rapid sequence intubation",
    "RSI",
    "endotracheal intubation",
    "videolaryngoscopy",
    "LEMON",
    "Mallampati",
    "Cormack-Lehane",
    "CICO",
    "cricothyroidotomy",
    "capnography",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Airway management** means keeping a patent passage from the lips to the alveoli, protecting it from aspiration, and delivering oxygen and ventilation - in that order of priority; it is the **A of ABCDE** and is checked before anything else. [Tintinalli 9e]",
        "The commonest cause of airway obstruction in an unconscious patient is the **tongue and soft palate falling back** against the posterior pharyngeal wall because of loss of genioglossus tone - relieved by positioning alone. [Harrison 22e]",
        "**Hypoxic brain injury** begins within **4-6 minutes** of complete airway obstruction, so airway opening is the most time-critical procedure in emergency medicine. [ERC 2025]",
        "Emergency intubation outside the operating theatre carries far more risk than elective intubation: international registries report **peri-intubation adverse events in about 4 of 10 critically ill patients**, chiefly **cardiovascular collapse, severe hypoxaemia and cardiac arrest**. [INTUBE study 2021]",
        "**First-pass success** is the key quality marker, because every extra laryngoscopy attempt sharply increases hypoxaemia, aspiration and peri-intubation arrest. [DAS 2025]",
        "In India, airway emergencies in the clinic and district hospital come mainly from **head injury and road traffic crashes, poisoning (organophosphate, sedatives), stroke, seizures, foreign-body aspiration in children, burns and angioedema**; national registry data on emergency intubation are still lacking. [MoRTH 2023; Tintinalli 9e]",
        "The **All India Difficult Airway Association (AIDAA)** published Indian difficult-airway guidelines (2016), and the **Difficult Airway Society (DAS)** updated its adult unanticipated difficult intubation guideline in 2025. [AIDAA 2016; DAS 2025]",
      ],
    },
    {
      heading: "Indications and causes of airway compromise",
      points: [
        "Three classic indications for a definitive airway: **failure to maintain or protect the airway**, **failure of oxygenation or ventilation**, and **an anticipated clinical course** (deterioration, transfer, combative head-injured patient). [Walls Manual of Emergency Airway Management 6e]",
        "**GCS 8 or below** is the traditional trigger for protecting the airway in head injury, but the absence of a gag reflex is a poor test and should not be checked by stimulating the pharynx. [ATLS 11e]",
        "**Upper-airway obstruction causes**: tongue fall, vomitus and blood, foreign body, **angioedema** (ACE inhibitors, anaphylaxis), **epiglottitis**, Ludwig angina, retropharyngeal abscess, laryngeal trauma, **airway burns**, diphtheria (still seen in India). [Harrison 22e]",
        "**Failure of oxygenation**: pneumonia, ARDS, pulmonary oedema, severe asthma or COPD with exhaustion; **failure of ventilation**: opioid or sedative overdose, organophosphate poisoning, Guillain-Barre syndrome, snake bite neurotoxicity (krait, cobra). [Harrison 22e]",
        "**Inhalation burn markers** that predict rapid oedema: singed nasal hair, soot in the mouth, hoarse voice, stridor, facial burns, closed-space fire - these patients need early intubation before swelling makes it impossible. [ATLS 11e]",
        "**Neck haematoma** after thyroid surgery or carotid procedures and **penetrating neck trauma** can obstruct the airway within minutes. [Tintinalli 9e]",
        "Risk factors for a **difficult airway**: obesity, pregnancy, short thick neck, limited mouth opening, receding mandible, cervical spine immobilisation, facial trauma, blood in the airway, and previous difficult intubation. [DAS 2025]",
      ],
    },
    {
      heading: "Pathophysiology - why the manoeuvres and drugs work",
      points: [
        "**Head tilt-chin lift** and **jaw thrust** pull the hyoid and mandible forward, lifting the tongue and epiglottis off the posterior pharyngeal wall and opening the laryngeal inlet. [Harrison 22e]",
        "The **sniffing position** (neck flexed about 35 degrees on the chest, head extended about 15 degrees at the atlanto-occipital joint) brings the oral, pharyngeal and laryngeal axes closer to a line; in the obese, **ramping** until the **external auditory meatus is level with the sternal notch** achieves the same. [Miller 10e]",
        "**Preoxygenation** replaces nitrogen in the functional residual capacity (FRC) with oxygen, creating a reservoir that extends **safe apnoea time** from about 1 minute on room air to up to **8 minutes** in a healthy adult - but far less in obesity, pregnancy, sepsis and children because their FRC is smaller and oxygen consumption higher. [Miller 10e]",
        "**Apnoeic oxygenation** works because alveolar oxygen uptake (about 250 mL/min) exceeds CO2 return to the alveoli, creating a pressure gradient that draws oxygen down the open airway from **nasal cannula at 15 L/min**. [DAS 2025]",
        "**Bag-mask ventilation** with large or fast breaths exceeds the **lower oesophageal sphincter opening pressure (about 20 cmH2O)**, inflating the stomach, which splints the diaphragm and promotes regurgitation - hence slow breaths over 1 second with just visible chest rise. [ERC 2025]",
        "**Positive pressure ventilation** raises intrathoracic pressure and reduces venous return, and induction drugs remove sympathetic drive - so a **hypovolaemic or septic patient can arrest at intubation** (the physiologically difficult airway). [SCCM RSI guideline 2023]",
        "**Succinylcholine** is a depolarising agent that causes fasciculations then paralysis in about **45-60 seconds**, lasting 6-10 minutes, and raises serum potassium by about **0.5 mmol/L** (much more in burns, crush and denervation because of upregulated extrajunctional receptors). [Goodman and Gilman 14e]",
        "**Rocuronium 1.2 mg/kg** gives intubating conditions comparable to succinylcholine in about 60 seconds, lasts 45-60 minutes, and can be reversed immediately by **sugammadex 16 mg/kg**. [Miller 10e]",
      ],
    },
    {
      heading: "Assessment and grading - the scores examiners ask",
      points: [
        "**LEMON** predicts difficult laryngoscopy: **L**ook externally, **E**valuate **3-3-2** (3 fingers mouth opening, 3 fingers mentum to hyoid, 2 fingers hyoid to thyroid notch), **M**allampati, **O**bstruction or obesity, **N**eck mobility. [Walls 6e]",
        "**Modified Mallampati (Samsoon and Young)**: class I soft palate, fauces, uvula and pillars visible; II soft palate, fauces and uvula; III soft palate and base of uvula; IV hard palate only - class III-IV predicts difficult laryngoscopy. [Miller 10e]",
        "**Cormack-Lehane grading** of the laryngoscopic view: grade 1 full glottis; 2 posterior glottis or arytenoids; 3 epiglottis only; 4 no laryngeal structure - grades 3-4 define difficult laryngoscopy. [Miller 10e]",
        "**MOANS** predicts difficult bag-mask ventilation: **M**ask seal (beard, facial trauma), **O**besity or obstruction, **A**ge over 55, **N**o teeth, **S**tiff lungs or snoring. [Walls 6e]",
        "**RODS** predicts difficult supraglottic airway (Restricted mouth opening, Obstruction, Distorted airway, Stiff lungs) and **SMART** a difficult cricothyroidotomy (Surgery, Mass, Access or anatomy, Radiation, Tumour). [Walls 6e]",
        "**Physiologically difficult airway**: hypoxaemia (SpO2 under 93% despite oxygen), hypotension (SBP under 90 mmHg or **shock index over 0.9**), severe metabolic acidosis and right-ventricular failure - predict peri-intubation arrest; the rule is **resuscitate before you intubate**. [SCCM RSI guideline 2023]",
        "**Upper Lip Bite Test** class III (cannot bite the upper lip) also predicts difficulty and is simple at the bedside. [Miller 10e]",
      ],
    },
    {
      heading: "Clinical features - recognising airway compromise",
      points: [
        "**Look**: agitation (hypoxia), drowsiness (hypercapnia), cyanosis, use of accessory muscles, tracheal tug, intercostal recession, **see-saw (paradoxical) breathing** in complete obstruction. [ERC 2025]",
        "**Listen**: **snoring** (tongue or palate - partial pharyngeal obstruction), **gurgling** (fluid - suction), **stridor** (laryngeal or tracheal narrowing, inspiratory if above the cords), **hoarse voice** (laryngeal involvement); **silence with effort** means complete obstruction. [ERC 2025]",
        "**Feel**: air movement at the mouth and nose, chest rise; tracheal deviation; crepitus (surgical emphysema in laryngeal or tracheal injury). [ATLS 11e]",
        "A patient who **talks normally** has, for the moment, a patent airway and adequate cerebral perfusion. [ATLS 11e]",
        "**Choking** presents as sudden cough, inability to speak, hands at the throat (universal choking sign) during eating; mild obstruction (effective cough) versus severe (silent, cannot cough or breathe) decides the response. [ERC 2025]",
        "**Hypoxaemia is a late sign** in a patient on high-flow oxygen: SpO2 may stay normal while CO2 climbs, so judge ventilation by respiratory rate, effort, mental state and end-tidal CO2. [ERC 2025]",
      ],
    },
    {
      heading: "Basic airway - positioning, suction and adjuncts",
      points: [
        "**Head tilt-chin lift** is the first manoeuvre in a non-trauma patient; in suspected cervical spine injury use **jaw thrust** with manual in-line stabilisation - but **airway takes priority over the spine** if jaw thrust fails. [ERC 2025; ATLS 11e]",
        "**Suction** with a rigid **Yankauer** catheter under direct vision; avoid blind deep suction in children (vagal bradycardia). [Tintinalli 9e]",
        "**Oropharyngeal (Guedel) airway**: size from the **incisors to the angle of the mandible**; insert inverted and rotate 180 degrees in adults (direct insertion with a tongue depressor in children); use only in patients **without a gag reflex**, as it induces vomiting and laryngospasm otherwise. [ERC 2025]",
        "**Nasopharyngeal airway**: size by length from **nostril to tragus** (diameter traditionally 6 mm for adult women, 7 mm for men), lubricated, bevel towards the septum; **tolerated in semi-conscious patients with a gag reflex** and useful in trismus or seizures. [ERC 2025]",
        "**Basal skull fracture** (raccoon eyes, Battle sign, CSF rhinorrhoea) is a relative contraindication to the nasopharyngeal airway and nasal tubes - but an NPA is still acceptable if the oropharyngeal route is impossible and the airway is at risk. [ATLS 11e]",
        "Give **high-flow oxygen 15 L/min by non-rebreather mask with reservoir** (FiO2 about 0.6-0.8) to every critically ill patient, then titrate to **SpO2 94-98%** (88-92% in chronic hypercapnic patients). [BTS 2017; ERC 2025]",
        "The unconscious patient who is **breathing adequately with a patent airway** and no spinal injury is placed in the **recovery position** while waiting for help. [ERC 2025]",
      ],
    },
    {
      heading: "Bag-valve-mask ventilation - the most important skill",
      points: [
        "**Indication**: apnoea or inadequate breathing (slow, shallow, gasping) despite an open airway; it buys time for every other intervention and saves more lives than intubation in untrained hands. [ERC 2025]",
        "Adult self-inflating bag holds about **1500-1600 mL**; give about **500-600 mL (6-7 mL/kg)** over **1 second** with just visible chest rise, at **10 breaths/min** (one every 6 seconds) when the patient has a pulse. [AHA 2025]",
        "**Two-person technique** is superior: one person holds the mask with **both hands (thenar grip or two C-E grips)** and lifts the jaw into the mask; the second squeezes the bag - single-person **C-E grip** often leaks. [ERC 2025]",
        "Connect **oxygen at 15 L/min with the reservoir bag** attached - without the reservoir FiO2 is only about 0.4-0.5. [ERC 2025]",
        "Add an **oropharyngeal airway and/or two nasopharyngeal airways** if ventilation is difficult; leave dentures in to improve the mask seal; a **PEEP valve (5-10 cmH2O)** improves oxygenation. [Walls 6e]",
        "**During CPR without an advanced airway**: 30 compressions to 2 breaths; with an advanced airway, continuous compressions and **one breath every 6 seconds (10/min)**. [AHA 2025; ERC 2025]",
        "**Gentle bag-mask ventilation during RSI** (between induction and laryngoscopy) reduced severe hypoxaemia without increasing aspiration in the PreVent trial, overturning the old teaching never to ventilate during RSI. [PreVent NEJM 2019]",
        "Signs of ineffective ventilation: **no chest rise, falling SpO2, no capnography trace, gastric distension** - reposition, two-person grip, adjunct, then a supraglottic airway. [DAS 2025]",
      ],
    },
    {
      heading: "Supraglottic airway devices",
      points: [
        "**Supraglottic airways (SGA)** - LMA, i-gel, LMA ProSeal/Supreme - sit over the laryngeal inlet and are the **rescue device when intubation fails** and the first advanced airway for non-anaesthetists in cardiac arrest. [ERC 2025; DAS 2025]",
        "**Classic LMA sizes**: 3 for 30-50 kg, 4 for 50-70 kg, 5 for 70-100 kg; **i-gel sizes**: 3 for 30-60 kg, 4 for 50-90 kg, 5 over 90 kg - the i-gel needs no cuff inflation. [Manufacturer data; Miller 10e]",
        "**Second-generation SGAs** (i-gel, ProSeal, Supreme) have a **gastric drain channel** and higher seal pressures, and are preferred in emergencies. [DAS 2025]",
        "In out-of-hospital cardiac arrest, the **AIRWAYS-2 trial** found no difference in 30-day outcome between i-gel and intubation, supporting SGA use by less experienced providers. [AIRWAYS-2 JAMA 2018]",
        "An SGA does **not protect fully against aspiration** and is a temporary airway; a definitive airway (cuffed tube in the trachea) is still needed for prolonged ventilation or transfer. [DAS 2025]",
      ],
    },
    {
      heading: "Endotracheal intubation - rapid sequence intubation (RSI) basics",
      points: [
        "**The 7 Ps of RSI**: Preparation, Preoxygenation, Pretreatment/physiological optimisation, Paralysis with induction, Positioning (and protection), Placement with proof, Post-intubation management. [Walls 6e]",
        "**Preparation - SOAP-ME**: **S**uction, **O**xygen, **A**irway equipment (laryngoscope, two tube sizes, bougie, SGA, scalpel), **P**harmacology, **M**onitoring (SpO2, BP, ECG, waveform capnography), **E**xplain roles and the failed-airway plan aloud. [DAS 2025]",
        "**Preoxygenate for 3 minutes** (or 8 vital-capacity breaths) with a tight-fitting mask, aiming for **end-tidal O2 of 85-90% or more**; **non-invasive ventilation** preoxygenation halved hypoxaemia compared with face mask in the PREOXI trial. [PREOXI NEJM 2024]",
        "**Induction**: **ketamine 1-2 mg/kg IV** (preserves blood pressure and airway reflexes - preferred in shock and asthma), **etomidate 0.2-0.3 mg/kg**, or **propofol 1-2 mg/kg** (reduce dose or avoid in shock); halve doses in shock. [SCCM RSI guideline 2023]",
        "**Paralysis**: **succinylcholine 1.5 mg/kg IV** or **rocuronium 1.2 mg/kg IV**; the SCCM 2023 guideline found **no clear difference in first-pass success** between the two. [SCCM RSI guideline 2023]",
        "**Tube size (internal diameter)**: adult women **7.0-7.5 mm**, men **7.5-8.0 mm**; depth at the incisors about **21 cm in women and 23 cm in men**; cuff pressure **20-30 cmH2O**. [Miller 10e]",
        "**Videolaryngoscopy** improved first-pass success over direct laryngoscopy (about **85% versus 71%**) in critically ill adults in the DEVICE trial and is now recommended as the default where available. [DEVICE NEJM 2023; DAS 2025]",
        "A **bougie** helps when only the epiglottis or arytenoids are seen; **cricoid pressure (Sellick, 30 N)** is optional and should be released if it worsens the view or ventilation (IRIS trial). [DAS 2025; IRIS JAMA Surg 2019]",
        "**Confirm with sustained waveform capnography** (a trace over at least **6 breaths**) - **'no trace = wrong place'**; chest rise, auscultation and tube misting are unreliable; chest X-ray confirms depth, not tracheal placement. [DAS 2025; AHA 2025]",
      ],
    },
    {
      heading: "The failed airway and front-of-neck access",
      points: [
        "**Plan A** facemask and intubation (limit attempts; DAS advises no more than 3 attempts, plus one by a more experienced operator); **Plan B** supraglottic airway (up to 3 attempts); **Plan C** final facemask attempt and wake or continue; **Plan D** **front-of-neck access**. [DAS 2025]",
        "**CICO (cannot intubate, cannot oxygenate)** must be **declared aloud** - delay in calling CICO, not the procedure itself, is the usual cause of death. [DAS 2025; NAP4]",
        "**Scalpel-bougie-tube cricothyroidotomy**: extend the neck, identify the cricothyroid membrane (laryngeal handshake), transverse stab with a **number 10 blade**, rotate 90 degrees, slide a bougie along the blade into the trachea, railroad a **6.0 cuffed tube**. [DAS 2025]",
        "If the membrane cannot be felt, make an **8-10 cm vertical midline incision** and use blunt dissection to find the larynx. [DAS 2025]",
        "In children **under about 8-12 years**, the cricothyroid membrane is tiny and **needle cricothyroidotomy** with jet oxygenation is used instead of surgical access. [APLS 7e]",
        "The **Vortex approach** teaches three lifelines - facemask, SGA, tube - with a maximum of three optimised attempts at each before moving to the centre (CICO rescue). [Vortex approach 2016]",
      ],
    },
    {
      heading: "Post-intubation care and IPD protocol",
      points: [
        "**Secure the tube** (tie or holder), note the depth, insert an orogastric tube and take a **chest X-ray** - the tip should lie **3-5 cm above the carina** (at about T3-T4). [Tintinalli 9e]",
        "**Post-intubation hypotension** is common (about one in four): give a crystalloid bolus, start **push-dose or infusion vasopressor** (noradrenaline), and check for tension pneumothorax and auto-PEEP. [SCCM RSI guideline 2023]",
        "**Analgesia-first sedation**: fentanyl 25-100 microgram/h, with propofol or midazolam titrated to the RASS target; a paralysed patient must never be left unsedated. [SCCM PADIS 2018]",
        "**Initial ventilator settings**: tidal volume **6-8 mL/kg predicted body weight**, rate 14-18/min, PEEP 5 cmH2O, FiO2 1.0 then titrate to SpO2 94-98%; plateau pressure under 30 cmH2O. [ARDSNet; Harrison 22e]",
        "**DOPE** for sudden deterioration of a ventilated patient: **D**isplacement, **O**bstruction, **P**neumothorax, **E**quipment failure - disconnect and hand-bag with 100% oxygen first. [APLS 7e]",
        "Continuous **waveform capnography** during transfer is mandatory; **document** time, drugs and doses, grade of view, number of attempts, devices used, and any difficulty - and give the patient an **airway alert** letter if difficult. [DAS 2025]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Pregnancy**: reduced FRC and higher oxygen use cause rapid desaturation; airway oedema needs a tube **0.5-1 mm smaller**; position with **left lateral tilt or manual uterine displacement** and ramp. [OAA/DAS 2015]",
        "**Obesity**: ramp to ear-sternal notch alignment, head-up 25-30 degrees, preoxygenate with CPAP or NIV, and plan an early SGA. [DAS 2025]",
        "**Children**: large occiput (shoulder roll in infants, neutral head position), large tongue, floppy epiglottis, narrowest at the cricoid in younger children; tube size **(age/4) + 3.5 cuffed** or **(age/4) + 4 uncuffed**, oral depth **(age/2) + 12 cm**; see the Paediatric Emergencies topic. [APLS 7e]",
        "**Head injury**: avoid hypoxia (SpO2 under 90%) and hypotension (SBP under 90-110 mmHg), which each double mortality; target **PaCO2 35-45 mmHg**; manual in-line stabilisation for possible spine injury (see the Head Injury topic). [BTF 2016; ATLS 11e]",
        "**Severe metabolic acidosis** (salicylate, DKA): the patient compensates with huge minute ventilation, so apnoea at intubation and normal ventilator settings cause catastrophic acidaemia - **avoid intubation if possible**, or match the pre-intubation minute ventilation. [Walls 6e]",
        "**Organophosphate poisoning**: avoid succinylcholine (prolonged paralysis because plasma cholinesterase is inhibited) - use rocuronium. [Tintinalli 9e]",
        "**Resource-limited setting**: master bag-mask with two persons, adjuncts and an SGA; intubation by an untrained person is more dangerous than good bag-mask ventilation during transfer. [WHO Basic Emergency Care 2018]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Unrecognised oesophageal intubation** is the most lethal complication and is fully preventable by waveform capnography. [NAP4; DAS 2025]",
        "**Right main bronchus intubation** (tube too deep) causes unilateral breath sounds and hypoxaemia - withdraw to 21-23 cm at the incisors. [Miller 10e]",
        "**Peri-intubation complications**: hypoxaemia, hypotension, arrhythmias, cardiac arrest, aspiration, dental and airway trauma, laryngospasm, bronchospasm, pneumothorax. [INTUBE 2021]",
        "**Succinylcholine adverse effects**: hyperkalaemia (contraindicated in **burns or crush over 24-72 hours old**, denervation, myopathy, known hyperkalaemia), bradycardia (especially in children and repeat doses), malignant hyperthermia, raised intraocular pressure. [Goodman and Gilman 14e]",
        "**Late complications**: ventilator-associated pneumonia, tracheal stenosis, subglottic stenosis (especially children), vocal cord injury, tracheomalacia. [Harrison 22e]",
        "Gastric inflation from vigorous bag-mask ventilation causes **regurgitation and aspiration** and reduces lung compliance. [ERC 2025]",
      ],
    },
    {
      heading: "Referral, readiness and training",
      points: [
        "Every clinic should keep a **checked airway trolley**: OPAs and NPAs of all sizes, adult and paediatric self-inflating bags with masks, suction, oxygen cylinder, SGAs (i-gel sizes 1-5), and a capnometer where possible (see the Emergency Tray topic). [WHO Basic Emergency Care 2018]",
        "**Refer or transfer** with bag-mask ventilation and an SGA if needed; call ahead (**108** ambulance) and do not delay transfer for a difficult intubation attempt. [WHO Basic Emergency Care 2018]",
        "Use a **pre-intubation checklist** read aloud - it reduces omissions and is recommended by DAS and the Intensive Care Society. [DAS 2018 critically ill guideline]",
        "Train with **simulation and mannequin drills** every 6 months; skills in bag-mask ventilation decay within months of a course. [ERC 2025]",
        "After a difficult airway, enter it in the case notes and the discharge summary and inform the patient (**airway alert** card). [DAS 2025]",
      ],
    },
    {
      heading: "Latest guideline updates (2023-2026)",
      points: [
        "**DAS 2025 adult guideline** for unanticipated difficult intubation: videolaryngoscopy as the default first device, limited attempts, clear declaration of CICO, and **scalpel-bougie-tube** as the front-of-neck technique. [DAS 2025]",
        "**SCCM 2023 RSI guideline**: no recommendation favouring etomidate over other induction agents, **no difference between succinylcholine and rocuronium** for first-pass success, and support for bougie and videolaryngoscope use. [SCCM 2023]",
        "**DEVICE trial (2023)**: videolaryngoscope increased first-attempt success versus direct laryngoscope in critically ill adults. [NEJM 2023]",
        "**PREOXI trial (2024)**: preoxygenation with non-invasive ventilation reduced hypoxaemia during intubation compared with oxygen mask. [NEJM 2024]",
        "**AHA and ERC 2025**: ventilation with an advanced airway at **1 breath every 6 seconds**, waveform capnography to confirm and monitor the tube, and alternating **back blows and abdominal thrusts** for adult choking (AHA 2025 added back blows). [AHA 2025; ERC 2025]",
        "Earlier trials still shape practice: **PreVent (2019)** supports bag-mask ventilation during RSI and **BOUGIE (2021)** found no first-pass benefit of a routine bougie over stylet in the ICU. [NEJM 2019; JAMA 2021]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Viva favourite: **'What is the first thing you do for an unconscious patient with snoring respiration?'** - head tilt-chin lift (jaw thrust if trauma), suction, oropharyngeal airway, oxygen. [ERC 2025]",
        "Know the **sizing rules**: OPA incisor to angle of jaw, NPA nostril to tragus, ETT (age/4)+4 uncuffed in children. [APLS 7e]",
        "Common mistake: **using an OPA in a patient with a gag reflex** - it provokes vomiting and laryngospasm; use an NPA instead. [ERC 2025]",
        "Common mistake: **confirming tube position by auscultation alone** - examiners want waveform capnography. [DAS 2025]",
        "Common mistake: **hyperventilating** during CPR - it lowers coronary perfusion pressure. [AHA 2025]",
        "**Mnemonics**: LEMON (difficult laryngoscopy), MOANS (difficult BMV), RODS (difficult SGA), SMART (difficult cric), SOAP-ME (preparation), DOPE (ventilated patient deteriorates). [Walls 6e]",
      ],
    },
  ],
  tables: [
    {
      heading: "Drugs for rapid sequence intubation",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Ketamine", "1-2 mg/kg IV (4 mg/kg IM if no IV)", "Onset 30-60 s; lasts 10-15 min", "Raises BP and HR (good in shock, asthma); emergence reactions; caution in uncontrolled hypertension, ACS"],
        ["Etomidate", "0.2-0.3 mg/kg IV", "Onset 30-60 s; lasts 3-5 min", "Haemodynamically stable; adrenal suppression (single dose, uncertain significance); myoclonus"],
        ["Propofol", "1-2 mg/kg IV (0.5-1 mg/kg in shock)", "Onset 30-45 s; lasts 5-10 min", "Hypotension, apnoea; avoid or reduce in shock"],
        ["Midazolam", "0.1-0.3 mg/kg IV (poor induction agent)", "Onset 2-3 min", "Hypotension, slow onset; reversal by flumazenil (avoid in seizures)"],
        ["Fentanyl (pretreatment)", "1-3 microgram/kg IV 3 min before", "Lasts 30-60 min", "Blunts pressor response (raised ICP, aortic dissection); chest wall rigidity with rapid large doses; avoid in shock"],
        ["Succinylcholine", "1.5 mg/kg IV (2 mg/kg infants); 4 mg/kg IM", "Onset 45-60 s; lasts 6-10 min", "Hyperkalaemia; contraindicated in burns or crush over 24-72 h, denervation, myopathy, malignant hyperthermia, hyperkalaemia; bradycardia; prolonged in OP poisoning"],
        ["Rocuronium", "1.2 mg/kg IV for RSI", "Onset 60 s; lasts 45-60 min", "Long paralysis - must have a plan; reversed by sugammadex 16 mg/kg IV"],
        ["Atropine (child pretreatment)", "0.02 mg/kg IV", "Single dose", "Use for bradycardia during infant intubation or repeat succinylcholine"],
      ],
    },
    {
      heading: "Airway adjuncts and devices: sizing and use",
      columns: ["Device", "How to size", "Use when", "Avoid / caution"],
      rows: [
        ["Oropharyngeal (Guedel) airway", "Incisors (or mouth corner) to angle of mandible", "Unconscious, no gag reflex, tongue obstruction", "Gag reflex present (vomiting, laryngospasm); too large pushes epiglottis down"],
        ["Nasopharyngeal airway", "Nostril to tragus; adult 6-7 mm diameter", "Semi-conscious with gag reflex, trismus, seizures", "Suspected basal skull fracture (relative), coagulopathy, nasal trauma"],
        ["Self-inflating bag-valve-mask", "Adult 1500-1600 mL bag; mask covers nose and mouth not eyes", "Apnoea or inadequate breathing", "Large fast breaths cause gastric inflation"],
        ["i-gel / LMA", "By weight: size 3 (30-60 kg i-gel), 4 (50-90 kg), 5 (over 90 kg)", "Failed intubation, CPR by non-experts", "Not a full aspiration protection; limited mouth opening"],
        ["Endotracheal tube", "Women 7.0-7.5 mm, men 7.5-8.0 mm; child (age/4)+3.5 cuffed", "Definitive airway: protection, ventilation, transfer", "Requires skilled operator; confirm by waveform capnography"],
        ["Cricothyroidotomy (surgical)", "Size 6.0 cuffed tube via number 10 blade", "CICO in adults", "Children under about 8-12 years: needle technique instead"],
      ],
    },
    {
      heading: "Airway assessment grades and scores",
      columns: ["Tool", "What it grades", "Grades / components", "What predicts difficulty"],
      rows: [
        ["Modified Mallampati", "Oropharyngeal view, patient sitting, tongue out", "I pillars, II uvula, III base of uvula, IV hard palate only", "Class III-IV"],
        ["Cormack-Lehane", "Laryngoscopic view", "1 full glottis, 2 posterior glottis, 3 epiglottis only, 4 none", "Grade 3-4"],
        ["LEMON", "Difficult laryngoscopy", "Look, Evaluate 3-3-2, Mallampati, Obstruction/obesity, Neck mobility", "Any positive component"],
        ["MOANS", "Difficult bag-mask ventilation", "Mask seal, Obesity/obstruction, Age over 55, No teeth, Stiff lungs", "Two or more"],
        ["Shock index", "Physiological difficulty", "Heart rate divided by systolic BP", "Over 0.9 predicts post-intubation hypotension and arrest"],
        ["Upper Lip Bite Test", "Mandibular protrusion", "I bites above vermilion, II below, III cannot bite", "Class III"],
      ],
    },
    {
      heading: "Noisy breathing and airway obstruction: differential",
      columns: ["Sign", "Level / cause", "Discriminating feature", "First action"],
      rows: [
        ["Snoring", "Pharynx - tongue, soft palate", "Unconscious patient, improves with positioning", "Head tilt-chin lift or jaw thrust, OPA/NPA"],
        ["Gurgling", "Fluid in the airway - vomit, blood, secretions", "Wet bubbling sound", "Suction (Yankauer), recovery position"],
        ["Inspiratory stridor", "Larynx or upper trachea - croup, epiglottitis, foreign body, angioedema, burns", "High-pitched inspiratory noise", "Oxygen, keep calm and upright; call senior; adrenaline for angioedema/croup"],
        ["Hoarse voice", "Vocal cords - laryngeal oedema, burns, nerve injury", "Change in voice", "Early senior airway assessment"],
        ["Wheeze", "Lower airway - asthma, COPD, anaphylaxis", "Expiratory, polyphonic", "Bronchodilator, oxygen"],
        ["Silent chest with effort", "Complete obstruction or near-arrest", "Paradoxical see-saw breathing, no air movement", "Clear airway, back blows/abdominal thrusts if choking, BVM, call for help"],
      ],
    },
    {
      heading: "Confirming tube position",
      columns: ["Method", "Reliability", "Cut-off / finding", "Comment"],
      rows: [
        ["Waveform capnography", "Gold standard", "Sustained square wave over 6 or more breaths", "Works in cardiac arrest if CPR effective; no trace = wrong place"],
        ["Colorimetric CO2 detector", "Good", "Purple to yellow colour change", "Single-use; may fail in low-flow arrest"],
        ["Visualising tube through cords", "Good if videolaryngoscope recorded", "Tube between the cords", "Subjective with direct laryngoscope"],
        ["Auscultation (5 points)", "Poor", "Equal breath sounds, no epigastric gurgle", "Oesophageal sounds transmit; supplementary only"],
        ["Chest X-ray", "Depth only", "Tip 3-5 cm above carina (T3-T4)", "Cannot exclude oesophageal placement"],
        ["SpO2", "Late", "Fall after several minutes", "Preoxygenation masks oesophageal intubation"],
      ],
    },
  ],
  redFlags: [
    "**Stridor at rest, drooling, tripod posture or hoarse voice** - impending upper-airway obstruction; call a senior and do not lie the patient flat.",
    "**Silent chest or see-saw breathing** - complete obstruction or exhaustion.",
    "**Inhalation burn signs** (soot in mouth, singed nasal hair, hoarseness, facial burns) - early definitive airway before oedema.",
    "**GCS 8 or below with vomiting or pooling secretions** - airway not protected.",
    "**SpO2 under 90% despite 15 L/min oxygen** or rising drowsiness with CO2 retention.",
    "**Rapidly expanding neck haematoma or angioedema of tongue and floor of mouth**.",
    "**Cannot intubate, cannot oxygenate** - declare CICO and proceed to front-of-neck access.",
    "**No capnography trace after intubation** - assume oesophageal intubation and remove the tube.",
  ],
  pearls: [
    "**Oxygenation, not intubation, keeps the patient alive** - a well-held two-person bag-mask beats a failed tube.",
    "**'No trace = wrong place'** - waveform capnography is the only reliable confirmation.",
    "**Snoring = tongue, gurgling = fluid, stridor = larynx** - three sounds, three fixes.",
    "**OPA: incisor to jaw angle; NPA: nostril to tragus** - and no OPA if the gag reflex is present.",
    "**Resuscitate before you intubate** - fluids, vasopressor and preoxygenation before the induction drug in shock.",
    "**Ketamine** is the induction agent of choice in shock and bronchospasm in Indian emergency practice.",
    "**Succinylcholine is safe in the first 24 hours of a burn** but dangerous after (hyperkalaemia).",
    "**Airway trumps C-spine** - if jaw thrust fails, a gentle head tilt is justified to save life.",
    "**SOAP-ME** before every intubation; **DOPE** when the ventilated patient deteriorates.",
  ],
  mcqs: [
    {
      id: "emergency-emergency-airway-q1",
      stem: "A 45-year-old man found unconscious after a road traffic crash has snoring respirations and a suspected cervical spine injury. What is the first manoeuvre to open his airway?",
      options: [
        "Head tilt-chin lift",
        "Jaw thrust with manual in-line stabilisation",
        "Immediate orotracheal intubation",
        "Insertion of a nasopharyngeal airway",
      ],
      answer: 1,
      explanation:
        "Jaw thrust lifts the mandible and tongue forward without moving the neck, so with manual in-line stabilisation it is the first manoeuvre when spinal injury is suspected. Head tilt-chin lift extends the neck and is used in non-trauma patients. Intubation is not the first step, and a nasopharyngeal airway is relatively avoided in head trauma with a possible basal skull fracture.",
      difficulty: "easy",
    },
    {
      id: "emergency-emergency-airway-q2",
      stem: "After emergency intubation of a patient in cardiac arrest, which is the most reliable method to confirm that the tube is in the trachea?",
      options: [
        "Bilateral breath sounds on auscultation",
        "Misting of the tube during ventilation",
        "Chest X-ray showing the tube tip above the carina",
        "Sustained waveform capnography trace",
      ],
      answer: 3,
      explanation:
        "A sustained waveform capnography trace over several breaths is the gold standard because exhaled CO2 comes only from the lungs, and effective CPR generates a trace even in arrest. Breath sounds can be transmitted from the stomach, misting occurs with oesophageal tubes too, and a chest X-ray shows depth but cannot exclude an oesophageal tube lying behind the trachea.",
      difficulty: "easy",
    },
    {
      id: "emergency-emergency-airway-q3",
      stem: "Which neuromuscular blocker should be avoided for rapid sequence intubation in a patient with 5-day-old 40% total body surface area burns?",
      options: [
        "Rocuronium",
        "Vecuronium",
        "Succinylcholine",
        "Atracurium",
      ],
      answer: 2,
      explanation:
        "After about 24-72 hours, burns cause proliferation of extrajunctional acetylcholine receptors, so succinylcholine can release enough potassium to cause fatal hyperkalaemic arrest. Rocuronium at 1.2 mg/kg is the preferred alternative for RSI, while vecuronium and atracurium are non-depolarising agents that do not raise potassium, although their onset is slower.",
      difficulty: "moderate",
    },
    {
      id: "emergency-emergency-airway-q4",
      stem: "A semi-conscious patient after a seizure has clenched teeth, a gag reflex and noisy breathing. Which adjunct is most appropriate?",
      options: [
        "Nasopharyngeal airway sized from nostril to tragus",
        "Oropharyngeal airway sized from incisors to angle of jaw",
        "Laryngeal mask airway size 4",
        "Immediate cricothyroidotomy",
      ],
      answer: 0,
      explanation:
        "A nasopharyngeal airway is tolerated in a semi-conscious patient who still has a gag reflex and is ideal when the jaw is clenched after a seizure. An oropharyngeal airway provokes gagging, vomiting and laryngospasm when reflexes are present, a laryngeal mask needs deep unconsciousness and mouth opening, and cricothyroidotomy is reserved for a cannot-intubate, cannot-oxygenate situation.",
      difficulty: "moderate",
    },
    {
      id: "emergency-emergency-airway-q5",
      stem: "A septic patient with BP 80/50 mmHg and heart rate 128/min needs intubation for respiratory failure. Which approach best reduces the risk of peri-intubation cardiac arrest?",
      options: [
        "Propofol 2 mg/kg and succinylcholine, then fluids after the tube is in",
        "Fluid bolus and vasopressor before induction, with reduced-dose ketamine",
        "Fentanyl 3 microgram/kg pretreatment to blunt the pressor response",
        "Avoid preoxygenation to save time and intubate immediately",
      ],
      answer: 1,
      explanation:
        "This is a physiologically difficult airway (shock index 1.6), so the rule is resuscitate before you intubate: give fluid, start a vasopressor and use a haemodynamically stable induction agent such as reduced-dose ketamine. Full-dose propofol and fentanyl both drop the blood pressure further, and skipping preoxygenation in a hypoxaemic septic patient causes rapid desaturation and arrest.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "emergency-emergency-airway-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question:
        "Describe the assessment and stepwise management of the airway in an unconscious adult brought to the emergency department. Add a note on rapid sequence intubation and the failed airway.",
      openingLines: [
        "Airway management is the stepwise opening, protection and oxygenation of the airway; the aim is oxygenation, not the tube, and the tongue falling back is the commonest cause of obstruction in the unconscious patient.",
        "Management moves from positioning and adjuncts to bag-mask ventilation, a supraglottic airway, rapid sequence intubation confirmed by waveform capnography and, if all fail, front-of-neck access.",
      ],
      answer: [
        {
          heading: "Assessment",
          points: [
            "Look, listen, feel: cyanosis, recession, see-saw breathing; snoring, gurgling, stridor, hoarseness; air movement.",
            "Predict difficulty: LEMON (laryngoscopy), MOANS (bag-mask), RODS (SGA), SMART (cricothyroidotomy); Mallampati and Cormack-Lehane grades.",
            "Physiological difficulty: hypoxaemia, hypotension, shock index over 0.9, acidosis - resuscitate before you intubate.",
          ],
        },
        {
          heading: "Basic airway",
          points: [
            "Head tilt-chin lift; jaw thrust with manual in-line stabilisation in trauma.",
            "Suction with a Yankauer catheter; OPA (incisor to jaw angle) if no gag; NPA (nostril to tragus) if gag present.",
            "Oxygen 15 L/min by non-rebreather; titrate to SpO2 94-98%.",
          ],
        },
        {
          heading: "Bag-valve-mask ventilation",
          points: [
            "Two-person technique, oxygen with reservoir, 500-600 mL over 1 s, 10 breaths/min, visible chest rise.",
            "Avoid hyperventilation and gastric inflation; add PEEP valve and adjuncts.",
          ],
        },
        {
          heading: "Advanced airway - RSI",
          points: [
            "7 Ps; SOAP-ME preparation; preoxygenate 3 min (NIV if hypoxaemic); apnoeic oxygenation by nasal cannula 15 L/min.",
            "Induction ketamine 1-2 mg/kg (or etomidate 0.3 mg/kg); paralysis succinylcholine 1.5 mg/kg or rocuronium 1.2 mg/kg.",
            "Videolaryngoscope first, bougie, ETT 7-8 mm; confirm by waveform capnography; tie and X-ray.",
          ],
        },
        {
          heading: "Failed airway",
          points: [
            "DAS plan A-D: limited intubation attempts, SGA rescue, final facemask, then front-of-neck access.",
            "Declare CICO; scalpel-bougie-tube cricothyroidotomy with a 6.0 cuffed tube; needle technique in young children.",
          ],
        },
        {
          heading: "Post-intubation care",
          points: [
            "Sedation and analgesia, lung-protective ventilation (6-8 mL/kg PBW), treat hypotension, DOPE for deterioration, document and airway alert.",
          ],
        },
      ],
      mustDraw: ["DAS plan A-B-C-D failed-intubation flow chart", "Table of LEMON, MOANS and Mallampati grades"],
      markSplit: [
        { part: "Assessment and difficulty prediction", marks: 2 },
        { part: "Basic airway and bag-mask ventilation", marks: 3 },
        { part: "RSI with drugs and confirmation", marks: 3 },
        { part: "Failed airway and post-intubation care", marks: 2 },
      ],
      keywords: ["jaw thrust", "OPA", "NPA", "BVM", "RSI", "capnography", "CICO", "LEMON"],
    },
    {
      id: "emergency-emergency-airway-t2",
      paper: "II",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on airway adjuncts used in emergency care.",
      openingLines: [
        "Airway adjuncts are simple devices that keep the airway open when positioning alone is not enough - the oropharyngeal and nasopharyngeal airways - and supraglottic devices that act as a bridge to a definitive airway.",
        "They do not protect against aspiration and must be sized correctly to work.",
      ],
      answer: [
        {
          heading: "Oropharyngeal (Guedel) airway",
          points: [
            "Size: incisors to angle of mandible; insert inverted and rotate in adults.",
            "Only in patients without a gag reflex; wrong size worsens obstruction.",
          ],
        },
        {
          heading: "Nasopharyngeal airway",
          points: [
            "Size: nostril to tragus; lubricate, bevel to septum.",
            "Tolerated with a gag reflex; relative caution in basal skull fracture and coagulopathy.",
          ],
        },
        {
          heading: "Supraglottic airways",
          points: [
            "LMA, i-gel (sized by weight: 3, 4, 5); second-generation devices have a gastric channel.",
            "Rescue device in failed intubation and first advanced airway in CPR for non-experts.",
          ],
        },
        {
          heading: "Bag-valve-mask and suction",
          points: [
            "Self-inflating bag with reservoir and oxygen 15 L/min; two-person grip.",
            "Rigid Yankauer suction under direct vision.",
          ],
        },
      ],
      mustDraw: ["Table of adjunct, sizing, indication, contraindication"],
      markSplit: [
        { part: "OPA and NPA with sizing", marks: 2 },
        { part: "Supraglottic airways", marks: 2 },
        { part: "Bag-mask and suction", marks: 1 },
      ],
      keywords: ["Guedel", "nasopharyngeal", "i-gel", "LMA", "gag reflex"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Tintinalli's Emergency Medicine: A Comprehensive Study Guide, 9th edition, 2020",
    "Walls RM, Brown CA. Manual of Emergency Airway Management, 6th edition, 2022",
    "Difficult Airway Society 2025 guidelines for management of unanticipated difficult tracheal intubation in adults",
    "Society of Critical Care Medicine Clinical Practice Guidelines for Rapid Sequence Intubation in the Critically Ill Adult, 2023",
    "European Resuscitation Council Guidelines 2025; American Heart Association Guidelines for CPR and ECC 2025",
    "All India Difficult Airway Association (AIDAA) guidelines for management of the unanticipated difficult airway, 2016",
    "WHO/ICRC Basic Emergency Care: approach to the acutely ill and injured, 2018",
  ],
});

export default topics;
