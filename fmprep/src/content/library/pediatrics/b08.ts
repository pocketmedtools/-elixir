import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "pediatrics-neonatal-resuscitation",
  title: "Neonatal Resuscitation",
  oneLiner:
    "**Neonatal resuscitation** is the sequence of **warmth, airway, breathing (bag and mask ventilation), circulation (chest compressions) and drugs (adrenaline)** that helps a newborn who does not breathe or whose heart rate stays **below 100/min** after birth; the core rule of **NSSK** and the **golden minute** is that an apnoeic or gasping baby must be **ventilated within 60 seconds of birth**, because **effective ventilation alone revives over 90% of babies who need help**.",
  frequency: "core",
  keywords: [
    "NRP",
    "NSSK",
    "Navjaat Shishu Suraksha Karyakram",
    "golden minute",
    "Helping Babies Breathe",
    "HBB",
    "IAP NRP FGM",
    "birth asphyxia",
    "perinatal asphyxia",
    "bag and mask ventilation",
    "positive pressure ventilation",
    "PPV",
    "MR SOPA",
    "chest compressions 3:1",
    "adrenaline",
    "epinephrine",
    "Apgar score",
    "hypoxic-ischaemic encephalopathy",
    "HIE",
    "delayed cord clamping",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Neonatal resuscitation** is the set of interventions at birth that support the **transition from fetal to air-breathing life** in a baby who is apnoeic, gasping or has a **heart rate under 100/min**. [AHA-AAP NRP 2025]",
        "About **85%** of term babies breathe within 10-30 seconds on their own, about **10%** start after drying and stimulation, about **5%** need **positive pressure ventilation (PPV)**, about **2%** are intubated and fewer than **1 in 1000** need chest compressions or adrenaline. [AHA-AAP NRP 2025]",
        "The take-home ratio: **ventilation is the single most important intervention** - for every baby who needs compressions or drugs, several dozen need only a bag and mask. [ILCOR CoSTR 2025]",
        "Globally about **2.3 million** newborns die in the first month each year, and **intrapartum-related events (birth asphyxia)** cause roughly **a quarter** of these deaths, almost all in low- and middle-income countries. [UN IGME 2023]",
        "India's **neonatal mortality rate is about 19 per 1000 live births** (SRS 2021); **birth asphyxia and birth injury** account for roughly **one in five** neonatal deaths, after prematurity and alongside sepsis. [SRS 2021]",
        "With about **25 million births a year** in India, around **2.5 million** babies need some help to breathe and a smaller number need advanced resuscitation - so every delivery point needs one trained person. [NSSK MoHFW]",
        "**Navjaat Shishu Suraksha Karyakram (NSSK)**, launched by MoHFW in **2009**, trains doctors, staff nurses and ANMs at every delivery point in **basic newborn care and resuscitation**, built around the **golden minute**. [NSSK MoHFW]",
        "The **IAP-NNF Neonatal Resuscitation Programme - First Golden Minute (NRP FGM)** and **Helping Babies Breathe (HBB, AAP, 3rd edition 2021)** are the parallel training programmes used in India. [HBB 3e 2021]",
      ],
    },
    {
      heading: "Aetiology and risk factors (anticipating the baby who needs help)",
      points: [
        "**Antenatal risks**: preterm labour, maternal **hypertension or pre-eclampsia**, diabetes, anaemia, **IUGR**, oligo- or polyhydramnios, multiple pregnancy, no antenatal care and known fetal anomaly. [AHA-AAP NRP 2025]",
        "**Intrapartum risks**: **non-reassuring fetal heart rate**, **meconium-stained liquor**, prolonged or obstructed labour, **malpresentation (breech)**, cord prolapse, **abruption or placenta praevia**, chorioamnionitis and instrumental or emergency caesarean delivery. [AHA-AAP NRP 2025]",
        "**Maternal drugs**: general anaesthesia, **magnesium sulphate** and **opioids** given within 4 hours of birth can depress the baby's breathing. [Nelson 22e]",
        "**Gestation is the biggest single predictor**: the more preterm the baby, the more likely it is to need PPV, because of surfactant deficiency, a weak chest wall and poor respiratory drive. [ILCOR CoSTR 2025]",
        "**Up to half** of babies who need resuscitation have **no identifiable risk factor** beforehand - so a trained person and checked equipment must be present at **every** birth. [AHA-AAP NRP 2025]",
        "The **four pre-birth questions** for the team brief: **gestational age? amniotic fluid clear? additional risk factors? umbilical cord management plan?** [AHA-AAP NRP 2025]",
        "**System risks in India**: home or sub-centre deliveries without a trained attendant, unchecked or wrong-sized bags and masks, absent radiant warmers and power cuts - addressed by the **Newborn Care Corner (NBCC)** at every delivery point. [NSSK MoHFW]",
      ],
    },
    {
      heading: "Pathophysiology - why ventilation works",
      points: [
        "At birth the **fluid-filled lungs** must aerate: the first breaths create negative pressures of 30-40 cm H2O, lung fluid moves into the interstitium and is absorbed through **epithelial sodium channels** switched on by labour catecholamines. [Nelson 22e]",
        "**Lung aeration is the key trigger** of circulatory transition: oxygen and lung expansion drop **pulmonary vascular resistance**, pulmonary blood flow rises, left atrial pressure exceeds right and the **foramen ovale closes**; the **ductus arteriosus** constricts as PaO2 rises. [Nelson 22e]",
        "When gas exchange fails (cord compression, abruption, maternal hypotension), the fetus develops **hypoxaemia, hypercarbia and metabolic acidosis**, and redistributes blood to the **brain, heart and adrenals** (diving reflex) at the cost of gut, kidneys and skin. [Nelson 22e]",
        "**Primary apnoea**: with hypoxia the baby first breathes rapidly, then stops; heart rate falls and blood pressure is maintained - **drying and stimulation** can restart breathing at this stage. [AHA-AAP NRP 2025]",
        "**Secondary apnoea**: if hypoxia continues the baby **gasps**, then stops again; heart rate and blood pressure fall and **stimulation no longer works** - only **PPV** will restart breathing. [AHA-AAP NRP 2025]",
        "Because **primary and secondary apnoea look identical at birth**, an apnoeic baby who does not respond to brief stimulation must be treated as being in secondary apnoea and **ventilated at once** - the physiological basis of the golden minute. [NSSK MoHFW]",
        "Neonatal **bradycardia is almost always hypoxic**, not cardiac: the myocardium slows because it is starved of oxygen, so a **rising heart rate is the best sign of effective ventilation**. [ILCOR CoSTR 2025]",
        "**Gasping is not effective breathing** - it is a brainstem reflex of severe hypoxia and is treated exactly like apnoea. [NSSK MoHFW]",
        "**Hyperoxia is harmful**: oxygen free radicals injure lungs, brain and retina, and resuscitating term babies with **100% oxygen increases mortality** compared with air - hence starting with **21%** at 35 weeks or more. [ILCOR CoSTR 2025]",
        "Prolonged hypoxia-ischaemia causes energy failure, **glutamate excitotoxicity** and a delayed **secondary energy failure at 6-72 hours** - the window that **therapeutic hypothermia** targets. [Nelson 22e]",
      ],
    },
    {
      heading: "Classification and scores examiners ask",
      points: [
        "**Apgar score** (Virginia Apgar, 1952) scores **heart rate, respiratory effort, muscle tone, reflex irritability and colour**, 0-2 each, at **1 and 5 minutes** (and every 5 minutes to 20 minutes if under 7). [Nelson 22e]",
        "The **Apgar score is never used to decide resuscitation** - resuscitation starts before the 1-minute score, guided by **breathing, heart rate and tone**. [AHA-AAP NRP 2025]",
        "**ICD-10 birth asphyxia (P21)**: **severe** = 1-minute Apgar **0-3**; **mild-moderate** = 1-minute Apgar **4-7**, used by the **NNPD** and Indian HMIS. [WHO ICD-10]",
        "**NNPD clinical definition**: **moderate asphyxia** = slow or gasping breathing at 1 minute; **severe asphyxia** = no breathing at 1 minute - useful where Apgar is not recorded. [NNPD India]",
        "**ACOG-AAP criteria for intrapartum asphyxia** sufficient to cause HIE: **cord arterial pH under 7.0 or base deficit 12 mmol/L or more**, **Apgar under 5 at 5 and 10 minutes**, early **moderate-severe encephalopathy** and **multi-organ dysfunction**. [ACOG-AAP 2014]",
        "**Sarnat staging of HIE** (table below): **stage 1 mild** (hyperalert, under 24 hours), **stage 2 moderate** (lethargy, hypotonia, seizures), **stage 3 severe** (stupor or coma, flaccid, absent reflexes). [Nelson 22e]",
        "**Vigorous** baby (term, good tone, breathing or crying) gets **routine care with mother**; a **non-vigorous** baby (apnoea, gasping, poor tone) goes to the **radiant warmer for initial steps**. [AHA-AAP NRP 2025]",
      ],
    },
    {
      heading: "Clinical assessment at birth - the three questions",
      points: [
        "Ask three questions the moment the baby is born: **Term gestation? Good muscle tone? Breathing or crying?** - if all are yes, the baby stays **skin-to-skin with the mother**. [AHA-AAP NRP 2025]",
        "NSSK simplifies this to one question: **Is the baby breathing or crying?** - if not, start the **initial steps within 30 seconds** and **bag and mask ventilation within 60 seconds**. [NSSK MoHFW]",
        "**Meconium-stained liquor** signals fetal hypoxia; ask whether the baby is **vigorous** - but the answer no longer changes the first steps, since routine tracheal suction has been dropped. [AHA-AAP NRP 2025]",
        "**Note the time of birth** (start a clock) - every later decision runs on **30-second and 60-second** cycles. [AHA-AAP NRP 2025]",
        "**Breathing** is judged by looking at chest movement; **gasping, irregular or absent** breathing all mean PPV. [NSSK MoHFW]",
        "**Laboured breathing or persistent central cyanosis** in a baby who is breathing with heart rate 100/min or more needs **pulse oximetry**, and **CPAP or supplemental oxygen** titrated to targets - not PPV. [AHA-AAP NRP 2025]",
        "**Colour is unreliable**: most healthy newborns stay blue for several minutes; **acrocyanosis** is normal, and colour is no longer used to judge oxygenation - use **pulse oximetry**. [ILCOR CoSTR 2025]",
      ],
    },
    {
      heading: "Examination during resuscitation - heart rate and oxygenation",
      points: [
        "**Heart rate is the key sign** at every decision point: above **100/min** good, **60-99/min** ventilate better, **under 60/min** after effective ventilation means chest compressions. [AHA-AAP NRP 2025]",
        "**Auscultation** of the precordium for **6 seconds, multiplied by 10**, is the quick initial method; palpating the **umbilical stump** is easy but often underestimates heart rate. [NSSK MoHFW]",
        "**ECG leads (3-lead)** give the most accurate and rapid heart rate during PPV and compressions and are recommended whenever compressions are needed; **pulse oximetry** may not read when perfusion is poor. [AHA-AAP NRP 2025]",
        "**Pulse oximeter probe on the right hand or wrist (pre-ductal)**; attach the sensor to the baby first, then to the monitor, for a reading within about **1-2 minutes**. [AHA-AAP NRP 2025]",
        "**Pre-ductal SpO2 targets**: **1 min 60-65%, 2 min 65-70%, 3 min 70-75%, 4 min 75-80%, 5 min 80-85%, 10 min 85-95%** - titrate oxygen to these, avoiding both hypoxaemia and hyperoxaemia. [AHA-AAP NRP 2025]",
        "**Signs of effective PPV**: **visible gentle chest rise** with each breath, bilateral breath sounds and, most importantly, a **rising heart rate** within 15-30 seconds. [ILCOR CoSTR 2025]",
        "After stabilisation examine for **birth injuries** (cephalhaematoma, Erb palsy, clavicle fracture), **malformations** (cleft palate, scaphoid abdomen of diaphragmatic hernia), **tone and encephalopathy** (Sarnat). [Nelson 22e]",
        "**Body temperature** should be **36.5-37.5 °C**; record the admission temperature as a quality indicator - each 1 °C fall below 36.5 °C increases mortality in preterm babies. [AHA-AAP NRP 2025]",
      ],
    },
    {
      heading: "Differential diagnosis - the baby who does not respond",
      points: [
        "The commonest cause of failure is **ineffective ventilation** (mask leak, poor head position, blocked airway, low pressure) - correct with **MR SOPA** before suspecting anything else. [AHA-AAP NRP 2025]",
        "**Pneumothorax**: sudden deterioration during PPV, **unilateral reduced breath sounds**, shift of apex; **transillumination** or needle thoracocentesis in the 4th intercostal space anterior axillary line (or 2nd space mid-clavicular). [Nelson 22e]",
        "**Congenital diaphragmatic hernia**: **scaphoid abdomen**, bowel sounds in the chest, heart sounds shifted to the right - **avoid bag and mask**, intubate at once and pass an orogastric tube. [AHA-AAP NRP 2025]",
        "**Choanal atresia** (bilateral): cyanosis at rest relieved by **crying**, a catheter cannot pass through the nose - insert an **oral airway**. [Nelson 22e]",
        "**Pierre Robin sequence**: micrognathia and glossoptosis obstruct the airway - place **prone** and pass a nasopharyngeal tube; a **laryngeal mask** may rescue. [AHA-AAP NRP 2025]",
        "**Hypovolaemic shock** (abruption, cord accident, fetomaternal bleed): **pallor, weak pulses, poor response despite good ventilation** - give **normal saline 10 mL/kg** or O-negative blood. [AHA-AAP NRP 2025]",
        "**Cyanotic congenital heart disease or PPHN**: good ventilation and heart rate but **SpO2 stays low**; pre- and post-ductal difference over 3% suggests PPHN - see the Congenital Heart Disease topic. [Nelson 22e]",
        "**Maternal drug depression** (opioids, general anaesthesia, magnesium): poor respiratory drive with good heart rate - **ventilate**; naloxone is not part of delivery-room resuscitation. [AHA-AAP NRP 2025]",
        "**Neuromuscular disease** (spinal muscular atrophy, congenital myotonic dystrophy): persistent hypotonia and weak effort despite normal heart rate and oxygenation. [Nelson 22e]",
      ],
    },
    {
      heading: "Preparation and equipment - before every birth",
      points: [
        "**Warm the room** (NSSK **25-28 °C**; NRP **23-25 °C**), switch the **radiant warmer on 20-30 minutes before birth**, and keep **two pre-warmed towels** ready. [NSSK MoHFW]",
        "**Self-inflating bag** with a reservoir and **pressure-release valve (30-40 cm H2O)**; NSSK uses a **240 mL** neonatal bag and NRP accepts bags of **200-750 mL** - check it by occluding the outlet and squeezing. [NSSK MoHFW]",
        "**Round cushioned face masks**: **size 0** for preterm/LBW and **size 1** for term - the mask should cover the **chin, mouth and nose but not the eyes**. [NSSK MoHFW]",
        "**Suction**: **mucus extractor or bulb syringe**, and mechanical suction set at **under 100 mm Hg** with 10F and 12F catheters. [AHA-AAP NRP 2025]",
        "**Advanced kit** (district hospital/SNCU): **laryngoscope with blades 00, 0 and 1**, **endotracheal tubes 2.5-4.0 mm**, **laryngeal mask size 1**, **colorimetric CO2 detector**, blended oxygen, **T-piece resuscitator**, pulse oximeter, ECG, **umbilical venous catheter**, adrenaline and saline. [AHA-AAP NRP 2025]",
        "**Equipment checklist mnemonic**: **Warm - Clear airway - Auscultate - Ventilate - Oxygenate - Intubate - Medicate - Thermoregulate**, verified at every birth. [AHA-AAP NRP 2025]",
        "**One trained person** whose only responsibility is the baby must attend **every birth**; for a high-risk birth a **team** with intubation and drug skills is called **before delivery**, with a pre-birth team briefing. [ILCOR CoSTR 2025]",
        "**Newborn Care Corner (NBCC)** at every delivery point (sub-centre upwards) provides radiant warmer, bag and mask, suction and a resuscitation surface; NBSU at FRU/CHC and **SNCU** at district hospitals give the next levels of care. [NSSK MoHFW]",
      ],
    },
    {
      heading: "Management at a primary delivery point - NSSK protocol and the golden minute",
      points: [
        "**Vigorous baby**: dry on the mother's abdomen, **skin-to-skin**, **delay cord clamping 1-3 minutes** (at least **60 seconds**), breastfeed within 1 hour - no suction, no separation. [NSSK MoHFW]",
        "**Not breathing or gasping**: clamp and cut the cord (unless a team can resuscitate with an intact cord) and move the baby to the **radiant warmer**. [NSSK MoHFW]",
        "**Initial steps within 30 seconds** - **Warm, Position, Clear airway only if needed, Dry, Stimulate, Reposition**: head in **slight extension (sniffing position)** with a shoulder roll, suction **mouth before nose** only if secretions block the airway, dry and remove the wet towel, rub the back or flick the soles once or twice. [NSSK MoHFW]",
        "**Golden minute**: if the baby is still not breathing or is gasping after the initial steps, start **bag and mask ventilation with room air** so that ventilation is under way **within 60 seconds of birth**. [NSSK MoHFW]",
        "**Rate 40-60 breaths/min** - say **Breathe-two-three** (squeeze on breathe, release on two-three); use the **minimum pressure that gives gentle chest rise**, usually **20-25 cm H2O**, sometimes **30-40 cm H2O** for the first breaths of a term baby. [AHA-AAP NRP 2025]",
        "**Hold the mask** with the C-grip (thumb and index finger on the rim, other fingers lifting the jaw), and **watch the chest** - if no chest rise, apply the corrective steps **MR SOPA**. [AHA-AAP NRP 2025]",
        "After **30 seconds of effective ventilation** reassess breathing and heart rate: **HR 100/min or more with spontaneous breathing** - stop gradually and give post-resuscitation care; **HR 60-99** - continue ventilation, recheck technique; **HR under 60** - start compressions if trained, call for help and arrange **referral while ventilating**. [NSSK MoHFW]",
        "**Never stop ventilation for transport**: a baby referred from a PHC must be ventilated, kept warm (skin-to-skin or wrapped) and accompanied by a trained worker in a **JSSK/108 ambulance**, with a referral slip. [NSSK MoHFW]",
        "**Meconium-stained liquor, non-vigorous baby**: perform the same initial steps and **start PPV within 1 minute**; **routine intubation and tracheal suction are not recommended**, and intrapartum oropharyngeal suction before delivery of the shoulders is obsolete. [AHA-AAP NRP 2025]",
      ],
    },
    {
      heading: "Management in hospital / SNCU - advanced resuscitation (NRP algorithm)",
      points: [
        "**Indication for PPV**: **apnoea, gasping, or heart rate under 100/min** after the initial steps; attach **pulse oximetry** and consider ECG once PPV starts. [AHA-AAP NRP 2025]",
        "**Starting oxygen**: **21% (room air)** for babies **35 weeks or more**, **21-30%** for babies **under 35 weeks**, then titrate to the pre-ductal SpO2 targets with an air-oxygen blender. [AHA-AAP NRP 2025]",
        "**PEEP of about 5 cm H2O** with PPV is suggested, especially in preterm babies, using a **T-piece resuscitator** or a self-inflating bag with a PEEP valve. [ILCOR CoSTR 2025]",
        "**Alternative airway**: intubate or insert a **laryngeal mask (34 weeks or more, about 2 kg or more)** if mask ventilation fails, PPV is prolonged, or chest compressions are needed; limit each intubation attempt to about **30 seconds**. [AHA-AAP NRP 2025]",
        "**Chest compressions** when **HR stays under 60/min after at least 30 seconds of PPV that moves the chest** (preferably via an alternative airway): **two-thumb encircling technique** on the **lower third of the sternum**, depth **one-third of the AP diameter**, ratio **3:1** - **90 compressions and 30 breaths a minute** (One-and-Two-and-Three-and-Breathe). [AHA-AAP NRP 2025]",
        "Increase oxygen to **100%** when compressions start and **wean** by SpO2 once the heart rate recovers; reassess heart rate after **60 seconds** of compressions. [AHA-AAP NRP 2025]",
        "**Adrenaline** if HR stays **under 60/min after 60 seconds of compressions with 100% oxygen**: **IV/IO 0.01-0.03 mg/kg** (0.1-0.3 mL/kg of **0.1 mg/mL**) flushed with 3 mL saline, repeat every **3-5 minutes**; the **endotracheal 0.05-0.1 mg/kg** dose is used only while IV access is being obtained. [AHA-AAP NRP 2025]",
        "**Emergency umbilical venous catheter** (3.5-5 Fr) inserted only **2-4 cm** until blood flows back is the preferred route; **intraosseous** access is the alternative. [AHA-AAP NRP 2025]",
        "**Volume** for suspected blood loss or no response: **normal saline 10 mL/kg over 5-10 minutes**, repeat if needed, or **O-negative packed cells**. [AHA-AAP NRP 2025]",
        "**Not recommended in the delivery room**: **sodium bicarbonate, naloxone, calcium, atropine**, sustained inflations over 5 seconds in preterm babies, and routine tracheal suction for meconium. [ILCOR CoSTR 2025]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Preterm under 32 weeks**: place in a **polyethylene bag or wrap without drying** under the warmer, use a cap and thermal mattress, start **CPAP 5-6 cm H2O** if breathing with distress, and use gentle PPV with PEEP. [AHA-AAP NRP 2025]",
        "**Preterm cord management**: in preterm babies **not needing immediate resuscitation**, delay clamping **at least 60 seconds**; **cord milking is not recommended under 28 weeks** because of the risk of intraventricular haemorrhage. [AHA-AAP NRP 2025]",
        "**Non-vigorous term and late-preterm babies (35-42 weeks)**: **intact cord milking may be reasonable** as an alternative to immediate clamping - a 2025 change. [AHA-AAP NRP 2025]",
        "**Home or sub-centre birth**: a trained ANM uses the **golden minute** with a bag and mask; **mouth-to-mask** ventilation is a last resort if no bag is available. [HBB 3e 2021]",
        "**Congenital diaphragmatic hernia** - intubate and decompress the stomach; **hydrops** - may need immediate paracentesis or thoracocentesis; **Pierre Robin** - prone or nasopharyngeal airway. [AHA-AAP NRP 2025]",
        "**Limits of viability**: decisions not to start resuscitation in extremely preterm babies or lethal anomalies should be made **with the parents before birth** and follow unit policy; Indian units vary widely by available NICU care. [IAP NRP FGM]",
        "**Stopping resuscitation**: if there is **no detectable heart rate after all steps** are completed, it is reasonable to **redirect goals of care at about 20 minutes after birth**, individualised with the team and family. [AHA-AAP NRP 2025]",
        "**Infection prevention**: hand hygiene, sterile cord cutting and **disinfection of bags and masks** after every use (high-level disinfection) - contaminated equipment spreads late-onset sepsis in SNCUs. [NSSK MoHFW]",
      ],
    },
    {
      heading: "Post-resuscitation care, complications and prognosis",
      points: [
        "**Post-resuscitation care**: keep warm (avoid **hyperthermia**, which worsens brain injury), monitor heart rate, breathing, SpO2 and temperature, start feeds or IV fluids, and check **blood glucose** within the first hour. [AHA-AAP NRP 2025]",
        "**Hypoglycaemia** is common after asphyxia because of anaerobic glycolysis - keep glucose **above 45 mg/dL**, giving **10% dextrose 2 mL/kg IV** then an infusion if low. [NNF CPG 2020]",
        "**HIE**: assess with **Sarnat staging** in the first 6 hours; babies **36 weeks or more with moderate-severe HIE** are candidates for **therapeutic hypothermia (33.5 °C for 72 hours, started within 6 hours)** only in a tertiary NICU. [Nelson 22e]",
        "**HELIX trial (2021)** in India, Sri Lanka and Bangladesh found that cooling **did not reduce death or disability and increased mortality** in low- and middle-income settings - so cooling is **not** recommended outside well-equipped NICUs. [HELIX Lancet Glob Health 2021]",
        "**Multi-organ dysfunction** after asphyxia: **seizures** (phenobarbitone 20 mg/kg IV), **acute kidney injury** (restrict fluids, watch urine output), **myocardial dysfunction** (inotropes), **NEC**, **SIADH**, **coagulopathy** and **PPHN**. [Nelson 22e]",
        "**Complications of resuscitation**: **pneumothorax**, oesophageal intubation, tube displacement, rib or liver injury from compressions, **retinopathy and lung injury** from hyperoxia, and **hypothermia** during prolonged efforts. [AHA-AAP NRP 2025]",
        "**Prognosis by HIE stage**: **mild** - almost always normal outcome; **moderate** - roughly a quarter to a third die or have disability; **severe** - most die or survive with **cerebral palsy, epilepsy and intellectual disability**. [Nelson 22e]",
        "A baby with **no heart rate at 10 minutes** has a high risk of death or disability, but outcome is not uniformly fatal - continue if all steps are not completed and reassess with the team. [AHA-AAP NRP 2025]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "**Refer to SNCU** any baby who needed **PPV for more than a minute or two**, chest compressions or drugs, has **HR or breathing still abnormal**, encephalopathy, seizures, birth weight under 1800 g or other danger signs. [NSSK MoHFW]",
        "**Before referral** stabilise: warm (skin-to-skin, KMC position), **airway and ventilation**, glucose (breastfeed or IV dextrose), and write a note with **time of first breath, Apgar, steps done and drugs given**. [NSSK MoHFW]",
        "**Monitoring after mild resuscitation**: heart rate, respiratory rate, temperature and colour every **15-30 minutes for 2 hours**, then 4-hourly for 24 hours; observe feeding and urine output. [NNF CPG 2020]",
        "**Follow-up of asphyxiated babies**: neurodevelopmental assessment at **3, 6, 9, 12 and 18 months**, **hearing screening (OAE/BERA)** and **ROP screening** where indicated, through the **DEIC under RBSK**. [RBSK MoHFW]",
        "**Early intervention** (physiotherapy, stimulation) for babies with moderate-severe HIE improves function; refer to **District Early Intervention Centre (DEIC)** - see the Developmental Milestones topic. [RBSK MoHFW]",
        "**Debrief the team** after every resuscitation and document using a structured checklist - **audit** of resuscitation events and admission temperatures is part of **LaQshya** labour room quality. [LaQshya MoHFW 2017]",
        "**Counsel the parents** honestly about what happened, the likely course and warning signs; offer support and follow-up. [ILCOR CoSTR 2025]",
      ],
    },
    {
      heading: "Prevention, training and national programme link",
      points: [
        "**Prevention of asphyxia** starts with **antenatal care** (PMSMA), partograph-guided labour monitoring, timely referral of high-risk pregnancies and **institutional delivery** under **JSY/JSSK**. [MoHFW 2024]",
        "**NSSK training** is a **2-day** course for staff at all delivery points covering **essential newborn care, thermal protection, the golden minute and bag-mask ventilation**, with skills practice on a manikin. [NSSK MoHFW]",
        "**Skills decay within months** - **frequent low-dose refresher drills** and simulation (every few months) keep competence; the NRP recommends refresher training more often than every 2 years. [ILCOR CoSTR 2025]",
        "**India Newborn Action Plan (INAP, 2014)** targets single-digit NMR and stillbirth rate by 2030; **SNCU, NBSU and NBCC** form the facility tiers of newborn care. [INAP MoHFW 2014]",
        "**LaQshya (2017)** labour-room quality checklist includes **functional NBCC**, trained staff on every shift, and audit of birth asphyxia and resuscitation. [LaQshya MoHFW 2017]",
        "**HBNC/HBYC**: ASHAs visit at home and identify babies with **asphyxia sequelae, poor feeding or danger signs** for referral - see the Newborn Care topic. [HBNC MoHFW]",
        "**Family physician role**: keep the NBCC ready, run drills, attend every birth in your facility with a checked bag and mask, and document - most neonatal resuscitations happen where a family doctor or nurse is the only person present. [IAP NRP FGM]",
      ],
    },
    {
      heading: "Latest guideline updates (2023-2026)",
      points: [
        "**AHA-AAP 2025 Neonatal Resuscitation Guidelines** (Circulation, October 2025) keep the **ventilation-first** algorithm and the **21% oxygen start** for babies 35 weeks or more. [AHA-AAP NRP 2025]",
        "**Cord management 2025**: delay clamping **at least 60 seconds** in term and preterm babies not needing resuscitation; **intact cord milking may be reasonable for non-vigorous babies 35-42 weeks**; **no cord milking under 28 weeks**. [AHA-AAP NRP 2025]",
        "**PEEP of about 5 cm H2O** is suggested whenever PPV is given, and **sustained inflations over 5 seconds** are not recommended in preterm babies. [ILCOR CoSTR 2025]",
        "**Supraglottic airway (laryngeal mask)** is recognised as a primary or rescue interface for babies **34 weeks or more** when mask ventilation fails or intubation is not possible. [ILCOR CoSTR 2025]",
        "**ECG** is recommended for accurate heart rate when chest compressions are needed; **adrenaline is preferably IV/IO**, with repeat doses every 3-5 minutes. [AHA-AAP NRP 2025]",
        "**Non-vigorous meconium-stained babies**: the 2020 advice against **routine laryngoscopy and tracheal suction** is retained - start PPV within the first minute. [AHA-AAP NRP 2025]",
        "**Redirecting care**: if no heart rate after all steps, discussion of stopping at **about 20 minutes** after birth remains the guidance, individualised to each case. [AHA-AAP NRP 2025]",
        "**WHO and HBB 3rd edition (2021)** keep the **golden minute** as the core of basic resuscitation in low-resource settings, combined with essential newborn care - the model NSSK follows. [HBB 3e 2021]",
        "**HELIX (2021)** changed Indian practice: therapeutic hypothermia is **not** advised in low-resource settings and is reserved for tertiary NICUs with full intensive care support. [HELIX Lancet Glob Health 2021]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic viva**: What is the golden minute? - the **first 60 seconds after birth**, within which an apnoeic or gasping baby must have received initial steps and **started bag and mask ventilation**. [NSSK MoHFW]",
        "**Commonest mistake**: suctioning every baby, or suctioning **nose before mouth** - suction only if secretions block the airway, and **mouth first** (M before N) to avoid gasping aspiration. [NSSK MoHFW]",
        "**Second mistake**: starting chest compressions without first securing **effective ventilation** - compressions start only after **30 seconds of PPV that moves the chest**. [AHA-AAP NRP 2025]",
        "**Ratio question**: newborn **3:1** (90 compressions + 30 breaths per minute); child and infant two-rescuer **15:2**; adult **30:2**. [AHA-AAP NRP 2025]",
        "**Oxygen question**: start term resuscitation with **21% oxygen**, go to **100%** only when compressions start. [AHA-AAP NRP 2025]",
        "**Apgar trap**: the Apgar score is **not** used to start or guide resuscitation - examiners penalise answers that say otherwise. [AHA-AAP NRP 2025]",
        "**Drug trap**: adrenaline concentration is **0.1 mg/mL (old 1:10,000)**, not the 1 mg/mL (1:1000) ampoule; dilute **1 mL in 9 mL saline**. [AHA-AAP NRP 2025]",
        "**Draw**: the **NSSK/NRP flow chart** with the 30-second boxes and heart-rate decisions; it carries most of the marks in a 10-mark answer. [IAP NRP FGM]",
      ],
    },
  ],
  tables: [
    {
      heading: "Drugs and fluids in neonatal resuscitation and post-resuscitation care",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        [
          "Oxygen",
          "Start 21% (35 weeks or more) or 21-30% (under 35 weeks) via blender; 100% once compressions start",
          "Titrate every 30-60 s to pre-ductal SpO2 targets (5 min 80-85%, 10 min 85-95%)",
          "Hyperoxia: oxidative injury, ROP, higher mortality with 100% start in term babies",
        ],
        [
          "Adrenaline (epinephrine) 0.1 mg/mL",
          "IV/IO 0.01-0.03 mg/kg (0.1-0.3 mL/kg) rapid push, flush 3 mL saline; ET 0.05-0.1 mg/kg (0.5-1 mL/kg)",
          "Repeat every 3-5 min if HR under 60/min; give IV dose as soon as access is achieved after an ET dose",
          "Do not use the 1 mg/mL ampoule undiluted; high doses cause hypertension, IVH and tachyarrhythmia",
        ],
        [
          "Normal saline 0.9% (volume expander)",
          "10 mL/kg IV/UVC/IO over 5-10 min",
          "Repeat once if signs of hypovolaemia persist",
          "Rapid infusion in preterm babies risks IVH; not routine without suspected blood loss",
        ],
        [
          "O-negative packed red cells",
          "10 mL/kg IV over 5-10 min",
          "For severe acute fetal blood loss (abruption, praevia, cord tear)",
          "Cross-match later; transfusion reactions, volume overload",
        ],
        [
          "10% dextrose (post-resuscitation)",
          "2 mL/kg IV bolus, then infusion at GIR 6-8 mg/kg/min",
          "Recheck glucose 30 min after correction; keep above 45 mg/dL",
          "Avoid 25% dextrose (hyperosmolar, rebound hypoglycaemia); hyperglycaemia also worsens brain injury",
        ],
        [
          "Phenobarbitone (seizures of HIE)",
          "20 mg/kg IV over 20 min; extra 10 mg/kg doses to total 40 mg/kg",
          "Maintenance 3-5 mg/kg/day once daily",
          "Respiratory depression, hypotension; no prophylactic use in asphyxia",
        ],
        [
          "Sodium bicarbonate / naloxone",
          "Not recommended in delivery-room resuscitation",
          "Not applicable",
          "Bicarbonate: hyperosmolar, IVH, worsens intracellular acidosis; naloxone: seizures in opioid-exposed babies, delays ventilation",
        ],
      ],
    },
    {
      heading: "Equipment sizes by weight and gestation",
      columns: ["Weight / gestation", "Face mask", "ET tube (mm ID)", "ET depth at lip and laryngoscope blade"],
      rows: [
        ["Under 1 kg / under 28 weeks", "Size 0 (preterm)", "2.5", "5.5-6.5 cm; blade 00"],
        ["1-2 kg / 28-34 weeks", "Size 0", "3.0", "7.0-7.5 cm; blade 0"],
        ["2-3 kg / 34-38 weeks", "Size 1 (term); LMA size 1 possible", "3.5", "8.0-8.5 cm; blade 1"],
        ["Over 3 kg / over 38 weeks", "Size 1", "3.5-4.0", "8.5-9.0 cm; blade 1"],
        ["Quick depth rules", "Mask covers chin, mouth and nose, not eyes", "Tube size about gestation in weeks / 10", "Weight in kg + 6 cm, or nasal-tragus length + 1 cm"],
      ],
    },
    {
      heading: "Apgar score",
      columns: ["Sign", "0", "1", "2"],
      rows: [
        ["Heart rate", "Absent", "Under 100/min", "100/min or more"],
        ["Respiratory effort", "Absent", "Slow, irregular, weak cry", "Good, crying"],
        ["Muscle tone", "Limp", "Some flexion of limbs", "Active movement"],
        ["Reflex irritability (catheter in nose)", "No response", "Grimace", "Cough, sneeze or cry"],
        ["Colour", "Blue or pale all over", "Body pink, extremities blue", "Completely pink"],
      ],
    },
    {
      heading: "Sarnat staging of hypoxic-ischaemic encephalopathy",
      columns: ["Feature", "Stage 1 (mild)", "Stage 2 (moderate)", "Stage 3 (severe)"],
      rows: [
        ["Level of consciousness", "Hyperalert, irritable", "Lethargic or obtunded", "Stupor or coma"],
        ["Tone", "Normal or increased", "Mild hypotonia", "Flaccid"],
        ["Posture", "Mild distal flexion", "Strong distal flexion", "Intermittent decerebration"],
        ["Suck and Moro reflexes", "Weak suck, strong Moro", "Weak or absent suck, weak Moro", "Absent"],
        ["Pupils and autonomic", "Dilated, tachycardia", "Constricted, bradycardia", "Poorly reactive, variable heart rate, apnoea"],
        ["Seizures", "None", "Common", "Uncommon clinically (suppressed EEG)"],
        ["Duration and outcome", "Under 24 hours; normal outcome", "2-14 days; about a quarter to a third die or disabled", "Hours to weeks; most die or have severe disability"],
      ],
    },
    {
      heading: "The baby who does not respond to resuscitation - differential diagnosis",
      columns: ["Condition", "Clue at birth", "Discriminating sign", "Immediate action"],
      rows: [
        ["Ineffective ventilation (commonest)", "No chest rise, HR not rising", "Improves with MR SOPA", "Mask, Reposition, Suction, Open mouth, Pressure up, Alternative airway"],
        ["Pneumothorax", "Sudden worsening during PPV", "Unilateral reduced air entry, positive transillumination", "Needle thoracocentesis, then chest drain"],
        ["Congenital diaphragmatic hernia", "Antenatal scan, respiratory distress", "Scaphoid abdomen, heart sounds on right", "No bag and mask; intubate, orogastric tube"],
        ["Bilateral choanal atresia", "Cyanosis at rest, pink when crying", "Catheter will not pass through nose", "Oral airway, ENT referral"],
        ["Pierre Robin sequence", "Micrognathia, cleft palate", "Tongue falls back and obstructs", "Prone position, nasopharyngeal tube or LMA"],
        ["Hypovolaemia", "Abruption, praevia, cord tear", "Pallor, weak pulses despite good ventilation", "Saline 10 mL/kg or O-negative blood"],
        ["Cyanotic CHD / PPHN", "Good HR, poor SpO2", "Pre- and post-ductal SpO2 gap over 3%; no rise with oxygen", "Stabilise, echocardiography, refer to NICU"],
        ["Maternal drug depression", "Opioid, GA or magnesium before birth", "Good HR, poor respiratory drive", "Continue PPV; naloxone not recommended"],
      ],
    },
    {
      heading: "Key cut-offs and decision points",
      columns: ["Parameter", "Value", "Meaning", "Action"],
      rows: [
        ["Time to initial steps", "Within 30 s of birth", "Warm, position, clear airway if needed, dry, stimulate", "Then reassess breathing"],
        ["Golden minute", "PPV by 60 s", "Apnoea or gasping after initial steps", "Bag and mask, room air, 40-60/min"],
        ["Heart rate", "Under 100/min", "Inadequate oxygenation", "Start or optimise PPV"],
        ["Heart rate", "Under 60/min after 30 s of effective PPV", "Severe hypoxic bradycardia", "Chest compressions 3:1 with 100% oxygen; alternative airway"],
        ["Heart rate", "Under 60/min after 60 s of compressions", "Failure of compressions and ventilation", "Adrenaline IV/IO; consider volume"],
        ["Inflation pressure", "20-25 cm H2O (up to 30-40 for first breaths)", "Minimum that gives chest rise", "Add PEEP about 5 cm H2O"],
        ["Pre-ductal SpO2", "60-65% at 1 min to 85-95% at 10 min", "Normal transition", "Titrate oxygen to target"],
        ["No heart rate", "About 20 min after birth with all steps done", "Very poor prognosis", "Discuss redirecting care with team and family"],
      ],
    },
  ],
  redFlags: [
    "Baby not breathing or gasping at 60 seconds despite initial steps - ventilate now and call for help.",
    "Heart rate under 60/min after 30 seconds of effective ventilation - chest compressions, 100% oxygen and urgent referral.",
    "Sudden deterioration during PPV with asymmetrical chest - suspect pneumothorax.",
    "Scaphoid abdomen with respiratory distress - suspect diaphragmatic hernia; stop bag and mask, intubate.",
    "Needed PPV for more than 1-2 minutes, compressions or adrenaline - admit to SNCU.",
    "Lethargy, hypotonia, poor suck or seizures after resuscitation - moderate-severe HIE; refer to tertiary NICU.",
    "Persistent low SpO2 despite good ventilation and heart rate - cyanotic heart disease or PPHN.",
    "Temperature under 36.5 °C or blood glucose under 45 mg/dL after resuscitation - correct before and during transfer.",
  ],
  pearls: [
    "**Ventilation, ventilation, ventilation** - most newborns needing resuscitation respond to bag and mask alone; the heart slows because of hypoxia.",
    "**Golden minute** = initial steps in 30 seconds and **bag and mask ventilation by 60 seconds**.",
    "**MR SOPA** for poor chest rise: **M**ask adjust, **R**eposition head, **S**uction, **O**pen mouth, **P**ressure increase, **A**lternative airway.",
    "**Breathe-two-three** gives a rate of about **40-60 breaths/min**.",
    "Compressions **3:1**, two-thumb technique, lower third of sternum, depth one-third AP diameter, **120 events/min**.",
    "**Adrenaline 0.1 mg/mL**: IV **0.1-0.3 mL/kg**, ET **0.5-1 mL/kg** - prefer the umbilical vein.",
    "**Room air for term babies**; 100% oxygen only with compressions.",
    "**Suction mouth before nose** (M comes before N), and only if the airway is blocked.",
    "**Apgar never decides resuscitation** - breathing, heart rate and tone do.",
    "**HELIX**: do not cool asphyxiated babies outside a fully equipped NICU in LMIC settings.",
  ],
  mcqs: [
    {
      id: "pediatrics-neonatal-resuscitation-q1",
      stem:
        "A term baby is born at a PHC through clear liquor and is limp and not breathing. After drying, positioning and stimulation the baby is still apnoeic. Under the NSSK golden minute concept, what must happen by 60 seconds after birth?",
      options: [
        "Record the 1-minute Apgar score before deciding on further steps",
        "Begin chest compressions at a ratio of 3:1",
        "Start bag and mask ventilation with room air",
        "Give intramuscular adrenaline and refer",
      ],
      answer: 2,
      explanation:
        "The golden minute means initial steps within 30 seconds and bag and mask ventilation with room air by 60 seconds in a baby who is apnoeic or gasping; most such babies recover with ventilation alone. The Apgar score is never used to decide resuscitation, compressions start only after 30 seconds of effective ventilation with heart rate under 60/min, and adrenaline is given intravenously, never intramuscularly, and only after compressions fail.",
      difficulty: "easy",
    },
    {
      id: "pediatrics-neonatal-resuscitation-q2",
      stem:
        "During bag and mask ventilation of a term newborn the chest does not rise and the heart rate stays at 80/min. What is the most appropriate next step?",
      options: [
        "Apply ventilation corrective steps: adjust mask, reposition head, suction, open mouth, increase pressure",
        "Start chest compressions with 100% oxygen",
        "Give endotracheal adrenaline 0.1 mg/kg",
        "Give normal saline 10 mL/kg through an umbilical venous catheter",
      ],
      answer: 0,
      explanation:
        "No chest rise means ventilation is ineffective, and the commonest reason a baby fails to respond is ineffective ventilation, so the MR SOPA corrective steps come first. Chest compressions are indicated only when heart rate is under 60/min after 30 seconds of ventilation that moves the chest; here the heart rate is 80/min. Adrenaline and volume are reserved for persistent bradycardia under 60/min despite effective ventilation and compressions.",
      difficulty: "moderate",
    },
    {
      id: "pediatrics-neonatal-resuscitation-q3",
      stem:
        "A baby born through thick meconium-stained liquor is non-vigorous with poor tone and no breathing. According to current AHA-AAP and NSSK guidance, the correct approach is:",
      options: [
        "Intubate immediately and perform tracheal suction before any ventilation",
        "Suction the oropharynx on the perineum before the shoulders are delivered",
        "Withhold ventilation until the meconium is cleared from the trachea",
        "Perform initial steps and start positive pressure ventilation within the first minute",
      ],
      answer: 3,
      explanation:
        "Since 2015-2020, and retained in the 2025 guidelines, routine intubation and tracheal suction for non-vigorous meconium-stained babies are no longer recommended because they delay ventilation without reducing mortality or meconium aspiration syndrome. The baby gets the same initial steps and PPV within the first minute; intubation is used only if the airway is obstructed. Intrapartum perineal suction before delivery of the shoulders is obsolete.",
      difficulty: "moderate",
    },
    {
      id: "pediatrics-neonatal-resuscitation-q4",
      stem:
        "A term newborn is intubated and receiving effective ventilation with 100% oxygen and coordinated chest compressions for 60 seconds, but the heart rate remains 40/min. An umbilical venous catheter is in place. What is the correct dose of adrenaline (0.1 mg/mL solution)?",
      options: [
        "0.5-1 mL/kg intravenously",
        "0.1-0.3 mL/kg intravenously, repeated every 3-5 minutes if needed",
        "0.01 mL/kg of the 1 mg/mL solution intramuscularly",
        "1 mL/kg intravenously as a single dose",
      ],
      answer: 1,
      explanation:
        "The intravenous or intraosseous adrenaline dose is 0.01-0.03 mg/kg, which is 0.1-0.3 mL/kg of the 0.1 mg/mL solution, flushed with saline and repeated every 3-5 minutes. The 0.5-1 mL/kg volume is the endotracheal dose and would be an overdose intravenously, as would 1 mL/kg. Intramuscular adrenaline is the anaphylaxis route and has no place in newborn cardiac arrest.",
      difficulty: "hard",
    },
    {
      id: "pediatrics-neonatal-resuscitation-q5",
      stem:
        "During resuscitation of a term newborn, the pre-ductal SpO2 at 5 minutes reads 82% on room air while the heart rate is 140/min and the baby is breathing. What should be done with oxygen?",
      options: [
        "Increase oxygen to 100% to reach saturation above 95%",
        "Start oxygen at 40% because saturation should be 90% by 5 minutes",
        "Continue room air, since 80-85% is the target at 5 minutes",
        "Stop monitoring because pulse oximetry is unreliable in the first 10 minutes",
      ],
      answer: 2,
      explanation:
        "Pre-ductal SpO2 targets rise gradually: 60-65% at 1 minute to 80-85% at 5 minutes and 85-95% at 10 minutes, so 82% at 5 minutes is normal transition and room air should continue. Adding oxygen to chase 90-95% at 5 minutes causes hyperoxia, which increases oxidative injury and mortality. Pulse oximetry on the right hand is reliable within 1-2 minutes and is the recommended way to guide oxygen.",
      difficulty: "moderate",
    },
  ],
  theory: [
    {
      id: "pediatrics-neonatal-resuscitation-t1",
      paper: "III",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question:
        "Describe the steps of neonatal resuscitation at a primary health centre as per the NSSK protocol. Add a note on the golden minute and on post-resuscitation care.",
      openingLines: [
        "Neonatal resuscitation is the set of interventions that support a newborn who is apnoeic, gasping or has a heart rate under 100/min to establish breathing and circulation after birth; about 10% of newborns need some help and under 1% need advanced measures.",
        "The golden minute is the first 60 seconds after birth, within which initial steps must be completed and bag and mask ventilation started in a baby who is not breathing - ventilation alone revives most of these babies.",
      ],
      answer: [
        {
          heading: "Importance and burden",
          points: [
            "India NMR about 19 per 1000 (SRS 2021); birth asphyxia causes about one in five neonatal deaths.",
            "NSSK (MoHFW, 2009) trains staff at every delivery point in essential newborn care and basic resuscitation.",
          ],
        },
        {
          heading: "Preparation",
          points: [
            "Warm room 25-28 °C, radiant warmer on 20-30 minutes before birth, two pre-warmed towels.",
            "Checked self-inflating bag (240 mL) with pressure-release valve, masks size 0 and 1, mucus extractor; one trained person at every birth.",
          ],
        },
        {
          heading: "Assessment at birth",
          points: [
            "Is the baby breathing or crying? If yes: dry, skin-to-skin, delayed cord clamping 1-3 minutes, breastfeed within 1 hour.",
            "If not breathing or gasping: clamp cord, move to radiant warmer.",
          ],
        },
        {
          heading: "Initial steps (within 30 seconds)",
          points: [
            "Warm, position neck slightly extended with shoulder roll, clear airway only if blocked (mouth then nose), dry, remove wet towel, stimulate by rubbing back or flicking soles, reposition.",
            "Meconium: no routine tracheal suction; same initial steps.",
          ],
        },
        {
          heading: "Bag and mask ventilation (by 60 seconds - golden minute)",
          points: [
            "Room air, rate 40-60/min (Breathe-two-three), pressure enough for gentle chest rise (20-25 cm H2O).",
            "No chest rise: MR SOPA - mask, reposition, suction, open mouth, pressure up, alternative airway.",
            "Reassess after 30 seconds: HR 100/min or more and breathing - stop gradually; HR 60-99 - continue; HR under 60 - compressions 3:1 if trained, call for help, refer while ventilating.",
          ],
        },
        {
          heading: "Advanced steps at FRU/SNCU",
          points: [
            "Intubation or laryngeal mask, chest compressions 3:1 with 100% oxygen, adrenaline 0.01-0.03 mg/kg IV via UVC every 3-5 minutes, saline 10 mL/kg for hypovolaemia.",
            "Consider stopping at about 20 minutes with no heart rate after all steps.",
          ],
        },
        {
          heading: "Post-resuscitation care and referral",
          points: [
            "Maintain temperature 36.5-37.5 °C, glucose above 45 mg/dL, monitor HR, RR, SpO2, watch for HIE (Sarnat), seizures, AKI.",
            "Refer to SNCU with documentation; neurodevelopmental follow-up through DEIC (RBSK); team debrief and audit (LaQshya).",
          ],
        },
      ],
      mustDraw: ["NSSK resuscitation flow chart with 30-second boxes and heart-rate branches", "Correct head position and mask placement"],
      markSplit: [
        { part: "Definition, burden and golden minute", marks: 1.5 },
        { part: "Preparation and assessment", marks: 1.5 },
        { part: "Initial steps and bag-mask ventilation with MR SOPA", marks: 3 },
        { part: "Heart-rate decisions, compressions and drugs", marks: 1.5 },
        { part: "Flow chart", marks: 1.5 },
        { part: "Post-resuscitation care and referral", marks: 1 },
      ],
      keywords: ["NSSK", "golden minute", "initial steps", "bag and mask", "MR SOPA", "3:1", "adrenaline", "post-resuscitation care"],
    },
    {
      id: "pediatrics-neonatal-resuscitation-t2",
      paper: "III",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on bag and mask ventilation in the newborn.",
      openingLines: [
        "Bag and mask ventilation is positive pressure ventilation delivered through a face mask with a self-inflating bag; it is the single most effective step in neonatal resuscitation.",
        "It is indicated when a newborn is apnoeic, gasping or has a heart rate under 100/min after the initial steps, and should begin within the golden minute.",
      ],
      answer: [
        {
          heading: "Indications",
          points: [
            "Apnoea or gasping after initial steps; heart rate under 100/min.",
            "Persistent cyanosis despite CPAP or free-flow oxygen (in a hospital setting).",
          ],
        },
        {
          heading: "Equipment",
          points: [
            "Self-inflating bag (240 mL neonatal; NRP accepts 200-750 mL) with pressure-release valve at 30-40 cm H2O; reservoir for high oxygen.",
            "Round cushioned mask size 0 (preterm) or 1 (term) covering chin, mouth and nose.",
          ],
        },
        {
          heading: "Technique",
          points: [
            "Head slightly extended (sniffing), C-grip seal, rate 40-60/min with Breathe-two-three.",
            "Room air for 35 weeks or more; 21-30% oxygen under 35 weeks; PEEP about 5 cm H2O where possible.",
            "Pressure 20-25 cm H2O, enough for gentle chest rise.",
          ],
        },
        {
          heading: "Assessing effectiveness and corrective steps",
          points: [
            "Rising heart rate is the best sign; look for chest rise and breath sounds.",
            "MR SOPA if no chest rise; orogastric tube if ventilation is prolonged.",
          ],
        },
        {
          heading: "Complications and care of equipment",
          points: [
            "Gastric distension, pneumothorax, eye injury from oversized mask.",
            "Clean and disinfect bag and mask after every use; check before every birth.",
          ],
        },
      ],
      mustDraw: ["Correct and incorrect mask placement on the face"],
      markSplit: [
        { part: "Definition and indications", marks: 1 },
        { part: "Equipment", marks: 1 },
        { part: "Technique", marks: 1.5 },
        { part: "Effectiveness and MR SOPA", marks: 1 },
        { part: "Complications and care", marks: 0.5 },
      ],
      keywords: ["self-inflating bag", "mask size", "40-60/min", "chest rise", "MR SOPA", "PEEP", "room air"],
    },
  ],
  references: [
    "Nelson Textbook of Pediatrics, 22nd edition, 2024 - Delivery room emergencies and hypoxic-ischaemic encephalopathy",
    "American Heart Association and American Academy of Pediatrics. 2025 Guidelines for Neonatal Resuscitation (Circulation, 2025)",
    "ILCOR Consensus on Science with Treatment Recommendations - Neonatal Life Support, 2025",
    "Textbook of Neonatal Resuscitation (NRP), 8th edition, AAP/AHA, 2021",
    "Navjaat Shishu Suraksha Karyakram (NSSK) Training Manual - Basic Newborn Care and Resuscitation, MoHFW, Government of India",
    "Helping Babies Breathe, 3rd edition, American Academy of Pediatrics, 2021",
    "Thayyil S et al. Hypothermia for moderate or severe neonatal encephalopathy in low-income and middle-income countries (HELIX). Lancet Global Health, 2021",
    "National Neonatology Forum of India - Clinical Practice Guidelines, 2020; Sample Registration System Statistical Report 2021, Registrar General of India",
  ],
});

export default topics;
